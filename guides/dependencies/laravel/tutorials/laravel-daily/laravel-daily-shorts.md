# Laravel Daily Shorts

## Laravel API Responses: BaseController vs. Trait

In Laravel APIs, if you want to unify the responses, there are two approaches.

**First approach** is base API controller where you define success response, error response, and other responses, and then every controller would extend that API controller. And then instead of just `response()->json()`, you use methods from that API controller: `successResponse()` or `errorResponse()`.

```php
<?php

namespace App\Http\Controllers;

class ApiController extends Controller
{
    public function successResponse($data, $message = 'Success', $code = 200)
    {
        return response()->json([
            'success' => true,
            'message' => $message,
            'data' => $data,
        ], $code);
    }

    public function errorResponse($message, $code = 400)
    {
        return response()->json([
            'success' => false,
            'message' => $message,
        ], $code);
    }
}

// Using in controller
class UserController extends ApiController
{
    public function index()
    {
        return $this->successResponse(User::all());
    }
}
```

**Another approach** is a trait where you define those methods like `successResponse()` and `errorResponse()` and then in the controllers, instead of extending the base controller, you add that trait only to controllers where you need those methods:

```php
<?php

namespace App\Traits;

trait ApiResponses
{
    public function successResponse($data, $message = 'Success', $code = 200)
    {
        return response()->json([
            'success' => true,
            'message' => $message,
            'data' => $data,
        ], $code);
    }

    public function errorResponse($message, $code = 400)
    {
        return response()->json([
            'success' => false,
            'message' => $message,
        ], $code);
    }
}

// Using in controller
class UserController extends Controller
{
    use ApiResponses;

    public function index()
    {
        return $this->successResponse(User::all());
    }
}
```

Also, for error messages, you can unify the responses in the `bootstrap/app.php` catching the exceptions like this with exceptions and then you may add `if` statements for various exceptions and then return JSON that you need for specific exception.

