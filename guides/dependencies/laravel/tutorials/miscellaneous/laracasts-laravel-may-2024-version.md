# By Laracasts (May 2024 Version)

Getting started with Laravel is very straightforward, especially if you are coming from some other framework or platform. Anything that's MVC, which most things are nowadays, then well, you're going to be right at home because Laravel is an MVC framework. All we have to do is just translate what you know into the world of Laravel.

The first thing that you need is an environment for developing Laravel applications. For Mac and Windows users, the quickest way to get up and running is with Laravel Herd at `herd.laravel.com`. Just download and install it, and you're pretty much good to go. It gives you everything that you need. Now, if you are on Linux, there are many other options. One of those is XAMPP, but if you're on Linux or if you already have an environment for PHP, then you will need to be sure that you have Composer. Just go to `getcomposer.org` and then install it. Then you can create a new Laravel project using Composer, or you could do what I do and install the Laravel installer. That way, you can create a new Laravel project with just the `laravel` command, and you will be good to go.

If you install Herd, one thing you might want to check out is the General tab. There are Herd paths, so Herd is going to watch these paths and it's going to add local DNS entries for whatever projects that you have inside of those paths. So it's a good idea to create a new project inside of these paths, and if you want to add your own custom path, then you can do that. It's very straightforward: just create your directory, set it up here, and then you're good to go.

You can also create a new website. Just go to the Sites tab, click on the plus sign, and it's going to ask you how you want to create your new Laravel project. You can use no starter kit, Laravel Breeze, or Laravel Jetstream. I typically use the command line, so here I am inside of that Herd directory, and I'm going to use the `laravel` command to create a new project, and I'm going to call it `messages`—the idea being that the end user would be able to send me messages, and yeah, why not?

```bash
laravel new messages
```

So we are prompted to choose a starter kit, just like Herd offered, but in this case, I'm going to choose `none`. It's going to ask us what testing framework we want to use; I'm going to choose `Pest`. And yes, I want a Git repository. Then this is going to create our project, and then it will prompt us to choose a database. Now, if you're using Herd and if you're using the free version, it doesn't support databases, but really that's okay because Laravel has built-in support for SQLite, so that's the option that we are going to choose here.

Let's `cd` into our project and fire up the code editor, and let's hop over to the browser because Herd should give us a website that is `[http://messages.test](http://messages.test)`. And yes, great! If this didn't work, then we might need to flush our DNS cache, but here we go: this is the welcome page for every new Laravel application, or at least every new Laravel application that doesn't use any of the other starter kits. There's some differences between those, but let's look at where that is coming from.

Laravel is, of course, a framework that routes requests to some code that's going to execute. So if we go to the `routes` directory, there is a `web.php`. This is where all of the routes live for our web application, and we can see that there is a route that handles the `GET` request for the root of our application, and it simply returns the `welcome` view.

```php
<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});
```

This means we can create another route for a `GET` request for `/contact`. We'll have a function that simply returns—let's do this—let's have an `<h1>` that says "Hello Laravel".

```php
<?php

use Illuminate\Support\Facades\Route;

Route::get('/contact', function () {
    return '<h1>Hello Laravel</h1>';
});
```

And of course, if we navigate to `/contact` in the browser, then we will see that text: "Hello Laravel". Now, of course, naturally, we don't want to hardcode all of our HTML here; instead, we would want to use a view, just like the `welcome` view is being used up here.

Our views are inside of the `resources` folder and then `views`, and you can see this `welcome.blade.php`. The view engine in Laravel is called Blade, and all of our views begin with the name of the view `.blade.php`. All we have to do to tell Laravel which view we want to use is just use the name `welcome`. Behind the scenes, it's going to know to find the file `welcome.blade.php`. So that's all we have to specify, well, most of the time.

Inside of the `welcome` view, we can see that, well, it's a full-fledged HTML document, except that there's some other things, like here we can see that there's some double curly braces being used (`{{ }}`). If we scroll on down more, we see some directives like this `@if` directive and this `@auth` directive, and there are other directives that we are going to look at, but this is basically it.

What we could do then is create a new file; we'll call it `contact.blade.php`. Let's give it some simple markup: the title, let's say "Contact Me", and then for the body, let's do this, we'll say "Hello Blade".

```blade
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Contact Me</title>
</head>
<body>
    <h1>Hello Blade</h1>
</body>
</html>
```

So we can go back to our routes, and instead of returning this HTML, we can return our `contact` view.

