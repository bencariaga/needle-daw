# By Learn Web Code

Hey, if you're watching this video, you're interested in learning about Laravel. That's awesome! Laravel is the best framework I've ever used, and it has so many amazing features. But sometimes, when you're just starting out and learning something brand new, all of those features can be intimidating and overwhelming. It feels like a lot of tutorials out there try to teach you a hundred different features and 500 best practices and tips and tricks spread out across 400 different files, when really you're just looking for a beginner's tutorial to keep it simple.

Anyway, learning about all of those features and best practices – that's fine in a 20‑hour video course, but in an intro YouTube video like this, you don't need to learn every best practice and cool feature that exists in a framework. In a video like this, you're probably just trying to wrap your mind around what Laravel is and how to genuinely understand the very basics, and get started right with a really minimalist example app. So my goal is not that you'll be a Laravel guru by the end of this video, but simply that you'll have a bird's‑eye view of how Laravel works at the most basic level, and that it will actually make sense to you.

Now, before we get started with the action, let me show you a sneak‑peek preview of the finished product of what you and I are going to build together in this video. When you first visit the home page, you have two options: you can sign up for an account, or you can log into an existing account. Let me just go ahead and log in with an existing account really quick. Once you're logged in, it says "Welcome" and then your name. You can click "Log out" – we don't need to do that right now. You can create a brand new post, so I'll say like "Post for example video", here is my content, I can go ahead and create the post, and then down at the bottom we see "My posts" and it's just going to list all of the different posts you've created. Now, for each post you can edit them. If I click "Edit", I can add exclamations to the content, click "Save changes", there you see it. Or if I want to delete this post entirely, I can click "Delete" and now it's gone. Cool.

And now, as far as features that we can't visually see right now, we'll also set things up so that you only have permission to edit and delete your own posts – right, you can't just go around deleting other people's posts. Cool.

Now, I should also be clear that this video is not an installation or dev environment setup tutorial. I've already posted a different video on my YouTube channel that shows you how to get PHP and Composer installed and ready on your computer, so you can find a link to this video in the description for the video you're watching right now. But essentially, by the end of this video we have everything we need, and we actually learn how to set up a brand new empty Laravel project from the command line. So the video you're watching right now assumes that you have that ready to go and that you know how to do that. If you don't know how to do that, that's okay – you can go watch this video first. So, long story short, the video you're watching right now is not about setting up a dev environment; this video is about actually understanding Laravel.

At this point we are ready to get started. Here's what we're going to do: on my desktop I have a brand new folder, it's completely empty, and I just named it "YouTube demo". You could name your folder whatever you want, but let's go ahead and open up that folder in VS Code. So here it is, it's completely empty. I'm going to jump into the command line, and with the command line pointing towards that folder, we're going to say:

```bash
composer create-project laravel/laravel .
```

We use a dot to say "hey, we want to install this in the current directory that we're in right now." Let's go ahead and press Enter. This should only take maybe 30 seconds, but it will be very quick. You can see that that's going to automatically generate all of the files and folders that we need. As soon as that finishes, you can go ahead and say:

```bash
php artisan serve
```

Press Enter, and now with that up and running it's just going to continue to run until you tell it to stop. With it running, in your browser you can visit `localhost:8000`. You're going to see a page that looks something like this – this is the default Laravel starter screen.

For a first step, I think it's always empowering to just make a quick edit to the page we're already looking at right here. To do that, back in VS Code, just go into the `resources` folder and then the `views` folder, jump into `welcome.blade.php`. For example, if I just search for the word "wonderful" – the text that says "Laravel has wonderful..." – maybe I'll make it so that sentence ends with a bunch of exclamations instead of a period. If you refresh, there you see the exclamations. Cool, so we can edit that template.

But what if we wanted to create our own brand new template? Do this with me: in that same `views` folder, let's create a brand new file. You could literally name it anything, but why don't we name it like `home.blade.php`? The "home" portion of the name could be anything, but it does need to end with `.blade.php`. Cool. Now in this file, let's get a starter template. You can type `doc` in VS Code and hit tab. In the body area, let's just say a heading level one: "Testing one two three". Let's go ahead and save that file.

Now if you refresh, obviously Laravel doesn't know to do anything with that new file we just created. So here's what we're going to do: go into your `routes` folder and jump into the file named `web.php`. You're going to be spending a lot of time in this file. This file essentially spells out what should happen for all of the different URL patterns on your website. When you send a `GET` request to the base URL – the home of the domain, just `/` – it's going to return that Blade template, or that view, the file that was named `welcome.blade.php`. So we could change this from `welcome` – we named our file `home.blade.php`, you don't need the `.blade`, just the starting part of the name:

```php
Route::get('/', function () {
    return view('home');
});
```

