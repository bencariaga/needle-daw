# By freeCodeCamp.org (2025 Version)

## Introduction

Learn the Laravel PHP web app framework by building a fully functional Medium clone. In this comprehensive course from Zura, he takes you from basic setup to advanced features like user following and post management. You'll master essential Laravel concepts including routing, authentication, database operations, and Blade templating while creating a real‑world application with social features.

Hello everyone, my name is Zura and I'm the code. I have over 13 years of experience working as a professional software developer and I have been creating educational content around PHP and Laravel for the past 5 years. In this video, we're going to learn what is Laravel by building this Medium clone application where you can open the website and have a look at the published posts. You can see when the post was published, how many likes the post has, and by whom the post was published. If you want to see the details of the post, obviously you're going to click on the title or on the image. You're going to open the post details. You're going to see the estimated read time for the post, the time, the avatar of the user who posted the post and see the image and the full description as well as you're going to see the category inside which the post was published.

On the homepage, you also have the possibility to filter posts by different categories such as technology, health, science, and whatever. By clicking on the username right here who published the post, you can open the profile page of that user where you're going to see all published posts of that specific user. On the right side, you're going to see some details about that user, how many followers the user has and if you want to follow that user, you need to be authenticated.

Let's create a new account. I have created a new account and I immediately received email verification. I need to click on this to verify my email address because if I don't verify, I will not be able to follow the user or like the post. Now I'm verified. I can see the homepage. But now I don't see any posts on my homepage. That's because when you are authenticated, you only see posts on the homepage from the users you are actually following. So if you know that you liked some posts from, let's say, a freeCodeCamp user, you can open the user profile page and click on the follow button. Now freeCodeCamp actually has two followers. One of them is Taylor. And now if I go on the homepage, I can see posts from freeCodeCamp. In the same way, if I open a page from the test user, I'm going to click on follow and I will see a post from test user as well as from freeCodeCamp on the homepage.

If I want to like the post, I'm going to open the post details page and click on this like and it immediately turns into a dark like. And we also see unfollow right here. We can follow and unfollow from the following area as well to the user. And if I go back then on the homepage, I can see that this particular post has one like and that like actually belongs to me.

If you want to create a new post, you're going to hit this button. You're going to upload an image. You have to provide some title, choose category, provide some content, and you have to choose a published at date as well. If you want the post to be immediately published, you can provide the published date in the past. Or if you want the post to be published and displayed in the future, you're going to choose the future date. Up until that time, the post will not be published on the website. Okay. So, I'm going to click on submit. Now, if I go inside my post, I see that I have the following post, which if I go inside, click on edit, I can see that it's going to be published on 21. However, if I log out right now and authenticate with a different user, I don't see any post in my homepage even though I am following the Taylor user. If I open then Taylor public page, I don't see also any post from here because the post is not published. It's going to be published in the future.

Every user has its own profile page and by clicking on this you can change your avatar or you can adjust your bio text which will be displayed when somebody is accessing your public profile page. So your bio information will be displayed on the following area.

We're going to build this project from absolutely scratch and you're going to see every single line of code I'm going to write. There will be no copy‑paste even for the design things and you're going to see all the routes, all the controllers, models, migrations, all the design and everything what we are going to build and believe me you're going to learn a lot by building this project. If you are stuck at any moment and you want to check the source code, you can have a look in the video description or just go in my GitHub repository: the code/laravel‑mediumclone and this is the project we are going to build. If you find this tutorial and the project helpful, I would really appreciate if you check my YouTube channel where I have over 300 videos around PHP, Laravel and JavaScript. You can check it. You can explore it. If you find it useful, I would really appreciate if you subscribe to the channel. I also have some premium courses on my website thecode.com. And if you are interested, just have a look. Before we start, I want to say a big thanks to the freeCodeCamp team who are making this content available for free and helping those who can't afford premium courses.

Okay, I'm super excited and I think we can start building this project.

---

## Development Environment Setup

Now, let's set up the development environment for Laravel and my choice is Laravel Herd which is a package and it contains everything what you might need to create and manage your Laravel projects. It has Nginx, PHP, MySQL, Redis, couple of more services. It has free and paid versions, but in this tutorial, we're going to stick with the free version and we're going to use SQLite as a choice of the database. Laravel Herd is available for Windows and Mac and download it for your operating system and install that. However, if you are on Linux, you might need to separately download PHP, maybe SQLite, packages, extensions, Composer, Laravel installer, all the things and create your Laravel project using terminal.

I'm going to show you how you can create a new Laravel project using terminal as well as using Laravel Herd interface. But now let's click on this download for Windows. I have actually already downloaded this and click on this installer. Once it is installed, you have to open Laravel Herd and you're going to see the following welcome screen. Let's click on this "Let's get started". It's going to download the latest PHP version and it's going to also set up Node.js, NPM and even NVM (Node Version Manager) for us.

Once this is done, you're going to see the following screen. If you have a Pro account, you can enter your email and license key right here. Otherwise, you can skip for now. I'm going to tick these two checkboxes right here and click on this "Open the Herd Dashboard" which is going to open the following UI. And we have couple of options. Let me go through this. So this is the dashboard where you see your active services. You can have a look in your open sites. This is going to open a different window and this is going to show you all the sites you already have inside Laravel Herd. And these are the two sites I already have in my Laravel Herd. I'm going to close this.

Inside general you can see the general overview of Laravel Herd. The Herd paths where Laravel Herd will have a look to create a local domain for the project or to manage those projects. So at the moment there's only one path which is looked by Laravel Herd. Inside PHP you can install different PHP versions and then you can switch to a different PHP version from the dashboard if you want. Inside Node you're going to see the latest Node.js version which is already installed and active. However, again you can install other Node.js versions. Okay, so these are the main things. Services, Mail dump, those are actually inside the Pro and we don't actually need this.

However, we need to create a new Laravel project and there are two ways when we have Laravel Herd. One is to go into dashboard, click on "Open Sites", open the window and click on this "Add" which is going to give us a new "Laravel 12 Create New Site" wizard. We can click on this "New Laravel Project". Click on Next. We can choose the stack we want to go with because this is the Laravel course. I'm going to stick with no starter kit. I'm not going to introduce any other frameworks, React, Vue or Livewire. And click on Next. Then we have to give this the project name. Let me call this `laravel-course`. We can choose the testing framework or PHPUnit, whichever you want. I'm going to stick with PHPUnit because this is kind of the default standard for Laravel new projects. And I'm going to click on Next. This is going to create a new Laravel project already inside Herd. And it's going to also assign a domain for this.

If you want to create a new Laravel project using CLI, let's open PowerShell. In my case, I'm going to open PowerShell. I'm going to zoom in and we have to execute, let's navigate actually inside Herd, and we have to execute:

```bash
laravel new project-test
```

Hit enter again. It's going to ask us which starter kit we want to stick with. We're going to choose `none` here and just follow a few questions and that's going to be it. So click `none` right here. It's going to create the project. Then it is going to ask us which database we want to use. We're going to choose `SQLite` and that's it. So you have to basically follow the same steps on any operating system. If you have a Laravel installer to be the latest version, make sure the Laravel installer to be version 5.12 and above because that is the new Laravel installer which has the new questions for Laravel 12. Now we can hit the enter because the default database is SQLite and now we can type `yes` here as well. It is going to execute `npm install` and `npm run build` for us.

The application has been created from command line as well as from the UI. In order to be able to see the application, we need to access the following URL. I'm going to control and click on this. This is it. So we have this `project-test.est` domain. So this is the first Laravel project. However, we created two projects. One from CLI, second from UI. Let's open the UI as well. And as we see your application was created successfully. We can click this "Open in Browser" and it's going to open us the `laravelcourse.est` domain. We can close this. And now right here we see four projects. Of course, we don't need both of them. I just showed you how you can create new projects using terminal. So I'm going to delete this project‑test site. I can also close this project‑test otherwise it is not going to work.

In this tutorial, I'm going to use VS Code as a choice of the editor to work on our Laravel projects. Typically there are two main alternatives to work on PHP and Laravel: one is VS Code and second is PhpStorm. I typically use PhpStorm because I feel that it is much more complete solution than VS Code. However, VS Code and the Laravel extensions are getting much better and better. And for this specific tutorial, I want to use VS Code because my working environment to be as close to yours as possible so that if you have any issues, you can just have a look at my screen and we're going to have simply identical interface. And I feel VS Code is much more common editor because it is actually open source and free.

Just download VS Code for your operating system. You're going to need also the following extensions. I use the "PHP" extension as a choice of the PHP syntax highlighting, autocompletion and so on. We're going to use the "Laravel" extension which is a new extension and it has already 80,000 downloads and it works very well. This is the official VS Code extension for Laravel created by the Laravel team. As a theme, I know you're going to ask me what theme I use or what icon theme I use. So this is it. I use "Palenight Theme" and I use "Material Icon Theme" as well. So make sure you have all of them installed. This PHP extension actually has dependency extensions. So once you install this extension, it is going to install other extensions as well.

Okay. So make sure you have installed VS Code and all these extensions. And now we're going to open the project. So this is the sites folder and I'm going to click on this path. It is going to bring up the explorer, Windows Explorer in my case, and I'm going to right‑click on this Laravel course, click on "Show more options" and "Open with Code" and here we go. So we have the project open inside VS Code and these are the icons and theme I typically use.

Now let's open terminal through Terminal → New Terminal and now we are going to execute:

```bash
npm install
```

That is necessary if you created the project using Herd user interface. However, if you created this using terminal, we actually already executed `npm install`.

If you are on Linux and want to start your Laravel application using terminal, you have to execute:

```bash
composer run dev
```

On Linux this is going to work probably on Mac as well, but on Windows I get the following error that it was not actually able to start the application on the following URL `127.0.0.1:8000` or `8001`. It tried different ports but was not able to start it. And to fix this we need to go into Herd installation config `herd/php/8.4` and we have to open `php.ini` file. We have to search for `variables_order` and change this from `EGPCS` into `GPCS`. We're going to save this, close this. We can close the folder as well. And now let's execute `npm run dev` again. In which case, it should start the application correctly and we should be able to access it on `localhost:8000`.

Now the choice is up to you how you're going to develop on this `laravelcourse.est` using Laravel Herd or on `localhost:8000`. It really doesn't matter. The main thing is that you're going to also have Vite server up and running. So in my case I'm going to stick with Laravel Herd. So I'm going to actually stop this. I don't need `composer run dev` which actually runs three commands at the same time. But I'm going to only execute `npm run dev` which is going to spin up the Vite server. I'm going to close this `localhost:8000` and I'm going to work on this `laravelcourse.est`.

---

## Laravel Project Structure and Artisan CLI

Now let's have a look at the folder and file structure in a Laravel project. So we have couple of the most important folders inside which we're going to work mostly in our project. One of them is the `app` folder. We're going to work inside `app` a lot. It has only three folders at the moment. But actually if we execute certain commands more folders will be created inside the `app` folder. So that contains `app/Http/Controllers` – this is the base controller. We have `Models` and we have `Providers`. At the moment there's only one provider: the `AppServiceProvider`.

Inside the `bootstrap` folder we have the `app.php` file which is actually the main file which initializes the application. So as you see application configuration, so it provides all the configuration with routing, with middlewares, with exception handling and then it calls `create`. So this creates the application. So we also have a list of providers inside here. At the moment only one provider there.

The `config` folder contains every file that is associated to configuration. Inside `database` we have `factories`, `migrations` and `seeders` and `database.sqlite` – the SQLite file which is the main file inside which we're going to have all the tables, all the data and everything. So this is the main database file for us.

Inside `factories` we have only `UserFactory` and the purpose of the factory is actually to define the definition for each field, so that whenever we generate some data for that user as an example, it will use that fake data to generate the data. So this Faker package provides some useful methods to generate some fake name, fake and unique email address and so on.