```php
<?php

use Illuminate\Support\Facades\Route;

Route::get('/contact', function () {
    return view('contact');
});
```

So, of course, now whenever we refresh the page, we see "Hello Blade", and everything works as it should.

But of course, we want a contact form here so that the end user can contact us. The first thing I want to do is add in Tailwind, and we'll do so using the Play CDN. So that URL is `cdn.tailwindcss.com`. Now, I know that you want to see me type all of this out, but I'm sorry, I'm going to have to deny you and just paste in this markup because it's just a straightforward contact form. There's a field for the person's name, their email address, and then the message that they want to send us. Everything else is just a bunch of CSS classes.

```blade
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Contact Me</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 p-10">
    <form action="/contact" method="POST" novalidate class="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md space-y-4">
        <div>
            <label for="name" class="block text-sm font-medium text-gray-700">Name</label>
            <input type="text" name="name" id="name" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2">
        </div>
        <div>
            <label for="email" class="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" name="email" id="email" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2">
        </div>
        <div>
            <label for="message" class="block text-sm font-medium text-gray-700">Message</label>
            <textarea name="message" id="message" rows="4" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2"></textarea>
        </div>
        <button type="submit" class="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">Send Message</button>
    </form>
</body>
</html>
```

If we take a look at this in the browser, it's not going to blind us anymore, so that's fantastic. Well, one thing I did do, though, is for the form, I turned off the browser's built-in validation, and this is just so that we can always submit the form. Because in this video, we're going to submit the form with some invalid information, and I want that to actually be sent to the server so that we can see how the server is going to respond with invalid information. But that's just how that is.

We are going to send a `POST` request to `/contact` in order to process this form. So that, of course, means that we need another route for a `POST` request for `/contact`. Let's just say, for right now, we are going to return a redirect response just to the root, just back to our welcome page, just so that we can see that everything's going to work.

```php
<?php

use Illuminate\Support\Facades\Route;

Route::post('/contact', function () {
    return redirect('/');
});
```

Let's click on "Send Message", and now we get this "419 | Page Expired". What in the world does that mean? What "Page Expired"? And that's one of the things I wish that there was a little bit more information here. I understand why it's doing what it's doing, and I understand why there's not a lot of information here, but basically, this is the Cross-Site Request Forgery (CSRF) protection kicking in because it's built into Laravel. Every request that is not a `GET` request is going to be expected to include a CSRF token. We didn't do that with the form, so we need to do that, and it's very easy to include. We can use a directive called `@csrf`. Of course, we could write that HTML ourselves, but why? This will do it for us.

```blade
<form action="/contact" method="POST" novalidate class="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md space-y-4">
    @csrf
    <!-- input fields -->
</form>
```

So we can go back, refresh to make sure that the token is included, send the message, and we are redirected. So we have built-in CSRF support; that's awesome!

Now we just need to process this request, and of course, the first rule of handling user input is to not trust user input. So we need to validate it, and we can tell our function here that we are going to get a `$request` of type `Request`, and we can use this request to validate our data because it has a method called `validate()`. We pass in an array where the keys are the names of the incoming inputs, so we have `name`, `email`, and `message`. The values for these keys are the validators. The `name` is `required`. The `email` is, of course, going to be `required`, but we also need to be sure that it is a valid email address, so we can specify another validator by using a pipe (`|`), and then we have an `email` validator. But then let's say that, well, our `message` is, of course, going to be `required`, but we might want to have a minimum text length, so let's say that the message has to be at least `min:8` characters, but we also want to limit what they can send, so we can say that it can only be a `max:1000` characters.

```php
<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('/contact', function (Request $request) {
    $request->validate([
        'name' => 'required',
        'email' => 'required|email',
        'message' => 'required|min:8|max:1000',
    ]);

    return redirect('/');
});
```

The beautiful thing about Laravel's validation is that if this validation fails, it's just going to redirect back to the form; it's not going to do anything else. That gives us the opportunity to tell the user, "Hey, there's something wrong with this data." But if the validation passes, then, you know, we don't really have to worry about that either, because the code is just going to continue executing.

So let's add back in that redirection response just so that we have something to do here. Let's go back to the browser, let's go to `/contact`, and let's just submit the form. Now it looks like that nothing happens, and that's exactly what we expected, because remember I said that if validation fails, it's just going to reload that form. But we don't get any of the error messages by default; we, of course, have to include that inside of our view.