If you save that and refresh, perfect. If you wanted to, you could go ahead and delete the `welcome.blade.php` file. Cool.

At this point, let's jump into our `home.blade.php` file and instead of that heading level one, let's set up a user registration area. Now this video is absolutely not about CSS or Sass or Bootstrap or Tailwind or Emotion, so we're not going to worry at all about CSS or styling. I'm literally just going to create a `div` – and you would never do this in the real world – but I'll give it `style="border: 3px solid black;"` so this will be like the user registration area. We can have a heading level two that says "Register", and then we could have a form. For now we can leave the `action` blank, but in the form let's have an input with `placeholder="Name"`, another input with `placeholder="Email"`, and finally an input with `placeholder="Password"` – for password you can change the `type` to `password` instead of `text`. And finally, still in the `form` tag, let's have a button that says "Register". You can save that, and if we refresh, cool – that was just basic HTML, nothing to do with Laravel.

Now the question is: how do we actually tie this into a Laravel application? How would we actually let the user register for an account, sign them up into a database, generate a session, and so on and so forth? Well, let's not get too many steps ahead of ourselves – let's take this one step at a time.

Before we worry about the database or sessions, let's first just learn how to submit and access form data in Laravel. To do that, back in our HTML on the opening `form` tag, let's fill in the `action` – that's the URL that this form is going to submit to. Let's say `/register` for the URL. Let's also add an attribute of `method` and put that to `POST`. At this point we can save this file.

Now let's jump back into our `web.php` file – this is what says what should happen for all of the different URL patterns on our website. This is the baseline route. Below that, let's say:

```php
Route::post('/register', function () {
    return 'Thank you';
});
```

Give that a save. If you submit this form – it doesn't matter what you put in the data, you could actually just leave it blank – but if you click "Register", aha, I'm glad we ran into this error together. Essentially, any time you send a `POST` request in Laravel, in order for it to actually go through, you need to include a CSRF token. Explaining what CSRF means is outside the scope of this video; essentially it just means that we're protecting the visitors of our site from having third‑party sites take advantage of their logged‑in cookie data from our good innocent site. The good news is that Laravel makes it really easy to implement, and you don't need to understand CSRF in order to be protected. However, if you do want to learn a little bit more about cookies and CSRF attacks in general, I've already created another video on my YouTube channel, so you can search for my name and the title of that video. Anyways, back to the task at hand: how do we get around this error message? Simple: go back into your HTML – our Blade file – and right inside the opening `form` tag, let's just say `@csrf`. Obviously this wouldn't do anything in plain HTML, but because we are within a Blade template file, we have access to this `@` and then we can call different utilities and tools like this. Save that, refresh, and submit the form again – beautiful, we see "Thank you".

Now we don't want to literally just respond with the words "Thank you"; we would want to look at the data that they actually submitted in the form. Before we get to that, I do want to include one little bit about staying organized. Back in our router file `web.php`, we've seen that yes, you can include an inline or anonymous function for a route – clearly that's what we're already doing. But in order to stay organized, it's much more common to include these functions in a totally separate file, and that separate file is called a controller. The idea is that you can split up the functionality of your application into different controllers – we'll have a user controller, and then we can have a blog post controller, and so on. But the idea is that you're tucking away those functions into those separate controllers instead of this web routes file becoming bloated with hundreds or thousands of lines of code.

Let me show you what I want to do right now: let's essentially split this function into its own file. This has to do with registering a user, so why don't we create a user controller? Let me show you where controllers live: in the `app` folder, then in the `Http` folder, and then in the `Controllers` folder, we only have this default `Controller.php`, but in this folder we want a new file. Check this out: in the command line you can go ahead and open up a second terminal – leave this one running with `php artisan serve` – but open up a secondary terminal and type this in with me:

```bash
php artisan make:controller UserController
```

There is nothing special about this name, I'm just making it up. Press Enter, and you'll see that in the `Controllers` folder we now have this brand new file `UserController.php`. Let's jump into that file. Down here in the class we see a comment; let's create a brand new function. Let's say:

```php
public function register()
{
    return 'Hello from our controller';
}
```

Give that a save. Now here's what we're going to do: back in our routes file, `web.php`, let's use that function here for the `/register` URL. For this second argument, get rid of the inline function. Now it's just the first argument, comma, and we're ready for a second argument. We'll give it an array: `[UserController::class, 'register']`. The first item is our controller class, the second item is the name of the method on that class.

Before we can save this file and expect it to work, we do need to import or load our user controller. There's a 99% chance you don't have the exact same VS Code extensions that I have installed, so you can ignore this step, but I'll explain how it makes sense. If I just right‑click on `UserController` and click "Import class", that automatically added this line at the top of the file for me:

```php
use App\Http\Controllers\UserController;
```