These examples and code repository come from my latest course about API code review on [laravel.com/courses](https://laravel.com/courses).

---

## Laravel Arr::dot() 300x Faster in v12.10

Laravel 12 has just released a significant improvement for one specific function, `Arr::dot()`. The author of this pull request claims that it can be up to 300 times faster for array sizes of like 10,000. Here's the benchmark.

And this may be very important for you if you're working with parsing a lot of data like CSV or JSON with nesting structure because you may think that `Arr::dot()` function is not that significant. You don't use that directly. But internally in the framework, it is used in the Validator multiple times. So for invalid data, for rule parser, this data format messages in the validation and validating attributes.

Not only that, `Arr::dot()` is used in many packages: Laravel Data Tables, GraphQL, Laravel Accounting, and many more.

```php
use Illuminate\Support\Arr;

$array = [
    'user' => [
        'name' => 'John',
        'email' => 'john@example.com',
        'profile' => [
            'age' => 30,
            'city' => 'New York'
        ]
    ]
];

// Before Laravel 12.10 - slower for large arrays
$flattened = Arr::dot($array);
// [
//     'user.name' => 'John',
//     'user.email' => 'john@example.com',
//     'user.profile.age' => 30,
//     'user.profile.city' => 'New York'
// ]
```

If you want to find out more about new Laravel features and bigger tutorials, subscribe to my channel, Laravel Daily.

---

## Laravel Artisan: Progress Bar in 2 Ways

If you have an Artisan command and you want to have a progress bar inside of it when it's launched, I will show you two ways.

The old way was this with `progressBar` in your custom Artisan command, and it's been in Laravel for years:

```php
<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;

class UpdateUsers extends Command
{
    protected $signature = 'users:update';

    public function handle()
    {
        $users = User::all();
        $bar = $this->output->createProgressBar(count($users));

        foreach ($users as $user) {
            // Update user...
            $bar->advance();
        }

        $bar->finish();
        $this->newLine();
        $this->info('Users updated successfully!');
    }
}
```

But there's a new — relatively new — way with a function called `progress()` from Laravel Prompts package, which is by default installed in Laravel so you don't need to install anything.

```php
<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use function Laravel\Prompts\progress;

class UpdateUsers extends Command
{
    protected $signature = 'users:update';

    public function handle()
    {
        $users = User::all();

        progress(
            label: 'Updating users',
            steps: $users,
            callback: function ($user) {
                // Update user...
            }
        );

        $this->info('Users updated successfully!');
    }
}
```

So here on the screen you can see syntax options and let's see what is the visual difference between them. If we launch the first one with `progressBar`, so I have this user update command, we launch and we have this progress bar and I have two users in my database so this is done in two seconds.

Now I've commented out the second option and let's see how it looks visually. Again we launch the command and this is updating users with border and label. So it's your personal preference which one to use. I just wanted to show you two options. For more tips subscribe to Laravel Daily YouTube channel.

---

## Laravel Coding with AI Agents: 3 Things To Know

How to use AI agents for Laravel projects? Three things you need to know.

**First thing**: Use Laravel Boost. Install it and configure it right away after installing Laravel and the main packages like Filament and ecosystem of Laravel, and then it will generate you the guidelines that will help AI agents to deliver better Laravel code. Boost supports the majority of popular IDEs like Cursor, Claude Code, VS Code, and others.

**Thing number two** you need to know: Add your own custom guidelines on top of general Laravel Boost. Put them in `.ai/guidelines` subfolder and list your personal preference how you want that code to be structured.

**Tip number three**: Verify all the tasks by AI with automated tests. Some AI agents generate automated tests by default or powered by Laravel Boost. But if they don't, you need to prompt specifically for that manually and don't accept the task without automated tests.

I talk more about that in the course about AI on Laravel Daily and I will link that in the description.

---

## Laravel Controller Methods: Two Types

Laravel controller structure — my personal preference — in my opinion most of the controllers should be either resourceful or invocable.

So I was reviewing the code sent to me and saw these methods. So properties create and edit — best example of resourceful controllers. And if you don't use all the methods, you may specify only index, create, or except some methods.

```php
// Resourceful controller
class PostController extends Controller
{
    public function index() { /* ... */ }
    public function create() { /* ... */ }
    public function store(Request $request) { /* ... */ }
    public function show(Post $post) { /* ... */ }
    public function edit(Post $post) { /* ... */ }
    public function update(Request $request, Post $post) { /* ... */ }
    public function destroy(Post $post) { /* ... */ }
}
```

Or if your controller doesn't perform CRUD operations, chances are it may be just one operation in that controller. And in that case, my preference is to use `__invoke` method inside of the controller.

```php
// Single-action (invokable) controller
class GenerateReportController extends Controller
{
    public function __invoke(Request $request)
    {
        // Generate and return report
    }
}
```

And then you don't need to provide that method in the routes. You just use `Route::get()` and controller name.

```php
Route::get('/report', GenerateReportController::class);
```

And of course there will be exceptions like analytics controller with five different methods. But for the most part, in my personal opinion, the majority of Laravel controllers can be boiled down to just these two types. What do you guys think?

---

## Laravel Controllers: Same Namespace, Routes, and Pint

In Laravel controllers. Did you know you can group them in routes like this?

```php
Route::group(['namespace' => 'App\Http\Controllers'], function () {
    Route::get('/users', UserController::class . '@index');
    Route::get('/posts', PostController::class . '@index');
    Route::get('/comments', CommentController::class . '@index');
});
```

Looks cool. You don't need to repeat the namespace on each line, right? And it will work, but it would violate PSR principles. On the official website of PSR-12 coding style, there's this section about import statements with these examples. So if I understand correctly, you can do that in one line like this. But there's no example for multiple lines. So it's probably not allowed according to the PSR.

And you can automate the change to normal PSR with Laravel Pint. Pint is installed by default with Laravel. And all you need to do is create a file `pint.json` in the main folder with the rule `single_import_per_statement` equals `true`:

```json
{
    "rules": {
        "single_import_per_statement": true
    }
}
```

And then if you run `vendor/bin/pint`, it would flag `routes/web.php` with violation of `single_import_per_statement`. And this would be the actual change in the file from that to these use statements. One controller per line:

```php
use App\Http\Controllers\UserController;
use App\Http\Controllers\PostController;
use App\Http\Controllers\CommentController;

Route::get('/users', [UserController::class, 'index']);
Route::get('/posts', [PostController::class, 'index']);
Route::get('/comments', [CommentController::class, 'index']);
```

For more Laravel tips and longer videos, subscribe to my YouTube channel, Laravel Daily.

---

## Laravel DB: Set Default Values in Eloquent Model

In Laravel database, if you want to set the default value for any field, you can do that in migrations like this providing `default(false)` or default status or default number and that would be set on the database level:

```php
Schema::create('users', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->boolean('is_active')->default(false);
    $table->integer('points')->default(0);
});
```

But did you know you can do the same thing in Eloquent model? And here's the documentation: you can provide attribute values with `$attributes` property. This is the example from the docs, so you specify attributes values which would be automatically set when you create a new model object.

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class User extends Model
{
    protected $attributes = [
        'is_active' => false,
        'points' => 0,
        'role' => 'user',
    ];
}
```

So the same example in migrations, if you want to do that on Eloquent level in the code, would look something like this. So you just provide array of key and value pairs. The advantage of doing that is that if you want to change the default value, you can do that in the code without changing the database.

For more Laravel tips and longer tutorials, subscribe to my channel, Laravel Daily.

---

## Laravel DB to Seeders: Two Ways

So you finished the first functionality for your new Laravel project and you entered some data, for example, for categories. How to make that data stay in the database even after you reinstall the project? Of course, the answer is to put that data from the database into Seeders. And I will show you two ways how to do that.

The first way is a package: Orange Hill IDE. And the basic usage of that is the command:

```bash
php artisan ide:export table_name
```

Which results in a seeder file like this. It generates the seeder with data from your database and then you add that seeder file into your main `DatabaseSeeder.php`.

```php
// DatabaseSeeder.php
public function run()
{
    $this->call([
        CategoriesTableSeeder::class,
        // Other seeders...
    ]);
}
```

Another option is to use your SQL client and export the data into SQL and then you can add that SQL file into Seeders. This is the syntax: Seeder file run and then you get the file contents and run the operation `DB::statement()`.

```php
<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CategoriesTableSeeder extends Seeder
{
    public function run()
    {
        $sql = file_get_contents(database_path('seeders/categories.sql'));
        DB::statement($sql);
    }
}
```

Which method do you prefer, or do you have any other suggestions how you deal with the situation?

For longer Laravel tutorials and courses, visit my [laraveldaily.com](https://laraveldaily.com).

---

## Laravel Extra Security: Password Re-Confirmation like on GitHub

Here's a Laravel tip for extra security. You know how GitHub asks us to reconfirm the password for some sensitive operations like making a repo public or inviting some collaborators.

To achieve that in Laravel, all you need to do is add a middleware. So if you have a route or route group where you want to add that extra protection, all you need to do is add a middleware called `password.confirm`, which comes from default Laravel.

```php
Route::get('/settings/billing', function () {
    // ...
})->middleware('password.confirm');
```

And if you do that and if you have a link to that route, here's an example of Livewire Starter Kit responsive version. When you click billing, it redirects you to confirm password page, which is existing in the Starter Kit as well as other Starter Kits even before Laravel 12, so you don't need to create that Blade manually. And after the user confirms the password, they're redirected to the intended page.

For more quick Laravel tips and longer videos, subscribe to my channel Laravel Daily.

---

## Laravel fake() Address: 4 Tips

Quick Laravel tip: how to make your data more realistic with Faker and addresses.

So you may go with just `fake()->words()` and then the result address would be just something like this. So this is the result in Tinkerwell.

```php
fake()->words(3, true); // "voluptatem qui dolores"
```

Then there's a special method `fake()->address()` which will give you the result of two lines:

```php
fake()->address();
// "789 Jacklyn Hills Suite 555, West Jefferey, MN 98358"
```

But then also you can go more granular. So you can do `fake()->streetAddress()`, `city()`, `stateAbbr()`, and `postcode()` which would give you this but separately, not in two lines instead as one longer string:

```php
$address = fake()->streetAddress() . ', ' . fake()->city() . ', ' . fake()->stateAbbr() . ' ' . fake()->postcode();
```

And finally, you can go more local. So with fake you can define the locale, for example Hungary:

```php
$faker = \Faker\Factory::create('hu_HU');
$address = $faker->address();
```

There are additional methods that provide some data including addresses for that specific country. So here's the documentation of Faker. And for Hungary, for example, there's `secondaryAddress()`, `state()`, `capital()`, `bigCity()`, `smallerCity()`, and `coordinates()`.

For more Laravel tips and longer videos, subscribe to my YouTube channel, Laravel Daily.

---

## Laravel MiddlewareFor(): Assign To Methods

Laravel tip: how to assign a middleware to specific methods in controller. Did you know that there's a method called `middleware()` for that you can add in the routes?

```php
Route::resource('posts', PostController::class)
    ->middleware(['auth', 'verified']);
```

For the method show, we have middleware of `can:view,post`. For a few more methods, we have `auth` and `verified`. But in my opinion, this code in the routes is pretty hard to read.

```php
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/posts', [PostController::class, 'index']);
    Route::get('/posts/create', [PostController::class, 'create']);
    Route::post('/posts', [PostController::class, 'store']);
    Route::get('/posts/{post}', [PostController::class, 'show'])->middleware('can:view,post');
    Route::get('/posts/{post}/edit', [PostController::class, 'edit'])->middleware('can:update,post');
    // etc.
});
```

Here are more readable examples in Laravel docs. So, middleware for one method, I do agree. But if I have four middleware four lines, personally, instead, I would move the logic to gates and policies outside of routes.

But also, you can put that logic in the controller. So here's an example from the docs. You may specify that controller implements `HasMiddleware` and then provide the array of middlewares for all controller or only for specific methods:

```php
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class PostController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('auth', only: ['create', 'store', 'edit', 'update', 'destroy']),
            new Middleware('verified', only: ['create', 'store', 'edit', 'update']),
            new Middleware('can:view,post', only: ['show']),
            new Middleware('can:update,post', only: ['edit', 'update']),
        ];
    }
}
```

In Laravel 10 and older, the syntax was this, middleware in the constructor of controller:

```php
public function __construct()
{
    $this->middleware('auth')->only(['create', 'store', 'edit', 'update', 'destroy']);
    $this->middleware('verified')->only(['create', 'store', 'edit', 'update']);
    $this->middleware('can:view,post')->only(['show']);
    $this->middleware('can:update,post')->only(['edit', 'update']);
}
```

For more tips and longer videos, subscribe to my YouTube channel, Laravel Daily.

---

## Laravel Migrations: See SQL Query BEFORE Executing

Quick tip about Laravel migrations: if you want the migration but you want to test it somehow without executing the actual SQL query. For example, if you want to know what SQL query will be executed under the hood under that foreign ID, you can pretend to run query with `php artisan migrate --pretend` flag.

```bash
php artisan migrate --pretend
```

If you execute that, it will not actually run the migration but instead it will show you the SQL query or queries that would be executed when you run the migration. So in this case, foreign ID first creates the column and then creates the constrainted foreign key.

For longer Laravel tips and tutorials, subscribe to my channel Laravel Daily or visit [laraveldaily.com](https://laraveldaily.com).

---

## Laravel Password Global Rules for Validation

Laravel has convenient validation rules for passwords, like minimum eight characters. But did you know you can set those rules globally if you have multiple forms with passwords, like registration, profile update, and others?

The example is Laravel Breeze starter kit. In the `store()` method of registration, in the password we have rules `password` — defaults.

```php
// Registration form
$request->validate([
    'name' => 'required|string|max:255',
    'email' => 'required|string|email|max:255|unique:users',
    'password' => 'required|string|confirmed|password',
]);
```

And one of the main purposes of that default is to be reusable elsewhere. So here we have password controller to update your password in the profile, and in the update method we have same `password` — password defaults.

```php
// Password update form
$request->validate([
    'current_password' => 'required|current_password',
    'password' => 'required|string|confirmed|password',
]);
```

To customize those defaults, you need to add your logic in the `boot()` method of `AppServiceProvider`:

```php
<?php