Inside `migrations` we have three default migrations at the moment. And we are going to create more migrations, but the whole purpose of the migration is that it is a file which contains the database schema change. And typically instead of making the changes into a local database or production database manually by hand, we create migrations and migrations contain all these changes and we come and push the migration. So that whenever I create a new table, I come push that and whenever my colleague pulls that change and executes the certain command, the colleague will receive the same changes I created. So migrations are absolutely necessary thing and a very, very recommended thing to follow.

We also have `seeders` and at the moment there's only one seeder. The purpose of the seeder is to actually create some data in the database. In this case if we execute this `DatabaseSeeder`, it is going to create a single user in the database with name `Test User` and email `test@example.com`.

Let's close everything and collapse the database area.

Inside `public` we have all web‑accessible files and this `index.php` is the entry script. Everything starts from `index.php` whenever we access our application in the browser. Right here `index.php` is the first file which gets the request, so it does all the autoloading of the Composer packages, it's going to import that `bootstrap/app.php` which actually creates the app and then on that app it calls this `handleRequest` through this request capture. Okay, everything whatever we put inside this `public` folder is actually web‑accessible. So you should be careful and don't put any sensitive information in this `public` folder.

Then we have `resources`. This is second mostly used folder by us. We're going to mainly work inside `app` and `resources`. So we have here a `css` file which is kind of very minimalistic. We have `js` files as well – two JS files: `app.js` and `bootstrap.js` – and we have `views` as well. At the moment we have only one `welcome.blade.php` view. And this is the same view what we see right now on the following page.

Now let's close this, collapse `resources`. Inside `routes` we have `console.php` and `web.php`. `web.php` is the file inside which we're going to define all the routes we're going to access in the browser. The `console.php` is for the console commands. So we are not going to actually write any console commands, but the `inspire` as an example is one command which is already defined right there.

Next we have the `storage` folder. The `storage` contains the user uploaded data as well as framework generated data. Inside `storage/app` we have user uploaded data inside `private` and `public`. Inside `storage/framework` we see some cache, sessions, testing, views. All that actually is framework generated data. So we don't need to touch the `framework` folder at all. So inside `storage/logs` we have some logs basically.

Then we have the `tests` folder. We are not going to write any tests, but here we have these two or unit tests which obviously you can follow and write more.

Inside `vendor` – this is I think very clear. It contains all the third‑party packages.

Then we have this `.env` file which is the main configuration file. This is an ignored configuration file for our project. So here we have the database credentials, the SMTP credentials, some every configuration, not every but most of the configuration is available right here. Other configuration options which are not right here are available from the `config` folder.

Next we have `.env.example` – just an example file. Cool.

We have this `artisan` file which is actually very, very important. The `artisan` file is very similar to `public/index.php` – it is going to also import this `vendor/autoload.php`, import this `bootstrap/app.php` and we have this application and then it's going to call this `handleCommand`. `artisan` is the main command line interface we are going to use in our project.

We have the `composer.json` and `composer.lock` – I think they are very obvious. As we see the Laravel framework version is 12.0 zero and above. And we have the `package.json` which is actually for npm packages and we have `vite.config.js` as well. Inside the `package.json` we see that the latest version is actually Tailwind CSS 4 which is also a latest release of Tailwind and we have then this `vite.config.js` which is simply the Vite server configuration file.

Now let's bring the terminal. I'm going to click on plus right here and open new terminal and I'm going to look at the `artisan`. So let's execute:

```bash
php artisan list
```

This is going to give me a list of all the available commands what is there inside the `artisan`. Let's scroll at the very top and see everything starts right here. We have the framework version as well and we have couple of options on the `artisan` itself. But here are the available commands such as `about`, `clear‑compiled` and so on. And we have some top‑level commands such as `about`, `db` and so on. But we also have a namespaced type of commands such as `auth`, `config`, `db` and we have to execute namespace name `:` and then the command name. So let me execute:

```bash
php artisan about
```

and let's have a look. So this is it. So we see the application name which is Laravel, the Laravel version, PHP version and everything as you see inside the config, events, routes – they are not actually cached, views are actually cached and we see driver‑specific things as well for broadcasting, caching, database and so on.

If we want to see a list of commands inside a specific namespace, we can execute:

```bash
php artisan make -h
```

You hit the enter and you see every information about this `make` namespace and available commands for the `make` namespace as well. So, Artisan is kind of your best friend tool in the command line and you're going to use it a lot to generate new files, create caches and so on.

Now, let's talk a little bit of configuration. As we already mentioned, `.env` is the main configuration file using which you can change most of the configuration options such as you can change the application locale or fallback locale. You can change the application URL. You can go and change the log channel from `stack` into something else, change the database and so on. So I recommend to have a look and see what options are available inside this `.env` file. However, if you want more advanced configuration, you can have a look in the `config` folder and open the corresponding configuration file for which you're going to make some changes.

As an example, let's click on this `database.php`. Scroll down below and we see `DB_CONNECTION` right here. We see a couple of connections and it's going to use these `.env` files. But if we scroll down below, we're going to find the migrations as an example and the table for migrations is `migrations` and this is not in `.env`. If we decide that we want to change the table name into something else such as `tmp_migrations`, this is the place you're going to do this.

So the config files are there to just give you the information what configuration options are available. However, if you are not going to make any changes inside these configuration files, feel free to delete them if you want. Because these configuration files are actually already exist in Laravel core and then the framework simply uses the Laravel core version of it. Or if you decide that you're going to only modify that migration option, you can delete everything else, every key‑value pair from this `database.php` and leave only `migrations` and modify the table as an example. And then again, Laravel will take the default values from `vendor` from core and then it will simply override your migrations what you specified right here.

If you want to publish new configuration files, then you need to execute:

```bash
php artisan config:publish
```

which will give you a list of configuration files and ask us which we want to publish. So we have most of them published but we don't have for example `broadcasting` published and if we simply provide right here `broadcasting` hit enter, it is going to publish the `broadcasting.php` file as well. Or if you know exactly which configuration file you want to publish, you can provide `broadcasting` right here and it's going to publish the broadcasting configuration file. And if we check in the `config` folder, now we see `broadcasting.php` there as well. And you can again change some configuration options, delete everything as an example and only leave the default one and modify the default one into something else if you don't need this. But typically I don't touch these configuration files. I don't delete them. They are there for the purpose because if I want to quickly and easily make some changes I can simply open and make those changes right there.

---

## Routing and Blade Basics

Now let's see how we can create our first route in a Laravel application. For this, let's go into `routes/web.php`, open that and let's define a new route. We're going to type:

```php
Route::get('/hello', function () {
    return 'Hello Zura';
});
```

Save this. Let's open the browser and access `/hello` and we're going to see "Hello Zura".

However, if we want to create a new view file, then we need to go under `resources/views` and just like we have `welcome.blade.php` right here, we have to create a new file. Just keep in mind that the `welcome` written right here corresponds to the following `welcome.blade.php`. You don't need to provide `.blade.php`. As you mouse over you see the file is `welcome.blade.php`. So you can actually create `hello.blade.php` inside `views` and then render it using:

```php
view('hello');
```

Now let's open the terminal and we're going to install Laravel Breeze by executing:

```bash
composer require laravel/breeze
```

Hit enter. It is going to require and install the first‑party package Laravel Breeze which is a package and it has everything what you need for authentication such as registration, login, email verification as well if we want we can have password reset. It provides all these views and UI components.

Once this is installed, we're going to execute:

```bash
php artisan breeze:install
```

which is going to give us couple of options: which Breeze stack we want to install – Blade with Alpine, Livewire, React, Vue. So, we're going to use Blade with Alpine because we don't want to introduce any other framework such as Livewire, React or Vue. We're going to stick with Blade. This is the Laravel course. We want to learn the fundamentals and basics. So, I'm going to type `blade` here. Hit enter. We want dark mode? No, for now, let's just keep the dark mode. And for the testing framework, we're going to stick with the default one. Hit enter. And it's going to actually update the `composer.json`, update the packages right there and it's going to install a couple of files. It's going to put couple of files in our project and we're going to see the result and explore it.

Breeze scaffolding has been done and we can have a look inside this `npm run dev` server which is now broken and we have to stop this and re‑execute `npm run dev` and now everything will be good.

Now if we check in the browser on `/homepage`, actually the welcome page is the same but now we see right here "Login" and "Register". All right. So if we click on Login this is the login page. If you click on Register this is the register page and these are coming from Laravel Breeze. If we try right now to create an account very quickly, now as you see we are already authenticated. We see the dashboard page. We see right here Profile and Logout pages as well and all that is coming from Laravel Breeze.

Now let's have a look at the files and folders what has been changed. Inside `resources/views` previously we only had `welcome.blade.php` which is still there but right now it displays this "Login" and "Sign up" – the register buttons as well. So we have this `dashboard.blade.php` which is exactly what we see right now in the browser. We can get close to this and explore this in the next lessons. But what I want to show you just the general overview what has been changed. We have this `auth` folder right now and it has couple of blade files such as `login.blade.php`, `register.blade.php`, `reset-password.blade.php`, `verify-email.blade.php` and you get the idea. Inside `components` we have some reusable generic components such as `danger-button.blade.php`, `dropdown-link.blade.php`, `dropdown.blade.php` and so on. We also have the `layouts` section where we have three files: `app.blade.php` which is the application layout, `guest.blade.php` which is for non‑authenticated users. And this layout is actually used when we try to access to a login page. This is for the guest layout. As we see right here we have this application logo as well which is the following logo area. Inside the app layout we have whenever we authenticate. This is the app layout and inside `navigation.blade.php`. This is actually the navigation area of the app layout. This is the top section area. We have the logo, the dashboard menu item, the navigation item and we also have this profile and logout. Everything will be inside this navigation. We can have a look at logout menu item right here as well. Profile menu item right here as well. And we also see profile section. We have this `edit.blade.php` which is rendered when we click on this profile. This is for the edit blade and it is split into couple of parts such as for the update profile information, update password form and delete user form and we have three sections also on the profile page.

Now let's close all these files and we're going to open now the `routes` section and we're going to see what is going on right there. So inside `routes` we had previously only `console.php` and `web.php` but now if we open `web.php`, that web file actually is updated and we also have `auth.php`. And that `web.php` actually is including `auth.php`. So if we observe this, first we don't see our `hello` route because it got overwritten by Laravel Breeze. We see the dashboard which renders the dashboard view and we see the following profile related routes as well to view the profile, to update the profile and to delete the profile. We're going to talk more about it as well.

However, if we open the following `auth.php`, we're going to see much more routes right here. And it's going to use the following controllers: `RegisteredUserController@create`, `RegisteredUserController@store`. So this simply renders the registration form, this submits the registration form and so on. And we also have couple of more routes for authenticated users – this is to verify email address, this is to actually render verify email address, this is to verify email address actually, and we also have this verification notification and confirm password and so on.

Let's actually have a look in this `RegisteredUserController@create` action and see what this actually is doing. And as you see it is rendering a view from `auth.register` and that `auth.register` actually means a `register.blade.php` file inside `auth` folder. So that actually renders the following file from `resources/views/auth/register.blade.php`. If you have a look in the `store` method which is actually used to actually create the user in the database. So this is what it does. It validates the data, it is creating a new user, it is triggering an event that the user has been created, it is marking the user to be authenticated and redirecting the user into the dashboard page.

So we can have a look and go ahead and see all the controllers and views and every single detail what has been added into Laravel Breeze and I really encourage you to do so. But if I focus on every single change what has been done by Laravel Breeze, I feel that this is going to take a significant number of hours and this is the beauty of Laravel and Laravel Breeze. It is going to give you this scaffolding thing for the whole flow of the authentication so that instead of implementing this whole authentication system from scratch you can actually focus more on real things building your application. So as a challenge I can give this to you: have a look in these controllers such as `AuthenticatedSessionController` which is for logging user in. So it renders the login view, it simply authenticates the user and so on. So you might not understand every single thing what is happening right here. But I'm sure step by step you're going to understand everything and also you're going to stick with the course and you're going to learn also a lot of things. So that's the beauty of Laravel Breeze and this is just why I love Laravel because it has so many things that you can actually focus on most important things when building your project.