You don't have that ability to right‑click, but I'll show you how to get it in just a minute. What I want you to do is just pause the video and type this in at the top of your `web.php` file. Do know that these are backslashes, not forward slashes. Save that file.

Before we test this out, I want to show you how you can also have access to just right‑click on something and choose "Import class". Essentially, in VS Code, click on the Extensions item in the left‑hand menu and then you just need to search for an extension called "PHP Namespace Resolver". As soon as you have that installed, you'll be good to go and then you can right‑click on things just like I do and click "Import class". Also, just another tip to improve your Blade support in VS Code: I really recommend this extension as well, it's called "Laravel Blade Snippets". Cool.

At this point, let's go ahead and save `web.php` and now let's test it out. If I go back and submit the form again – perfect – "Hello from our controller". So this means that we're successfully leveraging this function in our controller.

Now we don't actually just want to say "Hello from our controller"; let's actually start to do something useful. Here's what we're going to do: let's try to access the data that the user types into these fields. Back in our controller, within the parentheses for our `register` function, let's include a parameter: we'll say `Request $request`. This means we're filling in the metaphor for what a request is with the incoming data that the user actually typed into these fields. We're able to use `Request` like this because the boilerplate code that Laravel created for us is already importing it: `use Illuminate\Http\Request;`. So within the body of our function, before the `return` line, let's say:

```php
$incomingFields = $request->validate([
    'name' => 'required',
    'email' => 'required',
    'password' => 'required',
]);
```

I'm going to spell out an array and say that all three of the fields are required. If you leave one of them blank, I don't even want to move on – I don't want to proceed any further – I'm essentially just going to reject your request and you're going to get redirected back to this form. If this validation fails, Laravel will take care of things for us – it won't even move past this line, so the user would never even get to see "Hello from our controller". We can test this out: if I leave my name blank but I fill in the other two fields and click "Register", see it kicks me right back. I don't even get to see that string of text. But if I do fill out all of the fields, if the validation passes – whoops, you can see it still fails, and that's simply because we forgot to name these inputs in our HTML. Let me show you how to fix that: back in our Blade template, on these inputs you would just need to give them matching names, like `name="name"`, `name="email"`, and `name="password"`. This has nothing to do with Laravel; this is just standard with any backend server – HTML forms and servers in general. These will be available on the POST body data that the browser sends over, and it's required that you name them. Cool. Save that, refresh, if I leave one of the fields blank you see it kicks me right back, but if I indeed fill all three fields out and click "Register", perfect – "Hello from our controller".

Before we move on, let's set up more specific validation. Back in our controller, for the name or username field, instead of just `'required'`, you can actually give this an array and spell out multiple rules that must be met, like:

```php
'name' => ['required', 'min:3', 'max:10'],
```

Do the same for email: `'email' => ['required', 'email']`. For password: `'password' => ['required', 'min:8', 'max:200']`. Save that and we can test it out. If I choose a username that's only two letters long and click "Register", you can see it kicks me back. Now don't worry – in a real project you would learn how to have validation messages that would appear next to the specific field that's having a problem, but again we're not worried about learning every single feature and every best practice in Laravel – that would be a 20‑ to 30‑hour course. Let's just keep things really basic in this quick video. Anyway, if I choose a username that's three characters long, type in a value that looks like an email address, and choose a password that's at least eight characters long, then we are successful – perfect.

So we've learned how to validate the data. In just a minute I can show you how to access those values that the users typed in, but before we get to that, let's realize that we would want to store those values in a database somewhere. I'm going to assume that you already have MySQL installed on your computer. If you don't, that's okay – there are already 50 billion tutorials on the internet and on YouTube on how to get MySQL installed on your computer. This video is about making sense of Laravel, not installing MySQL. But anyway, on your system let's just create a brand new MySQL database. I'm going to create a schema, I'll just name it `youtube_demo`, go ahead and click Apply. Cool, so now I have this brand new database – it doesn't have any tables in it yet – but let's go ahead and connect our Laravel project to this MySQL database.

Here's how we do that: in VS Code, you're just going to look for your file that's named `.env`. Around line 11 you'll see the details related to your database. For me, the database name I just chose is `youtube_demo`; you'd have to choose a value that makes sense for you. My local dev username is just `root` and the password is the super secure `root`. Go ahead and save that file.

Now, before we actually tie in our user controller to the database, we first want to make sure that our database has some of the basic tables that Laravel will set up for us. To do that, we're just going to run a command in the command line:

```bash
php artisan migrate
```

Press Enter. What that's going to do – if you go back into your database and refresh – you now have several tables. Laravel will create these for you: `failed_jobs`, `migrations`, `password_resets`, `personal_access_tokens`, and aha, the most important one: `users`. If I look at that table, it's got `id`, `name`, `email`, `password`, and so on.