namespace App\Providers;

use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    public function boot()
    {
        Password::defaults(function () {
            return Password::min(12)
                ->letters()
                ->mixedCase()
                ->numbers()
                ->symbols();
        });
    }
}
```

And you may even chain those rules with password min 12, letters, numbers, and others all in one.

Now what is the default value of those defaults if you don't overwrite those? And if we have `null` as callback, then we refer back to static default which returns static `min(8)`. So if you use the defaults from Laravel but don't override them, the default validation rule is at least eight characters.

---

## Laravel Permissions: 5 Ways to Check

In Laravel controllers, you can check permissions this way. I will show you five more ways.

**First**: You can shorten that `if` statement with `abort_if` helper from Laravel:

```php
// Long way
if (!auth()->user()->can('edit posts')) {
    abort(403);
}

// Shorter way
abort_if(!auth()->user()->can('edit posts'), 403);
```

**Second**: Want a shorter controller? Move that condition into form request class:

```php
<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePostRequest extends FormRequest
{
    public function authorize()
    {
        return $this->user()->can('edit posts');
    }

    public function rules()
    {
        return [
            'title' => 'required|string',
            'content' => 'required|string',
        ];
    }
}
```

**Third**: Want to have reusable conditions? Create gates in `AppServiceProvider` and then use them, for example, in the same form request or use gates in the controller with `Gate::authorize()`:

```php
// AppServiceProvider
Gate::define('edit-post', function ($user, $post) {
    return $user->id === $post->user_id;
});

// In controller
Gate::authorize('edit-post', $post);
```

**Number four**: You have a CRUD resource controller? Use policies and then in the controller call the same `Gate::authorize()`:

```bash
php artisan make:policy PostPolicy --model=Post
```

```php
// PostPolicy
public function update(User $user, Post $post)
{
    return $user->id === $post->user_id;
}

// In controller
public function update(Request $request, Post $post)
{
    $this->authorize('update', $post);
    // ...
}
```

**Number five**: If you want those permissions in the database, use a package Spatie Laravel Permission.

More on that topic in our course on [laraveldaily.com](https://laraveldaily.com).

---

## Laravel Policy for non-Model Case?

In Laravel for all and permissions, the best way to structure them is policy like for transactions — create a method `viewAny()` with your condition.

```php
class TransactionPolicy
{
    public function viewAny(User $user)
    {
        return $user->isAdmin();
    }
}
```

What if you have some kind of permission which is not about Eloquent models like reports? So you have a report controller method with `index()` and then how do you write that? Here I will show you two options.

**The first option** would be to use some existing policy which makes the most sense which corresponds to similar permission. For example, you can probably assume that the people who can access transactions should also access reports because reports are about transactions.

```php
class ReportController extends Controller
{
    public function index()
    {
        $this->authorize('viewAny', Transaction::class);
        // ...
    }
}
```

**Another option** is to create a totally separate specific permission in a gate. You would go to `AppServiceProvider` in the `boot()` method and define `reports` with callback function with your condition for that user or that role.

```php
// AppServiceProvider
public function boot()
{
    Gate::define('view-reports', function ($user) {
        return $user->isAdmin() || $user->hasPermission('view-reports');
    });
}