---

## Email Verification with Mailpit

Now we have this built‑in Laravel authentication. And the only thing I'm going to change right now is actually implementing this email verification because right now when I registered I was immediately authenticated but we want email verification. So for this we're going to open `User.php` model and we are going to implement `MustVerifyEmail`:

```php
use Illuminate\Contracts\Auth\MustVerifyEmail;

class User extends Authenticatable implements MustVerifyEmail
{
    // ...
}
```

and that needs to be imported: `use Illuminate\Contracts\Auth\MustVerifyEmail;`. Once we do this, this is the only change we need to do. After this, when we try to create a new account, let's create now John at `john@example.com`, let's provide the password, hit enter, and this is the screen what we see: "Thanks for signing up! Before getting started, could you verify your email address by clicking on the link we just emailed to you? If you didn't receive the email, okay, you read the text, right? So, and if we haven't received an email, we can click this "Resend Verification Email". And the whole idea is that we are not able to actually access dashboard unless we verify our email address and that's very cool.

But where is the email address to click on verify? By default, if we have a look in `.env` and we search for `mail`, we see `MAIL_MAILER` is actually `log`, which means that every new email is sent inside the log file. So let's go into `storage/logs/laravel.log` and as you see right here we have the very first email. This is sent to `john@example.com` – verify email address and we see all the email details and "Hello! Please click the button below to verify your email address" and this is the link on which we need to click. So I'm going to click on this link. It is going to open in the browser and it verified me and now I am already authenticated. I'm John. I'm authenticated. If I refresh this I'm also redirected into the dashboard.

However, I really like Mailpit, which is the email testing tool and I recommend to download Mailpit and you can see those emails in the browser. So, just go into the documentation or installation section and download it for your operating system. There is for Windows an executable file which I actually use and I have it available in my home directory `mailpit` section. Right here I see this `mailpit.exe`. So I'm going to actually open in terminal the following path and I'm going to execute:

```bash
mailpit
```

which is going to start listening on ports `1025` and `8025`. And if we see this `localhost:8025` in the browser we're going to see this nice UI which is going to show all the emails what will be sent on port `1025`. But for this we have to go in our `.env` file and we have to change this `MAIL_MAILER` from `log` into `smtp` and we're going to set the `MAIL_HOST` to be `127.0.0.1`. We can set the `MAIL_PORT` to be `1025`. We can save this. We don't need to do anything else.

And now let's create one more account. So this needs to be open and active and running. So, we're going to minimize this and let's close this. Let's log out. And we are going to create one more account: Mary, let's provide `mary@example.com`. Hit enter. And as you see, "Thanks for signing up!" – we see the same message. But right here, we see one. If we come right here, we see this email. "Verify your email address" and this is sent to `mary@example.com`. This is the subject. And as you see, this is the email – a nice looking email. Click on this "Verify Email" and now Mary is also authenticated inside the system and verified. And this is pretty cool.

If we try to authenticate right now, uh we can leave this. We can go back. Uh I think we can close this. If we try to authenticate using Zora right now, I think Zora also needs to verify email address, right? And I can click on this "Resend Verification Email". Zora was actually created when the email verification was not necessary at the time but now it is necessary and Zora has not verified the email address. So right here Zora receives an email, clicks on that and it has been verified and Zura is actually authenticated. We can refresh it and see that as well.

---

## Tinker Interactive Shell

Now before we talk about database and migrations, I'm going to show you a cool and useful way to interact with the Laravel application. We're going to type in the console:

```bash
php artisan tinker
```

Tinker is an interactive read‑eval‑print loop for the Laravel framework. So we can write any valid Laravel code right here and it's going to be evaluated and gives us the output. As an example, we can type:

```php
Str::random(10);
```

and it's going to print a random string. So we are using the `Str` facade right here and `random` method of it. If you don't know what is a facade, don't worry about this. So we are using the `Str` class and `random` static method of it.

In the same way we have database and we executed migrations. So we have something in the database and we also registered three times in our system. So we can use the `User` model and that `User` is the same user what we have inside `app/Models/User.php` right here. So we are using that `User` model and we can call `get()` which is going to select every user in our database `users` table and print. We're going to talk more about the users for now. You can just remember that the `User` class (model) right here is a representation of the `users` table in the database and when we execute `User::get()` it basically selects all the users from the `users` table. All right. And we see three users at the moment. So we have Zora, we have John, we have Mary and we can see all the details of each user as well like the name, email, email verified at, password and everything basically. Whenever we add new columns into `users` table or whenever we create new tables, in the same way we can interact with them and select information or update them.

So let's select the first user as an example. So:

```php
$user = User::first();
```

We hit enter. So this is the first user Zura. And let's actually change the name:

```php
$user->name = 'The Code Holik';
```

Semicolon. And then if we just simply type right now `$user`, so we can see that the username is "The Code Holik". However this needs to be synchronized into the database. Right now we only updated an instance of the `User` class (model) but we have to reflect this in the database. For this we are going to execute:

```php
$user->save();
```

Now this is already saved in the database and right now if we re‑select the user like `User::get()` or let's execute `User::first()`. Now this performs a re‑select from the database. And now this new select already returns the name to be "The Code Holik". So keep in mind that the following interface gives you the ability to execute almost any Laravel code what might be a valid Laravel code. So just make sure that whenever you use certain classes or facades or whatever you are using with the proper namespaces as well. For example, `User` actually works with just `User` without `App\Models`. Although the full namespace of the `User` model is `App\Models\User`. But whenever we try to select something else such as `Category` or `Post`, this is not going to work and we have to provide `App\Models\Category` or `App\Models\Post`.

---

## Models, Migrations, Factories, and Seeders

Now we're going to talk about models and migrations. So let's first generate two models with migrations and then I'm going to give you a full explanation. Let's execute:

```bash
php artisan make:model Category -m
```

The `-m` flag indicates that we want to generate a migration file for `Category` as well. Hit enter. It generated two files. One is the `Category` model inside `app/Models/Category.php` and second is the migration file which is inside `database/migrations` with a timestamp.

Let me generate the `Post` model as well alongside with the migration:

```bash
php artisan make:model Post -m
```

Now we see both `Category` and `Post` models and their migration files with slightly different timestamps. That's on purpose, of course. This is when we generated the migration file. If we go in the database and have a look at the migrations – these are system migrations that comes with Laravel and it has the `0001_...`. So now these are the migrations what we just generated and whenever we execute all unapplied migrations they need to be executed in a sequential order by their generation time. So first `create_categories_table` will be executed, second `create_posts_table` will be executed.

But let's remember what is a migration. Migration is a special file that contains database schema changes and it's very common practice and very, very recommended to always write migrations for your project. Although migrations are not kind of mandatory and you can work directly by modifying the database schema from your database client such as phpMyAdmin for example, but it is not recommended. It is recommended to create migrations because this is a documentation of your schema – when you created the users table, when the users table was modified, what columns were added and so on. And whenever you push your project on production, you simply execute all the migrations what you have in the project and the production database schema will be the exact same as you had when you were working locally on your project. Or if you have a new team member in your project and you want the new team member to clone the project and set it up, then the colleague will simply execute the migrations and the colleague will have the same schema as you or other team members have. So migrations are actually kind of very essential part and don't ever work without migrations – that's my recommendation.

Now the code right here tells us to create `categories` table and inside this closure function we are actually accepting an argument – a parameter `$table` – and we are executing `$table->id()` and `$table->timestamps()`. The `id()` method – if we follow this using control and mouse – this is actually generating a `bigIncrements` column `id` column which basically means that this is an auto‑increment and primary key column. As for the `timestamps()`, it generates two columns: `created_at` and `updated_at`. So whenever we execute the migration, this table will have `id`, `created_at`, `updated_at` columns.

Now let's go ahead and add another column as well such as `string name`. So we want our `categories` table to have `name` as well. Let's say we don't care anything else at the moment and only `name` is enough.

The migration has two main methods: `up()` and `down()`. Whatever we put inside `up()`, we should do the reverse inside `down()` because sometimes we might need to execute the `migrate:rollback`, we should do the opposite of what we did inside `up`. So if we are creating a `categories` table, we have to drop the `categories` table inside `down()` which is exactly what Laravel generated for us at the moment.

Now let's open `posts` table and let's add few more columns right here. So inside `posts` table we need `string post_title`. We need `text` to be the content of the post but that I want to be a `longText`. I also want that the `posts` table to have a foreign key to be connected to categories. So:

```php
$table->foreignId('category_id')->constrained()->cascadeOnDelete();
```

And that `constrained()` means that if there is no category existed in the categories table and we provided that `category_id` right here, the post will not be created. That's a foreign key constraint. However, the `cascadeOnDelete()` right here means that if the category was deleted, all its posts will also be deleted.

In the same way we want to associate each post to a specific user. So we need `user_id` right here as well. We need `slug` as well which is going to be a unique identifier of the title. So from the title we're going to generate a unique slug and we are going to use this inside the URL to select the posts and that must be `unique` because whenever we select the post we should be able to select only one. And we also need a `thumbnail` – actually let's call this `image`. Let's skip this `boolean is_published` and we can use a timestamp `published_at`. So if the `published_at` is `null` it means that the post is not published. If the `published_at` is not `null` and if it is in the past, then we know that the post is published and we can display this. However, we can also set the `published_at` to be in the future meaning that at some point the post will be displayed on the website. That's pretty cool.

So now we have `image`, `title`, `slug`, `content`, `category_id`, `user_id` and `published_at` which is nullable. So we have in my opinion at the moment all the necessary columns what we need for the `posts` table.

Now whenever we execute the `migrate` command, it is going to create two tables in the database. Now let's do this. We're going to execute:

```bash
php artisan migrate
```

and it's going to apply migrations for `categories` and `posts` table. And finally, if we execute:

```bash
php artisan db:show
```

this is going to show the information about the database such as the connection, database, host, port, and so on. And we're going to see right here `categories` and `posts` table already. So we have created these tables in the database.

Now we can access Tinker by executing `php artisan tinker` and we can execute `Category::get()`. However, this is not going to work because we have to provide the fully qualified name for the `Category` model such as `App\Models\Category` and then if we execute `get()` this is going to give us the collection of category records in the database. But because right now we don't have anything, this returns an empty collection.

Now let's talk about factories and database seeders. First let me generate factories and then I'm going to explain why they are necessary and what purpose they actually have. Let's execute:

```bash
php artisan make:factory PostFactory
```

Whenever we are generating a new model, we can actually generate a factory alongside with a model just like we generated a migration file with a model. So if we generate the model, we can provide `php artisan make:model Post -f` to generate factory alongside with the post. However, because we already have the `Post` model generated, that's why we need `make:factory` and we call this `PostFactory`.

`PostFactory` was actually generated. Now let's go into `Post.php` and we have to use that factory. For this we're going to use a trait `HasFactory` and that `HasFactory` needs to be imported right here as well.

Now let's open `PostFactory` and have a look. The purpose of the factory class is to generate definitions for each field of the corresponding model or the database table name. So in this case we know for sure that the `Post` model has `title` right there. So we want to generate some data for `title` that might be some fake data or it might be always static one. So in this case I'm going to use the Faker package to generate a sentence – a real sentence or fake sentence for my post.

So in the same way we need to generate some paragraph as a `content`. We have to generate let's have a look in the migration to see what other fields actually the `Post` factory supports. By the way I noticed that I have `images` right here but we don't need actually `images`, so that should be `image`. Now we have to roll back the migration and reapply that. Let's open the terminal and before I do this rollback and reapply, let's see what is the column name inside the `posts` table at the moment before I roll back and reapply the migration:

```bash
php artisan db:table
```

We hit enter and we can choose the table name for example `posts`. Actually we should choose `main.posts`. Hit enter. And now look at this. So we have this `images` column right here. But now we're going to execute:

```bash
php artisan migrate:rollback --step=1
```

Only one last migration needs to be rolled back. Hit enter. `create_posts_table` was rolled back. Now we execute `php artisan migrate` and the migration was reapplied. Actually we have to fix this. So we have to execute rollback again and we have to execute migrate again, in which case the new table will have `image` not `images`. Now if we execute:

```bash
php artisan db:table main.posts
```

we're going to see that the column name is actually called `image`. That's pretty cool.

Now let's get back to the factory. Inside `definition()` we have to provide `title`, we have to provide `slug`. Let me do the following. I'm going to take this fake sentence and save it into a variable called `title` like this. Then I'm going to use `title` right here. And then we're going to use `slug` right here but I'm going to use this `Illuminate\Support\Str::slug()` static method to generate a slug out of the following title. Next, for `content` we're going to generate a couple of paragraphs – we can provide the number of paragraphs we want to generate. That's pretty cool.

Next, what columns do we have? `image`. For `image`, we can actually generate some random image URL using `$this->faker->imageUrl()`. Next we have `category_id`. We're going to generate some random category ID and we can choose a random number from 1 to 10. But the category might not exist from 1 to 10. So the best will be to use the `Category` model, select all categories in random order, select the first category and take its ID. And we have to also generate the `user_id`. For now, let's generate every post for user one. As for the `published_at`, we can make it optional and it should be a date time.

So we defined how each field should look like when we generate some data using the factory.

Now let's talk about seeders. Let's go into `database/seeders` and open the `DatabaseSeeder.php`. The purpose of the seeder class is to seed some data, create some data or update some data into the database. So right now, as you see, we are using the `UserFactory` class to create a single user with name and email into the database. We're going to delete this – we don't want that. But we want to create categories and posts into the database. For this, I'm going to use `Category::create()` – okay, we haven't created a factory class for the category. And I'm going to do it a slightly different way. So I don't want to generate random data for categories. Instead, I'm going to define categories as an array right here. Let's define few categories such as `Technology`, `Health`, `Science`, `Sport`, `Politics`, `Entertainment`. So we defined six categories and now we're going to iterate over those categories and we're going to call `Category::create()` providing the category name right here. We don't need slug – we don't have slug. So let's just do like this. We are iterating over the categories and creating them into the database. That's pretty cool.

Now we can already use the `PostFactory` and generate some random posts into the database. For this, we're going to use `Post::factory()->count(100)->create()`. We have to import the `Post` model just like we are importing `Category` right here. So at the top let's duplicate this `use App\Models\Category;` and change this into `Post`. That's pretty cool.

Now we defined how to create data into the database from the `DatabaseSeeder`. How can we execute that database seeder to actually create the data? There are two ways. One of them is we can execute seeder alongside with a migration. So when we execute `php artisan migrate`, we can actually provide `--seed` to generate seed data as well. Second way is a specific artisan command to execute the seed data:

```bash
php artisan db:seed
```

Hit enter. "Seeding database has been completed." And now we should see some data into the database.

So right now we have only `DatabaseSeeder` but you can actually create more seeders into the `seeders` folder. For this you need to execute:

```bash
php artisan make:seeder PostSeeder
```

We hit enter. The `PostSeeder` was created. We can open this and have a look. The syntax obviously is very similar to `DatabaseSeeder` and we can write creating posts right here. If we want to use other seeders inside the main seeder which is the `DatabaseSeeder`, we can actually do the following. So right here in this `run()` method we can do `$this->call(PostSeeder::class)`. So alongside with the code what we have written here to create categories and posts, it will also execute the `PostSeeder`. Let me delete this.

However, if you want to execute a specific seeder from the command line, you need to execute:

```bash
php artisan db:seed --class=PostSeeder
```

Hit enter. "Seeding database has been completed." But because our `PostSeeder` `run()` method is empty, nothing actually happened. So I just wanted to show to you how you can create a different seeder class, how you can call this in the `DatabaseSeeder` or how you can execute the terminal command to execute the specific seeder. But I'm going to delete the `PostSeeder` because I have every seeding code in my `DatabaseSeeder`. That's pretty cool.

Now the seeding has been completed and now we are going to have a look in the database. `php artisan tinker` – you know what? I'm going to leave always Tinker open and I'm going to open a new terminal whenever I need to work with the artisan. Okay, we can even give names. Let's expand this. So this is a Tinker. I'm going to give it name "tinker", I'm going to give it name "vite server" and this is for "artisan". Okay, awesome.

So we are in the Tinker and let me execute:

```php
App\Models\Post::get();
```

Hit enter and now this returns 100 posts as you see. So we see the following posts and the last one has ID 100. So we have 100 posts in the database. We see the image URL, we see title, we see slug, we have content, category ID, user ID and so on. So the other post has category ID 4 because we are assigning category ID in a random order.

However, what will happen if we actually execute the seeder before we have any user in the database? So if we have a look in the `PostFactory`, we are assigning `user_id` number one to all posts. But if we don't have a user in the database, then this is going to throw an error. So what we can do and what we should probably do is create a user before doing anything. So like `User::factory()->create()` and we can provide like this. So that can be `test@example.com` and that can be `Test User` as it was basically previously. Let's scroll up, duplicate the post and use this `User` model. Okay, that's for safety.

Now we're going to execute. So this is Tinker. Now, let's go into Artisan and I'm going to execute:

```bash
php artisan migrate:fresh --seed
```

which means drop all the tables, reapply all the migrations and apply seed data as well. Now this is what it did. It dropped everything, reapplied migrations, it created that user "Test User" and seeding has been completed as well. Now if we check the number of users in the database, we're going to see that we have only one user "Test User" and that user is actually that was created from here and this is pretty cool.

---

## Building the Dashboard: Controllers, Views, and Pagination

Now we're going to output categories on the dashboard page. But because we actually reset the database – we executed `php artisan migrate:fresh` – now I'm logged out and I have to re‑authenticate using one of the users which is already created. If we check the `DatabaseSeeder` we can see the following user and I think the password is simply `password`. So we can use `test@example.com` with password. Hit enter and we are inside the system.

Now we're going to output right here categories, all categories what I have in my database. And then I'm going to show posts and I'm going to also implement filtering posts by categories.

So, I want to spend as little time on design as possible. So for this I'm going to use Flowbite which is a Tailwind CSS component library and I'm going to search for tabs. So this is it. Let's scroll down below. I want to just choose one of the versions for categories. I'm going to stick with this one. I'm going to copy that and let's close everything. And we are going to open `dashboard.blade.php`. So we have the following header here which is this part and I don't want this. So I'm going to actually remove that. And then we have the following area "You are logged in". So I'm going to put right here instead of "You are logged in" the tabs information. Let's format the document. We're going to save that. And here we see the tabs. Let me put this in the center. And then I'm going to output all the categories right there.

So we have this `flex flex-wrap`. Okay, maybe we need to give this `mx-auto`. We're going to save that. No, this is not in the center. Or maybe let's just give it `justify-center`. We save that. Okay, now this is in the center. So instead of this "Tab one", "Tab two", "Tab three", and so on, we're going to output the categories what we have in the database.

So how we're going to do this? First let's understand from where this page is rendering the `dashboard.blade.php`. For this we need to go into `routes/web.php` and have a look. So that is rendered from the following area when we access `/dashboard`. So this is the place which handles the rendering of the dashboard page. So I'm going to change this and I'm going to create a new controller to render that. And I'm going to call this `PostController`. So let's create:

```bash
php artisan make:controller PostController --resource
```

The `--resource` flag is a special flag based on which Laravel and Artisan will generate the controller with predefined methods already inside there. Without `--resource` it is going to simply generate the `PostController` which is going to be empty – only the class will be there. Okay, let's try this. We're going to hit enter. `PostController` was created and look at this – it is an empty class generated inside `app/Http/Controllers`. Let me delete this. And now let's generate this again. In this case, let's provide `--resource`. Hit enter. Let's have a look. It generated the following controller with seven methods: `index()` to show a listing of all the posts, `create()` to show a form or single post, we have `store()` to save a post, `show()` to show a single post, `edit()` to show a form for editing of a post, and we have `update()` and we have `destroy()` as well. And pay attention right here we have `string $id`. So we are accepting the parameters to show a single post or to edit a single post as a string `$id`.

Now I'm going to delete this `PostController` again and I'm going to regenerate this third time. In this case I'm going to generate with `--model=Post`. So I'm generating the `PostController` as a resource controller for model `Post`. Hit enter. It was generated. Let's open and have a look. And now if you scroll down below, right here instead of `string $id` we see `Post $post`. That `Post` is a model `App\Models\Post`. And right here we are already accepting an instance of the `Post` instead of the ID. That's pretty cool and that's awesome.

Now let's open `web.php` and we're going to change this. So instead of this closure function, I'm going to use `PostController::class` and the method is `index` which should render all the posts and I'm going to leave this URL `/dashboard` at the moment. Let's go into `index()` and for now I'm going to return `view('dashboard')`. I'm still rendering dashboard from here. So if I have a look in the browser, refresh it, the result is not changed – I'm still rendering the same view. However, now I want to select categories and pass it into the dashboard. So what should I do?

Let's execute:

```php
$categories = Category::all();
```

Now I'm using Eloquent model `Category` which is a model `::all()` right. And that `Category` needs to be actually imported just like we have `use App\Models\Post;` here. We need `use App\Models\Category;`.

So that was selected and we can assign into `$categories` and we need to pass that data into the view. How to pass that data? There are two ways. One is to provide `compact()` function right here and provide the variable name we want to pass. So in this case we have only one variable inside this function we want to pass into dashboard and this is called `categories`. So we are passing `categories` array into the dashboard. You can provide right here comma another variable and so on if you want. However the second way is to use an associative array right here: `['categories' => $categories]`. So `categories` key correspond to `$categories` variable.

Now if we open this dashboard, we can access the `$categories` array. Before I iterate over this array and display some information, I haven't mentioned two important functions. One of them is `dump()` to print the information like we want to print categories, let's say. So I'm going to save this, refresh and here we see the categories and this is an Eloquent collection. Laravel has predefined collection classes and one of them is `EloquentCollection` and it gives us the following object – an instance of the `Collection` class. It has items there – six items. Each item is actually an instance of `App\Models\Category`. These are the categories what we have in the database. If we expand each of the category, we're going to see the data such as inside the `attributes`, we see `id`, `name`, `created_at`, and `updated_at` of that category.

However, we see that the categories are printed but the code execution continues. And down below, we see the form. Instead of `dump`, if we use `dd()` which stands for "dump and die", we save that, refresh, and we see that as soon as it prints something, it actually stops the code execution. So we don't see anything down below – we don't see the dashboard and the layout. So you can use whichever you want based on your case and scenario.

Okay, we selected categories. We're passing the categories into dashboard. Now how to accept that? How to print that? How to iterate over that? And now we have to introduce Blade directives. Directives are special keywords that are available inside Blade templates and they provide certain tasks. Directives can be used for iteration, for conditionals and for many other things as an example.

So we have here "Tab one", "Tab two" and so on. And as we see if we refresh the page, we see "Tab one" and "Tab two". So "Tab one" is active, "Tab two" is not active. And we need both cases depending on which category is actually clicked. So let's leave these two and then down below. So we can delete this "Tab four" and "Tab five" which is actually not allowed. We save, refresh. We see "Tab one", "Tab two", and "Tab three". And I'm going to put this "Tab three" inside a loop to iterate the categories. So I'm going to introduce the `@foreach` directive:

```blade
@foreach ($categories as $category)
    <li>...</li>
@endforeach
```

Now we have this `$category` which is an instance of an Eloquent model. And I can use right here in between these `@foreach` opening and closing directives to output some information. So as an example, I can output the category name right here in between the opening and closing `<a>` tag. How to output certain information in Blade? We have to use double curly braces: `{{ $category->name }}`. So I save that, refresh the page and we see "Tab one" and "Tab two" which is actually hardcoded right here. But then we have "technology", "health", "science", "sports", "politics", "entertainment" and so on. Let me quickly fix this typo in the seeder: "technology" -> "Technology" etc.

Now let's add one more `<li>` that's going to be for "All" categories. So here I need "All". I save it. So "All", "Technology", "Health" and so on. And "All" by default will be selected. So the following classes will be active for "All". We can actually close that, delete that and paste the following here. So "All" is active. However, if we keep clicking on this, then it should change the URL as well and filter the posts by certain category.

Now let's reduce the padding because I think it is too much. Change `py-2` etc. Okay, not bad.

Now let's try to output posts. So just below the categories, which is right here, we need another section to output the posts. And I'm going to actually duplicate the following element. Or maybe I should duplicate this one. Now I see two cards. And I'm going to give this one `mt-8` – margin top 8 – so we create some space in between the categories and posts and instead of this `<ul>` right here I need to display it slightly different way, but first we have to actually select and pass the posts.

Let's close this `DatabaseSeeder` and we need this `PostController`. I'm going to put this on the first position because this is the important file I'm going to work on. So we have `$posts = Post::get();` we are going to call `get()` to select all the posts. Now we take the posts and we're going to pass `posts` right here. However, if we want to order posts by `created_at` in descending order, which means that the latest post to be at the top, we're going to call `orderBy('created_at', 'desc')`. We can also use `latest()` by the way which will use the `created_at` for ordering. One of the ways is to use `latest()`. Another way is to use typical `orderBy('created_at', 'desc')`. Now we're passing the posts into dashboard.

Now let's open the dashboard and we're going to iterate over posts right here and render them. `@foreach ($posts as $post)`. And we need now some sort of template to output the post information. Let's go into Flowbite and find a post card. I want something like this: "Read more" with an image. I see a version with an image – okay, that's pretty cool. I'm going to copy the following and paste here. We need to format the code. Let me actually save this. And we're going to have a look. Now we're going to see 100 posts right here because we have actually 100 posts in the database. And this is actually repeated 100 times.

However, there are a few things I want to adjust. First is that I think we don't need these classes here at all. Let's just give it `mt-4`. And we also can give it this `text-gray-900` and remove that part. Format document. Save it. Okay, that's nice. Now let's have a look. What do we have? Max width small. We can remove this. Let it be on a full width. Okay, like this. I want to use an image as well. Actually this is the image but it was not copied as a full version. So I'm going to copy image address and I'm going to put that image right here. Now let's see. Okay, this is not ideal how I want but I'm going to adjust this. So this is an image. Let me take out this. This is my post and I'm going to put that image on the right side. So this is `<div>`, this is image and let's give the following div `flex`. Now they should be side by side. However, this also needs some restriction in terms of width like the class. I can provide `w-36` maybe, and let's give it also `h-36`. The image is actually rounded at the top, which is not what I want. I want rounded right large – the right side to be rounded. Let's give this one `flex-1` to stretch fully. Not bad.

Now let's fill that information actually through the `$post` variable such as title. So right here inside this `<h5>` we are going to output `{{ $post->title }}`. Inside the following paragraph – actually this should not be paragraph – I'm going to change this into `<div>` and like this. And I'm going to output right here `{{ $post->content }}`. So we see post title, post content and it changes for every post. As you see the image is the same image is hardcoded and we're going to come back to this. At the moment the images are kind of broken in the database. So we can try to output that but they are actually broken. Okay, anyway, we can leave the image to be hardcoded and we will come back to this when we actually implement uploading images.

We want the image to have the full height like something like this. So let's give it also `h-full`. That's pretty cool. We have `object-cover` and that is nicely aligned. I'm going to also shrink/reduce the content. So for this I'm going to use the `Str` facade right here:

```blade
{{ Str::words($post->content, 20) }}
```

I'm going to save that. And now I see only 20 words outputed there. That's looking nice.

However, we are displaying 100 posts at the same time, which is not ideal. So we want to implement pagination. Now let's go into `PostController` and instead of calling `get()` right here on `$posts`, we're going to call `paginate(5)`. Now if we go in the browser already and refresh it, we're going to see already result. So we see 1, 2, 3, 4, 5 posts and nothing has been changed inside the dashboard. So we are still accepting `$posts` in the following way. However, there is one difference. If we take these `$posts` and print that using `dd($posts)`, refresh it, we're going to see that the `$posts` actually is an instance of `LengthAwarePaginator`. However, this also implements a `Collection` and that's why we are able to iterate over the `$posts` which is actually an instance of this `LengthAwarePaginator`. However, there are few more things available on the `$posts` variable that is not available on typical collection. For example, for pagination, we can actually do `{{ $posts->links() }}`. We're going to save that. Refresh the page. However, we need to remove this `dd`. Save. Refresh it. And down below we see the following pagination links. And we see also the following information showing "1 to 5 of 100 results". And we are on the first page. So the first page is actually kind of active. And look at this – we navigate and in the URL it also displays the page parameter, and we see the results are changing right here. Everything actually works out of the box. So we don't actually need to do anything at all.

If you want to customize how many links you want to be displayed before and after current active pages, like 10 is active at the moment and we see three on the left, three on the right. So then on this `$posts` variable we can use `onEachSide(1)`. So if I save this and refresh it, now we're going to see only one number is before 10 and one number is after 10. And I think that's better because now the pagination size is slightly smaller.

If you want to customize the pagination styling right here, then we are going to open terminal and we're going to execute:

```bash
php artisan vendor:publish --tag=laravel-pagination
```

Hit enter and a couple of assets files were published. Look at this – copying directory from `vendor/laravel/framework/src/Illuminate/Pagination/resources/views` into our project which is `resources/views/vendor/pagination`. Now let's have a look under `resources/views/vendor/pagination`. Look at this – we have pagination for different versions: Bootstrap 4, 5, default Blade, we have also Semantic UI, simple Bootstrap 4, simple Bootstrap 5, and we see also simple default and simple Tailwind. We also have simple pagination capabilities. And to apply simple pagination, we need to open the controller and instead of `paginate()` right here, we need `simplePaginate()`. We save this and have a look in the browser. And we see only "Previous" and "Next" icons. So in one case it might be this what you actually want. So it depends on your choice. I'm going to actually stick with this `simplePaginate()`. However, I want to show you how you can customize the pagination. So I'm going to get back to this and then let's have a look inside `resources/views/vendor/pagination`. So we can open this `default.blade.php` and let me actually delete everything and just write "one". So we save it, refresh it. Okay, the default one is not what it is using. It is actually using the version which is `tailwind.blade.php`. So we're going to delete everything. Save. And now the pagination is gone because we actually modified the Tailwind version. So if you want to customize, this is the place where you need to have a look and change how the links are outputed. For example, if you want to only one link to be displayed and not two, then you need to have a look here in the following area.

However, you can also create your own custom pagination Blade file and not publish anything and whenever you go into dashboard and whenever you provide `links()` right here, you can provide your own Blade file such as `vendor.pagination.default` – we can save that and have a look. So this is the default – basically no styling at all. So we're going to stick with this `tailwind` Blade. However, you can customize this as you want. So I'm just going to customize it. I wanted to show this to you. I'm going to go with this `simplePaginate()` because I actually like this. Refresh it. Okay, that's pretty cool.

Laravel's Blade template engine is actually full of directives. The single directive what we have used so far was actually the `@foreach` directive. Now if you have a look in the documentation, one of them is `@if` and that works in the following way: `@if (condition) ... @elseif ... @else ... @endif`. We have `@unless` which is opposite of `if`. We have `@isset` and `@empty` to check the existence of a record or data inside the record. We have `@auth` as well – the user is authenticated, `@guest` – the user is not authenticated and so on. So I'm not going to talk about every single directive what is available right here. Instead I really encourage you to have a look in the documentation, just read it, understand what directives are available and then whenever you need them, you know where to find more information about the directives.

However, I'm going to talk about `@forelse`. This is pretty interesting one and I'm going to use this right here. So right now I'm going to truncate the database – I'm going to comment out the post creation code in the `DatabaseSeeder`, so we only have categories but no posts. Then I'll re‑seed: `php artisan migrate:fresh --seed`. Now we need to authenticate. And on the homepage, look at this – I don't see any categories, I don't see any posts. And this is interesting. However, I expect kind of a different result. If we go in the dashboard right here, instead of `@foreach` I'm going to change this into `@forelse`. And then we have right here `@empty` case. And finally we have `@endforelse`. Inside the `@empty` and `@endforelse` is the place where we're going to output the blank text: "No posts were found." So I save that.

Now we see "No posts found." Let's give it `text-gray-400` to make it slightly darker and `py-6` to give some height. Good.

As for the categories, we can leave this but you get the idea. So we can use this `@forelse` to display an empty message. Again, have a look in the documentation. We're going to step by step use some of the directives, but not every directive will be necessary inside our project. So again, I recommend you to have a look in the documentation, find out more about what directives are available and yeah, that's it.

---

## Blade Components and Slots

Now let's talk about the components. I'm going to show you also documentation from Laravel official docs regarding the component section. I also recommend to have a look after this section is completed. Components are reusable piece of code mostly related to UI. The whole purpose of the components is that we don't repeat the code. We create one component, let's say a button component, and we use that button component in many places in our UI. So we will need a `PostItem` component into multiple places. So this is what I'm going to do. I'm going to create now a new component `PostItem`:

```bash
php artisan make:component PostItem
```

There are three types of components. One is class‑based component which means that there is a PHP class associated to a Blade file. Second is view‑only components where we only have the Blade file. Third is inline components where we only have a PHP class. Now let's create a class‑based component. `php artisan make:component PostItem`. Two files were created. One is under `app/View/Components/PostItem.php`. Let's open this. Second under `resources/views/components/post-item.blade.php`. The naming is corresponding – `PostItem` has given the exact same name we gave to the component name and the `post-item` of the Blade file is the dashed version and this `PostItem` actually renders the `components.post-item`. You can change this if you want. So you can move this `post-item.blade.php` file from `components` folder into somewhere else and you can do it like this.

Typically the component with a class is necessary and required when you want to put some heavy logic inside your component such as selecting data from the database or make some heavy manipulation on the data. So in this case the class would be necessary. So for `PostItem` I don't think the class is actually necessary. So I'm going to delete this `PostItem` class and I'm going to also delete this `resources/views/components/post-item.blade.php`. But instead I'm going to regenerate the artisan command and provide `--view` which means that I only want the view to be generated. So as you see `post-item.blade.php` was generated.

Now let's go into dashboard. And this is the post item. So I'm going to actually copy this. And right here, I'm going to use the component. When using the component, we should start this with `<x-`. So every component basically used with an HTML tag but with `x-` prefix. So `<x-post-item />`. And we are already using the component. Optionally we can do like this – we can have this opening and closing tag. Both are going to work in this case because we don't have any posts. We don't see any kind of result right here. So let's uncomment the post creation in the `DatabaseSeeder` and re‑execute `php artisan migrate:fresh --seed`, refresh, re‑authenticate. We get an "undefined variable post" – okay, where is that? We are using `$post` variable right here but we have to provide that post here as well. So to provide a parameter to a `post` property, we need to use `:post="$post"`. Then that `$post` will be accepted as a `$post` variable inside this `PostItem` component.