One of the ways that we could do that, well, probably the easiest way that we could do that, is like this. We want to check if there are any errors, so we're going to use the `@if` directive, and then we can close an `@if` directive with the `@endif` directive. If there are any errors (`$errors->any()`), then we want to display them, and we're going to contain them inside of a `div` that has some margin, padding, it'll have a border, and that border is going to be rose-colored, and it will have rounded corners. Inside of this `div` element, we are going to create an unordered list, and we are going to iterate with the `@foreach` directive over all of the errors (`$errors->all()`). As we do so, we simply want to output an `li` element and the error. To output this information, we use just a pair of curly braces (`{{ }}`). We need to add the `@endforeach` directive, but there we go, that's going to output all of our errors.

```blade
@if ($errors->any())
    <div class="mb-4 p-4 border border-rose-500 bg-rose-50 rounded-md">
        <ul class="text-rose-700 list-disc list-inside">
            @foreach ($errors->all() as $error)
                <li>{{ $error }}</li>
            @endforeach
        </ul>
    </div>
@endif
```

If we go back to the contact us form and we submit this, we can now see those errors: all of these fields are required. So okay, fine, we'll add some text, but we won't add a valid email address, and of course our message is going to be too short. So we will submit that again, and we get some more validation messages: "The email field must be a valid email address." and "The message field must be at least 8 characters."

Notice, though, that we lost the values that we had input, and we don't want that. We want to include all of the invalid information so that the user can make it easy to provide valid information. Let's go back to our view, and we can easily do this for our form fields. For the `value` attribute, we are simply going to output `old('name')`, and this is, of course, for the `name` field, but we will essentially do the same thing for the other fields, so that for the `email` field we will output the `old('email')` value, and then for the `textarea` we will output the `old('message')` value.

```blade
<div>
    <label for="name" class="block text-sm font-medium text-gray-700">Name</label>
    <input type="text" name="name" id="name" value="{{ old('name') }}" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2">
</div>
<div>
    <label for="email" class="block text-sm font-medium text-gray-700">Email</label>
    <input type="email" name="email" id="email" value="{{ old('email') }}" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2">
</div>
<div>
    <label for="message" class="block text-sm font-medium text-gray-700">Message</label>
    <textarea name="message" id="message" rows="4" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2">{{ old('message') }}</textarea>
</div>
```

Perfect! Let's go back to the browser, let's refresh, and let's see if that's going to put that in. Nope. Okay, so let's make this invalid once again with an invalid email address and a message that is too short. We can see that our old values are there, so that's great! The user can then easily make this work. So let's add a message that has more than 8 characters, we submit, and so we should be redirected back to our welcome page.

All of that works; now we just need to take this information and store it in our database. But of course, we don't have any way to do that—or at least we actually do, but we don't have a table to store this information. That means that we need to create a table, and we also need to create a data access layer to work with that table, and it's very easy to do. We will create a model, and we can do that from the command line because Laravel has a command line tool called Artisan, which we can use to do a lot of things. One of those is to create a model, which we'll call simply `Message`. I'm going to use the `-m` flag; this is basically going to tell Artisan that we want to create this model called `Message`, and we also want to create a migration for the database so that we can define the column layout for that table, and then we can actually create that table by running the migration.

```bash
php artisan make:model Message -m
```

This is going to create two files for us. Let's go to the `database` folder, because inside of here is a `migrations` folder, and we can see that there were already some migrations there: the `users` table was created, the `cache` table, and the `jobs` table. But now we have this `create_messages_table`. Inside of this file, we can define the column layout of our table. We have this `$table` builder here, so we're going to use this `$table`, and we simply define the types that our columns are going to be, and then we specify the names of those columns. In this case, let's have a `sender_name`, and we'll have a `sender_email`—all of these are going to be `string`s—and then the third is going to be `message`.

```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('messages', function (Blueprint $table) {
            $table->id();
            $table->string('sender_name');
            $table->string('sender_email');
            $table->text('message');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('messages');
    }
};
```

You can see here that by default it already is going to add an `id` field because every table needs an ID, and then there are some timestamp columns which can also be useful. Notice that there is a `down()` method here. All that is inside of the `up()` method is going to execute when we run the migration; if we ever need to roll back the migration, then the `down()` method is going to execute, and it's going to drop this `messages` table, which is, well, that's exactly what we want it to do.