// ReportController
public function index()
{
    Gate::authorize('view-reports');
    // ...
}
```

---

## Laravel Production: Don't Forget APP_DEBUG=false

Reminder about one potential Laravel security issue if you're not careful. In your `.env` file, `APP_DEBUG=true` should be only on your local environment. But when you deploy to production, always, always change that to `false`.

Let me show you what happens if you do forget it. So if you have `APP_DEBUG=true`, whenever some exception happens on the page, your users would see something like that: all the details of the exception including your PHP version, Laravel version, and even your backend code. And that would be a very useful information for someone who wants to break into your system.

```env
## .env - NEVER DO THIS IN PRODUCTION
APP_DEBUG=true
```

If you change `APP_DEBUG` to `false`, then the same page if we refresh would just give a typical 500 server error page without giving away any information.

```env
## .env - ALWAYS DO THIS IN PRODUCTION
APP_DEBUG=false
```

As the official Laravel documentation says, debug mode should be enabled for local development, but in bold: in your production environment this value should be always `false`.

For longer Laravel tutorials and courses, visit my website [laraveldaily.com](https://laraveldaily.com).

---

## Laravel Tip: "1234" into "1K Views" with Number/Str

Quick Laravel tip. Two useful helpers.

Imagine you have this number and you want to show that like this, like the number of views rounded with million or K or B here and then the word "view" but also pluralize. So for example, one view would look like this. 899 would look like 9K.

For that you may want to use `Support\Number` and `Support\Str`. So for example, if it's Eloquent model, you can create a method like `getViewsFormattedAttribute()` here which returns string. It may also be an accessor and then inside you call two methods: `Number::abbreviate()` from views and `Str::plural()` with the word that you want to pluralize.

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Number;
use Illuminate\Support\Str;

class Post extends Model
{
    public function getViewsFormattedAttribute()
    {
        $abbreviated = Number::abbreviate($this->views);
        return $abbreviated . ' ' . Str::plural('view', $this->views);
    }
}
```

And this is the test of that code with various numbers:

```php
$post = new Post();
$post->views = 1;
echo $post->views_formatted; // "1 view"

$post->views = 899;
echo $post->views_formatted; // "899 views"

$post->views = 1500;
echo $post->views_formatted; // "1.5K views"

$post->views = 2500000;
echo $post->views_formatted; // "2.5M views"
```

As you can see, the result is much more human friendly. So you can show those numbers on your video project like your own personal YouTube or something similar.

For more Laravel tips and longer videos, subscribe to my channel, Laravel Daily.

---

## Learning Frameworks like Laravel is Not Enough

Quick career advice for Laravel developers or in fact any developers — just examples based on Laravel.

So while browsing Upwork for project ideas, I saw one pattern. Usually there's a framework requirement, for example React, Node, Laravel. But usually those frameworks are just wrappers over the features that project actually does.

So for example, in this car rental project, you need calendar view with Gantt chart to drag and drop the dates for rentals or damage inspection mobile flow with 2D schematic image of a car to tap and provide the damage details. So those features are way outside Laravel and you would need to find packages or solutions.

Another example: multi-tenants with Laravel and one of the features is integrate PDF data parser for invoices and improve PDF generation. And for that you would need to know how PDF libraries work both in Laravel and in Python, for example.

So the overarching career advice for developers is: learn how to learn new things effectively and quickly.

---

## Most Underrated Laravel Feature: Factories

One of the most underrated Laravel features in my opinion — database factories — because factories are used in automated tests. So here's an example: you create records with factories.

If I see the code base without factories, with just the default User Factory, usually it tells me the story that the developer doesn't care that much about reliability of the project, doesn't have automated tests, and doesn't think enough about well-defined scenarios for data.

And even the next level is not just defining the factories but define them well with more granular fake methods.

So here's an example of a weak Factory which just uses `text`, `email`, and default values like `true` or `now`:

```php
<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class PostFactory extends Factory
{
    public function definition()
    {
        return [
            'title' => $this->faker->text(20),
            'content' => $this->faker->text(100),
            'user_id' => User::factory(),
            'is_published' => true,
            'published_at' => now(),
        ];
    }
}
```

But if you spend extra time thinking about what values are possible, you would probably choose something like the example below: `fake()->userName()` safe, `paragraphs()` instead of text, `boolean(90)` instead of `true`, more methods and parameters defining the actual data.

```php
<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class PostFactory extends Factory
{
    public function definition()
    {
        return [
            'title' => $this->faker->sentence(),
            'content' => $this->faker->paragraphs(3, true),
            'user_id' => User::factory(),
            'is_published' => $this->faker->boolean(90),
            'published_at' => $this->faker->dateTimeBetween('-1 year', 'now'),
        ];
    }
}
```

---

## MySQL to Visual Diagram in 30 Seconds with Workbench

You have a MySQL database and you want to create such visual representation schema. It's easy to do with MySQL Workbench.

So here I have a local MySQL database for my Laravel project and I'll try to generate this visual schema.

In MySQL Workbench, you choose **Database** → **Reverse Engineer**, then you fill in the credentials to connect to your database, then you choose your database from the list. It detects MySQL tables and then you click **Execute** and you get the result on the screen and from there you can drag and drop tables, relationships, and make changes, and then export that diagram into image or whatever other format.

---

## New in Laravel 12.40: Schedule Tasks on Days of Month

New feature in Laravel task scheduler — syntax improvement in the latest version 12.40. So this is the pull request submitted by Ysef Kada and it adds a new syntax.

Previously if you wanted to schedule the tasks on 10th, 15th, or 20th day of the month, for example to send monthly invoices, you had to use cron job syntax which is hard to read:

```php
// Old way - cron syntax
Schedule::command('invoices:send')->cron('0 0 10,15,20 * *');
```

Now not anymore. You can do something like this:

```php
// New way - Laravel 12.40+
Schedule::command('invoices:send')->daysOfMonth([10, 15, 20]);
```

or

```php
Schedule::command('invoices:send')->daysOfMonth([10, 15, 20]);
```

And typical use cases mentioned in this PR: payroll processing or invoices, weekly reports, or quarterly maintenance tasks.

For more tips and longer Laravel tutorials, subscribe to my YouTube channel, Laravel Daily.

---

## New Laravel 12.7: Shorter Syntax for API Resources

New feature in Laravel 12.7 for Eloquent API resources — a shorter syntax.

Typically how you use resources is something like this. You get the data and then call the resource with collection or use `new UserResource()`:

```php
// Controller - old way
public function index()
{
    return UserResource::collection(User::all());
}

public function show(User $user)
{
    return new UserResource($user);
}
```

Since Laravel 12.7, the syntax is shorter. You may just run your Eloquent query and at the end of it — after `get()` or after `all()` — put `->toResourceCollection()` or if it's one record, you can put `->toResource()` like this:

```php
// Controller - new way (Laravel 12.7+)
public function index()
{
    return User::all()->toResourceCollection();
}

public function show(User $user)
{
    return $user->toResource();
}
```

It also works with pagination:

```php
public function index()
{
    return User::paginate(15)->toResourceCollection();
}
```