So what we want to do now is just take whatever values the user types into these fields and actually create a row in this users table. Here's how we do that: back in our `UserController`, before we return "Hello from our controller", but after we're validating things, we would just want to create a new instance of our `User` model. Now we haven't discussed what a model is, but big picture: a model is like a metaphor or a way of mentally mapping out the data for an item. You're going to have a model for a user, you're going to have a model for a blog post, you might have a model for blog post comments – but a model is just sort of mapping out the data structure and the relationships for a piece of data. By default, Laravel already has a `User` model for us. So we'll say:

```php
$user = User::create($incomingFields);
```

But before we actually go save and test this out, before that line, let's be sure to hash the user's password. We would never want to store the user's actual simple plain text password in a database – that is just about the worst thing you could do. So here's what we're going to do: right above this `User::create` line, let's say:

```php
$incomingFields['password'] = bcrypt($incomingFields['password']);
```

Laravel has access to the `bcrypt` function – we don't need to import it, we just have it available as a global utility function. Now before we save this, we also need to right‑click on `User` and click "Import class". That will give you a choice – we want the one that's `App\Models\User`. Cool.

Let's go ahead and save this and test it out. Back in the browser, let me refresh and choose values that I want. I filled those in, click "Register" – "Hello from our controller". But here's the cool part: if you go into your database and refresh the view for that table, beautiful – stored all my data, and most importantly it hashed my password – clearly that is not the value I actually typed in as my password. So now if your database ever got leaked, you wouldn't be revealing the passwords for all of your users. Cool.

Now that we've learned how to store a user in the database, let's think about the concept of having a user be logged in – you should be able to log in and log out, which involves sessions and cookies. Currently we just successfully registered, but we're not actually logged in. Let's go back to the home page and let me show you what we can do so that when you register, you just get automatically logged in.

First of all, on this line where we're saying `User::create`, this is going to return an instance of a user, and we don't want it just floating in outer space – we want to sort of hold on to it. So at the start of this line, I'm going to create a variable – you could call it anything, I'm just going to call it `$user = User::create(...)`. Cool, so we've held on to this. Now on a new line, we can say:

```php
auth()->login($user);
```

Call the globally available `auth()` utility function and then look inside it for the `login` method. Which user do we want to log in? You guessed it – this user that was just created. Finally, instead of returning a string of text, let's just redirect them back to the home page URL:

```php
return redirect('/');
```

Before we save this, let's add a detail where the username and the email must be unique – Laravel can look in the database and make sure that no other users have those values. For `name`, add one more item in that array:

```php
'name' => ['required', 'min:3', 'max:10', Rule::unique('users', 'name')],
```

And for email:

```php
'email' => ['required', 'email', Rule::unique('users', 'email')],
```

In order for this to work, we do need to right‑click on `Rule` and click "Import class" – we want `Illuminate\Validation\Rule`. Cool. Let's go ahead and save this.

Now to really test that you're logged in, let's go adjust the home page Blade template that we're going to redirect the user back to once they register and are logged in. Let me show you what I have in mind. Back in `home.blade.php`, right up at the top right below the `body` tag, let's say:

```blade
@auth
    {{-- content for logged-in users --}}
@else
    {{-- content for guests --}}
@endauth
```

The idea is whatever we include here will be shown if the user is logged in – with a cookie and a session – otherwise, `@else` show them the registration form. So what I'm going to do is just cut and paste the `div` for the registration form to live inside this `@else` area. But if you are logged in, let's just have a paragraph that says "Congrats, you are logged in." Save that and refresh – obviously we're not logged in at the moment, so we see the registration form. Go ahead and register – I filled out the forms with the username "Brad2", let me go ahead and register. Cool, it redirected me back to the home page URL and there we see "Congrats, you are logged in."

In Google Chrome I'm logged in, but here's a different window – this is Mozilla Firefox – and if I visit `localhost:8000` you can see I'm not logged in; on that exact same URL I see the registration form. Let's go ahead and set things up so that when you are logged in, there's a button that lets you log out. Here's how I would set that up – maybe right below that paragraph in this `@auth` section, I would just have a form:

```blade
<form action="/logout" method="POST">
    @csrf
    <button>Log out</button>
</form>
```

Save that. Now we need to go create a route for this URL pattern of `/logout`. Go into your `web.php` file, down at the very bottom, say:

```php
Route::post('/logout', [UserController::class, 'logout']);
```

Save that, then go into your `UserController` and create another public function named `logout`. In the body of this function, we're just going to call the globally available `auth()` function and look inside it and call the `logout` method, then redirect back to the home page URL:

```php
public function logout()
{
    auth()->logout();
    return redirect('/');
}
```