The other file that this creates is inside of our `app` folder, there's a `Models` folder, and now there's this `Message.php`. We can see that it extends `Model`, and it's a fairly straightforward class; there's not a whole lot here.

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Message extends Model
{
    //
}
```

This `Model` class is going to give us everything that we need to interact with our new `messages` table, so this is going to be our gateway into querying, creating, deleting, and all of that wonderful stuff.

With that done, we can go back to the command line, and we are going to use Artisan to migrate our database, so that's going to create our new `messages` table.

```bash
php artisan migrate
```

So that's ready for us to use; we just need to use it. Right here inside of this `POST` request handler, we are going to use our `Message` model that we just created, because this has a static method called `create()`. Then we can pass in an array that has the keys, so that would be `sender_name`, and then the value `$validated['name']`. Now, if our column names matched the names of the input from the request, we could have done something like this: `$validated = $request->validate(...)` and passed `$validated` directly, and you'll see that's used a lot because that's just a nice way of doing it. However, since I didn't do that, we're going to do this more manually, but that's okay! So we'll have `sender_name` and its value is going to come from our `$validated` variable, and we will have our `name`. We just need to do the same thing for the `email` and then the `message`.

```php
<?php

use App\Models\Message;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('/contact', function (Request $request) {
    $validated = $request->validate([
        'name' => 'required',
        'email' => 'required|email',
        'message' => 'required|min:8|max:1000',
    ]);

    Message::create([
        'sender_name' => $validated['name'],
        'sender_email' => $validated['email'],
        'message' => $validated['message'],
    ]);

    return redirect('/messages');
});
```

That's going to create a new record in the database with the information that was provided from the form, and then we redirect back to the main page. But you know what? Let's do this: we want to be able to display these messages, don't we? So let's say that we will redirect to a URL of `/messages`, which means we will need to create a new `GET` request route for `/messages`. We will get our messages by using our `Message` model: we'll call the `all()` method, that's going to get all of our messages, and then we will return a view, which we'll just call `messages`, and then we will pass our messages to that view so that the view can display them. We do so with just an array like that.

```php
<?php

use App\Models\Message;
use Illuminate\Support\Facades\Route;

Route::get('/messages', function () {
    return view('messages', [
        'messages' => Message::all(),
    ]);
});
```

Now, of course, we could simplify this: we could just take this so that instead of creating this `$messages` variable at all, we can do something like that, which cleans that up.

Now we just need to create that `messages` view. Inside of our `views` folder, let's create a new file called `messages.blade.php`. I tell you what: let's take our `contact` view and let's paste that inside of our `messages` view, because that's going to give us a lot of everything. We still want to use Tailwind here, but the title is going to be "Messages". We don't need the form, so let's get rid of that. We'll still have this `<h2>` here, but this will be "Messages", and then we just want to display those messages. We can do that once again with the `@foreach` directive that we used inside of the `contact` view, and we'll say `@foreach ($messages as $message)`.

Now, notice here I'm using this `$messages` variable. This isn't defined anywhere except for whenever we passed our messages as `'messages'` to the `messages` view—that's not confusing at all, but that's where this is coming from. We passed our messages as this `$messages` variable, so we have access to that. So for every `$message`, we're going to have a `div` that has some margin at the bottom, then we'll have an `<h2>` that has some margin at the bottom, and let's do this: we'll say that the sender is from our `$message->sender_name`, and then we want to display the actual message, so we'll do that using the `$message->message` property.

```blade
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Messages</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 p-10">
    <div class="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
        <h2 class="text-2xl font-bold mb-4">Messages</h2>

        @foreach ($messages as $message)
            <div class="mb-4 p-4 border-b">
                <h3 class="font-bold text-gray-800">From: {{ $message->sender_name }}</h3>
                <p class="text-gray-600 mt-2">{{ $message->message }}</p>
            </div>
        @endforeach
    </div>
</body>
</html>
```

With all that in place, it should work. Let's go back to our contact form and let's fill this out. I say it should work; it's not, and we'll talk about why it's not. Let's have a message that is longer than 8 characters, and then let's send that message.

We get an error. It says: "Add [sender_name] to fillable property to allow mass assignment."

By default, Laravel is not going to let you mass assign the properties or the attributes on your model. You have to opt into that feature, and this is just a safety thing because there are some values that you don't want to mass assign. Now, what do I mean by mass assign? Well, if we go back to our route, whenever we created this `Message`, we are mass assigning those attributes. The other option would be to create a new `Message` object and then individually set those attributes, and in that case it would be fine, but not by just passing all of these to the `create()` method.

We can get around this by going back to our `Message` model, and here we are going to add in the `$fillable` property, which is an array, and then we just basically define the attributes that are okay to mass assign. So that would be `sender_name`, that would be `sender_email`, and then that would be `message`.

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Message extends Model
{
    protected $fillable = [
        'sender_name',
        'sender_email',
        'message',
    ];
}
```