Laravel tries to automatically find your API resources if they are named correctly, which is model name and "Resource" suffix. So you don't even need to add them in the controller in the `use` section on top. Just put `->toResource()` or `->toResourceCollection()` in the controller method.

---

## Restrict migrate:fresh on Live Server

What would happen if you run `migrate:fresh` accidentally on production server? The correct answer is that it should show the warning if in your `.env` file you have `APP_ENV=production` and not local. But also this is just a warning. It is still possible to accidentally hit "yes" and then, yeah, your live database would be wiped and refreshed.

So to protect from that, in the `boot()` method of `AppServiceProvider` add `DB::prohibitDestructiveCommands()`:

```php
<?php

namespace App\Providers;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function boot()
    {
        DB::prohibitDestructiveCommands($this->app->isProduction());
    }
}
```

This function accepts a parameter on which condition it should be prohibited. A typical value is `app()->isProduction()` like this.

If you have that in your `AppServiceProvider`, here's what happens. You launch `migrate:fresh` and then it is restricted. It's not a question. It's a warning which terminates the command completely.

Under the hood, `prohibitDestructiveCommands()` also prohibits more commands like `migrate:fresh`, `migrate:refresh`, `migrate:reset`, `rollback`, and `db:wipe`.

```bash
php artisan migrate:fresh
## This command is prohibited in production environment.
```

---

## Laravel API Resources with Conditions

In Laravel API resources, what if you want to have some data only based on some condition? For example, you have data needed for everyone, but then based on some condition — for example, for admins — you add more to this data.

You may do that with this regular `if` statement:

```php
<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    public function toArray($request)
    {
        $data = [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
        ];

        if ($request->user()?->isAdmin()) {
            $data['phone'] = $this->phone;
            $data['address'] = $this->address;
        }

        return $data;
    }
}
```

But Laravel allows to do that in a bit more elegant syntax. So you return the array and then for some keys of that array, you may use this `when()` condition:

```php
public function toArray($request)
{
    return [
        'id' => $this->id,
        'name' => $this->name,
        'email' => $this->email,
        'phone' => $this->when($request->user()?->isAdmin(), $this->phone),
    ];
}
```

So for example this `whenAdmin` then return this phone, and if that condition is false then this phone will not be returned at all as array element. So it will be shown in the response only for admins.

Or if you have more significant thing to merge, then you may use not this `when()` but `mergeWhen()` — again the condition and then the second parameter is array that you want to merge to the original array:

```php
public function toArray($request)
{
    return [
        'id' => $this->id,
        'name' => $this->name,
        'email' => $this->email,
        $this->mergeWhen($request->user()?->isAdmin(), [
            'phone' => $this->phone,
            'address' => $this->address,
            'role' => $this->role,
        ]),
    ];
}
```

---

## Route Resource with Only Methods You Need

In Laravel we often use `Route::resource()` which represents seven methods for all the CRUD. But what if we need only two or three of them? Should we create separate routes? Not necessarily.

You can specify only the actions that you will use with method `only()` and then you need to create only those two methods — `index()` and `show()` — in your controller and can delete every other method.

```php
Route::resource('posts', PostController::class)->only(['index', 'show']);
```

Another option is if you use API, there's a separate route `Route::apiResource()` which will generate only five methods for the API and will not require `create()` and `edit()` methods for the forms.

```php
Route::apiResource('posts', PostController::class);
// Only: index, store, show, update, destroy
```

And finally, there's the opposite of `only()` which is `except()`. For example, in admin CRUDs, you often don't need the `show()` methods. You can provide it as `except()`.

```php
Route::resource('posts', PostController::class)->except(['show']);
```

---

## Eloquent withAttributes() Method: Did You Know?

When defining Eloquent relationships, you may provide a separate method with condition, and then if you do `$user->featuredPosts()`, that where condition would be automatically applied:

```php
// User model
public function featuredPosts()
{
    return $this->hasMany(Post::class)->where('featured', true);
}
```

But also there is a similar trick for creating related objects. The problem with this approach: if you do `$user->featuredPosts()->create()`, you can do that, but then you need to provide `featured` manually because that condition wouldn't work:

```php
$user->featuredPosts()->create([
    'title' => 'My Post',
    'featured' => true, // need to set manually
]);
```

So did you know there's a function called `withAttributes()` that would do the same where condition as I showed previously, but also would allow you to do something like this:

```php
// User model
public function featuredPosts()
{
    return $this->hasMany(Post::class)->withAttributes([
        'featured' => true,
    ]);
}
```

Then you provide only the title and featured would be automatically applied as well:

```php
$user->featuredPosts()->create([
    'title' => 'My Post',
]);
// featured is automatically set to true
```

---

## Eloquent Relations: withDefault() for Fallback Values

In Laravel, if you have a `belongsTo` relationship that may be nullable, then in the Blade files, if you want to show the default value, you need to repeat it everywhere in all the Blade files using PHP operators and providing fallback value:

```blade
{{ $post->user->name ?? 'Guest User' }}
```

Instead, you may set that default value once in the model. So in the same `belongsTo` function, you just add `withDefault()` and then provide the values for any columns that you wish:

```php
public function user()
{
    return $this->belongsTo(User::class)->withDefault([
        'name' => 'Guest User',
        'email' => 'guest@example.com',
    ]);
}
```

Then whenever you just use `$post->user->name`, it will not only create the default object and avoid the exception but also use name from the `withDefault()` values from Eloquent model:

```blade
{{ $post->user->name }} <!-- Guest User -->
{{ $post->user->email }} <!-- guest@example.com -->
```

---

## Check App Local/Production: 5 Syntax Options

In Laravel, sometimes you need to enable certain features only for your local environment. Like for example, enable query logging only for your local. But there are better syntax options than this:

```php
if (app()->environment() == 'local') {
    // enable query logging
}
```

You can do `app()->environment('local')`:

```php
if (app()->environment('local')) {
    // enable query logging
}
```

And then option number four is shorter for the same thing:

```php
if (app()->isLocal()) {
    // enable query logging
}
```

But also you can reference `app` from the config because that actually variable comes from the config. What actually happens under the hood? It references the config value which may be cached if you run `config:cache`:

```php
if (config('app.env') == 'local') {
    // enable query logging
}
```

Which references the env value with default value of production:

```php
// config/app.php
'env' => env('APP_ENV', 'production'),
```

And the final note: if you prefer `app()->isLocal()` like I do, there are two methods in Laravel — `isLocal()` and `isProduction()`. But there's no `isStaging()` or `isSomethingElse()`. But if you prefer `app()->environment()`, keep in mind that you may provide multiple environments like in this:

```php
if (app()->environment(['local', 'staging'])) {
    // enable query logging
}
```

---

## Save RAM in Eloquent: Eager Load COLUMNS