So if we are using a variable inside this `PostItem` component which is called `$myPost` as an example, then there are two ways to provide that property. One way is `my-post` and second way is actually in the same way we are using with the camel case notation `myPost`. In our case we are actually using a `$post` variable. So let's stick with `post` in the following way: `:post="$post"`. So this `post` variable given into the `PostItem` component is going to be the following one. We save, refresh – now everything is good and data is actually outputed. So now we can call this `$p` for example and then we can provide `p` right here. That's going to also work.

Now let's create one more component in this case for categories. And this is going to be the component itself. Let's bring up the terminal and execute:

```bash
php artisan make:component CategoryTabs
```

I want this to be a class‑based component. Meaning I need PHP class as well as the Blade file. Let's open this `CategoryTabs` and let's work on right here. I'm going to open this `PostController` and I'm going to take out the part that selects categories. From the `PostController` I'm going to put this in the `__construct()` right here. And there are two ways to pass data from this `CategoryTabs` class into the Blade file. One is that we can define `public` properties inside here and second is that we can do the variable declaration right here inside the `render()` method and when we render this view file, we can provide `categories` in the following way. So let's make sure we import these categories: `use App\Models\Category;`.

Now we are passing those categories inside these `CategoryTabs`. Let's go into `PostController` and remove passing categories into dashboard. Let's go into dashboard and we're going to take out this part and we're going to use `<x-category-tabs />`. In this case, the component `<x-category-tabs />` does not accept any kind of props. And the data inside this `<x-category-tabs />` is given from the `CategoryTabs` component from the following way. So if I save this right now and refresh in the browser, we are going to see categories right here. And that's pretty cool. So we make the controller a little bit cleaner.

If we go into `CategoryTabs`, the second way is actually to define `public` properties as I mentioned and we actually don't need in this case to give anything into the `render()` as an argument. Every `public` property defined in this `CategoryTabs` class are actually variables converted into variables into the following `category-tabs.blade.php` file.

If we want to pass some extra data to the `<x-category-tabs />` component, we can provide it in the following way. When we have a class‑based component, let's say `name="Zura"` as an example. So we're doing this not for the project but to learn something new. So we're providing `name="Zura"`. Now if we go into `CategoryTabs` we can accept that `name` right here inside the constructor: `public string $name`. So now `name` is a required prop and we are accepting that prop `name` and that `name` variable is available inside `category-tabs`. So what we can do is basically append `$name` into every category name. So save, refresh. Now let's see. "Unresolved dependency resolving parameter" – okay. Let's go into dashboard. We don't need colon in this case, we just need `name="Zura"`. I will explain why. We need colon when we are binding a variable like we did right here. So we are binding `$post` as a variable and we need to tell the component – tell Laravel – to evaluate that variable using this colon. So I'm providing this colon and telling "hey Laravel, because I have colon here this is a variable, so evaluate the value and pass the value into a `post` variable". So in this case if I leave a colon I'm telling Laravel "hey Laravel, `Zura` is a variable, evaluate that" which is not actually correct, right? That's why we don't need this colon in this case. Laravel will treat this as a string value and convert this into a `name` variable. And just like this we have "Zura" appended to every category name. So this gives you the possibility to add as many parameters to your class‑based components as you want and then you can simply define them as `public` properties right here.

Second thing are about slots. Let's say that we want to customize the default message such as "No categories" – let's say "No categories found". How we're going to do that? Let's go into `category-tabs.blade.php`. Anything what we put inside this opening and closing `<x-category-tabs>` usage is going to be converted into a predefined variable called `$slot` and we can use that `$slot` wherever we want as an example. So we can use again `@forelse` here, `@empty` here, and `@endforelse` here. So in this case we can use that predefined variable called `$slot` and that `$slot` will be everything whatever we put in between the opening and closing `category-tabs`. So I'm saving this. And now because we have categories, we don't see any output here, but let's actually output this `$slot` somewhere else. Now we see "No categories" and that's also pretty cool.

We also have named slots capabilities which we don't need specifically in our project but I encourage you to read the component section. So it's a pretty interesting and large section. Just below the Blade directives, the components, we can see this "Slots" right here and you can have a look and you can find out how you can actually create named slots as well. And again this is pretty interesting topic. So just have a look in the documentation on that.

---

## Layout Customization and Vite

Now let's work on the layout side a little bit. First if we have a look in the browser, we don't need "Dashboard" right here. Also the URL should not be "dashboard" and also I'm going to replace this Laravel logo into something else. So let's start with the logo and I'm going to use the Medium logo because I'm actually creating a clone of Medium. Let's actually try to find the PNG version. That's pretty cool. We can open this in the browser. And now I'm going to save this into my home directory: `herd/laravel-course/public/logo.svg`. Let's open VS Code. And we see `logo.svg` right here.

Now let's go into layout and replace the logo. The layout is under `resources/views/layouts/app.blade.php`. Now let's talk a little bit about layouts and explore that in more depth.

So inside `layouts` we have `app.blade.php` and `guest.blade.php`. Let's open `app.blade.php` and have a look. So we have this boilerplate HTML code and we are outputting the `app.locale`. The `app` is actually whatever we have written inside `.env` file. That's it. So the locale can be actually in the format `en` or `en_US`. And in this case using `str_replace()` we are replacing `_` with a `-` – so if the format is `en_US` we are replacing with the dashed version of it right here. So then we are outputting the `config('app.name')`. And right here our application name is "Laravel". We can change this and call this "Medium Clone". However, whenever we have space, we need double quotes. Now our application name is going to be "Medium Clone". We can already check in the browser. Look at this – right here we see "Medium Clone".

Then down below we are outputting CSS and JavaScripts using the `@vite` directive. So this is a directive. Directives have many different purposes and one of them for the `@vite` directive is to actually properly handle this. Now let's understand how this actually works. So if we save it and if we have a look in the browser, let's actually try to authenticate and then have a look in the browser. So right here in the following area the files are included in the following way. So first it is including the `@vite('resources/js/app.js')` and it's also including `@vite('resources/css/app.css')`. This is done by the Vite server and Vite is what we have running on the first place. And this is a Node.js Vite server which is typically responsible for hot reloading – when we change something it is going to reload, or when we change some JS and CSS it is going to perform the build and reload.

And in this case Vite is what is handling importing these CSS and JS. So if we stop the Vite server right now and refresh the page, look at this – right here something was changed and that something is that we don't see `@vite` anymore. Instead the CSS and the JavaScript are imported from the `build/assets` folder with a hashed name. If we have a look in `public/build/assets`, we see the following CSS and JS files which are imported from here. If we check in the browser, let's refresh it. We see some styles are ruined and that's because the build was performed initially when we created the application. After the build has been done, we modified our project, added more CSS classes into our project and build has not been run since then. And those CSS classes which we used in our project are not in a final build of the CSS file which is available in `public/build/assets`. As an example, we created a `PostItem` component with its classes – we have a button "Read more" right here – but those classes are not in a final build of this CSS and that's why these tiles are actually lost. However, if we execute `npm run build`, it is going to perform the build on the latest version of source code what we have. It is going to generate new CSS and JS files which have a new hashes. And if we check in the browser, everything is there. Everything is up and running.

But we need to have `npm run dev` up and running because when we are developing, we want the server to listen to every change what we make. And whenever we do `npm run dev`, it is going to create the following `.vite/hot` file. And if that hot file exists, then the loading happens from the following URL which is actually the location of our Vite server. So this is where our Vite server is actually running – `localhost:5173`. This is a Vite development server that provides hot module replacement for your Laravel application.

Now here is another directive: `@include`. The whole purpose of the `@include` directive is to include another Blade file into the following location. So if we follow the following Blade file `layouts.navigation`, we see that it's a typical `<nav>`. It has a `x-data` attribute which is AlpineJS. And we might talk about AlpineJS in the later sections but for now you can just not pay attention to this. You can skip that.

So we are using other components such as `<x-application-logo />` and this is a component which comes with Laravel Breeze. So this is just a logo – nothing else. Then down below we have this `<x-nav-link>` component which is also a component which comes with Laravel Breeze. And look at this – it also defines props. What props that specific component actually needs? It needs an `active` prop. So there are PHP directives as well and using `@php` and `@endphp` you basically define typical PHP variables and based on `$active` in this case, we define `$classes` variable which is then given into the following `<a>` tag. So `attributes` is another predefined variable which has couple of methods and one of them is `merge()` – to merge the classes, the existing classes into these classes. The `class` attribute might be given into this `nav-link`. So right here we can actually give other classes. So in this case as you see we are providing `href` right here which is something strange as well. And this is actually generating the route based on the name. So if we open `web.php`, we see right here a route which has `name('dashboard')`. So we have a route with a name `dashboard` and its corresponding URL is actually `/dashboard` and using the following `route()` method we are actually generating a route URL based on the following name. Then we have this `active` property right here providing `request()->routeIs('dashboard')` – and `dashboard` again right here is a route name. So if `request()->routeIs('dashboard')` is true, then we're providing `active` to be true. That evaluation – because the attribute has a colon in front of it – inside this component Laravel evaluates that expression and gives the value to the attribute `active`. So this expression will evaluate either `true` or `false`. If the route is `dashboard` it is `true`. If the route is not `dashboard`, it is going to be `false`.

So we actually don't need this "Dashboard" menu item. So this is something I'm going to remove. I'm going to also remove this application logo. Or maybe we should actually replace this with something else. And that something else is our image. What we just downloaded, it's going to be under `image/logo.svg` – but the image is directly inside the public folder, so we should do something like `<img src="/logo.svg" class="h-8" />`. Now as you see this is a huge logo and we probably need to provide size to it.

Now we have the Medium logo right here. We don't need the "Dashboard" link. We can close this application logo. We don't need the "Dashboard". So we're going to remove that. So again, we have a couple of components like the `<x-dropdown>` is a component and that dropdown component is coming from the component section `dropdown.blade.php`. And we have the `<x-slot>` which is a custom slot of that component inside which we render the button. We have the currently authenticated username displayed here. We access the currently authenticated user throughout the `Auth::user()` and then we access the `name` of that. So we have some SVG icon, dropdown link, the `__()` function is actually used to translate the given text into the user's current locale. We don't create a multilingual website, so it's not going to hurt. It will just return the same thing what we have here.

We have this hamburger menu. I'm going to minimize this. And down below we have this responsive navigation menu. This "Dashboard" was actually removed as soon as I saved the file. And inside responsive navigation menu, we're going to also remove "Dashboard". Save. And now we don't have "Dashboard" in this navigation anymore. So we have Medium here. Everything seems to be great.

However, I want to do one important thing. So here we are outputting the authenticated user email as well. As you see, I want to make some changes. First, the dashboard is not ideal. Let's actually go to the homepage. So, dashboard is not ideal. I want this to be not "dashboard", but a homepage. So what should I do for this? Let's go into `web.php` and I'm going to change this route from `/dashboard` into just `/`. This route name actually is going to be used into many other places. If we search for `route` with the case‑sensitive and as a word, it's going to be used in many places. So inside whatever is generated by Breeze it is using that route name. So I'm a little bit cautious and I don't want to change the route name `dashboard`. However I can do this – I can then go to all the places and change the name `dashboard` into something else such as `home`. But I'm going to leave the route name. And this is why I actually like giving route names to the URLs because the only thing I'm going to do is just change the URL, not the route name. And now the `/dashboard` doesn't work. However, `/` actually works. And whenever we authenticate, the default URL is now `/` and we are on the `/` page.

Second is that on the `PostController` if we go inside the `PostController@index` we are actually rendering `dashboard` and this is not ideal. This is not what I want. I want this to be a convention – that `PostController` should render a Blade file which is located inside a `post` folder. So if we go into `resources/views` and inside let's say inside `views` we're going to create a new folder and let's call this `post`. Inside `post` we are going to put this `dashboard.blade.php` – we're going to move it and I'm going to also change its name from `dashboard` into `index.blade.php`. So this is a convention now. We have a `PostController` – where's the `PostController`? Okay, let's find `PostController` and `PostController@index` should render a view which is located into `post` folder and the view is called `index.blade.php`. Now if I save this, nothing should be changed into the page. Actually something is changed – from index refresh it. Yeah, when we refresh, nothing has changed and now we have more like organized structure on the backend side. On the Laravel side we have `PostController`, we have `post` folder and we have `index.blade.php` inside the `post` folder and that is actually really good.