Give that a save. So in this window I'm logged in – if I refresh, now I can click "Log out". As soon as I click it, awesome, cool. So our registration form works, you can log out. Now on this guest screen, we need to have a form where you can log in to an existing account.

First of all, let's add the HTML form that would let you log in. Back in `home.blade.php`, down in the `@else` area, I'm just going to duplicate the `div` that has the border around it. On the new copy, let's change the heading level two to say "Log in", and let's change the `action` URL to be `/login`. We do not need the email field, so we can delete that. Let's actually change the name of the `name` field to `loginname`, and change the password field's name to `loginpassword` – that way we don't have two fields with the same name on the same page. Then on the button, let's have it say "Login" instead of "Register". Save that, you get the idea.

Now how do we make this form come to life? It's going to submit to the URL `/login`, so you already know what to do – go into `web.php` and duplicate the line for the logout route, change the URL pattern to `/login`, and the method on the user controller would simply be `login` instead of `logout`. Save that, then jump into your `UserController` and create a public function named `login`.

Now we do need to access the value that the user types into these fields. In the `login` function parentheses, let's fill in the metaphor for a request with `Request $request`. In the body, I'm going to begin by creating a variable:

```php
$incomingFields = $request->validate([
    'loginname' => 'required',
    'loginpassword' => 'required'
]);
```

If you don't include both of those, I'm not even going to bother attempting to log you in. Assuming you do have those, then let's actually attempt a login:

```php
if (auth()->attempt(['name' => $incomingFields['loginname'], 'password' => $incomingFields['loginpassword']])) {
    $request->session()->regenerate();
}
return redirect('/');
```

We're trying to see if the username and password they supplied is a match – is there actually a user in the database with that matching username and password? If that is successful, we want to generate a session and a cookie and consider this user logged in. To do that, we call `$request->session()->regenerate()`. Give this a save and let's test it out.

Let's fail the login attempt on purpose – if I just type in values that obviously are false, it just redirects me back to the home page and nothing changes. However, if I log in with correct values – "Brad2" and the password I just chose – I log in, awesome – "Congrats, you are logged in." It's still the same homepage URL but now we're seeing the content that only logged‑in users can see. As soon as we click "Log out", perfect. Really quick, let me log right back in.

Now that we have this interface where logged‑in users can visit, let's go ahead and set up the ability for them to create blog posts. If we look at our database, you'll see that yes, Laravel has preconceived notions right out of the box of what a user is – has a users table, a user model, the shape of the data – it already had its own opinion that they should have a name, an email, a password. So Laravel already knows what a user is out of the box. But Laravel has no idea what a blog post is – or really, beyond a user, Laravel doesn't know what anything is. So for any other type of data on your site, you need to spell out the shape of the data. For instance, if your website was a pet adoption agency, you'd have a table named `pets` and the shape of the data would be like the name of the pet, the species, the fur color, the favorite food, etc.

Now before you just start manually creating a new table called `posts` with a `title` column and a `body` column – don't do that in Laravel. There's a much more organized and easily repeatable and replayable process of creating database tables. Let me show you how Laravel handles this – it's really cool and automated. In the file explorer, if you look not in `app` but in the `database` folder, you'll see that there's a folder called `migrations`. Laravel ships with these migrations by default out of the box – it's going to create a users table and these different default tables. However, you and I can create our own brand new migration file right now. We're going to say, "Hey Laravel, we want there to be a new table called `posts`" – but you and I don't have to create the table ourselves, Laravel will do it for us.

How do we create a new migration file? Simple – go ahead and open up your command line and run this:

```bash
php artisan make:migration create_posts_table
```

Press Enter. You're going to notice that now in the `database/migrations` folder, there's a brand new file with today's date called `create_posts_table`. If you open up that file, beautiful – in its `up` function, you can see it's going to create a table with this exact name of `posts`, and then if you roll back the migration, it's going to drop that table.

In this `up` function, this is where we spell out the shape of the data. In addition to the `id` column and the timestamps column (which give us `id` and the date the item was created at), we would want to spell out other fields – like the title of a blog post and also the body content. So right below the line where it says `$table->timestamps()`, I'm going to say:

```php
$table->string('title');
$table->longText('body');
```

And finally, each blog post should keep track of which user authored it – who is the author, who created the post. So we'll say:

```php
$table->foreignId('user_id')->constrained();
```

What this is going to do is: Laravel is not even going to let the operation go through when you create a blog post if this matching ID does not actually match a real user in your database. Save this file.

Now you won't see a new table magically appear in MySQL – we do need to run a command:

```bash
php artisan migrate
```

This is going to run any migrations that have not yet been ran. So if we press Enter, it's just going to run our one migration that we just created. Now if you refresh your MySQL database, you'll see a brand new table named `posts`, and if you look at the shape of the data – beautiful – we've got `id`, but most importantly `title` and `body`, and the user (the author) who created the post.