Let me show you one performance issue with Eloquent. So you eager load the model, you avoid N+1 query, but you need only one field from that model like username. The problem is that you're still loading the full model with all the columns from the database. What if there are 20 columns in that database table? They are all loaded with `select *`.

```php
// This loads all columns from the user table
$posts = Post::with('user')->get();
```

Instead, you may provide that you only need, for example, ID and name like this, comma separated here:

```php
// This loads only specific columns
$posts = Post::with('user:id,name')->get();
```

Then it would load only those columns instead of all of that table. So basically you would save RAM memory to not load too much data into memory.

But also be careful to always load the ID of that table because if you don't, if you leave it just like this, you will get the error of name on null. So you always need to load the ID of that relationship.

```php
// This would cause error - ID is needed for the relationship to work
$posts = Post::with('user:name')->get(); // ❌ Error!

// Always include the ID of the relationship
$posts = Post::with('user:id,name')->get(); // ✅ Works
```

For more Laravel tips and longer tutorials, subscribe to my channel Laravel Daily.

---

## New Local Scopes Syntax in Laravel 12.x

In one of the recent Laravel 12 minor versions, they released a new syntax for scopes for Eloquent.

So if we take a look at the documentation for Laravel 11, the syntax was `scope` prefix for the function and then condition inside.

```php
// Laravel 11 syntax
public function scopeActive($query)
{
    return $query->where('active', true);
}

// Usage
$users = User::active()->get();
```

Now with Laravel 12, local scopes can be achieved with PHP attribute on top. So you just add `#[Scope]` on top as PHP attribute, then add scope on top like this from Eloquent attributes and you're good to go.

```php
// Laravel 12 syntax
use Illuminate\Database\Eloquent\Attributes\Scope;

#[Scope]
protected function active($query)
{
    return $query->where('active', true);
}

// Usage - same as before
$users = User::active()->get();
```

But one more thing to remember is that function name loses the prefix but then the function needs to be `protected` and not `public`.

So again:

- Laravel 11 docs: `public function scopeActive()`
- Laravel 12 docs: `protected function active()` with `#[Scope]` attribute

If you create that as `public`, it will throw an exception. I've tried.

What do you think about this new syntax? For more Laravel tips and longer Laravel tutorials, subscribe to my channel, Laravel Daily.

---

## Eloquent LatestOfMany: Get One Record from HasMany

In your Eloquent model, if you have `hasMany` relationships like user has many addresses, orders, or subscriptions. But what if you need only the latest one? You can use syntax called `ofMany()`.

So you can define separate relationships to the same models but use `hasOne` and then define `latestOfMany()` which would automatically give you one address ordered by ID descending:

```php
// User model
public function latestAddress()
{
    return $this->hasOne(Address::class)->latestOfMany();
}
```

The opposite one is `oldestOfMany()`:

```php
public function oldestAddress()
{
    return $this->hasOne(Address::class)->oldestOfMany();
}
```

And also you may add conditions. For example, current subscription: `hasOne` and `latestOfMany()` and define the field to query latest by which is `created_at` descending them and also add `where` condition to that relationship:

```php
// User model
public function currentSubscription()
{
    return $this->hasOne(Subscription::class)->latestOfMany('created_at')->where('active', true);
}
```

Then in the controller, `$user->load()` with those relationships and then for example show that current subscription details like this:

```php
$user = User::with('currentSubscription')->find($id);
$subscription = $user->currentSubscription;
```

---

## Eloquent isDirty() and wasChanged() for Model Update

When updating Eloquent model, you may find out which fields were changed before or after saving.

So you have `update()` method in your controller. If product is dirty — meaning if any of the columns were changed, they are not saved to the database yet — then you may log something that product was modified:

```php
$product = Product::find($id);
$product->price = $request->price;

if ($product->isDirty()) {
    Log::info('Product was modified');
}

$product->save();
```

But then you can also check `isDirty()` for specific field like price:

```php
if ($product->isDirty('price')) {
    $oldPrice = $product->getOriginal('price');
    $newPrice = $product->price;
    // Calculate the percentage of that change
    // Send email notifications if it's lower or higher by more than 10%
}
```

But then after the product is saved to the database, there's another method to check what was changed, which is exactly called `wasChanged()`:

```php
$product->save();

if ($product->wasChanged()) {
    // Product was changed
}

if ($product->wasChanged('price')) {
    // Price was changed
    // Update your search index if you use some external search like Algolia, Meilisearch, TypeSense, or others
}
```

---

## Artisan model:show Command

Let me show you artisan command to get all the information about your Eloquent model. This is called `model:show`.

```bash
php artisan model:show Post
```

If you run this command, it will show you all the information about Eloquent model, migrations, relationships, and more.

Look at this example. So first you see general information for database and table that Eloquent model works with, and then you have the list of columns. But look here, part of that information comes from migrations and part from model. So you don't need to look at two places and also for some of those things you may need to look at your SQL client for example.

So on the right side here you may see for each column the type of the column in SQL language and the type of the column in Laravel language. Also if that model has relationships you will see them in the list as well as events and observers.

---

## Eloquent: 3 Ways to Auto-Set User ID with Logged-in User

In Laravel, for simple multi-tenancy by user ID in the same database, you can automatically set the user ID of currently logged-in user in three ways.

**First way** is in controller when storing the record, you just add `user_id` as `auth()->id()` in addition to other fields of request:

```php
public function store(Request $request)
{
    $data = $request->validated();
    $data['user_id'] = auth()->id();
    $post = Post::create($data);
    // ...
}
```

**Option number two** is `booted()` method of Eloquent model when you can set what happens when creating the record and in here you add `user_id` with the ID of the logged-in user:

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Post extends Model
{
    protected static function booted()
    {
        static::creating(function ($post) {
            $post->user_id = auth()->id();
        });
    }
}
```

**Option number three** is almost identical to option two which is Observer. It's just separately not in the same model. You create an observer where you create a method called `creating()` and then set `user_id` like this:

```php
<?php

namespace App\Observers;

use App\Models\Post;

class PostObserver
{
    public function creating(Post $post)
    {
        $post->user_id = auth()->id();
    }
}
```

And then you register that observer in Eloquent model. Since Laravel 10, you can do that with PHP attribute providing that attribute on top in the use section:

```php
use App\Observers\PostObserver;

#[ObservedBy([PostObserver::class])]
class Post extends Model
{
    // ...
}
```

Which one do you prefer?

---

## Blade @class Directive: Two Examples

In Laravel Blade, if you want to add some CSS Tailwind style with some condition, you can do that with good old `@if` directive like this:

```blade
<div class="bg-white @if($isActive) text-blue-500 @endif">
    Content