One last thing I want to touch is the layout section from this `app.blade.php`. So we talked about this `app.blade.php` and we talked about this navigation – we covered most of it. However, inside the `app.blade.php`, we also have this header section checking if the `$header` variable exists. If it exists, we are outputting that. If it doesn't exist, we don't do anything. And then we are outputting the `$slot`. So this `app.blade.php`, which is the main layout, is actually a component. And because it is a component, we are actually using a slot right here. So now if we go into `index.blade.php` which was previously a `dashboard`, we are using this `x-app-layout`. But pay attention to one thing – we are using this `x-app-layout`. But the file is actually located inside `layouts`, not `components`. So typically when you want to use a component that needs to be located into `components` folder such as `application-logo`, and then we need to use that with `x-application-logo`, but that layout is kind of special. No, it's not special but it is customized based on the view `app-layout` class. So if we have a look in the `app/View/Components` folder, we see the following `AppLayout`. In a similar way, we created `CategoryTabs`. We have `AppLayout`. And the `AppLayout` actually renders the file from `layouts.app`. So in this case, it doesn't matter what Blade file you are going to use right here. When rendering the component Blade file, the main thing is that what is called to the class and class is called `AppLayout`. That's why in our file we are using `x-app-layout`. If we go ahead and rename this and we call this `MyAppLayout` in the following way, then we should use `x-my-app-layout` right here as well. I hope this makes sense.

In the same way we have the `GuestLayout`. However, it is not relevant to us. So we have the `GuestLayout` and then some of the pages we are using the `GuestLayout` such as the authentication pages. Actually `GuestLayout` is relevant for the authentication pages. So it is using this `GuestLayout` and there also exists `GuestLayout` similar to `AppLayout` inside the `app/View/Components` folder. And we can follow this Blade file and we can see what the `GuestLayout` actually looks like.

---

## Creating Posts: Forms, Validation, and File Uploads

Now let's start working on adding a new post. First I'm going to add a button right here next to "My User" to create a new post. Let's open `navigation.blade.php` and find where is this users dropdown – settings dropdown. It's the same as settings dropdown. And we're going to put the button right here. And for button I'm going to use the following component `<x-primary-button>`. Let's actually write first "Create Post". That is the button. Okay, so it is not ideal. So let me put this in a `<div>`. Let's give this `flex` and `items-center` and put this button down inside. Okay, that's nice. Maybe we can give it also a `ml-4`. So that whenever we click this, it is going to redirect us to something somewhere.

We're going to move this to the right side. So this is what I'm going to do. I'm going to take everything, put it inside `<div>`, give it `flex` and we are going to align everything with `justify-between`. I save this. Now we have this "Create Post" right here.

Now when we click on this "Create Post", we need to show the create new post form. Let's open `web.php`. We're going to define a new route to create a new post. Inside the `PostController` we have `index`, `create`, `store` and so on. So we need to use this `create` to actually render the create post form. So from here let's just return `view('post.create')`. We don't have that `post.create`. So we're going to create that. Let's go into `resources/views/post/index.blade.php` and let me actually copy and paste that `index.blade.php`. However, we are going to call this `create.blade.php`. Now let's find the place where we output the data – that is it and this is also it – the pagination we can delete and the create post form should go here.

Now if I click on this, we need to map this into the correct URL. So let's go back into `web.php` and we're going to define a new route:

```php
Route::get('/post/create', [PostController::class, 'create'])->name('post.create');
```

and creating a new post requires the user to be authenticated and the email needs to be verified as well. So we are using these two middlewares `auth` and `verified` just like we use this for `index` and we give it the name `post.create`. Now we can use the following name to generate a route. So we go into `navigation.blade.php` and find the following place and we're going to use inside double curly braces `route('post.create')`. We save this and in the browser when we click on this "Create Post", it is going to open the following form: "Create Post".

Now let me close everything and we're going to reopen `post/create.blade.php` and we're going to work right here. Let's give it `p-8` and we're going to define a `<form>`. Inside action we are going to use a new action – we're going to define a new route and we are going to use `PostController@store`. So this is going to be the function which will be executed whenever we submit the create post form. For now let's use `dd(request()->all())` and print everything request all.

Now let's go into `web.php` and we're going to define a new route. However, I'm going to group now routes into a single one. So instead of repeating this `auth` and `verified` every time, I'm going to create a group route middleware. So I'm creating a middleware group providing `auth` and `verified`. Then I'm calling `group()` right here providing a closure and in between inside that closure function we are going to put these routes. Obviously we don't need these middlewares `auth` and `verified` anymore.

We haven't talked much about middleware. I think basically we mentioned it very first time and we can even learn how to create our own custom middlewares but for now you can just remember that the following routes will only be accessed if the user is authenticated and if the user's email is verified. So typically middlewares are special classes or functions (they may be functions as well) which sit in between the user's request and the controller and action until it reaches to the point where the code needs to be executed. And the purpose of the middleware is to validate the request. It might block the request or it even might allow the request but modify the returned response to the user. So in this case we are just restricting the access to posts as well as create new post page only to authenticated and verified users.

Now we are going to create one more route but in this case we are going to listen to `POST` method. When a new post is created – `/create` – we are going to use `PostController@store` method and let's give it name also `post.store`. We're going to use this `post.store` to generate an actual route from inside the Blade file. So if we open this `create.blade.php` right here we're going to use `route('post.store')`, we're going to give it `method="POST"` and inside we can already put some inputs and buttons.

For this I'm going to open `login.blade.php` and I'm going to actually copy the inputs from the login form. So I'm going to copy this email address and then I'm going to duplicate it. This is email address – we can call this `title`. So this is the title of the post. So that's for the title. I'm going to use this multicursor functionality to actually rename it everywhere. This is going to be `title`. So for `title`, the `id` is `title`, the value, the label is going to be `Title` again. We are using this `__()` function which comes with Laravel Breeze and that actually makes it translatable. We aren't using translations but we can leave this. Inside `type` we can just provide `text` – it's input type `text`. Inside `autocomplete` we can remove that part, we can give it `autofocus` and I think the rest we can keep.

Now we have this title. So we can go ahead and now create another field which can be a textarea field. This is going to be the `content`. `<x-text-input>` – do we have textarea available inside the ready components? I think we don't have textarea as I'm looking at it right now. So let's actually duplicate it – `text-input`, copy and paste. Now let's rename it and give it `input-textarea`. Let's open this `input-textarea.blade.php`. We're going to change the tag into `<textarea>`. And we need the closing `<textarea>` tag as well. So everything else can stay as it is.

Now we open this `create.blade.php`. And inside this `content` section, we need `input-textarea`. Now we're going to use the following input inside create – `<x-input-textarea>`. We can remove this `autofocus`. It should be `required`. However, we're going to change the title from `Title` into something like `Content`. And this should have `content` as well. We save. Now let's have a look. "Unable to locate a class or view: input-textarea" – okay, `t` is missing. `InputTextarea` – we save. Refresh. Now we see the content. Let's actually add margin top – `mt-4`. Now we see the content and we can increase these textarea rows as well.

Now we're going to add an image field as well. Let's add a file input. For this I'm going to copy the title field, paste it here. This is going to be `image`. Instead of `<x-text-input>`, I'm going to use a plain `<input type="file" name="image" id="image" />`. It's going to be for `image` – name `image`. And we're going to use this. I'm going to explain everything right here. So we have this image. We're going to give it label `Image` as well. And then the title needs slight margin top like `mt-4`.

Now we need a submit button down below. We're going to use `<x-primary-button>` and let's give it text `Submit`. Let's also give it `mt-4`. Cool. Now let's choose an image. Let's give it some test title and give it some content. Click on submit. The page is expired. And this is something that was actually expected. And what does this actually really mean? "Page expired" is this `419` code and it's related to CSRF. So this means that the submission happened from an invalid source and that typically happens because we don't submit the CSRF token. And what is a CSRF token? Let me first use `@csrf` directive right here. `@csrf` which actually generates the following input field. So if we access the form again, we need to access `/post/create`. Now when I choose an image or maybe let's check the page source first. I want to find this form and this is the form and inside there now we have this input hidden input field which has name `_token` and the value is the following unique non‑guessable string. So now Laravel generated the following string and gave it in our browser which means that now if you submit the form you have to send the same token to me so that I know that you are the same trusted person who just tried to open the form and that's actually very good protection.

Now if I submit this test title, we can provide test content. Click on submit. Now we get the following data – we get the `image`, however, for `image` we just get the image name and we're going to fix that. We get the `title`, we get the `content`. So we get everything – `request()->all()` – that is what it contains. However, let's go into `create.blade.php` and we're going to change this `<form>` and add `enctype="multipart/form-data"` which actually gives you the possibility to submit the files. So now we're going to choose the image and content and click on submit. And now look at this – we have this title, we have the content. Now `image` is an object and we can expand this and we can see every information about this image. We can see the original name, we can see the mime type, we can see the path of that, we can see this is the original path, this is the path where it was actually uploaded. We have also the tmp path and many other things like we can see size and so on. So using the following information we can actually perform the validation and that uploaded file has a couple of useful methods as well to save that information on a file system or upload it on a cloud‑based system such as Google Drive or S3.

Now we need to open `PostController` and we need to perform the validation. Validation can be performed in the following way:

```php
$validated = $request->validate([
    'title' => 'required',
    'content' => 'required',
    'image' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048',
]);
```

We can also add `category_id` validation. We'll add that later. So we have `title`, `content`, `image` validation. And we also need to define the `category_id` on the request as well. So let's do this. I'm going to add one more field `category_id` which needs to be required and `exists:categories,id`.

Now we're going to open `create.blade.php` and we're going to display a categories dropdown as well. So this is actually image. We're going to change the comment into `Image`. We have the title and then I'm going to duplicate this title and we're going to have categories. So we can call this `category`. The label is going to be `Category`. We're going to use `category_id` here as well. I'm going to explain every single detail. Let's just finalize the form category. Instead of `<x-input>`, we will need a select. So we are going to do a basic `<select>` and we need then `<option>` – one option is going to be "Select a category" and then we're going to have `@foreach` we're going to iterate over `$categories`, take `$category` and output inside `value` we need `$category->id`, but inside the text we need `$category->name`. Now we don't have `$categories` in the following file. So we're going to pass that from the `PostController` from the `create` method. We're going to pass that categories: `$categories = Category::all();` and then we're going to pass them right here – `return view('post.create', compact('categories'));`. Now we save this and we have a look in the browser. Refresh it. We see categories right here. However, it actually needs CSS styles. So what I'm going to do is I'm going to take those classes from the text area and I am going to provide those classes into the following `<select>`. However, we also need `category_id` as a name. We also need `category_id` as an ID. And let's provide those CSS classes as well: `block mt-1 w-full`. Now we have the following dropdown. Great.

Now we have to display validation errors. When we submit without required fields, we get errors. Laravel automatically redirects back with errors and old input. We can use `@error` directive to display errors, and `old()` helper to repopulate fields.

For example, for the title field:

```blade
<x-text-input id="title" name="title" value="{{ old('title') }}" />
<x-input-error :messages="$errors->get('title')" class="mt-2" />
```

We'll do similar for others. Also for the select, we can use `old('category_id')` to set `selected` attribute.

Now we'll handle the store method in `PostController`. We'll get the validated data, store the image using the `store()` method on the uploaded file, generate a slug using `Str::slug()`, add the authenticated user ID, and create the post. We'll also handle the `published_at` field later.