Now that we have this database aspect taken care of, let's go back to the HTML side of things, and when you're logged in, let's have a form that says "Create new post" and lets you type in a title and body content. Back in `home.blade.php` – towards the top, this is the content you'll see if you're logged in – right below the form but before the `@else`, let's just have a `div` with a border. I'm just going to borrow and copy/paste, and then have a heading level two that says "Create a new post". Then a form – the `action` URL submit to `/create-post`, method `POST`. Inside the form, start with `@csrf`, then an input for the title with `name="title"`, then a textarea for the body content with `name="body"`. Add placeholders if you like. Finally, a button that says "Save post" or "Create new post". Save that.

Now before we even submit the form, we would need to pay attention to what should happen when you send a POST request to this URL pattern. Let's go back into our routes file – `web.php`. So far it's just been leveraging anonymous functions or methods that live on the `UserController`. At this point though, let's stop and think about it: the `UserController` is for registering, logging in, logging out. We should probably have a separate controller called a `PostController` that's for all blog post‑related tasks – and this is just to stay organized.

Here's what I'm going to do: run a command:

```bash
php artisan make:controller PostController
```

Press Enter. That's going to create a new file in `app/Http/Controllers/PostController.php`. If you're using VS Code, a faster way of finding these new files is pressing `Cmd+P` (Mac) or `Ctrl+P` (Windows) and just start searching for `PostController.php` – it's going to be the first suggestion, just hit Enter.

In this `PostController`, let's get rid of the comment and have a public function named – we can make up the name – let's make up a name `createPost`. We don't even need to save this file yet, because we're going to jump right back into it, but let's go into `web.php` and down at the bottom let's spell out our blog post‑related routes. You can even have a comment if you wanted – `// Blog post related routes`. So:

```php
Route::post('/create-post', [PostController::class, 'createPost']);
```

Before we save this, you want to right‑click on your `PostController` and click "Import class" – that automatically adds the `use` statement at the top. Cool, save that.

Now go back into your `PostController`. How do we actually access the values that users type into these fields? Simple – in our function parentheses, fill in the metaphor of a request with `Request $request`. Then in the body:

```php
$incomingFields = $request->validate([
    'title' => 'required',
    'body' => 'required'
]);
```

Next, I don't want to let people store any sort of actual code in my database – like HTML tags or any kind of malicious content – so I'm going to strip the content before I actually save it into the database:

```php
$incomingFields['title'] = strip_tags($incomingFields['title']);
$incomingFields['body'] = strip_tags($incomingFields['body']);
```

Let's also fill in the `user_id` – if you look at the database, the `user_id` should match the ID of the user who's creating the blog post. So:

```php
$incomingFields['user_id'] = auth()->id();
```

Now this array of properties is ready to be saved into the database. Just like when we created a new user, we said `User::create`, now we'll say:

```php
Post::create($incomingFields);
```

However, before we save this file, we have to realize that Laravel doesn't have a built‑in model for a post. Yes, Laravel had a built‑in model for what a user is, but we need to create the model ourselves for what a blog post is. How do we create a post model? Simple – in your command line, say:

```bash
php artisan make:model Post
```

The name matters here: if our database table is `posts` (plural, lowercase), we want the singular uppercase version – `Post` – to have this automatically be linked to our model. Press Enter. Now in your `app/Models` folder, you now have a file `Post.php`. So now we can reference `Post` in our controller. Right‑click on `Post` and import class.

Below this line, let's end things by just redirecting back to the home page:

```php
return redirect('/');
```

Give that a save. Before it's going to work, we do need to go into our `Post` model and specify which fields can be mass‑assigned. In `app/Models/Post.php`, inside the class, add:

```php
protected $fillable = ['title', 'body', 'user_id'];
```

Now we might have missed one other tiny detail – let's find out if we run into an error and we can fix it together. If I go back to the home page and fill in "My first post", "Here is my content", and click "Save post", it redirects me back. Let's see if it actually worked – if we look in your MySQL database and refresh the posts table – beautiful – "My first post", "Here is my content", and because I'm logged in as the "Brad2" user, my user ID is 2. For example, if I create another post – "Another Brad2 post" – and save that, look in the database – cool, both of them have a `user_id` of the "Brad2" user. If I log out and create a "Barks A Lot" account, register, and then create "Dog Post Number One", and you go look in the database – beautiful – that new post has a `user_id` of 3. So now you can see we're already keeping track of this relationship between a user account and a blog post row.

With that relationship between a user and a post in mind, I think our next bit of business should be on this logged‑in homepage content area – right about here – let's display any and all posts that the logged‑in user has created.