</div>
```

But you may also try a specific `@class` directive by Laravel, which looks like this. Class array, you specify the class and then the condition on the right:

```blade
<div @class([
    'bg-white',
    'text-blue-500' => $isActive,
])>
    Content
</div>
```

So then it looks like this, which doesn't make much sense for this example. But look and compare these two more complex examples.

If you have multiple conditions with multiple CSS classes with `@if` directive, you would have a lot of if-else statements on the same line, for example like this:

```blade
@php
    $statusClasses = match($status) {
        'success' => 'text-green-500 bg-green-100',
        'warning' => 'text-yellow-500 bg-yellow-100',
        'error' => 'text-red-500 bg-red-100',
        default => 'text-gray-500 bg-gray-100',
    };
@endphp

<div class="base-class {{ $statusClasses }}">
    Content
</div>
```

Now the example with `@class`. Here you may pass the array, then you assign the class name to condition, then another class name or set of class names to another condition, and so on:

```blade
<div @class([
    'base-class',
    'text-green-500 bg-green-100' => $status == 'success',
    'text-yellow-500 bg-yellow-100' => $status == 'warning',
    'text-red-500 bg-red-100' => $status == 'error',
    'text-gray-500 bg-gray-100' => $status == 'default',
])>
    Content
</div>
```

This way is more structured and may be easier to read. But which one do you prefer?

---

## Spam Protection with Throttle Middleware

In Laravel registration forms, if they look like this in your project, did you have any spam problems? So bots could register with your registration form. And the biggest problem is if you have some email or SMS text sending after registration, it would not only flood your queues but also may increase the bill of your email or SMS text provider.

You can protect that route of registration — or in fact whatever other route — with middleware `throttle` with two numbers: how many times it is allowed to post per one minute.

```php
Route::post('/register', [RegisterController::class, 'store'])
    ->middleware('throttle:6,1');
```

If someone tries to register for a seventh time in the same minute, they would get the result of 429 status code "Too Many Requests".

You may find a similar protection in the Laravel starter kit. For example, Vue starter kit in Laravel 12 has `throttle:6,1` not on the registration forms but on two routes to verify email.

```php
Route::get('/email/verify', [VerifyEmailController::class, 'verify'])
    ->middleware(['auth', 'throttle:6,1'])
    ->name('verification.verify');
```

For more Laravel tips and longer Laravel tutorials, subscribe to my channel, Laravel Daily.

---

## Laravel API Built in 59 Seconds?

Is it possible to create Laravel API like this in less than 60 seconds? Let's try.

**Step one**: Creating Laravel new project with folder API and I will choose everything by default:

```bash
laravel new api
```

**Step two**: CD into that folder and run `artisan install:api`:

```bash
cd api
php artisan install:api
```

**Step three**: Create Eloquent model with migrations:

```bash
php artisan make:model Post -m
```

**Step four**: In migration file, create the database structure with just `string title` in this case and `text content`:

```php
Schema::create('posts', function (Blueprint $table) {
    $table->id();
    $table->string('title');
    $table->text('content');
    $table->timestamps();
});
```

**Step five**: `php artisan migrate` to actually create that table.

**Step six**: Create API controller with namespace API and with flags for resources, requests, and model post:

```bash
php artisan make:controller Api/PostController --resource --api --model=Post --requests
```

**Step seven**: In `routes/api.php`, create API resource with post to that post controller class:

```php
Route::apiResource('posts', PostController::class);
```

**Step eight**: In that post controller in the index, we just return `Post::all()`:

```php
public function index()
{
    return Post::all();
}
```

**Final step**: Load the API client Postman and if you have something in the database, you just launch the request and there you go. Full Laravel API is ready.

---

## Laravel AdminPanel in 59 Seconds with Filament

You have a Laravel project with post table like this. I will generate admin panel for it in less than 60 seconds with Filament.

**Step one**: `composer require filament/filament`:

```bash
composer require filament/filament
```

**Step two**: `php artisan filament:install --panels` and we leave it as default with everything:

```bash
php artisan filament:install --panels
```

**Step three**: Make Filament resource for model post with `--generate` which would generate the columns from the database and we leave everything as default as in last time:

```bash
php artisan make:filament-resource Post --generate
```

Guess what? That's it. We have our admin panel. `/admin` is the URL. And if we log in as default Laravel user, we will see in the menu items Posts and then we can manage those posts like a full CRUD. So we can edit the post with some content — it all works.

And that was 45 seconds. So I even have the time to show you the code. Post table contains the list of columns where you can customize and for example add another column:

```php
// app/Filament/Resources/PostResource.php
public static function table(Table $table): Table
{
    return $table
        ->columns([
            TextColumn::make('id'),
            TextColumn::make('title'),
            TextColumn::make('content'),
            TextColumn::make('created_at')->dateTime(),
        ])
        // ...
}
```

And then the table would look like this. And also there's post form where you can easily customize inputs as well:

```php
public static function form(Form $form): Form
{
    return $form
        ->schema([
            TextInput::make('title')->required(),
            Textarea::make('content')->required(),
        ]);
}
```

---

## 5 Large Projects Built with Laravel

Let me show you five large projects built with Laravel framework.

**Number one**: Fathom Analytics. Use [Fathom.com](https://usefathom.com), Google Analytics alternative. And Jack from Fathom published a famous article "Does Laravel scale?" mentioning that their dashboard receives millions of requests each month.

**Number two**: Geocodio. Easy to use geocoding used by a lot of companies. And Matias from Geocodio wrote a blog about 300 million addresses powered by Laravel and SQLite.

**Number three**: Idle MMO, which claims to have 35 million requests per day, powered by Laravel and Octane.

**Number four**: Treble.com API intelligence platform, which according to Steve on Twitter handles half a billion requests per month.

**Number five**: Medicloud from Argentina, which according to its co-founder is a highly successful medical platform built with PHP and Laravel.

More stories of Laravel projects big and small in my repository I've collected. The link will be in the description.

---

## PHP Enums in Laravel: 2 Quick Tips

Two quick tips about PHP enums in Laravel.

**Tip number one**: If you do have enum like this, don't forget to use the values everywhere instead of hard-coded strings.

```php
enum UserRole: string
{
    case ADMIN = 'admin';
    case USER = 'user';
    case GUEST = 'guest';
}
```

So for example, if you have `homeowner` constant value here, for example in the routes, don't put that string. Instead of string, do use enum. Something like this:

```php
// Instead of this
Route::get('/users/{role}', function (string $role) {
    // ...
})->where('role', 'admin|user|guest');