We'll also need to create a symbolic link using `php artisan storage:link` to make the uploaded images publicly accessible.

Now we have a working post creation.

---

## User Profile: Adding Columns, Updating Profile, Avatar

Now I want to start working on the user's profile page. Right here on the following page I want to add couple of fields such as avatar, username, and bio. So where we are going to replicate the functionality and that's why I'm going to work on this right now.

However, in the `users` table, we don't have those columns right now. And I'm going to open this migrations and let's open this `create_users_table` and have a look. This is the table which creates users, password, remember tokens, and sessions as well. There are two ways. One way is we're going to update this file and add new columns right here, which basically means that we have to rerun all the migrations, drop all the data we have created, drop the posts, drop the user and recreate them. Second is going to create a new migration file. I'm going to explain both of the cases.

So if you're working locally, if you don't have your changes pushed to the server, if your colleagues have not pulled your changes, then it is actually okay to update an existing migration file. However, if you imagine that the following version is already pushed, it is already on the server or your colleagues already have this code, it is not a good idea to update the same migration file and then you have to tell all your colleagues that "oh you know what I updated an existing migration file and please rerun all your migration files meaning drop all your data what you have in your database" which is not ideal and even more on production you cannot rerun your migrations meaning dropping all the data, so you should actually create new migration files.

Let's see both ways. So I'm going to go in Artisan. To generate a new migration, we're going to execute:

```bash
php artisan make:migration add_columns_to_users_table
```

The migration file was generated. We open that. We already see that Laravel detected that we want to do something with the `users` table and it generated the following schema. Next is that we're going to add `string username` unique after `id` – that's fine. We don't need first name and last name, however we need `image` – so let's provide `image` here which is nullable after `email_verified_at`. That's fine. And we also need `bio` which is going to be `text` – nullable after `image`. And just like this when we execute the new migration like `php artisan migrate`, it is going to apply only these three columns. And this is how you should typically do when you have already pushed and run migrations on production server or your colleagues.

Since we are in development, we can also just update the existing `create_users_table` migration and rerun `migrate:fresh`. We'll do that for simplicity.

Now we'll add `username`, `image`, `bio` to the `users` table. We'll also update the `UserFactory` to generate a `username` using `Str::slug($this->faker->name())`.

Now we work on the profile edit page. We'll open `profile/edit.blade.php` and update the form to include `username`, `image` (avatar), and `bio`. We'll need to update the `ProfileUpdateRequest` validation rules to include these fields. We'll also handle the image upload in the `ProfileController@update` method, using the Spatie Media Library later, but initially we can store the image manually.

We'll also display the avatar on the profile page using `<img src="{{ Storage::url($user->image) }}">`.

Now we have a working profile update with username, avatar, and bio.

---

## Post Details Page and Read Time

Now I'm going to start working on the post details page. If you have a look on Medium and take one of the posts from Taylor Otwell, we see title, avatar, name, read time, follow button, and we have the description. We are going to only implement claps (likes). We are not going to implement comments.

We'll define a route to view a single post. In `web.php`:

```php
Route::get('/@{username}/{post:slug}', [PostController::class, 'show'])->name('post.show');
```

We'll use route model binding with custom key `slug` for the `Post` model. We'll also pass the `username` to the route.

In `PostController@show`, we'll return `view('post.show', compact('post'))`.

We'll create `resources/views/post/show.blade.php`. We'll display the post title, user avatar, username, read time, created at, the post content, and the clap button.

For read time, we'll add a method on the `Post` model:

```php
public function readTime()
{
    $words = str_word_count(strip_tags($this->content));
    $minutes = ceil($words / 200); // average reading speed
    return $minutes;
}
```

We'll display it as "X min read".

We'll also add a follow/unfollow button on the post details page using Alpine.js (we'll implement the follow functionality later).

---

## Following / Follower System with Alpine.js

Now we're going to implement the follow functionality. For this we need a `followers` table. We'll create a migration and model:

```bash
php artisan make:model Follower -m
```

In the migration, we'll have `user_id` and `follower_id`, both foreign keys to `users` table. We'll also add `created_at` but no `updated_at`.

In the `User` model, we'll define relationships:

```php
public function followers()
{
    return $this->belongsToMany(User::class, 'followers', 'user_id', 'follower_id');
}

public function following()
{
    return $this->belongsToMany(User::class, 'followers', 'follower_id', 'user_id');
}
```

We'll also define a method to check if a user is followed by another:

```php
public function isFollowedBy(User $user)
{
    return $this->followers()->where('follower_id', $user->id)->exists();
}
```

Now we'll add a follow/unfollow button on the profile page and post details page. We'll use Alpine.js to handle the click and send an AJAX request to a controller.

Create a `FollowerController` with a `toggle` method:

```php
public function toggle(User $user)
{
    $authUser = auth()->user();
    if ($authUser->following()->where('user_id', $user->id)->exists()) {
        $authUser->following()->detach($user);
    } else {
        $authUser->following()->attach($user);
    }
    return response()->json(['followers_count' => $user->followers()->count()]);
}
```

We'll define the route in `web.php` inside the `auth` and `verified` middleware group:

```php
Route::post('/follow/{user}', [FollowerController::class, 'toggle'])->name('follow.toggle');
```

In the Blade template, we'll add Alpine.js `x-data` with `following` and `followersCount` properties. We'll use `axios` to send a POST request to the route and update the UI.

We'll also create a reusable Blade component for the follow button so we can use it on both profile and post pages.

Now the follow functionality works with real‑time updates.

---

## Post Clap (Like) Functionality

Now we're going to implement the clap or like functionality. We'll create a `Clip` model and migration:

```bash
php artisan make:model Clip -m
```

Migration: `post_id`, `user_id`, and `created_at` only.

In `Post` model, define `hasMany(Clip::class)`. In `User` model, define `hasMany(Clip::class)`.

We'll add a method to check if a user has clapped a post:

```php
public function hasClapped(Post $post)
{
    return $this->clips()->where('post_id', $post->id)->exists();
}
```

Create a `ClipController` with a `toggle` method:

```php
public function toggle(Post $post)
{
    $user = auth()->user();
    if ($user->hasClapped($post)) {
        $user->clips()->where('post_id', $post->id)->delete();
    } else {
        $user->clips()->create(['post_id' => $post->id]);
    }
    return response()->json(['clips_count' => $post->clips()->count()]);
}
```

Define route:

```php
Route::post('/clip/{post}', [ClipController::class, 'toggle'])->name('clip.toggle');
```

In the Blade template, we'll use Alpine.js similar to the follow button to toggle the clap and update the count and the icon (solid vs outline).

We'll display the clap count on the post listing and details page.

---

## Category Filtering

Now we implement filtering posts by category. On the homepage, we have the category tabs. When a user clicks a category, we filter the posts.

In `web.php`, we'll add a route for category filtering, but since we want it to work on the same homepage, we can use a query parameter or a separate route. We'll use a separate route like `/category/{category}`.

```php
Route::get('/category/{category:slug}', [PostController::class, 'byCategory'])->name('post.byCategory');
```

We'll need a `slug` column on `categories` table – we can add it via migration. Or we can use the `id`. We'll add `slug` for better URLs.

In `PostController@byCategory`, we'll get the category, load its posts with eager loading and paginate, and render the same `index` view.

We'll also modify the category tabs to highlight the active category using `request()->routeIs()` and `request()->route('category')`.

We'll also add an "All" tab that shows all posts (when no category is selected).

---

## Displaying Posts on Homepage Based on Following

Now, for authenticated users, we want to show only posts from users they follow. On the homepage, we'll modify the `PostController@index`:

```php
$user = auth()->user();
if ($user) {
    $followingIds = $user->following()->pluck('users.id');
    $posts = Post::whereIn('user_id', $followingIds)->latest()->simplePaginate(5);
} else {
    // For guests, show all posts (or latest)
    $posts = Post::latest()->simplePaginate(5);
}
```

We'll also apply the same logic when filtering by category.

We'll also ensure that the "published_at" condition is applied: only posts with `published_at <= now()` are shown.

---

## Spatie Media Library Integration

Now we'll integrate the Spatie Media Library package to handle image uploads, resizing, and conversions.

Install:

```bash
composer require spatie/laravel-medialibrary
```

Publish the migration and config:

```bash
php artisan vendor:publish --provider="Spatie\MediaLibrary\MediaLibraryServiceProvider" --tag="migrations"
php artisan migrate
```

In the `Post` model, implement `HasMedia` and use `InteractsWithMedia` trait. Register media conversions:

```php
public function registerMediaConversions(Media $media = null): void
{
    $this->addMediaConversion('preview')
         ->width(400)
         ->nonQueued(); // or queued
}
```

In the `PostController@store`, instead of manually storing the image, we use:

```php
$post->addMediaFromRequest('image')->toMediaCollection('images');
```

We'll also configure the media collection to be a single file collection to replace old images on update.

We'll update the `Post` model to have an `imageUrl()` method:

```php
public function imageUrl($conversion = '')
{
    $media = $this->getFirstMedia('images');
    if (!$media) return null;
    return $media->getUrl($conversion);
}
```

We'll use this in Blade to display images, using the `preview` conversion for thumbnails and the original for the details page.

Similarly, we'll integrate the Media Library for user avatars, with a conversion for avatar (e.g., `crop(128, 128)`).

---

## Optimizing Queries (Eager Loading)

To avoid N+1 queries, we'll use eager loading in the `PostController@index`, `byCategory`, and `myPosts` methods:

```php
$posts = Post::with(['user', 'media'])->withCount('clips')->latest()->simplePaginate(5);
```

This loads user, media, and clips count in a few queries.

We'll also apply this to the category and my posts methods.

We'll add `withCount('clips')` to get the clips count without extra queries.

We'll also use `with` for the user relation in the profile page.

Now the number of queries is optimized and does not increase with more posts.

---

## My Posts Page, Edit and Delete Posts

We'll add a "My Posts" link in the navigation. We'll create a route and a controller method in `PostController`:

```php
public function myPosts()
{
    $posts = auth()->user()->posts()->with(['media'])->withCount('clips')->latest()->simplePaginate(5);
    return view('post.my-posts', compact('posts'));
}
```

We'll create `resources/views/post/my-posts.blade.php` that extends the app layout and renders the posts similar to the homepage.

On the post details page, we'll add Edit and Delete buttons only for the post owner. For delete, we'll create a form with `@method('DELETE')` and route to `post.destroy`. In the `PostController@destroy`, we'll check authorization and delete the post, then redirect.

For edit, we'll reuse the create form but with existing data. We'll create a `post/edit.blade.php` and a `PostUpdateRequest` for validation. In `PostController@update`, we'll update the post and handle image replacement using the media library's `addMediaFromRequest` with `toMediaCollection` (which will replace if we have a single file collection).

We'll also handle the `published_at` field, allowing the user to set a future publication date.

---

## Published At Feature

We've added a `published_at` column to the `posts` table. In the post creation and edit forms, we'll include a datetime input for `published_at`. The validation will be `date`. In the `PostController@store` and `update`, we'll include this field.

When displaying posts, we'll only show posts where `published_at <= now()`. We'll add a scope or a condition in the queries.

We'll also display the `published_at` date instead of `created_at` on the post listings and details page.

---

## Wrap‑up and Next Steps

That's it, my friends, and I hope you learned something new. If so, maybe you want to check my YouTube channel where I have over 300 videos. I create content around PHP and Laravel mostly and I have a ton of Laravel projects on my YouTube channel. You might find that useful. I also have two premium courses on my website thecode.com. I have a 24‑hour Laravel for beginners full course and I recommend to check its curriculum section and first few modules of this course are absolutely free. So you get the certificate of completion, you get the private Discord group, you get the full written notes of the entire course, and it has a couple of more great benefits. If you find that helpful, you're going to support the channel as well. Thanks for watching and I will see you in the next video.