At this point, I think the concept of what a model is is probably one of the cloudiest or most confusing concepts we've covered in the video so far – what in the world actually is a model? We said that it's sort of a metaphor for a type of data, but I think what we're about to do is going to make a model truly make sense. One of the most important features of a model is explaining the relationships that it has with other models. If we want to display any blog posts that the current logged‑in user has, let's just go spell out the relationship between a user and a blog post in our `User` model file.

Jump into your file that's named `User.php` – in `app/Models/User.php`. Down at the bottom but still in the overall class (inside the closing curly bracket, but maybe just right below the `protected $fillable` line), let's say:

```php
public function posts()
{
    return $this->hasMany(Post::class, 'user_id');
}
```

The file we're in is `User.php`, so we're saying that a user has many blog posts. The first argument is the class you're trying to create a relationship with – `Post::class`. The second argument is the field on the post that spells out the relationship – that's `user_id`. Save this.

Now let me show you how we can leverage this `posts` function to do that. Let's jump back into our `web.php` routes file. Remember, up at the top for the home page URL, we're actually not pointing towards a method on our user controller – that's okay, we can just spell out a function right here. In just a minute we can leverage that `posts` function on our user model, but first let's pretend that we want to show all blog posts from all users – doing that is a little bit simpler and then we can move forward.

It's really easy to load all blog posts from the database within our function. We would just use our blog post model:

```php
Route::get('/', function () {
    $posts = Post::all();
    return view('home', ['posts' => $posts]);
});
```

Right‑click on `Post` and import that class. This is going to return all blog posts, and we want to pass that into our Blade template. The first argument is the name of the template, but we can give it a second argument – an array of data. The variable will be called `posts`. Save this.

Back in `home.blade.php`, maybe below the "Create new post" `div`, let's just recycle this to have a `div`, close that out, and a heading level two that says "All posts". To loop through a collection:

```blade
@foreach ($posts as $post)
    <div style="background-color: gray; padding: 10px; margin: 10px;">
        <h3>{{ $post->title }}</h3>
        <p>{{ $post->body }}</p>
    </div>
@endforeach
```

Save and refresh – cool, we see all blog posts from all users.

But what if we only wanted blog posts where the current logged‑in user is the author? I'm logged in as the "Brad" user, I shouldn't be seeing this "Dog Post" by "Barks A Lot". There are several different ways we could set this up. Let me show you the first way that does not use our relationship – because I think that'll make you appreciate how useful the relationship is. Back in our `web.php` file, instead of using the `all` method on our post model, we could say:

```php
$posts = Post::where('user_id', auth()->id())->get();
```

Now if we save that and refresh, perfect – instead of seeing three posts, I just see the two that are actually by the logged‑in "Brad" user. However, even though this works, this is missing the entire point and the entire power of setting up relationships, because in this line of code we just wrote, we're beginning our metaphorical sentence from the perspective of a blog post. But why don't we instead begin the sentence from the perspective of our user model?