// Do this
Route::get('/users/{role}', function (UserRole $role) {
    // ...
});
```

**Second tip**: You may skip the value everywhere you use your enum, like for example in this case Filament. If you cast your field of the database to that enum, so in the User model in the casts array return `role` with that enum cast:

```php
class User extends Model
{
    protected $casts = [
        'role' => UserRole::class,
    ];
}
```

Then in this case you may remove that value and use it like this in Filament form:

```php
Select::make('role')
    ->options(UserRole::class)
    // Instead of UserRole::cases() or mapping values
```

---

## 200+ Best Laravel Packages

Best Laravel packages. Not sure if you know, but on [LaravelDaily.com](https://laraveldaily.com) I've collected personally more than 200 best considered Laravel packages with criteria of at least 100 GitHub stars. And then recently we added a few things in that list of the packages.

So first, quick navigation by category, for example, and also newest added packages. And for example, if we have a video or a course about that package, then you will find the link for each of those packages.

So for example, Spatie Laravel Permission — the links are here: Activity Log, Messenger, Avatar package, and others.

So yeah, with this short video, I wanted to kind of remind you that this page actually exists — Best Laravel Packages. The link will be in the description of this video. And if you see in the list some package that doesn't have a video and you want one, let me know in the comments below which package I should review next on YouTube.

---

## Laravel AI SDK: First "Teaser" by Taylor Otwell

Something very interesting is coming to Laravel in 2026. Taylor Otwell teased a screenshot about a new feature. This is the code in that screenshot zoomed in. So you can see Laravel AI audio and transcription.

Here's what it does:

```php
use Illuminate\Support\Facades\AI;

// Test audio can be generated
$audio = AI::audio()->string('Hello world')->generate();

// And then there are operations like transcription
$transcription = AI::audio()->transcriptionOf($audio)->generate();
```

And Taylor has been talking about Laravel AI SDK for a while, but now it's getting to something real. Here's another tweet by Taylor inviting people to San Francisco in January doing a first look at the new Laravel AI SDK on January 14th in San Francisco.

So I suspect and hope that we will have something for Laravel AI SDK already for Laravel 13 in March 2026. What do you guys think? What features related to AI we may expect there? What would be your use cases? And are you generally excited?

---

## Laravel: 4+ Ways to Set Auth ID in Controller

In Laravel controller `store()` method, what if you need to automatically set user ID from authenticated user? There are at least four ways I will show in this video.

**Option number one**: Probably the most straightforward. You have the validated array and then add another item to that array:

```php
public function store(Request $request)
{
    $data = $request->validated();
    $data['user_id'] = auth()->id();
    $post = Post::create($data);
}
```

**Option number two**: Similar but with different PHP syntax. Instead of adding the item to the array, you use `...` (universally called splat operator) to merge those two arrays together:

```php
public function store(Request $request)
{
    $post = Post::create([
        ...$request->validated(),
        'user_id' => auth()->id(),
    ]);
}
```

**Option number three**: To use `hasMany` relationship of Eloquent which is `user->posts()` and then `create()` the data that assumes that in the User model you have `posts()` hasMany:

```php
// User model
public function posts()
{
    return $this->hasMany(Post::class);
}

// Controller
public function store(Request $request)
{
    $post = auth()->user()->posts()->create($request->validated());
}
```

**Option number four**: To set that user ID not in the controller but in the model itself. Or similar would be Eloquent observer, so `booted()` method `creating` event and then you set that user ID:

```php
// Post model
protected static function booted()
{
    static::creating(function ($post) {
        $post->user_id = auth()->id();
    });
}
```

Keep in mind if you're doing that in the model or observer, you need to double-check if that session `auth()` even exists. Controllers usually check that in the routes or in the middleware, and in this case it's global things. So that may come from a queue job, from artisan command, or somewhere else. So add `if` statement to check the `auth()`:

```php
static::creating(function ($post) {
    if (auth()->check()) {
        $post->user_id = auth()->id();
    }
});
```

I asked my audience which option do they prefer. This is the tweet and the result of the poll is option C — with Eloquent relationship — is chosen by 43%. And also people replied with their own options. So Will is explicitly setting the properties. Punopal is creating Laravel actions. And Humbberta is voting for DTOs.

So this is one of those cases in Laravel that there are so many ways to write the same thing which is a blessing and a curse at the same time. What do you think? Which way do you prefer?

---

## PHP 8.0+: Constructor Property Promotion

Quick PHP tip about classes and constructors based on the code I've seen recently while reviewing one project. So, you don't need to do that anymore, assigning private properties in the constructor. For that, since PHP 8.0, we have a thing called constructor property promotion.

Here's the old way:

```php
class User
{
    private string $name;
    private string $email;
    private int $age;

    public function __construct(string $name, string $email, int $age)
    {
        $this->name = $name;
        $this->email = $email;
        $this->age = $age;
    }
}
```

And I will refactor that. This is a good candidate for using quick edit of Cursor or VS Code. It uses similar thing. So, quick edit and the prompt would be "change that to constructor property promotion". And it should do the inline edit in a few seconds by Sonnet in this case.

And look at the result. Instead of that private and this assignment, all we need to do is in constructor assign `private` or `public` if you wish, then type and then variable:

```php
class User
{
    public function __construct(
        private string $name,
        private string $email,
        private int $age,
    ) {
    }
}
```

And this would be the same behavior with shorter syntax.

For more PHP and Laravel tips, subscribe to my YouTube channel Laravel Daily.

---

## 4 NEW Features in Laravel VS Code Extension v1.7

Good news for Laravel developers who use VS Code. The official VS Code extension has just got an update with version 1.7. This is on the screen 1 week ago, and let me show you four features of that new version.

**First**, a new command called "Go to Route". You can type "Go to Route" and then choose from the list or just start typing and then you go immediately to the action of that route — to the controller, not to the route. Very convenient.

**Second thing**, VS Code will understand past syntax better. So for example, you can start typing `postJson` and it will automatically auto-complete a lot of things from past. So you can choose `postJson`, hit enter, and then start building the actual post request.

**Third thing**, you can launch `php artisan something` in command of VS Code. So for example, you can start typing `migrate`, choose migration, choose any keys you want, and selection, and then it will run `php artisan migrate` automatically in the terminal or whatever other Artisan command.

**Fourth**, better support for PHP attributes like Filament hidden, the new attributes of Laravel 13. So for example, you can start typing any new column of that database table. So for example, you start typing `created_at`. It doesn't fit on my YouTube short. So these are the automatic suggestions by VS Code. It's not AI, it's VS Code suggestions. And you can also just start with `#` and then start typing any PHP attribute. And for example, it will auto-complete `#[Authorize]` here.

So yeah, if you haven't yet, update the VS Code extension version and subscribe to my channel Laravel Daily to get more tips like this one.