With that done, we can go back to the browser. We should be able to refresh this and resubmit that, and we get another error: "InvalidArgumentException: View [messages] not found." Did I mean `message`? I don't know, I probably mistyped something. Yes, I mistyped something, so the view was not correct. So the view should be `messages.blade.php`.

Now we should be able to refresh, and there we have our messages! The sender was me, and "Hello, the message that is longer than eight characters". So we can go back to our contact form, and we could say that this is from John Doe, and that's at `johndoe@example.com`, and "Your contact form is great! Fantastic, yes!" So we will submit that, and now we see that our messages are indeed here.

But, of course, there are ways that we can improve this. We have these routes defined directly inside of our `web.php`, but this is starting to get a little unruly. So what we can do is extract some of this into a controller. Let's do that! We can create a controller manually, or we can use Artisan to make a controller. Let's see: since this is dealing with messages, we could call it `MessageController`, or we could call it `ContactController`. Let's do that: let's call it `ContactController`.

```bash
php artisan make:controller ContactController
```

This is going to create a new file for us inside of `app/Http/Controllers`, and now we have this `ContactController`, and it's just an empty controller. So let's do this: we can say `showForm()`. Then let's go to our `web.php` and let's just take the code from inside of that route, and we're going to paste that inside of `showForm()`, so we're just going to return the `contact` view. Let's have a function called `processForm()`, or let's do this, let's call it `storeMessage()`, and this is where we needed the `$request`. Then we will grab the code inside of that function, we'll paste that inside of our `storeMessage()`. And then let's do this: we will have a `public function showMessages()`, and this is going to display all of our messages. We will rob that code, paste it in, and so we have this controller.

```php
<?php

namespace App\Http\Controllers;

use App\Models\Message;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function showForm()
    {
        return view('contact');
    }

    public function storeMessage(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required',
            'email' => 'required|email',
            'message' => 'required|min:8|max:1000',
        ]);

        Message::create([
            'sender_name' => $validated['name'],
            'sender_email' => $validated['email'],
            'message' => $validated['message'],
        ]);

        return redirect('/messages');
    }

    public function showMessages()
    {
        return view('messages', [
            'messages' => Message::all(),
        ]);
    }
}
```

Now we just need to set up the routes to point to the appropriate methods on this controller. Let's make sure there's no other errors. Okay, so we're good there. We can go back to our `web.php`, and we can still set up our routes this way, but instead of using these functions, we'll say that we want to use our `ContactController`. We actually need to do it like this, to where we are passing in an array where the first element is the name of the controller class that we want to use (`ContactController::class`), and then the second element is a string that has the name of the method that we want to use.

So for our `/contact` for the `GET` request, we want to show that form (`showForm`). For the `POST` request, I believe we called that `storeMessage`. And then for `/messages`, we had that method called `showMessages`.

```php
<?php

use App\Http\Controllers\ContactController;
use Illuminate\Support\Facades\Route;

Route::get('/contact', [ContactController::class, 'showForm']);
Route::post('/contact', [ContactController::class, 'storeMessage']);
Route::get('/messages', [ContactController::class, 'showMessages']);
```

Now our routing file is much cleaner, and all of the functionality for the contact form and showing the messages are now inside of that controller.

There are other ways that we can clean up our code. Like, for example, in our `storeMessage()` method, we can extract the validation into another class so that it would essentially look like this: we would need to make a few other changes, but all we would have to do here is create our model and then redirect to our messages.

Let's look at how we would do that. We would use Artisan to make a request class, and let's call it `StoreMessageRequest`.

```bash
php artisan make:request StoreMessageRequest
```

This is going to create a new class inside of our `app/Http/Requests` folder; now we have `StoreMessageRequest.php`. There's a couple of things here. First is this `authorize()` method. By default, no one is authorized to make this kind of request, so, of course, we want to change that to `return true;`. Then we just need to define our `rules()`, and these are the same exact rules that we used before. So we can just lift those array entries, paste them into our `return` statement.

```php
<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreMessageRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => 'required',
            'email' => 'required|email',
            'message' => 'required|min:8|max:1000',
        ];
    }
}
```