Check this out – you could delete this line entirely (I'm going to comment it out just so you can compare and contrast), but let's say:

```php
$posts = auth()->user()->posts()->latest()->get();
```

We're using the current logged‑in user instance, and then we can call `posts` – that relationship method we defined – and then chain `latest()` to order by date, and finally `get()`. Save that. You will need to be logged in – if you're not logged in, you're going to get an error message when you refresh. But now you can see we're only getting the blog posts for the logged‑in user, and they're ordered with the newest ones on top. To get around that error if you're not logged in, here's what you could do: begin by setting `$posts = []` and wrap this line in an `if (auth()->check())` condition. Save and refresh – beautiful.

At this point, let's go ahead and add edit and delete buttons for each blog post that you see when you're logged in. Let's start with our Blade template. In `home.blade.php`, maybe below the body content, I would just have a paragraph and inside it an `<a>` element. The `href` value would be `/edit-post/{{ $post->id }}` – this will take them to a different screen where you can change the title and body content. The text you actually click on can just say "Edit". Below that, let's have a delete button. A delete request is a little bit different – we're not going to send a `GET` request; we're probably going to send either a `POST` or ideally a `DELETE` request. In order to perform that kind of an action, you need a CSRF token, so let's have a form:

```blade
<form action="/delete-post/{{ $post->id }}" method="POST">
    @csrf
    @method('DELETE')
    <button>Delete</button>
</form>
```

Save this. Now when you refresh, each blog post has "Edit" and "Delete" functions.

Now let's set something up so you can actually use these buttons. Let's begin with the edit button – currently when you click it, it's going to take you to `/edit-post/{id}`. We need to set up a URL pattern that's watching out for this. You know what to do – go into `web.php` and set up a new route:

```php
Route::get('/edit-post/{post}', [PostController::class, 'showEditScreen']);
```

Now go to your `PostController` and create a method with that name:

```php
public function showEditScreen(Post $post)
{
    return view('edit-post', ['post' => $post]);
}
```

Here's what's really cool about Laravel: if the name you choose here matches the name you chose for the dynamic part of your URL, Laravel is going to perform the database lookup automatically for us. So now we have `$post` that is the correct blog post.

Now let's go create the new Blade template – in `resources/views`, create a new file named `edit-post.blade.php`. Type `doc` and hit tab for a starter, but in the body content have a heading level one that says "Edit post". Then a form – the `action` can be `/edit-post/{{ $post->id }}`, and this time the form will perform a `PUT` request. Inside the form, start with `@csrf` and `@method('PUT')`. Then an input for the title with `name="title"` and `value="{{ $post->title }}"`, a textarea for the body with `name="body"` and the existing content in between – `{{ $post->body }}`. Then a button that says "Save changes". Save that.

Now if you refresh the URL when you're trying to edit a blog post – beautiful – it's pre‑populated with the title and the body content. So now we just need to set up the route for when you actually send a `PUT` request. Jump back into `web.php` and duplicate the `GET` route, change the method to `PUT`, and the controller method could be `actuallyUpdatePost`:

```php
Route::put('/edit-post/{post}', [PostController::class, 'actuallyUpdatePost']);
```

Now in `PostController`, create a public function named `actuallyUpdatePost`. We need both the `Post $post` and a `Request $request`. In the body, first of all we need to check if the current user is the author of the post. If you're not the author, you shouldn't be able to perform either of these actions. So on the `showEditScreen` you can wrap the view in an `if` statement – if `auth()->user()->id !== $post->user_id`, redirect back to the home page. Do the same check in `actuallyUpdatePost`. If you are the author, then validate the incoming title and body, strip tags if you want, and then update the post:

```php
$post->update($incomingFields);
return redirect('/');
```

Now test this out. If "Barks A Lot" tries to view this URL, perfect – no permission, kicked back to the home page. The "Brad" user – if I refresh – can edit and update. If I add exclamations and click "Save changes", there you have it – we actually performed that update. Beautiful.

Now let's go ahead and set up the functionality so that you can delete a post. In `web.php`, duplicate the `PUT` route, change to `DELETE`, URL pattern `/delete-post/{post}`, and method `deletePost`. In `PostController`, create `public function deletePost(Post $post)`. Perform the same authorization check, and if you are the author, simply `$post->delete()`, then redirect. Save that. Now if we refresh and delete a post – it's gone.

For our final detail in this video, let's set it up so that next to each blog post title it says "by" and then the author's username. This is one final example for us to again learn what exactly a model is doing or why models can be so useful. To get started, let's jump into our Blade template – `home.blade.php`. Here's the heading level three with the blog post title. We could say "by {{ $post->user->name }}" – but there's just one problem: we can't say `$post->user` because if you look at the posts table, we only have the `user_id` numeric value. So how would we actually look up the appropriate user row in the database? Well, the cool part is you and I don't have to look that up in the database – we don't have to write a SQL statement and perform a join – we can just use the power of relationships in Laravel.

Let's begin from the perspective of a blog post – that's the model we would go edit. So let's go edit our `Post` model – `app/Models/Post.php`. At the bottom of the class, add:

```php
public function user()
{
    return $this->belongsTo(User::class, 'user_id');
}
```

Now we're saying a blog post belongs to a user. The first argument is the `User` class, the second is the column powering the relationship – `user_id`. Laravel will now perform that lookup in the database for us. Save this, then back in `home.blade.php`, change the heading to:

```blade
<h3>{{ $post->title }} by {{ $post->user->name }}</h3>
```

Refresh – beautiful. So hopefully the idea of what a model is is starting to take shape in your mind: the model is sort of this abstraction layer between what we want to do in the database. It has functions for creating, updating, deleting, but also we can add our own functions to a model to power relationships.

That is going to bring this video to a close. If you enjoyed this video, you might enjoy my 14‑hour premium Laravel course. In the full‑length Laravel course, we set up a social networking app where you can follow other users, have a home page feed of the users you follow, upload an avatar image for your user account, set up a live chat room feature, set up a live search results overlay feature, learn how to automate different tasks in Laravel so that they can happen every five minutes or every five hours, learn how to send an email when a user creates a blog post – just all sorts of different features of the Laravel framework in a more comprehensive project that feels a bit more real‑world. Anyway, if you enjoyed this video, you might enjoy my full course. You can get lifetime access to the course for the cost of about two trips to a cafe. In the description for this video, you can find a link to my coupons page with heavily discounted coupons to join all of my courses, and you can see the newest one is the "Let's Learn Laravel: A Guided Path for Beginners". Thank you so much for watching this video until the very end. I hope you feel like you learned something, and stay tuned for more web development tutorials.