Now inside of our `ContactController`, instead of just using `Request` here, we can use `StoreMessageRequest`. Behind the scenes, Laravel is going to automatically validate that input for us, and we will see the same behavior: if validation fails, then we would see those messages inside of the page, but if validation is successful, then the data would be saved into the database, and then the user would be redirected to our messages.

The only thing that we need to do here, though, is change how we get the data. We will use the `$request` object to get the request input for `name`, `email`, and `message`.

```php
<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreMessageRequest;
use App\Models\Message;

class ContactController extends Controller
{
    // ...

    public function storeMessage(StoreMessageRequest $request)
    {
        Message::create([
            'sender_name' => $request->input('name'),
            'sender_email' => $request->input('email'),
            'message' => $request->input('message'),
        ]);

        return redirect('/messages');
    }

    // ...
}
```

We can also clean up our views. Our `contact` and our `messages` views have a lot of the same markup. We can extract that out into a layout, and we can create a layout in a couple of different ways. I'm going to use the component approach to where we will use Artisan once again to make a component; we'll just call it `layout`.

```bash
php artisan make:component layout
```

This is going to create, among other things, a view inside of our `views` folder: `components/layout.blade.php`. All we have to do then is extract all of the boilerplate markup—so basically everything from the top to the `<h2>` element—we're going to lift that out, paste it inside of our layout page, and then everything from the form or, rather, after the form is going to go into the layout pages as well.

Then here inside of the layout page, we can define certain what are called slots. Like, for example, our title: we could just say that we're going to have a `$title` slot here, and then we can reuse that title slot for this `<h2>` element because they essentially have the same content.

```blade
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>{{ $title ?? 'Laravel App' }}</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 p-10">
    <div class="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
        <h2 class="text-2xl font-bold mb-4">{{ $title }}</h2>
        {{ $slot }}
    </div>
</body>
</html>
```

Inside of our `contact` view, we just need to make a few modifications. First of all, we need to specify that we have a layout page that we want to use. So our root element is going to be `<x-layout>`. We'll, of course, need that closing tag, so let's put that at the very bottom. We will need to provide a value for that title slot, so we will use an element called `<x-slot:title>` or `<x-slot name="title">`, and in this case it was simply "Contact Us". Then we will leave the rest of this view alone. This main content is then going to go inside of our layout, and we need to specify where that's going to go. All we have to do is use this `$slot` variable; that is our default content slot.

```blade
<x-layout>
    <x-slot:title>
        Contact Us
    </x-slot:title>

    @if ($errors->any())
        <div class="mb-4 p-4 border border-rose-500 bg-rose-50 rounded-md">
            <ul class="text-rose-700 list-disc list-inside">
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <form action="/contact" method="POST" novalidate class="space-y-4">
        @csrf
        <div>
            <label for="name" class="block text-sm font-medium text-gray-700">Name</label>
            <input type="text" name="name" id="name" value="{{ old('name') }}" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2">
        </div>
        <div>
            <label for="email" class="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" name="email" id="email" value="{{ old('email') }}" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2">
        </div>
        <div>
            <label for="message" class="block text-sm font-medium text-gray-700">Message</label>
            <textarea name="message" id="message" rows="4" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2">{{ old('message') }}</textarea>
        </div>
        <button type="submit" class="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">Send Message</button>
    </form>
</x-layout>
```

We just need to make the same modifications to our `messages` view. So let's do that: let's get rid of everything except our `@foreach` loop that's going to build the markup for the messages. We need to close out the layout, and then for the title, we'll just use "Messages" here.

```blade
<x-layout>
    <x-slot:title>
        Messages
    </x-slot:title>

    @foreach ($messages as $message)
        <div class="mb-4 p-4 border-b">
            <h3 class="font-bold text-gray-800">From: {{ $message->sender_name }}</h3>
            <p class="text-gray-600 mt-2">{{ $message->message }}</p>
        </div>
    @endforeach
</x-layout>
```

So we can go back to the browser, we can refresh, and we see everything is still the same. If we go to our `messages` view, we will see, again, everything looks the same, but now we have that layout page. So if we need to make any change to the overall markup, we can.

So let's say that we want to add to the title "Laracasts | ", and then we have our title slot, so that inside of the browser we can see that title change: "Laracasts | Messages". If we go to the contact, we will see something similar, except "Laracasts | Contact Us".

And of course, there are so many other features that Laravel has that just make our lives a lot easier, but of course we don't have the time to go into all of them. But here at Laracasts, well, we have a Laracast for that, so be sure to check them out!
