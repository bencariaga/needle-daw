<!-- markdownlint-disable MD036 MD040 MD024 -->

# Laravel Blogs

## Clean Code in Laravel: 6 Practical Tips with Examples

### What Does "Clean Code" REALLY Mean?

Clean code is something all devs aim for, right? But what does it ACTUALLY mean? In this tutorial, I will list 6 practical tips for Laravel to write clean code. The general goal here is to commit code that is easy for future developers (including ourselves) to understand and maintain. So, what are the main principles, applied to Laravel projects?

#### Tip 1. Naming Things: Meaning and Conventions

There's an old saying by Phil Karlton:

> "There are only two hard things in Computer Science: cache invalidation and naming things."

So yeah, often, we find it hard to understand someone's code because of poorly worded variables, functions, classes, and methods. It costs time and effort to understand what the code actually does.

Let's take a look at an example code:

```php
public function create() {
    $aid = request('aid', setting('default.account'));
    $std = request('std', Date::now()->firstOfMonth()->toDateString());
    $etd = request('etd', Date::now()->endOfMonth()->toDateString());
    $acc = Account::find($acc_id);
    $c = $acc->currency;
    $t1 = $this->getTransactions($acc, $std, $std);
    $b0 = $this->getOpeningBalance($acc, $std);
    return view('banking.reconciliations.create', compact('acc', 'c', 'ob', 't1'));
}
```

What do you think? Can you quickly understand what the variables are? Or think about the View file:

```blade
{{ $c->symbol }} {{ $b0 }}
```

What is `$c`? What is `$b0`? It's not clear, right?

And now, let's look at appropriately named variables:

```php
public function create() {
    $accountId = request('account_id', setting('default.account'));
    $startedAt = request('started_at', Date::now()->firstOfMonth()->toDateString());
    $endedAt = request('ended_at', Date::now()->endOfMonth()->toDateString());
    $account = Account::find($accountId);
    $currency = $account->currency;
    $transactions = $this->getTransactions($account, $startedAt, $endedAt);
    $openingBalance = $this->getOpeningBalance($account, $startedAt);
    return view('banking.reconciliations.create', compact('account', 'currency', 'openingBalance', 't1')
    );
}
```

And the View file:

```blade
{{ $currency->symbol }} {{ $openingBalance }}
```

Now, it's so much easier to understand what the code does and the purpose of each variable.

This also applies to functions and classes. Use meaningful names that describe what the function does or what the class is responsible for. Don't be afraid to use long names, as long as they are descriptive. It's better to have a long descriptive name than a short, cryptic one. Characters are free, but brain capacity is not. For example:

```php
public function getTransactionsForUserWithCurrency(Account $account, string $started_at, string $ended_at) {
    // code here
}
```

Rather than:

```php
public function transactions($a, $std, $std) {
    // code here
}
```

When named clearly, you/anyone can easily understand what the function does without looking at its implementation or documentation.

Of course, you should also follow conventions for naming. They help people understand your code faster and avoid confusion while working in a team. Some of the resources you can use:

- PHP conventions
- PSR standards (Laravel follows PSR-4, PSR-7, PSR-12)
- General conventions

There are many different styles per language/framework available for you to choose from. The most important thing is to be consistent with your naming conventions.

---

#### Tip 2. Single Responsibility Principle: Write Code that Does ONE Thing Only

If a class/method is responsible for many operations, future developers may get lost and find it hard to maintain or fix bugs. Let's take a look at an example:

```php
class UserController {
    public function store(Request $request) {
        $this->validate($request, [
            'name' => ['required'],
            'email' => ['required', 'email'],
            'password' => ['required'],
            'country' => ['required'],
            'city' => ['required'],
            'address' => ['required'],
        ]);

        $formName = explode(' ', $request->input('name'));
        $fullAddress = $request->input('address') . ' ' . $request->input('city');

        $user = User::create([
            'first_name' => $formName[0],
            'last_name' => $formName[1],
            'email' => $request->input('email'),
            'password' => $request->input('password'),
            'full_address' => $fullAddress,
            'address' => $request->input('address'),
            'country' => $request->input('country'),
            'city' => $request->input('city'),
        ]);

        $user->notify(new OnboardingEmail());
        $user->balanceAccount()->create(['balance' => 0]);

        return redirect()->route('home');
    }
}
```

This code does too many things at once:

- Validation
- Formatting the name
- Creating a user
- Sending an email
- Creating a balance account

Let's try to refactor it:

```php
class UserController {
    public function store(Request $request) {
        $this->validateRequest($request);
        $user = $this->createUser($request);
        $this->sendOnboardingEmail($user);
        $this->createBalanceAccount($user);
        return redirect()->route('home');
    }

    private function validateRequest(Request $request): void {
        $this->validate($request, [
            'name' => ['required'],
            'email' => ['required', 'email'],
            'password' => ['required'],
            'country' => ['required'],
            'city' => ['required'],
            'address' => ['required'],
        ]);
    }

    private function createUser(Request $request): User {
        $formatName = $this->formatName($request->input('name'));

        return User::create([
            'first_name' => $formatName[0],
            'last_name' => $formatName[1],
            'email' => $request->input('email'),
            'password' => bcrypt($request->input('password')),
            'full_address' => $this->createFullAddress($request),
            'address' => $request->input('address'),
            'country' => $request->input('country'),
            'city' => $request->input('city'),
        ]);
    }

    private function formatName(string $name): array {
        return explode(' ', $request->input('name'));
    }

    private function createFullAddress(Request $request): string {
        return $request->input('address') . ', ' . $request->input('city');
    }

    private function sendOnboardingEmail(User $user): void {
        $user->notify(new OnboardingEmail());
    }

    private function createBalanceAccount(User $user): void {
        $user->balanceAccount()->create(['balance' => 0]);
    }
}
```

Now, the code is split into smaller methods, each responsible for a single action. This way, it's easier to understand what each method does. It's also easier to test and debug functions separately.

Of course, this is a simple example, and creating private methods in Controllers is not that common. In real-world applications, you will have more complex actions and create separate Service/Action classes. Still, the principle is the same: split your code into smaller methods, each responsible for a single action.

---

#### Tip 3. DRY Principle: Refactor Repeating Code

The DRY (Don't Repeat Yourself) principle encourages developers to reduce repetition in code. If the same code is repeated twice, you will have two places to edit in case of future changes/fixes. There is a higher risk of forgetting to fix one of those places.

Here's an example in a Laravel application, showing a bad code snippet that violates the DRY principle and a good snippet that refactors the code to adhere to DRY.

##### Bad Code Snippet (Before DRY Refactoring)

Let's consider a scenario where you need to update a user's profile and an admin's profile in two different controllers, but the logic is almost identical.

**app/Http/Controllers/UserController.php**

```php
namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function updateUserProfile(Request $request, $id)
    {
        $user = User::find($id);
        $user->name = $request->input('name');
        $user->email = $request->input('email');
        $user->address = $request->input('address');
        $user->save();

        return redirect()->route('users.index')->with('success', 'Profile updated!');
    }
}
```

**app/Http/Controllers/AdminController.php**

```php
namespace App\Http\Controllers;

use App\Models\Admin;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function updateAdminProfile(Request $request, $id)
    {
        $admin = Admin::find($id);
        $admin->name = $request->input('name');
        $admin->email = $request->input('email');
        $admin->address = $request->input('address');
        $admin->save();

        return redirect()->route('admin.dashboard')->with('success', 'Admin profile updated!');
    }
}
```

Notice how the code is almost identical, but duplicated in two different Controllers. This violates the DRY principle.

##### Good Code Snippet (After DRY Refactoring)

Create a Trait to encapsulate the common logic:

**app/Traits/UpdatesProfiles.php**

```php
<?php

namespace App\Traits;

use Illuminate\Http\Request;
use Illuminate\Database\Eloquent\Model;

trait UpdatesProfiles
{
    public function updateProfile(Request $request, Model $model)
    {
        $model->name = $request->input('name');
        $model->email = $request->input('email');
        $model->address = $request->input('address');
        $model->save();

        return $model;
    }
}
```

**app/Http/Controllers/UserController.php**

```php
namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use App\Traits\UpdatesProfiles;

class UserController extends Controller
{
    use UpdatesProfiles;

    public function updateUserProfile(Request $request, $id)
    {
        $user = User::find($id);
        $this->updateProfile($request, $user);

        return redirect()->route('users.index')->with('success', 'Profile updated!');
    }
}
```

**app/Http/Controllers/AdminController.php**

```php
namespace App\Http\Controllers;

use App\Models\Admin;
use Illuminate\Http\Request;
use App\Traits\UpdatesProfiles;

class AdminController extends Controller
{
    use UpdatesProfiles;

    public function updateAdminProfile(Request $request, $id)
    {
        $admin = Admin::find($id);
        $this->updateProfile($request, $admin);

        return redirect()->route('admin.dashboard')->with('success', 'Admin profile updated!');
    }
}
```

Now, any change to the profile update logic needs to be done in one place. Also, the Controllers are cleaner and more focused on their specific responsibilities, delegating the common functionality to a Trait.

---

#### Tip 4. Code Styling: Formatting/Indentation

This tip comes in handy when you work in a team. How often have you dealt with code with inconsistent formatting and indentation? It's a nightmare! Not to mention that git diffs are full of unnecessary changes.

So, how can you avoid this? By following a consistent style guide, of course! Laravel has its own style guide, but you can also use other popular ones like PSR-2 and PSR-12 or even create your own.

But how do we enforce this? Well, that's the hard part... There's a human factor: first, everyone on the team has to agree to use it. These days, you can force the usage of Laravel Pint (it comes in Laravel by default now!) to automatically format your code. Here's how you can use it:

```bash
./vendor/bin/pint
```

Once that is done, all the files will have consistent styling. There will be no more arguing about positions, brackets, or spaces. Everyone will be happy!

Oh, and of course, no more git diffs with unnecessary changes!

---

#### Tip 5. Early Returns

A quick win for your code can be so-called early returns. Let's look at a code before refactoring:

```php
if ($this->panel) {
    if ($this->deployment) {
        $this->deployment->addNewMessage('Generation Processing...' . PHP_EOL);

        $this->panel->load(['cruds']);

        $service = new PanelService($this->panel);

        foreach ($this->panel->panelFiles()->where('path', 'like', '%database/migrations%')->get() as $file) {
            $service->deleteFile($file);
        }

        // ...
    } else {
        return;
    }
} else {
    return;
}
```

And now, compare it to the refactored code:

```php
if (! $this->panel || ! $this->deployment) {
    return;
}

$this->deployment->addNewMessage('Generation Processing...' . PHP_EOL);

$this->panel->load(['cruds']);

$service = new PanelService($this->panel);

foreach ($this->panel->panelFiles()->where('path', 'like', '%database/migrations%')->get() as $file) {
    $service->deleteFile($file);
}

// ...
```

The code does the same thing but with early returns. Avoiding the if-statement nesting makes the code cleaner and easier to read.

---

#### Tip 6. Avoid Magic Numbers/Strings

We often leave magic numbers or strings in our code, just like these:

```php
public function getTransactions() {
    return Transaction::where('account_id', 1)->get();
}

// or

public function getTransactions() {
    return Transaction::where('status', 'approved')->get();
}
```

And this is fine in the short term, but what if someone makes a typo? Or, if you need to change the value, you must search the whole codebase and replace it. So what can you do? You can use constants or Enums:

```php
class Transaction {
    const ACCOUNT_ID = 1;
    const STATUS_APPROVED = 'approved';

    public function getTransactions() {
        return Transaction::where('account_id', Transaction::ACCOUNT_ID)->get();
    }

    // or

    public function getTransactions() {
        return Transaction::where('status', Transaction::STATUS_APPROVED)->get();
    }
}
```

---

#### Final Tip: Use Laravel

This might sound weird in this article on this website, but you have to use Laravel. No, I mean it: ACTUALLY use Laravel, don't fight the Framework.

This was discussed in a video by Eric Barnes and Matt Stauffer. Eric asked Matt what the biggest mistake he sees Laravel developers make, and Matt's answer was:

> Thinking that you know better than the Framework.

And this is actually true. If you start fighting the Framework and reinventing the bicycle with custom code, you will lose many of its integrations and features. As a result, you may (later) have to write a lot of repeating code that can be done with a single line in Laravel.

So, our final tip is to learn more Laravel features and use them. Your code will be easier to maintain and upgrade over time.

---

## 17+ Laravel "Bad Practices" You Should Avoid

### What is Considered a "Bad Practice"?

This is kind of my personal interpretation, but I define bad practice as a code that can cause real negative impact in the future:

- Security issues
- Performance issues
- Increased bugs possibility

Some impact may be noticed only years later by new developers joining the team. But then, the price to fix those issues is often very high, usually about big refactorings.

First, I will list the really bad practices (in my opinion) that lead to severe impacts like performance or security issues. In the second section of the article, I will list "not so bad" practices, some of which are debatable, so be active in the comments.

Now, let's dive into the list!

---

#### Bad Practice 1. Not Preventing N+1 Query with Eager Loading

Let's start with the "elephant in the room". Whenever I hear a problem with Laravel performance, I first check how many SQL queries are executed under the hood of Eloquent sentences. Here is the classic example from the docs:

```php
use App\Models\Book;
$books = Book::all();
foreach ($books as $book) {
    echo $book->author->name;
}
```

That's right, for every book, it will run another SQL query to get its author. You can fight this problem of too many (N+1) SQL queries on THREE levels:

- FIND & fix them: with Laravel Debugbar
- AVOID them: learn to use Eager Loading
- PREVENT them: add `preventLazyLoading()`

---

#### Bad Practice 2. Loading Too Much Data from DB

This is somewhat related, also causing performance issues, but from another angle:

```php
$posts = Post::with('comments')->get();
foreach ($posts as $post) {
    echo $post->title . ':' . $post->comments()->count();
}
```

See what is wrong here? Yes, we're loading the full comments relationship with all the columns, although we need only the COUNT. Instead, it should be this:

```php
$posts = Post::withCount('comments')->get();
foreach ($posts as $post) {
    echo $post->title . ':' . $post->comments_count;
}
```

If you run too many SQL queries, they load your DB server and network which will probably just go slower and slower. But if you load too much data from Eloquent into PHP variables, it's stored in RAM. And if that reaches the memory limit, your server will just crash.

Also, in the same example above, we load all the data for the Post Model, although we need only the title. If posts contain long text content with 1000+ or more words, all those kilobytes will be downloaded into memory. Multiply that by amount of users viewing the page, and you may have a big problem. So, it should be:

```php
$posts = Post::select('title')
    ->withCount('comments')
    ->get();

foreach ($posts as $post) {
    echo $post->title . ':' . $post->comments_count;
}
```

You may not feel the impact on smaller tables, but it may be just a general good habit to adopt. So the general rule of thumb is "only load the data you actually need".

---

#### Bad Practice 3. Chain Eloquent without Checking

Have you ever seen this code in Blade?

```blade
{{ $project->user->name }}
```

So, the Project belongs to a User, and it seems legit. But guess what happens if the User model doesn't exist? For whatever reason: soft-deleted, typo in the name, etc. Then you will get this error:

**ErrorException**
`Attempt to read property "name" on null`

There are 4 ways to fix this relationship chain: here's a tutorial about it. My favorite is just using PHP null-safe operators:

```blade
{{ $project->user?->name }}
```

But of course, it depends on the situation. However, my point is that it's a generally bad practice to chain without checking intermediate objects. Here's another example:

```php
$adminEmail = User::where('is_admin', 1)->first()->email;
```

What if there's no record from `first()`? So, I see many developers trust/assume that the record will always exist because it exists for them at the moment. Not a future-proof code. So, always check if the expected record exists, and gracefully show errors if it doesn't.

---

#### Bad Practice 4. API Returning 2xx Code with Errors

Tired of talking about Eloquent? Let's switch to APIs. Have you seen something like this "horror" in Controller?

```php
public function store() {
    if ($someCondition) {
        return response()->json([
            'error' => true,
            'message' => 'Something happened'
        ], 200);
    }
    //...
}
```

There are actually many things that need to be corrected in this snippet, but I want to emphasize that 200 number. It's actually a default value, so this code would do the same:

```php
return response()->json([
    'error' => true,
    'message' => 'Something happened'
]);
```

My point is that if the API has some error, you need to return the error code to the API client. Imagine the face of a front-end or mobile developer who tries to call this API and gets no error code, but their app doesn't work. And they don't know why because API seems to return a good result!

In general, when creating APIs, communicate with all parties involved in consuming that API and agree on the standard requests/responses to avoid misunderstandings. Or, if you create a public API, please document all possible return results and their status codes.

There are also slight differences between returning, for example, 401 vs 403 code, and similar examples. But those are not crucial. The most important is the first number: success or not.

In general, there are dozens of HTTP status codes, but usually only about 10 of them are widely used.

---

#### Bad Practice 5. Blindly Trusting User Data Without Validation

The classic example is this code in Blade:

```blade
{!! $user->about_me !!}
```

So, you allow your users to fill in their "About me" with HTML inside, you show that in the browser, and may have this as a result. That happens if the user fills in something like `<script>alert(...)</script>` in the "About me" page.

So, the general rule of thumb is to use this unescaped `{!! !!}` syntax only on the data YOU control or properly validated. Or, of course, just use the `{{ ... }}` syntax to prevent such XSS attacks.

Another example of blindly trusting the data is using `$request->all()`. Look at this:

```php
public function store(StoreUserRequest $request) {
    User::create($request->all());
    return redirect()->route('dashboard');
}
```

Looks harmless, doesn't it? Especially if you have a proper StoreFormRequest class for the validation. But what if I told you there's a security issue here? The thing is that `$request->all()` contains literally ALL of the input data, including the data that wasn't validated.

So, for example, if someone passes the `is_admin=1` as a part of that request, and it's not validated in your StoreFormRequest class, it may be saved to the DB successfully without you even noticing. In other words, if your users guess your DB field name, they may register as an admin.

Instead, you should use `$request->validated()` after the FormRequest class or specify the exact fields individually. But the general "bad practice" message here is the same classics: Never trust user input. EVER.

---

#### Section 2: "Not So" Bad Practices

Ok, so we covered the top 5 "worst" practices, in my opinion, which may cause performance/security issues. In the second part of this article, I will list the less harmful practices, some of which are even debatable. So, in no particular order...

##### 6. Not Using Route Names

Don't do this:

```blade
<a href="/posts/{{ $post->id }}">{{ $post->title }}</a>
```

Do this instead:

```blade
<a href="{{ route('posts.show', $post) }}">{{ $post->title }}</a>
```

There are two reasons for this:

- If you ever need to change the URLs (which happens more often than you think), you would need to change them only in the Routes file, and not everywhere in the project
- Often route names follow the standard pattern of CRUD-like Resource Controllers, which makes it easier to read/understand by other future developers

##### 7. Using env() Outside Config Files

This code in Blade is considered a bad practice:

```blade
<title>{{ env('APP_NAME', 'My project') }}</title>
```

Instead, you should do this:

```blade
<title>{{ config('app.name') }}</title>
```

Then, define the config file value using the same `env()` and the "My project" fallback value on the config level.

**config/app.php**:

```php
return [
    'name' => env('APP_NAME', 'My project'),
];
```

##### 8. Filtering Data in Collections Instead of DB

Let's get back to the topic of Eloquent. Have you ever seen something like this?

```php
$activeUsers = User::all()->where('active', 1);
```

Of course, it looks bad: you download ALL the data from the server, even if it's millions of rows, and then filter what you need on the PHP level.

Instead, of course, you should filter on the DB level because that's what the DBs were built for:

```php
$activeUsers = User::where('active', 1)->get();
```

And this is an obvious example. But there are more real-life cases where developers try to use Collection methods like `filter()`, `map()`, and others instead of using conditions before calling the `->get()`.

##### 9. Confusing/Mixing Eloquent with Query Builder

Do you see a difference in results between these two sentences?

```php
// Eloquent Model:
$users = User::all();

// VS Query Builder:
$users = DB::table('users')->get();
```

They will likely return identical results, right? But. What if I told you that the Model uses Soft Deletes and Global Scopes? Now the results of those two queries may be different, right?

So, the typical mistake I've seen developers make is using Query Builder and forgetting about some Eloquent global settings. Another case is where people use only the Query Builder without even touching Eloquent. But then, in my opinion, it defeats the purpose of using Laravel as a framework in the first place.

Anyway, the actual "bad practice" is not understanding the differences between Model and Query Builder, leaving unexpected bugs in data filtering.

##### 10. Hard-Coded Paths/Values Instead of Helpers/Config

If you ever use the direct `/storage/app/...` path when saving files, it's a short-sighted code. What if your teammate wants to save it in a different location? What if future Laravel versions change that location? What if your staging/production server needs to use the Amazon S3 driver? etc.

So, two things here:

- Instead of hardcoded paths, Laravel has helpers like `storage_path()`, `app_path()`, etc.
- But generally, it should all be configurable in the `config/filesystems.php`, and you need to use only the driver which you use

And it's not only about file storage. You shouldn't use hard-coded values such as timezone. Instead, it should be taken from `config('app.timezone')`. Then the application will be much more flexible for use on other environments and by other developers.

##### 11. Not Adding DB Foreign Keys

In Migration, the relationship can be created as just a column without the foreign key:

```php
// No ->foreign():
$table->unsignedBigInteger('user_id');
```

And the Laravel code would still work. But then, if you try to delete a record, the database will not protect you from accidentally deleting a record that should NOT be deleted because of related records. That's what constraints are for, like RESTRICT/CASCADE on delete/update. So, a better way is this:

```php
$table->foreignId('user_id')->constrained();
```

Notice: this one is a bit debatable because some database engines work well without foreign keys and solve the same problem from a different angle.

##### 12. Editing Old Migration Files

If you want to make a "quick fix" in the database structure, like changing a column type or making a field nullable, please don't do it by making changes in the old migration files.

By "old", I mean - if the Migration has been executed at least once on your computer or another server, it's already processed. If you make a change in an already "processed" migration file, the next time you run `php artisan migrate`, Laravel will not "catch" that change because, well, it's already marked as processed in the migrations DB table.

So you're risking that when you push your changes to the repository, the DB migrations will not be executed correctly on the staging/live server or for other teammates on their servers.

So the correct way is to create a new migration file. Yup, even if you need to change something that was created recently, the safest way is a new migration. For example, if you created a `->string()` field and want to change that to `->text()`, create a new migration, assuming that the field already exists.

Another alternative, if the changes haven't been pushed to the repository or other servers/teammates, is to use `php artisan migrate:rollback`, then make the change in the migration file, and run `php artisan migrate` again. But for that to work, you must be sure that your `down()` method is accurate and that you haven't run those migrations elsewhere.

Oh, and by the way, should I even mention that you should never make DB changes manually via SQL client? Always use Laravel migrations for any DB structure changes. Otherwise, any manual changes will be lost on other servers.

##### 13. Misconfigured .env in Prod: Debug Mode or Global Settings

One of the most significant security risks for Laravel project is to leave this setting in `.env`:

```
APP_DEBUG=true
```

In production, this should always be set to `false`. Otherwise, you risk exposing sensitive information about your application, including database credentials, file paths, and more.

##### 14. Not Following Laravel Naming Conventions

In general, Laravel doesn't restrict you very much from naming variables/classes and other things. Still, the rule of thumb is this: the more you stick to general conventions, the more Laravel features will "just work" without additional configuration.

Examples of non-conventional names:

- Naming classes, DB tables, Models, or something else in non-English language
- Naming many-to-many pivot tables like "users_roles" instead of "role_user"
- Naming the primary key different than "id" without the need
- Naming Eloquent Models in Plural: "class Users" instead of "class User"

Yes, there are specific reasons for naming things your way, if you know what you're doing. And yes, you can specify what you named in various Laravel/Eloquent configurations and properties, but why not avoid the extra work?

##### 15. Not Preparing for Future Installations

The project may be joined by new developers who should be able to install it easily. Or, maybe you will buy a new computer and need to reinstall the project from GitHub? Also, the project will probably be installed on multiple servers and environments: local, staging, and production. That should also be smooth.

So, what project creators often forget is to "prepare the ground" for future installations, making it work only locally for themselves. That includes three things:

- Proper installation instructions that would actually work
- `.env.example` file that would include all the keys that should be needed for installation (without values, the values may be different for each server)
- Database seeders for the initial data needed to start using the application in testing/real mode

##### 16. Not Refactoring Repeatable Code, like Scopes

This one is not that much about Laravel. It's more like a common bad coding practice. If you use the same `->where()` condition in multiple Eloquent queries in at least a few places in the code, it's a candidate for refactoring into a specific function to avoid repeating yourselves. In Laravel, such repeating conditions in Eloquent are called Local Scopes.

```php
class User extends Model {
    public function scopeActive(Builder $query): void {
        $query->where('active', 1);
    }
    // ...

    // Then in Controller:
    $users = User::active()->get();
}
```

But the message here is not just about Scopes. It's about any repeating code that likely needs to be moved into one place.

##### 17. Breaking MVC and Putting Logic in Blade

This one has been a sacred rule for me personally for many years:

- Model is for Database
- Controller is for parsing route parameters, performing the action (with extra classes if needed - Services/Jobs/etc), and passing the results to the View
- Blade View is ONLY for showing the data, with minimal logic like `@if` or `@foreach`

And I've seen developers breaking these rules by putting `@php` inside Blade or doing calculations in the View layer. I was angry at them.

BUT... It became debatable when they released Livewire Volt. Officially supported by the Laravel team, having ALL the logic in the Blade file became a "normal" practice for convenience.

**Blade file**:

```blade
<?php

use function Livewire\Volt\state;

state(['count' => 0]);

$increment = fn () => $this->count++;
?>

<div>
    <h1>{{ $count }}</h1>
    <button wire:click="increment">+</button>
</div>
```

So, this "bad practice" became much more open for debates and personal preference. But, I still stand for my opinion that in most cases, Views should be only for the presentation layer, except maybe for small projects.

---

#### Quick Additions

In addition, I will quickly add two more kinda-obvious things without deeper comments:

- Not writing tests (do I really need to explain?)
- Not upgrading to new versions (no need to do it right away, but eventually it's recommended)

---

## How to Name Things in Laravel

### BookController or BooksController?

How should you name your Controllers: singular or plural? With other similar questions, naming things consistently is important for code readability, compliance with standards, and avoiding errors. In this tutorial, we will cover a dozen tips for naming different things in Laravel and PHP, including Models, Controllers, Blade files, Migrations, and more.

Keep in mind that most of those are not strict rules, you can name things however you want, as long as it works. However, the problems with non-standard naming can be these:

- You may need to write additional code to configure things to work properly
- New developers on your team may need more time to understand the code
- If things are named inconsistently, other developers need more brainpower/time to decide how to name things in their code
- In some cases, it may even lead to bugs

So, I do encourage you to keep your code as close as possible to the standard naming conventions. Here are the examples.

---

### How to Name Models in Laravel?

The rule of thumb in Laravel is to use a singular form for model names, like `Book` instead of `Books`. This is because when you generate a model using `php artisan make:model`, Laravel assumes that the corresponding database table will be plural.

Using English words for naming is also encouraged to make the code readable for others who don't speak your native language. Also, you may break the Laravel stuff. For example, in German, for model `Buch` Laravel would assume that the table should be `Buchs`, with 's' at the end. Because Laravel will try to make plural. But in German plural is `Bücher`. And imagine for a non-German speaker to read that class, it won't make sense what it does and what it is.

If you need to name a Model and a DB table with multiple words, use PascalCase (e.g. `BookReview`), and Laravel will assume the table name is in a plural form (e.g. `book_reviews`). However, if you want to customize the table name, you can do so in the protected `$table` property of the model.

---

### How to Name Controllers in Laravel

While the name of the controller can be singular or plural (e.g. `BookController` or `BooksController`), it is recommended to use the singular form. When you generate a model using `php artisan make:model Book -c`, Laravel automatically generates a singular form for the controller (e.g. `BookController`). There's no strict rule here, it's just what Laravel generates.

---

### How to Name Blade Files in Laravel

For Blade files, it's essential to keep files organized in subfolders based on the object (Model) they work with and their action (Controller method).

**Inconsistent**:

- `BookView.blade.php` for a show Controller method

**Consistent**:

- `books/index.blade.php`
- `books/show.blade.php`

This advice comes from the Laravel Resource Controller: the names of the methods there should be probably the names of Blade files. By following this convention, it's easier to find related files when needed, even in larger projects.

---

### How to Name Migrations in Laravel

Wait, migrations? I thought we shouldn't name the migration files manually, as it happens automatically? But it's important how exactly you name the parameter in the `make:migration` command.

When creating Migration it creates a file `xxxx_create_books_table.php`, and that is not a coincidence. When you want to create a new table, the syntax for the command for example should be `php artisan make:migration create_XXXXX_table`. This way, Laravel will help you generate a migration file, where the first line will tell schema to create table with the exact name you provided.

Example for `php artisan make:migration create_book_reviews_table`:

```php
return new class extends Migration {
    public function up() {
        Schema::create('book_reviews', function (Blueprint $table) {
            $table->id();
            $table->timestamps();
        });
    }
};
```

And if your Migration isn't about creating a new table, but about modifying existing ones, when calling the `make:migration` command instead of starting with `create` you can do for example `php artisan make:migration modify_whatever_to_book_reviews_table`. This will instead of `Schema::create()` make `Schema::table()` and will fill the table name automatically.

```php
return new class extends Migration {
    public function up() {
        Schema::table('book_reviews', function (Blueprint $table) {
            //
        });
    }
};
```

---

### How to Name Foreign Keys in Laravel

When creating migrations for foreign ID column, try to always use `model_id` name. For example, if post belongs to a user, column in Post table should be `user_id`, and not something like `posted_by_user`.

This way Laravel will automatically perform its magic when defining relation and will automatically add a constrain to users table ID column.

```php
return new class extends Migration {
    public function up() {
        Schema::table('posts', function (Blueprint $table) {
            $table->foreignId('user_id')->constrained();
        });
    }
};
```

---

### Suffixes or Endings for Class Names

Use class endings or suffixes to reflect the purpose of the class, such as `Controller`, `Seeder`, `Factory`, or `Model` (e.g. `BookController`, or `BookSeeder`). Follow this convention to make it immediately clear what each class does, for any developer in the future.

---

### PSR: Consistency Across Team Members

To ensure consistency across team members and make the code easy to read and maintain, use PSR-12 standards for PHP. Some examples of PSR-12 code standards include using spaces instead of tabs, naming conventions for classes, and using snake_case for function names.

Laravel follows the PSR-2 coding standard. If you want to use the same standards in your code, the easiest way would be to use Laravel official package Laravel Pint.

By adhering to these standards, it's easier to read and maintain code, especially in larger projects that may have multiple team members working on the same codebase. Additionally, tools like PHPStorm can help automatically reformat code to comply with these standards.

---

## Code Styling in Laravel: 11 Common Mistakes

### 1. Unused Imports

Unused imports are one of the most common code style issues in code. This can be caused by copying and pasting some code or simply by refactoring some classes. It usually looks like this:

```php
use App\Http\Controllers\Controller;
use App\Models\Project;
use App\Models\User;
use App\Models\Role;
use App\Services\ClientReportsService;
use Illuminate\Http\Request;
```

While my editor marked them as unused - that might not be the case for your editor. That's why Pint has a rule about it: <https://github.com/laravel/pint/blob/main/resources/presets/laravel.php>

```php
'no_unused_imports' => true,
```

And once you run `/vendor/bin/pint fix` it will remove all unused imports.

---

### 2. Function Visibility

Functions in PHP should have their visibility defined even if it's public by default. This is a good practice, and it's also a rule in Pint: <https://github.com/laravel/pint/blob/main/resources/presets/laravel.php>

```php
'visibility_required' => [
    'elements' => ['method', 'property'],
],
```

Let's take a look at an example:

```php
function getFullNameAttribute() {
    return $this->first_name . ' ' . $this->last_name;
}
```

Running `/vendor/bin/pint fix` will change it to:

```php
public function getFullNameAttribute() {
    return $this->first_name . ' ' . $this->last_name;
}
```

---

### 3. Useless Else Definition

If you have an if statement that returns something, you don't need to have an else statement. This is a good practice, and it's also possible to define this rule in Pint:

**pint.json**:

```json
{
    "rules": {
        "no_useless_else": true
    }
}
```

Let's take a look at an example:

```php
if (auth()->user()->is_manager) {
    return view('manager.home');
} else {
    return view('admin.home');
}
```

Running `/vendor/bin/pint fix` will change it to:

```php
if (auth()->user()->is_manager) {
    return view('manager.home');
}
return view('admin.home');
```

---

### 4. Function Declaration Spacing

Sometimes people tend to put a space between the function name and the opening parenthesis or parameters. This is not a good practice, and it's also a rule in Pint: <https://github.com/laravel/pint/blob/main/resources/presets/laravel.php>

```php
'function_declaration' => true,
```

Let's take a look at an example:

```php
public function getReportsByProject ( $project, $user ) {
    //...
}
```

Running `/vendor/bin/pint fix` will change it to:

```php
public function getReportsByProject($project, $user) {
    //...
}
```

In this example it might not be obvious but:

- Removed space before `(` so we have `getReportsByProject(`
- Removed space before `$project` so it's `($project)`
- Added space before `$user` so it's `($project, $user)`

---

### 5. Single Line After Imports

You might have noticed that sometimes in your code you have various empty lines after imports. This is not a good practice, and it's also a rule in Pint: <https://github.com/laravel/pint/blob/main/resources/presets/laravel.php>

```php
'single_line_after_imports' => true,
```

Let's take a look at an example:

```php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\MassDestroyProjectRequest;
use App\Http\Requests\StoreProjectRequest;
use App\Http\Requests\UpdateProjectRequest;
use App\Models\Client;
use App\Models\Project;
use App\Models\ProjectStatus;
use Gate;
use Symfony\Component\HttpFoundation\Response;


class ProjectController extends Controller {
    //...
}
```

As you can see there are 3 empty lines after the imports. Running `/vendor/bin/pint fix` will change it to:

```php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\MassDestroyProjectRequest;
use App\Http\Requests\StoreProjectRequest;
use App\Http\Requests\UpdateProjectRequest;
use App\Models\Client;
use App\Models\Project;
use App\Models\ProjectStatus;
use Gate;
use Symfony\Component\HttpFoundation\Response;

class ProjectController extends Controller {
    //...
}
```

---

### 6. Combining Isset Function

A great example of a less-known feature in your code - you can combine multiple `isset()` checks into one. And Pint can do that change for you if you ever forget it!

**pint.json**:

```json
{
    "rules": {
        "combine_consecutive_issets": true
    }
}
```

Let's look at the example:

```php
if(isset($projectID) && isset($clientID)){
    //...
}
```

While it works perfectly fine - running `/vendor/bin/pint fix` will change it to:

```php
if (isset($projectID, $clientID)) {
    //...
}
```

Looks much cleaner!

---

### 7. Array Syntax

Since PHP have an old definition of arrays by typing `array()` you might still encounter it in your code. That said - the standard right now is `[]`. That's where Pint helps to refactor this too: <https://github.com/laravel/pint/blob/main/resources/presets/laravel.php>

```php
'array_syntax' => ['syntax' => 'short'],
```

Let's look at the example:

```php
//...
$entries[$currency][$date] = array(
    'income' => 0,
    'expenses' => 0,
    'fees' => 0,
    'total' => 0,
);
//...
```

Running `/vendor/bin/pint fix` will change it to:

```php
$entries[$currency][$date] = [
    'income' => 0,
    'expenses' => 0,
    'fees' => 0,
    'total' => 0,
];
```

---

### 8. Spacing Around String Concatenation

When combining multiple variables or strings with variables we are using a `.` to do that. But there's a Pint rule that defines how many spaces we have to have: <https://github.com/laravel/pint/blob/main/resources/presets/laravel.php>

```php
'concat_space' => [
    'spacing' => 'none',
],
```

In the case of Laravel preset in Pint that's `none`. Here's what that looks like:

```php
echo 'First name: ' . $user->first_name . ' and Last name: ' . $user->last_name;
```

Running `/vendor/bin/pint fix` will change it to:

```php
echo 'First name: ' . $user->first_name . ' and Last name: ' . $user->last_name;
```

As you can see - there are no more spaces around the `.`.

---

### 9. Using Double Quotes

This is quite old issue where people tend to use `"` instead of `'`. Pint can take care of this and fix it: <https://github.com/laravel/pint/blob/main/resources/presets/laravel.php>

```php
'single_quote' => true,
```

Let's look at an example code:

```php
$array = [
    "project1" => [],
    "project2" => []
];
return $array["project1"];
```

Running `/vendor/bin/pint fix` will change it to:

```php
$array = [
    'project1' => [],
    'project2' => []
];
return $array['project1'];
```

---

### 10. Blank Lines After Namespace

When declaring a namespace at the top of the file - it's quite common to leave an empty line of space. Pint takes care of this and fixes it: <https://github.com/laravel/pint/blob/main/resources/presets/laravel.php>

```php
'blank_line_after_namespace' => true,
```

```php
<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\MassDestroyProjectRequest;
use App\Http\Requests\StoreProjectRequest;
use App\Http\Requests\UpdateProjectRequest;
use App\Models\Client;
use App\Models\Project;
use App\Models\ProjectStatus;
use Gate;
use Symfony\Component\HttpFoundation\Response;

class ProjectController extends Controller {
    //...
}
```

---

### 11. Class Definition Structure

A lot of people like to leave a bracket on the same line as the Class definition but Laravel coding style enforced by Pint recommends you move it to the next line: <https://github.com/laravel/pint/blob/main/resources/presets/laravel.php>

```php
'curly_braces_position' => [
    'classes_opening_brace' => 'next_line_unless_newline_at_signature_end',
]
```

Let's look at an example:

```php
class ProjectController extends Controller {
    //...
}
```

Running `/vendor/bin/pint fix` will change it to:

```php
class ProjectController extends Controller
{
    //...
}
```

---

## Eloquent Performance: 3 Most Common Mistakes

The performance of our applications is one of the top things we should care about. Inefficient Eloquent or DB queries are probably no.1 reason for bad performance. In this tutorial, I will show you the top 3 mistakes developers make when it comes to Eloquent performance, and how to fix them.

---

### Mistake 1: Too Many DB Queries

One of the biggest and most repeating mistakes is the N+1 query issue. This is generally caused by a lot of queries to the database and not using eager loading.

#### Example 1: Eager Load Relationship

One of the most common example looks like this:

**app/Http/Controllers/PostController.php**

```php
public function index() {
    $posts = Post::all();
    return view('posts.index', compact('posts'));
}
```

And imagine you're using the Spatie Media Library package to load media files. In the Blade file, you would use user and media relationships directly without preloading them:

**resources/views/posts/index.blade.php**

```blade
<ul>
    @foreach($posts as $post)
        <li>
            {{ $post->title }} / By {{ $post->user->name }}
            @foreach($post->getMedia() as $media)
                {{ $media->getUrl() }}
            @endforeach
        </li>
    @endforeach
</ul>
```

This produces a result similar to this, which contains a lot of database calls to get related users and media for a post.

To fix this, we can simply modify the controller to eager load the relationship like so:

- Change `all()` to `get()`
- Add the `with(['user', 'media'])` method to load the relationships

**app/Http/Controllers/PostController.php**

```php
public function index() {
    $posts = Post::with(['user', 'media'])->get();
    return view('posts.index', compact('posts'));
}
```

As a result, you will see only 3 queries being executed to load all the required data for the view.

---

#### Example 2: Counting Related Models

Another common mistake can be demonstrated by displaying how many posts each user has. See the example:

**app/Http/Controllers/UserController.php**

```php
public function index() {
    $users = User::with(['posts'])->get();
    return view('users.index', compact('users'));
}
```

And for the view, we can have one of the following:

**resources/views/users/index.blade.php**

```blade
@foreach($users as $user)
    <li>{{ $user->name }} / Posts {{ $user->posts()->count() }}</li>
@endforeach
```

or

```blade
@foreach($users as $user)
    <li>{{ $user->name }} / Posts {{ $user->posts->count() }}</li>
@endforeach
```

Which one is correct? `posts()->count()` or `posts->count()`?

There's a big difference between them. Let's take for example:

```blade
<li>{{ $user->name }} / Posts {{ $user->posts()->count() }}</li>
```

This will take the user and then attempt to load posts directly from the database due to us having `posts()` as it creates a new SQL query to get the count of posts for each user.

Instead, you should use `withCount()` to eager load the count in a single query:

**app/Http/Controllers/UserController.php**

```php
public function index() {
    $users = User::withCount(['posts'])->get();
    return view('users.index', compact('users'));
}
```

**resources/views/users/index.blade.php**

```blade
@foreach($users as $user)
    <li>{{ $user->name }} / Posts {{ $user->posts_count }}</li>
@endforeach
```

By using `withCount(['posts'])` we are telling Eloquent to count the posts directly within the database. This produces only 1 query that is much more efficient than the previous ones.

Keep in mind that this will only retrieve counted results and is meant to optimize the counting of them. You will not be able to access any post information this way.

---

#### Example 3: Loading Too Many Columns

Another example is loading only the required columns and not everything for a Model. This is great when you have big database tables, and you just need one or two columns. In this case, we want to display the title of the post and the user's name, so we filter that in the Controller:

**app/Http/Controllers/PostController.php**

```php
public function index() {
    $posts = Post::with([
        'user' => function ($query) {
            $query->select('id','name');
        },
        'media'
    ])->get(['author_id','title']);
    return view('posts.index', compact('posts'));
}
```

And with our view file looks like this:

**resources/views/posts/index.blade.php**

```blade
<ul>
    @foreach($posts as $post)
        <li>
            {{ $post->title }} / By {{ $post->user->name }}
            @foreach($post->getMedia() as $media)
                {{ $media->getUrl() }}
            @endforeach
        </li>
    @endforeach
</ul>
```

We can see that we are only taking specific columns with our SQL query. This way we are not loading any unnecessary data for posts and users.

---

### Mistake 2: Load Data First, Filter Later

This was noticed a lot in forums like Laracasts where people tend to first do the database operation (like `get()`) and then do the filtering on the collection. This is not the best way to do it as it will load all the data and then filter it out. To fix this, we can simply load the correct data from the database directly.

An example of a bad case. Focus on the `get()->where(...)` part, which first executes the database query and then applies filters:

**app/Http/Controllers/PostController.php**

```php
public function index() {
    $posts = Post::with(['user', 'media'])
        ->get()
        ->where('created_at', '>=', now()->subDays(7));
    return view('posts.index', compact('posts'));
}
```

This results in us getting all the data from the database and then filtering it with PHP which is slower. Imagine if we have 200,000 posts in our database! We don't need to load all posts even from 5 years ago, when all we need is 7 days of posts.

To get around this, we can change the order of the logic:

**app/Http/Controllers/PostsController.php**

```php
public function index() {
    $posts = Post::with(['user', 'media'])
        ->where('created_at', '>=', now()->subDays(7))
        ->get();
    return view('posts.index', compact('posts'));
}
```

And this will produce a correct database query to get only 7 days worth of posts.

---

### Mistake 3: Not Using `withCount()` for Counting

We already touched on this in Example 2, but it's worth emphasizing as a separate mistake. When you need to count related models, always use `withCount()` instead of loading the relationship and then counting it.

**Bad**:

```php
$users = User::with('posts')->get();
// Then in view: {{ $user->posts->count() }}
```

**Good**:

```php
$users = User::withCount('posts')->get();
// Then in view: {{ $user->posts_count }}
```

The difference is significant in terms of performance, especially when dealing with large datasets.

---

#### Final Thoughts

As these are the most common patterns I've seen in my career, I hope this will help you to improve your code and make it more efficient.

---

## Optimizing Laravel Eloquent and DB Speed: All You Need to Know

When it comes to the performance of the Laravel application, by far the no.1 problem I've seen is the database. DB Structure, Eloquent/SQL queries, and configuration - they all may cause many issues, so in this article, I've tried to compile "the ultimate guide" of what you need to know.

**What we will talk about:**

- Database Structure
- Indexing Columns
- Most Typical Eloquent Mistakes
- Eloquent vs Query Builder vs RAW Queries
- Caching
- MySQL Config
- Other DB Engines or NoSQL

So, prepare for a long read, with a lot of related links. Let's go!

---

### First Things First: Database Structure

Even before looking at Laravel, or even PHP code at all, we need to take a look at how our database is structured. Laravel is just a layer that would execute SQL queries on the structure that we had created and which would be hard to change.

So, when planning your database, you need to ensure that the structure itself is optimized. The problem is that there's no single way to build "the best" structure. Of course, it would be good to follow the DB normalization forms, but the real scenario depends on what operations you would have.

Here are just a few potential questions to consider:

- What tables/columns would be the most queried? (candidate for separating data into "main" and "secondary" tables)
- Will you filter by X column or just store data there? (candidate for JSON columns)
- How likely is it you would need to add X similar tables/columns in the future? (candidate for polymorphic relations)
- Will you have more insert or select operations? (candidate for NoSQL DB)

And you know what most developers don't do? They don't talk enough to the BUSINESS guys who are responsible for the business logic of the app. Project owners should predict what may happen in the future, and their words should lead the technical DB structure decisions. Not the other way around.

---

#### BelongsTo or BelongsToMany?

This is one of those "million-dollar" questions that is not asked often enough. You should ask the client/manager or whoever is responsible for the project business logic:

- Will the article have only one category or multiple categories?
- Are you sure?
- Really really sure?
- Cause if we need to add multiple categories later, it would cost $3,XXX to restructure

On the other hand, if there's a small probability of that, the questions may be:

- Will articles have multiple categories?
- Do you have an example of such a multi-category article now?
- If we build that functionality now, we will deliver the first version a bit later, is that ok?

Business guys love when you talk to them in terms of money: cost to deliver, extra hours billed, potential future investments, risk management - that's their bread and butter. And, as developers, we need to ask them the right questions in their language, then follow up with our own advice, and the result should be a combined team effort.

---

### Indexing Columns Wisely

The database structure is not only about columns and relations. As a separate question, we need to discuss indexing. On the surface, it's simple: if you put an index on some column, then searching by that column becomes faster.

I have run a very simple local experiment: 100,000 records in the users table. How fast would be an SQL query order by `last_name` with and without the index?

The users table migration, divided the name into `first_name` and `last_name`:

```php
public function up() {
    Schema::create('users', function (Blueprint $table) {
        $table->id();
        $table->string('first_name');
        $table->string('last_name');
        $table->string('email')->unique();
        $table->timestamp('email_verified_at')->nullable();
        $table->string('password');
        $table->rememberToken();
        $table->timestamps();
    });
}
```

Then, a Factory with Faker:

```php
class UserFactory extends Factory {
    public function definition() {
        return [
            'first_name' => fake()->firstName(),
            'last_name' => fake()->lastName(),
            'email' => fake()->unique()->safeEmail(),
            'email_verified_at' => now(),
            'password' => '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
            'remember_token' => Str::random(10),
        ];
    }
}
```

And then a Seeder for 100,000 users:

```php
class UserSeeder extends Seeder {
    public function run() {
        User::factory(100000)->create();
    }
}
```

The result: with index, the query took 1ms instead of 65ms without index.

That said, there's a cost to that. As the database engine needs more space to store the indexed data, the insert operation becomes slower: it needs to store the data, and then re-index the rows. That's why you shouldn't put the index on all possible table columns, only the ones that are actually used in ordering or filtering.

---

### Optimizing Eloquent Queries

Eloquent is a great ORM engine that comes with Laravel. While it's convenient to write its queries, you have to be careful with what SQL commands are actually being executed under the hood, and how much memory it consumes.

---

#### Eloquent Mistake 1. Too Many Queries: N+1

I know this is the elephant in the room, all the developers (hopefully) know about it: you have to use Eager Loading whenever possible. Example from the docs:

```php
// Wrong way:
$books = Book::all();
foreach ($books as $book) {
    echo $book->author->name;
}
```

In this case above, every `$book->author` will be queried from the database individually. So, the more books, the more DB queries. Instead, you should load all the authors upfront, to have only TWO queries: one for all the books, and one for all the authors:

```php
// Right way:
$books = Book::with('author')->get();
```

But you may also introduce the N+1 query problem unintentionally, by using an unoptimized external package, or a deeper structure like accessors/mutators. So, always monitor the number of queries.

For that, the most popular tool is the Laravel Debugbar package, which shows the queries (and a lot of other things) at the bottom of your website. If you work with API and non-visual projects, you may monitor the queries with Laravel Telescope. Also, since Laravel 8.43, you can prevent N+1 queries automatically, I encourage you to enable it locally on all your projects.

---

#### Eloquent Mistake 2. Too Much Data Downloaded

Whenever you perform an Eloquent query, it downloads some data from the database into a Laravel collection. But what if you actually need only a small amount of that data? It's a pretty typical mistake I've seen developers make. It causes the amount of used RAM to be higher than expected, which may cause your server just crashing with no memory left.

The worst part is that you wouldn't easily see the memory usage while debugging one specific query or even one page/request unless you look at the right side of the Laravel Debugbar. So be careful with what you're requesting from the database.

A typical example is using `with('some_relation')` instead of `withCount('some_relation')` when all you need is the number of records.

```php
// Wrong way:
$authors = Author::with('books')->get();
foreach ($authors as $author) {
    echo $author->name . '(' . $author->books()->count() . ' books)';
}
```

In the case above, all book data will be downloaded, although you want to show only how many books the author has released.

```php
// Right way:
$authors = Author::withCount('books')->get();
foreach ($authors as $author) {
    echo $author->name . '(' . $author->books_count . ' books)';
}
```

Another typical example is downloading all the columns with `Model::all()` or `Model::where('some_conditions')->get()` although you're using only a few columns.

```php
// Imagine this DB table has 20 columns:
$books = Book::all();

// But you're showing only a few:
foreach ($books as $book) {
    echo $book->title . '(' . $book->release_year . ')';
}

// Instead, select only what you need:
$books = Book::select('title', 'release_year')->get();
```

Finally, you shouldn't perform the filters in the Collections, make your database work instead. What do I mean by that?

```php
// This will download all the books and only then filter them
$books = Book::all()->where('release_year', now()->year);

// This will perform the filter on the DB level and download only what we need
$books = Book::where('release_year', now()->year)->get();
```

There are many more things you may do to optimize Eloquent queries, but what I would recommend first and foremost is testing your application locally with A LOT of data. Seriously, seed thousands/millions of fake records and see how the app performs. You may find a lot of unpleasant surprises.

---

### Eloquent vs Query Builder vs RAW Queries

Again, Eloquent is a great tool in terms of convenience for a developer, but often it performs not the most optimized queries under the hood. You may find a better performance if you build the queries yourself with another Laravel tool called Query Builder.

On the surface, it may look the same as Eloquent, but it is slightly different. With Eloquent, you will get the advantage of some automation, like accessors/mutators, casting, and other transformations. But if you just need the data, without any of that "magic", and you're fine with writing a bit more code, Query Builder may be a better way.

A typical scenario is using `whereHas()` in Eloquent. Did you know that it runs two queries instead of one? Well, to be precise, it's a sub-select but with a full table scan.

```php
$transactions = Transaction::whereHas('category', function($q) {
    $q->where('project_id', 1);
})->get();
```

The Eloquent statement above will produce this query:

```sql
select * from transactions
where exists (
    select * from categories
    where transactions.category_id = categories.id and project_id = 1
)
```

See that second `select *`? Do we really need to perform SELECT ALL from that related table? We should use JOIN from SQL instead, right? So yeah, `whereHas()` doesn't do that, unfortunately. Instead, you could use a Query Builder, like this:

```php
$transactions = Transaction::select('transactions.*')
    ->join('categories', 'transactions.category_id', '=', 'categories.id')
    ->where('categories.project_id', 1)
    ->get();
```

This is the SQL executed:

```sql
select transactions.* from transactions
join categories on transactions.category_id = categories.id
where categories.project_id = 1
```

So, just a plain SQL query, it's much more efficient.

And there are other cases, where Eloquent "auto-magic" features just take too much time and you should consider a Query Builder instead, with the syntax like `DB::table('table_name')->all_operations(...)`.

Speaking of plain SQL queries, no one actually forces you to use Eloquent or Query Builder as wrappers on top of the database. You can do something like this:

```php
$books = DB::select('select * from books join authors on books.author_id = authors.id');
```

In terms of performance, it will be the fastest, as it's literally executing the native DB code, without additional layers on top. But then, you're sacrificing the developer experience of writing less code, and features like Collections, Accessors, and other Laravel-related structures. So I would use raw queries as the last resort. Also, don't forget to protect from the SQL injection, then!

---

### Caching: Look Ma, No Queries

If you have optimized queries but you still feel there are too many of them running, and also you see there are repeating queries that often run on rarely-changed data, time to think about caching.

The logic is simple: when you run a DB query for the first time, put its result in the cache with some name assigned, and next time takes it from the cache instead of running another DB query. Until, of course, the data has changed, and then the cache should be cleared, with the updated data stored in the cache for the future.

A simple example of cached homepage data could be this:

```php
$books = cache()->remember('homepage-books', $secondsToCache, function() {
    return Book::where(...)->where(...)->get();
});
```

When later you want to remove the item from the cache, just run `Cache::forget('homepage-books')`.

There are many configuration options for the cache: engines like Memcached/Redis/DynamoDB, using Tags, and more, read about them in the official docs. Those features have nothing to do with Eloquent or even the Database engine at all, they can power any data you want to store in the cache with Laravel.

The downside or the risk of using the cache is that often developers forget to clear the cache, and load the data from the cache instead of refreshing it from the database. For example, don't forget to run `php artisan cache:clear` every time you deploy the new code to the server, because it's highly likely that something may have changed in the database.

---

### DB Engine Config

If we zoom out of just Laravel or PHP code, we are left with the plain DB structure and SQL queries. Those also can be optimized, on the database level.

There are quite a few settings you can tune in MySQL itself, to improve its performance. To be honest, I'm not an expert in this, so I will just give you a few links to the tutorials written by professionals:

- awesome-mysql-performance: A curated list of awesome links
- Optimizing my.cnf for MySQL performance
- MySQL Server Performance Tuning with Tips for Effective Optimization
- MySQL Performance Tuning and Optimization Tips
- SQL Indexing and Tuning e-Book

Also, there are tools like MySQLTuner: a script written in Perl that allows you to review a MySQL installation quickly and make adjustments to increase performance and stability.

---

### Other DB Engines or NoSQL?

Of course, there are other DB engines, besides the most popular MySQL. Out of the box, Laravel has drivers for these:

- MySQL
- MariaDB
- PostgreSQL
- SQLite
- SQL Server

So maybe you have more experience in PostgreSQL and may choose that DB engine with its performance optimizations. Personally, I haven't worked with PostgreSQL to let but heard good things about its performance.

Also, if you have a lot of data, maybe you can turn to NoSQL engines, like MongoDB? Again, I don't have a lot of practical experience, and Laravel doesn't support that by default, so you need to use external packages like the most popular `jenssegers/laravel-mongodb`.

Finally, a new growing tool I see mentioned a lot in 2022 is called SingleStore.

---

### Conclusion/Recap: "What to do" Checklist

So let's recap and simplify: what can you do if you see that your app performance is slow, and you think that database queries are the reason? Here's my to-do list for you:

1. Install Laravel Debugger / Telescope and browse around to check the number of queries on the pages/requests and RAM consumed.
2. Enable N+1 query restriction in AppServiceProvider.
3. Identify the slowest queries and optimize them.
4. Introduce caching where it makes sense.
5. Improve DB Structure if you see a problem there.
6. Configure/tune the DB engine
7. Potentially, change DB engine (but this should be the last resort cause it's a huge task)

I hope this article will give you some thoughts on how to optimize your Eloquent and DB performance. Wish you the best speed!

---

## Laravel Collections: 15 Open-Source Examples of "Chained" Methods

Collections in Laravel are "hidden gems": not everyone is using them. They are especially effective when performing MULTIPLE operations with data - so-called "chains". I've gathered 15 real-life examples from open-source Laravel projects. The goal is not only to show the Collection methods but also the practical scenarios of WHEN to use them.

This long tutorial is a text-version of my video course with the same examples.

So, let's dive into examples, one by one, with the links to the original sources.

---

### Example 1: map + implode

Let's start this tutorial about Laravel Collection Chains with a very simple example, with a chain of two methods. The goal here is to show permissions divided by a new HTML tag.

**Code**:

```php
$role = Role::with('permissions')->first();
$permissionslistToShow = $role->permissions
    ->map(fn($permission) => $permission->name)
    ->implode("<br>");
```

The initial value of `$role->permissions` is permission objects, and we are interested only in the `name` field. Then we do `map` through those permissions, where we get a new collection containing only the names. And finally after `implode()` we get:

```
"manage users<br>manage posts<br>manage comments"
```

The GitHub repository with code can be found here. Inspiration source: Bottelet/DaybydayCRM.

---

### Example 2: map + max

You have an array of some kinds of scores, and then you have the collection of the scores from the database or from elsewhere.

**Code**:

```php
$hazards = [
    'BM-1' => 8,
    'LT-1' => 7,
    'LT-P1' => 6,
    'LT-UNK' => 5,
    'BM-2' => 4,
    'BM-3' => 3,
    'BM-4' => 2,
    'BM-U' => 1,
    'NoGS' => 0,
    'Not Screened' => 0,
];

$score = Score::all()
    ->map(function($item) use ($hazards) {
        return $hazards[$item->field];
    })
    ->max();
```

The initial value could be this:

```php
0 => App\Models\Score {#1384
    +"id": 1
    +"field": "NoGS"
    +"created_at": "2023-01-05 08:19:31"
    +"updated_at": "2023-01-05 08:19:31"
    // ...
}
1 => App\Models\Score {#1385
    +"id": 2
    +"field": "BM-2"
    // ...
}
2 => App\Models\Score {#1386
    // ...
}
```

And your goal is to find the highest value from that array, from those values of the scores. After `map()`, we return only the number from an array by score field. And the last `max()` only runs through all values and returns the maximum.

The GitHub repository with code can be found here. Inspiration source: Laracasts.

---

### Example 3: pluck + flatten

Initial data comes from config which has a multi-dimensional array of settings. And our goal is to get the array of elements.

**Code**:

```php
// config/setting_fields.php
return [
    'app' => [
        'title' => 'General',
        'desc' => 'All the general settings for application.',
        'icon' => 'fas fa-cube',
        'elements' => [
            [
                'type' => 'text',
                'data' => 'string',
                'name' => 'app_name',
                'label' => 'App Name',
                'rules' => 'required|min:2|max:50',
                'class' => '',
                'value' => 'Laravel Starter',
            ],
            //...
        ]
    ],
    'email' => [
        'title' => 'Email',
        'desc' => 'Email settings for app',
        'icon' => 'fas fa-envelope',
        'elements' => [
            //...
        ],
    ],
    'social' => [
        'title' => 'Social Profiles',
        'desc' => 'Link of all the social profiles.',
        'icon' => 'fas fa-users',
        'elements' => [
            //...
        ],
    ],
];

$elements = collect(config('setting_fields'))
    ->pluck('elements')
    ->flatten(1);
```

First, we make a collection for the array by doing `collect(config('setting_fields'))`. After the `pluck()` returns elements, those arrays form another collection element. And then if we need to get rid of those indexes we can use `flatten()`.

The GitHub repository with code can be found here. Inspiration source: nasirkhan/laravel-starter.

---

### Example 4: filter + first & map + implode

Another example of two-method collection chains or in this case it's two chains by two methods. In the scenario, we have a few namespaces, where you can load Livewire components. And the goal is to have a class found in which namespace that is and then return the class name transformed into kebab case.

**Code**:

```php
$class = 'App\\Base\\Http\\Livewire\\SomeClass';
$classNamespaces = [
    'App\\Base\\Http\\Livewire',
    'App\\Project\\Livewire'
];

$classNamespace = collect($classNamespaces)
    ->filter(fn ($x) => strpos($class, $x) !== false)
    ->first();

$namespace = collect(explode('.', str_replace(['/', '\\'], '.', $classNamespace)))
    ->map([Str::class, 'kebab'])
    ->implode('.');
```

First, we need to find which namespace corresponds to that class. We collect all namespaces and then filter by whether it contains that class or not. And then we get the first of the match.

Then, we get that namespace, replace the slashes with the dot and explode that into an array and turn it into a new collection, and then map through that collection with a method. This is another way how you can use `map()`. Not only by providing a callback function, but providing a method from a class.

If any of those folder names are not corresponding to the kebab case they will be turned into a kebab case. In this case, it just goes into lowercase without any more transformations. And then we implode it back into one string:

```
"app.base.http.livewire"
```

The GitHub repository with code can be found here. Inspiration source: iluminar/goodwork.

---

### Example 5: push + map + implode

Now let's go one step higher and let's look at three methods of collection chains. A real-life example is the Twitter artisan giveaway command with the option to exclude some users.

**Code**:

```php
$excluded = collect($this->option('exclude'))
    ->push('povilaskorop','@dailylaravel')
    ->map(fn (string $name): string => str_replace('@','', $name))
    ->implode(', ');
```

**Call with parameters**:

```bash
php artisan twitter.giveaway --exclude=someuser --exclude=@otheruser
```

This `$this->option('exclude')` is an array, and the initial value after making it into collection looks like this. When we do `push()` we add items to that collection. And then finally we do `map()` which is going through those items and replacing `@` symbol with nothing.

Result:

```
"someuser, otheruser, povilaskorop, dailylaravel"
```

The GitHub repository with code can be found here. Inspiration source: Gummibeer/gummibeer.de.

---

### Example 6: filter + map + implode

The next example is very similar but with a filter first and the example is different. So for example you have a User model with a lot of links to different social media profiles and you want to show those links as actual links separated by some parameter and also remove the empty ones.

**Code**:

```php
$sociallinks = collect([
    'Twitter' => $user->link_twitter,
    'Facebook' => $user->link_facebook,
    'Instagram' => $user->link_instagram,
])
->filter()
->map(fn ($link, $network) => '<a href="'. $link . '">' . $network . '</a>')
->implode('|');
```

Initial value of `collect()` shows one value, in this case, Facebook is empty, that's why we need `filter()`. And `filter()` may have a parameter of callback function of what to filter by, or just `filter()` filters empty values.

Then we map through those values and put them as links. And then we do a familiar `implode` with a vertical bar symbol as a separator.

The GitHub repository with code can be found here. Inspiration source: spatie/freek.dev.

---

### Example 7: reject + reject + each

The next example is repeating the same method twice. The task is you have a list of Models and you need to filter some objects out by some relationship condition, and then perform some job on each of them.

**Code**:

```php
$repositories->reject(function (Repository $repository): bool {
    return $repository->owner instanceof User
        && $repository->owner->github_access_token === null;
})
->reject(function (Repository $repository): bool {
    return $repository->owner instanceof Organization
        && $repository->owner->members()->whereIsRegistered()->doesntExist();
})
->each(static function (Repository $repository): void {
    UpdateRepositoryDetails::dispatch($repository);
});
```

Why use reject twice? Of course, we could use one `reject()` and then return condition and condition. But that would be more complicated to read. In this case, it's easier to read, reject the repository if the owner is User and User doesn't have a GitHub access token, or reject if the repository owner is Organization and members where is registered don't exist. It reads in plain English language.

The GitHub repository with code can be found here. Inspiration source: Astrotomic/opendor.me.

---

### Example 8: mapWithKeys + forget + filter

A few new methods in this example. The task here is that you have log files and then you need to identify older ones than X days.

**Code**:

```php
$files = Storage::disk("logs")->allFiles();

$logFiles = collect($files)
    ->mapWithKeys(function ($file) {
        $matches = [];
        $isMatch = preg_match("/laravel- (.*)\.log/i", $file, $matches);
        if (count($matches) > 1) {
            $date = $matches[1];
        }
        $key = $isMatch ? $date : "";
        return [$key => $file];
    })
    ->forget("")
    ->filter(function ($value, $key) use ($thresholdDate) {
        try {
            $date = Carbon::parse($key);
        } catch (Exception $e) {
            return true;
        }
        // ... more filtering logic
    });
```

We get all the log files and put them into the collection. Then we do a map but with keys. The goal is to return an array of `[ $date => $filename]`. As you see there is one file without a date which we don't need to delete. For that, we use the `forget()` method. And finally, we do a filter of actually older files by key.

The GitHub repository with code can be found here. Inspiration source: opendialogai/opendialog.

---

### Example 9: map + filter + each

The next example is a typical kind of form for example or social network. You have a comment and some users mentioned the `@username` syntax. And from this string, you need to define those users and send a notification to them.

**Code**:

```php
$comment = Comment::first();
collect($comment->mentionedUsers())
    ->map(function ($name) {
        return User::where('name', $name)->first();
    })
    ->filter()
    ->each(function ($user) use ($comment) {
        $user->notify(new YouWereMentionedNotification($comment));
    });
```

Initial value of `$comment->description`:

```
"I mention the @First user and the @Second user and @Third non-existing one."
```

First, we get mentioned users into a collection. The `mentionedUsers()` method looks like this:

```php
public function mentionedUsers() {
    preg_match_all('/@([\w\-]+)/', $this->description, $matches);
    return $matches[1];
}
```

Then we map through that collection and try to find a User with that name. And then we filter null results. And then we can send to every User notification using the `each()` method.

The GitHub repository with code can be found here. Inspiration source: Bottelet/DaybydayCRM.

---

### Example 10: map + filter + implode

We have a lot of categories and we need to get the slugs of those categories with active language, but the categories may have ancestors. It's a tree of categories.

**Code**:

```php
$locale = 'en';
Category::all()
    ->map(function ($i) use ($locale) {
        return $i->getSlug($locale);
    })
    ->filter()
    ->implode(' / ');
```

The `getSlug()` method looks like this:

```php
public function getSlug($locale = null) {
    if (($slug = $this->getActiveSlug($locale)) != null) {
        return $slug->slug;
    }
    if (config('translatable.use_property_fallback', false)
        && (($slug = $this->getFallbackActiveSlug()) != null)) {
        return $slug->slug;
    }
    return "";
}
```

Then we map through categories to get slug. Then we filter empty values. And then we implode with a slash to create a URL.

The GitHub repository with code can be found here. Inspiration source: area17/twill.

---

### Example 11: filter + filter + each

This example is pretty similar to earlier seen `reject + reject`. Here we have Post and we need to filter if Post is a Tweet. Then we need to filter that the external URL is empty. And then we fill external URL if we find twitter.com inside.

**Code**:

```php
Post::all()
    ->filter->isTweet()
    ->filter(function (Post $post) {
        return empty($post->external_url);
    })
    ->each(function (Post $post) {
        preg_match('/(?=https:\/\/twitter.com\/).+(?=")/', $post->text, $matches);
        if (count($matches) > 0) {
            $post->external_url = $matches[0];
            $post->save();
        }
    });
```

Here what is interesting is you can use filter like so `filter->isTweet()`. And that `isTweet()` method looks like this:

```php
public function isTweet(): bool {
    return $this->getType() == 'tweet';
}

public function getType(): string {
    if ($this->hasTag('tweet')) {
        return 'tweet';
    }
    if ($this->original_content) {
        return 'original';
    }
    return 'link';
}
```

The GitHub repository with code can be found here. Inspiration source: spatie/freek.dev.

---

### Example 12: unique + filter + map + values

Here we have some events. Every event has a message, status, and subject. Then we need to get the unique messages, filter the ones that don't have a subject and extract the data into another structure.

**Code**:

```php
$events = Event::all()
    ->unique('message')
    ->filter(function ($event) {
        return !is_null($event->subject);
    })
    ->map(function ($event) {
        return [
            'label' => $event->subject,
            'message' => [
                'success' => $event->status === 'success',
                'message' => $event->message
            ]
        ];
    })
    ->values();
```

Events with ID 1 and 2 are the same, so using `unique()` we remove duplicates from the collection. The next one is `filter()` which filters out the ones without the subject. The next one is `map()` which gives a different structure of data here. And the last one is to get the values and change the values of the array keys.

The GitHub repository with code can be found here. Inspiration source: opendialogai/opendialog.

---

### Example 13: map + mapToGroups + map + each

This example's goal is to log the last versions of Laravel and tell the users when was the last version when it is upgraded and stuff like that.

**Code**:

```php
$versionsFromGithub = collect([
    ['name' => 'v9.19.0'],
    ['name' => 'v8.83.18'],
    ['name' => 'v9.18.0'],
    ['name' => 'v8.83.17'],
    ['name' => 'v9.17.0'],
    ['name' => 'v8.83.16'],
    //...
]);

$versionsFromGithub
    // Map into arrays containing major, minor, and patch numbers
    ->map(function ($item) {
        $pieces = explode('.', ltrim($item['name'], 'v'));
        return [
            'major' => $pieces[0],
            'minor' => $pieces[1],
            'patch' => $pieces[2] ?? null,
        ];
    })
    // Map into groups by release; pre-6, major/minor pair; post-6, major
    ->mapToGroups(function ($item) {
        if ($item['major'] < 6) {
            return [$item['major'].'.'.$item['minor'] => $item];
        }
        return [$item['major'] => $item];
    })
    // Take the highest patch or minor/patch number from each release
    ->map(function ($item) {
        if ($item->first()['major'] < 6) {
            // Take the highest patch
            return $item->sortByDesc('patch')->first();
        }
        // Take the highest minor, then its highest patch
        return $item->sortBy([['minor','desc'],['patch','desc']])->first();
    })
    ->each(function ($item) {
        // ... update database logic
    });
```

Then we map into groups, where the group is the major version number. And then we use `map()` to return sorted results by minor and then by patch versions. And return only the first result which is the latest version. And then with each version, there's a huge operation that doesn't change the collection itself, but it checks if that version is in our database with the major and minor versions. If it is, we update only the latest patch version. Otherwise, we create that Laravel version.

The GitHub repository with code can be found here. Inspiration source: tighten/laravelversions.

---

### Example 14: map + flatten + map + filter

For example, we have two folders where the developer can put Livewire components. And we map through those folders to get the files. And the final result of that is the list of its items with a path name.

**Code**:

```php
$folders = collect([
    app_path('Base/Http/Livewire'),
    app_path('Project/Livewire'),
]);

$classNames = $folders
    ->map(function ($item) {
        return (new Filesystem())->allFiles($item);
    })
    ->flatten()
    ->map(function (SplFileInfo $file) {
        return app()->getNamespace()
            . str_replace(
                ['/', '.php'],
                ['\\', ''],
                Str::after($file->getPathname(), app_path().'/')
            );
    })
    ->filter(function (string $class) {
        return is_subclass_of($class, Component::class)
            && ! (new ReflectionClass($class))->isAbstract();
    });
```

Then we do `flatten()` without any parameters. We flatten all the files into one level. And then we map to get the data we want. And the last filter if the class is a Livewire Component and not an abstract component.

The GitHub repository with code can be found here. Inspiration source: iluminar/goodwork.

---

### Example 15: mapWithKeys + each + reject + filter + all

This example gets all packages from the composer and filters them out in various ways. Here the goal is only to have Laravel packages. It is saved in `$package['extra']['laravel']`.

**Code**:

```php
if ($filesystem->exists($path = base_path() . '/vendor/composer/installed.json')) {
    $plugins = json_decode($filesystem->get($path), true);
}

$packages = collect($plugins['packages'])
    ->mapWithKeys(function ($package) {
        return [$this->format($package['name']) => $package['extra']['laravel'] ?? []];
    })
    ->each(function ($configuration) use (&$ignore) {
        $ignore = array_merge($ignore, $configuration['dont-discover'] ?? []);
    })
    ->reject(function ($configuration, $package) use ($ignore) {
        return in_array($package, $ignore);
    })
    ->filter()
    ->all();
```

First, we simplify the array with `mapWithKeys()`. We only need the package name and `['extra']['laravel']` values. The next move is to remove packages with dont-discover, and then `reject()` all those packages from the list. Now we have fewer packages. But we have a lot of packages with empty parameters and the `filter()` method without any parameters removes empty ones from the collection. And finally, we are doing `all()` which transforms the collection into an array.

The GitHub repository with code can be found here. Inspiration source: iluminar/goodwork.

---

### That's it

I hope these examples will give you the ideas how you can use Collections in your applications, especially in the chained way.

---

## CRUDdy By Design by Adam Wathan: Summary, Examples, Opinions

Back in 2017, Adam Wathan made a great talk at Laracon called CRUDdy By Design, which has been recommended and reshared online for years. I decided to summarize it in text form, so instead of watching all 40 minutes, you could read this quicker, also with more examples and my own opinion. First, I do recommend watching the full video anyway, embedded below.

Let's consider this article just a "compact summary", but if you want the full version with details, those 40 minutes are still worth it. And before you ask: yes, that video is from 2017. And yes, it's still hugely relevant, despite some small syntax changes.

---

### The Main Point: Everything is CRUD

Let's get straight to the primary point of Adam's talk.

Instead of creating custom non-resourceful methods in Controllers, you should create separate new Controllers with resourceful methods.

A typical example would be a `PodcastController` which has typical methods like `index()`, `store()`, and others, and you want to add a new method `subscribe()`. The problem with the `subscribe()` method is that it is a custom action: with adding those, such Controllers may soon grow too big and get hard to read/maintain.

Instead, according to Adam, you should create a `SubscriptionController` or `PodcastSubscriptionController` with the method `store()`.

If we limit each Controller to only CRUDdy methods, it's easier to maintain.

CRUDdy methods are the same ones from `Route::resource()` in Resource Controllers:

- `index()`
- `create()`
- `store()`
- `show()`
- `edit()`
- `update()`
- `destroy()`

In other words, if you want to create a method that is not in the list above, there's a chance of better creating a new separate Controller with one of those methods above, thinking about which of those 7 methods fits best.

Or, even shorter, every Controller should be a Resource Controller.

Repeating the same thing in Adam's words: Never Write Custom Actions.

---

### Three Examples From Adam's Talk

Notice: I will be rephrasing/summarizing examples a bit, and will not go 100% with the video.

#### Example 1. Nested Resource Controllers

Let's take a look at this example:

```php
class PodcastController extends Controller {
    public function index() { /* ... */ }
    public function create() { /* ... */ }
    // ...
    public function listEpisodes($id) {
        // list episodes of a specific podcast
    }
}
```

Then, in the Routes:

```php
Route::get('podcasts/{id}/episodes', [PodcastController::class, 'listEpisodes']);
Route::resource('podcasts', PodcastController::class);
```

According to Adam, listing the children records should have its own method in its own Controller, specifically for episodes. And not even that, to manage the CRUD of episodes by a particular podcast, we should have a `PodcastEpisodeController`:

```php
class PodcastEpisodeController extends Controller {
    public function index(Podcast $podcast) { /* ... */ }
    public function create(Podcast $podcast) { /* ... */ }
    public function store(Podcast $podcast, Request $request) { /* ... */ }
    public function show(Podcast $podcast, Episode $episode) { /* ... */ }
    public function edit(Podcast $podcast, Episode $episode) { /* ... */ }
    public function update(Podcast $podcast, Episode $episode) { /* ... */ }
    public function destroy(Podcast $podcast, Episode $episode) { /* ... */ }
}
```

As you can see, `Podcast $podcast` is a parameter in all the methods, and it will be automatically resolved if you use this function in Routes:

```php
Route::resource('podcasts', PodcastController::class);
Route::resource('podcasts.episodes', PodcastEpisodeController::class);
```

You can read more about so-called Nested Resource Controllers in the official Laravel docs.

---

#### Example 2. Resource Controller for Pivot Table

Next, Adam is discussing a case of subscribing to the podcast. If we follow a non-CRUDdy way, it would look like this:

```php
class PodcastController extends Controller {
    // ... other methods

    public function subscribe($podcastId) {
        // Pivot table "podcast_user" operation
        auth()->user()->podcasts()->attach($podcastId);
        return redirect()->route('podcasts.index');
    }
}

// Routes file
Route::post('podcasts/{podcastId}/subscribe', [
    PodcastController::class, 'subscribe'
]);
```

Looks good, right? But again, to avoid too many custom action methods in the Controller, let's think about how we can make it into a CRUDdy method.

We're actually creating a new record in the "podcast_user" table. So, it should be a `store()` method instead. But store of what? `PodcastUserController`?

Not necessarily. What if we stick to the same names as things are called on the page, and call it a Subscription, instead of a pivot table "podcast_user"? It's actually a set of changes:

- We rename the pivot table from "podcast_user" to "subscriptions"
- We create a separate Eloquent Model for it called `Subscription`
- And then, we create a `SubscriptionController` to store this data

```php
class SubscriptionController extends Controller {
    public function store(Request $request) {
        Subscription::create([
            'user_id' => auth()->id(),
            'podcast_id' => $request->podcast_id,
            // ... maybe more fields potentially
        ]);
        return redirect()->route('podcasts.index');
    }
}

// Routes file
Route::post('subscriptions', [
    SubscriptionController::class, 'store'
]);
```

This is quite a fundamental change, as Adam points out. In this case, we actually discovered a new entity in our project. We rephrased it from being just an intermediate not-so-important table to a proper Model which we can work with in the future, with more functionality.

And again, we transformed the code to being CRUDdy.

---

#### Example 3. Publish, Update, or New Controller?

Let's imagine you have an endpoint to publish the podcast. The straightforward way would be this:

```php
class PodcastController extends Controller {
    // ... other methods

    public function publishPodcast($podcast) {
        $podcast->update(['published_at' => now()]);
        return redirect()->route('podcasts.index');
    }
}

// Route file:
Route::put('podcasts/{podcast}/publish', [PodcastController::class, 'publish']);
```

But this is where we introduce the custom action and violate the CRUDy principle. Let's think about what CRUDy method would be the best fit for this action. Inside our function, we're updating the record, right? So why don't we do this? Then, we also can use the `update()` method for UNpublishing the podcast.

```php
class PodcastController extends Controller {
    // ... other methods

    public function update($podcast, UpdatePodcastRequest $request) {
        if ($request->published_at) {
            $podcast->update(['published_at' => $request->published_at]);
        } else if ($request->unpublish) {
            $podcast->update(['published_at' => NULL]);
        } else {
            $podcast->update($request->validated());
        }
        return redirect()->route('podcasts.index');
    }
}

// Route file:
Route::resource('podcasts', PodcastController::class);
```

This way, we don't even need a separate method of `publish()`, and also we can pass `published_at` as a PUT parameter, to possibly publish the podcast in the future/past. Looks cool, right? But this is where Adam suggests we make a step further.

Notice: Personally, I disagree with the following approach below, but will still explain it.

The problem with this is that we violate a single responsibility principle - we have one `update()` method for a totally different purpose: visually on the page, Publish will be just one button, and Update may be a huge form with 10+ fields.

So what Adam is suggesting is to treat the published podcast as a separate resource, with its own resource controller like `PublishedPodcastController`. If we transform it into the CRUDy logic, we're storing the fact that the podcast is published, or destroying that fact:

```php
class PublishedPodcastController extends Controller {
    public function store($podcast, Request $request) {
        $podcast->update(['published_at' => $request->published_at]);
        return redirect()->route('podcasts.index');
    }

    public function destroy($podcast) {
        $podcast->update(['published_at' => NULL]);
        return redirect()->route('podcasts.index');
    }
}

// Route file:
Route::post('podcasts/{podcast}/publish', [PublishedPodcastController::class, 'store']);
Route::delete('podcasts/{podcast}/unpublish', [PublishedPodcastController::class, 'destroy']);
```

This way, we have separated the CRUD of Podcast and its own CRUD of Published Podcast. So we have a "virtual resource" of Published Podcast, although we don't store it like this directly in the database or Eloquent model.

**And this is where personally I disagree with this approach of Adam.**

What if we need more similar updates? Not only Publish, but also Activate/Deactivate, Make Premium/Free, or something else. Will we create controllers like `ActivatedPodcastController`, `PremiumPodcastController`, and others? It just doesn't feel right to me.

Also, although we have fewer methods in each Controller, which is a noble goal, it doesn't feel natural to read. A new developer, while looking at `PublishedPodcastController`, may assume that there should be a DB table `published_podcasts` or Eloquent model `PublishedPodcast`, which is wrong.

So, in my personal opinion, separating state-based updates as separate Controllers introduces more confusion than adds benefits.

What I would do? Probably would stick to the `update()` method, just separated the Controller logic to some Service method which would take care of different updates, depending on the request. Something like this:

```php
class PodcastController extends Controller {
    // ... other methods

    public function update(Podcast $podcast, UpdatePodcastRequest $request, PodcastService $podcastService) {
        // All the logic of publish/update/etc should be inside the Service
        $podcastService->update($podcast, $request);
        return redirect()->route('podcasts.index');
    }
}
```

This way, we still stay CRUDdy, and Controllers are pretty manageable.

Another similar example Adam provided is updating a cover image for the podcast. In the same fashion, it becomes a separate Controller - `PodcastCoverImageController` with the method `update()`. Not sure how I feel about this, I would probably leave it in the same `update()` for the `PodcastController` - again, this is just my personal opinion.

---

### A Step Further: Invokable Controllers

Adam's idea, which actually originated from Basecamp source code analysis, was to have the lowest amount of methods per Controller, increasing the number of Controllers themselves. So, shorter Controllers were the goal, right? Then, why wouldn't we use Single Action controllers?

I'm not entirely sure if those didn't exist in Laravel at the time of Adam's talk, but we could easily transform the idea of, for example, publishing a podcast, into this:

```php
class PodcastPublishController extends Controller {
    public function __invoke(Podcast $podcast) {
        $podcast->update(['published_at' => $request->published_at]);
        return redirect()->route('podcasts.index');
    }
}

// Route file:
Route::post('podcasts/{podcast}/publish', PodcastPublishController::class);
```

Similarly, we could transform some/all custom actions mentioned in the talk, to their own "invokable" Single Action Controllers.

Would it work? Yes. Would it lower the ratio of average-methods-per-controller? Absolutely. Would it be a better solution? Sometimes.

Personally, I rarely used such Controllers, just because I tend to think that a Controller is a set of methods around one entity or Eloquent Model, and it makes more sense to me to have multiple actions in Controller, than just artificially limit my code to only ONE method per Controller. But, as with many things in coding, it's your personal preference. If you like these action-based Controllers, feel free to use them more often.

---

### Criticism: The World is NOT CRUDdy?

We've covered the talk with examples, and you should understand the main idea by now. We kinda "force" our app to be a CRUD, even though it doesn't all look like CRUD from the beginning. So, aren't there some cases where this logic would NOT work?

If you search for "cruddy by design" on Reddit, you will find quite a few discussions with a skeptical look at this pattern.

Example questions from Reddit:

- We make everything look like CRUD. But where is the real CRUD? The real crud is obscured because of all of this fake CRUD.
- Where do we actually create a model? All controllers look as if.
- To figure out which controller actually does CRUD, you are now f*ed

From my point of view, the world is not Cruddy by design. I just "publish" the podcast. Not create a publish-podcast pseudo-entity. User "registers" self in some app. Not create.

To that, there are the answers by other Reddit users, mostly stating one simple truth: don't blindly follow any pattern.

Like most other programming concepts I don't waste trying to make every part of my application fit into that specific concept. I would never follow them as unbreakable rules (unless that's a client requirement) and use them more like core guidelines.

I really like his cruddy talk, and it helped me on many projects. But like the other said, nothing is absolute. If it doesn't make sense to you, then there is no point.

Short answer: do what feels right for you.

---

### Conclusion/Opinion: To CRUD Or Not To CRUD?

In my experience, trying to stick to standards is almost always a good thing. If you use typical methods like store/edit/update, it would be much easier for other developers in the future to understand the code.

That said, if you're trying to artificially force those methods to be CRUDdy, by creating "fake" virtual resources and not attaching them to real Eloquent models, to me it's a dangerous path.

The world is complex. It's not just "CRUDdy or not CRUDdy". It's both. It's a mix. It also has multiple interpretations of the same thing. That's why sometimes programming is more like art than science: how can you deliver your message to the future generations (aka, future teammates, including yourself) so it would be still understood in the years ahead?

So, there's no right or wrong answer. Probably, the most often reply I give to multiple questions on my social media and email, applies here, too: "It's your personal preference".

---

## Laravel Structure: Move Code From Controller to... Where?

One of the most common questions I see about Laravel is how to structure the project. Or, in other words, where to put the logic out of the Controllers? In this article, I will try to show the options, trying to shorten one Controller method as an example.

This is a text-form tutorial based on the section of my video course How To Structure Laravel Projects. We will discuss how to move the logic from the Controller, to...

- Form Requests
- Eloquent Mutators
- Eloquent Observers
- Service Classes
- Action Classes
- Jobs
- Events and Listeners
- Global Helpers
- Traits
- Base Controllers
- Repository Classes

A lot to cover, huh? So let's get started.

---

### Initial Controller Code

Before starting to cleanup the Controller, here's the code which we will try to make shorter:

```php
public function store(Request $request) {
    $this->authorize('user_create');

    $userData = $request->validate([
        'name' => 'required',
        // ... more validation rules
    ]);

    $userData['start_at'] = Carbon::createFromFormat('m/d/Y', $request->start_at)->format('Y-m-d');
    $userData['password'] = bcrypt($request->password);

    $user = User::create($userData);
    $user->roles()->sync($request->input('roles', []));

    Project::create([
        'user_id' => $user->id,
        'name' => 'Demo project 1',
    ]);
    Category::create([
        'user_id' => $user->id,
        'name' => 'Demo category 1',
    ]);
    Category::create([
        'user_id' => $user->id,
        'name' => 'Demo category 2',
    ]);

    MonthlyReport::where('month', now()->format('Y-m'))->increment('users_count');
    $user->sendEmailVerificationNotification();

    $admins = User::where('is_admin', 1)->get();
    Notification::send($admins, new AdminNewUserNotification($user));

    return response()->json([
        'result' => 'success',
        'data' => $user,
    ], 200);
}
```

Quite a big method, right? Now, let's walk through the options to shorten it. Notice: at the end of the day, it's your personal preference where to move the code, you MAY choose any option listed below.

---

### Validation to Form Request

We will start by extracting validation into Form Request. In this example, validation is simple, with three fields, but in real life, you could have 10+ fields.

Actually, we have two parts of the validation:

- permissions
- input data validation

Both of them CAN be moved to the Form Request class. Let's start by creating a Form Request:

```bash
php artisan make:request StoreUserRequest
```

Now we have the `app/Http/Requests/StoreUserRequest.php` file which has two methods inside: `authorize()` for permissions and `rules()` for data validation.

So, Form Request would look like this:

**app/Http/Requests/StoreUserRequest.php**:

```php
class StoreUserRequest extends FormRequest {
    public function authorize() {
        return Gate::allows('user_create');
    }

    public function rules() {
        return [
            'name' => 'required',
            'email' => 'required|unique:users',
            'password' => 'required',
        ];
    }
}
```

In the Controller, instead of the default Request class, we need to inject our `StoreUserRequest`, and validated data can be accessed using the `validated()` method from the Request.

Now, the Controller will look like this:

```php
public function store(StoreUserRequest $request) {
    $userData = $request->validated();
    $userData['start_at'] = Carbon::createFromFormat('m/d/Y', $request->start_at)->format('Y-m-d');
    $userData['password'] = bcrypt($request->password);
    $user = User::create($userData);
    $user->roles()->sync($request->input('roles', []));
    // ...
}
```

A few first lines of the Controller shortened. Let's move on.

---

### Data Change to Mutators or Observers

Let's say that you want to transform some data before saving it into the database. Two examples here: formatting the date and encrypting the password. Now, we do it in the Controller, but let's use Laravel Eloquent features for that. I will show you two methods, one using Mutators and the another using Observers.

#### Mutators

In Eloquent models, you can define Mutators. There are two ways how you can define them, the "old" way, and the "new" way. Below are examples in both ways:

**Old way**:

```php
public function setStartAtAttribute($value) {
    $this->attributes['start_at'] = Carbon::createFromFormat('m/d/Y', $value)->format('Y-m-d');
}

public function setPasswordAttribute($value) {
    $this->attributes['password'] = bcrypt($value);
}
```

**Since Laravel 9**:

```php
protected function startAt(): Attribute {
    return Attribute::make(
        set: fn ($value) => Carbon::createFromFormat('m/d/Y', $value)->format('Y-m-d')
    );
}

protected function password(): Attribute {
    return Attribute::make(
        set: fn ($value) => bcrypt($value)
    );
}
```

#### Observers

You can create the Observer by running command:

```bash
php artisan make:observer UserObserver --model=User
```

If you will open `app/Observers/UserObserver.php` our created observer, you will see there are generated methods about events that already happened like `created()` or `updated()`. But you can define `creating()` which will be called before creating a record.

**app/Observers/UserObserver.php**:

```php
class UserObserver {
    public function creating(User $user): void {
        $user->start_at = Carbon::createFromFormat('m/d/Y', $user->start_at)->format('Y-m-d');
        $user->password = bcrypt($user->password);
    }
}
```

Don't forget to register the Observer in the `AppServiceProvider`:

```php
public function boot(): void {
    User::observe(UserObserver::class);
}
```

---

### Moving Database Operations to a Service

If you have multiple operations on the same Model, you can move them to a separate Service class.

First, create a Service class manually in `app/Services/UserService.php`:

```php
namespace App\Services;

use App\Models\User;

class UserService {
    public function createUser(array $userData): User {
        $user = User::create($userData);
        $user->roles()->sync($userData['roles']);
        return $user;
    }
}
```

Then, in the Controller, you can use dependency injection:

```php
public function store(StoreUserRequest $request, UserService $userService) {
    $user = $userService->createUser($request->validated());
    // ...
}
```

---

### Moving Business Logic to an Action Class

If you have a single operation that doesn't fit neatly into a Service class, you can use an Action class. These are similar to Services but typically contain only one method (often called `execute()` or `handle()`).

Create an Action class:

```bash
php artisan make:action CreateUserAction
```

**app/Actions/CreateUserAction.php**:

```php
namespace App\Actions;

use App\Models\User;

class CreateUserAction {
    public function execute(array $userData): User {
        $user = User::create($userData);
        $user->roles()->sync($userData['roles']);
        return $user;
    }
}
```

To call this Action class in the Controller:

```php
public function store(StoreUserRequest $request) {
    $user = (new CreateUserAction())->execute($request->validated());
    // ...
}
```

---

### Jobs and Queues

Imagine there is some kind of sequence of actions to be performed "in the background", in addition to creating the main logic. For example, after user registration, you want to prepare some demo data for the dashboard. You may want to put it into the background queue, so the user wouldn't wait for the operation to finish.

Jobs are very similar to Actions, but Jobs may be put in a Queue. And they have Artisan command to create them:

```bash
php artisan make:job NewUserDataJob
```

And our job would be like this:

```php
class NewUserDataJob implements ShouldQueue {
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public function __construct(public User $user) {}

    public function handle() {
        Project::create([
            'user_id' => $this->user->id,
            'name' => 'Demo project 1',
        ]);
        Category::create([
            'user_id' => $this->user->id,
            'name' => 'Demo category 1',
        ]);
        Category::create([
            'user_id' => $this->user->id,
            'name' => 'Demo category 2',
        ]);
    }
}
```

All that's left is to dispatch the Job in the Controller:

```php
public function store(StoreUserRequest $request) {
    $user = (new CreateUserAction())->execute($request->validated());
    NewUserDataJob::dispatch($user);
    // ...
}
```

---

### Events and Listeners

Another possible option for "tasks in the background" is to call the Event in the Controller, and allow different classes (current ones or the future ones) to "listen" to that event. Imagine the scenario in which you need to inform some other classes that the new user is registered. For example, we want to update a Monthly Report.

So first, let's make an Event class:

```bash
php artisan make:event NewUserRegistered
```

And a Listener:

```bash
php artisan make:listener MonthlyReportNewUserListener
```

Now we can dispatch the Event in the Controller, similar to a job:

```php
public function store(StoreUserRequest $request) {
    $user = (new CreateUserAction())->execute($request->validated());
    NewUserDataJob::dispatch($user);
    NewUserRegistered::dispatch($user);
    // ...
}
```

Inside the Event, we need to accept a User, so every Listener class would have access to that parameter:

```php
class NewUserRegistered {
    public function __construct(public User $user) {}
}
```

And then in the `EventServiceProvider`, we register our Event should be listened to:

```php
class EventServiceProvider extends ServiceProvider {
    protected $listen = [
        Registered::class => [
            SendEmailVerificationNotification::class,
        ],
        NewUserRegistered::class => [
            MonthlyReportNewUserListener::class,
        ],
    ];
}
```

Inside the `MonthlyReportNewUserListener` listener class, we have an `$event` parameter in the `handle()` method. Inside that we move the code from the Controller:

```php
class MonthlyReportNewUserListener {
    public function handle(NewUserRegistered $event) {
        MonthlyReport::where('month', now()->format('Y-m'))->increment('users_count');
    }
}
```

---

### Global Helpers

Helper classes have been around for a while. It's any Class that has some helper methods related to some topic. For example, `DateHelper`, or `CurrencyHelper`.

Create a new file `app/Helpers/DateHelper.php` (there's no Artisan command for this), and inside the `DateHelper` class, add the `convertToDB()` method:

```php
namespace App\Helpers;

use Carbon\Carbon;

class DateHelper {
    public static function convertToDB($date) {
        return Carbon::createFromFormat('m/d/Y', $date)->format('Y-m-d');
    }
}
```

Now you can use this helper in your Mutator:

```php
protected function startAt(): Attribute {
    return Attribute::make(
        set: fn ($value) => DateHelper::convertToDB($value)
    );
}
```

---

### Repeating Parts: Traits or Base Controller?

Returning the result may be a repeating part of various controllers, especially in API controllers. One option is to create the logic in the Base Controller which is `app/Http/Controllers/Controller.php`:

```php
class Controller extends BaseController {
    use AuthorizesRequests, DispatchesJobs, ValidatesRequests;

    public function respondOk($data) {
        return response()->json([
            'result' => 'success',
            'data' => $data,
        ], 200);
    }
}
```

And then in your "regular" Controller, the return would be changed to `$this->respondOk()`:

```php
public function store(StoreUserRequest $request) {
    $user = (new CreateUserAction())->execute($request->validated());
    NewUserDataJob::dispatch($user);
    NewUserRegistered::dispatch($user);
    return $this->respondOk($user);
}
```

Another option is to use Traits:

```php
namespace App\Traits;

trait APIResponsesTrait {
    public function respondOk($data) {
        return response()->json([
            'result' => 'success',
            'data' => $data,
        ], 200);
    }
}
```

Then add this Trait to the Base Controller:

```php
class Controller extends BaseController {
    use AuthorizesRequests, DispatchesJobs, ValidatesRequests;
    use APIResponsesTrait;
}
```

---

### Why not Repository Class?

Similarly to the Services and Actions, one of the options is moving logic to Repositories. It was a very popular pattern in Laravel 4 and 5 days. But times have changed and not many people use it now.

Repository idea has been an extra layer on top of Eloquent, between Eloquent and Controller. But the idea of repositories comes from general programming theory that a repository is a layer between the Controller and the Database. It makes sense when you use programming languages or frameworks that doesn't have an Eloquent ORM mechanism.

In the case of Laravel, Eloquent itself is the layer between the Controller and Database, so it kinda acts as Repository Pattern. Instead of `SELECT * FROM USERS;` you do `User::all();`.

That's why adding a Repository as another layer on top of already a repository-like layer doesn't make much sense, in my opinion, and doesn't give many benefits.

---

That's it in this tutorial. Again, I will repeat: you are free to choose whichever of the options or patterns I mentioned above, there are no strict rules. Your goal is for the code to be easily readable and maintainable by future developers, including yourself.

---

## Design Patterns: Examples from Laravel Framework Core

Wanna learn design patterns? Here's a "secret": you've all actually USED them already while working with Laravel itself. Let's see the examples of patterns like Facade, Builder, and Adapter in the framework code.

---

### Builder Pattern

The most common and familiar Builder pattern is the Query Builder in Laravel. Of course, it is extended by Eloquent Models but the core example is still the Query Builder.

Let's look at the example:

**Query Builder**

```php
DB::table('users')
    ->where('name', 'John')
    ->where('age', '>', 18)
    ->orderBy('age')
    ->get();
```

So what did we do, and why is it a Builder? We've built a query by chaining methods on top of a base.

So what does it do under the hood?

- `DB::table('users')` - We indicate that we will work with the users table
- `->where('name', 'John')` - Added a condition that only John users should be selected
- `->where('age', '>', 18)` - Added a condition that only users with an age greater than 18 should be selected
- `->orderBy('age')` - Order the users by age
- `->get()` - Executed the query and retrieved the results from the database

Each of these individual blocks will append to a raw SQL query as we are building it in parts.

Think about it like this:

- `DB::table('users')` - `SELECT * FROM users...`
- `->where('name', 'John')` - `...WHERE name = 'John' ...`
- `->where('age', '>', 18)` - `...WHERE name = 'John' AND age > 18...`
- `->orderBy('age')` - `...ORDER BY age...`
- `->get()` - `SELECT * FROM users WHERE name = 'John' AND age > 18 ORDER BY age`

If we want to look at how we are building an update query we can look at this example:

**Query Builder**

```php
DB::table('users')
    ->where('name', 'John')
    ->update(['age' => 18]);
```

This will do the following:

- `DB::table('users')` - `UPDATE users...`
- `->where('name', 'John')` - `...WHERE name = 'John' ...`
- `->update(['age' => 18])` - `...SET age = 18...`
- The final query: `UPDATE users SET age = 18 WHERE name = 'John'`

As you can see, we are building the query in parts and then executing it. This is the Builder pattern in action!

---

### Facade Pattern

Another commonly used pattern within your code will be Facade Pattern. It's a really simple pattern that allows you to hide the complexity of a system behind a simple interface.

Let's look at the example of the Auth Facade:

**Auth Facade**

```php
Auth::login($user);
Auth::check();
Auth::user();
Auth::id();
Auth::logout();
Auth::attempt($credentials);
```

I think that a lot of you are familiar with this Facade and used it multiple times in your application. If you think that you have never used it, there's another way that Laravel implements this - via helper:

**Auth Helper**

```php
auth()->login($user);
auth()->check();
auth()->user();
auth()->id();
auth()->logout();
auth()->attempt($credentials);
```

Both of these examples are using the same Facade but different syntax to help you out. You have the full Facade class `Auth` but also a helper `auth()` that will return the same instance of the Facade.

So what's under it? Under the Auth, we have a full class: `Illuminate\Auth\AuthManager` that is responsible for managing the authentication. There are a lot of methods there, but you don't have to worry about the majority of them for your application so for your convenience the Facade provides the most commonly used methods. This is the Facade pattern in action!

---

### Adapter Pattern

Working with different systems can be hard as every system might have a different standard. It doesn't matter if it's a 3rd party API or email service - they all have different standards and expect different data. This is where Adapter pattern comes in handy! Its main goal is to take whichever format you have and adapt it to the required format to become compatible.

Think about it like using a power adapter for your phone to convert the wall socket into a USB cable.

Did you know that you've been using it without fully understanding what it does? They are commonly used as Notifications in Laravel. Let's look at them:

Notifications in Laravel adapt your data to interact with different drivers such as email, broadcasting channels, Slack, and many more with custom drivers.

So how does it work? Let's take a look at the examples:

```php
public function toMail($notifiable) {
    return (new MailMessage)
        ->line('The introduction to the notification.')
        ->action('Link button', route('link'));
}
```

In this example, we've transformed our data to be compatible with the `MailMessage` class which will be used to send an email. This is the adapter pattern in action!

There are two layers to it:

1. Us transforming our data to be compatible with the `MailMessage` class
2. The `MailMessage` class transforming our data to be compatible with the email API

And all of that is done seamlessly without us even knowing about it! We don't have to worry about the email driver or what data it expects. We just have to transform our data to be compatible with the `MailMessage` class and that's it!

What if we want more drivers? No problem! We can just add more methods to our notification class (e.g. `toSlack`) and transform our data to be compatible with the `SlackMessage` class:

```php
public function toMail($notifiable) {
    return (new MailMessage)
        ->line('The introduction to the notification.')
        ->action('Link button', route('link'));
}

public function toSlack($notifiable) {
    return (new SlackMessage)
        ->content('The introduction to the notification.');
}
```

And once again, there are going to be a few layers of the adapter pattern:

1. Us transforming our data to be compatible with the `MailMessage` class
2. The `MailMessage` class transforming our data to be compatible with the email API
3. Us transforming our data to be compatible with the `SlackMessage` class
4. The `SlackMessage` class transforming our data to be compatible with the Slack API

While we still have a nice developer experience!

---

### Singleton Pattern

Another pattern that we use quite extensively under the hood is the Singleton pattern. Its main goal is to have a single instance of a specific class that's always accessed no matter where you are in your application or how many times you call it. It solves the problem of re-creating the same instance over and over again.

In Laravel, we have quite a few singletons that we use but one stands out as a really common - Request and `request()` usage.

In this case, to demonstrate that it is still the same instance being accessed we'll use both the Request class and `request()` helper. We'll set fake data on one of them and then dump the other one to see if it's the same data:

```php
public function index(Request $request) {
    dump(request()->all());
    request()->merge(['test' => '123']);
    dump(request()->all());
    dump($request->all());
}
```

Output:

```
// app/Http/Controllers/Admin/HomeController.php:12
array:1 [
    "test" => "123"
]

// app/Http/Controllers/Admin/HomeController.php:14
array:1 [
    "text" => "123"
]
```

So what happened here?

1. We've checked initially to see what our request data is
2. We've added a new key to the request data using the `request()` helper
3. We've checked that our `request()` helper has the new key
4. We've attempted to check that our Request class has the new key

All the data was in place for both the `request()` and Request classes. It is because they are using the same instance of the Request class. This is the Singleton pattern in action!

---

### Observer Pattern

Another common pattern in Laravel is the Observer pattern. Its main goal is to track events that are happening and notify other classes about them. This is done with the help of the Observers that are listening for specific events on the Models.

**app/Observers/TransactionObserver.php**:

```php
class TransactionObserver {
    public function created(Transaction $transaction): void {
        $transaction->client->notify(new App\Notifications\TransactionCreated($transaction));
    }
    // ...
}
```

**app/Models/Transaction.php**:

```php
use App\Observers\TransactionObserver;

public function boot(): void {
    self::observe(TransactionObserver::class);
}
```

We've just created an Observer that will track the `created` event on the Transaction model and notify the client about it with a custom notification.

Do you need to also generate a PDF invoice? No problem! Just add another method to the observer, and you're good to go!

**app/Observers/TransactionObserver.php**:

```php
use App\Services\TransactionService;

public function created(Transaction $transaction): void {
    $transactionService = new TransactionService();
    $transactionService->generateInvoice($transaction);

    $transaction->client->notify(new App\Notifications\TransactionCreated($transaction));
}
```

That's it, we've added more functionality to our Observer. Once an event is triggered it will now generate a PDF and notify the client. This is the Observer pattern in action!

---

### Conclusion

Patterns are common within all the tools that we have available to us. We've just taken a glance at what you might find commonly used but there are many more patterns applied in Laravel. I hope that this article will help you understand them better and maybe even use them in your projects!

---

## Service Classes in Laravel: 10 Open-Source Practical Examples

### What are the USE-CASES For Service Classes?

Service classes are a popular way to extract application logic and keep your code DRY. The best way to learn is to look at practical examples. In this post, we'll examine ten examples from Laravel open-source projects and how they use Services differently.

The article is very long, so here's the Table of Contents:

- UserCreationService: Used in Controllers and Artisan Command
- IndexCreditCards: Simple Method with Multiple Usage
- InvoiceCalculator: Many Methods around Same Topic
- CreateProjectLink: Service with Private Methods
- InvoiceService Used in Another Service
- VisitorService: One "Main" and Two "Extra" Methods
- AppointmentService Used in Two Controllers
- AuthService to Work with Auth Tokens
- CancelAccount with execute(): Similar to Queueable Job
- ExchangeRateHost with Interface Contract

All the examples include links to GitHub repositories so you can explore them further. Let's go!

---

### Example 1: UserCreationService: Used in Controllers and Artisan Command

The first example is from an open-source project called pterodactyl/panel. Here, we have a `UserCreationService` service, which creates a user using the `handle()` method.

**app/Services/Users/UserCreationService.php**:

```php
class UserCreationService {
    public function handle(array $data): User {
        if (array_key_exists('password', $data) && !empty($data['password'])) {
            $data['password'] = $this->hasher->make($data['password']);
        }

        $this->connection->beginTransaction();

        if (!isset($data['password']) || empty($data['password'])) {
            $generateResetToken = true;
            $data['password'] = $this->hasher->make(str_random(30));
        }

        /** @var \Pterodactyl\Models\User $user */
        $user = $this->repository->create(array_merge($data, [
            'uuid' => Uuid::uuid4()->toString(),
        ]), true, true);

        if (isset($generateResetToken)) {
            $token = $this->passwordBroker->createToken($user);
        }

        $this->connection->commit();

        $user->notify(new AccountCreated($user, $token ?? null));

        return $user;
    }
}
```

This service method is called in a few places: two Controllers and one Artisan command. Reusability is one of the benefits of Services.

**app/Http/Controllers/Admin/UserController.php**:

```php
use Pterodactyl\Services\Users\UserCreationService;

class UserController extends Controller {
    public function __construct(
        protected AlertsMessageBag $alert,
        protected UserCreationService $creationService,
        // ...
    ) {}

    public function store(NewUserFormRequest $request): RedirectResponse {
        $user = $this->creationService->handle($request->normalize());
        $this->alert->success($this->translator->get('admin/user.notices.account_created'))->flash();
        return redirect()->route('admin.users.view', $user->id);
    }
    // ...
}
```

**app/Console/Commands/User/MakeUserCommand.php**:

```php
use Pterodactyl\Services\Users\UserCreationService;

class MakeUserCommand extends Command {
    // ...

    public function __construct(private UserCreationService $creationService) {
        parent::__construct();
    }

    public function handle() {
        // ...
        $user = $this->creationService->handle(compact('email', 'username', 'name_first', 'name_last'));
        // ...
    }
}
```

---

### Example 2: IndexCreditCards: Simple Method with Multiple Usage

This example comes from the serversideup/financial-freedom open-source project. The primary Service method is simple: just getting data from the database.

**app/Services/CreditCards/IndexCreditCards.php**:

```php
use App\Models\CreditCard;

class IndexCreditCards {
    public function index() {
        $creditCards = CreditCard::with('institution')
            ->with('rules')
            ->where('user_id', auth()->id())
            ->orderBy('name', 'ASC')
            ->get();

        return $creditCards;
    }
}
```

The benefit is that it is used in multiple Controllers.

**app/Http/Controllers/TransactionController.php**:

```php
use App\Services\CreditCards\IndexCreditCards;

class TransactionController extends Controller {
    public function index(Request $request): Response {
        return Inertia::render('Transactions/Index', [
            'group' => 'transactions',
            'transactions' => fn () => (new IndexTransactions())->execute($request),
            'groups' => fn () => (new IndexGroups())->index($request),
            'cashAccounts' => fn() => (new IndexCashAccounts())->index(),
            'creditCards' => fn() => (new IndexCreditCards())->index(),
            'loans' => fn() => (new IndexLoans())->index(),
            'filters' => $request->all()
        ]);
    }
    // ...
}
```

**app/Http/Controllers/AccountController.php**:

```php
use App\Services\CreditCards\IndexCreditCards;

class AccountController extends Controller {
    public function index(Request $request): Response {
        return Inertia::render('Accounts/Index', {
            'group' => 'accounts',
            'cashAccounts' => fn() => (new IndexCashAccounts())->index(),
            'creditCards' => fn() => (new IndexCreditCards())->index(),
            'loans' => fn() => (new IndexLoans())->index(),
            'institutions' => fn() => (Institution::orderBy('name', 'ASC')->get()),
        });
    }
    // ...
}
```

---

### Example 3: InvoiceCalculator: Many Methods around Same Topic

In this example, we have the Bottelet/DaybydayCRM open-source project. The first two examples were more like Action classes of doing one thing. But a more typical case is a Service class with multiple methods working with the same object or topic, like invoices, in this case.

The `InvoiceCalculator` service has six methods for invoice calculations. It's one of the differences between the Service and Action classes: multiple methods instead of just a single `handle()` or similar.

**app/Services/Invoice/InvoiceCalculator.php**:

```php
use App\Models\Offer;
use App\Models\Invoice;
use App\Repositories\Tax\Tax;
use App\Repositories\Money\Money;

class InvoiceCalculator {
    private $invoice;
    private $tax;

    public function __construct($invoice) {
        if($invoice instanceof Invoice && $invoice instanceof Offer) {
            throw new \Exception("Not correct type for Invoice Calculator");
        }
        $this->tax = new Tax();
        $this->invoice = $invoice;
    }

    public function getVatTotal() {
        $price = $this->getSubTotal()->getAmount();
        return new Money($price * $this->tax->vatRate());
    }

    public function getTotalPrice(): Money {
        $price = 0;
        $invoiceLines = $this->invoice->invoiceLines;
        foreach ($invoiceLines as $invoiceLine) {
            $price += $invoiceLine->quantity * $invoiceLine->price;
        }
        return new Money($price);
    }

    public function getSubTotal(): Money {
        $price = 0;
        $invoiceLines = $this->invoice->invoiceLines;
        foreach ($invoiceLines as $invoiceLine) {
            $price += $invoiceLine->quantity * $invoiceLine->price;
        }
        return new Money($price / $this->tax->multipleVatRate());
    }

    public function getAmountDue() {
        return new Money($this->getTotalPrice()->getAmount() - $this->invoice->payments()->sum('amount'));
    }

    public function getInvoice() {
        return $this->invoice;
    }

    public function getTax() {
        return $this->tax;
    }
}
```

For example, InvoicesController uses the Service to get various invoice information.

**app/Http/Controllers/InvoicesController.php**:

```php
use App\Models\Invoice;
use App\Services\Invoice\InvoiceCalculator;

class InvoicesController extends Controller {
    // ...

    public function show(Invoice $invoice) {
        // ...
        $invoiceCalculator = new InvoiceCalculator($invoice);
        $totalPrice = $invoiceCalculator->getTotalPrice();
        $subPrice = $invoiceCalculator->getSubTotal();
        $vatPrice = $invoiceCalculator->getVatTotal();
        $amountDue = $invoiceCalculator->getAmountDue();
        // ...
    }
}
```

---

### Example 4: CreateProjectLink: Service with Private Methods

In this example, we have an open-source project named officelifehq/officelife. This Service has an `execute()` method and four private methods where all the logic is done. All the validation rules have also been added to this service.

**app/Services/Company/Project/CreateProjectLink.php**:

```php
use Carbon\Carbon;
use App\Jobs\LogAccountAudit;
use App\Services\BaseService;
use App\Models\Company\Project;
use Illuminate\Validation\Rule;
use App\Models\Company\ProjectLink;
use App\Models\Company\ProjectMemberActivity;

class CreateProjectLink extends BaseService {
    protected array $data;
    protected ProjectLink $projectLink;
    protected Project $project;

    public function rules(): array {
        return [
            'company_id' => 'required|integer|exists:companies,id',
            'author_id' => 'required|integer|exists:employees,id',
            'project_id' => 'required|integer|exists:projects,id',
            'type' => [
                'required',
                Rule::in([
                    'slack',
                    'email',
                    'url',
                ])
            ],
            'label' => 'nullable|string|max:255',
            'url' => 'required|string|max:255',
        ];
    }

    public function execute(array $data): ProjectLink {
        $this->data = $data;
        $this->validate();
        $this->createLink();
        $this->logActivity();
        $this->log();

        return $this->projectLink;
    }

    private function validate(): void {
        $this->validateRules($this->data);
        $this->author($this->data['author_id'])
            ->inCompany($this->data['company_id'])
            ->asNormalUser()
            ->canExecuteService();
        $this->project = Project::where('company_id', $this->data['company_id'])
            ->findOrFail($this->data['project_id']);
    }

    private function createLink(): void {
        $this->projectLink = ProjectLink::create([
            'project_id' => $this->data['project_id'],
            'label' => $this->valueOrNull($this->data, 'label'),
            'type' => $this->data['type'],
            'url' => $this->data['url'],
        ]);
    }

    private function logActivity(): void {
        ProjectMemberActivity::create([
            'project_id' => $this->project->id,
            'employee_id' => $this->author->id,
        ]);
    }

    private function log(): void {
        LogAccountAudit::dispatch([
            'company_id' => $this->data['company_id'],
            'action' => 'project_link_created',
            'author_id' => $this->author->id,
            'author_name' => $this->author->name,
            'audited_at' => Carbon::now(),
            'objects' => json_encode([
                'project_link_id' => $this->projectLink->id,
                'project_link_name' => $this->projectLink->label,
                'project_id' => $this->project->id,
                'project_name' => $this->project->name,
            ]),
        ])->onQueue('low');
    }
}
```

This service is used in several places, one of which is `ProjectController`.

**app/Http/Controllers/Company/Company/Project/ProjectController.php**:

```php
use App\Services\Company\Project\CreateProjectLink;

class ProjectController extends Controller {
    // ...

    public function createLink(Request $request, int $companyId, int $projectId): JsonResponse {
        $loggedEmployee = InstanceHelper::getLoggedEmployee();
        $company = InstanceHelper::getLoggedCompany();

        $data = [
            'company_id' => $company->id,
            'author_id' => $loggedEmployee->id,
            'project_id' => $projectId,
            'type' => $request->input('type'),
            'label' => ($request->input('label')) ? $request->input('label') : null,
            'url' => $request->input('url'),
        ];

        $link = (new CreateProjectLink)->execute($data);

        return response()->json([
            'data' => [
                'id' => $link->id,
                'type' => $link->type,
                'label' => $link->label,
                'url' => $link->url,
            ],
        ], 201);
    }
    // ...
}
```

We can also look at how this service is tested.

**tests/Unit/Services/Company/Project/CreateProjectLinkTest.php**:

```php
use Illuminate\Validation\ValidationException;
use App\Services\Company\Project\CreateProjectLink;

class CreateProjectLinkTest extends TestCase {
    // ...

    /** @test */
    public function it_fails_if_wrong_parameters_are_given(): void {
        $request = [
            'first_name' => 'Dwight',
        ];

        $this->expectException(ValidationException::class);
        (new CreateProjectLink)->execute($request);
    }
    // ...
}
```

---

### Example 5: InvoiceService Used in Another Service

In this example, we have codenteg/laerx open-source project and an `InvoiceService` class with two methods for creating and deleting invoices.

**app/Services/Admin/InvoiceService.php**:

```php
use App\Http\Requests\Admin\CompanyRequest;
use App\Models\Invoice;
use App\Models\Package;
use App\Models\PaymentPlan;
use Carbon\Carbon;

class InvoiceService {
    private $price = null;
    private $month = null;
    private $packageId = null;

    public function __construct() {
        $request = request();
        if ($request->planId) {
            $plan = PaymentPlan::find($request->planId);
            $package = Package::where('planId', $request->planId)->first();
            $this->price = $package->price;
            $this->packageId = $package->id;
            $this->month = $plan->month;
        }
    }

    public function store(CompanyRequest $request, $id): void {
        Invoice::create([
            'price' => $this->price,
            'start_date' => $request->start_date,
            'end_date' => Carbon::create($request->start_date)->addMonths($this->month),
            'packageId' => $this->packageId,
            'companyId' => $id,
        ]);
    }

    public function destroy($id): void {
        Invoice::where('companyId', $id)->delete();
    }
}
```

The Service usage can be found in another Service, `CompanyInfoService`.

**app/Services/Admin/CompanyInfoService.php**:

```php
use App\Http\Requests\Admin\CompanyRequest;
use App\Jobs\ImageConvertJob;
use App\Models\CompanyInfo;
use App\Services\ImageConvertService;

class CompanyInfoService {
    private $invoiceService;
    protected $convertService;

    public function __construct(InvoiceService $invoiceService, ImageConvertService $convertService) {
        $this->invoiceService = $invoiceService;
        $this->convertService = $convertService;
    }

    public function store(CompanyRequest $request, $id): void {
        //...
        $this->invoiceService->store($request, $id);
    }

    //...

    public function destroy($id): void {
        CompanyInfo::where('companyId', $id)->delete();
        $this->invoiceService->destroy($id);
    }
}
```

---

### Example 6: VisitorService: One "Main" and Two "Extra" Methods

In this example, we have a realodix/urlhub open-source project and a `VisitorService` service, which has a `create()` method and two methods for other logic.

**app/Services/VisitorService.php**:

```php
use App\Helpers\Helper;
use App\Models\Url;
use App\Models\User;
use App\Models\Visit;
use Spatie\Url\Url as SpatieUrl;

class VisitorService {
    public function __construct(public User $user) {}

    public function create(Url $url) {
        $logBotVisit = config('urlhub.track_bot_visits');
        $device = Helper::deviceDetector();
        $referer = request()->header('referer');

        if ($logBotVisit === false && $device->isBot() === true) {
            return;
        }

        Visit::create([
            'url_id' => $url->id,
            'visitor_id' => $this->user->signature(),
            'is_first_click' => $this->isFirstClick($url),
            'referer' => $this->getRefererHost($referer),
        ]);
    }

    public function isFirstClick(Url $url): bool {
        $hasVisited = $url->visits()
            ->whereVisitorId($this->user->signature())
            ->exists();

        return $hasVisited ? false : true;
    }

    public function getRefererHost(?string $value): ?string {
        if ($value === null) {
            return null;
        }

        $referer = SpatieUrl::fromString($value);

        return $referer->getScheme() . '://' . $referer->getHost();
    }
}
```

This service can be found in the `UrlRedirectController` controller.

**app/Http/Controllers/UrlRedirectController.php**:

```php
use App\Models\Url;
use App\Services\UrlRedirection;
use App\Services\VisitorService;
use Illuminate\Support\Facades\DB;

class UrlRedirectController extends Controller {
    public function __invoke(Url $url) {
        return DB::transaction(function () use ($url) {
            app(VisitorService::class)->create($url);

            return app(UrlRedirection::class)->execute($url);
        });
    }
}
```

---

### Example 7: AppointmentService Used in Two Controllers

In this example, we have amitavroy/doctor-app open-source project and an `AppointmentService` service with a `getAppointments()` method.

**app/Services/AppointmentService.php**:

```php
use App\Models\Appointment;

class AppointmentService {
    public function getAppointments($today = false, $confirmed = true) {
        return Appointment::query()
            ->with(['patient' => function ($query) {
                $query->select([
                    'id',
                    'name',
                    'weight',
                    'phone_number',
                    'patient_id',
                ]);
            }], ['location' => function ($query) {
                $query->select([
                    'location.name',
                ]);
            }])
            ->when($today, function ($query) {
                $query->where('date', now()->format('Y-m-d'));
            })
            ->when($confirmed === true, function ($query) {
                $query->where('visited', 1)->where('time', '!=', null);
            })
            ->when($confirmed === false, function ($query) {
                $query->where('visited', 0);
            })
            ->orderByDesc('date')
            ->orderByDesc('id')
            ->paginate(20);
    }
}
```

This service method is used in the `HomeController` and `AppointmentController` Controllers.

**app/Http/Controllers/HomeController.php**:

```php
use App\Services\AppointmentService;

class HomeController extends Controller {
    public function __invoke(AppointmentService $appointmentService) {
        $appointments = $appointmentService->getAppointments(true, false);

        return Inertia::render('Home')
            ->with('appointments', $appointments);
    }
}
```

**app/Http/Controllers/AppointmentController.php**:

```php
use App\Services\AppointmentService;

class AppointmentController extends Controller {
    private $appointmentService;

    public function __construct(AppointmentService $appointmentService) {
        $this->appointmentService = $appointmentService;
    }

    public function index() {
        $appointments = $this->appointmentService->getAppointments(false, false);
        return Inertia::render('Appointments')
            ->with('appointments', $appointments);
    }
    // ...
}
```

---

### Example 8: AuthService to Work with Auth Tokens

In this example, we have idanieldrew/redact open-source project and an `AuthService` service with six methods.

**Modules/Auth/Services/v2/AuthService.php**:

```php
use Module\Auth\Services\AuthService as Service;

class AuthService extends Service {
    public function store($request): array {
        $user = $this->model()->create([
            'username' => $request->name,
            'email' => $request->email,
            'phone' => $request->phone,
            'password' => Hash::make($request->password),
        ]);

        $token = $user->createToken('token')->plainTextToken;

        return [
            'status' => 'success',
            'code' => Response::HTTP_CREATED,
            'message' => 'Successfully registered',
            'data' => [
                'user' => $user,
                'token' => $token,
            ],
        ];
    }

    public function login($request): array {
        $user = User::whereEmail($request->email)->first();

        // Check exist user
        if (!$user || !Hash::check($request->password, $user->password)) {
            return $this->response(
                'error',
                Response::HTTP_UNAUTHORIZED,
                'invalid email or password',
                null
            );
        }

        $token = $user->createToken('token')->plainTextToken;

        return $this->response(
            'success',
            Response::HTTP_OK,
            'Successfully login',
            ['user' => $user, 'token' => $token]
        );
    }

    public function forgetPassword(string $field) {
        $data = filter_var($field, FILTER_VALIDATE_EMAIL) ? 'email' : 'phone';
        // check exist user
        $user = (new UserRepository)->getCustomRow($data, $field);
        if (!$user) {
            return $this->response('fail', Response::HTTP_UNAUTHORIZED, 'email not found', null);
        }
        $token = Str::random(5);
        $request = new stdClass();
        $request->token = $token;
        $request->data = $data;
        $request->field = $field;
        $request->type = "$data verified";
        (new TokenRepository())->store($user, $request);
        (new ForgetPassword())->forgetPassword(new ForgetPasswordEmail($user, $token));
        return $this->response('success', Response::HTTP_OK, 'send token for forgot password', null);
    }

    public function changePsd($request) {
        if (!Hash::check($request->old_password, auth()->user()->password)) {
            return $this->response('fail', 400, "not match", null);
        }
        $user = auth()->user();
        $user = tap($user, function ($user) use ($request) {
            $user->update([
                'password' => Hash::make($request->password)
            ]);
        });
        return $this->response('success', 200, "match", new UserResource($user));
    }

    public function verifyToken(string $token) {
        $res = (new TokenRepository)->existToken($token);
        return $res ?
            $this->response('success', '200', 'correct', null) :
            $this->response('fail', '404', 'incorrect', null);
    }

    public function verifyHandler(User $user, array $data) {
        return (new StatusRepository)->update($user, $data);
    }

    private function response(string $status, int $code, string $message, $data): array {
        return [
            'status' => $status,
            'code' => $code,
            'message' => $message,
            'data' => $data ?: null,
        ];
    }
}
```

Each service in this project extends some base service where the Model is set.

**Modules/Auth/Services/AuthService.php**:

```php
use Module\Share\Service\Service;
use Module\User\Models\User;

class AuthService implements Service {
    public function model(): \Illuminate\Database\Eloquent\Builder {
        return User::query();
    }
}
```

This AuthService is called in multiple places. One of which, for example, is AuthController.

**Modules/Auth/Http/Controllers/v2/AuthController.php**:

```php
use Module\Auth\Services\v2\AuthService;
use Module\Share\Contracts\Response\ResponseGenerator;

class AuthController extends Controller implements ResponseGenerator {
    private AuthService $service;

    public function __construct() {
        $this->service = resolve(AuthService::class);
    }

    public function register(RegisterRequest $request) {
        $store = $this->service->store($request);
        return $this->res($store['status'], $store['code'], $store['message'], $store['data']);
    }

    public function login(LoginRequest $request): \Illuminate\Http\JsonResponse {
        $login = $this->service->login($request);
        return $this->res($login['status'], $login['code'], $login['message'], $login['data']);
    }

    public function res(string $status, int $code, string|null $message, array|int $data) {
        return response()->json([
            'status' => $status,
            'message' => $message,
            'data' => !$data ? null : [
                'user' => new UserResource($data['user']),
                'token' => $data['token'],
            ],
        ]);
    }
}
```

---

### Example 9: CancelAccount with execute(): Similar to Queueable Job

In this example, we have a monicahq/monica open-source project and a `CancelAccount` service, which has an `execute()` method. The service also has validation rules, permissions, and one private method for the logic.

**app/Domains/Settings/CancelAccount/Services/CancelAccount.php**:

```php
use App\Interfaces\ServiceInterface;
use App\Models\Account;
use App\Models\File;
use App\Services\QueuableService;

class CancelAccount extends QueuableService implements ServiceInterface {
    public function rules(): array {
        return [
            'account_id' => 'required|uuid|exists:accounts,id',
            'author_id' => 'required|uuid|exists:users,id',
        ];
    }

    public function permissions(): array {
        return [
            'author_must_belong_to_account',
            'author_must_be_account_administrator',
        ];
    }

    public function execute(array $data): void {
        $this->validateRules($data);
        $account = Account::findOrFail($data['account_id']);
        $this->destroyAllFiles($account);
        $account->delete();
    }

    private function destroyAllFiles(Account $account): void {
        $vaultIds = $account->vaults()->select('id')->get()->toArray();
        File::whereIn('vault_id', $vaultIds)->chunk(100, function ($files) {
            $files->each(function ($file) {
                $file->delete();
            });
        });
    }
}
```

This service can be found in the `CancelAccountController` controller.

**app/Domains/Settings/CancelAccount/Web/Controllers/CancelAccountController.php**:

```php
use App\Domains\Settings\CancelAccount\Services\CancelAccount;

class CancelAccountController extends Controller {
    //...

    public function destroy(Request $request) {
        if (! Hash::check($request->input('password'), Auth::user()->password)) {
            throw new ModelNotFoundException('The password is not valid.');
        }

        $data = [
            'account_id' => Auth::user()->account_id,
            'author_id' => Auth::id(),
        ];

        CancelAccount::dispatch($data);

        return response()->json([
            'data' => route('login'),
        ], 200);
    }
}
```

Services in this project are treated as Jobs that run in a Queue, which is why they are dispatched. Every Service extends the `QueuableService`, which is basically a Job class.

**app/Services/QueuableService.php**:

```php
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Throwable;

abstract class QueuableService extends BaseService implements ShouldQueue {
    use Dispatchable, InteractsWithQueue, Queueable;

    public int $tries = 1;

    public function __construct(
        public ?array $data = null
    ) {
        if ($data !== null) {
            $this->validateRules($data);
        }
    }

    public function handle(): void {
        $this->execute($this->data ?? []);
    }

    abstract public function execute(array $data): void;

    public function failed(Throwable $exception): void {
        //
    }
}
```

---

### Example 10: ExchangeRateHost with Interface Contract

In this example, we have the jigar-dhulla/exchange-rate open-source project and an `ExchangeRateHost` service with two methods: `convert()` and `getAllowedCurrencies()`.

**app/Services/ExchangeRateHost.php**:

```php
use App\Services\Contract\ExchangeRate as ExchangeRateContract;

class ExchangeRateHost implements ExchangeRateContract {
    private const API_URL = 'https://api.exchangerate.host';

    public function convert(string $from, string $to): float {
        $cacheKey = sprintf('%s-%s-%s', __CLASS__, $from, $to);
        $ttl = (int) config('services.conversion.ttl', 3600);

        return Cache::remember($cacheKey, $ttl, function () use ($from, $to) {
            $uri = sprintf('/convert?from=%s&to=%s', $from, $to);
            $response = Http::get(self::API_URL . $uri);
            $array = $response->json();

            if(!$array['success'] ?? false){
                Log::error("Error in API Response of Exchange Rate Conversion", [
                    'class' => __CLASS__,
                    'response' => $response->body(),
                    'status' => $response->status(),
                ]);
                throw new ExchangeRateException("Could not convert currency");
            }

            return (float) $array['result'];
        });
    }

    public function getAllowedCurrencies(): array {
        $cacheKey = sprintf('%s-%s', __CLASS__, 'symbols');
        $ttl = (int) config('services.symbols.ttl', 3600);

        return Cache::remember($cacheKey, $ttl, function (){
            $response = Http::get(self::API_URL . '/symbols');
            $array = $response->json();

            if($array['success'] ?? false){
                Log::error("Error in API Response of fetching symbols", [
                    'class' => __CLASS__,
                    'response' => $response->body(),
                    'status' => $response->status(),
                ]);
                throw new ExchangeRateException("Could not fetch symbols");
            }

            return array_keys($array['symbols']);
        });
    }
}
```

This Service is used in the Conversion Livewire component.

**app/Livewire/Conversion.php**:

```php
use App\Services\Contract\ExchangeRate as ExchangeRateContract;

class Conversion extends Component {
    //...

    public function mount(ExchangeRateContract $service) {
        try {
            $symbols = $service->getAllowedCurrencies();
            $this->currencies = array_filter($symbols, fn ($symbol) => in_array($symbol, self::ALLOWED_CURRENCIES));
            $this->conversions = $this->getConversions();
        } catch (ExchangeRateException $e) {
            session()->flash('api_error', $e->getMessage());
        }
    }

    //...

    public function convert(ExchangeRateContract $service) {
        $this->result = null;
        $this->validate();
        try {
            $this->result = $service->convert($this->from, $this->to);
        } catch (ExchangeRateException $e) {
            session()->flash('api_error', $e->getMessage());
        }

        if($this->result){
            ConversionModel::updateOrCreate([
                'from' => $this->from,
                'to' => $this->to,
                'conversion_date' => now()->format('Y-m-d'),
            ], [
                'result' => $this->result,
            ]);
        }
    }
    // ...
}
```

Interestingly, the Livewire component type-hints the interface of `ExchangeRateContract`, not the Service class itself. The place where it's resolved is the AppServiceProvider.

**app/Providers/AppServiceProvider.php**:

```php
use App\Services\Contract\ExchangeRate as ExchangeRateContract;
use App\Services\ExchangeRateHost;

class AppServiceProvider extends ServiceProvider {
    // ...

    public function boot(): void {
        $this->app->bind(ExchangeRateContract::class, ExchangeRateHost::class);
    }
}
```

The reason for such binding is the possibility of replacing this Service class with a Dummy Service for testing. That class actually exists, with hard-coded static values:

**app/Services/Dummy.php**:

```php
use App\Services\Contract\ExchangeRate as ExchangeRateContract;

class Dummy implements ExchangeRateContract {
    private const ALLOWED_CURRENCIES = [
        'EUR',
        'INR',
    ];

    public function convert(string $from, string $to): float {
        return 90.00;
    }

    public function getAllowedCurrencies(): array {
        return self::ALLOWED_CURRENCIES;
    }
}
```

---

### Conclusion: Use-Cases for Service Classes

I hope that from the examples above, you get a complete picture of the practice of using it.

But, to re-cap, the primary benefits of Services are:

- **Reusability**: if the Service class method is used in multiple Controllers/Commands
- **Topic Logic Separation**: multiple methods working with the same object/topic/Model, separating that logic from the Controllers
- **Testability**: a few examples showed how easier it becomes to write tests for those Services when their logic is separated
- **Fake/Replacement**: the last example showed that you can create a "dummy" Service class for testing purposes, mimicking the same behavior but not touching the actual data

---

## Service Classes in Laravel: All You Need to Know

### What is a Service Class?

A service class is just a standalone PHP class that holds the business logic. It typically doesn't extend any other class. Usually, it is named with a suffix of `Service` for example `UserService`. Quite often, Service class is created for additional extra logic related to a specific Eloquent model, like `UserService` for a User model. Other cases are about specific functionality "topic" like `PaymentService`.

Below are three typical examples of Services and methods:

```php
namespace App\Services;

class UserService {
    public function store(array $userData): User {
        // Code to Create User and return User.
    }
}
```

```php
namespace App\Services;

class CartService {
    public function getFromCookie() {
        // Get Cart and return it.
    }
}
```

```php
namespace App\Services;

class PaymentService {
    public function charge($amount) {
        // Charge User
    }
}
```

---

### Why Services and Not Models?

If the Service is related to Eloquent Model, then it's fair to say that you could put all that logic in the Model itself. It's more of a personal preference, but if we are talking about bigger projects, the Model class can become a really big file with 1000+ lines.

In my philosophy, I consider a Model as kind of a "settings class" on top of Eloquent. So it should contain everything related to fields, database tables, relationships, and some attributes with accessors and mutators.

Even the words: compare the word Model to the word Service. If you try to imagine what is Model in real life, it's something static, like a sculpture, and Service means some action.

For example, we have an Order Model which has an Invoice. If we put that extra logic in the Model itself...

**app/Models/Order.php**:

```php
class Order extends Model {
    protected $fillable = ['user_id','details','status'];

    public function invoice(): HasOne {
        return $this->hasOne(Invoice::class);
    }

    public function pushStatus(int $status): void {
        $this->update(['status' => $status]);
        // Maybe some other actions?
    }

    public function createInvoice(): Invoice {
        if ($this->invoice()->exists()) {
            throw new \Exception('Order already has an invoice');
        }

        return DB::transaction(function() {
            $invoice = $this->invoice()->create();
            $this->pushStatus(2);
            return $invoice;
        });
    }
}
```

In the controller it could be something like the below:

**app/Http/Controllers/Api/InvoiceController.php**:

```php
class InvoiceController extends Controller {
    public function store(Order $order) {
        try {
            $invoice = $order->createInvoice();
        } catch (\Exception $exception) {
            return response()->json(['error' => $exception->getMessage()], 422);
        }
        return $invoice->invoice_number;
    }
}
```

In this case, it's not much code, but creating an invoice could have more logic, like sending notifications, creating shipment information, etc. Then it means the Model file would grow and grow.

So, it would be better to add this logic into a service:

**app/Services/OrderService.php**:

```php
class OrderService {
    public function pushStatus(Order $order, int $status): void {
        $order->update(['status' => $status]);
        // Maybe some other actions?
    }

    public function createInvoice(Order $order): Invoice {
        if ($order->invoice()->exists()) {
            throw new \Exception('Order already has an invoice');
        }

        return DB::transaction(function() use ($order) {
            $invoice = $order->invoice()->create();
            $this->pushStatus($order, 2);
            return $invoice;
        });
    }
}
```

And then in the controller:

**app/Http/Controllers/Api/InvoiceController.php**:

```php
class InvoiceController extends Controller {
    public function store(Order $order, OrderService $orderService) {
        try {
            $invoice = $orderService->createInvoice($order);
        } catch (\Exception $exception) {
            return response()->json(['error' => $exception->getMessage()], 422);
        }
        return $invoice->invoice_number;
    }
}
```

---

### Why not Repositories?

Historically, Repository pattern has been used in Laravel to create the methods of manipulating data on top of Eloquent Model, with the idea that Some Repository could be replaced easily with Another Repository in the future. But it makes much more sense when you use programming languages or frameworks that don't have an Eloquent ORM mechanism.

In the case of Laravel, Eloquent itself is the layer between the Controller and Database, so it kinda acts as Repository Pattern already. Instead of `SELECT * FROM USERS;` you write `User::all();`.

That's why adding a Repository as another layer on top of already a repository-like layer doesn't make much sense, in my opinion, and doesn't give many benefits.

---

### How to Create a Service Class

There is no `php artisan make:service` command, you have to do it manually. Usually, services are put into the `app/Services` directory, so first you would need to create the Services directory inside app and then manually create your service PHP class.

---

### How to Call Service Classes from Controllers

I will show you two ways. We can use Service classes with or without dependency injection. Let's say we have a `UserService` with a store method.

```php
namespace App\Services;

class UserService {
    public function store(array $userData): User {
        // Code to Create User and return User.
    }
}
```

In the controller, we have a `store()` method which is called after pressing submit button in the form. First, let's look at how we would use it without dependency injection. We just create an object class wherever we need it, using `new` keyword and call the `store()` method.

```php
class UserController extends Controller {
    public function store(UserStoreRequest $request) {
        (new UserService())->store($request->validated());
        return redirect()->route('users.index');
    }
}
```

If you have more actions in that Service to be called, you can use a variable:

```php
class UserController extends Controller {
    public function store(UserStoreRequest $request) {
        $userService = new UserService();
        $userService->store($request->validated());
        $userService->sendGreetingsEmail($request->email);
        // ... $userService->whateverElse();

        return redirect()->route('users.index');
    }
}
```

Now, with dependency injection, Laravel can auto-create our Service object in Controllers, it's also called "auto-resolving". In the `store()` method, we pass `UserService` as an argument, providing its type. The controller would look like this:

```php
class UserController extends Controller {
    public function store(UserStoreRequest $request, UserService $userService) {
        $userService->store($request->validated());
        return redirect()->route('users.index');
    }
}
```

In my opinion, it's clearer because the body of the method remains shorter and more readable, without initializations of the classes.

---

### Tip: Services Should Not Work with Global Values

Generally, Service class and its methods are kind of like a "black box": you input some parameters from controller, service methods do some job, and return the result to controller.

In other words, Service shouldn't "know" about any global things like Auth, Session, Request URL, etc. Also, it shouldn't return the response to the browser. Controller is called a Controller for a reason, it needs to control the output.

For example, the below code in service should throw an exception instead of aborting:

```php
class VoteService {
    public function store($question_id, $value): Vote {
        $question = Question::find($question_id);
        abort_if(
            $question->user_id == auth()->id(),
            500,
            'The user is not allowed to vote to your question'
        );
        // ...
    }
}
```

And then that exception may be caught in the controller or in the general exception handler of Laravel. So it could look like this:

```php
class VoteService {
    public function store($question_id, $value): Vote {
        $question = Question::find($question_id);
        if ($question->user_id == auth()->id()) {
            throw new \Exception('The user is not allowed to vote to your question');
        }
        // ...
    }
}
```

And then we catch the exception in the controller:

```php
class VoteController extends Controller {
    public function voice(StoreVoteController $request, VoteService $service) {
        try {
            $vote = $service->store($request->input('question_id'), $request->input('value'));
        } catch (\Exception $e) {
            abort(500, $e->getMessage());
        }
        // ...
    }
}
```

Another non-ideal thing in this example: Service uses the `auth()` global helper. But as I said earlier, Service is a black box and it shouldn't know anything about the whole Laravel project, global variables, users, session, etc. So here we should pass ID as a parameter.

```php
class VoteService {
    public function store($question_id, $value, $user_id): Vote {
        $question = Question::find($question_id);
        if ($question->user_id == $user_id) {
            throw new \Exception('The user is not allowed to vote to your question');
        }
        // ...
    }
}

class VoteController extends Controller {
    public function voice(StoreVoteController $request, VoteService $service) {
        try {
            $vote = $service->store($request->input('question_id'), $request->input('value'), auth()->id());
        } catch (\Exception $e) {
            abort(500, $e->getMessage());
        }
        // ...
    }
}
```

---

### Tip: Services should be Reusable

Services can be called not from Controller necessarily. It could be called in an Artisan command or a Unit Test. Let's say we have a `CurrencyService` which converts currency.

```php
class CurrencyService {
    const RATES = [
        'usd' => [
            'eur' => 0.98
        ]
    ];

    public function convert(float $amount, string $currencyFrom, string $currencyTo): float {
        $rate = self::RATES[$currencyFrom][$currencyTo] ?? 0;
        return round($amount * $rate, 2);
    }
}
```

It can be easily unit tested, without touching the DB or simulating the browser/API request. We can just call the method, pass some input and check the output result.

```php
class CurrencyTest extends TestCase {
    public function test_convert_usd_to_eur(): void {
        $priceUSD = 100;
        $this->assertEquals(98, (new CurrencyService())->convert($priceUSD, 'usd', 'eur'));
    }

    public function test_convert_gbp_to_eur(): void {
        $priceUSD = 100;
        $this->assertEquals(0, (new CurrencyService())->convert($priceUSD, 'gbp', 'eur'));
    }
}
```

---

## DTO: Value Objects and Data (Transfer) Objects in Laravel

Historically, PHP has been a loosely typed language, with auto-converting between strings/integers and potential magic or bugs because of that. Slowly, the language itself evolved with type-hinting and return types, but also more people started to create their own object types, to define their object rules for minimizing bugs. These are called VALUE OBJECTS, and in this article, we'll cover when/how to use them.

---

### When/Why You Need a Value Object?

A quick answer would be this: you need to define the rules for the variable behavior, so if those rules are broken, PHP would throw an exception. General string/integer/boolean variable types are often too broad to define a real-life complex business logic of the applications.

I really recommend watching the talk by Kai Sassnowski at the recent Laracon Online, where he presented three real-life examples of creating specific classes instead of integer/float/string variables.

In summary, those examples are:

- Parameter `$seconds` is not just an integer, it's a positive integer, so it's an object of class `Duration` that implements the validation of positive number;
- Parameter `$discount` is not just a float, it's a float between 0.01 and 1, so it's an object of class `Discount` that implements the necessary validation;
- Parameter `$deviceID` is not just a string UUID, it's a device with its unique validation rules, so it's an object of class `DeviceID` with the validation.

So, instead of this:

```php
public function wait(int $seconds): void {
    //...
}
```

You should do this:

```php
class Duration {
    public function __construct(public readonly int $seconds) {
        if ($seconds < 0) {
            throw new InvalidArgumentException();
        }
    }

    public static function seconds(int $seconds): self {
        return new self($seconds);
    }
}

// Then, when we use the Duration class:
public function wait(Duration $duration): void {
    //...
}

// Then, we can call it like this:
wait(Duration::seconds(5)); // will work ok
wait(-5); // PHP will give TYPE error
wait(Duration::seconds(-5)); // will throw our exception
```

At first glance, these may look like over-complicating things. But if you create a function that may be used by another developer in the future (yes, including yourself), you need to make sure that parameters are passed according to the business logic rules. If someone tries to violate those rules, intentionally or accidentally, the application should throw an exception.

In Kai's own words, "I like when tools yell at me when I'm making mistakes". Other examples of such statements can be:

- Money is not just an integer: it's an object with an amount, rounding precision, and currency
- Date is not just a string: it's an object with date, format, and timezone
- Person's Name is not just a string: it's an object with a first name, middle name, and last name

So, if we want to validate these values, we can of course validate them in our application code manually, with typical Laravel validation rules, or, a more strict and systemized approach would be those Value Objects classes which would contain the validation inside themselves.

The term "value object" itself is not from Laravel or PHP. You can read about its philosophy in this article by Martin Fowler.

---

### There's No Such Thing as $data

Another reason to have more strict Value Objects is when you're dealing with a more complex structure like an unstructured array. Have you ever seen such code?

```php
public function import($data) {
    //... importing some data from somewhere
}
```

Well, two obvious things are wrong here:

1. Naming of the variable `$data`: it should be something like `$transactions` or `$users` instead
2. Variable type: is it an array? A comma-separated string? Some object?

A more readable way:

```php
public function import(array $transactions) {
    //...
}
```

But even then, the array doesn't give us much information about what could be inside of that array, and what should we pass as a parameter.

Especially dealing with the import/export of CSV data, it's very easy to miss some columns, or even interchange the columns, causing all sorts of bugs.

So, similarly, like the examples above, we could introduce something like class `ImportTransactionData` or a single class `ImportTransaction` and define the structure in there.

For more strict validation and better readability of the code in the future, Value Objects are essential.

Also, Martin Joo has pointed out two more side-benefits of Value Objects, in his post Domain-Driven Design with Laravel - Value Objects:

- Everything is type-hinted. No more `getProduct($data)` where you don't know what's gonna happen
- Auto-completion. Your IDE knows that there is a `startDate` property of type `StartDate` on the `DateFilter` class.

---

### Creating Value Objects and Laravel Custom Casting

If you have a Value Object class, your next task is to create the object from database data, right? Laravel makes it easy for you, with Custom Casts.

Generally, Casting in Laravel means auto-transforming the Eloquent field to some object type, like Carbon with Timestamp fields. Another example is Money, I have a separate long article on how to deal with Money data in Laravel.

In the official docs, you can find a separate section, specific to Value Object Casting.

Here's the example from there, showing the `Address` Value Object:

**app/Casts/Address.php**:

```php
namespace App\Casts;

use App\ValueObjects\Address as AddressValueObject;
use Illuminate\Contracts\Database\Eloquent\CastsAttributes;
use InvalidArgumentException;

class Address implements CastsAttributes {
    public function get($model, $key, $value, $attributes) {
        return new AddressValueObject(
            $attributes['address_line_one'],
            $attributes['address_line_two']
        );
    }

    public function set($model, $key, $value, $attributes) {
        if (! $value instanceof AddressValueObject) {
            throw new InvalidArgumentException('The given value is not an Address instance.');
        }

        return [
            'address_line_one' => $value->lineOne,
            'address_line_two' => $value->lineTwo,
        ];
    }
}
```

Then we cast to it automatically, in the User Model:

```php
use App\Casts\Address;

class User extends Authenticatable {
    protected $casts = [
        'address' => Address::class
    ];
}
```

This example doesn't cover what's inside of the Value Object class, so let's try to construct it ourselves.

**app/ValueObjects/Address.php**:

```php
class Address {
    public function __construct(public string $lineOne, public string $lineTwo) {
        if ($lineOne == '') {
            throw new InvalidArgumentException();
        }
        // ... maybe some more validation or logic
    }
}
```

A few more examples can be found in a package by Michael Rubel, called laravel-value-objects. I particularly like the practical usage of a FullName Value Object from that package:

```php
$name = new FullName(' Taylor Otwell ');
$name = FullName::make(' Taylor Otwell ');
$name = FullName::from(' Taylor Otwell ');

$name->value(); // 'Taylor Otwell'

$name->fullName(); // 'Taylor Otwell'
$name->firstName(); // 'Taylor'
$name->lastName(); // 'Otwell'

$name = 'Richard Le Poidevin';

$fullName = new FullName($name, limit: 2);

$fullName->toArray();

// array:3 [
//     "fullName" => "Richard Le Poidevin"
//     "firstName" => "Richard"
//     "lastName" => "Le Poidevin"
// ]
```

---

### What About Data Objects? Data Transfer Objects?

There are a few more similar terms like DTO (Data Transfer Objects), and also a well-known Spatie package called Laravel Data, so are those the same or not? Yes, and no. I know, it's confusing.

You see, all those are "objects", but their structure depends on what you want to do with those objects. Mostly, I've seen people use them for these different purposes:

- **Value Objects**: to define the value structure and ensure/validate that it's correct
- **Data Objects**: to reuse the structure, to avoid repeating it a few times in the code
- **Data Transfer Objects**: to ensure the convenient transferring of the data between sub-systems or applications, like CSV import/export

Again, the keyword here is mostly. You can find those terms online quite interchangeable and misused.

To make this matter even more confusing, Spatie themselves had a package called `data-transfer-object` and archived it in favor of their new package `laravel-data`.

---

### Data Objects: Laravel Data by Spatie

The main benefit of the Laravel Data package is to define the Object structure once, to be re-used in many places in your Laravel application, to avoid duplication.

Places like:

- Form Request Validation
- API Resources
- Transforming to front-end

Imagine you have this Controller method:

```php
public function update(UpdateContactRequest $request, Contact $contact) {
    $contact->update($request->validated());
    return back();
}
```

And this Form Request class:

```php
class UpdateContactRequest extends FormRequest {
    public function rules() {
        return [
            'name' => ['required'],
            'email' => ['required', 'email'],
            'address' => ['required'],
            'postal' => ['required'],
            'city' => ['required'],
        ];
    }
}
```

Also, you have an API endpoint that needs to return the data with API Resource:

```php
// API Controller:
public function index() {
    return ContactResource::collection(Contact::all());
}

public function show(Contact $contact) {
    return new ContactResource($contact);
}
```

API Resource:

```php
class ContactResource extends JsonResource {
    public function toArray($request) {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'address' => $this->address,
            'postal' => $this->postal,
            'city' => $this->city,
        ];
    }
}
```

These are different methods but they are working with the same Eloquent model fields, aren't they? So that's where the `laravel-data` package comes in. You create a new PHP class, like this:

**app/Data/ContactData.php**:

```php
namespace App\Data;

use Spatie\LaravelData\Data;

class ContactData extends Data {
    public function __construct(
        public int $id,
        public string $name,
        public string $email,
        public string $address,
        public string $postal,
        public string $city,
    ) {}

    public function rules() {
        return [
            'name' => ['required'],
            'email' => ['required', 'email'],
            'address' => ['required'],
            'postal' => ['required'],
            'city' => ['required'],
        ];
    }
}
```

And then, you can replace both Form Request and API Resource classes, with this new ContactData class:

```php
// Web Controller:
public function update(ContactData $data, Contact $contact) {
    $contact->update($data->toArray());
    return back();
}

// API Controller:
public function index() {
    return ContactData::collection(Contact::all());
}

public function show(Contact $contact) {
    return ContactData::from($contact);
}
```

And this is just one simple example of what the `laravel-data` package offers, I suggest you read its full documentation.

---

### Conclusion: No Strings Should Be Attached

If you work with bigger projects and more complex structures in your database, you will inevitably come to the need for something like Value Objects, whether you will build some functionality yourself, or use one of the features/tools described in this article. The main goal here is to manage the data and not let the invalid data slip through. Good luck with that!

---

## Laravel String Helpers: 16 Open-Source Examples

Laravel has a lot of valuable helper functions. This post will show 16 examples of string helpers and how they are used in real projects.

---

### Notice: String Syntax Changes

Before we begin, a little notice: you may find different variants of the same String functions, so you would understand the differences, here's what were added in Laravel lately.

- In Laravel 7, they added Fluent String Operations. You may create a fluent `Illuminate\Support\Stringable` object using the `Str::of()` method.
- In Laravel 9, they added a new `str()` helper. The `str()` function is shorter and equivalent to the `Str::of()` method, which returns the `Illuminate\Support\Stringable`.

---

### 1. Str::slug()

The easiest way to create a slug from a given string without using any external packages is the `Str::slug()` helper.

An example is from an open-source platform BookStackApp:

```php
use Illuminate\Support\Str;

class ImageStorage {
    //...

    public function cleanImageFileName(string $name): string {
        $name = str_replace(' ', '-', $name);
        $nameParts = explode('.', $name);
        $extension = array_pop($nameParts);
        $name = implode('-', $nameParts);
        $name = Str::slug($name);

        if (strlen($name) === 0) {
            $name = Str::random(10);
        }

        return $name . '.' . $extension;
    }
    // ...
}
```

---

### 2. Str::title()

Create a title from a string where the first letter of every word starts with a capital letter using `Str::title()` helper.

An example is from an open-source platform BookStackApp:

```blade
<h1 class="list-heading">{{ Str::title(trans('auth.log_in')) }}</h1>
```

---

### 3. Str::startsWith()

If you need to check whether a string starts with a given value, the `Str::startsWith()` helper is just for that.

An example is from an open-source project Pterodactyl:

```php
use Illuminate\Support\Str;

class ActivityLogged extends Event {
    // ...

    public function isServerEvent(): bool {
        return Str::startsWith($this->model->event, 'server:');
    }
    // ...
}
```

---

### 4. Str::endsWith()

Opposite to the `Str::startsWith()`, the `Str::endsWith()` helper checks if a given string ends with a provided value.

An example is from an open-source project creater:

```php
use Illuminate\Support\Str;

class PathToZip implements Rule {
    // ...

    public function passes($attribute, $value) {
        return Str::endsWith($value, '.zip');
    }
}
```

---

### 5. Str::before() and basename()

The `Str::before()` helper returns everything from a string before a given value. An example is from an open-source project creator. The `basename()` will return a full filename with an extension, and from the `Str::before()`, everything before `.blade.php` will be returned.

```php
use Illuminate\Support\Str;

class Invoice extends Model implements HasMedia {
    //...

    public static function invoiceTemplates() {
        $templates = Storage::disk('views')->files('/app/pdf/invoice');
        $invoiceTemplates = [];

        foreach ($templates as $key => $template) {
            $templateName = Str::before(basename($template), '.blade.php');
            $invoiceTemplates[$key]['name'] = $templateName;
            $invoiceTemplates[$key]['path'] = asset('img/PDF/' . $templateName . '.png');
        }

        return $invoiceTemplates;
    }
    //...
}
```

---

### 6. Str::kebab()

The `Str::kebab()` helper converts a string to a kebab-case.

An example is from an open-source project akauting:

```php
use Illuminate\Support\Str;

trait Sources {
    //...

    public function getSourceAlias() {
        $prefix = '';

        $namespaces = explode('\\', get_class($this));

        if (empty($namespaces[0]) || (empty($namespaces[1]))) {
            return $prefix;
        }

        if ($namespaces[0] != 'Modules') {
            return 'core';
        }

        $prefix = Str::kebab($namespaces[1]);

        return $prefix;
    }
}
```

---

### 7. Str::snake()

The `Str::snake()` helper converts a string to snake_case.

An example is from an open-source project akauting:

```php
use Illuminate\Support\Str;

abstract class Export implements FromCollection, HasLocalePreference, ShouldAutoSize, ShouldQueue {
    //...

    public function title(): string {
        return Str::snake((new ReflectionClass($this))->getShortName());
    }
    //...
}
```

---

### 8. Str::plural()

The `Str::plural()` helper is a handy method for converting a singular word to its plural form.

An example is from an open-source project laravel.io:

```blade
<span class="text-gray-700">
    {{ $member->solutions_count }} {{ Str::plural('Solution', $member->solutions_count) }}
</span>
```

---

### 9. Str::random()

A handy helper `Str::random()` to generate a random string with a specified length.

An example is from an open-source page frek.dev:

```php
use Illuminate\Support\Str;

class Post extends Model implements Feedable, HasMedia, Slugable {
    //...

    public static function booted() {
        static::creating(function (Post $post) {
            $post->preview_secret = Str::random(10);
        });
        //...
    }
    //...
}
```

---

### 10. Str::of()->contains()

An example of a fluent string syntax with a `contains()` helper to check if a string contains a given value.

An example is from an open-source project pixeled:

```php
use Illuminate\Support\Str;

class HomeController extends Controller {
    public function index() {
        return view('home', [
            'status' => Str::of($request->get('status'))->contains('success')
        ]);
    }
}
```

---

### 11. Str::of()->explode()->last()

An example of a fluent string syntax where a string is using `explode()` method is exploded by a given delimiter. The `explode()` returns a collection to which the `last()` method is used to receive only the last item as a result.

An example is from an open-source project pixelfed:

```php
use Illuminate\Support\Str;

class AvatarService {
    // ...

    public static function cleanup($avatar, $confirm = false) {
        // ...
        $curFile = Str::of($avatar->cdn_url)->explode('/')->last();
        $files = $files->filter(function($f) use($curFile) {
            return !$curFile || !str_ends_with($f, $curFile);
        })->each(function($name) use($disk) {
            $disk->delete($name);
        });
        return;
    }
}
```

---

### 12. Str::limit()

The `Str::limit()` is helpful to create, for example, excerpts from a string by a given length.

An example is from an open-source project laravel.io:

```php
use Illuminate\Support\Str;

final class Reply extends Model implements MentionAble, Spam {
    // ...

    public function excerpt(int $limit = 100): string {
        return Str::limit(strip_tags(md_to_html($this->body())), $limit);
    }
    // ...
}
```

---

### 13. Str::replaceLast()

The `Str::replaceLast()` replaces the last provided value in a string with a given new value.

An example is from an open-source page spatie.be:

```php
use Illuminate\Support\Str;

class DisplayablePrice {
    //...

    public function formattedPrice(): string {
        $amount = number_format($this->priceInCents / 100, 2, '.', '');
        $amount = Str::replaceLast('.00', '.-', $amount);
        return "{$this->currencySymbol} {$amount}";
    }
}
```

---

### 14. Str::of()->after()->before()->toString()

An example of a fluent string syntax where `after()`, `before()`, and `toString()` methods are chained.

An example is from an open-source page spatie.be:

```php
use Illuminate\Support\Str;

class MusicController {
    public function __invoke(): View {
        $playlists = Playlist::query()->get()->sortByDesc(
            // Take number from "#123: The Playlist Title"
            fn (Playlist $playlist) => (int) Str::of($playlist->name)
                ->after('#')
                ->before(':')
                ->toString()
        );
        return view('front.pages.blog.music', ['playlists' => $playlists]);
    }
}
```

---

### 15. str()->camel()->kebab()

An example of a `str()` helper usage with `camel()` and `kebab()` methods chained.

An example is from an open-source package filament/tables:

```blade
<x-filament-tables::cell
    :wire:key="$this->getId() . '.table.record.' . $recordKey . '.column.' . $column->getName()"
    :attributes="
        \Filament\Support\prepare_inherited_attributes($column->getExtraCellAttributeBag())
        ->class([
            'fi-table-cell-' . str($column->getName())->camel()->kebab(),
            $getHiddenClasses($column),
        ])
    "
>
```

---

### 16. str()->before()->kebab()->replace()->ucfirst()

An example of a `str()` helper usage with `before()`, `kebab()`, `replace()`, and `ucfirst()` methods chained to generate a label.

An example is from an open-source package filament/forms:

```php
class Select extends Field implements Contracts\HasAffixActions, Contracts\HasNestedRecursiveValidation {
    // ...

    public function getLabel(): string | Htmlable | null {
        if ($this->label === null && $this->hasRelationship()) {
            $label = (string) str($this->getRelationshipName())
                ->before('.')
                ->kebab()
                ->replace(['-', '_'], ' ')
                ->ucfirst();

            return ($this->shouldTranslateLabel) ? __($label) : $label;
        }

        return parent::getLabel();
    }
    // ...
}
```

---

## 20 MySQL Functions Examples from Laravel Projects

Laravel developers are used to Eloquent for DB operations but often need raw SQL queries to achieve their goals. In this tutorial, we gathered 20 open-source examples of Laravel projects that use MySQL-specific functions.

We grouped the functions into five sections:

- Math Functions
- Functions for Conditions
- Functions for Date/Time
- Functions for Strings
- Functions for JSON

Remember that these are MySQL functions, so if you plan to use another DB engine like SQLite or PostgreSQL, check their docs to see if the corresponding methods exist.

---

### 1. SUM()

```php
$stats = $this->getBuilder()->select(
    $this->getBuilder()->raw('IFNULL(SUM(servers.memory), 0) as sum_memory, IFNULL(SUM(servers.disk), 0) as sum_disk')
)->join('servers', 'servers.node_id', '=', 'nodes.id')
->where('node_id', $node->id)
->first();
```

Source: <https://github.com/pterodactyl/panel/blob/1.0-develop/app/Repositories/Eloquent/NodeRepository.php#L57>

---

### 2. AVG() with ROUND()

```php
private function metrics(Server $server, Carbon $fromDate, Carbon $toDate, ?Expression $interval = null): Collection {
    return DB::table('metrics')
        ->where('server_id', $server->id)
        ->whereBetween('created_at', [$fromDate->format('Y-m-d H:i:s'), $toDate->format('Y-m-d H:i:s')])
        ->select([
            DB::raw('created_at as date'),
            DB::raw('ROUND(AVG(load), 2) as load'),
            DB::raw('ROUND(AVG(memory_total), 2) as memory_total'),
            DB::raw('ROUND(AVG(memory_used), 2) as memory_used'),
            DB::raw('ROUND(AVG(memory_free), 2) as memory_free'),
            DB::raw('ROUND(AVG(disk_total), 2) as disk_total'),
            DB::raw('ROUND(AVG(disk_used), 2) as disk_used'),
            DB::raw('ROUND(AVG(disk_free), 2) as disk_free'),
            $interval,
        ])
        ->groupByRaw('date_interval')
        ->orderBy('date_interval')
        ->get()
        ->map(function ($item) {
            $item->date = Carbon::parse($item->date)->format('Y-m-d H:i');
        });
}
```

Source: <https://github.com/vitodeploy/vito/blob/2.x/app/Actions/Monitoring/GetMetrics.php#L48>

---

### 3. COUNT()

```php
public static function getTopCountries(): Collection {
    return Postcard::query()
        ->select(['country', DB::raw('COUNT(country) as postcard_count')])
        ->groupBy('country')
        ->orderByDesc('postcard_count')
        ->take(3)
        ->get()
        ->map(function (Postcard $postcard) {
            return [
                'name' => $postcard->country,
                'postcard_count' => $postcard->postcard_count,
            ];
        });
}
```

Source: <https://github.com/spatie/spatie.be/blob/main/app/Models/Postcard.php#L62>

---

### 4. MAX()

```php
public function scopeWithLastActivityAt(Builder $query) {
    $query->addSelect(['activities.created_at as last_activity_at'])
        ->leftJoinSub(function ($query) {
            $query->from('activities')
                ->select('user_id')
                ->selectRaw('max(created_at) as created_at')
                ->groupBy('user_id');
        }, 'activities', 'users.id', '=', 'activities.user_id');
}
```

Source: <https://github.com/BookStackApp/BookStack/blob/development/app/Users/Models/User.php#L301>

---

### 5. IF()

```php
$query = Tag::query()
    ->select([
        'name',
        ($searchTerm || $nameFilter) ? 'value' : DB::raw('COUNT(distinct value) as `values`'),
        DB::raw('COUNT(id) as usages'),
        DB::raw('SUM(IF(entity_type = \'page\', 1, 0)) as page_count'),
        DB::raw('SUM(IF(entity_type = \'chapter\', 1, 0)) as chapter_count'),
        DB::raw('SUM(IF(entity_type = \'book\', 1, 0)) as book_count'),
        DB::raw('SUM(IF(entity_type = \'bookshelf\', 1, 0)) as shelf_count'),
    ])
    ->orderBy($sort, $listOptions->getOrder())
    ->whereHas('entity');
```

Source: <https://github.com/BookStackApp/BookStack/blob/development/app/Activity/TagRepo.php#L36>

---

### 6. IFNULL()

The same example as for the SUM() above, but this time used to emphasize the conditional IFNULL() function.

```php
$stats = $this->getBuilder()->select(
    $this->getBuilder()->raw('IFNULL(SUM(servers.memory), 0) as sum_memory, IFNULL(SUM(servers.disk), 0) as sum_disk')
)->join('servers', 'servers.node_id', '=', 'nodes.id')
->where('node_id', $node->id)
->first();
```

Source: <https://github.com/pterodactyl/panel/blob/1.0-develop/app/Repositories/Eloquent/NodeRepository.php#L57>

---

### 7. CASE WHEN ELSE

```php
$data = DB::table('purchases')
    ->select([
        DB::raw("
            CASE
                WHEN products.title = purchasables.title THEN purchasables.title
                ELSE CONCAT(products.title, ': ', purchasables.title)
            END as title
        "),
        DB::raw("date_format(purchases.created_at, '$intervalFormat') as day"),
        DB::raw('sum(quantity) as count'),
    ])
    ->where('earnings', '>', '0')
    ->join('purchasables', 'purchasables.id', '=', 'purchases.purchasable_id')
    ->join('products', 'products.id', '=', 'purchasables.product_id')
    ->where('purchases.created_at', '>=', now()->subMonth())
    ->groupByRaw("title, day")
    ->get();
```

Source: <https://github.com/spatie/spatie.be/blob/main/app/Filament/Widgets/Purchases/PurchasesPerPurchasablePerDayWidget.php#L21>

```php
$query = Photo::query()
    ->where('user_id', '!=', 5292) // temp
    ->with([
        'user:id,name,username,show_username_maps,show_name_maps,settings',
        'user.team:is_trusted',
        'team:id,name',
        'customTags:photo_id,tag',
        'adminVerificationLog.admin' => function ($q) {
            // ...
        }
    ]);
```

Source: <https://github.com/OpenLitterMap/openlittermapweb/blob/master/app/Http/Controllers/GlobalMap/GlobalMapController.php#L82>

```php
$meta = Auth::user()->movies()->toBase()
    ->selectRaw("count(case when watched_status is not null then 1 end) as watched")
    ->selectRaw("count(case when watched_status is null then 1 end) as unwatched")
    ->selectRaw("count(case when downloaded_status is not null then 1 end) as downloaded")
    ->selectRaw("count(case when downloaded_status is null then 1 end) as notDownloaded")
    ->selectRaw("count(case when my_rating < 34 then 1 end) as lowPreferred")
    ->selectRaw("count(case when my_rating between 34 and 66 then 1 end) as mediumPreferred")
    ->selectRaw("count(case when my_rating > 66 then 1 end) as highPreferred")
    ->selectRaw("count(1) as 'all'")
    ->first();
```

Source: <https://github.com/LakshanMadushanka/movieshark/blob/main/app/Http/Controllers/Front/DashboardController.php#L23>

---

### 8. COALESCE()

```php
$this->comments = $this->item->comments()
    ->withWhereHas('user:id,name,email')
    ->orderByRaw('COALESCE(parent_id, id), parent_id IS NOT NULL, id')
    ->when(!auth()->user()->hasAdminAccess(), fn ($query) => $query->where('private', false))
    ->get()
    ->mapToGroups(function ($comment) {
        return [(int)$comment->parent_id => $comment];
    });
```

Source: <https://github.com/ploi/roadmap/blob/main/app/Livewire/Item/Comments.php#L118>

```php
return $query->orderByRaw('COALESCE(actual_start_time, scheduled_start_time) DESC');
```

Source: <https://github.com/christophrumpel/larastreamers/blob/main/app/Models/Stream.php#L146>

---

### 9. DATE() / YEAR() / MONTH()

```php
if ($this->properties->period == 'today') {
    $spent = $pending::query()
        ->where('space_id', session('space_id'))
        ->whereRaw('DATE(happened_on) = ?', [date('Y-m-d')])
        ->sum('amount');
}

if ($this->properties->period == 'this_week') {
    $monday = date('Y-m-d', strtotime('monday this week'));
    $sunday = date('Y-m-d', strtotime('sunday this week'));

    $spent = $pending::query()
        ->where('space_id', session('space_id'))
        ->whereRaw('DATE(happened_on) >= ? AND DATE(happened_on) <= ?', [$monday, $sunday])
        ->sum('amount');
}

if ($this->properties->period == 'this_month') {
    $spent = $pending::query()
        ->where('space_id', session('space_id'))
        ->whereRaw('YEAR(happened_on) = ? AND MONTH(happened_on) = ?', [date('Y'), date('n')])
        ->sum('amount');
}
```

---

### 10. DATEDIFF()

```php
if (request()->input('expired_quotes.in') == 1) {
    $this->addFilter('expired_quotes', DB::raw('DATEDIFF(NOW(), ' . $tablePrefix . 'quotes.expired_at) > 0'));
} else {
    $this->addFilter('expired_quotes', DB::raw('DATEDIFF(NOW(), ' . $tablePrefix . 'quotes.expired_at) < 0'));
}
```

Source: <https://github.com/krayin/laravel-crm/blob/master/packages/Webkul/Admin/src/DataGrids/Quote/QuoteDataGrid.php#L50>

---

### 11. DATE_FORMAT()

```php
$query = Transaction::query()
    ->whereHas('brand', function ($query) use($brandId) {
        return $query->where('id', $brandId);
    })
    ->select(DB::raw("date_format(created_at, '%Y-%m') as label, SUM(transactions.amount) as value"))
    ->groupBy(DB::raw("label"))
    ->orderBy("label");

if($rangeData) {
    $query->whereBetween('transactions.created_at', [
        $rangeData->start(),
        $rangeData->end()
    ]);
}

return $query->get();
```

Source: <https://github.com/hisabi-app/hisabi/blob/main/app/GraphQL/Queries/TotalPerBrandTrend.php#L45>

```php
$moviesHistory = Auth::user()->movies()->filter()->toBase()
    ->select(DB::raw("date_format(movies.created_at, '%m') as month, COUNT(*) as total"))
    ->whereBetween('movies.created_at', [
        $startDate,
        $endDate,
    ])
    ->groupBy('month')
    ->orderBy('month')
    ->get();
```

Source: <https://github.com/Lakshan-Madushanka/movieshark/blob/main/app/Http/Controllers/Front/DashboardController.php#L37>

---

### 12. LOWER(REPLACE())

```php
DB::table('roles')->update([
    'name' => DB::raw("lower(replace(`display_name`, ' ', '_'))"),
]);
```

Source: <https://github.com/BookStackApp/BookStack/blob/development/database/migrations/2020_08_04_131052_remove_role_name_field.php>

---

### 13. CONCAT()

The same example as used above for CASE WHEN ELSE just this time emphasizing the CONCAT() function.

```php
$data = DB::table('purchases')
    ->select([
        DB::raw("
            CASE
                WHEN products.title = purchasables.title THEN purchasables.title
                ELSE CONCAT(products.title, ': ', purchasables.title)
            END as title
        "),
        DB::raw("date_format(purchases.created_at, '$intervalFormat') as day"),
        DB::raw('sum(quantity) as count'),
    ])
    ->where('earnings', '>', '0')
    ->join('purchasables', 'purchasables.id', '=', 'purchases.purchasable_id')
    ->join('products', 'products.id', '=', 'purchasables.product_id')
    ->where('purchases.created_at', '>=', now()->subMonth())
    ->groupByRaw("title, day")
    ->get();
```

Source: <https://github.com/spatie/spatie.be/blob/main/app/Filament/Widgets/Purchases/PurchasesPerPurchasablePerDayWidget.php#L21>

---

### 14. LOCATE()

```php
$this->ingredients = Ingredient::where('name', 'like', '%.' . $this->query . '%')
    ->orderByRaw('LOCATE(\'' . $this->query . '\', name)')
    ->take(4)
    ->get()
    ->toArray();
```

Source: <https://github.com/justinByrne/Mealing/blob/main/app/Http/Livewire/Recipes/Create.php#L119>

---

### 15. LENGTH()

```php
$accounts = $this->accountService->getAccountBalances($startDate, $endDate)
    ->orderByRaw('LENGTH(code), code')
    ->get();
```

Source: <https://github.com/andrewdwallo/erpsaas/blob/3.x/app/Services/ReportService.php#L50>

---

### 16. FIELD()

```php
return $query->when($vacancy->emigrate, function($query) use ($vacancy) {
    return $query->orderByRaw('FIELD(`users`.`country`, ?) DESC', [$vacancy->country]);
});
```

Source: <https://github.com/caneara/lumeno/blob/main/app/Search/Sorters/EmigrationSorter.php#L18>

---

### 17. REGEXP()

```php
if ($this->letter == '#') {
    $query->whereRaw($this->letterIndexColumn() . ' REGEXP \'^[^a-zA-Z]+$\'');
} else {
    $query->whereLike($this->letterIndexColumn(), $this->letter . '%');
}
```

Source: <https://github.com/Kurozora/kurozoraweb/blob/master/app/Livewire/Profile/Library/Game/Index.php#L192>

---

### 18. JSON_REMOVE() with JSON_SET()

```php
DB::table('eggs')->update([
    'config_startup' => DB::raw('JSON_REMOVE(config_startup, \'$.userInteraction\')'),
]);

DB::table('eggs')->update([
    'config_startup' => DB::raw('JSON_SET(config_startup, \'$.userInteraction\', JSON_ARRAY())'),
]);
```

Source: <https://github.com/pterodactyl/panel/blob/1.0-develop/database/migrations/2021_07_12_013420_remove_userinteraction.php#L17>

---

### 19. JSON_UNQUOTE() with JSON_EXTRACT()

```php
$results = Purchase::query()
    ->whereHas('receipt', function (Builder $query): void {
        $query->where('amount', '!=', 0);
    })
    ->select([
        DB::raw('COUNT(*) as count'),
        DB::raw("JSON_UNQUOTE(JSON_EXTRACT(paddle_webhook_payload, '$.payment_method')) as payment_method"),
    ])
    ->where('purchases.created_at', '>=', $startDate)
    ->groupBy('payment_method')
    ->orderByDesc('count')
    ->get();
```

Source: <https://github.com/spatie/spatie.be/blob/main/app/Filament/Widgets/PaymentMethodsWidget.php#L30>

---

## Laravel Database Structure: 11 Mistakes Developers Make

In Laravel projects, a lot of issues come from non-Laravel mistakes, database structure is one of those. In this tutorial, we will cover the most typical mistakes devs make when structuring DB in Laravel. For example, have you ever encountered an issue with fields not being nullable? Or maybe you had problems with relationships being incorrect type?

Don't worry - you are not alone! Let's cover the most typical mistakes and how to solve them.

---

### Mistake 1: Not Using Foreign Keys

When defining the relationships, some developers forget to add foreign key definitions to the database. Let's look at an example:

```php
Schema::create('clients', function (Blueprint $table) {
    $table->id();
    $table->string('first_name');
    // ...
});

Schema::create('orders', function (Blueprint $table) {
    $table->id();
    $table->unsignedBigInteger('client');
    // ...
});
```

As you can see, no `->foreign()` here. This works fine for the most part, but once we have some clients and orders in our system - deleting a client will cause an issue. This issue happened because our database has no idea what to do in that scenario. All it thinks of - is that we have a number in our client column, which is not tied to anything.

You can solve this issue with foreign keys, as this will tell the database to check if the client exists before doing anything with the client_id column. Let's look at an example:

```php
Schema::create('orders', function (Blueprint $table) {
    $table->id();
    $table->unsignedBigInteger('client_id');
    $table->foreign('client_id')->references('id')->on('clients');
    // ...
});
```

Now we will do the same action - attempting to delete our client. This time, our deletion has failed, but our Orders table is still working.

---

### Mistake 2: Incorrect Column Types

Another common issue with Database design is wrong column types, like creating an int field but needing to add floats later on. One specific case is quite common - varchar fields with comma-separated values instead of using relationships.

Let's look at an example:

```php
Schema::create('orders', function (Blueprint $table) {
    $table->id();
    $table->string('client_id');
    //...
});
```

This seems fine, right? Well, it probably is okay until you have something like this:

| id  | client_id | total |
| --- | --------- | ----- |
| 1   | 1,2,5,9   | 673   |
| 2   | 2,3,1,4   | 669   |

What do we have here? We have a list of related IDs in the format of a string. We have seen this used as a way to have one-to-many relationships. For example, we would expect our order to have multiple Clients. But this is different from how it works. This is just a string, and if you try to use it as a relationship:

```php
return $this->belongsToMany(Client::class);
```

You will get an error like this:

```
SQLSTATE[42S02]: Base table or view not found: 1146 Table 'tutorials.client_order' doesn't exist
```

Even if you try to use this as a belongsTo relationship like this:

```php
public function client() {
    return $this->belongsTo(Client::class);
}
```

You will still have an issue where incorrect data will be loaded. As you can see, it tries to find the client with an ID of 1,2,5,9 or 2,3,1,4 and not the actual IDs. This is because Databases treat this as a string and not as a list of IDs.

So what is the better option? Correctly defining this relationship and using a correct column type:

```php
Schema::create('client_order', function (Blueprint $table) {
    $table->foreignId('client_id')->constrained('clients');
    $table->foreignId('order_id')->constrained('orders');
});
```

This helps you avoid common mistakes and also allows you to control your data in a better way.

---

### Mistake 3: Not Using Indexes

Indexing in Databases is often looked at as something that has to be done in massive projects, so they are skipped at the initial step. But what does it really do to our systems?

Let's look at an example:

- We have a Client table with 10,000 records
- We have an Orders table with 1,000,000 records (100 orders per client)
- And we want to load the order count for each of our Clients to display it on our table.

This seems fine, as we can use code like this:

**Migration**:

```php
Schema::create('orders', function (Blueprint $table) {
    $table->id();
    $table->unsignedBigInteger('client_id');
    // ...
});
```

**Controller**:

```php
$clients = Client::withCount('orders')->paginate(50);
```

In this example, we ignored the index on our `client_id` in the orders table. Let's load the page and check the debug bar. Looking closely, it takes 3.87s to load the count! That's A LOT OF TIME to do this kind of operation.

Now let's try to add an Index to our `client_id` column:

```php
Schema::create('orders', function (Blueprint $table) {
    $table->id();
    $table->unsignedBigInteger('client_id');
    $table->index('client_id');
    //...
});
```

And re-run the same code again. As we can see now, this runs in 1.96ms - which is way faster than what we had before. This is because Indexes help us make a map of our data. This helps the database to run faster.

---

### Mistake 4: "Non-Laravel" Table Names for Pivot Tables

Laravel has a particular way to form many-to-many Pivot tables to auto-resolve them. Let's look at an example:

- We have a `clients` table
- We have an `orders` table

What should our Pivot table name be?

- `client_order`
- `order_client`
- `clients_orders`
- `orders_clients`

In this case, Laravel would expect it to be `client_order`, and if we follow that, we can define our relationship like this:

**Client Model**:

```php
public function orders(): BelongsToMany {
    return $this->belongsToMany(Order::class);
}
```

**Order Model**:

```php
public function clients(): BelongsToMany {
    return $this->belongsToMany(Client::class);
}
```

Now, let's do an example where we have a different table name, in this case - `client_orders`. What will happen then? Well, our relationship will break:

```
SQLSTATE[42S02]: Base table or view not found: 1146 Table 'tutorials.client_order' doesn't exist
```

Now, it is not such a big deal at the Database level, but on our Laravel side - we have to add a table name to our relationship:

**Client Model**:

```php
public function orders(): BelongsToMany {
    return $this->belongsToMany(Order::class, 'client_orders');
}
```

**Order Model**:

```php
public function clients(): BelongsToMany {
    return $this->belongsToMany(Client::class, 'client_orders');
}
```

It doesn't seem like a big deal. Still, it is a lot of extra code to write (especially if you have a lot of Models), and it can be easily avoided by following the naming convention.

---

### Mistake 5: Not Using "ON DELETE" Actions

When defining a foreign key - we tend to ignore cascading actions and leave it as it is. But that causes another typical mistake to happen. This mistake happens when we try to delete a User from our database, but this user has some Posts. And since we did not inform our database what it should do once this happens - it just throws an error.

To fix this, we can implement "OnDelete" actions, like cascade:

```php
Schema::create('posts', function (Blueprint $table) {
    $table->id();
    $table->foreignId('author_id')->constrained('users')->cascadeOnDelete();
    //...
});
```

Now, if we attempt to delete a User with Posts, it will also delete all the Posts. This is a handy feature, but you can also use other options:

- `cascadeOnDelete()` - This will delete all related entries once the parent is deleted
- `restrictOnDelete()` - This will throw an error if there are any related entries (this is the default behavior)
- `nullOnDelete()` - This will set all related entries to null once the parent is deleted (this requires the column to be nullable!)

These options handle different scenarios, so you must choose the best one that fits your needs. But remember - always choose one of these options, as it will help you to avoid errors in your system.

**Note on Soft Deletes**: Due to how the database works - the cascading actions will not cover Soft Delete models. Cascading only works with full deletes. So if you have a User with Posts and Soft Delete the User - the Posts will remain there. Soft Delete is a Laravel feature, not a Database feature. So, if you want to delete all related entries, you must do it manually. There's also a package `cascade-soft-deletes` that can help you.

---

### Mistake 6: Not Following DB Normalization

When starting a new database design, following Database Normalization is essential. But what does it mean in practice? What is normal in this case? Let's look at a few common mistakes that should be avoided.

Take a look at this database example. Do you see something wrong with it? If yes - fantastic, you have a good eye! If not, here's the list:

- We have multiple fields containing comma-separated values - These will be hard to work with. For example, if we want to find a product with a specific SKU number - we will have to do a full-text search, which is slow.
- We have supplier information in this table - What happens if the product has more than 1 supplier? We will have to duplicate the product information for each supplier. This will cause a lot of data duplication and make it hard to maintain.
- We have carrier information in this table - If this product has more than one carrier, we must duplicate it. Or add comma-separated values. This could be better.

To normalize this table - we have to perform a few actions, so let's talk about the decisions we had to make:

1. SKU has to become a separate table. This will allow us to have multiple SKUs for a single product with a relationship `hasMany`. We will gain faster filters and more control over our queries.
2. Category has to become a separate table. This will make our life easier to display products that match the same category. Most likely, this should be a `belongsToMany` relationship.
3. Tags should also become a separate `belongsToMany` table. This will allow us to quickly retrieve all products within a specific tag.
4. Prices can either become a separate table or join our SKUs table. This depends on our business logic. Each SKU has a price for simplicity, so we will move them together.
5. Supplier becomes a separate table. This will allow us to have multiple suppliers for a single product. This will also allow us to have a `belongsToMany` relationship, as one supplier can have multiple products, and one product can have multiple suppliers.
6. Supplier phones should also be moved to the suppliers table. They are a pair and should be together.
7. Carrier becomes a separate table. This will allow us to have multiple carriers for a single product. This will also allow us to have a `belongsToMany` relationship, as one carrier can have multiple products, and one product can have multiple carriers.

With all that done, we can work with our data more efficiently. We can now easily find products with specific SKUs, Category, Tag, Supplier, or Carrier. We can also easily find all products with a particular Supplier or Carrier.

This is a lot of flexibility that we gain by following normalization rules. And I'm not even talking about the performance gains you will get - as you will have to do fewer full-text searches!

---

### Mistake 7: Mixing Laravel and DB Timezones

One of the biggest misconceptions about databases is timezones. People think you need to set the timezone in your application, and everything will work. But often, we must remember that having the same settings for our database engine and our Laravel application is mandatory.

Let's look at an example:

- Our database runs on Europe/Vilnius timezone, set in the DB settings
- Our Laravel application runs on UTC timezone, set in the `config/app.php`

Running an update like this:

```sql
update posts set published_at = now() where id = 1
```

And then doing the same with Laravel:

```php
Post::where('id', 12)->update([
    'published_at' => now()
]);
```

Will produce different results. ID 1 has Europe/Vilnius timezone as it was created in the database by running a query there. ID 12 has UTC timezone as it was created by the Laravel application.

This can lead to many issues and things that happen at unexpected times. For example, if this was a notification to be pushed out - we would have 2 different outcomes. Now, if we set the timezone on our application and database to be the same - this will never be an issue.

---

### Mistake 8: No Timestamps or Primary Keys in Pivot Tables

When creating pivot tables, we often skip adding timestamps or primary keys. This is because we think that we don't need them. But there may be cases when it's not true.

Let's look at an example: In our system, we have products and categories. Product has many categories - the typical scenario that looks like this in our database. It works as we would expect. But today, a new requirement came - we need to sort the categories by the time they were attached. And now - we have an issue. We have no idea when these categories were added.

So what can we do here? Well, we can add timestamps to our pivot table:

```php
Schema::create('category_product', function (Blueprint $table) {
    $table->id();
    $table->foreignId('category_id')->constrained();
    $table->foreignId('product_id')->constrained();
    $table->timestamps();
});
```

Now, we can order our categories by the time they are added. This dramatically improves the potential for data access and control in your application.

A similar thing happens with primary keys - they prevent an issue where if you accidentally create a duplicate entry - you won't be able to delete it anymore. Adding a primary key gives your records an identifier and prevents this issue.

**Note**: While it is debatable if you should use timestamps in pivot tables - they solve more problems than they create. So, we recommend using them for all pivot tables. If not for ordering - you still can see when something was attached to something else.

---

### Mistake 9: Not Using Unique Index on the DB Level

Often, we see people using Laravel Form Validation to validate if a field is unique like this:

```php
$request->validate([
    'invoice_number' => ['required', 'unique:invoices'],
]);
```

Why is that? Well - this only protects us from the submission of forms. But what if someone adds the entry directly to the database? The same applies if you create a unique table entry using `Model::create()` - there is no protection.

To solve this, we need to add a unique index to our database:

```php
Schema::create('invoices', function (Blueprint $table) {
    $table->id();
    $table->string('invoice_number')->unique();
    // ...
});
```

Once this is done - it will not matter if the form is submitted or you are trying to insert the data directly into the database - it will always check if the value is unique.

**Note**: This also prevents a race condition where two or more people attempt to simultaneously create the same unique value.

---

### Mistake 10: Forgetting Nullable - Not All Fields Are Required

One mistake that can send you into a giant rabbit hole is forgetting to make fields nullable. We often think that all fields are required, but there are a few cases where this might not be true. Let's look at both of them:

**Case 1: Adding new Relationship**

This happens when we try to add a new foreign key to a table that already has data:

```php
Schema::table('clients', function (Blueprint $table) {
    $table->foreignIdFor(ClientTag::class)->constrained();
});
```

This causes a problem with our old records. As we have data already, the migration will fail because the existing records don't have a value for the new foreign key.

**Case 2: Importing Data**

Another typical case is when you have an import CSV file and a column may be empty:

```php
private function importData(array $row): void {
    Client::create([
        'first_name' => $row['first_name'] ?: null,
        'last_name' => $row['last_name'] ?: null,
    ]);
}
```

Both of these issues can be solved by making our fields nullable:

```php
Schema::create('clients', function (Blueprint $table) {
    $table->id();
    $table->string('first_name')->nullable();
    $table->string('last_name')->nullable();
    $table->timestamps();
});
```

Re-running our import script will now work as expected.

---

### Mistake 11: Storing Empty Strings Instead of Null

Have you ever looked at a database and seen something like this?

| id  | title | content | summary | excerpt | seo_title | seo_description | seo_keywords |
| --- | ----- | ------- | ------- | ------- | --------- | --------------- | ------------ |
| 1   |       |         |         |         |           |                 |              |
| 2   |       |         |         |         |           |                 |              |

And then you visit migrations in the hope of understanding what is going on, but you see this:

```php
Schema::create('posts', function (Blueprint $table) {
    $table->id();
    $table->foreignId('author_id')->constrained('users')->cascadeOnDelete();
    $table->string('title');
    $table->text('content');
    $table->string('summary');
    $table->string('excerpt');
    $table->string('seo_title');
    $table->string('seo_description');
    $table->string('seo_keywords');
    $table->datetime('published_at')->nullable();
    $table->timestamps();
});
```

And you realize that all fields should have values, but none of them do. And while this works - it is not recommended as this often means - you need better database design. It often hides issues within the system, making it harder to use. Solving this is as simple as adding `->nullable()` to your fields.

---

### Mistake 12: Rushing the Database Design

The last mistake we see constantly in forums - rushed database designs. And while this sometimes is unavoidable - it still has repeating patterns:

- Not enough time spent on the planning phase
- Not enough research has been done on the system
- No plans for future development
- Focusing on small things too much (like naming conventions)
- Super complex queries in the system (often with no comments)
- No documentation on the database structure

And so on...

These mistakes do not come from a lack of knowledge. Instead, it all comes from a viewpoint. For example, there is a big difference in choosing a relationship type. You might get away with `belongsTo` today, but tomorrow you might need `belongsToMany`. And if you did not plan for that - you will have to rewrite a lot of code. The same goes for any fields and tables in your database.

Here's what we recommend:

1. Spend more time on the planning phase. This will help you understand the system better. For example, if you are building a CRM system - you should spend time understanding what kind of data you will have and how you will use it.
2. Look at the project UI/description first. This will drive the need for fields and tables. For example, if you are building a custom application - figure out the use cases first and then make the surrounding database.
3. Think about the use cases. Take time to consider what you will need in the future. For example, your users can buy tickets, but what if they want to purchase multiple tickets? Or what if they want to buy tickets for multiple people?
4. Play around with fake queries. This helps you see the flow of data you might have. For example, take the UI page for statistics and try to build a query for it. This will help you understand what feels correct/wrong, and you can adjust from there.
5. Focus on things that matter. This avoids the overhead you might have at an initial stage. For example, if the table is accessed a few times a day - spend less time on it. But if you have a table accessed a lot - spend more time on it.

These are just a few examples, but they all point to the same thing - spend more time planning and playing with pseudo queries to see how things feel.

---

## Eloquent Foreign Keys: 3 Common Mistakes to Avoid

Adding foreign keys can sometimes be tricky. You might get an error message or see that it doesn't work as expected. There are 3 common mistakes that we see developers make when adding foreign keys to their databases:

1. Forgetting to add Constraints
2. Adding new Foreign Keys Without Proper Default Data
3. Allowing to Delete Parent Records when Child Record Exists

Let's see those mistakes and how to fix them!

---

### Mistake 1: Forgetting to add Constraints

Database constraints are a valuable feature we should not ignore. They help us protect from missing related records in our database.

Let's build a basic example here:

**Migration**:

```php
// Create Categories table
Schema::create('categories', function (Blueprint $table) {
    $table->id();
    $table->string('category')->nullable();
    $table->timestamps();
});

// Create a child Questions table with a relationship to the parent Categories table
Schema::create('questions', function (Blueprint $table) {
    $table->id();
    $table->foreignId('category_id');
    $table->longText('question')->nullable();
    $table->longText('answer')->nullable();
    $table->timestamps();
});
```

You might think that we are good to go here. However, we are not. It allows us to create new Questions with a category that doesn't exist:

```php
$question = Question::create([
    'category_id' => 155,
    'question' => 'How to use Laravel?',
    'answer' => 'You can use Laravel by following the documentation',
]);
```

And this will work perfectly fine. Why? Because we don't tell our database to check for the category id. We have 0 categories in our database, but we can still create a new Question with category id 155. It is not good.

Let's fix it!

**Migration**:

```php
// Create a child Questions table with a relationship to the parent Categories table
Schema::create('questions', function (Blueprint $table) {
    $table->id();
    $table->foreignId('category_id')->constrained();
    $table->longText('question')->nullable();
    $table->longText('answer')->nullable();
    $table->timestamps();
});
```

When we try to run the same code of `Question::create()`, we get an error. It prevents us from creating resources linked with something that doesn't exist.

---

### Mistake 2: Adding new Foreign Keys Without Proper Default Data

Adding new relationships can be challenging. We can prevent this in a couple of ways:

Our base migration setup looks like this:

**Migration**:

```php
// Create Categories table
Schema::create('categories', function (Blueprint $table) {
    $table->id();
    $table->string('category')->nullable();
    $table->timestamps();
});
```

Next we'll try to add a new foreign key to our categories to add additional support for "subcategories":

**Migration**:

```php
Schema::table('categories', function (Blueprint $table) {
    $table->foreignId('category_id')->constrained();
});
```

Now `php artisan migrate` will show this error:

```
SQLSTATE[23000]: Integrity constraint violation: 1452 Cannot add or update a child row: a foreign key constraint fails
```

Because we are trying to add a new foreign key to a table that already has data inside we need to add a default OR to make the column nullable.

**Potential Fix 1. Using nullable column**

One way to fix this is to make the column nullable:

**Migration**:

```php
Schema::table('categories', function (Blueprint $table) {
    $table->foreignId('category_id')->nullable()->constrained();
});
```

Running the migration now should work just fine.

**Potential Fix 2. Using default value**

Another way to fix this is to add a default value. Since we have data already in the table, we can use it to set a default value:

**Migration**:

```php
Schema::table('categories', function (Blueprint $table) {
    $table->foreignId('category_id')->default(1)->constrained();
});
```

Running the migration now should work just fine, and in our database we can see that the default value has been set.

---

### Mistake 3: Allowing to Delete Parent Records when Child Records Exist

Once you add a foreign key to the model, you can no longer delete the parent record if there are any child records.

Let's build a basic example here:

**Migration**:

```php
// Create Categories table
Schema::create('categories', function (Blueprint $table) {
    $table->id();
    $table->string('category')->nullable();
    $table->timestamps();
});

// Create a child Questions table with a relationship to the parent Categories table
Schema::create('questions', function (Blueprint $table) {
    $table->id();
    $table->foreignId('category_id')->constrained();
    $table->longText('question')->nullable();
    $table->longText('answer')->nullable();
    $table->timestamps();
});
```

And once we attempt to delete our parent record, we get an error:

```php
$category = Category::find(1);
$category->delete();
```

Why is that? Our resources are constrained, and deleting Category would mean that the Questions has no parent Category left. There are a couple of ways we can avoid it:

- Cascading deletion
- Restricting deletion

Let's dive into those options.

**Potential Fix 1. Cascading deletion**

The first solution might be cascading the records in the database. It means that once you delete a parent record the database engine will delete all the related child records for you. To set this up, we need to modify our migration:

**Migration**:

```php
Schema::create('questions', function (Blueprint $table) {
    $table->id();
    $table->foreignId('category_id')->constrained()->cascadeOnDelete();
    $table->longText('question')->nullable();
    $table->longText('answer')->nullable();
    $table->timestamps();
});
```

After this simple change in our migration - we will avoid getting an error when deleting our Category model.

**Notice about SoftDeletes**: Cascading with Soft Delete does not work. However, there's a way to achieve this. We can use the deleting event on our model:

**app/Models/Category.php**:

```php
protected static function boot() {
    parent::boot();
    static::deleting(function ($category) {
        $category->questions()->delete();
    });
}
```

Alternatively, you can use a package called Laravel Cascade Soft Deletes.

**Potential Fix 2. Restricting deletion**

Another common way is to restrict the deletion. We can do it in a few ways:

**Preventing deletion in the controller and warning users about it**

**app/Http/Admin/CategoryController.php**:

```php
public function destroy(Category $category) {
    if ($category->questions()->count() > 0) {
        return back()->with('error', 'You can not delete this category because it has questions');
    }
    $category->delete();
    return back();
}
```

To display the message we should add some code to our view:

**resources/views/admin/categories/index.blade.php**:

```blade
@if(session()->has('error'))
    <div class="alert alert-danger">
        {{ session()->get('error') }}
    </div>
@endif
```

It will display a message like this. This way, our Controller will prevent us from deleting the Category if there are any Questions related to it.

**Preventing deletion by hiding the Delete button**

Another way to prevent deletion is to hide the delete button from the view. It is by adding a simple check in our View file:

First, let's load the count in our Controller:

**app/Http/Admin/CategoryController.php**:

```php
public function index() {
    $categories = Category::withCount('questions')->get();
    return view('admin.categories.index', compact('categories'));
}
```

**resources/views/admin/categories/index.blade.php**:

```blade
@if($category->questions_count === 0)
    <form action="{{ route('admin.categories.destroy', $category->id) }}" method="POST" onsubmit="return confirm('{{ trans('global.areYouSure') }}');" style="display: inline-block;">
        <input type="hidden" name="_method" value="DELETE">
        <input type="hidden" name="_token" value="{{ csrf_token() }}">
        <input type="submit" class="btn btn-xs btn-danger" value="Delete">
    </form>
@endif
```

And now our Delete button is missing if there are any Questions related to it.

**Our recommendation**: for the best result - use both methods, protecting both front-end and back-end.

---

## Laravel: BelongsToMany or Polymorphic Relations? Practical example

When structuring a database, similar relationships may repeat, like a Task may be assigned to a User, User Group, or User Role. Is it worth thinking about polymorphic? In this example, let's compare the performance and convenience to use.

---

### Problem Explained and Two Options Shown

It's easier to understand the problem visually, so here's the form we're dealing with:

**New Task**

- **Assign Groups**:
  - USA Branch
  - New Zealand Branch
  - Malaysia Branch

**or Assign Positions**:

- Manager
- Developer
- Secretary

**or Assign Users**:

- Test User
- Dr. Elliot Heidenreich
- Jan Rogahn

So, how to save the data here? Two main options.

---

### Option 1. Multiple Many-to-Many Pivot Tables

So, we can create three DB intermediate tables:

- `group_task`: group_id, task_id
- `position_task`: position_id, task_id
- `task_user`: task_id, user_id

Here's the code for the Migration files:

```php
Schema::create('group_task', function (Blueprint $table) {
    $table->foreignId('group_id')->constrained();
    $table->foreignId('task_id')->constrained();
});

Schema::create('position_task', function (Blueprint $table) {
    $table->foreignId('position_id')->constrained();
    $table->foreignId('task_id')->constrained();
});

Schema::create('task_user', function (Blueprint $table) {
    $table->foreignId('user_id')->constrained();
    $table->foreignId('task_id')->constrained();
});
```

And here's the Eloquent model:

**app/Models/Task.php**:

```php
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Task extends Model {
    public function users(): BelongsToMany {
        return $this->belongsToMany(User::class);
    }

    public function groups(): BelongsToMany {
        return $this->belongsToMany(Group::class);
    }

    public function positions(): BelongsToMany {
        return $this->belongsToMany(Position::class);
    }
}
```

---

### Option 2. Polymorphic Many-to-Many

Instead of three DB tables, we create one table called `assignables`. It has a `task_id`, and two polymorphic fields: `assignable_id` and `assignable_type`.

Here's the code for the Migration:

```php
Schema::create('assignables', function (Blueprint $table) {
    $table->foreignId('task_id')->constrained();
    $table->morphs('assignable');
});
```

And here's the Eloquent model:

**app/Models/Task.php**:

```php
use Illuminate\Database\Eloquent\Relations\MorphToMany;

class Task extends Model {
    public function users(): MorphToMany {
        return $this->morphedByMany(User::class, 'assignable');
    }

    public function groups(): MorphToMany {
        return $this->morphedByMany(Group::class, 'assignable');
    }

    public function positions(): MorphToMany {
        return $this->morphedByMany(Position::class, 'assignable');
    }
}
```

Now, let's see what would be stored in the database in both cases.

- Many-to-many: 3 tables
- Polymorphic: 1 table

Visually, the DB schema would look like this. Correct, polymorphic relations are not actual DB relationships. They assign values only on the Laravel application level but not in the DB. So there are no direct foreign keys, and you can't (easily) use automatic operations like "delete on cascade".

That's actually the first drawback of polymorphic, in general. Someone could delete the Task record assigned to someone, and no related records in assignables would be auto-deleted or even flagged. In case of many-to-many, DB would fire the error about the constraint and prevent the Task from being deleted.

---

### Code for Storing Data is Identical

Now, let's look at the code for submitting the form and storing the new record. Interestingly, this code would be identical in both cases of many-to-many or polymorphic relations. We have the same `$request` parameters, and the same Relationship method names, so it just works.

**TaskController**:

```php
$task = Task::create(['name' => $request->input('name')]);
if ($request->has('groups')) {
    $task->groups()->attach($request->input('groups'));
} elseif ($request->has('positions')) {
    $task->positions()->attach($request->input('positions'));
} elseif ($request->has('users')) {
    $task->users()->attach($request->input('users'));
}
```

Also, I've tested it with both options on seeding a lot of data and didn't see any performance difference for 100,000 records. Finally, I've measured the DB sizes in both cases, with 100,000 tasks seeded:

- Many-to-many: 19.3MB
- Polymorphic: 19.2MB

Almost identical, right?

---

### Retrieve Data: Measure Performance

Imagine we have a page called "My tasks" where the user needs to see their own tasks: assigned to them personally, their group, or their position. Here's what a potential query would look like. Again, it's identical for polymorphic and non-polymorphic:

```php
$tasks = Task::query()
    ->where(function ($q) {
        return $q->whereHas('groups', function ($q) {
            return $q->where('id', auth()->user()->group_id);
        })
        ->orWhereHas('positions', function ($q) {
            return $q->where('id', auth()->user()->position_id);
        })
        ->orWhereHas('users', function ($q) {
            return $q->where('id', auth()->id());
        });
    })
    ->get();
```

The difference is, however, in what SQL queries are run under the hood.

Here's the query for many-to-many:

```sql
select * from `tasks` where (exists (select * from `groups` inner join `group_task` on `groups`.`id` = `group_task`.`group_id` where `tasks`.`id` = `group_task`.`task_id` and `id` = 2) or exists (select * from `positions` inner join `position_task` on `positions`.`id` = `position_task`.`position_id` where `tasks`.`id` = `position_task`.`task_id` and `id` = 4) or exists (select * from `users` inner join `task_user` on `users`.`id` = `task_user`.`user_id` where `tasks`.`id` = `task_user`.`task_id` and `id` = 1))
```

Here's the query for polymorphic:

```sql
select * from `tasks` where (exists (select * from `groups` inner join `assignables` on `groups`.`id` = `assignables`.`assignable_id` where `tasks`.`id` = `assignables`.`task_id` and `assignables`.`assignable_type` = 'App\Models\Group' and `id` = 2) or exists (select * from `positions` inner join `assignables` on `positions`.`id` = `assignables`.`assignable_id` where `tasks`.`id` = `assignables`.`task_id` and `assignables`.`assignable_type` = 'App\Models\Position' and `id` = 4) or exists (select * from `users` inner join `assignables` on `users`.`id` = `assignables`.`assignable_id` where `tasks`.`id` = `assignables`.`task_id` and `assignables`.`assignable_type` = 'App\Models\User' and `id` = 1))
```

I've tested the performance on 100,000 tasks with randomly seeded groups/positions/users, and those queries run like this:

- Many-to-many: 0.24s
- Polymorphic: 0.29s

The first one is a little faster, but not a big difference.

---

### Best of Both Worlds: Extra HasMany Relationship For Querying?

Looking at the queries above, I thought that maybe `whereHas()` repeated three times is not the best solution. After all, we don't need the IDs of the related tables of users/groups/positions, we just need to filter whether the records exist in the polymorphic table.

So why don't we generate a Model for the polymorphic table and introduce a new relationship in the Task Model:

```bash
php artisan make:model Assignable
```

We don't even need to edit anything that Model, it just needs to exist. And then...

**app/Models/Task.php**:

```php
use Illuminate\Database\Eloquent\Relations\HasMany;

class Task extends Model {
    public function users(): MorphToMany { ... }
    public function groups(): MorphToMany { ... }
    public function position(): MorphToMany { ... }

    public function assignables(): HasMany {
        return $this->hasMany(Assignable::class, 'task_id');
    }
}
```

And then we can query only that one relationship with one `whereHas()` statement. Like this:

```php
$tasks = Task::query()
    ->whereHas('assignables', function ($q) {
        return $q->where(function ($q) {
            return $q->where('assignable_type', Group::class)
                ->where('assignable_id', auth()->user()->group_id);
        })
        ->orWhere(function ($q) {
            return $q->where('assignable_type', Position::class)
                ->where('assignable_id', auth()->user()->position_id);
        })
        ->orWhere(function ($q) {
            return $q->where('assignable_type', User::class)
                ->where('assignable_id', auth()->id());
        });
    })
    ->get();
```

The SQL query under the hood is this:

```sql
select * from `tasks` where exists (select * from `assignables` where `tasks`.`id` = `assignables`.`task_id` and ((`assignable_type` = 'App\Models\Group' and `assignable_id` = 2) or (`assignable_type` = 'App\Models\Position' and `assignable_id` = 4) or (`assignable_type` = 'App\Models\User' and `assignable_id` = 1)))
```

So it doesn't even touch the second-level tables, it just works with tasks and assignables. The result in performance: 0.042s! Compare that to the 0.24s or 0.29s with "regular" `whereHas()` from above. Wow.

So yeah, the main takeaway here is that you may get creative when querying the data from polymorphic structure.

---

### Future-Proof - Scenario 1: Add Extra Column(s)

Another point I want to discuss is flexibility. What if you want to add an extra field, but only to some cases of the assignment? For example, if the task is assigned to a user, then they have a `due_date`.

In the case of many-to-many, we have more flexibility: we can add that column specifically to the `task_user` table. But with polymorphic, we need to add it to the common `assignables` table, where in 2/3 of the cases, that column would be NULL and wouldn't play any role. Is that a waste of DB space? Maybe. But generally, you probably wouldn't feel the difference in practice for one column.

But if, at some point, you need a more significant new structure for one of those relationships, then many-to-many gives you more freedom to introduce whatever you want. Again, it depends on the specific scenario, and in case of more significant changes, you may re-think your whole structure at that time.

---

### Future-Proof - Scenario 2: Add Extra Model(s)

A similar but different scenario: what if you add another Model to assign the Task to? For example, you have a new City model and want to assign tasks to cities.

In the case of many-to-many, you need to make DB changes and introduce a new `city_task` table. But with polymorphic, you don't need to change anything in the database, just add another Eloquent relation method in the Task model, and you're good to go!

That's the main advantage and convenience of polymorphic structure: when you actually are not sure which Models you would have relations with in the future. It is especially useful for packages that create their own DB tables: package creators don't know what DB structure the package users would have, so they often leave it flexible with polymorphism.

The best example is `spatie/laravel-medialibrary` with media DB table allowing you to assign a media file to any other Eloquent model.

```php
Schema::create('media', function (Blueprint $table) {
    $table->id();
    $table->morphs('model');
    // ... other fields
});
```

---

### In Conclusion

In this particular scenario of a record being assigned to multiple tables, there's not much difference whether you choose multiple many-to-many or polymorphic. When querying the data, however, you can get creative and use some non-standard ways to query the polymorphic data with better performance.

You may want to introduce polymorphism to have a single structure instead of multiple tables, but not sure it's worth doing because you're losing the foreign key constraints and a bit of code readability for developers unfamiliar with terms like `assignables`.

Of course, there could be other scenarios where polymorphic is more beneficial, particularly if you want to add a new Model to assign to, then you don't need to create a new DB table.

What do you think? Would you prefer many-to-many or polymorphic in this situation?

---

## Polymorphic Relations in Laravel: 8 Open-Source Practical Examples

### What are the USE-CASES For Polymorphic Relations?

Polymorphic relationships are one of the most complex relationships in Laravel. In this post, let's examine eight examples from Laravel open-source projects and how they use them. By the end of this article, I hope you will see a general pattern of when to use polymorphic relationships.

The article is very long, so here's the Table of Contents:

- Polymorphic with Traits: Tags
- Polymorphic with Traits: Likes
- Same Relationship in Two Different Models
- Issues with Comments
- Get Model Type using Scopes
- One Model Has Many Polymorphic Relationships
- Polymorphic with UUID as Primary Key
- Reusable with Traits & Only One Type of Address

Let's dive in!

---

### Example 1: Polymorphic with Traits: Tags

The first example is from an open-source project called laravelio/laravel.io. This project has more than one polymorphic relationship, but we will look at the tags example. The relationship is described in a trait.

**app/Concerns/HasTags.php**:

```php
use App\Models\Tag;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Relations\MorphToMany;

trait HasTags {
    public function tags(): Collection {
        return $this->tagsRelation;
    }

    public function syncTags(array $tags) {
        $this->save();
        $this->tagsRelation()->sync($tags);

        $this->unsetRelation('tagsRelation');
    }

    public function removeTags() {
        $this->tagsRelation()->detach();

        $this->unsetRelation('tagsRelation');
    }

    public function tagsRelation(): MorphToMany {
        return $this->morphToMany(Tag::class, 'taggable')->withTimestamps();
    }
}
```

What's different here is that when you regularly define a relationship, this is defined in a method with a name of relationship and a suffix of Relation. Then, this method is called when in the actual relationship method.

This trait is used in two models, one of them is `Article`.

**app/Models/Article.php**:

```php
use App\Concerns\HasTags;
use Illuminate\Database\Eloquent\Model;
use Spatie\Feed\Feedable;

final class Article extends Model implements Feedable {
    use HasAuthor;
    use HasFactory;
    use HasLikes;
    use HasSlug;
    use HasTags;

    // ...
}
```

Then, when creating an article, the `syncTags()` method from the trait is used.

**app/Jobs/CreateArticle.php**:

```php
use App\Events\ArticleWasSubmittedForApproval;
use App\Models\Article;

final class CreateArticle {
    // ...

    public function handle(): void {
        $article = new Article([
            'uuid' => $this->uuid->toString(),
            'title' => $this->title,
            'body' => $this->body,
            'original_url' => $this->originalUrl,
            'slug' => $this->title,
            'submitted_at' => $this->shouldBeSubmitted ? now() : null,
        ]);

        $article->authoredBy($this->author);
        $article->syncTags($this->tags);

        if ($article->isAwaitingApproval()) {
            event(new ArticleWasSubmittedForApproval($article));
        }
    }
}
```

---

### Example 2: Polymorphic with Traits: Likes

This example comes from the guillaumebriday/laravel-blog open-source project. Here, we have an example for the likes.

First, in this project, the likeable morphs database columns are nullable, and created using the `nullableMorphs()` Laravel helper.

**database/migrations/2017_11_15_003340_create_likes_table.php**:

```php
Schema::create('likes', function (Blueprint $table) {
    $table->increments('id');
    $table->integer('author_id')->unsigned();
    $table->foreign('author_id')->references('id')->on('users');
    $table->nullableMorphs('likeable');
    $table->timestamps();
});
```

Similar to the previous example, the relationship is described in a trait.

**app/Concern/Likeable.php**:

```php
use App\Models\Like;
use Illuminate\Database\Eloquent\Relations\MorphMany;

trait Likeable {
    protected static function bootLikeable(): void {
        static::deleting(fn ($resource) => $resource->likes->each->delete());
    }

    public function likes(): MorphMany {
        return $this->morphMany(Like::class, 'likeable');
    }

    public function like() {
        if ($this->likes()->where('author_id', auth()->id())->doesntExist()) {
            return $this->likes()->create(['author_id' => auth()->id()]);
        }
    }

    public function isLike(): bool {
        return $this->likes->where('author_id', auth()->id())->isNotEmpty();
    }

    public function dislike() {
        return $this->likes()->where('author_id', auth()->id())->get()->each->delete();
    }
}
```

The trait is used in two models. Let's take a look at the Post Model.

**app/Models/Post.php**:

```php
use App\Concern\Likeable;
use Illuminate\Database\Eloquent\Model;

class Post extends Model {
    use HasFactory, Likeable;

    // ...
}
```

And finally, the methods for like or dislike from the trait are used in the Controller.

**app/Http/Controllers/PostLikeController.php**:

```php
use App\Models\Post;
use Illuminate\Support\Str;
use Tonysm\TurboLaravel\Http\MultiplePendingTurboStreamResponse;

use function Tonysm\TurboLaravel\dom_id;

class PostLikeController extends Controller {
    public function store(Post $post): MultiplePendingTurboStreamResponse {
        $post->like();

        return response()->turboStream([
            response()->turboStream()->replace(dom_id($post, 'like'))->view('likes._like', ['post' => $post]),
            response()->turboStream()->update(dom_id($post, 'likes_count'), Str::of($post->likes()->count())),
        ]);
    }

    public function destroy(Post $post): MultiplePendingTurboStreamResponse {
        $post->dislike();

        return response()->turboStream([
            response()->turboStream()->replace(dom_id($post, 'like'))->view('likes._like', ['post' => $post]),
            response()->turboStream()->update(dom_id($post, 'likes_count'), Str::of($post->likes()->count())),
        ]);
    }
}
```

---

### Example 3: Same Relationship in Two Different Models

This example comes from the serversideup/financial-freedom open-source project. In this project, the same `accountable` polymorphic relationship exists but in two different models, and the `accountable_type` is different.

**app/Models/Rule.php**:

```php
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Rule extends Model {
    //...

    public function accountable() {
        return $this->morphTo();
    }

    //...
}
```

**app/Models/Transaction.php**:

```php
class Transaction extends Model {
    // ...

    public function accountable() {
        return $this->morphTo();
    }

    // ...
}
```

When a rule or transaction is created, the account model is passed in, and the class is taken using the `get_class()` method. Example from storing a rule:

**app/Services/Rules/StoreRule.php**:

```php
use App\Data\Rules\StoreRuleData;
use App\Models\CashAccount;
use App\Models\CreditCard;
use App\Models\Loan;
use App\Models\Rule;

class StoreRule {
    public function execute(StoreRuleData $data) {
        $account = $this->findAccount($data->account);

        Rule::create([
            'accountable_id' => $account->id,
            'accountable_type' => get_class($account),
            'search_string' => $data->searchString,
            'replace_string' => $data->replaceString,
            'category_id' => $data->category['id'],
        ]);
    }

    private function findAccount($account) {
        switch($account['type']) {
            case 'cash-account':
                return CashAccount::find($account['id']);
                break;
            case 'credit-card':
                return CreditCard::find($account['id']);
                break;
            case 'loan':
                return Loan::find($account['id']);
                break;
        }
    }
}
```

---

### Example 4: Issues with Comments

This example comes from the nafiesl/free-pmo open-source project. In this project, the relationship is for the comments, which is a very good use case for polymorphic relationships. In this project, comments have a project, an issue, a project, and a job. The relationship is defined as a `morphMany`.

**app/Entities/Projects/Issue.php**:

```php
class Issue extends Model {
    // ...

    public function comments() {
        return $this->morphMany(Comment::class, 'commentable');
    }
}
```

When creating a comment for the issue you do it as with any other relationship.

**app/Http/Controllers/Issues/CommentController.php**:

```php
use App\Entities\Projects\Comment;
use App\Entities\Projects\Issue;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class CommentController extends Controller {
    public function store(Request $request, Issue $issue) {
        $this->authorize('comment-on', $issue);

        $newComment = $request->validate([
            'body' => 'required|string|max:255',
        ]);

        $issue->comments()->create([
            'body' => $newComment['body'],
            'creator_id' => auth()->id(),
        ]);
        $issue->touch();

        flash(__('comment.created'), 'success');
        return back();
    }
    //...
}
```

Getting records or eager loading is the same as with any other relationship.

**app/Http/Controllers/Projects/IssueController.php**:

```php
use App\Entities\Projects\Comment;
use App\Entities\Projects\Issue;
use App\Entities\Projects\IssueStatus;
use App\Entities\Projects\Priority;
use App\Entities\Projects\Project;
use App\Entities\Users\User;
use App\Http\Controllers\Controller;

class IssueController extends Controller {
    //...

    public function show(Project $project, Issue $issue) {
        $editableComment = null;
        $priorities = Priority::toArray();
        $statuses = IssueStatus::toArray();
        $users = User::pluck('name', 'id');
        $comments = $issue->comments()->with('creator')->get();

        if (request('action') == 'comment-edit' && request('comment_id') != null) {
            $editableComment = Comment::find(request('comment_id'));
        }

        return view('projects.issues.show', compact(
            'project',
            'issue',
            'users',
            'statuses',
            'priorities',
            'comments',
            'editableComment'
        ));
    }
}
```

---

### Example 5: Get Model Type using Scopes

This example comes from the tighten/onramp open-source project. In this project, there is a `completable` polymorphic relationship. A user can complete a module, resource, or skill. A Model, for example, Module, has a `morphMany` relationship.

**app/Models/Module.php**:

```php
use App\Completable;
use Illuminate\Database\Eloquent\Model;

class Module extends Model implements Completable {
    //...

    public function completions() {
        return $this->morphMany(Completion::class, 'completable');
    }

    //...
}
```

A user has multiple completions. However, from the completions relation, scopes are used to get completions by type.

**app/Models/User.php**:

```php
use Illuminate\Foundation\Auth\User as Authenticatable;

class User extends Authenticatable {
    //...

    public function completions() {
        return $this->hasMany(Completion::class);
    }

    public function complete(Completable $completable) {
        return $this->completions()->create([
            'completable_id' => $completable->getKey(),
            'completable_type' => $completable->getMorphClass(),
        ]);
    }

    public function undoComplete(Completable $completable) {
        return $this->completions()->where([
            'completable_id' => $completable->getKey(),
            'completable_type' => $completable->getMorphClass(),
        ])->delete();
    }

    public function moduleCompletions() {
        return $this->completions()->modules();
    }

    public function resourceCompletions() {
        return $this->completions()->resources();
    }

    public function skillCompletions() {
        return $this->completions()->skills();
    }

    //...
}
```

The scopes are in the Completion Model, which checks the `completable_type` of the corresponding models class.

**app/Models/Completion.php**:

```php
use Illuminate\Database\Eloquent\Model;

class Completion extends Model {
    //...

    public function completable() {
        return $this->morphTo();
    }

    public function scopeModules($query) {
        return $query->where('completable_type', (new Module)->getMorphClass());
    }

    public function scopeResources($query) {
        return $query->where('completable_type', (new Resource)->getMorphClass());
    }

    public function scopeSkills($query) {
        return $query->where('completable_type', (new Skill)->getMorphClass());
    }
}
```

Using methods from the User Model, completions are made in the Controllers.

**app/Http/Controllers/ModuleController.php**:

```php
use App\Facades\Preferences;
use App\Models\Module;
use Illuminate\View\View;

class ModuleController extends Controller {
    public function index(): View {
        return view('modules.index', [
            'pageTitle' => __('Modules'),
            'standardModules' => auth()->check() && auth()->user()->hasTrack()
                ? Module::with('resourcesForCurrentSession')->standard()->get()
                : Module::standard()->get(),
            'bonusModules' => auth()->check() && auth()->user()->hasTrack()
                ? Module::with('resourcesForCurrentSession')->bonus()->get()
                : Module::bonus()->get(),
            'userModules' => auth()->check() && auth()->user()->hasTrack()
                ? auth()->user()->track->modules()->get()->pluck('id')
                : collect([1]),
            'completedModules' => auth()->check()
                ? auth()->user()->moduleCompletions()->pluck('completable_id')
                : collect([1]),
            'userResourceCompletions' => auth()->check() && auth()->user()->hasTrack()
                ? auth()->user()->resourceCompletions()->get()->pluck('completable_id')
                : collect([1]),
        ]);
    }

    public function show($locale, Module $module, $resourceType): View {
        return view('modules.show', [
            'pageTitle' => $module->name,
            'module' => $module,
            'resources' => $module->resourcesForCurrentSession,
            'skills' => $module->skills,
            'completedModules' => auth()->check() ? auth()->user()->moduleCompletions()->pluck('completable_id') : collect([1]),
            'completedResources' => auth()->check() ? auth()->user()->resourceCompletions()->pluck('completable_id') : collect([1]),
            'completedSkills' => auth()->check() ? auth()->user()->skillCompletions()->pluck('completable_id') : collect([1]),
            'currentResourceLanguagePreference' => Preferences::get('resource-language'),
            'resourceType' => $resourceType,
            'previousModule' => $module->getPrevious(),
            'nextModule' => $module->getNext(),
        ]);
    }
}
```

---

### Example 6: One Model Has Many Polymorphic Relationships

This example comes from the academico-sis/academico open-source project. In this project, we have a `phoneable` polymorphic relationship. A student and a contact can have many phones.

**app/Models/Student.php**:

```php
use Illuminate\Database\Eloquent\Model;
use Spatie\MediaLibrary\HasMedia;

class Student extends Model implements HasMedia {
    // ...

    public function phone() {
        return $this->morphMany(PhoneNumber::class, 'phoneable');
    }

    // ...
}
```

**app/Models/Contact.php**:

```php
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphMany;

class Contact extends Model {
    // ...

    public function phone(): MorphMany {
        return $this->morphMany(PhoneNumber::class, 'phoneable');
    }

    // ...
}
```

Example of how many phone numbers are saved for the student.

**app/Http/Controllers/Admin/StudentCrudController.php**:

```php
use App\Models\PhoneNumber;
use App\Models\Student;

class StudentCrudController extends CrudController {
    // ...

    public function store() {
        // ...

        $student = Student::create([
            'id' => $user->id,
            'idnumber' => $request->idnumber,
            'address' => $request->address,
            'city' => $request->city,
            'state' => $request->state,
            'country' => $request->country,
            'birthdate' => $request->birthdate,
            'gender_id' => $request->gender_id,
        ]);

        // save phone number
        if ($request->phone) {
            foreach ($request->phone as $phone_number) {
                $phone_number = PhoneNumber::firstOrCreate(['phone_number' => $phone_number['phone_number']]);
                $student->phone()->save($phone_number);
            }
        }
        //...
    }
}
```

---

### Example 7: Polymorphic with UUID as Primary Key

This example comes from the idanieldrew/redact open-source project. After searching in this project for polymorphic relationships, there are at least four of them: mediaable, commentable, typeable, and statusable. Defining these relationships in the Model isn't any different from other relationships.

**Modules/Users/Models/User.php**:

```php
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Foundation\Auth\User as Authenticatable;

class User extends Authenticatable implements MustVerifyEmail {
    //...

    public function types() {
        return $this->morphMany(Token::class, 'typeable');
    }

    public function statuses() {
        return $this->morphMany(Status::class, 'statusable');
    }

    // ...
}
```

The same is true for creating a record with the polymorphic relationship.

**Modules/User/Observers/v1/UserObserver.php**:

```php
use Illuminate\Support\Facades\App;
use Module\Token\Services\v1\EmailVerify;
use Module\Token\Services\v1\Verify;
use Module\User\Models\User;

class UserObserver {
    //...

    public function created(User $user) {
        $user->statuses()->create([
            'name' => 'pending',
            'reason' => 'needs verification',
        ]);

        if (App::environment('local')) {
            $verify = new Verify;
            $verify->verify(new EmailVerify($user->withoutRelations()));
        }
    }
}
```

The difference from other examples is that instead of an ID database column, UUID is used in this project. It's only that the primary column's name is still ID. But, when using UUID as a primary key Laravel have a `uuidMorphs()` helper to create database columns for polymorphic relationship.

**Modules/Status/Database/Migrations/2022_11_07_163620_create_statuses_table.php**:

```php
Schema::create('statuses', function (Blueprint $table) {
    $table->uuid('id')->primary();
    $table->string('name');
    $table->string('reason');
    $table->uuidMorphs('statusable');

    $table->timestamps();
});
```

---

### Example 8: Reusable with Traits & Only One Type of Address

This example comes from the mostafizurhimself/ecommerce open-source project. In this example, we have an `addressable` polymorphic relationship where orders can have different addresses, such as different billing and shipping addresses.

The relationship is defined in a trait for re-usability. The address can have delivery, order, and customer.

**backend/app/Traits/InteractsWithAddress.php**:

```php
use App\Models\Address;

trait InteractsWithAddress {
    public function address() {
        return $this->morphMany(Address::class, 'addressable');
    }

    public function setAddress($address, $type) {
        $this->address()->updateOrCreate(
            [
                'type' => $type,
            ],
            [
                'street' => $address['street'],
                'city' => $address['city'],
                'state' => $address['state'] ?? null,
                'zipcode' => $address['zipcode'] ?? null,
                'country' => $address['country'],
            ]
        );
    }
}
```

However, while the model can have many addresses, it can only have one type. That's why the `setAddress()` method uses the `updateOrCreate()`, and the check is done only on the `type` column.

Below is an example of address creation for the customer.

**backend/app/Traits/CreateCustomer.php**:

```php
use App\Models\Customer;
use App\Enums\AddressType;

trait CreateCustomer {
    public function createCustomer($request) {
        $customer = Customer::create(array_merge(
            $request->only('firstName', 'lastName', 'email', 'phone'),
            ['password' => bcrypt($request->password)]
        ));

        if (empty($request->billingAddress)) {
            $customer->setAddress($request->billingAddress, AddressType::BILLING_ADDRESS());
        }

        if (empty($request->shippingAddress)) {
            $customer->setAddress($request->shippingAddress, AddressType::SHIPPING_ADDRESS());
        }

        return $customer->id;
    }
}
```

---

### Conclusion

From the examples above, I hope you get a complete picture of when to use polymorphisms. This is a great way to have one common database table for repeating relationships, instead of many tables for each Model.

---

## Laravel Roles and Permissions: Middleware, Gates or Policies?

When creating an application, you will need some restrictions for your users. Laravel offers a variety of ways how to implement this. In this tutorial, I will show you four examples:

1. Simple Middleware Restriction
2. Gates
3. From Gates to Policies
4. Roles in DB with Model

There are also well-known packages like `spatie/laravel-permission`, but for the purpose of this article, I deliberately want to show what Laravel offers in its core, without external packages.

---

### Scenario Setup

In this example, we will work with Users and Tasks and allow different users to access different pages related to the tasks. Here's our setup:

**Migrations**:

```php
Schema::create('users', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->string('email')->unique();
    $table->timestamp('email_verified_at')->nullable();
    $table->string('password');
    $table->boolean('is_admin')->default(0);
    $table->rememberToken();
    $table->timestamps();
});

Schema::create('tasks', function (Blueprint $table) {
    $table->id();
    $table->foreignId('user_id')->constrained();
    $table->string('name');
    $table->date('due_date');
    $table->timestamps();
});
```

Now, let's define the relationships:

**app/Models/User.php**:

```php
use App\Models\Task;

//...

public function tasks() {
    return $this->hasMany(Task::class);
}
```

**app/Models/Task.php**:

```php
use App\Models\User;

//...

public function user() {
    return $this->belongsTo(User::class);
}
```

---

### Example 1. Middleware: Different Pages by User Role

In this example, we'll separate our routes/models and controllers by user role. It means that we will have two pages - one for the simple user and one for the admin, and we will restrict it with Middleware.

So, we generate this Middleware class:

```bash
php artisan make:middleware IsAdmin
```

**app/Http/Middleware/IsAdmin.php**:

```php
public function handle(Request $request, Closure $next): Response {
    if (!auth()->check() || !auth()->user()->is_admin) {
        abort(403);
    }
    return $next($request);
}
```

As you can see, we just have the field `users.is_admin` in the DB and filter by that.

Next, we need to register the Middleware and assign it a name:

**app/Http/Kernel.php**:

```php
protected $middlewareAliases = [
    //...
    'is_admin' => App\Http\Middleware\IsAdminMiddleware::class
];
```

Finally, we can use it in our routes:

**routes/web.php**:

```php
Route::middleware('is_admin')->prefix('admin')->group(function () {
    Route::get('/tasks', [App\Http\Controllers\Admin\TasksController::class, 'index']);
});

Route::prefix('user')->group(function () {
    Route::get('/tasks', [App\Http\Controllers\MyTaskController::class, 'index']);
});
```

As you can see, the first route is protected with `middleware('is_admin')`. For example, Controllers could look like this: simple users see only their tasks, whereas admin sees all the tasks.

**app/Http/Controllers/MyTaskController.php**:

```php
public function index() {
    $tasks = Task::where('user_id', auth()->id())->orderBy('due_date')->get();
    return view('tasks.index', compact('tasks'));
}
```

**app/Http/Controllers/Admin/TasksController.php**:

```php
public function index() {
    $tasks = Task::with(['user'])->orderBy('due_date')->get();
    return view('admin.tasks.index', compact('tasks'));
}
```

So, you can restrict some pages/endpoint/functionality just with Middleware, without any Gates/Policies/Roles.

---

### Example 2. Gates and Policies

With this example, we'll look into using Gates and Policies to define Permissions for our users. Notice: the term "Gates" in Laravel context is actually almost the same as "Permissions", it defines whether someone has access to perform certain action or feature.

First, you define the Gates globally, in any Service Provider, like AuthServiceProvider.

**app/Providers/AuthServiceProvider.php**:

```php
use Illuminate\Support\Facades\Gate;

//...

public function boot(): void {
    Gate::define('create_task', fn($user) => $user->is_admin);
    Gate::define('edit_task', fn($user) => $user->is_admin);
    Gate::define('delete_task', fn($user) => $user->is_admin);
}
```

Then, we can use them in our views with `@can` directive:

**resources/views/tasks/index.blade.php**:

```blade
@can('create_task')
    <a href="{{ route('tasks.create') }}" class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded inline-block">Create Task</a>
@endcan

@can('edit_task')
    <a href="{{ route('tasks.edit', $task) }}" class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded inline-block">Edit</a>
@endcan

@can('delete_task')
    <form action="{{ route('tasks.destroy', $task) }}" method="POST" class="inline-block">
        @csrf
        @method('DELETE')
        <button type="submit" class="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded inline-block">Delete</button>
    </form>
@endcan
```

As you can see, we've used the `create_task`, `edit_task`, and `delete_task` permission check from our defined Gates in AuthServiceProvider. Admin will see buttons on the screen, and user will not see any buttons.

---

### Example 3. From Gates to Policies

If you want a more structured approach around one Model, instead of creating separate `create_task`, `edit_task` and `xxx_task` Gates, you may combine them into Policies. Let's create a new Policy:

```bash
php artisan make:policy TaskPolicy
```

**app/Policies/TaskPolicy.php**:

```php
use App\Models\Task;

class TaskPolicy {
    public function create(User $user) {
        return $user->is_admin;
    }

    public function update(User $user, Task $task) {
        return $user->is_admin || $user->id === $task->user_id;
    }

    public function delete(User $user) {
        return $user->is_admin;
    }
}
```

Next, register it in the AuthServiceProvider:

**app/Providers/AuthServiceProvider.php**:

```php
use App\Models\Task;
use App\Policies\TaskPolicy;

//...

protected $policies = [
    //...
    Task::class => TaskPolicy::class,
];
```

Then update our views to use the new Policy instead of Gates:

**resources/views/tasks/index.blade.php**:

```blade
@can('create', \App\Models\Task::class)
    <a href="{{ route('tasks.create') }}" class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded inline-block">Create Task</a>
@endcan

@can('update', $task)
    <a href="{{ route('tasks.edit', $task) }}" class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded inline-block">Edit</a>
@endcan

@can('delete', \App\Models\Task::class)
    <form action="{{ route('tasks.destroy', $task) }}" method="POST" class="inline-block">
        @csrf
        @method('DELETE')
        <button type="submit" class="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded inline-block">Delete</button>
    </form>
@endcan
```

A few things to note here:

- Our `@can` now has a class next to it to indicate which Policy we are using.
- Since our `@can('update')` will check for ownership - we are passing a second parameter to it - the task to check if it's owned by the user `@can('update', $task)`

After these changes, our admin view will not change. On the other hand, our simple user will have an Edit button available to them.

Similarly to Gates, we also need to protect the back-end with Policies.

**app/Http/Controllers/TaskController.php**:

```php
public function create() {
    $this->authorize('create', \App\Models\Task::class);
    return view('tasks.create');
}

public function store(StoreTaskRequest $request) {
    $this->authorize('create', \App\Models\Task::class);
    Task::create($request->validated());
    return redirect()->route('tasks.index');
}

public function edit(Task $task) {
    $this->authorize('update', $task);
}

public function update(UpdateTaskRequest $request, Task $task) {
    $this->authorize('update', $task);
    $task->update($request->validated());
    return redirect()->route('tasks.index');
}

public function destroy(Task $task) {
    $this->authorize('delete', \App\Models\Task::class);
    $task->delete();
    return redirect()->route('tasks.index');
}
```

Be aware that we need to pass the Task model to the authorize method to tell the code which Policy we are using. And for editing tasks - we will pass a specific Model instance, to check if that task is owned by specific user.

---

### Example 4. Adding Roles DB Table

Sometimes just a simple difference between users and admins is not enough. You might want to add a manager Role to your system. Then it becomes more complicated than just `users.is_admin` and requires a separate DB structure.

First, we need to add a new DB table for Roles:

**Migration**:

```php
Schema::create('roles', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->timestamps();
});
```

Then, add a Role relationship to the User:

**Migration**:

```php
Schema::table('users', function (Blueprint $table) {
    $table->foreignId('role_id')->nullable()->constrained();
});
```

**app/Models/User.php**:

```php
// ...
public function role() {
    return $this->belongsTo(Role::class);
}
```

It will allow us to use `$user->role_id` to get the Role of the user by the ID quickly. Then, we create our Roles, it may be done in a Seeder or manually:

```php
Role::create(['name' => 'Admin']);
Role::create(['name' => 'User']);
Role::create(['name' => 'Manager']);
```

We could already modify our Policy to use the `role_id`, but for better readability of the code, let's assign those IDs to the constants in our Role model:

**app/Models/Role.php**:

```php
//...

public const ADMIN = '1';
public const USER = '2';
public const MANAGER = '3';
```

This way we will not have to use `1` as an admin but we will have `Role::ADMIN` that is much more readable, see below in the Policy:

**app/Policies/TaskPolicy.php**:

```php
public function create(User $user) {
    return in_array($user->role_id, [Role::ADMIN]);
}

public function update(User $user, Task $task) {
    return in_array($user->role_id, [Role::ADMIN]) || $user->id === $task->user_id;
}

public function delete(User $user) {
    return in_array($user->role_id, [Role::ADMIN]);
}
```

---

## Laravel: Simple Two-Factor Auth OTP via Email and SMS

These days, security is very important. That's why many applications implement two-factor authentication. In this tutorial, I will show you how to do that in Laravel, using Laravel Notifications and sending a one-time password via email or SMS.

Notice: there are more complicated 2FA methods like Google Authenticator, but in this tutorial I prefer the most simple and most widely used approach of email/SMS.

---

### Prepare Laravel Application Back-End

For a quick authentication scaffold, we will use Laravel Breeze. Install it by running these two commands:

```bash
composer require laravel/breeze --dev
php artisan breeze:install
```

Next, we need to store our verification code somewhere. Also, we need to set its expiration time, so there's another DB field for this. So, add two fields to the default users migration:

**database/migrations/2014_10_12_000000_create_users_table.php**:

```php
public function up() {
    Schema::create('users', function (Blueprint $table) {
        $table->id();
        $table->string('name');
        $table->string('email')->unique();
        $table->timestamp('email_verified_at')->nullable();
        $table->string('password');
        $table->rememberToken();
        $table->string('two_factor_code')->nullable();
        $table->dateTime('two_factor_expires_at')->nullable();
        $table->timestamps();
    });
}
```

We also add those fields to `app/Models/User.php` properties `$fillable` array:

```php
class User extends Authenticatable {
    protected $fillable = [
        'name',
        'email',
        'password',
        'two_factor_code',
        'two_factor_expires_at',
    ];
    // ...
}
```

Finally, for filling those fields let's create a method in the User model:

**app/Models/User.php**:

```php
public function generateTwoFactorCode(): void {
    $this->timestamps = false;
    $this->two_factor_code = rand(100000, 999999);
    $this->two_factor_expires_at = now()->addMinutes(10);
    $this->save();
}
```

Notice: in addition to creating a random code and setting its expiration time, we also specify that this update should not touch the `updated_at` column in users table – so we're doing `$this->timestamps = false;`.

Now, we're ready to use `$user->generateTwoFactorCode()` when we need it.

---

### Sending Code via Email

After the successful authentication, we need to generate the code and send it to the user. For that, let's generate a Laravel Notification class:

```bash
php artisan make:notification SendTwoFactorCode
```

The main benefit of using Notifications is that we can provide the channel(s) how to send that notification: email, SMS and others.

Next, we need to edit the Notification's `toMail()` method.

**app/Notifications/SendTwoFactorCode.php**:

```php
class SendTwoFactorCode extends Notification {
    public function toMail(User $notifiable): MailMessage {
        return (new MailMessage)
            ->line("Your two factor code is {$notifiable->two_factor_code}")
            ->action('Verify Here', route('verify.index'))
            ->line('The code will expire in 10 minutes')
            ->line('If you have not tried to login, ignore this message.');
    }
}
```

We will create the `route('verify.index')` route, which will also re-send the code, a bit later.

As you can see, we use the `$notifiable` variable, which automatically represents the recipient of the notification - in our case, the logged-in user themselves.

Now, how/where do we call that notification? We're using Laravel Breeze, so after login, in the `app/Http/Controllers/Auth/AuthenticatedSessionController.php`, we need to add this code in the `store()` method:

```php
public function store(LoginRequest $request) {
    // ... standard login code

    $user = auth()->user();
    $user->generateTwoFactorCode();
    $user->notify(new SendTwoFactorCode());

    // ...
}
```

---

### Middleware: Protect Routes with 2FA

Now that we've sent the code to the user, we need to restrict dashboard access until the code is verified. To do that, we can create a Middleware:

```bash
php artisan make:middleware TwoFactorMiddleware
```

**app/Http/Middleware/TwoFactorMiddleware.php**:

```php
class TwoFactorMiddleware {
    public function handle(Request $request, Closure $next) {
        $user = auth()->user();

        if (auth()->check() && $user->two_factor_code) {
            if ($user->two_factor_expires_at < now()) {
                $user->resetTwoFactorCode();
                auth()->logout();
                return redirect()->route('login')
                    ->withStatus(__('The two factor code has expired. Please login again.'));
            }

            if (! $request->is('verify*')) {
                return redirect()->route('verify.index');
            }
        }

        return $next($request);
    }
}
```

There is a new method `resetTwoFactorCode()`. Add it to the `app/Models/User.php`:

```php
public function resetTwoFactorCode(): void {
    $this->timestamps = false;
    $this->two_factor_code = null;
    $this->two_factor_expires_at = null;
    $this->save();
}
```

Next, we need to register our middleware in `app/Http/Kernel.php` by giving an "alias" name, let's call it `twofactor`:

```php
class Kernel extends HttpKernel {
    protected $routeMiddleware = [
        'auth' => \App\Http\Middleware\Authenticate::class,
        // ...
        'twofactor' => \App\Http\Middleware\TwoFactorMiddleware::class,
    ];
}
```

Now, we can assign our `twofactor` Middleware to the routes in `routes/web.php`. Since Laravel Breeze has only one protected route `/dashboard`, we will add our Middleware to that route:

```php
Route::get('/dashboard', function () {
    return view('dashboard');
})->middleware(['auth', 'twofactor'])->name('dashboard');
```

Now, our dashboard is protected by two-factor authentication.

---

### Verification Page Controller & View

At this point, any request to any URL will redirect to the code verification page. Time to build it - both the page, and its processing method.

We start with generating the Controller:

```bash
php artisan make:controller TwoFactorController
```

Then, we add three routes leading to the new Controller:

**routes/web.php**:

```php
Route::middleware(['auth', 'twofactor'])->group(function () {
    Route::get('verify/resend', [TwoFactorController::class, 'resend'])->name('verify.resend');
    Route::resource('verify', TwoFactorController::class)->only(['index', 'store']);
});
```

And all the logic in the Controller looks like this:

**app/Http/Controllers/Auth/TwoFactorController.php**:

```php
class TwoFactorController extends Controller {
    public function index(): View {
        return view('auth.twoFactor');
    }

    public function store(Request $request): ValidationException|RedirectResponse {
        $request->validate([
            'two_factor_code' => ['integer', 'required'],
        ]);

        $user = auth()->user();

        if ($request->input('two_factor_code') !== $user->two_factor_code) {
            throw ValidationException::withMessages([
                'two_factor_code' => __('The two factor code you have entered does not match'),
            ]);
        }

        $user->resetTwoFactorCode();

        return redirect()->to(RouteServiceProvider::HOME);
    }

    public function resend(): RedirectResponse {
        $user = auth()->user();
        $user->generateTwoFactorCode();
        $user->notify(new SendTwoFactorCode());

        return redirect()->back()->withStatus(__('The two factor code has been sent again'));
    }
}
```

Three methods here:

1. `index()` method just shows the form.
2. Then, this form is submitted with POST request to the `store()` method to verify the code.
3. And lastly, `resend()` method re-generates and re-sends new code.

The form itself just uses the default layout and components from Laravel Breeze, the code looks like this:

**resources/views/auth/twoFactor.blade.php**:

```blade
<x-guest-layout>
    <x-auth-card>
        <x-slot name="logo">
            <a href="/">
                <x-application-logo class="h-20 w-20 fill-current text-gray-500" />
            </a>
        </x-slot>

        <div class="mb-4 text-sm text-gray-600">
            {{ new Illuminate\Support\HtmlString(__("You have received an email which contains two factor code.")) }}
        </div>

        <form method="POST" action="{{ route('verify.store') }}">
            @csrf

            <div>
                <x-input-label for="two_factor_code" value="{{ __('Two factor code') }}" />
                <x-text-input id="two_factor_code" class="block mt-1 w-full" type="text" name="two_factor_code" required autofocus />
                <x-input-error :messages="$errors->get('two_factor_code')" class="mt-2" />
            </div>

            <div class="mt-4 flex justify-end">
                <x-primary-button>
                    {{ __('Verify') }}
                </x-primary-button>
            </div>
        </form>
    </x-auth-card>
</x-guest-layout>
```

And that's it with two-factor authentication using email.

---

### Send Verification Code Using SMS

The logic of generating the code stays identical. We will just send the code via different Notification channel. We will make the Notification method configurable: in the `config/auth.php`, add new array values:

```php
'two_factor' => [
    'via' => ['mail'],
],
```

That `via` value must be an array: in our case, it either can be `mail` or `vonage`. For sending SMS we will use Vonage(formerly known as Nexmo), so that's why one of the options is called this way.

For sending notifications via Vonage, we need to install a `laravel/vonage-notification-channel` package:

```bash
composer require laravel/vonage-notification-channel
```

Don't forget to set up the environment variables for Vonage.

Next, we need to edit our Notification class:

**app/Notifications/SendTwoFactorCode.php**:

```php
class SendTwoFactorCode extends Notification {
    public function via($notifiable): array {
        return config('auth.two_factor.via');
    }

    public function toMail(User $notifiable): MailMessage {
        return (new MailMessage)
            ->line("Your two factor code is {$notifiable->two_factor_code}")
            ->action('Verify Here', route('verify.index'))
            ->line('The code will expire in 10 minutes')
            ->line('If you have not tried to login, ignore this message.');
    }

    public function toVonage($notifiable) {
        return (new VonageMessage())
            ->content("Your two factor code is {$notifiable->two_factor_code}");
    }
}
```

Here we change `via()` method to use the value from config, and also we add a new `toVonage()` which will send an SMS message using Vonage provider. This way we can easily change the method in the config file, and Laravel will do its magic.

Of course, we need to have the users phone number - where to send the SMS. For that, we will quickly create a new DB field `phone_number` in the users table, and let users enter it when registering.

**database/migrations/2014_10_12_000000_create_users_table.php**:

```php
public function up() {
    Schema::create('users', function (Blueprint $table) {
        $table->id();
        $table->string('name');
        $table->string('email')->unique();
        $table->timestamp('email_verified_at')->nullable();
        $table->string('password');
        $table->string('phone_number')->nullable();
        $table->rememberToken();
        $table->string('two_factor_code')->nullable();
        $table->dateTime('two_factor_expires_at')->nullable();
        $table->timestamps();
    });
}
```

**app/Models/User.php**:

```php
class User extends Authenticatable {
    protected $fillable = [
        'name',
        'email',
        'password',
        'phone_number',
        'two_factor_code',
        'two_factor_expires_at',
    ];

    public function routeNotificationForVonage($notification) {
        return $this->phone_number;
    }
}
```

In the User Model, we also add the `routeNotificationForVonage()` method which `laravel/vonage-notification-channel` package uses to get number where to send SMS to.

**resources/views/auth/register.blade.php**:

```blade
<!-- Phone Number -->
<div class="mt-4">
    <x-input-label for="phone_number" :value="__('Phone Number')" />
    <x-text-input id="phone_number" class="block mt-1 w-full" type="text" name="phone_number" :value="old('phone_number')" required autofocus />
    <x-input-error :messages="$errors->get('phone_number')" class="mt-2" />
</div>
```

**app/Http/Controllers/Auth/RegisteredUserController.php**:

```php
class RegisteredUserController extends Controller {
    public function store(Request $request) {
        $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users'],
            'phone_number' => ['required', 'string', 'max:255'],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'phone_number' => $request->phone_number,
            'password' => Hash::make($request->password),
        ]);

        event(new Registered($user));

        Auth::login($user);

        return redirect(RouteServiceProvider::HOME);
    }
}
```

And that's it, now your application is more secure! In the future, you can add other Notification channels pretty easily.

---

## Laravel API Errors and Exceptions: How to Return Responses

API-based projects are more and more popular, and they are pretty easy to create in Laravel. But one topic is less talked about - it's error handling for various exceptions. API consumers often complain that they get "Server error" but no valuable messages. So, how to handle API errors gracefully? How to return them in "readable" form?

---

### Main Goal: Status Code + Readable Message

For APIs, correct errors are even more important than for web-only browser projects. As people, we can understand the error from browser message and then decide what to do, but for APIs - they are usually consumed by other software and not by people, so returned result should be "readable by machines". And that means HTTP status codes.

Every request to the API returns some status code, for successful requests it's usually 200, or 2xx with XX as other number. If you return an error response, it should not contain 2xx code, here are most popular ones for errors:

| Status Code | Meaning                                              |
| ----------- | ---------------------------------------------------- |
| 404         | Not Found (page or other resource doesn't exist)     |
| 401         | Not authorized (not logged in)                       |
| 403         | Logged in but access to requested area is forbidden  |
| 400         | Bad request (something wrong with URL or parameters) |
| 422         | Unprocessable Entity (validation failed)             |
| 500         | General server error                                 |

Notice that if we don't specify the status code for return, Laravel will do it automatically for us, and that may be incorrect. So it is advisable to specify codes whenever possible.

Ideally, it should contain even more details, to help API consumer to deal with the error. Here's an example of how Facebook API returns error:

```json
{
    "error": {
        "message": "Error validating access token: Session has expired on Wednesday, 14-Feb-18 18:00:00 PST",
        "type": "OAuthException",
        "code": 190,
        "error_subcode": 463,
        "fbtrace_id": "H2i12t5bn4e"
    }
}
```

Usually, "error" contents is what is shown back to the browser or mobile app. So that's what will be read by humans, therefore we need to take care of that to be clear, and with as many details as needed.

Now, let's get to real tips how to make API errors better.

---

### Tip 1. Switch APP_DEBUG=false Even Locally

There's one important setting in .env file of Laravel - it's `APP_DEBUG` which can be false or true. If you turn it on as true, then all your errors will be shown with all the details, including names of the classes, DB tables etc.

It is a huge security issue, so in production environment it's strictly advised to set this to false. But I would advise to turn it off for API projects even locally, here's why. By turning off actual errors, you will be forced to think like API consumer who would receive just "Server error" and no more information. In other words, you will be forced to think how to handle errors and provide useful messages from the API.

---

### Tip 2. Unhandled Routes - Fallback Method

First situation - what if someone calls API route that doesn't exist, it can be really possible if someone even made a typo in URL. By default, you get this response from API:

```
Request URL: http://q1.test/api/v1/offices
Request Method: GET
Status Code: 404 Not Found
{
    "message": ""
}
```

And it is OK-ish message, at least 404 code is passed correctly. But you can do a better job and explain the error with some message. To do that, you can specify `Route::fallback()` method at the end of `routes/api.php`, handling all the routes that weren't matched.

```php
Route::fallback(function(){
    return response()->json([
        'message' => 'Page Not Found. If error persists, contact info@website.com'
    ], 404);
});
```

The result will be the same 404 response, but now with error message that give some more information about what to do with this error.

---

### Tip 3. Override 404 ModelNotFoundException

One of the most often exceptions is that some model object is not found, usually thrown by `Model::findOrFail($id)`. If we leave it at that, here's the typical message your API will show:

```json
{
    "message": "No query results for model [App\\Office] 2",
    "exception": "Symfony\\Component\\HttpClient\\Exception\\NotFoundHttpException",
}
```

It is correct, but not a very pretty message to show to the end user, right? Therefore my advice is to override the handling for that particular exception. We can do that in `bootstrap/app.php` (remember that file, we will come back to it multiple times later):

```php
// Don't forget this in the beginning of file
use Illuminate\Database\Eloquent\ModelNotFoundException;

// ...

->withExceptions(function (Exceptions $exceptions) {
    $exceptions->render(function (ModelNotFoundException $e, Request $request) {
        if ($request->wantsJson()) {
            return response()->json([
                'error' => 'Entry for ' . str_replace('App\\', '', $e->getModel()) . ' not found'
            ], 404);
        }
    });
});
```

We can catch any number of exceptions in this method. In this case, we're returning the same 404 code but with a more readable message like this:

```json
{
    "error": "Entry for Office not found"
}
```

Notice: have you noticed an interesting method `$exception->getModel()`? There's a lot of very useful information we can get from the `$exception` object.

---

### Tip 4. Catch As Much As Possible in Validation

In typical projects, developers don't overthink validation rules, stick mostly with simple ones like "required", "date", "email" etc. But for APIs it's actually the most typical cause of errors - that consumer posts invalid data, and then stuff breaks. If we don't put extra effort in catching bad data, then API will pass the back-end validation and throw just simple "Server error" without any details (which actually would mean DB query error).

Let's look at this example - we have a `store()` method in Controller:

```php
public function store(StoreOfficesRequest $request) {
    $office = Office::create($request->all());
    return (new OfficeResource($office))
        ->response()
        ->setStatusCode(201);
}
```

Our FormRequest file `app/Http/Requests/StoreOfficesRequest.php` contains two rules:

```php
public function rules() {
    return [
        'city_id' => 'required|integer|exists:cities,id',
        'address' => 'required'
    ];
}
```

If we miss both of those parameters and pass empty values there, API will return a pretty readable error with 422 status code (this code is produced by default by Laravel validation failure):

```json
{
    "message": "The given data was invalid.",
    "errors": {
        "city_id": ["The city id must be an integer.", "The city id field is required."],
        "address": ["The address field is required."]
    }
}
```

As you can see, it lists all fields errors, also mentioning all errors for each field, not just the first that was caught.

Now, if we don't specify those validation rules and allow validation to pass, here's the API return:

```json
{
    "message": "Server Error"
}
```

That's it. Server error. No other useful information about what went wrong, what field is missing or incorrect. So API consumer will get lost and won't know what to do.

So I will repeat my point here - please, try to catch as many possible situations as possible within validation rules. Check for field existence, its type, min-max values, duplication etc.

---

### Tip 5. Generally Avoid Empty 500 Server Error with Try-Catch

Continuing on the example above, just empty errors are the worst thing when using API. But harsh reality is that anything can go wrong, especially in big projects, so we can't fix or predict random bugs.

On the other hand, we can catch them! With try-catch PHP block, obviously.

Imagine this Controller code:

```php
public function store(StoreOfficesRequest $request) {
    $admin = User::find($request->email);
    $office = Office::create($request->all() + ['admin_id' => $admin->id]);
    (new UserService())->assignAdminToOffice($office);
    return (new OfficeResource($office))
        ->response()
        ->setStatusCode(201);
}
```

It's a fictional example, but pretty realistic. Searching for a user with email, then creating a record, then doing something with that record. And on any step, something wrong may happen. Email may be empty, admin may be not found (or wrong admin found), service method may throw any other error or exception etc.

There are many ways to handle it and to use try-catch, but one of the most popular is to just have one big try-catch, with catching various exceptions:

```php
try {
    $admin = User::find($request->email);
    $office = Office::create($request->all() + ['admin_id' => $admin->id]);
    (new UserService())->assignAdminToOffice($office);
} catch (ModelNotFoundException $ex) {
    // User not found
    abort(422, 'Invalid email: administrator not found');
} catch (Exception $ex) {
    // Anything that went wrong
    abort(500, 'Could not create office or assign it to administrator');
}
```

As you can see, we can call `abort()` at any time, and add an error message we want. If we do that in every controller (or majority of them), then our API will return same 500 as "Server error", but with much more actionable error messages.

---

### Tip 6. Handle 3rd Party API Errors by Catching Their Exceptions

These days, web-projects use a lot of external APIs, and they may also fail. If their API is good, then they will provide a proper exception and error mechanism (ironically, that's kinda the point of this whole article), so let's use it in our applications.

As an example, let's try to make a Guzzle curl request to some URL and catch the exception. Code is simple:

```php
$client = new \GuzzleHttp\Client();
$response = $client->request('GET', 'https://api.github.com/repos/guzzle/guzzle123456');
// ... Do something with that response
```

As you may have noticed, the Github URL is invalid and this repository doesn't exist. And if we leave the code as it is, our API will throw...guess what...Yup, "500 Server error" with no other details.

But we can catch the exception and provide more details to the consumer:

```php
// at the top
use GuzzleHttp\Exception\RequestException;

//...

try {
    $client = new \GuzzleHttp\Client();
    $response = $client->request('GET', 'https://api.github.com/repos/guzzle/guzzle123456');
} catch (RequestException $ex) {
    abort(404, 'Github Repository not found');
}
```

---

### Tip 6.1. Create Your Own Exceptions

We can even go one step further, and create our own exception, related specifically to some 3rd party API errors.

```bash
php artisan make:exception GithubAPIException
```

Then, our newly generated file `app/Exceptions/GithubAPIException.php` will look like this:

```php
namespace App\Exceptions;

use Exception;

class GithubAPIException extends Exception {
    public function render() {
        // ...
    }
}
```

We can even leave it empty, but still throw it as exception. Even the exception name may help API user to avoid the errors in the future. So we do this:

```php
try {
    $client = new \GuzzleHttp\Client();
    $response = $client->request('GET', 'https://api.github.com/repos/guzzle/guzzle123456');
} catch (RequestException $ex) {
    throw new GithubAPIException('Github API failed in Offices Controller');
}
```

Not only that - we can move that error handling into `bootstrap/app.php` file:

```php
->withExceptions(function (Exceptions $exceptions) {
    $exceptions->render(function (ModelNotFoundException $e, Request $request) {
        if ($request->wantsJson()) {
            return response()->json([
                'error' => 'Entry for ' . str_replace('App\\', '', $e->getModel()) . ' not found'
            ], 404);
        }
    })
    ->render(function (GithubAPIException $e, Request $request) {
        if ($request->wantsJson()) {
            return response()->json([
                'error' => $e->getMessage()
            ], 404);
        }
    });
});
```

---

### Final Notes

So, here were my tips to handle API errors, but they are not strict rules. People work with errors in quite different ways, so you may find other suggestions or opinions, feel free to comment below and let's discuss.

Finally, I want to encourage you to do two things, in addition to error handling:

1. Provide detailed API documentation for your users, use packages like API Generator for it;
2. While returning API errors, handle them in the background with some 3rd party service like Bugsnag / Sentry / Rollbar. They are not free, but they save massive amount of time while debugging.

---

## Try-Catch in Laravel: WHEN to Use it? 10+ Practical Examples

The try-catch PHP operator is very old, and we all know its syntax. But the confusing part is WHEN to use it. In what cases? In this tutorial, I will show practical examples to explain the answer.

Notice: this article is a try-catch "practical summary", but if you want to dive deeper, we have a separate longer course Handling Exceptions and Errors in Laravel.

---

### First Pair of Examples: Eloquent VS JSON Decode

Let me explain the try-catch with two opposite examples.

**Example 1: Eloquent**

Take a look at this piece of code.

```php
try {
    User::create($request->validated());
} catch (Exception $e) {
    return redirect()->route('users.create')
        ->with('error','Operation failed: '. $e->getMessage());
}
```

It's a valid code in terms of syntax, but what is the probability of `User::create()` throwing any Exception? Pretty low, right? Also, if the data is invalid, it should be caught earlier, in the Validation phase.

**Example 2: JSON**

Compare it to this example from the Laravel framework core:

```php
/**
 * Determine if a given value is valid JSON.
 *
 * @param mixed $value
 * @return bool
 */
public static function isJson($value) {
    //... some more code
    try {
        json_decode($value, true, 512, JSON_THROW_ON_ERROR);
    } catch (JsonException) {
        return false;
    }
    return true;
}
```

Do you feel what is fundamentally different in this example? Two things:

1. We cannot "trust" the `json_decode()` method because it was not created by us.
2. We also can't trust the `$value` because it may come from different user input.

So, there's a high chance of an Exception happening. Also, we want to specify what to do in case of that Exception: instead of showing the error on the screen, we tell that JSON is not recognized and return false. Then, whoever calls that `isJson()` method decides what to do next.

---

### Three MAIN Conditions to Use Try-Catch

Based on these examples above, here's how I would summarize, in what cases you should mostly use try-catch:

1. **You Call "Risky" Code**: when your main code is an operation you don't fully control and is likely to throw an Exception. Examples: third-party APIs, external packages, filesystem operations.
2. **You've Already Validated Data**: when the existing Laravel/PHP validation mechanism doesn't catch that Exception for you.
3. **You EXPECT the Exception**: When you actually have a plan for what to do in case of that Exception, usually when catching a specific Exception.

In human analogy, it's like trying to drive from A to B without a map, with roughly knowing the route and the destination. Then, you TRY to drive there but prepare a plan B (insurance?) in case you get lost or crash somewhere.

In other words, try-catch is used as an "insurance policy" in case of a higher risk of failure. That's why you should use it in specific cases when you actually need it. You wouldn't buy the accident insurance if you just go shopping near home, right?

---

### What Do You Do in "catch"? 7+ Examples

If you use try-catch, you need to have a plan of what you do in case of Exception. So, it's time to look at more examples.

I've prepared a list of 7 different goals you may want to accomplish in case of exceptions happening. The code examples come from the Laravel core framework itself. Let's learn from the best.

#### Goal 1. Return false/NULL or other "fallback" value

The most typical case I've found is when developers want to assign a default value to the method return, if something goes wrong.

**src/Illuminate/Auth/Access/Gate.php**:

```php
class Gate implements GateContract {
    //...

    protected function methodAllowsGuests($class, $method) {
        try {
            $reflection = new ReflectionClass($class);
            $method = $reflection->getMethod($method);
        } catch (Exception) {
            return false;
        }

        if ($method) {
            $parameters = $method->getParameters();
            return isset($parameters[0]) && $this->parameterAllowsGuests($parameters[0]);
        }

        return false;
    }
}
```

This method should return a bool value, which may be true only if the parameter is valid. It returns false in all the other cases:

- If the underlying `parameterAllowsGuests()` returns false
- If the `$method` is empty
- Or... if ANY Exception happens when getting that method

Also, that's an interesting example of so-called early return. So, the try-catch mechanism doesn't necessarily have to cover the entire function; it may be used only in a specific part.

Another similar example comes from Validation functionality of Laravel:

**src/Illuminate/Validation/Concerns/ValidatesAttributes.php**:

```php
trait ValidatesAttributes {
    public function validateActiveUrl($attribute, $value) {
        if (! is_string($value)) {
            return false;
        }

        if ($url = parse_url($value, PHP_URL_HOST)) {
            try {
                $records = $this->getDnsRecords($url . '.', DNS_A | DNS_AAAA);
                if (is_array($records) && count($records) > 0) {
                    return true;
                }
            } catch (Exception) {
                return false;
            }
        }

        return false;
    }
}
```

Also, we don't necessarily catch "any" Exception. We may expect a specific one. Look at this example of Enum validation with expected TypeError:

**src/Illuminate/Validation/Rules/Enum.php**:

```php
class Enum implements Rule, ValidatorAwareRule {
    public function passes($attribute, $value) {
        if ($value instanceof $this->type) {
            return $this->isDesirable($value);
        }

        if (is_null($value) || ! enum_exists($this->type) || ! method_exists($this->type, 'tryFrom')) {
            return false;
        }

        try {
            $value = $this->type::tryFrom($value);
        } catch (TypeError) {
            return false;
        }

        // ...
    }
}
```

#### Goal 2. Show "Human-Friendly" Error Message

This is also a typical use-case: you may want to return your own styled error message/page in case of Exception.

See this example from Artisan command `php artisan down`:

**src/Illuminate/Foundation/Console/DownCommand.php**:

```php
class DownCommand extends Command {
    public function handle() {
        try {
            // ... I deliberately skip some code for simplicity
            file_put_contents(
                storage_path('framework/maintenance.php'),
                file_get_contents(__DIR__ . '/stubs/maintenance-mode.stub')
            );
        } catch (Exception $e) {
            $this->components->error(sprintf(
                'Failed to enter maintenance mode: %s.',
                $e->getMessage(),
            ));
            return 1;
        }
    }
}
```

#### Goal 3. Replace Exception With Your Custom Exception

Maybe you want to catch a specific PHP/Laravel Exception and replace it with your own custom Exception that handles error handling in your way.

```php
try {
    $relationship = $this->model->{$relationshipName}();
} catch (BadMethodCallException) {
    throw RelationNotFoundException::make($this->model, $relationshipName);
}
```

In this case, we're trying to replace the PHP `BadMethodCallException` with Laravel's `RelationNotFoundException` that would show a more human-friendly message.

#### Goal 4. Perform Action Before Exception is Thrown

Sometimes, we may want to perform some "cleanup" before the Exception is actually executed and our script is terminated.

**src/Illuminate/View/View.php**:

```php
class View implements ArrayAccess, Htmlable, Stringable, ViewContract {
    public function render($callable $callback = null) {
        try {
            $contents = $this->renderContents();
            $response = isset($callback) ? $callback($this, $contents) : null;

            // Once we have the contents of the view, we will flush the sections if we are
            // done rendering all views so that there is nothing left hanging over when
            // another view gets rendered in the future by the application developer.
            $this->factory->flushStateIfDoneRendering();

            return ! is_null($response) ? $response : $contents;
        } catch (Throwable $e) {
            $this->factory->flushState();
            throw $e;
        }
    }
}
```

The operation of `flushState()` must be performed regardless of whether the render was successful.

By the way, see that `Throwable`? It's not an Exception, is it? The thing is that there's a difference between PHP Exceptions and PHP Errors.

Examples of errors may be:

- Wrong argument count for function
- Division by zero
- TypeError (you already saw that above)

So, a `Throwable` was introduced as the base interface for any object that can be thrown via a `throw` statement, including BOTH Error and Exception. In Laravel framework core, you may find many places where it tries to catch `Throwable` to cover both Exceptions and PHP errors.

#### Goal 5. Add Extra Data To Exception

As a separate sub-case of "do something before Exception is executed", we may also add something to that Exception class.

**src/Illuminate/Validation/Validator.php**:

```php
class Validator implements ValidatorContract {
    public function validateWithBag(string $errorBag) {
        try {
            return $this->validate();
        } catch (ValidationException $e) {
            $e->errorBag = $errorBag;
            throw $e;
        }
    }
}
```

As you can see, we're just passing the parameter to the Exception class.

#### Goal 6. Just Let Exception Occur

I've seen this code many times, especially by junior developers: using try-catch but not actually doing anything in the catch block.

To be honest: in the past, I considered it a "bad practice". But, over the years, I have encountered many cases where it just makes sense. So, you expect some Exception to appear but want to ignore it, saying something like "Ok, ok, I know that something went wrong, but I still want my script to continue".

This example comes from matching the routes:

**src/Illuminate/Routing/CompiledRouteCollection.php**:

```php
class CompiledRouteCollection extends AbstractRouteCollection {
    /**
     * Find the first route matching a given request.
     */
    public function match(Request $request) {
        $matcher = new CompiledUrlMatcher(
            $this->compiled,
            (new RequestContext)->fromRequest(
                $trimmedRequest = $this->requestWithoutTrailingSlash($request)
            )
        );

        $route = null;

        try {
            if ($result = $matcher->matchRequest($trimmedRequest)) {
                $route = $this->getByName($result . '_route');
            }
        } catch (ResourceNotFoundException|MethodNotFoundException) {
            try {
                return $this->routes->match($request);
            } catch (NotFoundHttpException) {
                //
            }
        }

        if ($route && $route->isFallback) {
            try {
                $dynamicRoute = $this->routes->match($request);
                if (! $dynamicRoute->isFallback) {
                    $route = $dynamicRoute;
                }
            } catch (NotFoundHttpException|MethodNotFoundException) {
                //
            }
        }

        return $this->handleMatchedRoute($request, $route);
    }
}
```

Two things to emphasize in this example:

1. In case of Exceptions happening, the script will still continue to execute the final `handleMatchedRoute()` method at the bottom
2. Have you noticed you can do another try-catch in the catch block of the "main" try-catch?

#### Goal 7. Just Log the Exception

This use case is debatable. I often see the `Log::xxxxx()` in the catch block. This is a typical example:

```php
try {
    // Code that may throw an Exception
} catch (Exception $e) {
    // Log the message locally
    Log::debug($e->getMessage());
    // Friendlier message to display to the user
    // OR redirect them to a failure page
}
```

But personally, I disapprove of doing try-catch manually just for logging. I would probably use specific external tools like Sentry or BugSnag: they catch Exceptions automatically and group them for processing in a much more convenient way later.

#### (Bonus) Goal 8. Try-catch... FINALLY?

You don't see it very often, so I consider it a "bonus", but there's also the third part of try-catch.

**src/Illuminate/Console/View/Components/Task.php**:

```php
class Task extends Component {
    public function render($description, $task = null, $verbosity = OutputInterface::VERBOSITY_NORMAL) {
        // ... skipped some code for simplicity

        try {
            $result = ($task ?: fn () => true())();
        } catch (Throwable $e) {
            throw $e;
        } finally {
            $runTime = $task ? $this->runTimeForHumans($startTime) : '';

            $runTimeWidth = mb_strlen($runTime);
            $width = min(terminal()->width(), 150);
            $dots = max($width - $descriptionWidth - $runTimeWidth - 10, 0);

            $this->output->write(str_repeat('<fg=gray>.</>', $dots), false, $verbosity);
            $this->output->write("<fg=gray>$runTime</>", false, $verbosity);
            $this->output->writeln(
                $result !== false ? ' <fg=green;options=bold>DONE</>' : ' <fg=red;options=bold>FAIL</>',
                $verbosity,
            );
        }
    }
}
```

See this HUGE block of `finally`? In human language, it's this: no matter if the try block succeeds or fails, the result will still be shown on the screen to the user, with runtime duration numbers.

---

### So, If Not Try-Catch... Then What?

Whew. We've covered A LOT of different examples, focusing on goals explaining when you may want to use try-catch. However, what if none of them applies, but you still want to make your code more error-proof?

As mentioned in the very beginning of the article, the majority of errors in Laravel should be caught by the internal mechanism of the framework, like these:

- **Framework Methods**: functions like `User::findOrFail()` or Route-Model Binding will automatically throw a 404 page or HTTP status code
- **Validation**: with `$request->validate()` or Form Request classes - the framework will automatically redirect back to the form or return 422 HTTP status code
- **Middleware**: catch the invalid request parameters even BEFORE it gets to the Controller

From that angle, try-catch should be used as a "fallback" option when all the tools above are appropriately used. After all, that's one of the reasons we use a framework like Laravel: to take care of some things automatically for us.

---

## Laravel Testing: Mocking/Faking External 3rd Party APIs

One of the most common questions about automated testing in Laravel is how to write tests for the usage of some external API. There are three ways to do that, and I will show all of those in this article.

This is a text-based excerpt of one chapter in my course Advanced Laravel Testing. We will talk about:

- Faking HTTP requests
- Mocking Classes
- Using External Sandboxes

As an example, let's imagine you use an external service to get the information by IP address, with Laravel HTTP Client.

```php
$token = config('location.ipdata.token','');
$url = "https://api.ipdata.co/{$ip}?api-key=" . $token;
return Http::get($url)->throw()->json();
```

How would you test if it works? The code above is from a real open-source project Monica. Let's take a look at our options.

---

### Option 1. Faking HTTP Requests with Http::fake()

The project authors fake the HTTP requests for external services. They also use a thing called Fixtures, which are just pre-prepared sets of data. So, if we take a look at `tests/Fixtures`, there are prepared sets of data in JSON format. `Ipdata.json` contains an example response from an external service about IP.

So, the IP address should contain this example information:

```json
{
    "ip": "12.34.56.78",
    "is_eu": true,
    "city": "Paris",
    "region": "Île-de-France",
    "region_code": "IDF",
    "country_name": "France",
    "country_code": "FR",
    "continent_name": "Europe",
    "continent_code": "EU",
    "latitude": 0,
    "longitude": 0,
    "postal": "75000",
    "calling_code": "33",
    "flag": "https://ipdata.co/flags/fr.png",
    "emoji_flag": "🇫🇷",
    "emoji_unicode": "U+1F1EB U+1F1F7",
    "languages": [
        {
            "name": "French",
            "native": "Français"
        }
    ],
    "currency": {
        "name": "Euro",
        "code": "EUR",
        "symbol": "€",
        "native": "€",
        "plural": "euros"
    },
    "time_zone": {
        "name": "Europe/Paris",
        "abbr": "CET",
        "offset": "+0100",
        "is_dst": false,
        "current_time": "2021-11-01T00:00:00+01:00"
    },
    "threat": {
        "is_tor": false,
        "is_proxy": false,
        "is_anonymous": false,
        "is_known_attacker": false,
        "is_known_abuser": false,
        "is_threat": false,
        "is_bogon": false
    },
    "count": "0"
}
```

Now, how those example JSON responses are used in tests? This `ipdata.json` file usage can be found in the `tests/Unit/Helpers/RequestHelperTest.php` method `get_infos_from_ip()`:

```php
class RequestHelperTest extends TestCase {
    /** @test */
    public function get_infos_from_ip() {
        config(['location.ipdata.token' => 'test']);

        $body = file_get_contents(base_path('tests/Fixtures/Helpers/ipdata.json'));
        Http::fake([
            'https://api.ipdata.co/*' => Http::response($body, 200),
        ]);

        $this->assertEquals(
            [
                'country' => 'FR',
                'currency' => 'EUR',
                'timezone' => 'Europe/Paris',
            ],
            RequestHelper::infos('test')
        );
    }
}
```

Now, what does this test do?

1. First, it overwrites the config, so we don't expose and don't use the live token of that service `ipdata.co`.
2. Then, we use `Http::fake()`. So you can fake the request to any URL, here `https://api.ipdata.co/*` they use asterisks so that whatever URL with `api.ipdata.co` would be faked with the response. That response comes from the `ipdata.json` you saw earlier.
3. So we fake the API request to `api.ipdata.co` so it would not make the real HTTP request, but instead, it would return data from the `ipdata.json` file.
4. And then, finally, we assert that `RequestHelper::infos()` returns an array of:

   ```php
   [
       'country' => 'FR',
       'currency' => 'EUR',
       'timezone' => 'Europe/Paris',
   ]
   ```

What is inside of the `RequestHelper::infos()`?

```php
public static function infos($ip) {
    $ip = $ip ?? static::ip();

    if (config('location.ipstack_apikey') != null) {
        $ipstack = new Ipstack(config('location.ipstack_apikey'));
        $position = $ipstack->get($ip, true);

        if ($position !== null && Arr::get($position, 'country_code')) {
            return [
                'country' => Arr::get($position, 'country_code'),
                'currency' => Arr::get($position, 'currency.code'),
                'timezone' => Arr::get($position, 'time_zone.id'),
            ];
        }
    }

    if (config('location.ipdata.token') != null) {
        try {
            $position = static::getIpData($ip);

            return [
                'country' => Arr::get($position, 'country_code'),
                'currency' => Arr::get($position, 'currency.code'),
                'timezone' => Arr::get($position, 'time_zone.name'),
            ];
        } catch (\Exception $e) {
            // skip
        }
    }

    return [
        'country' => static::country($ip),
        'currency' => null,
        'timezone' => null,
    ];
}
```

First, it checks which external service to use - Monica project is configured to potentially use different external APIs for this. In this case, we use the `ipdata` service, so the second block is executed with `static::getIpData($ip)` inside.

In other words, the sequence is this:

1. There is some service/helper class method that calls the external API
2. We override the result of that API call with our static data and `Http::fake()`
3. In the test, we call that service/helper class and assert there are no errors

---

### Option 2. Mocking Classes

The word "mocking" is actually a more sophisticated word for faking the object, like a PHP class. Now, let's take a look at how it is implemented in Laravel.

Let's imagine we have a Product model which has `youtube_id` and `youtube_thumbnail` columns, where you will store YouTube video ID and its thumbnail, taken from the external Youtube API.

To get that thumbnail, you create a separate Service class called `YoutubeService` with the method `getThumbnailByID()`. Then, in the Controller when creating the record, if the `youtube_id` field is set, then `youtube_thumbnail` will be auto-set from `YoutubeService`.

```php
class ProductController extends Controller {
    public function store(StoreProductRequest $request, YouTubeService $youTubeService) {
        $productData = $request->validated();

        if ($request->youtube_id) {
            $productData['youtube_thumbnail'] = $youTubeService->getThumbnailByID($request->youtube_id);
        }

        $product = Product::create($productData);

        return redirect()->route('products.index');
    }
}
```

Now, what will that `YoutubeService` look like:

**app/Services/YoutubeService.php**:

```php
class YouTubeService {
    public function getThumbnailByID(string $youtubeID) {
        $response = Http::asJson()
            ->baseUrl('https://youtube.googleapis.com/youtube/v3/')
            ->get('videos', [
                'part' => 'snippet',
                'id' => $youtubeID,
                'key' => config('services.youtube.key'),
            ])->collect('items');

        return $response[0]['snippet']['thumbnails']['default']['url'];
    }
}
```

This service may be more complex, but the main thing is that it makes the API request to collect the thumbnail. The tricky part here is that we need to provide the API key: YouTube is not a public API, and it won't give us the data without the key.

We can test this behavior in PHPUnit from two angles:

1. First, test the actual service class, so that it works correctly
2. Or, you may test the actual HTTP request of your project and skip the YouTube service by faking its data.

In most cases, if you use the API correctly following the official docs, you can be pretty sure that it will return the correct result. There's quite a little chance of Youtube API goes down, right?

So, in your tests, you should better test your application behavior, assuming that the external API call will be successful. Let's see an example of Mocking.

```php
$this->mock(YouTubeService::class)
    ->shouldReceive('getThumbnailByID')
    ->with('5XywKLjCD3g')
    ->once()
    ->andReturn('https://i.ytimg.com/vi/5XywKLjCD3g/default.jpg');
```

Here, we mock (fake) the `YouTubeService` class and its `getThumbnailByID` method to which we pass the parameter. Then, we tell that it should be run only once in that request and should return the desired result.

It might seem complex at first glance, but what it means is it will NOT actually execute the method, replacing the call to that method with the result we hardcode. In our example, everything inside `getThumbnailByID()` will be ignored.

So in other words, we are not testing the Youtube API itself, we are testing that our application Service class method would be executed during the request lifecycle.

The whole test could look like this:

```php
class ProductsTest extends TestCase {
    use RefreshDatabase;

    private function createUser($isAdmin = false) {
        return User::factory()->create([
            'email' => $isAdmin ? 'admin@admin.com' : 'user@user.com',
            'is_admin' => $isAdmin
        ]);
    }

    public function test_store_product_exists_in_database() {
        $adminUser = $this->createUser(isAdmin: true);

        $this->mock(YouTubeService::class)
            ->shouldReceive('getThumbnailByID')
            ->with('5XywKLjCD3g')
            ->once()
            ->andReturn('https://i.ytimg.com/vi/5XywKLjCD3g/default.jpg');

        $product = [
            'name' => 'New product',
            'price' => 123,
            'youtube_id' => '5XywKLjCD3g',
        ];

        $response = $this->followingRedirects()->actingAs($adminUser)->post('products', $product);
        $response->assertRedirect('products');

        $this->assertDatabaseHas('products', $product);
        $latestProduct = Product::latest()->first();
        $this->assertEquals($latestProduct->name, $product['name']);
        $this->assertEquals($latestProduct->price, $product['price']);
    }
}
```

Notice we're not calling the `getThumbnailByID()` directly, we're making a POST request to the URL that points to the Controller that would call that Service method.

---

### Option 3. No Faking: Sandbox API Keys

Now, let's cover the case where you DO want to test the external service and you do want to make the request to that service, without faking it. For this, we will check the example from the open-source package Laravel Cashier.

In the main `FeatureTestCase.php` file, we have the `stripe()` method which creates the Cashier Stripe object with a real API key of the stripe.

```php
abstract class FeatureTestCase extends TestCase {
    use RefreshDatabase;

    //
    protected static function stripe(array $options = []): StripeClient {
        // ...
    }
}
```

Important point: that Stripe API Key should be from your testing environment on Stripe. In your external API, it may be called a Sandbox, or a Developer Account, or maybe you could even create a totally separate account just for testing purposes.

Then, you set those API keys in the automated test itself, or globally in the `.env` file of your testing environment on the server, or wherever you emulate that test - for example, in GitHub actions. Then, the package Cashier Stripe executes all the Stripe requests, but with your testing account.

Then, for the test itself, let's take a look at an example from CheckoutTest:

```php
class CheckoutTest extends FeatureTestCase {
    public function test_customers_can_start_a_product_checkout_session() {
        $user = $this->createCustomer('customers_can_start_a_product_checkout_session');

        $shirtPrice = self::stripe()->prices->create([
            'currency' => 'USD',
            'product_data' => [
                'name' => 'T-shirt',
            ],
            'unit_amount' => 1500,
        ]);

        $carPrice = self::stripe()->prices->create([
            'currency' => 'USD',
            'product_data' => [
                'name' => 'Car',
            ],
            'unit_amount' => 30000,
        ]);

        $items = [$shirtPrice->id => 5, $carPrice->id];
        $checkout = $user->checkout($items, [
            'success_url' => 'http://example.com',
            'cancel_url' => 'http://example.com',
        ]);

        $this->assertInstanceOf(Checkout::class, $checkout);
    }
}
```

What is happening here?

- `self::stripe()` is called multiple times
- With that testing-environment object, we create the prices twice
- With the same object, we perform the checkout.

In other words, you need to set up such tests in a way that you set up your testing sandbox credentials once in some global config, constructor method, or similar. Then, your real code would just use the real API production keys, and the testing suite would replace them with sandbox/testing credentials.

---

## All-in-One Tests: PHPUnit Data Providers and Pest Datasets

When writing automated tests, sometimes you want to repeat the same test multiple times on various data inputs. In Laravel, you can do this easily with data providers and datasets. I will show you a PHPUnit and a Pest example.

Let's say we have this Controller with the validation:

```php
class CreateTaskController extends Controller {
    public function __invoke(Request $request) {
        $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'subtasks' => ['required', 'array'],
            'subtasks.*.name' => ['required', 'string', 'max:255'],
            'subtasks.*.is_completed' => ['required', 'boolean'],
            'subtasks.*.due_date' => ['required', 'date'],
        ]);

        // ... saving the task
    }
}
```

And then, we want to test that, with different input data, we have different validation errors.

```php
class TaskCreationTest extends TestCase {
    public function test_cannot_save_task_without_name() {
        $this->postJson(route('task.store'), [
            'subtasks' => [
                [
                    'name' => 'Subtask 1',
                    'is_completed' => false,
                    'due_date' => '2024-01-01',
                ],
            ],
        ])
        ->assertStatus(422)
        ->assertJsonValidationErrorFor('name');
    }

    public function test_cannot_save_task_without_subtasks() {
        $this->postJson(route('task.store'), [
            'name' => 'Task 1',
        ])
        ->assertStatus(422)
        ->assertJsonValidationErrorFor('subtasks');
    }

    // ... other test methods for other fields
}
```

But wouldn't it be cool to have ONE method instead? To not copy-paste the same test method into another one just to assert different statuses for a different data set?

Here's how you can do it: by specifying `@dataProvider` and a separate method that returns the array of arrays.

```php
class TaskCreationTest extends TestCase {
    /**
     * @dataProvider inputAndOutputDataProvider
     */
    public function test_validation_checks($input, $statusCode, $errorField): void {
        $this->postJson(route('task.store'), $input)
            ->assertStatus($statusCode)
            ->assertJsonValidationErrorFor($errorField);
    }

    public static function inputAndOutputDataProvider(): array {
        return [
            'name is required' => [
                'input' => [
                    'subtasks' => [
                        [
                            'name' => 'Subtask 1',
                            'is_completed' => false,
                            'due_date' => '2024-01-01',
                        ],
                    ],
                ],
                'statusCode' => 422,
                'errorField' => 'name',
            ],
            'subtasks is required' => [
                'input' => [
                    'name' => 'Task 1',
                ],
                'statusCode' => 422,
                'errorField' => 'subtasks',
            ],
            'subtasks must be an array' => [
                'input' => [
                    'name' => 'Task 1',
                    'subtasks' => 'not an array',
                ],
                'statusCode' => 422,
                'errorField' => 'subtasks',
            ],
            'subtasks must be an array of arrays with name' => [
                'input' => [
                    'name' => 'Task 1',
                    'subtasks' => [
                        [
                            'is_completed' => false,
                            'due_date' => '2024-01-01',
                        ],
                    ],
                ],
                'statusCode' => 422,
                'errorField' => 'subtasks.0.name',
            ],
            // ... more test cases
        ];
    }
}
```

Here's the result when you run the `php artisan test`. As you can see, each item in the dataset has a key and a value from input, statusCode, and errorField, which then automatically become the parameters of the primary method with the same names. Convenient, isn't it?

---

### Pest Example

Recently Taylor asked the community whether Pest should become the default choice in Laravel 11. The community has split almost in half, but irrelevant of whether the switch will happen, Pest is a solid alternative, and it's worth it for me to show testing examples with both PHPUnit and Pest.

So, the same thing as above in Pest would look like this:

```php
it('tests validation checks', function ($input, $statusCode, $errorField) {
    $this->postJson(route('task.store'), $input)
        ->assertStatus($statusCode)
        ->assertJsonValidationErrorFor($errorField);
})->with('taskCreationData');
```

The main thing here is `->with('taskCreationData')`. And then you can even separate the dataset into a different file:

**tests/Feature/Datasets.php**:

```php
dataset('taskCreationData', [
    'name is required' => [
        'input' => [
            'subtasks' => [
                [
                    'name' => 'Subtask 1',
                    'is_completed' => false,
                    'due_date' => '2024-01-01',
                ],
            ],
        ],
        'statusCode' => 422,
        'errorField' => 'name',
    ],
    'subtasks is required' => [
        'input' => [
            'name' => 'Task 1',
        ],
        'statusCode' => 422,
        'errorField' => 'subtasks',
    ],
    // ... more test cases
]);
```

Result in the terminal shows all test cases passing.

---

## When (NOT) To Use Static Methods in Laravel/PHP? Practical Examples

Experienced developers often advise avoiding static methods in PHP classes. In this tutorial, let me give you a few practical Laravel/PHP examples behind this advice. When are static methods ok, and when it's best to avoid them?

---

### Independent Static Methods in Simple Classes Are OK

Let's start with an example where static methods can be absolutely fine. Imagine the Controller that uses a Service to store data:

```php
use App\Services\PropertyService;
use App\Http\Requests\StorePropertyRequest;

class PropertyController extends Controller {
    public function store(StorePropertyRequest $request) {
        PropertyService::store($request->validated());
        // ... more logic and return
    }
}
```

Why couldn't that `store()` method in the service be static? It can be!

**app/Services/PropertyService.php**:

```php
namespace App\Services;

use App\Models\Property;

class PropertyService {
    public static function store(array $propertyData): Property {
        $property = Property::create($propertyData);
        //...maybe some more logic
        return $property;
    }
}
```

And you know what? This code is totally fine. There's absolutely nothing wrong in using a Static method here because it's "stateless" - it doesn't depend on any other classes or parameters: it just gets the data and stores it in the DB.

So, on the surface, it's ok to use static methods for very simple examples. Until the code logic grows, and static becomes "not cool anymore".

---

### What if Static Method Needs CLASS PARAMETERS?

Now, let's imagine that the service `PropertyService` should be initialized with some parameter(s). For example, a city name which would later help in geolocation, in multiple methods of that class. We would do that with the PHP 8 syntax of constructor property promotion.

**app/Services/PropertyService.php**:

```php
class PropertyService {
    public function __construct(public string $cityName) {
        //
    }

    public static function store(array $propertyData): Property {
        // $this->cityName would be used in multiple methods
        $propertyData['city'] = $this->cityName;
        return Property::create($propertyData);
    }
}
```

And then, we need to call our `PropertyService` from the Controller with passing the city name to it. But... how? We just have this:

```php
PropertyService::store($propertyData);
```

We don't actually initialize the Service class properly. The answer is: we can't do it. This is one drawback and limitation of using static methods: you can't pass the parameters to that class and use constructors for this.

---

### What If Static Method Calls ANOTHER METHOD?

Now, let me show you how our class may become more complex, and then static wouldn't fit.

Imagine that `PropertyService` would have a separate private method to get the latitude/longitude coordinates by property address.

**app/Services/PropertyService.php**:

```php
class PropertyService {
    public static function store(array $propertyData): Property {
        $coordinates = $this->getCoordinates($propertyData['address']);
        $propertyData['lat'] = $coordinates[0];
        $propertyData['lon'] = $coordinates[1];

        return Property::create($propertyData);
    }

    private function getCoordinates(string $address): array {
        // For simplicity, let's hardcode results, for now
        return [0.0001, -0.0001];
    }
}
```

While this code looks ok on the surface, you will get a PHP error:

```
Using $this when not in object context
```

You see, the static method doesn't know anything about the class it is in, so it doesn't know what `$this` is. So, that's the first limitation: you can't (easily) call other methods from the same class from the static method.

Sure, there's a workaround to it: you can call `self::` instead of `$this->`, and then it would work:

```php
$coordinates = self::getCoordinates($propertyData['address']);
```

Another alternative is to make all the class methods static. Both are okay-ish, and I've seen them in real-life examples (a few of them at the end of the tutorial), but they are more like a workaround than a typical common practice.

---

### What If Static Method Calls ANOTHER CLASS?

Let's expand our OOP structure even more and introduce a second Service class. It's a pretty good practice of "separation of concerns" to have a special class for coordinates only. Let's call it `GeolocationService` and put our method there.

**app/Services/GeolocationService.php**:

```php
namespace App\Services;

class GeolocationService {
    public function getCoordinatesByAddress(string $address): array {
        return [0.0001, -0.0001];
    }
}
```

Now, how do we call it from our `PropertyService`?

```php
class PropertyService {
    public static function store(array $propertyData): Property {
        $coordinates = (new GeolocationService())->getCoordinatesByAddress($propertyData['address']);
        $propertyData['lat'] = $coordinates[0];
        $propertyData['lon'] = $coordinates[1];
        return Property::create($propertyData);
    }
}
```

It will actually work, no problem. But what if you need that `GeolocationService` in multiple methods of `PropertyService`? It's inconvenient to call `new GeolocationService()` multiple times.

In Laravel, developers are used to injecting and type-hinting classes into methods if it's auto-resolved by Laravel, but let's show the example with a constructor. So we would build the `GeolocationService` object in the constructor, with constructor property promotion, later to be used as `$this->geolocationService->...` in whichever method.

```php
class PropertyService {
    public function __construct(public GeolocationService $geolocationService) {
        //
    }

    public static function store(array $propertyData): Property {
        $coordinates = $this->geolocationService->getCoordinatesByAddress($propertyData['address']);
        // ...
    }
}
```

Can you guess what error we would get? Correct, the same: `Using $this when not in object context`. And, you would say we could use `self::` again as a workaround?

```php
self::geolocationService->getCoordinatesByAddress(...)
```

Not so fast. PHP would show this error: `Undefined constant App\\Services\\PropertyService::geolocationService`.

So, the `self::` workaround no longer works here. So, we're bumping into the same problem: we can't (easily) use internal methods or external classes from static methods.

---

### What if Static Method Needs To Be Tested with Mock?

When writing automated tests, it's a common practice to "fake" external service classes by mocking them. It allows us to test the main functionality of the application without digging deeper into how exactly that external service works: we just assume its method works, passing certain parameters to it and expecting specific results.

Let's say we have a Feature test to check if the property is saved successfully.

**tests/Feature/PropertyTest.php**:

```php
use App\Services\PropertyService;

class PropertyTest extends TestCase {
    use RefreshDatabase;

    public function test_property_stored_successfully(): void {
        $address = '16-18 Argyll Street, London';
        $response = $this->postJson('/api/properties', [
            'address' => $address
        ]);

        // This is the part I'm talking about
        $this->mock(PropertyService::class)
            ->shouldReceive('store')
            ->with(['address' => $address])
            ->once();

        $response->assertStatus(200);
    }
}
```

As you can see, we're testing if our class's method `store()` is called once. But, after running the `php artisan test`, we see this error:

```
FAILED  Tests\Feature\PropertyTest > property stored successfully
InvalidCountException
Method store(['address' => '16-18 Argyll Street, London']) from Mockery_2_App_Services_PropertyService
```

So, if you want to mock a static method in a class, it wouldn't work either. In other words, globally speaking, static methods may be a problem when running automated tests.

---

### So When We SHOULD Use Static Methods?

I don't know if you got the feeling from my examples above, but here's the summary. You may use static methods if they are independent of other classes, their states, or other external variables.

In other words, you can look at static methods as global helpers, just living inside some class, for better grouping. For example, `Carbon::parse()`, which we use for parsing the time, is a helper for the Carbon class.

Otherwise, if your method is part of an interconnected OOP structure with multiple classes, static methods should be used only very carefully and only temporarily before the refactoring in the future.

Sure, it may seem that your application is small and would never grow big, so it doesn't matter, but part of our jobs as developers is thinking about the future, to make the code maintainable for the team if the project skyrockets from a business point of view.

---

### Open-Source Examples with Static Methods

Finally, we will look at three open-source examples where static methods are used appropriately, in my opinion.

#### Example 1. Monica: DateHelper

**app/Helpers/DateHelper.php**:

```php
namespace App\Helpers;

use Carbon\Carbon;

class DateHelper {
    public static function parseDateTime($date, $timezone = null): ?Carbon {
        if (is_null($date)) {
            return null;
        }

        if ($date instanceof Carbon) {
            // ok
        } elseif ($date instanceof \DateTimeInterface) {
            $date = Carbon::instance($date);
        } else {
            try {
                $date = Carbon::parse($date, $timezone);
            } catch (\Exception $e) {
                // Parse error
                return null;
            }
        }

        $appTimezone = config('app.timezone');

        if ($date->timezone !== $appTimezone) {
            $date->setTimezone($appTimezone);
        }

        return $date;
    }
    // ... many more methods around date/time
}
```

As you can see, these static methods are just a helper class around dates, with almost no external dependencies except the Carbon class, which is a part of the Laravel application anyway. So there's no point in making those helpers non-static because they don't save the "state" of any object.

#### Example 2. BookStack: ApiToken Expiry

Here's an Eloquent model with one static method.

**app/Api/ApiToken.php**:

```php
class ApiToken extends Model {
    // ...
    public static function defaultExpiry(): string {
        return Carbon::now()->addYears(100)->format('Y-m-d');
    }
}
```

How is that method called elsewhere in the application? Here are a few examples.

**app/Api/UserApiTokenController.php**:

```php
class UserApiTokenController extends Controller {
    public function store(Request $request, int $userId) {
        // ...
        $token = (new ApiToken())->forceFill([
            'name' => $request->get('name'),
            // ...
            'expires_at' => $request->get('expires_at') ?: ApiToken::defaultExpiry(),
        ]);
    }
}
```

This example shows a single static method in the Model which acts almost like a constant from the config, just expanded into a method with its own logic instead of being just a number or a string.

#### Example 3. Akauting: Str Utility

**app/Utilities/Str.php**:

```php
use Illuminate\Support\Collection;
use Illuminate\Support\Str as IStr;

class Str {
    public static function getInitials($value, $length = 2) {
        $words = new Collection(explode(' ', $value));

        // if name contains single word, use first N character
        if ($words->count() == 1) {
            $initial = static::getInitialFromOneWord($value, $words, $length);
        } else {
            $initial = static::getInitialFromMultipleWords($words, $length);
        }

        $initial = strtoupper($initial);

        if (language()->direction() == 'rtl') {
            $initial = collect(mb_str_split($initial))->reverse()->implode('');
        }

        return $initial;
    }

    public static function getInitialFromOneWord($value, $words, $length) {
        $initial = (string) $words->first();

        if (strlen($value) == $length) {
            $initial = IStr::substr($value, 0, $length);
        }

        return $initial;
    }

    public static function getInitialFromMultipleWords($words, $length) {
        // otherwise, use initial char from each word
        $initial = new Collection();

        $words->each(function ($word) use ($initial) {
            $initial->push(IStr::substr($word, 0, 1));
        });

        return static::selectInitialFromMultipleInitials($initial, $length);
    }

    public static function selectInitialFromMultipleInitials($initials, $length) {
        return $initials->slice(0, $length)->implode('');
    }
}
```

The method is used in a few places as Eloquent Accessors:

**app/Models/Common/Item.php**:

```php
public function getInitialsAttribute($value) {
    return Str::getInitials($this->name);
}
```

**app/Models/Common/Contact.php**:

```php
public function getInitialsAttribute($value) {
    return Str::getInitials($this->name);
}
```

Again, this `Str` is a helper class for getting the initials of a person, which is created to avoid repeating the code in both of those Accessors above. Personally, I would maybe just call the class more clearly, like `InitialsHelper` instead of just `Str`. The `Str` class has a static method, `getInitials()`, which uses other internal methods of the same class. Then, all those methods are forced to be static, too: you can't call `$this->getInitialFromOneWord()` - as there's no `$this` in static, remember?

---

## Service Providers in Laravel 11: Main Things You Need To Know

Service Providers have been the core functionality of Laravel since the beginning. However, in Laravel 11, the list of providers changed, with only AppServiceProvider left. So, what do developers need to know now?

---

### Quick Theory: Main Purpose of Service Providers

The primary purpose of the service providers is to be the central place for registering classes or various global settings. In my opinion, it should have been called "Class Configuration" or something similar, not a Service Provider, to avoid confusion. But we need to work with what we have, right?

In the `AppServiceProvider`, you would typically register singletons, event listeners, and optional extra configurations for various Laravel features like API resources, polymorphic relations, etc.

---

### Default "Empty" AppServiceProvider

After you install Laravel 11, the `AppServiceProvider` looks like this:

**app/Providers/AppServiceProvider.php**:

```php
namespace App\Providers;

use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
    }
}
```

What's the difference between the `register()` and `boot()` methods? The short explanation is that the `register()` method for all providers is called earlier than the `boot()` method.

- `register()`: here, you can add simple binding and singletons.
- `boot()`: this is where you can perform tasks that may depend on other registered providers. Here, you can add macros, event listeners, define gates, etc.

Now, let's look at the usage examples for both methods.

---

### Example Use-Cases: register() Method

You can register a singleton in the service provider, ensuring only one instance exists throughout your application.

#### Example 1. Filament: Register Custom Login Page

We overwrite the response using Singleton here with a custom response class.

```php
public function register(): void {
    $this->app->singleton(
        \Filament\Http\Responses\Auth\Contracts\LoginResponse::class,
        \App\Http\Responses\LoginResponse::class
    );
}
```

#### Example 2. Telescope: Register it Only Locally

Here's another example from the Laravel Telescope package if you want to use the Telescope only in a local environment.

```php
public function register(): void {
    if ($this->app->environment('local')) {
        $this->app->register(\Laravel\Telescope\TelescopeServiceProvider::class);
        $this->app->register(\TelescopeServiceProvider::class);
    }
}
```

#### Example 3. MongoDB: Register a Cache Driver

Another example is for registering a cache driver.

```php
use App\Extensions\MongoStore;
use Illuminate\Contracts\Foundation\Application;
use Illuminate\Support\Facades\Cache;

public function register(): void {
    $this->app->booting(function () {
        Cache::extend('mongo', function (Application $app) {
            return Cache::repository(new MongoStore);
        });
    });
}
```

---

### Example Use-Cases: boot() Method

Next, after the `register()` method is executed, Laravel processes the `boot()` method for all providers. Here are the examples of what we can do here:

#### Example 1. Prevent Lazy Loading

```php
use Illuminate\Database\Eloquent\Model;

public function boot(): void {
    Model::preventLazyLoading(
        $this->app->isProduction()
    );
}
```

#### Example 2. Define Permissions: Gates

The definition of Gates is typically put in the `AppServiceProvider`, too.

```php
use App\Models\Post;
use App\Models\User;
use Illuminate\Support\Facades\Gate;

public function boot(): void {
    Gate::define('update-post', function (User $user, Post $post) {
        return $user->id == $post->user_id;
    });
}
```

#### Example 3. API Resource: Remove "data"

When working with APIs, you may remove response wrapping with the data key.

```php
use Illuminate\Http\Resources\Json\JsonResource;

public function boot(): void {
    JsonResource::withoutWrapping();
}
```

#### Example 4. Register Custom Blade Components

Manually registering Blade components.

```php
use Illuminate\Support\Facades\Blade;

public function boot(): void {
    Blade::component('package-alert', Alert::class);
}
```

#### Example 5. Blade Component: Customize Namespace

Or, autoloading component classes by convention.

```php
use Illuminate\Support\Facades\Blade;

public function boot(): void {
    Blade::componentNamespace('Nightshade\Views\Components', 'nightshade');
}
```

#### Example 6. Polymorphic Relation: MorphMap

The last example is forcing the use of a name other than a fully qualified class name when storing a "type" for the polymorphic relationship.

```php
use Illuminate\Database\Eloquent\Relations\Relation;

public function boot(): void {
    Relation::enforceMorphMap([
        'post' => 'App\Models\Post',
        'video' => 'App\Models\Video',
    ]);
}
```

These are only a few use-cases. For more examples, just click here to see how many times "AppServiceProvider" is mentioned in the official Laravel docs.

---

### "Obsolete" Service Providers: Laravel 11 vs Older Versions

Before Laravel 11, there were five service providers in the default installation in the `app/Providers` folder:

- `AppServiceProvider.php`
- `AuthServiceProvider.php`
- `BroadcastServiceProvider.php`
- `EventServiceProvider.php`
- `RouteServiceProvider.php`

Each service provider was responsible for its own configuration. For example, `RouteServiceProvider` had everything about routes, and `EventServiceProvider` had events, listeners, and Eloquent observers.

Since Laravel 11, service providers have been given a clean-up. Everything is now "baked" into the framework and can be changed in one file, `bootstrap/app.php`.

Example: in the older `RouteServiceProvider` we had the rate limit setter and providing routes. Also, a constant `HOME` with a link to some page.

```php
class RouteServiceProvider extends ServiceProvider {
    public const HOME = '/home';

    public function boot(): void {
        RateLimiter::for('api', function (Request $request) {
            return Limit::perMinute(60)->by($request->user()?->id ?: $request->ip());
        });

        $this->routes(function () {
            Route::middleware('api')
                ->prefix('api')
                ->group(base_path('routes/api.php'));

            Route::middleware('web')
                ->group(base_path('routes/web.php'));
        });
    }
}
```

In Laravel 11, these were moved away:

- There's no const `HOME`: instead, the route's name should be used
- The routes are set in the `bootstrap/app.php` file as parameters in the `withRouting()` method
- Also, by default, there are no API routes: you need to install them with `php artisan install:api`

**bootstrap/app.php**:

```php
return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        //
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })->create();
```

---

### You Can Still Create Custom Service Providers

Even if you get only one service provider by default, you can still create as many as you need. If you want to separate logic from different providers, you still can do that. Let's say you need a few View macros, shares, etc. Using an artisan command, you can create a `ViewServiceProvider`.

```bash
php artisan make:provider ViewServiceProvider
```

In the `ViewServiceProvider`, add all the logic that you need. Remember to register all your service providers in the `bootstrap/providers.php` file.

**bootstrap/providers.php**:

```php
return [
    App\Providers\AppServiceProvider::class,
    App\Providers\ViewServiceProvider::class,
];
```

A great example of having multiple service providers is how Filament uses them. Each Service Provider is for a separate panel with its set of global configurations.

---

### Service Providers for Packages

A separate topic for service providers is creating Laravel packages. In that case, having a service provider is a must because it is a connection between your package and Laravel. In the Service Provider, you provide your package config file, load migrations, routes, language files, etc.

Laravel can automatically load your package service provider if it is defined in the `composer.json`:

```json
"extra": {
    "laravel": {
        "providers": [
            "Barryvdh\\Debugbar\\ServiceProvider"
        ]
    }
}
```

---

## Composer in Laravel: 9 Useful Features

### 1. Versioning Syntax Options

Do you know the difference between the `1.3.*`, `^1.3.` and `~1.3` versions? Composer uses quite a complex versioning system with a variety of operators. Let's look at the most common syntax options:

```json
{
    "vendor/package": "1.3.2",      // exactly 1.3.2
    "vendor/package": ">1.3.2",     // anything above 1.3.2
    "vendor/package": "<1.3.2",     // anything below 1.3.2
    "vendor/package": "1.3.*",      // >=1.3.0 <1.4.0
    "vendor/package": "1.*",        // >=1.0.0 <2.0.0
    "vendor/package": "^1.3.2",     // >=1.3.2 <2.0.0
    "vendor/package": "^1.3",       // >=1.3.0 <2.0.0
    "vendor/package": "^1.3.2",     // >=1.3.2 <2.0.0
    "vendor/package": "^0.3.2",     // >=0.3.2 <0.4.0
    "vendor/package": "~1.1.0",     // >=1.1.0 <2.0.0
}
```

There are more combinations supported by Composer, but you will mostly encounter these.

---

### 2. Check Outdated Packages

```bash
composer outdated
```

And it will give you a list of packages with newer versions. In this list, you can see all the direct packages that have newer versions available. Some of them will automatically update with the `composer update` command, but some of them might require manual version change.

---

### 3. Bumping Versions

Last year Composer introduced a new command `composer bump`. Its main job is setting your application up with strict versions of packages.

For example, we have Laravel 10 installed:

```json
"require-dev": {
    "laravel/framework": "10.0"
}
```

But that might break our application if we update it to a newer version. Even minor updates could have some impact. So if you prefer to use strict stable versions, you can run:

```bash
composer bump
```

Which will update your `composer.json` file to:

```json
"require-dev": {
    "laravel/framework": "10.5.0"
}
```

Then, running `composer update` will not update any major or minor version of the package, it will stay stable at strictly `10.5.0`.

---

### 4. Security Audit For Packages

Security is a big concern for any application, and using vulnerable packages might lead to a disaster. Composer has a built-in command to check for any known vulnerabilities in your packages:

```bash
composer audit
```

Once you run this command, you'll see something like this. This means that in our case we have 1 package with a known vulnerability.

---

### 5. Find Package Dependencies

You might run into a case where you won't be able to install a new package because of a conflict. A typical example is when you have a package with a specific version requirement, while there's already one installed with a different version. To check what's using a package, you can use:

```bash
composer depends vendor/package
```

This will give you a list of all packages that use it. Now you can check if you really need all of them, or if you have newer versions that would resolve a conflict.

---

### 6. Composer Scripts

If you ever looked at the `composer.json` file of default Laravel skeleton, you may have noticed a `scripts` section:

```json
{
    "scripts": {
        "post-autoload-dump": [
            "Illuminate\\Foundation\\ComposerScripts::postAutoloadDump",
            "@php artisan package:discover --ansi"
        ],
        "post-update-cmd": [
            "php artisan vendor:publish --tag=laravel-assets --ansi --force"
        ],
        "post-root-package-install": [
            "php -r \"file_exists('.env') || copy('.env.example', '.env');\""
        ],
        "post-create-project-cmd": [
            "php artisan key:generate --ansi"
        ]
    }
}
```

So what do those scripts do? Well, you can add a command that runs on specific actions. For example, if you want to run a command after `composer update` you can add it to `post-update-cmd`:

```json
{
    "scripts": {
        "post-update-cmd": [
            "php artisan vendor:publish --tag=laravel-assets --ansi --force",
            "php artisan migrate"
        ]
    }
}
```

And now, every time you run `composer update` it will run migrations automatically. You can even define your own scripts:

```json
{
    "scripts": {
        "post-update-cmd": [
            "php artisan vendor:publish --tag=laravel-assets --ansi --force"
        ],
        "migrate": [
            "php artisan migrate"
        ]
    }
}
```

This allows you to run `composer migrate` to run migrations. This is especially great if you have custom actions that need to be run to set up the local environment.

A few more ideas for scripts:

- Post-install: Create a `.env` file if it does not exist and generate the application key
- Post-update: Run tests automatically

These might not seem like much, but it automates a few steps!

---

### 7. Composer.lock File

While it might seem obvious what the `composer.lock` file does, it's important to understand the reasons behind its existence.

Let's see if you understand it correctly. Here's a quick explanation:

- `composer.json` file is used to define what packages you want to install
- `composer.lock` file is used to define what packages are already installed (with exact versions, and dependencies)

This file should be pushed to the repository to ensure that your teammates and staging/production servers have exactly the same versions of packages. Otherwise, you might run into a case where your application works locally, but not on the production/teammate server.

This file should NOT be modified manually. Otherwise, you might easily break your application.

All in all, the goal of this file is to be "on the same page" with the team and to ensure that your application works the same in all environments.

---

### 8. Composer Install Flags

The command `composer install` has many different flags available on it. Here's a quick list of the most useful ones:

- `--dry-run` - Shows what would be installed/updated, but does not install/update anything
- `--no-dev` - Does not install packages from the `require-dev` section. Great for production server!
- `--ignore-platform-reqs` - Ignores platform requirements (php & extensions). While it's dangerous and can cause bugs/issues, it might be useful (or even necessary) if you're running on a different platform than your application is designed for.
- `--ignore-platform-req` - Similar to the above, but ignores a specific platform requirement. For example, if you're running on PHP 8, but your application is designed for PHP 7.4, you can use `--ignore-platform-req=php` to ignore the PHP version requirement. Again, dangerous!
- `--optimize-autoloader` - Optimizes autoloader for production, which makes it faster. Great for production server!
- `--no-interaction` - Does not ask for any input. Useful for CI/CD pipelines. And sometimes used in production as well.

To give an example, the typical production deployment command may include something like this:

```bash
composer install --no-dev --optimize-autoloader
```

As it will not install any dev packages (for example, PHPUnit or Laravel Breeze) and will optimize autoloader for production, making it faster.

---

### 9. Register Custom Files: Great for Helpers

Sometimes you might need to add some custom functionality to Laravel, like a global helper function that will be available in all your application. You can do so by adding a file to `app/helpers.php` and then registering that file in `composer.json`:

```json
{
    "autoload": {
        "files": [
            "app/helpers.php"
        ]
    }
}
```

This means that whatever you have in the `app/helpers.php` file will be available globally to be used anywhere. Great for some custom functionality!

---

## Dealing With Money in Laravel/PHP: Best Practices

When working with money in your Laravel projects, whether it's product prices or invoice total order amounts, we need to be extremely careful not to miscalculate something. Luckily, there are best practices and tools to help us with that, let's explore them in this article.

What we'll cover:

- Typical (and wrong) Money Behavior: Floats
- One Step Better: Integers
- Special PHP Packages For Money
- Laravel Way: Custom Casts
- Currency Conversion
- Specific Laravel Packages/Wrappers

Let's get into it!

---

### Typical (and wrong) Money Behavior: Floats

How do you save data in the database when you need to work with things like product price, or order total? Since the amount of money is a float - like $3.45, the logical way would be to store it the same way in the database.

```php
$table->decimal('price', 8, 2); // 8 is total digits, 2 is decimal digits
```

And then, whenever you need to show the price in Blade, you do something like:

```blade
Total price: {{ number_format($product->price, 2) }}
```

In the code above, we need `number_format()` so that 9.1 would be shown as 9.10, with two digits. In most cases, this approach should work fine, as long as you have one currency in your project and you're not doing a lot of calculations with those fields.

But the way how programming languages and database engines work with calculating floats, you may encounter a rounding problem. Meaning, you may have incorrect calculations by 0.01 if the wrong roundings add up.

If you are not in the mood to read those articles, and if you want to just trust me, I will simplify it for you: **NEVER STORE MONEY VALUES AS FLOATS IN THE DATABASE.** There, I said it.

---

### One Step Better: Integers

Instead of saving money as floats like dollars with cents, you should store them as cents only. So, instead of having a float/decimal field with a value like 1.23, you create an integer field with the value 123.

At first, it may feel weird. In real life no one is calculating money in cents, right? But don't worry, we won't show it on the page as cents. We will transform them while getting from the database and set the cents amount before saving them into the database.

In Laravel, for this, you would typically use Model Attributes: Accessors and Mutators.

```php
class Product extends Model {
    protected function price(): Attribute {
        return Attribute::make(
            get: fn ($value) => $value / 100,
            set: fn ($value) => $value * 100,
        );
    }
}
```

Or, in the older syntax (which still works in the latest Laravel version):

```php
class Product extends Model {
    protected function getPriceAttribute($value) {
        return $value / 100;
    }

    protected function setPriceAttribute($value) {
        $this->attributes['price'] = $value * 100;
    }
}
```

So, when someone fills out the form and enters 123.45 as a value, it is transformed into 12345 in the database. And when the value needs to be shown later in some table, it is transformed back from a database integer value to a human-friendly 123.45.

Now, there are a few exceptions to notice.

**Exception no.1**: not all the world currencies have two digits, like cents or pennies. According to this Wikipedia article, there are at least 9 world countries with currencies that have 3-4 decimal digits: Tunisian dinar, Bahrain dinar, and others. If you work with those currencies, then you still need to save data in integer, just divide/multiply by 1000 in case of 3 digits, and by 10,000 in case of 4 digits.

**Exception no.2**: likewise, some countries have NO decimal digits at all, the same Wikipedia article lists 17 countries like this. For those, no transformations are needed at all, just save money amount as it is.

**Exception no.3**: you may want to store more decimal numbers if it's needed according to your accounting logic. For example, the price of some very price-sensitive items may be not $0.01, but $0.0123, and then rounding the total price at the very last step of the purchase. Then you would store 123 in the database, so you work with the maximum needed numbers of decimal digits, in the lowest denomination.

But even with those exceptions, you get the idea: save the value as an integer, and multiply/divide every time. Works quite well, until it may be not enough.

---

### Special PHP Packages For Money

So far, we've been looking at money as just a number: integer or float. But in real life, money is a more complicated object: what about currency and its rate? Sure, your project may deal with only one currency, but what about multiple currencies? How to save data then: two fields in the DB? How to perform calculations?

A solution to all those questions lies in a term called value object, or a similar term is data transfer object. Those require a separate tutorial (planned it in the future), but, in short, it means creating an object with properties inside. Money is a very suitable example of a value object.

A quick example from MoneyPHP package:

```php
use Money\Currency;
use Money\Money;

$fiver = new Money(500, new Currency('USD'));
```

So, we create a `Money` object, which allows us later to transform that object into whatever we want, with many features of the PHP package.

```php
$value1 = Money::EUR(800); // 8.00
$value2 = Money::EUR(500); // 5.00
$value3 = Money::EUR(600); // 6.00

$result = $value1->add($value2, $value3); // 19.00
```

There are two popular packages to deal with money in PHP:

- moneyphp/money
- brick/money

Here's the example of that second package `brick/money`:

```php
use Brick\Money\Money;

$money = Money::of(50, 'USD');

echo $money->plus('4.99');  // USD 54.99
echo $money->minus(1);      // USD 49.00
echo $money->multipliedBy('1.999'); // USD 99.95
echo $money->dividedBy(4);  // USD 12.50
```

A more interesting example:

```php
$money = Money::of(100, 'USD');
[$a, $b, $c] = $money->split(3); // USD 33.34, USD 33.33, USD 33.33
```

On the surface, both packages perform the same thing: transforming the initial money value into an object, with many transformation features available to use with that object.

How would it look in a typical Laravel project? As you may have understood, storing data in the database doesn't change: you still store it in an integer. And if you work with multiple currencies, you store the currency code, too. So, in the database migrations we have this:

```php
Schema::create('orders', function (Blueprint $table) {
    $table->id();
    $table->integer('price');
    $table->string('currency')->default('USD');
    $table->timestamps();
});
```

Then, if we have an order with price 7907 (meaning 79 dollars and 7 cents) and currency USD in the database, we can have this Controller:

```php
public function show(Order $order) {
    return view('orders.show', [
        'id' => $order->id,
        'price' => Money::ofMinor($order->price, $order->currency)->formatTo('en_US'),
    ]);
}
```

In the blade, we show the data like this:

```blade
Order ID: {{ $order->id }} ({{ $order->price }})
```

Result: "Order ID: 1 ($79.07)". As you can see, we didn't put the $ sign upfront, we didn't divide by 100, and we didn't format anything manually. The Money package takes care of everything, we just need to call `->formatTo('en_US')` with the locale we want. Convenient, isn't it?

---

### Laravel Way: Custom Casts

On top of those PHP packages, Laravel gives us even more power: we don't need to create `Money::ofMinor()` every time, and we can use Custom Casts, so that `$order->price` field would automatically be transformed to a `Money` object.

We run:

```bash
php artisan make:cast Money
```

It generates the file `app/Casts/Money.php` which we fill like this:

```php
class Money implements CastsAttributes {
    public function get($model, string $key, $value, array $attributes) {
        return \Brick\Money\Money::ofMinor($attributes['price'], $attributes['currency']);
    }

    public function set($model, string $key, $value, array $attributes) {
        if (! $value instanceof \Brick\Money\Money) {
            return $value;
        }

        return $value->getMinorAmount()->toInt();
    }
}
```

And then we assign that class to the Model.

**app/Models/Order.php**:

```php
use App\Casts\Money;

class Order extends Model {
    protected $casts = [
        'price' => Money::class
    ];
}
```

Finally then, in the Controller, we don't need to perform any transformations, we can just pass the `$order` object, and perform formatting in the Blade:

```php
class OrderController extends Controller {
    public function show(Order $order) {
        return view('orders.show', compact('order'));
    }
}
```

Blade file:

```blade
Order ID: {{ $order->id }}
Price: {{ $order->price->formatTo('en_US') }}
```

As you can see, `$order->price` is already a Money object, and we can use `->formatTo()` directly on that. Similarly to how Laravel by default has `created_at` and `updated_at` fields as Carbon objects, so with timestamps in a Blade file, we can do something like `{{ $order->created_at->diffForHumans() }}`.

Notice: in the Cast class, there's a `get()` and a `set()` method. The first one is clear, but the second one `set()` is more tricky, because it depends on what is passed to the price field: in some cases, it may be just an integer (then we just return it as `$value`), but maybe you would have it as Money object, then you would need to perform transformation like `$value->getMinorAmount()->toInt()`.

---

### Currency Conversion

Now, we're storing the currency, but what's the use of it if we don't convert it to other currencies? Of course, the topic of conversion is huge in itself and worth a separate long article, but let's see what possibilities we have in the `brick/money` package, for example.

The package is shipped with a specific class `Brick\Money\CurrencyConverter`, which accepts an exchange rate provider parameter. Several implementations of the rate provider are in the package. `ConfigurableProvider`: This provider starts with a blank state, and allows you to add exchange rates manually.

So, in the model, we define this Accessor:

```php
use Brick\Math\RoundingMode;
use Brick\Money\CurrencyConverter;
use Brick\Money\ExchangeRateProvider\ConfigurableProvider;

class Order extends Model {
    public function getPriceEurAttribute() {
        $exchangeRateProvider = new ConfigurableProvider();
        $exchangeRateProvider->setExchangeRate('USD', 'EUR', '0.9123');

        $converter = new CurrencyConverter($exchangeRateProvider);

        return $converter->convert(
            moneyContainer: $this->price,
            currency: 'EUR',
            roundingMode: RoundingMode::DOWN
        );
    }
}
```

This Accessor returns `$order->price_eur` as a Money object, and then in the Blade, we can do something like this:

```blade
Price: {{ $order->price->formatTo('en_US') }}
{{ $order->price_eur->formatTo('en_US') }}
```

Result: "Price: $57.15 (€52.13)".

Also, there are other Currency Providers:

- `PDOProvider`: reads exchange rates from a database table
- `BaseCurrencyProvider`: for the quite common case where all your available exchange rates are relative to a single currency

Also, you can write your own provider, implementing the `ExchangeRateProvider` interface and the method `getExchangeRate()`.

With all those providers, you can also implement to get the exchange rates from external APIs like this one, or datasets like this XML provided by the European Central Bank, and crawl the data regularly from there into your database.

---

### Specific Laravel Packages/Wrappers

Finally, we get down specifically to Laravel tools around money. So far, we've been discussing `brick/money` and `moneyphp/money` which are PHP packages, is there anything for Laravel? Glad you asked.

- **akaunting/laravel-money** - This package intends to provide tools for formatting and conversion of monetary values in an easy, yet powerful way for Laravel projects. It's a standalone package, meaning it's not a wrapper over any PHP package from above. On top of creating the Money object, it also provides Helpers, Blade directives, and Components:

```php
Money::USD(500);
money(500, 'USD');
@money(500, 'USD')
<x-money amount="500" currency="USD" />
<x-currency currency="USD" />
```

Also, there are a few wrapper packages like `cknow/laravel-money` which abstracts MoneyPHP mentioned above, also adding Laravel features like custom casts, helpers, and Blade directives.

---

### Conclusion: Money is Hard

These are just a few possible solutions and tools how to store and format money value in your Laravel projects. Real-life scenarios are even more difficult: we haven't covered examples like calculating the invoice values with taxes and fraction values of the items, rounding in specific conditions, and many more parameters provided by the packages above.

But I hope this article will give you enough overview to understand the ecosystem and the context, and then you would dive deeper based on your specific project needs.

---

## UUID in Laravel: All You Need To Know

If you want to replace DB auto-increment IDs with something more sophisticated, one of the solutions is UUID. In this article, I will show you how UUID columns work in Laravel, and what are the options and tools to use them.

---

### What is UUID and Why You Would Need It?

If we take a look at Wikipedia, this is the definition: "A universally unique identifier (UUID) is a 128-bit label used for information in computer systems. The term globally unique identifier (GUID) is also used." This term comes not from Laravel or PHP, it's a general concept for IT projects, to uniquely identify records.

Some UUID examples:

```
b898564a-4ce8-4114-9067-142b437075ae
236d75e7-b7e2-4114-af8f-7b9e9cf32ed9
b7c91937-74b2-4230-97cf-92433cc6dd9a
```

You would save these identifiers in the database, instead of (or in addition to) a typical ID column. So, if you have these URLs in your project:

```
yourproject.com/posts/1
yourproject.com/transactions/123/edit
```

With UUID, they would look like this:

```
yourproject.com/posts/b898564a-4ce8-4114-9067-142b437075ae
yourproject.com/transactions/236d75e7-b7e2-4114-af8f-7b9e9cf32ed9/edit
```

Why would you do that? A few reasons. Two of them are more practical for any project, others are more theoretical for bigger systems.

1. **They cannot be guessed**: from the security point of view, these kinda-encoded URLs don't give any chance to guess the ID of another record that may belong to another user.
2. **They hide the real numbers**: if you have only 3 records in the database but don't want your visitors to know that your startup is small, UUIDs are to the rescue.
3. **Database insert is more flexible**: typical insert with auto-increment IDs takes additional DB resources to generate that ID. If we switch that responsibility to the application, we potentially free DB resources.
4. **Database scalability**: if we need to split the database into servers, or merge with another database if acquired by another startup, there won't be conflicts in IDs.

Ok, now let's get from why to the how.

---

### UUID as Primary Key

In Laravel, this feature became much easier since v9.30. These are the things you need to do:

In the migration file, have this:

```php
$table->uuid('id')->primary();
```

Instead of:

```php
$table->id();
```

Then, in the Model, have this trait:

```php
use Illuminate\Database\Eloquent\Concerns\HasUuid;
use Illuminate\Database\Eloquent\Model;

class Article extends Model {
    use HasUuid;

    // ...
}
```

And that's it, you save the record with Eloquent and get UUID auto-generated for you:

```php
$article = Article::create(['title' => 'Traveling to Europe']);
echo $article->id; // b898564a-4ce8-4114-9067-142b437075ae
```

If you work with older Laravel versions, you would need to generate the UUID manually. There are a few different ways to do it, but the most typical one involved a Trait anyway, just Laravel 9.30 introduced its own "official" Trait.

Previously, you would create something like this:

**app/Traits/Uuid.php**:

```php
namespace App\Traits;
use Illuminate\Support\Str;

trait Uuid {
    protected static function boot() {
        parent::boot();
        static::creating(function ($model) {
            $model->id = (string)Str::uuid();
        });
    }

    public function getIncrementing() : bool {
        return false;
    }

    public function getKeyType() : string {
        return 'string';
    }
}
```

As you can see, in addition to generating the UUID, we also override two properties of the Eloquent Model: disable the auto-increments and specify that the primary key is a string now, and not an integer anymore.

And then we add this Trait to our Model:

```php
use App\Traits\Uuid;

class Post extends Model {
    use HasFactory, Uuid;
    //...
}
```

And then, the URL part would work well automatically even with Route Model Binding. So if you do:

```php
Route::resource('posts', PostController::class);

// PostController
public function show(Post $post) {
    //...
}
```

It will automatically form the URL with the UUID field.

---

### What About Foreign Keys?

We replaced the auto-increment ID with our UUID, so what about other tables related to it? For example, if we have a Post model with UUID as a primary key, what should be inside the Comment model with `->belongsTo(Post::class)`?

In migrations, there's a specific field type:

```php
$table->foreignUuid('post_id')->constrained();
```

It's identical to a `foreignId()` method, meaning it would create both the field and the foreign key. You don't need to change anything else in the Eloquent model, and you can still use the same `->belongsTo()` method.

Yes, it means that the same long string like "b898564a-4ce8-4114-9067-142b437075ae" will be also stored in the comments DB table, as well as the posts DB table. And this is one of the disadvantages of the UUIDs - you need more DB storage for them.

---

### UUID as Secondary Key

Another way (and I personally prefer this one) is to leave a typical ID as default, and add a UUID column as an additional field. So, migration would look like this:

```php
$table->id();
$table->uuid('uuid');
// ... all other fields
```

Then, the new Laravel 9.30 way doesn't apply because it works only for primary keys, so we need to put our own Trait, just filling in the UUID:

**app/Traits/Uuid.php**:

```php
namespace App\Traits;
use Illuminate\Support\Str;

trait Uuid {
    protected static function boot() {
        parent::boot();
        static::creating(function ($model) {
            $model->uuid = (string)Str::uuid();
        });
    }
}
```

As you can see, in this case, we don't override anything with increments and the key, we leave Eloquent defaults as they are.

And then add the Trait to the Model:

```php
use App\Traits\Uuid;

class Post extends Model {
    use HasFactory, Uuid;
    // ...
}
```

So, saving data is done, but the additional work with this approach is that we need to manually specify to "hide" the ID field and perform the lookup search by UUID instead.

A few options here. If you use just the `show()` method with Route Model Binding, you can define the key directly in the Route:

```php
Route::get('/posts/{post:uuid}', [PostController::class, 'show']);
```

If you use the full Resource Controller, then it's better to specify the UUID as the key in the Model itself:

```php
use App\Traits\Uuid;

class Post extends Model {
    use HasFactory, Uuid;

    // ...

    public function getRouteKeyName() {
        return 'uuid';
    }
}
```

Then, you can safely use `Route::resource()`, and all the `show()` / `edit()` / `update()` / `destroy()` methods will lookup the model by UUID.

What is the benefit of this approach? Well, we have the best of both worlds:

- We still have auto-incremented ID for internal usage, so we would know how many records we have, we can order by them quickly when using SQL Client or in Eloquent queries.
- But we don't expose that ID to the public, so our app users work only with the non-guessable UUID.

---

### Are UUIDs Slower? Yes, But By How Much?

Some of you may think: if we store UUIDs in the database and perform queries by them, they should be quite slow, as they are strings and not integers, right? So they are slower to query, and even their indexing may take more resources. And you're right, UUIDs are somewhat a hit to performance, in MySQL and other databases.

But, looking at those benchmarks, I was wondering: when would you reach the stage where this performance would actually be noticeable? In my career, I've been working with smaller projects, where DB tables reached 100,000 records or even less, so for those numbers, you should not feel any performance difference for UUIDs. Also, of course, you should index the UUID column.

---

### UUID Versions and ULID

The last thing worth mentioning is that there are different versions or "generations" of UUIDs. You can read about them in this article, at the moment of writing this post there are eight different versions.

**Version 1: Gregorian Time** - This version of UUID combines a timestamp, node value (in the form of a MAC address from the local computer's network interface), and a clock sequence to ensure uniqueness.

**Version 2: DCE Security** - This version of UUID is the same as Version 1, except the clock_seq_low field is replaced with a local domain and the time_low field is replaced with a local identifier.

**Version 3: Name-based (MD5)** - This version of UUID hashes together a namespace and a name to create a deterministic UUID. The hashing algorithm used is MD5.

**Version 4: Random** - This version creates a UUID using truly-random or pseudo-random numbers.

**Version 5: Named-based (SHA-1)** - This version of UUID hashes together a namespace and a name to create a deterministic UUID. The hashing algorithm used is SHA-1.

**Version 6: Reordered Time** - This version of UUID combines the features of a version 1 UUID with a monotonically increasing UUID.

**Version 7: Unix Epoch Time** - This version of UUID combines a timestamp-based on milliseconds elapsed since the Unix Epoch- and random bytes to create a monotonically increasing, sortable UUID without the privacy and entropy concerns associated with version 1 and version 6 UUIDs.

**Version 8: Custom** - This version of UUID allows applications to generate custom identifiers in an RFC-compatible format.

Their differences are about algorithms and how to ensure the uniqueness of those identifiers. Do you actually need to know all those versions? To be honest, probably not. Currently, the Laravel implementation uses UUID v4 but will switch to UUID v7 from Laravel 10. And if you want to use specific packages for UUIDs, Ben Ramsey's package supports UUID v8.

To make matters even more confusing, there are also ULIDs: Universally Unique Lexicographically Sortable Identifiers. You can read its specification here on Github, and if you do want to use them, the good news is that Laravel supports UUID out of the box, with the same Laravel 9.30 update, you just need to use a different Trait: `use HasUlids;` instead of `HasUuids;`.

---

### Conclusion: Do You Need To Be Unique?

In my experience, UUIDs are great when you actually need them and when you have a clear reason to make your structure more complex and introduce universally unique identifiers. For a smaller project, you don't really need to hide/protect your auto-incremented IDs that much, probably. Worst case, you may set the increment value in MySQL to some 12345, huh?

---

## Laravel API Versioning: All You Need To Know About V1/V2

Have you ever used an external API and specified its version? For example, have you noticed the `/v1/` in the URL of `https://api.openai.com/v1/models`? In this tutorial, I will explain how to use similar versioning for our own APIs we create with Laravel.

In this long tutorial, we will discuss these topics:

- WHY we need versioning?
- How to enable V1 from the beginning
- WHEN to implement V2?
- HOW to implement V2?
- Minor versions like v1.1
- Date-based version numbers
- Versioning with headers

A lot to cover. Let's go!

---

### WHY We Need Versioning? What Problem Does It Solve?

If we take OpenAI, for example, here's the screenshot from their API documentation:

```bash
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "OpenAI-Organization: YOUR_ORG_ID"
```

Have you noticed the `/v1/` as a part of the URL? That's the version. That "version 1" means stable methods/parameters/results for everyone who would consume that API version. If they introduce breaking changes for some methods, like renaming parameters or returned result structure, that may be a candidate for a future `/v2/`.

The same logic applies not only to external APIs. What about Laravel packages? If you use, for example, `spatie/laravel-permission` version 5, you expect it to work stable, but what if they decide to change some methods? They would likely do that in version 6, right?

Even Laravel itself is a package called `laravel/framework`. And with each new version, there's an upgrade guide with potential breaking changes, small or big. If any of those changes are introduced in a "minor" 10.x version like 10.x and not 11.0, developers may be unhappy because their code would break.

So, in a broader sense, the word API means the interface, the set of strict rules for the available methods, which would be consumed by API client(s). Without the versioning, it would all be unstable, and the projects on the consumer's side would break with any change in the API.

That's why we need v1, v2, etc. Especially if you don't have any control of the consumers of the API, the most significant example is mobile applications: you can't force everyone always to upgrade apps on their phones, right?

Of course, version numbers could have a different logic, like v1.2.4, or even numbered by the release date, like 2023-04-28. We will talk about all of that in detail below.

Generally speaking, you may not need API versioning if the only consumer of that API is yourself in your front-end code. Then you can make changes on both the front and back end and make it work. But even then, you never know when the project will expand and needs Android/iOS applications and a bigger team of developers. So the earlier you introduce versioning, the better.

---

### Enable V1 From The Beginning

Introducing `/v1/` as a part of Laravel API endpoints is pretty straightforward:

**Step 1. Prefix all the default endpoints from the `routes/api.php` file with `/v1`.**

It is done in the `bootstrap/app.php` by setting the `apiPrefix` in the `withRouting()` method. Later, if you have v2, you will add another `Route::group()` with v2 prefix:

**bootstrap/app.php**:

```php
return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
        apiPrefix: 'api/v1',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->alias([
            'guest' => \App\Http\Middleware\OnlyGuestsAllowedMiddleware::class
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })->create();
```

**Step 2. When generating Controllers, provide not only `/Api` as a prefix but also add `/v1`:**

```bash
php artisan make:controller Api/V1/ProjectController
```

I've seen people use uppercase V1 and lowercase v1. It's your personal preference.

**Step 3 (optional). Prefix other `/app` files, too.**

```bash
php artisan make:resource V1/ProjectResource
php artisan make:request V1/StoreProjectRequest
```

This one depends on the situation. There's a chance that in v2, those files will stay the same, and you don't need that prefix.

And that's it! You then continue working on V1, and the future V2 creator will be able to write their code without touching/breaking V1.

Of course, if you don't add that v1 from the beginning, it's not the end of the world. Your API will still work. When the time for v2 comes, you have "API with no version that means version 1" and "API with version 2". But for API consumers, especially if it's a public API, that version number adds an extra feeling of trust that it's a stable version and will likely not change/break soon. So that v1 acts more like a stamp of approval from your team that API is usable.

---

### WHEN To Implement V2?

Before we get to the "how", let's quickly discuss the when. If you're just adding a few new fields to the database to be returned from the API, this is a non-breaking change, in most cases.

```php
class ApartmentDetailsResource extends JsonResource {
    public function toArray(Request $request): array {
        return [
            // Older fields
            'name' => $this->name,
            'type' => $this->apartment_type->name,
            'size' => $this->size,
            'beds_list' => $this->beds_list,
            'bathrooms' => $this->bathrooms,
            'facility_categories' => $this->facility_categories,

            // New OPTIONAL fields added to the DB
            'wheelchair_access' => $this->wheelchair_access,
            'pets_allowed' => $this->pets_allowed,
            'smoking_allowed' => $this->smoking_allowed,
            'free_cancellation' => $this->free_cancellation,
            'all_day_access' => $this->all_day_access,
        ];
    }
}
```

And then add more filters in the API Controller:

```php
class PropertySearchController extends Controller {
    public function __invoke(Request $request) {
        $properties = Property::query()
            // Older filters
            ->when($request->city, function($query) use ($request) {
                $query->where('city_id', $request->city);
            })
            // Added new filters:
            ->when($request->wheelchair_access, function ($query) use ($request) {
                $query->whereHas('apartments', function ($query) use ($request) {
                    $query->where('wheelchair_access', $request->wheelchair_access);
                });
            })
            ->when($request->pets_allowed, ...)
            ->when($request->smoking_allowed, ...)
            ->when($request->free_cancellation, ...)
            ->when($request->all_day_access, ...)
            ->get();
    }
}
```

The example above is NOT a breaking change if all those fields and parameters are introduced as optional. So, you're still on v1, then.

Another example would be "a few breaking changes". If it's just a few methods, you can work around them by introducing new methods or new parameters with default values. Until you actually feel the need for a full v2.

Personally, I like to think about v2 as a whole new version of the entire project. It's the point when you re-think something fundamental in your architecture, change the database structure potentially, and then release the API with new changes.

In other words, it's the time when you can no longer "duct-tape" the current API endpoints without breaking them. You can think about it the same way as when you rewrite the project from scratch: when adding new features on top of the current codebase becomes too "painful" and "hacky".

Also, v2 may be a significant change in how API should be consumed: different authentication mechanisms, rebranding of the project, etc.

---

### HOW To Implement V2

The process of introducing a new version depends on how different it is from the current version.

First, we need to take care of the internal non-public changes and only then expose them to API in different versions. In other words, we first work on Migrations/Models/Factories and all internal data structures. Then, we decide what and how we will change in the "public" part: in Controllers, Routes, and API Resources if you use them.

With Routes, the typical scenario is simple, as already mentioned above. Add another Route in the `withRouting()` method within `then` parameter:

**bootstrap/app.php**:

```php
return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
        apiPrefix: 'api/v1',
        then: function () {
            Route::middleware('api')
                ->prefix('api/v2')
                ->group(base_path('routes/api_v2.php'));
        },
    )
    ->withMiddleware(function (Middleware $middleware) {
        //
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })->create();
```

Notice: Alternative approach is to use subdomain routing for the versions and have something like `v2.yourdomain.com`, but personally, I'm not a big fan of this approach, as we're not really dealing with the website URLs here and version numbers may be passed differently in the future, like in Headers (will demonstrate that later).

Then, depending on how drastic the changes are, I see two main approaches:

1. In case of not that many changes: Just copy-duplicate all the Controller/Route files into their V2 folders and then remove/change things one by one
2. In case of many changes: create V2 folders from scratch and start filling the files one by one

---

#### Practical Example

Let's imagine an example based on the same Booking.com API course mentioned above. Let's assume that there's a new requirement to save not only the booking itself but also all the guests with their names and birth dates. A new legal requirement.

**Step 1. Internal DB Changes**

New DB Table:

```php
Schema::create('booking_guests', function (Blueprint $table) {
    $table->id();
    $table->foreignId('booking_id')->constrained();
    $table->string('first_name');
    $table->string('last_name');
    $table->date('birth_date');
    $table->timestamps();
});
```

New Model:

**app/Models/BookingGuest.php**:

```php
class BookingGuest extends Model {
    use HasFactory;

    protected $fillable = [
        'booking_id',
        'first_name',
        'last_name',
        'birth_date',
    ];
}
```

New relationship in the old Model:

**app/Models/Booking.php**:

```php
public function guests() {
    return $this->hasMany(BookingGuest::class);
}
```

**Step 2. Exposing V2 in API Resource**

```php
class BookingResourceV2 extends JsonResource {
    public function toArray(Request $request): array {
        return [
            'id' => $this->id,
            // ... other old fields
            'guests' => $this->whenLoaded('guests', BookingGuestResource::collection($this->guests))
        ];
    }
}
```

**Step 3. Exposing V2 in Routes**

```php
bootstrap/app.php:
return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
        apiPrefix: 'api/v1',
        then: function () {
            Route::middleware('api')
                ->prefix('api/v2')
                ->group(base_path('routes/api_v2.php'));
        },
    )
    // ...
```

And then, inside that new Route file, we have this:

**routes/api_v2.php**:

```php
use App\Http\Controllers\Api\V2\User\BookingController;

Route::middleware('auth:sanctum')->group(function () {
    // ...
    Route::prefix('user')->group(function () {
        Route::resource('bookings', BookingController::class)->withTrashed();
    });
});
```

This is just one example change for a few columns related to one Route/Controller. As you can see, it comes down to adding a bunch of V2 namespaces and prefixes everywhere, potentially duplicating a lot of functionality.

If you have more internal classes like `app/Services`, then you need to make individual decisions:

- Whether to duplicate them for v1/v2
- Or, use the same internal classes, just re-package their results on the Controller/Resource level

Finally, a quick note: remember to write automated tests for both versions. I personally prefer to store them separately, like the `tests/Feature/Api/V2` subfolder. I hope you already have tests for the v1, but if you don't, then you have double work to do: you need to ensure that your v2 doesn't break the older v1, as clients will still be using that version.

---

### Why So Drastic: Minor Versions Like v1.1

As I mentioned in the very beginning, Laravel packages also act as APIs, and they release minor versions all the time: Laravel itself has a cycle of weekly minor releases, like v10.3, v10.4, and so on.

Those minor releases should NOT introduce any breaking changes. You probably have seen the negative vibe in the Laravel community if some Laravel 9.x changes the old syntax somewhere.

So, in your APIs, you may go with that incremental approach as well.

Strictly speaking, according to the semantic versioning (semver), the version number vX.Y.Z should follow three parts:

- X is a MAJOR version, which means breaking changes, often released once every year or a few years
- Y is a MINOR version, which means new functionality and small non-breaking changes, often released weekly/monthly
- Z is a PATCH version, which mostly means bug-fixing. Multiple patch versions per day may be released if needed.

But regarding API consumers, you may visually flag only the major version. So, the part of your URL endpoint may be `/api/v2/[something]`, but internally, you would know that you're on v2.13.3, for example.

In other words, the minor/patch versions are for your internal team and for customer support to be able to identify the bugs and which version they were on. Also, you may put the information on your official documentation page and/or releases page, giving more information to your API consumers about the new functionality or when specific bugs were fixed.

---

### Date-Based Version Numbers: GitHub and Stripe

Until now, we've been referring to new versions as numbers: v1, v2, etc. But you don't have to call them that. Popular companies like GitHub and Stripe use the API versions based on the date when they were released.

If you use Stripe, you can find this list of versions on your Developer Dashboard:

```
API version
2022-11-15  Latest
2020-03-02
2016-03-07  Default
```

For GitHub, in 2022, they released a blog post, explaining the change from previously used V3 to the new date-based versioning, starting with the version called 2022-11-28. That version is actually their latest version until this day, at the time of writing this article in July 2023, so for more than 7 months, they didn't need to release any backward-incompatible new version with breaking changes.

---

### Alternative: Versioning with Headers

We are used to the API version being in the URL itself, like `v1.domain.com` or `domain.com/api/v1`. But there's another way to do it - using headers. This allows your URL to be clean and have a single endpoint for all the versions. But it comes at a cost, so let's talk about it.

The whole idea behind the header version is to swap Routes without changing the URL. It is done by using a header and processing it in Route Service Provider. An example is taken from the koel/koel repository.

**NOTICE**: This example uses older syntax before Laravel 11.

**app/Providers/RouteServiceProvider.php**:

```php
use Illuminate\Foundation\Support\Providers\RouteServiceProvider as ServiceProvider;
use Illuminate\Support\Facades\Route;
use Webmozart\Asset\Asset;

class RouteServiceProvider extends ServiceProvider {
    protected $namespace = 'App\Http\Controllers';

    public function map(): void {
        self::loadVersionAwareRoutes('web');
        self::loadVersionAwareRoutes('api');
    }

    private static function loadVersionAwareRoutes(string $type): void {
        $version = request()->header('Api-Version', 'v1');
        $basePath = base_path('routes/' . $type . '/' . $version . '.php');

        if (file_exists($basePath)) {
            Route::middleware($type)
                ->namespace('App\Http\Controllers\\' . ucfirst($type) . '\\' . $version)
                ->group($basePath);
        }
    }
}
```

Then, the Middleware must be added to the `app/Http/Kernel.php` file:

```php
protected $middleware = [
    // ...
    \Illuminate\Foundation\Http\Middleware\ConvertEmptyStringsToNull::class,
    ApiHeadersMiddleware::class,
];
```

And, of course, we need a place to set our current API version:

**config/app.php**:

```php
// ...
'name' => env('APP_NAME', 'Laravel'),
'latestApiVersion' => 'v2',
// ...
```

And lastly, we'll modify the Middleware to return the headers:

**app/Http/Middleware/ApiHeadersMiddleware.php**:

```php
public function handle(Request $request, Closure $next) {
    $response = $next($request);
    $response->header('Api-Version', $request->header('Api-Version', 'v1'));
    $response->header('Api-Latest-Version', config('app.latestApiVersion'));
    $response->header('Api-Has-Newer-Version', $request->header('Api-Version', 'v1') != config('app.latestApiVersion'));
    return $response;
}
```

That's it. Next time you make a request, you will get these headers:

```
GET http://booking-com-simulation-laravel.test/test
HTTP/1.1 200 OK
Server: nginx/1.25.1
Content-Type: application/json
...
X-Api-Version: v1
X-Api-Latest-Version: v2
X-Api-Has-Newer-Version: 1
```

Now your API clients can check if there's a new version available right from the headers!

---

### Conclusion: "It Depends"

In this lengthy tutorial, we've discussed many details and the most straightforward approaches to API versioning. As with most things in programming, the approach you choose depends on your specific requirements, team preferences, and the complexity of your application.

---

## Laravel Multiple Model Search: Queries, Scout, Packages

If you want to search in multiple Eloquent models - like posts, videos, and courses - there are a lot of different ways, with or without external packages and tools. Let's explore them in this article.

First, the example we will be working on. Three simple DB tables:

- `posts`
- `videos`
- `courses`

Each table has its Eloquent model, and we want to query those tables and get results like this:

**Search results**:

**Posts**:

- Molestiae animi et.
- Ad quis commodi.

**Videos**:

- Molestiae impedit.

**Courses**:

- No results.

---

### Simple: Three Separate Queries

This is the most straightforward, almost "dumb" way to perform the task. Why group or optimize something, if you can just query the tables separately?

**Controller**:

```php
$keyword = request('keyword');
$results['posts'] = Post::where('title', 'like', '%' . $keyword . '%')->get();
$results['videos'] = Video::where('title', 'like', '%' . $keyword . '%')->get();
$results['courses'] = Course::where('title', 'like', '%' . $keyword . '%')->get();

return view('search', compact('results'));
```

And then in the Blade, you just show three separate almost identical blocks:

```blade
<h2 class="text-2xl mb-4">Search results</h2>

<div class="font-bold mt-2 mb-2">Posts:</div>
@if ($results['posts']->count())
    <ul class="list-inside">
        @foreach ($results['posts'] as $post)
            <li class="list-disc">{{ $post->title }}</li>
        @endforeach
    </ul>
@else
    No results.
@endif

{{-- Same for videos and courses --}}
```

So there you go, the result is here, nothing more to write in this tutorial, right? Well... I will disappoint you: there are other, more elegant ways.

---

### Laravel Scout with Database Driver

If you want to avoid long "like" statements in the Controller above, especially if you want to perform the search in a few columns of each model, Laravel Scout may help.

```php
// Without Scout:
Post::where('title', 'like', '%' . $keyword . '%')->get();

// With Scout:
Post::search($keyword)->get();
```

In other words, we're offloading the search logic to a separate search engine, instead of Controller.

Historically, Laravel Scout has been an engine to perform a text-based search with external systems, like Algolia or Elasticsearch. But since Laravel 9, you can use a database driver.

First, we install Scout:

```bash
composer require laravel/scout
php artisan vendor:publish --provider="Laravel\Scout\ScoutServiceProvider"
```

Then, in the `config/scout.php` file we need to specify that we use the "database" driver:

```php
'driver' => env('SCOUT_DRIVER', 'database'),
```

Or, of course, you can specify it in your `.env` file as `SCOUT_DRIVER=database`.

Then, we add the `Searchable` logic into all three of our Eloquent models.

**app/Models/Post.php**:

```php
use Laravel\Scout\Searchable;

class Post extends Model {
    use Searchable;

    public function toSearchableArray() {
        return [
            'title' => $this->title,
        ];
    }
}
```

**app/Models/Video.php**:

```php
use Laravel\Scout\Searchable;

class Video extends Model {
    use Searchable;

    public function toSearchableArray() {
        return [
            'title' => $this->title,
        ];
    }
}
```

**app/Models/Course.php**:

```php
use Laravel\Scout\Searchable;

class Course extends Model {
    use Searchable;

    public function toSearchableArray() {
        return [
            'title' => $this->title,
        ];
    }
}
```

In all those three models, we specify to search only in the `title` column, which is named coincidentally the same. In your real case, the search criteria and field names may be different.

And then, in the Controller, we can do this:

```php
$keyword = request('keyword');

$results['posts'] = Post::search($keyword)->get();
$results['videos'] = Video::search($keyword)->get();
$results['courses'] = Course::search($keyword)->get();

return view('search', compact('results'));
```

All the searches will return the full Eloquent models by default, so the Blade part doesn't change - we're doing the `@foreach` over each of those three parts.

---

### Laravel Scout with External Driver?

I've already mentioned a few Scout drivers above. The question is: why you would use them, instead of the default Database driver?

Systems like Algolia or Meilisearch are specifically built for text-based search. It means they will store the search index and perform the search more optimally. Not only that, they have additional functions like "fuzzy search" (you love when Google fixes your typos, right?) and various settings on how to sort/filter the results, without changing your code.

In this article, I will not give you examples of those, because the code of our Controller and Blade View wouldn't change, you would only change the search engine that operates.

Out of the box, Laravel supports Algolia and Meilisearch. There is a fundamental difference between those:

- **Algolia** is a service: free only with a limited number of records/searches, but very easy to install and configure
- **Meilisearch** is a free open-source software that you need to install and configure yourself. But they also have a cloud-based premium version, like Algolia.

There's also Elasticsearch that used to be very popular so you may find a lot of Laravel tutorials about it, but not as many since Meilisearch took over its popularity, in recent years. Mostly, because Elasticsearch doesn't have the default Laravel Scout driver, you need to use a package like this one.

---

### Spatie Laravel Searchable: Grouped Results

What if we wanted to perform one sentence in the Controller instead of three? Also, what if we wanted to have one `@foreach` loop in the results instead of three separate ones? Well, the Spatie package `laravel-searchable` to the rescue.

Let's see what it can do for us. We install it:

```bash
composer require spatie/laravel-searchable
```

Then, our Models should implement the `Searchable` interface and add the `getSearchResult()` method, to specify which fields would exist in the result:

**app/Models/Post.php**:

```php
use Spatie\Searchable\Searchable;
use Spatie\Searchable\SearchResult;

class Post extends Model implements Searchable {
    public function getSearchResult(): SearchResult {
        return new \Spatie\Searchable\SearchResult(
            $this,
            $this->title,
        );
    }
}
```

**app/Models/Video.php**:

```php
use Spatie\Searchable\Searchable;
use Spatie\Searchable\SearchResult;

class Video extends Model implements Searchable {
    public function getSearchResult(): SearchResult {
        return new \Spatie\Searchable\SearchResult(
            $this,
            $this->title,
        );
    }
}
```

**app/Models/Course.php**:

```php
use Spatie\Searchable\Searchable;
use Spatie\Searchable\SearchResult;

class Course extends Model implements Searchable {
    public function getSearchResult(): SearchResult {
        return new \Spatie\Searchable\SearchResult(
            $this,
            $this->title,
        );
    }
}
```

Again, these models look almost identical in our case, but you may also specify the URL for the click from the search results page:

```php
class Post extends Model implements Searchable {
    public function getSearchResult(): SearchResult {
        $url = route('posts.show', $this->slug);

        return new \Spatie\Searchable\SearchResult(
            $this,
            $this->title,
            $url
        );
    }
}
```

Then, in the Controller, we have just this:

```php
use Spatie\Searchable\Search;

$results = (new Search())
    ->registerModel(Post::class, 'title')
    ->registerModel(Video::class, 'title')
    ->registerModel(Course::class, 'title')
    ->search(request('keyword'));

return view('search', compact('results'));
```

And then, the most important thing - the results are automatically grouped for us!

```blade
@forelse($results->groupByType() as $type => $modelSearchResults)
    <div class="font-bold mt-2 mb-2">{{ ucfirst($type) }}</div>
    <ul class="list-inside">
        @foreach($modelSearchResults as $searchResult)
            <li class="list-disc">
                {{ $searchResult->title }}
            </li>
        @endforeach
    </ul>
@empty
    No results.
@endforelse
```

So, there's only ONE `@foreach` instead of three separate ones. Now, the downside of this is that if you don't have results for any of those three models, then they will not be part of `$results` at all. But maybe that's exactly the behavior you want. Your personal choice is whether to use this package.

---

### Alternative No-Grouping Package: Cross Eloquent Search

Another well-known Laravel package to search in multiple Eloquent models is `protonemedia/laravel-cross-eloquent-search`. The logic is pretty simple to the Spatie package above, but the results are NOT grouped, so you will have one `@foreach` of all results in Blade, but will have to show the prefix of `class_basename()` to show which model it is.

We install the package:

```bash
composer require protonemedia/laravel-cross-eloquent-search
```

Then, we may NOT need to configure anything in the Models!

And our Controller looks like this:

```php
use ProtoneMedia\LaravelCrossEloquentSearch\Search;

$results = (new Search())
    ->registerModel(Post::class, 'title')
    ->registerModel(Video::class, 'title')
    ->registerModel(Course::class, 'title')
    ->search(request('keyword'));

return view('search', compact('results'));
```

Finally, in the Blade, we have something like this:

```blade
@foreach($results as $searchResult)
    <li class="list-disc">
        {{ class_basename($searchResult) }}:
        {{ $searchResult->title }}
    </li>
@endforeach
```

As you can see, `class_basename($searchResult)` will return just the PHP class, which is, in our case, exactly what we need: "Post", "Video", or "Course".

So, use this package if you want to have just one ungrouped list of all possible results.

---

### Conclusion: Global Search is Simple. Or Hard

As you saw above, there are multiple ways to search in multiple models, depending on how you want to present your results. With external drivers powered by Laravel Scout, this topic of a text-based search may go much deeper, with external functionality and performance optimizations. But these are topics for separate advanced tutorials or courses.

---

## Multiple Models Search: into One Collection with Pagination

In this tutorial, we will create a simple search from three Models and will use Laravel Collections to combine them into one collection to show results in the front-end. Also, we will make the table row background color to be based on the Model. And finally, we will add pagination to the Collection to show results with the pagination links.

In the end, we will have a similar result to this: A table with search results from multiple models, each row colored differently based on the model type.

---

### Controller

In the search form, input has the name of `query` and because the form uses the GET method, after submitting the form we are getting to URL similar to `/search?query=`. In the controller, we can get the query parameter using Request.

Using all of this, we can search this:

```php
use Illuminate\Http\Request;

class SearchController extends Controller {
    public function __invoke(Request $request) {
        $posts = Post::where('title', 'like', '%' . $request->input('query') . '%')->get();
        $courses = Course::where('title', 'like', '%' . $request->input('query') . '%')->get();
        $videos = Video::where('title', 'like', '%' . $request->input('query') . '%')->get();
    }
}
```

Now that we have all results, we can add them to one collection. To do that, we first need to create a new collection and use the `push()` method to add items to the end of the collection.

```php
class SearchController extends Controller {
    public function __invoke(Request $request) {
        $posts = Post::where('title', 'like', '%' . $request->input('query') . '%')->get();
        $courses = Course::where('title', 'like', '%' . $request->input('query') . '%')->get();
        $videos = Video::where('title', 'like', '%' . $request->input('query') . '%')->get();

        $results = collect();
        $results->push($posts, $courses, $videos);
    }
}
```

After this, `$results` will give a similar result to this:

```php
Illuminate\Support\Collection {
    #items: array:3 [
        0 => Illuminate\Database\Eloquent\Collection {
            #items: array:2 [
                0 => App\Models\Post {},
                1 => App\Models\Post {}
            ]
        }
        1 => Illuminate\Database\Eloquent\Collection {
            #items: array:3 [
                0 => App\Models\Course {},
                1 => App\Models\Course {},
                2 => App\Models\Course {}
            ]
        }
        2 => Illuminate\Database\Eloquent\Collection {
            #items: array:3 [
                0 => App\Models\Video {},
                1 => App\Models\Video {},
                2 => App\Models\Video {}
            ]
        }
    ]
}
```

But in this structure, we cannot iterate through all data easily. Now, we need to make this multidimensional collection into a single dimension. For that, we just need to use the `flatten()` method and return the result to the view.

```php
class SearchController extends Controller {
    public function __invoke(Request $request) {
        $posts = Post::where('title', 'like', '%' . $request->input('query') . '%')->get();
        $courses = Course::where('title', 'like', '%' . $request->input('query') . '%')->get();
        $videos = Video::where('title', 'like', '%' . $request->input('query') . '%')->get();

        $results = collect();
        $results->push($posts, $courses, $videos);

        return view('search', ['results' => $results->flatten()]);
    }
}
```

Now, we have a Collection in a nice easily iterable structure:

```php
Illuminate\Support\Collection {
    #items: array:8 [
        0 => App\Models\Post {},
        1 => App\Models\Post {},
        2 => App\Models\Course {},
        3 => App\Models\Course {},
        4 => App\Models\Course {},
        5 => App\Models\Video {},
        6 => App\Models\Video {},
        7 => App\Models\Video {}
    ]
}
```

---

### Blade View

All that's left is to show results. We just can use `@forelse` to go through all results, and `@empty` to write if no results were found. And using `instanceof` we can change the background of the table row for a specific result.

```blade
<tbody class="bg-white divide-y divide-gray-200 divide-solid">
    @forelse($results as $result)
        <tr @class([
            'bg-green-50' => $result instanceof App\Models\Post,
            'bg-indigo-50' => $result instanceof App\Models\Video,
            'bg-amber-50' => $result instanceof App\Models\Course,
        ])>
            <td class="px-6 py-4 whitespace-no-wrap text-sm leading-5 text-gray-900">
                {{ $result->title }}
            </td>
            <td class="px-6 py-4 whitespace-no-wrap text-sm leading-5 text-gray-900">
                {{ $result->created_at }}
            </td>
        </tr>
    @empty
        No results found.
    @endforelse
</tbody>
```

---

### Pagination

Of course, you might have many results, and for that, you would want to paginate results. But collections don't have an out-of-box method to paginate. To do that we have two ways:

1. Use package `spatie/laravel-collection-macros`
2. Create macro yourself

Both ways code will be the same. To add macros you typically would add them in the `boot()` of a service provider.

**AppServiceProvider**:

```php
use Illuminate\Support\Collection;
use Illuminate\Support\ServiceProvider;
use Illuminate\Pagination\LengthAwarePagination;

class AppServiceProvider extends ServiceProvider {
    public function boot(): void {
        Collection::macro('paginate', function ($perPage = 15, $total = null, $page = null, $pageName = 'page') {
            $page = $page ?: LengthAwarePagination::resolveCurrentPage($pageName);

            return new LengthAwarePagination(
                $this->forPage($page, $perPage),
                $total ?: $this->count(),
                $perPage,
                $page,
                [
                    'path' => LengthAwarePagination::resolveCurrentPath(),
                    'pageName' => $pageName,
                ]
            );
        });
    }
}
```

Now you can add the `paginate()` method to the `$results`.

```php
class SearchController extends Controller {
    public function __invoke(Request $request) {
        // ... previous code

        return view('search', ['results' => $results->flatten()->paginate(10)]);
    }
}
```

Don't forget, when adding `links()` to show pagination, to add `withQueryString()` so that when going through pages `$query` parameter would be appended.

```blade
{{ $results->withQueryString()->links() }}
```

---

## Store Laravel Global Settings in the Database (with Caching)

Do you store Laravel global settings in the config files? Would you want them to be editable without touching the code? Let's build a Settings page where you can change things quickly.

Notice: In this simple tutorial we won't use any packages for this, but at the end, I will give a few additional links for extra resources using packages.

---

### 1. Setup new Laravel project

For this tutorial, we will start with a new Laravel project with Laravel Breeze as a starter kit.

---

### 2. DB Structure: Settings Model with Migration and Seeder

```bash
php artisan make:model Setting -mcs
```

Let's add the `key` and `value` columns to our migration file. We ensure that the key is always unique and that value can have a null value.

**database/migrations/2023_05_12_040715_create_settings_table.php**:

```php
return new class extends Migration {
    public function up(): void {
        Schema::create('settings', function (Blueprint $table) {
            $table->id();
            $table->string('key')->unique();
            $table->string('value')->nullable();
            $table->timestamps();
        });
    }
};
```

In the model, allow `key` and `value` attributes to be mass assignable by adding the `$fillable` property.

**app/Models/Setting.php**:

```php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Setting extends Model {
    use HasFactory;

    protected $fillable = ['key', 'value'];
}
```

Let's add some initial entries into the seeder:

**database/seeders/SettingSeeder.php**:

```php
namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder {
    public function run(): void {
        $settings = [
            ['key' => 'site_name', 'value' => 'Article about database settings'],
            ['key' => 'description', 'value' => 'Learn how to manage app settings using database.'],
            ['key' => 'admin_email', 'value' => 'admin@admin.com'],
            ['key' => 'posts_per_page', 'value' => 10],
            ['key' => 'users_can_register', 'value' => true],
        ];

        Setting::insert($settings);
    }
}
```

Make sure you call `SettingsSeeder` by adding it to `DatabaseSeeder`.

**database/seeders/DatabaseSeeder.php**:

```php
class DatabaseSeeder extends Seeder {
    public function run(): void {
        $this->call(SettingSeeder::class);
    }
}
```

Finally, you can run migrations with seeders:

```bash
php artisan migrate --seed
```

---

### 3. Controller, Routes, and View

Our Controller will have `edit()` and `update()` methods to show form and update values:

**app/Http/Controllers/SettingsController.php**:

```php
namespace App\Http\Controllers;

use App\Models\Setting;
use Illuminate\Http\Request;

class SettingsController extends Controller {
    public function edit() {
        return view('settings', [
            'settings' => Setting::get(['key', 'value'])
        ]);
    }

    public function update(Request $request) {
        $data = $request->except('_token');

        foreach ($data as $key => $value) {
            Setting::where('key', $key)->update(['value' => $value]);
        }

        return to_route('settings.edit')->withStatus('Settings updated successfully.');
    }
}
```

Create the settings blade view with the following contents:

**resources/views/settings.blade.php**:

```blade
<x-app-layout>
    <x-slot name="header">
        <h2 class="font-semibold text-xl text-gray-800 leading-tight">
            {{ __('Settings') }}
        </h2>
    </x-slot>

    <div class="py-12">
        <div class="max-w-7xl mx-auto sm:px-6 lg:px-8">
            <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                <div class="p-6 text-gray-900">
                    @if(session('status'))
                        <div class="p-3 mb-3 rounded border border-green-200 text-green-700 bg-green-100">
                            {{ session('status') }}
                        </div>
                    @endif

                    <form method="post" action="{{ route('settings.update') }}" >
                        @csrf
                        @foreach($settings as $setting)
                            <div class="grid grid-cols-3 items-center odd:bg-gray-50">
                                <label class="p-2" for="{{ $setting->key }}" >{{ $setting->key }}</label>
                                <input class="col-span-2 m-2" id="{{ $setting->key }}" name="{{ $setting->key }}" value="{{ $setting->value }}">
                            </div>
                        @endforeach
                        <button class="px-4 py-2 mt-3 bg-indigo-700 rounded text-white font-semibold">
                            Update Settings
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</x-app-layout>
```

And add settings entry to the top navigation bar:

**resources/views/layouts/navigation.blade.php**:

```blade
<!-- Navigation Links -->
<div class="hidden space-x-8 sm:my-0 sm:ml-10 sm:flex">
    <x-nav-link :href="route('dashboard')" :active="request()->routeIs('dashboard')">
        {{ __('Dashboard') }}
    </x-nav-link>
    <x-nav-link :href="route('settings.edit')" :active="request()->routeIs('settings.edit')">
        {{ __('Settings') }}
    </x-nav-link>
</div>
```

Bind routes to SettingsController methods:

**routes/web.php**:

```php
use App\Http\Controllers\SettingsController;

Route::middleware('auth')->group(function () {
    Route::get('/settings', [SettingsController::class, 'edit'])->name('settings.edit');
    Route::post('/settings', [SettingsController::class, 'update'])->name('settings.update');
});
```

Finally, we can (re-)compile our assets using the npm command so views will be displayed properly:

```bash
npm install
npm run build
```

---

### 4. Caching Settings

To retrieve the value of the setting typically you would call:

```php
Setting::where('key','site_name')->first();
```

This results in a new DB query each time! Instead, let's fetch all the values once and store them in Cache. To cache values, update the boot method of `AppServiceProvider` with the following content:

**app/Providers/AppServiceProvider.php**:

```php
use App\Models\Setting;
use Illuminate\Support\Facades\Cache;

public function boot(): void {
    $this->app->bind('settings', function () {
        return Cache::rememberForever('settings', function () {
            return Setting::pluck('value', 'key');
        });
    });
}
```

Now, values can be retrieved directly from the app container like this:

```php
app('settings')['site_name']
```

For changes to take effect after we update values from the settings page, we need to clear the settings cache in the Controller, so settings will be re-cached. To do that, add the `Cache::forget('settings')` line after updating values in the update method:

**app/Http/Controllers/SettingsController.php**:

```php
use Illuminate\Support\Facades\Cache;

public function update(Request $request) {
    $data = $request->except('_token');

    foreach ($data as $key => $value) {
        Setting::where('key', $key)->update(['value' => $value]);
    }

    Cache::forget('settings');

    return to_route('settings.edit')->withStatus('Settings updated successfully.');
}
```

---

### 5. Helper for Retrieving the Settings

Directly accessing settings from the container is also not very convenient:

```php
app('settings')['site_name']
```

What if we could do something and have access to the cached values like the `config()` helper? Let's create a new helpers file with the following content:

**app/Support/helpers.php**:

```php
if (! function_exists('settings')) {
    function settings(?string $key = null, $default = null) {
        if (is_null($key)) {
            return app('settings');
        }
        return app('settings')->get($key, $default);
    }
}
```

And add a path to autoload helpers in the `composer.json` file:

**composer.json**:

```json
"autoload": {
    "files": [
        "app/Support/helpers.php"
    ],
    // ...
}
```

Now you will be able to access your settings globally without any queries to the database:

**PHP**:

```php
settings('admin_email')
```

**BLADE**:

```blade
{{ settings('site_name') }}
```

For example, if you want to show the site name in the navigation, do this:

**resources/views/layouts/navigation.blade.php**:

```blade
<!-- Logo -->
<div class="shrink-0 flex items-center">
    <a href="{{ route('dashboard') }}">
        <x-application-logo class="block h-9 w-auto fill-current text-gray-800" />
    </a>
    <div class="ml-2 font-semibold">{{ settings('site_name') }}</div>
</div>
```

---

### 6. Adding More Settings via Migration

The final section with a bit of warning: dealing with cache is tricky, you may forget to clear it after some changes.

So, if you later decide to add more settings to your application using migrations, do not forget to clear the cache by adding the `Cache::forget('settings');` line to the end of your migration.

```php
use App\Models\Setting;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        $data = [
            ['key' => 'start_of_week', 'value' => 1],
            ['key' => 'show_testimonials', 'value' => true],
            ['key' => 'allow_comments', 'value' => false],
        ];

        Setting::insert($data);

        Cache::forget('settings');
    }
};
```

To rephrase it, `Cache::forget('settings');` is your FORCE UPDATE settings. You can also run it manually whenever needed, via `php artisan tinker`.

---

## CarbonPeriod: 7 Examples of Date Time Lists For Reports and Calendars

The Carbon class for dates and times is a part of Laravel by default, but there's also a less-known class, `CarbonPeriod`. It can help generate the ARRAY of datetimes, often useful for report tables and calendars. In this tutorial, let's look at the 7 most practical examples of CarbonPeriod.

---

### Example 1. List of Hours Or Minute Intervals

What if you need an array list of working hours limited by start/end times?

```
9:00
10:00
11:00
...
18:00
```

Look at this CarbonInterval snippet:

```php
use Carbon\Carbon;
use Carbon\CarbonPeriod;

$startPeriod = Carbon::parse('9:00');
$endPeriod = Carbon::parse('18:00');

$period = CarbonPeriod::create($startPeriod, '1 hour', $endPeriod);
$hours = [];

foreach ($period as $date) {
    $hours[] = $date->format('H:i');
}
```

Result:

```
array:10 [
    0 => "09:00"
    1 => "10:00"
    2 => "11:00"
    3 => "12:00"
    4 => "13:00"
    5 => "14:00"
    6 => "15:00"
    7 => "16:00"
    8 => "17:00"
    9 => "18:00"
]
```

As you can see, each CarbonPeriod element is a Carbon class instance that you can format however you want. But it's not necessarily about the hours only. You can also change the period to smaller intervals, like "45 minutes":

```php
$period = CarbonPeriod::create($startPeriod, '45 minutes', $endPeriod);
```

Result:

```
array:13 [
    0 => "09:00"
    1 => "09:45"
    2 => "10:30"
    3 => "11:15"
    4 => "12:00"
    5 => "12:45"
    6 => "13:30"
    7 => "14:15"
    8 => "15:00"
    9 => "15:45"
    10 => "16:30"
    11 => "17:15"
    12 => "18:00"
]
```

You can also skip the first or last entry using the `excludeStartDate()` or `excludeEndDate()` methods.

```php
$period = CarbonPeriod::create($startPeriod, '45 minutes', $endPeriod)
    ->excludeStartDate()
    ->excludeEndDate();
```

Result:

```
array:11 [
    0 => "09:45"
    1 => "10:30"
    2 => "11:15"
    3 => "12:00"
    4 => "12:45"
    5 => "13:30"
    6 => "14:15"
    7 => "15:00"
    8 => "15:45"
    9 => "16:30"
    10 => "17:15"
]
```

Or change representation to a 12-hour format.

---

### Example 2. List of Weeks Between Two Dates

A different scenario: you may need the list of weeks between two dates.

```php
use Carbon\CarbonPeriod;

$period = CarbonPeriod::create('2023-06-15', '1 week', '2023-07-15');
$weeks = [];
$format = 'F j, Y';

foreach ($period as $date) {
    $weeks[] = [
        'week' => $date->format('W'),
        'start' => $date->startOfWeek()->format($format),
        'end' => $date->endOfWeek()->format($format),
    ];
}
```

Result:

```
array:5 [
    0 => array:3 [
        "week" => "24"
        "start" => "June 12, 2023"
        "end" => "June 18, 2023"
    ]
    1 => array:3 [
        "week" => "25"
        "start" => "June 19, 2023"
        "end" => "June 25, 2023"
    ]
    2 => array:3 [
        "week" => "26"
        "start" => "June 26, 2023"
        "end" => "July 2, 2023"
    ]
    3 => array:3 [
        "week" => "27"
        "start" => "July 3, 2023"
        "end" => "July 9, 2023"
    ]
    4 => array:3 [
        "week" => "28"
        "start" => "July 10, 2023"
        "end" => "July 16, 2023"
    ]
]
```

---

### Example 3. List of Dates From Eloquent Model Column

Periods can be created from Model attributes when cast to Carbon instances. There's a shortcut method `toPeriod()` to make a CarbonPeriod instance.

For example, the recipient must pick up an order from the post office and choose a date. For this task, a person has five days to choose from, including the day it is delivered.

```php
class Order extends Model {
    protected $fillable = ['shipped_at'];

    protected $casts = [
        'shipped_at' => 'date',
    ];
}

$order = Order::create(['shipped_at' => '2023-07-13']);
$period = $order->shipped_at
    ->toPeriod($order->shipped_at->copy()->addDays(5), '1 day')
    ->excludeEndDate();
$dates = [];

foreach ($period as $date) {
    $dates[] = $date->format('Y-m-d');
}
```

Result:

```
array:5 [
    0 => "2023-07-13"
    1 => "2023-07-14"
    2 => "2023-07-15"
    3 => "2023-07-16"
    4 => "2023-07-17"
]
```

But what if we want to skip weekends and have seven workdays to pick up orders? Three things to add here:

1. We need to specify a later period end date, `$order->shipped_at->addMonth()`.
2. To have only seven entries from that period, the method `setRecurrences()` limits that.
3. And finally, we `filter()` dates by weekdays.

```php
$order = Order::create(['shipped_at' => '2023-07-13']);
$period = $order->shipped_at
    ->toPeriod($order->shipped_at->copy()->addMonth(), '1 day')
    ->setRecurrences(7)
    ->filter(fn ($date) => $date->isWeekday());
$dates = [];

foreach ($period as $date) {
    $dates[] = $date->format('Y-m-d');
}
```

Result:

```
array:7 [
    0 => "2023-07-13"
    1 => "2023-07-14"
    2 => "2023-07-17"
    3 => "2023-07-18"
    4 => "2023-07-19"
    5 => "2023-07-20"
    6 => "2023-07-21"
]
```

---

### Example 4. Find Period Overlaps

We have an employee list and know their vacation start and end dates. We need to list all employees who will have a vacation in the next 30 days so we can plan our tasks accordingly.

Our example dataset:

```php
Employee::insert([
    ['name' => 'Helmer Wilkinson', 'vacation_start' => '2023-01-01', 'vacation_end' => '2023-02-01'],
    ['name' => 'Kaya Lowe', 'vacation_start' => '2023-07-05', 'vacation_end' => '2023-07-14'],
    ['name' => 'Royal Yundt', 'vacation_start' => '2023-07-20', 'vacation_end' => '2023-08-01'],
    ['name' => 'Willow Stark', 'vacation_start' => '2023-09-01', 'vacation_end' => '2023-09-15'],
]);
```

We'll use the `overlaps()` method which checks if two periods overlap. For example, `overlaps('2023-06-23', '2023-07-04')` and returns a boolean.

```php
$startPeriod = Carbon::parse('2023-07-13');
$period = CarbonPeriod::create($startPeriod, $startPeriod->copy()->addMonth());
$onVacation = [];

Employee::get()->each(function ($user) use ($period, &$onVacation) {
    $vacation = $user->vacation_start->toPeriod($user->vacation_end);

    if ($vacation->overlaps($period)) {
        $onVacation[] = $user->name;
    }
});
```

Result:

```
array:2 [
    0 => "Kaya Lowe"
    1 => "Royal Yundt"
]
```

---

### Example 5. Find If the Period Contains The Date

We can find out if a specific date falls into our period. For this example, let's say we want to list customers that have their birthday this month.

Customers dataset:

```php
$customers = [
    ['name' => 'Helmer Wilkinson', 'birthday' => '1982-09-27'],
    ['name' => 'Kaya Lowe', 'birthday' => '1977-04-10'],
    ['name' => 'Royal Yundt', 'birthday' => '1975-03-30'],
    ['name' => 'Willow Stark', 'birthday' => '1988-07-27'],
    ['name' => 'Mortimer Vandervort', 'birthday' => '1982-04-03'],
    ['name' => 'Keen Morissette', 'birthday' => '1993-03-21'],
    ['name' => 'Pete Grant', 'birthday' => '1996-08-13'],
    ['name' => 'Kieran Schuster', 'birthday' => '1994-01-10'],
    ['name' => 'Rose Torphy', 'birthday' => '1988-04-23'],
    ['name' => 'Nyasia Senger', 'birthday' => '1993-07-06'],
];
```

Then we can use the `contains()` method on a period that returns a boolean.

```php
use Carbon\Carbon;
use Carbon\CarbonPeriod;

$period = CarbonPeriod::create(now()->startOfMonth(), now()->endOfMonth());
$birthdaysThisMonth = [];

foreach ($customers as $customer) {
    $born = Carbon::parse($customer['birthday']);
    $birthdayThisYear = $born->copy()->year(now()->format('Y'));

    if ($period->contains($birthdayThisYear)) {
        $birthdaysThisMonth[] = sprintf(
            '%s turns %d this month.',
            $customer['name'],
            $born->diffInYears($birthdayThisYear)
        );
    }
}
```

Result:

```
array:2 [
    0 => "Willow Stark turns 35 this month."
    1 => "Nyasia Senger turns 30 this month."
]
```

---

### Example 6. Display Available Appointments For The Day

When a person chooses a certain date for an appointment, you can filter already booked times with the date.

```php
use Carbon\Carbon;
use Carbon\CarbonPeriod;

$bookedAppointments = [
    '2023-07-13 10:00',
    '2023-07-13 14:00',
    '2023-07-13 15:00',
];

$firstAppointment = Carbon::parse('2023-07-13 9:00');
$lastAppointment = Carbon::parse('2023-07-13 16:00');

$period = CarbonPeriod::create($firstAppointment, '1 hour', $lastAppointment)
    ->filter(function ($date) use ($bookedAppointments) {
        return ! in_array($date->format('Y-m-d H:i'), $bookedAppointments);
    });

$availableTimes = [];

foreach ($period as $date) {
    $availableTimes[] = $date->format('Y-m-d H:i');
}
```

Result:

```
array:5 [
    0 => "2023-07-13 09:00"
    1 => "2023-07-13 11:00"
    2 => "2023-07-13 12:00"
    3 => "2023-07-13 13:00"
    4 => "2023-07-13 16:00"
]
```

---

## Laravel: Delete Old Unused Files - When and How? [Multiple Examples]

File upload in Laravel is pretty straightforward, but deleting obsolete files is often overlooked. When you update Eloquent models or change data, the files stay on the server. How to clean them up? We will discuss several ways.

There are several cases of how and when to delete them. However, this may apply not only to files but to relationships too. So, let's dig in.

---

### Case 1: Delete file when deleting Model

Usually, when you delete a Model, file associations are deleted alongside, but files on the filesystem are left orphan. The following options are Filament-compatible.

#### Option 1: Deleted Listener on Model

Eloquent models dispatch several Events, allowing you to hook into the following moments in a model's lifecycle: retrieved, creating, created, updating, updated, saving, saved, deleting, deleted, trashed, forceDeleting, forceDeleted, restoring, restored, and replicating.

Here, we have two hooks to consider: `deleting` and `deleted`. The `deleting` event fires before Model is deleted. That may look sufficient at first glance, but if the database fails (and such things happen), the model will be left present without a file, and this result is not optimal. Conversely, the `deleted` event fires after Model is deleted.

One way to do that is to define the `booted()` function with `deleted` Listener on your models. Given that we store the path to document in the Customer Model `document` property, such a function would look like this:

**app/Models/Customer.php**:

```php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Customer extends Model {
    use HasFactory;

    protected $guarded = [];

    public static function booted(): void {
        self::deleted(function (self $model) {
            if ($model->document !== null) {
                Storage::disk('public')->delete($model->document);
            }
        });
    }
}
```

If document has a value present file, we instruct to delete a file from the public disk using the Storage facade.

This method offers us a quick implementation, but if you have many more things going on, it may be better to implement that using Observer so as not to overcrowd the Model.

#### Option 2: Model Observer with deleted method

First, we need to create an Observer using the Artisan command.

```bash
php artisan make:observer CustomerObserver
```

Now, in `CustomerObserver`, we can hook into a `deleted` event by defining a method with the same name.

**app/Observers/CustomerObserver.php**:

```php
namespace App\Observers;

use App\Models\Customer;
use Illuminate\Support\Facades\Storage;

class CustomerObserver {
    public function deleted(Customer $customer): void {
        if ($customer->document !== null) {
            Storage::disk('public')->delete($customer->document);
        }
    }
}
```

To "enable" defined observer, we need to register it in the Model by using the `ObservedBy` attribute.

**app/Models/Customer.php**:

```php
use Illuminate\Database\Eloquent\Attributes\ObservedBy;
use App\Observers\CustomerObserver;

#[ObservedBy([CustomerObserver::class])]
class Customer extends Model {
    // ...
}
```

---

### Case 2: Automatically delete old files when updating the model

For this case, let's spin up a new Laravel installation with a Breeze Starter kit.

```bash
laravel new laravel-unused-files
cd laravel-unused-files/
php artisan storage:link
composer require laravel/breeze
php artisan breeze:install blade
```

Add the `avatar` column to the users table by updating migration.

**database/migrations/2014_10_12_000000_create_users_table.php**:

```php
Schema::create('users', function (Blueprint $table) {
    //...
    $table->rememberToken();
    $table->timestamps();
    $table->string('avatar')->nullable();
});
```

Update the User Model by adding the `avatar` column to the `$fillable` array.

**app/Models/User.php**:

```php
class User extends Authenticatable {
    protected $fillable = [
        'name',
        'email',
        'password',
        'avatar',
    ];
    //...
}
```

Do not forget to set up database credentials in the .env file and migrate the database.

```bash
php artisan migrate:fresh
```

Then, create a new `AvatarController` and define the route.

**app/Http/Controllers/AvatarController.php**:

```php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class AvatarController extends Controller {
    public function update(Request $request) {
        if ($request->hasFile('avatar')) {
            $path = Storage::disk('public')
                ->put('avatars', $request->file('avatar'));
            $request->user()->update(['avatar' => $path]);
        }

        return to_route('dashboard');
    }
}
```

**routes/web.php**:

```php
use App\Http\Controllers\AvatarController;

// ...

Route::post('/avatar', [AvatarController::class, 'update'])->name('avatar');
```

Finally, we can create a simple form to upload files on the existing dashboard page.

**resources/views/dashboard.blade.php**:

```blade
<div class="p-6 text-gray-900">
    {{ __("You're logged in!") }}
    <img src="{{ '/storage/' . auth()->user()->avatar }}" alt="avatar" class="rounded-full aspect-square w-24">
    <form action="{{ route('avatar') }}" method="post" enctype="multipart/form-data">
        @csrf
        <div class="flex flex-col gap-2">
            <input type="file" name="avatar">
            <button type="submit" class="w-fit bg-gray-600 text-white p-2">
                Submit
            </button>
        </div>
    </form>
</div>
```

This setup will serve as a baseline for the listed options for deleting old files when updating the Model.

#### Option 1: Deleting old files in Controller

If we update the avatar multiple times, we will notice that we have accumulated several files, but only one is in use. To resolve that issue, we can save the path of the previous file and delete it after the Model is updated.

**app/Http/Controllers/AvatarController.php**:

```php
public function update(Request $request) {
    if ($request->hasFile('avatar')) {
        $path = Storage::disk('public')
            ->put('avatars', $request->file('avatar'));

        $oldPath = $request->user()->avatar;
        $request->user()->update(['avatar' => $path]);

        Storage::disk('public')->delete($oldPath);
    }

    return to_route('dashboard');
}
```

#### Option 2: Deleting old files using Jobs

The Controller can be improved by dispatching a Job that handles the file cleanup. This is especially helpful when you need to delete multiple files or perform additional operations.

First, create a Job:

```bash
php artisan make:job DeletePublicFiles
```

**app/Jobs/DeletePublicFiles.php**:

```php
namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Storage;

class DeletePublicFiles implements ShouldQueue {
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    protected array $files;

    public function __construct(array $files) {
        $this->files = $files;
    }

    public function handle(): void {
        foreach ($this->files as $file) {
            if ($file && Storage::disk('public')->exists($file)) {
                Storage::disk('public')->delete($file);
            }
        }
    }
}
```

Then, instead of deleting files in the Controller, we dispatch a new `DeletePublicFiles` Job and pass an array of files to delete.

**app/Http/Controllers/AvatarController.php**:

```php
public function update(Request $request) {
    if ($request->hasFile('avatar')) {
        $path = Storage::disk('public')
            ->put('avatars', $request->file('avatar'));

        $oldPath = $request->user()->avatar;
        $request->user()->update(['avatar' => $path]);

        dispatch(new DeletePublicFiles([$oldPath]));
    }

    return to_route('dashboard');
}
```

#### Option 3: Deleting old files using Observer (works with Filament)

Using this technique, you can keep your Controller only responsible for saving files. If you use Filament, it already does for you, but it won't handle deleting old files if you update them in the admin panel.

Let's start by creating a new Observer.

```bash
php artisan make:observer UserObserver
```

Instead of checking if the request has a file, here we check if the `avatar` column containing the file path has changed using the `isDirty()` method. It tells if the Model's attribute has changed since it was fetched from the database. The `getOriginal()` function gives us an older path value prior to the change, allowing us to know which file to delete.

**app/Observers/UserObserver.php**:

```php
namespace App\Observers;

use App\Models\User;
use Illuminate\Support\Facades\Storage;

class UserObserver {
    public function updated(User $user): void {
        if ($user->isDirty('avatar')) {
            $oldPath = $user->getOriginal('avatar');
            if ($oldPath !== null) {
                Storage::disk('public')->delete($oldPath);
            }
        }
    }
}
```

Don't forget to register the Observer in `AppServiceProvider`:

```php
public function boot(): void {
    User::observe(UserObserver::class);
}
```

#### Option 4: Overwriting old file

This option is suitable if you have one file at a time, like avatar, and allow only a single type of extension like JPG. Then, instead of using the `put()` method, we can use the `putFileAs()` method and specify a static file name that will be overwritten when we update the avatar.

**app/Http/Controllers/AvatarController.php**:

```php
public function update(Request $request) {
    if ($request->hasFile('avatar')) {
        $path = Storage::disk('public')
            ->putFileAs('avatars/' . auth()->id(), $request->file('avatar'), 'avatar.jpg');

        $request->user()->update(['avatar' => $path]);
    }

    return to_route('dashboard');
}
```

We also updated the folder path to `'avatars/' . auth()->id()` to "isolate" static files in separate folders by user id. That is a typical pattern when dealing with files and allows you to quickly acquire a user files list by knowing only the user ID without any complex iterations and filename matching against the database if, as opposed, you store everything in a single folder.

Note that we need to update the `avatar` property for Model even if the path stays the same because it might be null.

---

### Case 3: Deleting old files using Artisan Command combined with Scheduler

The methods mentioned above work well. But there might be cases where you would like to have a command to delete obsolete files, and there are a few reasons for that:

- Automatic deletion was implemented later, and you still might have orphaned files
- Maybe you have a lot of operations, it costs you performance, and you want to consolidate such tasks
- You have sufficient disk space and do not need to delete them immediately
- Maybe you would like to do something else with them

Let's create a new Artisan command.

```bash
php artisan make:command FileCleanup
```

Here, we iterate over `$allFiles` in the filesystem and check if they exist in the database - variable `$filesInUse`. If `$file` is absent, we fetch the filesize on disk, increment the `$totalSize` and `$totalFiles` counters to have a summary at the end of the execution, and delete the file.

**app/Console/Commands/FileCleanup.php**:

```php
namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Storage;

class FileCleanup extends Command {
    protected $signature = 'app:file-cleanup';
    protected $description = 'Cleanup files';

    public function handle() {
        $disk = Storage::disk('public');
        $allFiles = $disk->allFiles('avatars');
        $filesInUse = User::pluck('avatar')->toArray();

        $totalSize = 0;
        $totalFiles = 0;

        foreach ($allFiles as $file) {
            if (in_array($file, $filesInUse)) {
                continue;
            }

            $totalSize += $disk->size($file);
            $totalFiles++;
            $disk->delete($file);
        }

        $this->newLine();
        $this->line(' <fg:green>Total amount of disk space you gained</fg:yellow> ' . $this->humanReadableSize($totalSize));
        $this->line(' <fg:green>Total files deleted</fg:yellow> ' . $totalFiles . '</>');
        $this->newLine();
    }

    protected function humanReadableSize(float $sizeInBytes): string {
        $units = ['B', 'KB', 'MB', 'GB', 'TB'];
        if ($sizeInBytes == 0.0) {
            return '0 ' . $units[1];
        }
        for ($i = 0; $sizeInBytes > 1024; $i++) {
            $sizeInBytes /= 1024;
        }
        return round($sizeInBytes, 2) . ' ' . $units[$i];
    }
}
```

Now, you can see the command in action by running it.

```bash
php artisan app:file-cleanup
```

Optionally, you can schedule it daily by adding a schedule to `routes/console.php`. The `daily()` method runs the command at 0:00 (night).

**routes/console.php**:

```php
use Illuminate\Support\Facades\Schedule;

Schedule::command('app:file-cleanup')->daily();
```

---

## Laravel Deployment Script: 4 Steps to Add Changes on Server

Deploying changes of your Laravel project to the server is not a simple process. I would separate that into 4 separate steps, or phases: code changes, dependencies, DB changes, and environment cleanup. Let's take a look at all of them, one by one.

So, you've pushed/merged the latest changes to the GitHub branch, you (or your auto deployment script robot) SSH into the server, and... do what?

---

### Phase 0. Putting the system down

If we take into account those phases, the full deployment may take up to 5-10 seconds, or even more. What if during that time, someone is using your application and may make some database changes? Or, even worse, cause some conflicts between the old data/code and the new data/code?

To avoid that, you have two options:

- Make the system inaccessible during deployment, with `php artisan down`.
- Or, use one of the zero-downtime deployment tools (we'll talk about them later).

I typically advise performing `artisan down` at the very beginning of the deployment process. From then, all your app users would see the message "SERVICE UNAVAILABLE" with HTTP status 503, until you put the application back with `php artisan up`.

You may customize the default maintenance mode template by defining your own template at `resources/views/errors/503.blade.php`.

Now, as no one can access the app and make any risky interference, we can proceed with deployment.

---

### Phase 1. Pull the code changes

This is probably the most straightforward part, just run `git pull` from the branch you're working with.

```bash
git pull origin main
```

For staging/testing servers, it may be:

```bash
git pull origin develop
```

Of course, by that point, you have to have a git repository set up and configured earlier, including all the credentials and access, but this is outside of the scope of this article.

---

### Phase 2. Dependencies

As a part of your code changes, you may have installed new packages, or update the existing ones, via composer.

The most typical way to deal with it is this sequence:

1. Locally you install the packages with `composer require`, or update versions with `composer update`
2. Those commands update the `composer.lock` file, which you push to the git repository
3. While deploying changes on the server, you just run `composer install`, and it will install all the changes registered in the `composer.lock` file

The rule is to almost never run `composer update` on the server, only `composer install`, otherwise you will have a much longer deployment process (`composer update` is slow), and also will have git conflicts because both sides changed the `composer.lock`.

A few useful flags may be added to the "composer install" command:

```bash
composer install --no-interaction --no-dev
```

The `--no-interaction` would prevent composer from asking you to confirm the command, in case you're running the automated script. Also, `--no-dev` would install only the packages from the "require" section of the `composer.json` and not the "require-dev".

---

### Phase 3. Database Changes

What if you added any new migrations to your database schema? As a part of your deployment script, you need to run this:

```bash
php artisan migrate
```

If you want to launch it automatically and avoid some prompt questions in the Terminal, you may add this flag:

```bash
php artisan migrate --force
```

What about potential new seeders, you would ask? There's an ongoing debate about how to deal with them. Most people I've seen launch `php artisan db:seed` only once, at the very beginning of the project, and then forget about seeding.

Then, if they create a new DB table and need to fill it with the default data, they just do it inside the migration file itself:

```php
return new class extends Migration {
    public function up() {
        Schema::create('roles', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->timestamps();
        });

        Role::create(['name' => 'Administrator']);
        Role::create(['name' => 'Simple User']);
    }
};
```

Again, this is just one of the options, which you can fully automate. But if you are deploying manually, you can run some seeder in Terminal:

```bash
php artisan db:seed --class=RoleSeeder
```

---

### Phase 4. Environment Changes

This phase can be actually optional. In here, you just restart what needs to be restarted, and clean what should be cleaned. Here's a potential list of actions:

```bash
php artisan cache:clear
php artisan route:clear
php artisan view:clear
echo "| sudo -S service php8.1-fpm reload
```

With these, you avoid potential problems related to caching or pieces of old code still being in action somewhere. Also, you may restart the queues, so new jobs would use the new code.

---

### Phase Last. Go UP?

As mentioned before, don't forget to run `php artisan up` if you used `php artisan down` in the very beginning.

And now we can compile the full list of commands, which is our deployment script:

```bash
cd /home/some-subfolders/your-app-folder
php artisan down
git pull origin main
composer install --no-interaction --no-dev
php artisan migrate --force
php artisan cache:clear
php artisan route:clear
php artisan view:clear
echo "| sudo -S service php8.1-fpm reload
php artisan up
```

See how many things may be happening? That's why it is inconvenient to launch this sequence manually every time, so there are tools to launch this script with a click of a button, or even automatically when the GitHub branch receives the new changes.

---

### Wait, So Zero-Downtime Deployment?

Yes, while talking about those deployment tools above, we need to get back to the option I had already mentioned. Instead of doing `php artisan down` and disabling our application for 5-10 seconds or more, we can keep the app running, deploying the changes "in the background".

Personally, I use Envoyer for this - another official tool from the Laravel team. But again, the same previously mentioned tools allow zero-downtime deployment, too.

How does it work? In the case of Envoyer, it installs a new fresh Laravel application in a different "hidden" folder, runs all the commands from the deployment script, and then just changes the so-called symlink on the server, so the URL domain would point to the new folder. Since the symlink change happens almost instantly, that becomes the downtime of your app.

---

### Conclusion

So, these are typical actions that should happen during a deployment process, which can be executed manually from the Terminal, or automated with a script. That said, each of those phases may contain different or extra commands, depending on your application, git options, server environment, and more.

---

## Laravel Livewire: Dashboard with Auto-Refresh "Next Page" Every 5 Seconds

In this tutorial, we will create a dashboard that will automatically refresh every 5 seconds to show the next piece of data, with an example of sports leagues tables. We will use Livewire feature polling for this.

The main point is to show the first page of the data, then jump to the second page after 5 seconds, then to the third, and so on, and then back to the first one. Similar to how they show sports tables on TV in the news.

To make it more realistic, we will show results from four English Football Leagues with random points for the teams. First, we show teams no.1-5 for every league. Then it refreshes to 6-10th teams, then to 11-15th, then to 16-20th, and then back to 1-5.

---

### Models and Migrations

For this tutorial, we will need two Models: `League` and `Team`:

```bash
php artisan make:model League -m
php artisan make:model Team -m
```

**database/migrations/xxxx_create_leagues_table.php**:

```php
public function up(): void {
    Schema::create('leagues', function (Blueprint $table) {
        $table->id();
        $table->string('name');
        $table->timestamps();
    });
}
```

**database/migrations/xxxx_create_teams_table.php**:

```php
public function up(): void {
    Schema::create('teams', function (Blueprint $table) {
        $table->id();
        $table->string('name');
        $table->integer('points');
        $table->foreignId('league_id')->constrained();
        $table->timestamps();
    });
}
```

**app/Models/League.php**:

```php
use Illuminate\Database\Eloquent\Relations\HasMany;

class League extends Model {
    protected $fillable = [
        'name',
    ];

    public function teams(): HasMany {
        return $this->hasMany(Team::class);
    }
}
```

**app/Models/Team.php**:

```php
class Team extends Model {
    protected $fillable = [
        'name',
        'points',
        'league_id',
    ];
}
```

For this example, we will use one of the themes from our package Larastarters:

```bash
composer require laraveldaily/larastarters --dev
php artisan larastarters:install
```

I chose the Laravel Breeze (Tailwind) option and the Windmill theme, but you can use whichever you like.

---

### Install Laravel Livewire

We need to add Livewire and create a component.

```bash
composer require livewire/livewire
```

**resources/views/layouts/app.blade.php**:

```blade
<!DOCTYPE html>
<html x-data="data" lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    //...
    @vite(['resources/css/app.css', 'resources/js/app.js'])
    @livewireStyles
    <!-- Scripts -->
    <script src="{{ asset('js/init-alpine.js') }}"></script>
</head>
<body>
    //...
    @livewireScripts
</body>
</html>
```

For the Livewire Component, let's simply name it `Dashboard`.

```bash
php artisan make:livewire Dashboard
```

**resources/views/dashboard.blade.php**:

```blade
<x-app-layout>
    <x-slot name="header">
        {{ __('Dashboard') }}
    </x-slot>
    <div class="p-4 bg-white rounded-lg shadow-xs">
        {{ __('You are logged in!') }}
        @livewire('dashboard')
    </div>
</x-app-layout>
```

---

### Showing Teams

We will build the dynamic functionality step by step. The first milestone objective is to show all the teams in the tables.

When the Component gets mounted, first, we need to assign the default values in the `mount()` method. We need to get all the leagues, and we will pluck it to have a result as ID => name. For the teams, first, we will make an empty Collection.

**app/Http/Livewire/Dashboard.php**:

```php
use App\Models\League;
use App\Models\Team;
use Illuminate\Support\Collection;
use Illuminate\Contracts\View\View;

class Dashboard extends Component {
    public Collection $teams;
    public Collection $leagues;

    public function mount(): void {
        $this->leagues = League::pluck('name','id');
        $this->teams = collect();
    }

    public function render(): View {
        return view('livewire.dashboard');
    }
}
```

Next, to get the data for the `$teams`, we will create a separate method called `getLeagueResults()` because we will call it in a few places. For starters, we call it at the end of the `mount()` method.

**app/Http/Livewire/Dashboard.php**:

```php
class Dashboard extends Component {
    public Collection $teams;
    public Collection $leagues;

    public function mount(): void {
        $this->leagues = League::pluck('name','id');
        $this->teams = collect();
        $this->getLeagueResults();
    }

    private function getLeagueResults(): void {
        foreach ($this->leagues as $leagueId => $league) {
            $this->teams[$leagueId] = Team::where('league_id', $leagueId)
                ->orderByDesc('points')
                ->get();
        }
    }

    public function render(): View {
        return view('livewire.dashboard');
    }
}
```

Now let's show them in the table. In the Livewire component, the public property `$this->teams` can be accessible in the Blade file automatically.

**resources/views/livewire/dashboard.blade.php**:

```blade
<div>
    <div class="grid gap-6 mb-8 md:grid-cols-4">
        @foreach ($teams as $leagueId => $leagueTeams)
            <div class="p-1 bg-white rounded-lg shadow-xs">
                <h2 class="text-2xl mb-4">{{ $leagues[$leagueId] }}</h2>
                <div class="overflow-hidden mb-8 w-full rounded-lg border shadow-xs">
                    <div class="overflow-x-auto w-full">
                        <table class="w-full whitespace-no-wrap">
                            <thead>
                                <tr class="text-xs font-semibold tracking-wide text-left text-gray-500 uppercase border-b">
                                    <th class="px-4 py-3 w-3/4">Team</th>
                                    <th class="px-4 py-3 text-center">Points</th>
                                </tr>
                            </thead>
                            <tbody class="bg-white divide-y">
                                @foreach($leagueTeams as $team)
                                    <tr class="text-gray-700">
                                        <td class="px-4 py-3 text-sm">
                                            {{ $loop->iteration }}. {{ $team->name }}
                                        </td>
                                        <td class="px-4 py-3 text-sm text-center">
                                            {{ $team->points }}
                                        </td>
                                    </tr>
                                @endforeach
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        @endforeach
    </div>
</div>
```

As you can see, we also use `$leagues[$leagueId]` from the public property `$this->leagues` to get and show the league's name. For now, we should see a complete list of teams for every league.

---

### Paginate and Live Update

Now that we can view all the teams let's add pagination to them and update the table after 5s. In this example, we won't directly use Laravel or Livewire built-in pagination but instead build the queries manually, as we don't need pagination links in this example.

So, first, the public properties. I guess their names are self-explanatory:

- `$teamsPerPage`
- `$totalPages`
- `$currentPage`
- `$currentOffset`

```php
class Dashboard extends Component {
    public Collection $teams;
    public Collection $leagues;
    public int $teamsPerPage = 5;
    public int $totalPages = 0;
    public int $currentPage = 1;
    public int $currentOffset = 0;
    //...
}
```

Next, in the `mount()` method, we need to calculate how many total pages we will have.

**app/Http/Livewire/Dashboard.php**:

```php
class Dashboard extends Component {
    //...
    public function mount(): void {
        $this->leagues = League::pluck('name','id');
        $this->teams = collect();

        $maxTeamsPerLeague = League::withCount('teams')
            ->orderBy('teams_count','desc')
            ->value('teams_count');

        $this->totalPages = ceil($maxTeamsPerLeague / $this->teamsPerPage);

        $this->getLeagueResults();
    }
    //...
}
```

And when setting the `$teams` property, we need to take records for how many are set in the `$teamsPerPage` property and offset with the `$currentOffset` property.

**app/Http/Livewire/Dashboard.php**:

```php
class Dashboard extends Component {
    //...
    private function getLeagueResults(): void {
        foreach ($this->leagues as $leagueId => $league) {
            $this->teams[$leagueId] = Team::where('league_id', $leagueId)
                ->orderByDesc('points')
                ->take($this->teamsPerPage)
                ->offset($this->currentOffset)
                ->get();
        }
    }
}
```

Now we should see a table with only five teams per league.

---

### Auto-Refresh with Polling

And lastly, let's add polling for auto-refresh. First, we will add the `wire:poll` directive, set the frequency to 5s, and call a specific method called `update`.

**resources/views/livewire/dashboard.blade.php**:

```blade
<div>
    <div wire:poll.5s="update">
        //...
    </div>
</div>
```

Now we can add the logic for the polling, creating that method.

**app/Http/Livewire/Dashboard.php**:

```php
class Dashboard extends Component {
    //...
    public function update(): void {
        $this->currentPage++;

        if ($this->currentPage > $this->totalPages) {
            $this->currentPage = 1;
        }

        $this->currentOffset = ($this->currentPage - 1) * $this->teamsPerPage;

        $this->getLeagueResults();
    }
    //...
}
```

What are we doing here? First, increasing the `currentPage`. Then we need to check if the `currentPage` isn't bigger than there are total pages. Otherwise, it will break the dashboard. If we show the last page, we go to the first page again.

Next, we must calculate the `currentOffset` and re-fetch the team results.

Finally, we need to add the offset to the number of the team to show the correct place.

**resources/views/livewire/dashboard.blade.php**:

```blade
@foreach($leagueTeams as $team)
    <tr class="text-gray-700">
        <td class="px-4 py-3 text-sm">
            {{ ($currentOffset + $loop->iteration) }}. {{ $team->name }}
        </td>
        <td class="px-4 py-3 text-sm text-center">
            {{ $team->points }}
        </td>
    </tr>
@endforeach
```

Perfect! Now we have the result as expected.

---

## Livewire Sidebar Filters for E-Shop Products: Step-by-Step

Have you ever needed a checkbox-based filter for a list, like in e-shop sidebars? In this tutorial, we will use Livewire to build this step-by-step and update the products list without page refresh.

Notice: the link to the repository will be at the end of the tutorial. We will use Livewire features like Events and Lifecycle Hooks to achieve the end result. So let's dive in!

---

### Models and Migrations

For this demo, we'll use our own Laravel Breeze Pages Skeleton which will give us a Breeze-like layout but with a public page for the products list.

As you saw in the screenshot above, we will filter by three criteria:

- Price (within the Product itself)
- Category (a belongsTo relationship)
- Manufacturer (a belongsTo relationship)

So first, we need Models and Migrations for all of them.

```bash
php artisan make:model Category -m
php artisan make:model Manufacturer -m
php artisan make:model Product -m
```

**database/migrations/xxxx_create_categories_table.php**:

```php
public function up(): void {
    Schema::create('categories', function (Blueprint $table) {
        $table->id();
        $table->string('name');
        $table->timestamps();
    });
}
```

**app/Models/Category.php**:

```php
class Category extends Model {
    protected $fillable = [
        'name',
    ];

    public function products(): HasMany {
        return $this->hasMany(Product::class);
    }
}
```

**database/migrations/xxxx_create_manufacturers_table.php**:

```php
public function up(): void {
    Schema::create('manufacturers', function (Blueprint $table) {
        $table->id();
        $table->string('name');
        $table->timestamps();
    });
}
```

**app/Models/Manufacturer.php**:

```php
class Manufacturer extends Model {
    protected $fillable = [
        'name',
    ];

    public function products(): HasMany {
        return $this->hasMany(Product::class);
    }
}
```

**database/migrations/xxxx_create_products_table.php**:

```php
public function up(): void {
    Schema::create('products', function (Blueprint $table) {
        $table->id();
        $table->string('name');
        $table->text('description');
        $table->decimal('price');
        $table->foreignId('category_id')->constrained();
        $table->foreignId('manufacturer_id')->constrained();
        $table->timestamps();
    });
}
```

**app/Models/Product.php**:

```php
class Product extends Model {
    protected $fillable = [
        'name',
        'description',
        'price',
        'category_id',
        'manufacturer_id',
    ];

    public function category(): BelongsTo {
        return $this->belongsTo(Category::class);
    }

    public function manufacturer(): BelongsTo {
        return $this->belongsTo(Manufacturer::class);
    }
}
```

---

### Livewire Components

Next, after the installation of Livewire itself, we will need two Livewire components:

- One to show the products
- And another one for a sidebar with filters

When we click on any filter in the sidebar, the event will be sent to the Products component.

```bash
php artisan make:livewire Products
php artisan make:livewire Sidebar
```

First, let's just show filters and products, and later we will actually make filters work.

Here's how to add Livewire components in the Blade View: with `@livewire('sidebar')` and `@livewire('products')`.

**resources/views/home.blade.php**:

```blade
<x-app-layout>
    <x-slot name="header">
        <h2 class="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">
            {{ __('Home page') }}
        </h2>
    </x-slot>

    <div class="py-12">
        <div class="max-w-7xl mx-auto sm:px-6 lg:px-8">
            <div class="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                <div class="p-6 text-gray-900 dark:text-gray-100">
                    This is home page!
                    <div class="flex">
                        <div class="w-1/3">
                            @livewire('sidebar')
                        </div>
                        <div class="w-2/3">
                            @livewire('products')
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</x-app-layout>
```

Next, showing products is straightforward. We just need to get them and show them.

```php
class Products extends Component {
    public function render(): View {
        $products = Product::all();
        return view('livewire.products', compact('products'));
    }
}
```

**resources/views/livewire/products.blade.php**:

```blade
<div class="flex flex-wrap">
    @foreach($products as $product)
        <div class="w-1/3 p-3">
            <div class="rounded-md">
                <a href="#"><img src="https://placehold.it/700x400" alt=""></a>
                <div class="mt-3">
                    <a href="#" class="text-2xl text-indigo-500 hover:underline">{{ $product->name }}</a>
                </div>
                <h5 class="mt-3">{{ number_format($product->price, 2) }}</h5>
                <p class="mt-3">{{ $product->description }}</p>
            </div>
        </div>
    @endforeach
</div>
```

For the sidebar, it's a bit more complicated. We will need to do calculations when filters are applied, we will need to get prices, and also to make calculations for them. For this, we will create a `PriceService` class and a method, passing the selected prices, categories, and manufacturers to it.

Prices options will be set as a constant in the Product model.

**app/Models/Product.php**:

```php
class Product extends Model {
    // ...
    const PRICES = [
        'Less than 50',
        'From 50 to 100',
        'From 100 to 500',
        'More than 500',
    ];
    // ...
}
```

Now the service.

**app/Services/PriceService.php**:

```php
use App\Models\Product;

class PriceService {
    private array $prices;
    private array $categories;
    private array $manufacturers;

    public function getPrices($prices, $categories, $manufacturers): array {
        $this->manufacturers = $manufacturers;
        $this->categories = $categories;
        $this->prices = $prices;

        $formattedPrices = [];

        foreach (Product::PRICES as $index => $name) {
            $formattedPrices[] = [
                'name' => $name,
                'products_count' => $this->getProductCount($index),
            ];
        }

        return $formattedPrices;
    }

    private function getProductCount($index): int {
        return Product::when($index == 0, function (Builder $query) {
            $query->where('price', '<', '50');
        })
        ->when($index == 1, function (Builder $query) {
            $query->whereBetween('price', ['50', '100']);
        })
        ->when($index == 2, function (Builder $query) {
            $query->whereBetween('price', ['100', '500']);
        })
        ->when($index == 3, function (Builder $query) {
            $query->where('price', '>', '500');
        })
        ->count();
    }
}
```

For now, in this Service, we accept the required parameters and return price option with the products count. Later, we will add filters in the `getProductCount()` to count the filtered products.

Now, we can call this Service in the Livewire component and show all filters in the Blade View.

**app/Http/Livewire/Sidebar.php**:

```php
class Sidebar extends Component {
    public array $selected = [
        'prices' => [],
        'categories' => [],
        'manufacturers' => [],
    ];

    public function render(PriceService $priceService): View {
        $prices = $priceService->getPrices(
            $this->selected['prices'],
            $this->selected['categories'],
            $this->selected['manufacturers']
        );

        $categories = Category::withCount(['products'])
            ->get();

        $manufacturers = Manufacturer::withCount(['products'])
            ->get();

        return view('livewire.sidebar', compact('prices', 'categories', 'manufacturers'));
    }
}
```

We will bring every checkbox input to the `$selected` property, like `wire:model="selected.prices"`. And the same as with the prices, for now, we show the count of all products. When we add filters, we will calculate them on-the-fly by the selected filter.

Here's the Livewire Blade file to show the filters.

**resources/views/livewire/sidebar.blade.php**:

```blade
<div class="col-lg-3 mb-4">
    <h1 class="mt-4 text-4xl">Filters</h1>

    <h3 class="mt-2 mb-1 text-3xl">Price</h3>
    @foreach($prices as $index => $price)
        <div>
            <input type="checkbox" id="price[{{ $index }}]" value="{{ $index }}" wire:model="selected.prices">
            <label for="price[{{ $index }}]">
                {{ $price['name'] }} ({{ $price['products_count'] }})
            </label>
        </div>
    @endforeach

    <h3 class="mt-2 mb-1 text-3xl">Categories</h3>
    @foreach($categories as $index => $category)
        <div>
            <input type="checkbox" id="category{{ $index }}" value="{{ $category->id }}" wire:model="selected.categories">
            <label for="category{{ $index }}">
                {{ $category['name'] }} ({{ $category['products_count'] }})
            </label>
        </div>
    @endforeach

    <h3 class="mt-2 mb-1 text-3xl">Manufacturers</h3>
    @foreach($manufacturers as $index => $manufacturer)
        <div>
            <input type="checkbox" id="manufacturer{{ $index }}" value="{{ $manufacturer->id }}" wire:model="selected.manufacturers">
            <label for="manufacturer{{ $index }}">
                {{ $manufacturer['name'] }} ({{ $manufacturer['products_count'] }})
            </label>
        </div>
    @endforeach
</div>
```

Now you should see a similar result to the one below.

---

### Apply Filters

Because we will apply product filters in a few places, it is logical to use Eloquent Local Scope so that code wouldn't repeat. This scope needs to accept prices, categories, and manufacturers.

**app/Models/Product.php**:

```php
use Illuminate\Database\Eloquent\Builder;

class Product extends Model {
    //...
    public function scopeWithFilters(Builder $query, array $prices, array $categories, array $manufacturers): Builder {
        return $query->when(count($manufacturers), function (Builder $query) use ($manufacturers) {
            $query->whereIn('manufacturer_id', $manufacturers);
        })
        ->when(count($categories), function (Builder $query) use ($categories) {
            $query->whereIn('category_id', $categories);
        })
        ->when(count($prices), function (Builder $query) use ($prices) {
            $query->where(function (Builder $query) use ($prices) {
                $query->when(in_array(0, $prices), function (Builder $query) {
                    $query->orWhere('price', '<', '50');
                })
                ->when(in_array(1, $prices), function (Builder $query) {
                    $query->orWhereBetween('price', ['50', '100']);
                })
                ->when(in_array(2, $prices), function (Builder $query) {
                    $query->orWhereBetween('price', ['100', '500']);
                })
                ->when(in_array(3, $prices), function (Builder $query) {
                    $query->orWhere('price', '>', '500');
                });
            });
        });
    }
}
```

In this scope, we are using Conditional Clauses to check if any of the filters are selected.

Now, we need to use this Scope where the filter needs to be applied. In our case, this is in the `PriceService`, `Products`, and `Sidebar` Livewire components, we will add `withFilters()` there.

**app/Services/PriceService.php**:

```php
use Illuminate\Database\Eloquent\Builder;

class PriceService {
    // ...
    private function getProductCount($index): int {
        return Product::withFilters($this->prices, $this->categories, $this->manufacturers)
            ->when($index == 0, function (Builder $query) {
                $query->where('price', '<', '50');
            })
            ->when($index == 1, function (Builder $query) {
                $query->whereBetween('price', ['50', '100']);
            })
            ->when($index == 2, function (Builder $query) {
                $query->whereBetween('price', ['100', '500']);
            })
            ->when($index == 3, function (Builder $query) {
                $query->where('price', '>', '500');
            })
            ->count();
    }
}
```

**app/Http/Livewire/Sidebar.php**:

```php
use Illuminate\Database\Eloquent\Builder;

class Sidebar extends Component {
    // ...
    public function render(PriceService $priceService): View {
        $prices = $priceService->getPrices(
            $this->selected['prices'],
            $this->selected['categories'],
            $this->selected['manufacturers']
        );

        $categories = Category::withCount(['products' => function (Builder $query) {
            $query->withFilters(
                $this->selected['prices'],
                [],
                $this->selected['manufacturers']
            );
        }])->get();

        $manufacturers = Manufacturer::withCount(['products' => function (Builder $query) {
            $query->withFilters(
                $this->selected['prices'],
                $this->selected['categories'],
                []
            );
        }])->get();

        return view('livewire.sidebar', compact('prices', 'categories', 'manufacturers'));
    }
}
```

In every filter parameter, we pass one empty array. This is because, for example, if you select any category it won't calculate the count of products for the categories. It will only calculate the count of products for prices and manufacturers.

To filter products, we first need to have selected products in the Products Livewire component. We will set them by sending an event with `$this->emit()` from the sidebar Livewire component and set them in the `$selected` property. The event needs to be triggered when Livewire Lifecycle Hook gets triggered.

**app/Http/Livewire/Sidebar.php**:

```php
class Sidebar extends Component {
    // ...
    public function updatedSelected(): void {
        $this->emit('updatedSidebar', $this->selected);
    }
    // ...
}
```

**app/Http/Livewire/Products.php**:

```php
class Products extends Component {
    protected $selected = [
        'prices' => [],
        'categories' => [],
        'manufacturers' => []
    ];

    protected $listeners = ['updatedSidebar' => 'setSelected'];

    public function setSelected($selected): void {
        $this->selected = $selected;
    }

    public function render(): View {
        $products = Product::withFilters(
            $this->selected['prices'],
            $this->selected['categories'],
            $this->selected['manufacturers']
        )->get();

        return view('livewire.products', compact('products'));
    }
}
```

That's it. When you click any filter in the sidebar, products should be updated accordingly.

---

## Livewire Parent-Child Dropdowns: 2-Level, 3-Level, and Select2 Alternatives

When creating forms it is pretty common to use two `<select>` dropdown fields depending on each other, with a parent-child relationship. In this tutorial, we will show how to use Livewire Lifecycle Hooks to implement exactly that. Also, we will make those `<select>` inputs even better by using Virtual Select and Tom Select JavaScript libraries.

The final result we will achieve using Tom Select.

### Table of Contents

1. 2-level Dropdown
2. 3-level Dropdown
3. Edit Form with 3-level Dropdown
4. Virtual Select library
5. Tom Select library

And, of course, link to the repository will be posted at the end of this tutorial.

---

### 2-level Dropdown

First, we will take a look at two select inputs. For this we will have two Models:

- Category (string: name)
- Product (string: name, foreignId: category_id)

And a Livewire component called `CategoryProduct`. After selecting Category we will show all Products that belong to that category.

First, we need to set two public properties `$categories` and `$products` where the list of both will be set. And when the component gets mounted we set them.

```php
use Livewire\Component;
use App\Models\Category;
use Illuminate\Support\Collection;
use Illuminate\Contracts\View\View;

class CategoryProduct extends Component {
    public Collection $categories;
    public Collection $products;

    public function mount(): void {
        $this->categories = Category::all();
        $this->products = collect();
    }

    public function render(): View {
        return view('livewire.category-product');
    }
}
```

And simple form with two select inputs.

```blade
<div>
    <form wire:submit.prevent="submit">
        <div>
            <label class="block text-sm font-medium text-gray-700" for="category">
                Category*
            </label>
            <select wire:model="category" name="category" class="mt-2 w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500">
                <option value="">-- choose category --</option>
                @foreach ($categories as $category)
                    <option value="{{ $category->id }}">{{ $category->name }}</option>
                @endforeach
            </select>
        </div>

        <div class="mt-4">
            <label class="block text-sm font-medium text-gray-700" for="product">
                Product*
            </label>
            <select wire:model="product" name="product" class="mt-2 w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500">
                @if($products->isEmpty())
                    <option value="">-- choose category first --</option>
                @endif
                @foreach ($products as $product)
                    <option value="{{ $product->id }}">{{ $product->name }}</option>
                @endforeach
            </select>
        </div>

        <x-primary-button class="mt-4">
            Submit
        </x-primary-button>
    </form>
</div>
```

Now we bind these inputs to `category` and `product`.

```php
class CategoryProduct extends Component {
    public ?int $category = null;
    public ?int $product = null;
    public Collection $categories;
    public Collection $products;

    public function mount(): void {
        $this->categories = Category::all();
        $this->products = collect();
    }
    // ...
}
```

After selecting the category we get its ID by which we can search for the products. For this, we need to use Lifecycle Hooks.

```php
class CategoryProduct extends Component {
    public ?int $category = null;
    public ?int $product = null;
    public Collection $categories;
    public Collection $products;

    public function mount(): void {
        $this->categories = Category::all();
        $this->products = collect();
    }

    public function updatedCategory($value): void {
        $this->products = Product::where('category_id', $value)->get();
        $this->product = $this->products->first()->id ?? null;
    }

    public function render(): View {
        return view('livewire.category-product');
    }
}
```

Here we add a new method `updatedCategory()`. This will run after the property called `category` is updated and sends its value. All that's left to do is get the products list and set the first product to be selected.

---

### 3-level Dropdown

For the third selection, we will add a new `Sizes` field. This will get available sizes for the product from the Sizes table. We'll make this example in a new `CreateOrder` component which the starter will be taken from the 2-level dropdown example.

The sizes table migration looks as follows:

```php
return new class extends Migration {
    public function up(): void {
        Schema::create('sizes', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->foreignId('product_id')->constrained();
            $table->timestamps();
        });
    }
};
```

For the Livewire component, we need to add two new properties `$size` and `$sizes` and add a select field to the view.

```php
class CreateOrder extends Component {
    public ?int $category = null;
    public ?int $product = null;
    public ?int $size = null;
    public Collection $categories;
    public Collection $products;
    public Collection $sizes;

    public function mount(): void {
        $this->categories = Category::all();
        $this->products = collect();
        $this->sizes = collect();
    }
    // ...
}
```

```blade
<div class="mt-4">
    <label class="block text-sm font-medium text-gray-700" for="size">
        Size*
    </label>
    <select wire:model="size" name="size" class="mt-2 w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500">
        @if($sizes->isEmpty())
            <option value="">-- choose product first --</option>
        @endif
        @foreach ($sizes as $size)
            <option value="{{ $size->id }}">{{ $size->name }}</option>
        @endforeach
    </select>
</div>
```

To make it work, we need to change the `updatedCategory` Lifecycle Hook and add a new one for when the product will be selected named `updatedProduct`.

```php
class CreateOrder extends Component {
    //...
    public function updatedCategory($value): void {
        $this->sizes = collect();
        $this->reset('size', 'product');

        $this->products = Product::where('category_id', $value)->get();
        $this->product = $this->products->first()->id ?? null;
    }

    public function updatedProduct(int $value): void {
        if (! is_null($value)) {
            $this->sizes = Size::where('product_id', $value)->get();
            $this->size = $this->sizes->first()->id ?? null;
        }
    }
}
```

As you see when the category is selected we reset three properties. This needs to be done if users select a category more than one time so that values wouldn't be set. Otherwise, there could be no product for the next category but it would still be set and validation would pass. And we don't set the product to the first one because this way Lifecycle Hook won't be triggered.

After submitting the form then the usual validation, creating record, redirecting, etc.

---

### Edit Form with 3-level Dropdown

In this section, we will see how to make edit form work with 3-level dropdowns. Let's say we have a simple Order table list that has an edit button. After clicking the Edit button we go to the edit order page where we pass Order to the Livewire component.

```blade
@livewire('orders.edit', [$order])
```

The Edit order Livewire component looks the same as we did in the earlier part. The whole "magic" to make it work is only done in the `mount()` method where the only difference there is here.

```php
class Edit extends Component {
    // ...
    public function mount(Order $order): void {
        $this->categories = Category::all();
        $this->order = $order;
        $this->size = $order->size->id;
        $this->product = $order->product->id;
        $this->category = $order->product->category->id;
        $this->products = Product::where('category_id', $this->category)->get();
        $this->sizes = Size::where('product_id', $this->product)->get();
        // ...
    }
}
```

So what do we do here? Get all the categories. This part is the same. Then we set passed Order to the property `$order`. Next, based on the order, we set selected times for size, product, and category. In the last two lines, we get the Products and Sizes lists. After visiting the Edit page we see the filled form.

All that's left after submitting is to validate, update the Order, redirect, etc.

```php
class Edit extends Component {
    // ...
    public function submit(): Redirector {
        // Do validation
        $this->order->update([
            'product_id' => $this->product,
            'size_id' => $this->size,
        ]);
        // Other related things for creation process and redirect
        return redirect()->route('orders.index');
    }
    // ...
}
```

---

### Better Select Input

In this last part of this tutorial we will add Virtual Select and Tom Select JavaScript libraries to make select inputs have more features like search. In the past, there was a popular Select2 library for that, but it requires jQuery and can cause potential conflict with Livewire, so I can't recommend it in this case. Let's see what are better alternatives.

#### Virtual Select

In this part, we make a Virtual Select blade component and will make it work with dependent values.

How to add JS and CSS files for Virtual Select you can find in their documentation. Now let's create a Blade component.

```bash
php artisan make:component VirtualSelect --view
```

To make Virtual Select work we will use Alpine.js.

**resources/views/components/virtual-select.blade.php**:

```blade
<div x-data="{
    options: @entangle($attributes['options']),
    selectValue: @entangle($attributes->whereStartsWith('wire:model')->first()),
}"
x-init="
    VirtualSelect.init({
        ele: $refs.select,
        options: options,
        search: true,
        placeholder: 'Select',
        noOptionsText: 'No results found',
        maxWidth: '100%'
    })
    $refs.select.setValue(selectValue)
    $refs.select.addEventListener('change', () => {
        if ([null, undefined, ''].includes($refs.select.value)) {
            return
        }
        $wire.set('{{ $attributes->whereStartsWith('wire:model')->first() }}', $refs.select.value)
    })
    $watch('options', () => $refs.select.setOptions(options))
">
    <div x-ref="select" wire:ignore {{ $attributes }}></div>
</div>
```

So here we call `VirtualSelect.init()` to initialize the Virtual Select javascript plugin and pass properties into it. For Virtual Select the most important properties are `ele` and `options`. The `ele` property is where we define where Virtual Select will initialize its plugin. For this we use Alpine.js `x-ref` directive in combination with `$refs`. For `x-ref` we gave a name select so this way we can access it by `$refs.select`. For the `options` property, we just set `options` which was defined in the `x-data`.

Next, for the select element, we add an Event Listener for the `change` event. After this event is triggered first, we need to check if it isn't empty, if so just do nothing. Otherwise using Livewire magic `$wire` object we set the selected value to the property defined in the `wire:model`.

Before using this component, we need to property in the Livewire component to have correct values. It needs to have `value` and `label`. In our Livewire component when we select the category Livewire calls Lifecycle Hook in this case `updatedCategory`. In this `updatedCategory` method for the `$products` property, we need to add the `map` method to return only the correct values.

```php
class CreateVirtualSelect extends Component {
    //...
    public function updatedCategory(int $value): void {
        $this->sizes = collect();
        $this->reset('size', 'product');

        $this->products = Product::where('category_id', $value)->get()->map(function ($product) {
            return [
                'label' => $product->name,
                'value' => $product->id,
            ];
        });
    }
}
```

Now in the blade view instead of manually adding a select field we can use this VirtualSelect blade component.

```blade
<x-virtual-select id="product" name="product" wire:model="product" options="products" />
```

Until now, we made Virtual Select work only for the create form. Now let's add code so that it would also work for edit forms.

```blade
<div x-data="{
    options: @entangle($attributes['options']),
    selectValue: @entangle($attributes->whereStartsWith('wire:model')->first()),
}"
x-init="
    VirtualSelect.init({
        ele: $refs.select,
        options: options,
        search: true,
        placeholder: 'Select',
        noOptionsText: 'No results found',
        maxWidth: '100%'
    })
    $refs.select.setValue(selectValue)
    $refs.select.addEventListener('change', () => {
        if ([null, undefined, ''].includes($refs.select.value)) {
            return
        }
        $wire.set('{{ $attributes->whereStartsWith('wire:model')->first() }}', $refs.select.value)
    })
    $watch('options', () => $refs.select.setOptions(options))
">
    <div x-ref="select" wire:ignore {{ $attributes }}></div>
</div>
```

Here we need to add just two things. First, in the `x-data`, we added `selectValue` data where we bind it to the Livewire component's `wire:model` property. Next, for the default selected value we set it using the plugin's `setValue` method.

Only what is left, is to change how we set the `$product` property in the Livewire component's `mount` method. Also, don't forget to change how we set the `$products` property in the create component to set it the same way in the edit component.

```php
class EditVirtualSelect extends Component {
    // ...
    public function mount(Order $order): void {
        $this->categories = Category::all();

        $this->order = $order;
        $this->size = $order->size->id;
        $this->category = $order->product->category->id;

        $this->products = Product::where('category_id', $this->category)->get()->map(function ($product) {
            return [
                'label' => $product->name,
                'value' => $product->id,
            ];
        });
        $this->product = $this->products->where('value', $this->order->product_id)->first()['value'];

        $this->sizes = Size::where('product_id', $this->product)->get();
    }

    public function updatedCategory(int $value): void {
        $this->sizes = collect();
        $this->reset('size', 'product');

        $this->products = Product::where('category_id', $value)->get()->map(function ($product) {
            return [
                'label' => $product->name,
                'value' => $product->id,
            ];
        });
    }
    // ...
}
```

Now we have a working Virtual Select blade component for both create and edit forms.

#### Tom Select

In this part, we will make another alternative for select input Tom Select. How to install Tom Select you can find in their documentation.

Now let's create a Blade component.

```bash
php artisan make:component TomSelect --view
```

To make Tom Select work we will use Alpine.js.

**resources/views/components/tom-select.blade.php**:

```blade
<div wire:ignore>
    <select
        x-data="{
            tomSelect: null,
            options: @entangle($attributes['options']),
            selectValue: @entangle($attributes->whereStartsWith('wire:model')->first()),
        }"
        x-init="
            tomSelect = new TomSelect($refs.select, {
                options: options,
                items: selectValue,
                valueField: 'value',
                labelField: 'label'
            })
            $watch('options', () => {
                if (tomSelect !== null) {
                    tomSelect.clearOptions()
                    tomSelect.addOptions(options)
                    tomSelect.settings.placeholder = '-- SELECT --'
                    tomSelect.inputState()
                }
            })
            $watch('selectValue', (newValue) => {
                if (newValue === null && tomSelect !== null) {
                    tomSelect.clear(true);
                }
            })
        "
        x-ref="select"
        x-cloak
        {{ $attributes }}>
    </select>
</div>
```

Very similar to what we did previously with the Virtual Select, first we set `x-data` data `tomSelect` and `options`. Next, we add all the required JS code in the `x-init` to run it when the component gets loaded. When we create a new TomSelect instance we assign it to the `tomSelect` data. To set input for which to add Tom Select again we use `x-ref` with the `$refs` and name it `select`.

For the Tom Select parameters, we pass `options` where all select options are passed as an array. The next two parameters `valueField` and `labelField` is to Tom Select which key values take from the options array to show selects.

And the last part, using `$watch` we watch changes for the `options` data. Inside watch first we check if the `tomSelect` data isn't null, and if it isn't then we do:

- Clear all the options that are currently showing.
- Add new options.

With the two last lines we change the placeholder of the select input.

Now we need to pass the correct values from the Livewire component when the category gets updated. We will do the same way as we did for the Virtual Select component but in the end will make it into an array.

```php
class CreateTomSelect extends Component {
    //...
    public array $products = [];

    public function updatedCategory(int $value): void {
        $this->sizes = collect();
        $this->reset('size', 'product');

        $this->products = Product::where('category_id', $value)->get()->map(function ($product) {
            return [
                'label' => $product->name,
                'value' => $product->id,
            ];
        })->toArray();
    }
    // ...
}
```

We can call the TomSelect blade in the create form.

```blade
<x-tom-select id="products" name="products" wire:model="product" options="products" placeholder="-- choose product --" />
```

Now let's make this component also work for edit forms.

```php
class EditTomSelect extends Component {
    // ...
    public array $products = [];

    public function mount(Order $order): void {
        $this->categories = Category::all();

        $this->order = $order;
        $this->category = $order->product->category->id;

        $this->products = Product::where('category_id', $this->category)->get()->map(function ($product) {
            return [
                'label' => $product->name,
                'value' => $product->id,
            ];
        })->toArray();

        $this->product = $order->product->id;

        $this->sizes = Size::where('product_id', $this->product)->get();
    }

    public function updatedCategory(int $value): void {
        $this->sizes = collect();
        $this->reset('size', 'product');

        $this->products = Product::where('category_id', $value)->get()->map(function ($product) {
            return [
                'label' => $product->name,
                'value' => $product->id,
            ];
        })->toArray();

        $this->product = null;
    }
    // ...
}
```

Now we have a working Tom Select blade component for both create and edit forms.

---

## Livewire Like/Dislike Component for Social Networks: Step-by-Step

In this tutorial, we will use Livewire to create a component for Like/Dislike, similar to YouTube or any social network. We will show the count of likes and dislikes, also minimizing the number of queries to the DB.

---

### Laravel Project Preparation

We'll show the list of posts and the number of votes for every post. For this demo, we'll use our own Laravel Breeze Pages Skeleton which will give us Breeze-like layout but with a public page for posts list.

```bash
php artisan make:model Post -mc
```

**database/migrations/xxxx_create_posts_table.php**:

```php
return new class extends Migration {
    public function up(): void {
        Schema::create('posts', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('text');
            $table->timestamps();
        });
    }
};
```

**app/Models/Post.php**:

```php
class Post extends Model {
    protected $fillable = [
        'title',
        'text',
    ];
}
```

**app/Http/Controllers/PostController.php**:

```php
class PostController extends Controller {
    public function __invoke(): View {
        $posts = Post::latest()->paginate();
        return view('posts', compact('posts'));
    }
}
```

And a simple Blade file to show the list of the posts.

**resources/views/posts.blade.php**:

```blade
<x-app-layout>
    <x-slot name="header">
        <h2 class="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
            {{ __('Posts') }}
        </h2>
    </x-slot>

    <div class="py-12">
        <div class="mx-auto max-w-7xl sm:px-6 lg:px-8">
            <div class="overflow-hidden bg-white shadow-sm dark:bg-gray-800 sm:rounded-lg">
                <div class="p-6 text-gray-900 dark:text-gray-100">
                    @foreach($posts as $post)
                        <h3 class="text-xl font-medium">{{ $post->title }}</h3>
                        <p>{{ $post->text }}</p>
                        <hr class="my-4">
                    @endforeach
                    {{ $posts->links() }}
                </div>
            </div>
        </div>
    </div>
</x-app-layout>
```

Next, we need to save votes. For this, we will create a Vote Model.

```bash
php artisan make:model Vote -m
```

**database/migrations/xxxx_create_votes_table.php**:

```php
return new class extends Migration {
    public function up(): void {
        Schema::create('votes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('post_id')->constrained()->cascadeOnDelete();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->smallInteger('vote');
            $table->timestamps();
        });
    }
};
```

**app/Models/Vote.php**:

```php
class Vote extends Model {
    protected $fillable = [
        'post_id',
        'user_id',
        'vote',
    ];
}
```

Now let's add Vote relations to the Post Model.

**app/Models/Post.php**:

```php
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Post extends Model {
    protected $fillable = [
        'title',
        'text',
    ];

    public function votes(): HasMany {
        return $this->hasMany(Vote::class);
    }

    public function userVotes(): HasOne {
        return $this->votes()->one()->where('user_id', auth()->id());
    }
}
```

We'll need two relations. The first one is just a regular One To Many relation which we will use to create and update the vote for the post. The second one will fetch the current user's vote.

---

### Livewire Component

Now let's create a Livewire component.

```bash
php artisan make:livewire LikeDislike
```

First, let's add the Livewire component after the post text and show like and dislike buttons. For buttons, I will use heroicons SVG.

**resources/views/posts.blade.php**:

```blade
@foreach($posts as $post)
    <h3 class="text-xl font-medium">{{ $post->title }}</h3>
    <p>{{ $post->text }}</p>
    @livewire('like-dislike', [$post])
    <hr class="my-4">
@endforeach
```

**resources/views/livewire/like-dislike.blade.php**:

```blade
<div class="mt-1">
    <div class="inline-flex rounded-md bg-gray-100 px-2 py-1 space-x-2">
        <div class="flex">
            <a wire:click="like()" class="cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6.633 10.5c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 012.861-2.4c.806-.484 1.679-.89 2.63-1.09.577-.135 1.16-.135 1.737-.09l.162.027c.502.083.98.178 1.443.285.125.029.248.062.37.096 1.219.34 2.378.96 3.397 1.84.539.472.687.912.687 1.423 0 .511-.148.951-.687 1.423-1.019.88-2.178 1.5-3.397 1.84-.122.034-.245.067-.37.096-.462.107-.941.202-1.443.285l-.162.027c-.577.045-1.16.045-1.737-.09-1.286-.298-2.45-.91-3.396-1.84-.539-.472-.687-.912-.687-1.423 0-.511.148-.951.687-1.423.847-.733 1.827-1.247 2.86-1.54.517-.146 1.05-.228 1.577-.228z" />
                </svg>
            </a>
            0
        </div>
        <div class="flex">
            <a wire:click="dislike()" class="cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 15h2.25m8.024-9.75c.102-.07.209-.135.321-.196.422-.243.891-.378 1.406-.378.271 0 .541.026.81.077.902.172 1.753.612 2.478 1.27.725.658 1.227 1.527 1.444 2.468.23.997.072 2.04-.472 2.982-.543.943-1.374 1.624-2.363 1.846-1.172.264-2.33.15-3.508-.183-.364-.103-.721-.238-1.066-.4-.475-.224-.938-.51-1.38-.85.216-.525.265-1.115.111-1.666-.166-.596-.591-1.069-1.149-1.272-.566-.207-1.167-.144-1.677.168-.494.303-.807.792-.877 1.328-.064.491.048.984.344 1.382.247.339.552.552.552.552z" />
                </svg>
            </a>
            0
        </div>
    </div>
    @error('unauthenticated')
        <div class="text-red-500">{!! $message !!}</div>
    @enderror
</div>
```

Now after every post, we should see two buttons with hard-coded 0 count values. Also, both buttons now have actions for `wire:click="like()"` and `wire:click="dislike()"` respectfully. We will implement them in a minute.

For the component, we passed the Post model.

**app/Http/Livewire/LikeDislike.php**:

```php
use App\Models\Post;

class LikeDislike extends Component {
    public Post $post;

    public function mount(Post $post): void {
        $this->post = $post;
    }

    public function render(): View {
        return view('livewire.like-dislike');
    }
}
```

Next, validation for non-logged-in users. We allow only registered users to hit like/dislike, right? When a guest tries to click any of the buttons, we need to show an error. For this, we'll make a private `validateAccess()` method in the Livewire component and will call it on both `like()` and `dislike()` methods.

**app/Http/Livewire/LikeDislike.php**:

```php
use Illuminate\Validation\ValidationException;

class LikeDislike extends Component {
    // ...
    public function like(): void {
        $this->validateAccess();
    }

    public function dislike(): void {
        $this->validateAccess();
    }

    private function validateAccess(): bool {
        throw_if(
            auth()->guest(),
            ValidationException::withMessages(['unauthenticated' => 'You need to <a href="' . route('login') . '">login</a> to click like/dislike'])
        );
    }

    public function render(): View {
        return view('livewire.like-dislike');
    }
}
```

And we need to show the error message in the blade.

**resources/views/livewire/like-dislike.blade.php**:

```blade
<div class="mt-1">
    // ...
    @error('unauthenticated')
        <div class="text-red-500">{!! $message !!}</div>
    @enderror
</div>
```

After clicking any button now guest will see an error message.

---

### Saving Like or Dislike

In the Vote table we will save the vote value in the `vote` field, where `1` will mean liked and `-1` disliked. We will also set the value to `0` if a user removes any of the options.

First, we need two new properties:

- `$userVote`: we will store the user vote from the `userVotes` relation
- `$lastUserVote`: the last user vote value taken from the same relation

**app/Http/Livewire/LikeDislike.php**:

```php
use App\Models\Post;

class LikeDislike extends Component {
    public Post $post;
    public ?Vote $userVote = null;
    public int $lastUserVote = 0;

    public function mount(Post $post): void {
        $this->post = $post;
        $this->userVote = $post->userVotes;
        $this->lastUserVote = $this->userVote->vote ?? 0;
    }
    //...
}
```

But this way we will get an N+1 Query problem and performance issues. To avoid it, we need to eager load the `userVotes` relation in the Controller.

**app/Http/Controllers/PostController.php**:

```php
class PostController extends Controller {
    public function __invoke(): View {
        $posts = Post::with('userVotes')
            ->latest()
            ->paginate();

        return view('posts', compact('posts'));
    }
}
```

Now, for the convenience of checking if a user has liked/disliked, we will create a method `hasVoted` to reuse it.

**app/Http/Livewire/LikeDislike.php**:

```php
class LikeDislike extends Component {
    // ...
    public function like(): void {
        $this->validateAccess();
        if ($this->hasVoted(1)) {
            // TODO: update vote
        }
        // TODO: update vote
    }

    public function dislike(): void {
        $this->validateAccess();
        if ($this->hasVoted(-1)) {
            // TODO: update vote
        }
        // TODO: update vote
    }

    private function hasVoted(int $val): bool {
        return $this->userVote && $this->userVote->vote === $val;
    }

    public function render(): View {
        return view('livewire.like-dislike');
    }
}
```

And now, because we have the last user-voted value we can add a background to the SVG to show the user what he has chosen.

Now, when setting the vote value, we need to check if the user has already voted. We have set this in the `$userVote` property. If the user has voted we need to update the vote value. Otherwise, we need to create a new record.

We'll do this in a new method `updateVote` and after the DB operations, we'll set the `$lastUserVote` property to the new value.

**app/Http/Livewire/LikeDislike.php**:

```php
class LikeDislike extends Component {
    // ...
    public function like() {
        $this->validateAccess();

        if ($this->hasVoted(1)) {
            $this->updateVote(0);
            return;
        }

        $this->updateVote(1);
    }

    public function dislike(): void {
        $this->validateAccess();

        if ($this->hasVoted(-1)) {
            $this->updateVote(0);
            return;
        }

        $this->updateVote(-1);
    }

    private function updateVote(int $val): void {
        if ($this->userVote) {
            $this->post->votes()->where('user_id', auth()->id())->update(['vote' => $val]);
        } else {
            $this->userVote = $this->post->votes()->create(['user_id' => auth()->id(), 'vote' => $val]);
        }

        $this->lastUserVote = $val;
    }
    // ...
}
```

---

### Show Count of Likes and Dislikes

In this part, we will show how many likes and dislikes the post has. Also, after the user votes, we'll update that count.

First, in the Controller, we need to get the count and set it to public property in the Livewire component.

**app/Http/Controllers/PostController.php**:

```php
use Illuminate\Database\Eloquent\Builder;

class PostController extends Controller {
    public function __invoke(): View {
        $posts = Post::with('userVotes')
            ->withCount(['votes as likesCount' => fn (Builder $query) => $query->where('vote', '>', 0)])
            ->withCount(['votes as dislikesCount' => fn (Builder $query) => $query->where('vote', '<', 0)])
            ->latest()
            ->paginate();

        return view('posts', compact('posts'));
    }
}
```

**app/Http/Livewire/LikeDislike.php**:

```php
class LikeDislike extends Component {
    public Post $post;
    public ?Vote $userVote = null;
    public int $likes = 0;
    public int $dislikes = 0;
    public int $lastUserVote = 0;

    public function mount(Post $post): void {
        $this->post = $post;
        $this->userVote = $post->userVotes;
        $this->likes = $post->likesCount;
        $this->dislikes = $post->dislikesCount;
        $this->lastUserVote = $this->userVote->vote ?? 0;
    }
    // ...
}
```

Now we can change the hard-coded "0" values to the real ones, in the Blade file.

**resources/views/livewire/like-dislike.blade.php**:

```blade
<div class="mt-1">
    <div class="inline-flex rounded-md bg-gray-100 px-2 py-1 space-x-2">
        <div class="flex">
            <a wire:click="like()" class="cursor-pointer">
                <!-- SVG -->
            </a>
            {{ $likes }}
        </div>
        <div class="flex">
            <a wire:click="dislike()" class="cursor-pointer">
                <!-- SVG -->
            </a>
            {{ $dislikes }}
        </div>
    </div>
    @error('unauthenticated')
        <div class="text-red-500">{!! $message !!}</div>
    @enderror
</div>
```

All that is left, is to update the count numbers, in the `updateVote` method. To make that method less bloated, we will create a new method just for updating the count and will call it `setLikesAndDislikesCount`.

In this method we will use the `match` expression to check the value of `lastUserVote` and the new value and increase/decrease the count of likes and dislikes.

**app/Http/Livewire/LikeDislike.php**:

```php
class LikeDislike extends Component {
    // ...
    private function updateVote(int $val): void {
        if ($this->userVote) {
            $this->post->votes()->where('user_id', auth()->id())->update(['vote' => $val]);
        } else {
            $this->userVote = $this->post->votes()->create(['user_id' => auth()->id(), 'vote' => $val]);
        }

        $this->setLikesAndDislikesCount($val);
        $this->lastUserVote = $val;
    }

    private function setLikesAndDislikesCount(int $val): void {
        match (true) {
            $this->lastUserVote === 0 && $val === 1 => $this->likes++,
            $this->lastUserVote === 0 && $val === -1 => $this->dislikes++,
            $this->lastUserVote === 1 && $val === 0 => $this->likes--,
            $this->lastUserVote === -1 && $val === 0 => $this->dislikes--,
            $this->lastUserVote === -1 && $val === 1 => call_user_func(function () {
                $this->dislikes--;
                $this->likes++;
            }),
            $this->lastUserVote === 1 && $val === -1 => call_user_func(function () {
                $this->dislikes++;
                $this->likes--;
            }),
        };
    }
    // ...
}
```

It may look overcomplicated, but this way we avoid querying the DB so end up with better performance.

---

## Multi-Currency Projects in Laravel/PHP: 3 Ways to Structure

For multi-currency projects, there's no single solution. In this tutorial, we'll take a look at different approaches to this problem: DB schema, currency rate calculation, and more. We will compare three models for PHP/Laravel projects:

1. Converting Currencies in Real-Time
2. Store Prices per Currency: Prestashop Example
3. Mixed Approach: Building a Multi-Currency System

Let's go!

---

### Converting Currencies in Real-Time

When attempting to find a solution for this - you might encounter a suggestion to use real-time currency exchange API. This approach looks into converting your base currency (like USD or EUR) to another currency based on a real-time exchange rate.

#### General Workflow Would Look Something Like this

1. You have a base currency (like USD or EUR)
2. You have a currency that you want to convert to (like GBP)
3. You call the API to get the exchange rate for the currency you want to convert to (or in some cases already converted amount)
4. You show the price in the currency that the user requested (either by multiplying the price by the exchange rate, or by using the already converted amount)
5. You store the price in the currency that the user requested
6. You store the exchange rate that you used to convert the price (to be able to convert it back to the base currency)

Of course, there are many things that you need to save/modify in your database:

- Have allowed currencies list (like USD, EUR, GBP, etc.)
- Save the currency that the user requested (like GBP) in the database - Two simple columns should do it `charged_currency` and `charged_amount`.
- Save the exchange rate that you used to convert the price (like 0.8) - Two simple columns should do it `exchange_rate` and `exchange_rate_date`.
- Save the original currency (like USD) - Two simple columns should do it `original_currency` and `original_amount`.

#### How Does It Look in the Database?

Your migration might look something like this:

```php
Schema::create('products', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->integer('price');
    $table->timestamps();
});

Schema::create('orders', function (Blueprint $table) {
    $table->id();
    $table->foreignId('user_id')->constrained();
    $table->integer('original_price');
    $table->string('original_currency');
    $table->integer('charged_price');
    $table->string('charged_currency');
    $table->float('exchange_rate')->nullable();
    $table->timestamps();
});

Schema::create('order_products', function (Blueprint $table) {
    $table->id();
    $table->foreignId('order_id')->constrained();
    $table->foreignId('product_id')->constrained();
    $table->integer('original_price');
    $table->string('original_currency');
    $table->integer('charged_price');
    $table->string('charged_currency');
    $table->float('exchange_rate')->nullable();
    $table->integer('quantity')->default(1);
    $table->timestamps();
});
```

Which would result in a database schema like this.

#### Drawbacks

- Most likely you'll have to save double currencies (like original and charged currency) to have reported in a unified style
- You don't have control over additional fees that might be added to the price (like exchange fees, etc.)

#### Conclusion

In my opinion, this is not the best approach for this problem, but it's fast to implement and will give you a quick solution to this problem. If you're looking for a quick solution - this is the way to go. If you're looking for a more complex solution - you might want to take a look at the next approaches.

---

### Store Prices per Currency: Prestashop Example

Another popular way to manage multi-currency in your applications is having a list of currencies and saving product prices in each currency. This approach gives you the ability to define prices as you see fit. For example, if you have a product that you want to sell for 100 USD and 80 EUR - you can do it. This example can be found in Prestashop - a popular e-commerce platform.

#### General Workflow Would Look Something Like this

1. You have a list of allowed currencies (like USD, EUR, GBP, etc.)
2. You have a list of countries (like US, UK, DE, etc.)
3. These countries have a `currency_id` attached to them
4. You have a list of products
5. Each product has a price in each currency (like 100 in USD, 80 in EUR, etc.)
6. When a user selects a country - you show the price in the currency that is attached to that country

#### Benefits

- We can have a single product with multiple prices for different currencies
- We can have a single order with a single currency
- Prices can be set by the currency
- Allows control per currency (to include exchange rate fees, etc.)

#### Drawbacks

- It is a bit more complex to implement
- Prices must be entered for each currency (but we can use a 3rd party API to do that for us)

---

### Building a Multi-Currency System: Our Suggestion

Our approach to building the multi-currency system is based on the previous principles while expanding them.

#### General Workflow Would Look Something Like this

1. Populate the currencies table (id, iso_code, left_symbol, right_symbol)
2. Populate countries table (id, name, iso_code, currency_id)
3. Products table will have a relationship `prices` that will have different prices for different currencies (id, product_id, currency_id, price)
4. Orders table will have a `currency_id` column to display in which currency the order was made
5. Users will have `currency_id`, and `country_id` columns to display in which currency the user wants to see the prices and to which country the user belongs to

#### Migration Example

```php
Schema::create('currencies', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->string('iso');
    $table->timestamps();
});

Schema::create('countries', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->string('iso');
    $table->foreignId('currency_id')->constrained();
    $table->timestamps();
});

Schema::create('products', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->timestamps();
});

Schema::create('product_prices', function (Blueprint $table) {
    $table->id();
    $table->foreignId('product_id')->constrained();
    $table->foreignId('currency_id')->constrained();
    $table->integer('price');
    $table->timestamps();
});

Schema::create('orders', function (Blueprint $table) {
    $table->id();
    $table->foreignId('user_id')->constrained();
    $table->foreignId('currency_id')->constrained();
    $table->integer('sale_price');
    // ...
    $table->timestamps();
});

Schema::create('order_products', function (Blueprint $table) {
    $table->id();
    $table->foreignId('order_id')->constrained();
    $table->foreignId('product_id')->constrained();
    $table->foreignId('currency_id')->constrained();
    $table->integer('sale_price');
    $table->integer('quantity')->default(1);
    $table->timestamps();
});

Schema::table('users', function (Blueprint $table) {
    $table->foreignId('country_id')->nullable()->constrained();
    $table->foreignId('currency_id')->nullable()->constrained();
});
```

#### Drawbacks

- A lot of coding - Everything has to support multi-currency since day 1 (or at least the majority of things related to priced products)
- Challenge of reliably detecting users' country - It is tricky and GeoIP APIs might not always give correct results. You might need to ask the user directly in one way or another.
- Doesn't solve changing exchange rates - Of course, you can build a separate system that would update the exchange rate once a day or so.
- Prices must be entered for each currency (but we can use a 3rd party API to do that for us)

#### Conclusion

As mentioned previously - there's no one-size-fits-all solution out there. Everyone has different needs.

- If your shop is small, or you are going to serve a small audience - direct exchange API might work.
- If you are looking into your own country and a few close countries to sell - you might want to use a simple pricing table with just prices per country.
- If you are looking to go international and want to implement things like PPP - you will have to go the full length and support multiple countries and their currencies separately.

---

## WebSockets in Laravel with Soketi: Real-Time Updates Example

Notice: we have a newer version of the same tutorial with Laravel 11 and Reverb: Laravel Reverb Demo: Real-Time Notification on Completed Task.

Some Laravel tasks are running in the background and you need to check whether they are finished. But what if you didn't need to constantly check, but rather "listen" for those events to finish? Let's implement exactly this real-time feedback, with Soketi server.

This is our task: allow the user to export some file, and tell the user when the file is actually prepared for download.

In this tutorial, I will show you how to implement it, step-by-step, with one of the options for WebSockets, called Soketi. There are other alternatives, but Soketi server solution has lately become the most recommended in Laravel community, as the most reliable.

What we'll cover in this tutorial:

1. Preparing Laravel project
2. Install and Run the Soketi Server
3. Configure Laravel Broadcasting
4. Configure Front-end Client
5. Export Back-End: Job, Event, Controller
6. Export Front-End JS: Button and Status Updates

So, are you ready? Let's dive in!

---

### Preparing Laravel Project

For this tutorial, we are going to use Laravel Daily pre-made project for such demonstration purposes <https://github.com/LaravelDaily/Laravel-Breeze-Pages-Skeleton>, which gives us Laravel Breeze Auth with a simple page of the list of users. You can also use the default Laravel installation, but it might need a bit more setup in the beginning.

#### Project Setup

Clone the repo:

```bash
git clone https://github.com/LaravelDaily/Laravel-Breeze-Pages-Skeleton tutorial-soketi-export-pdf
```

Run composer to install project dependencies:

```bash
composer install
```

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Generate your app key:

```bash
php artisan key:generate
```

To be able to download exported files, we also going to need symlink to the public folder:

```bash
php artisan storage:link
```

After that, update the `.env` file with your database credentials:

```
APP_URL=<your website url>
DB_DATABASE=<your db name>
DB_USERNAME=<your db username>
DB_PASSWORD=<your db password>
```

And migrate your database:

```bash
php artisan migrate:fresh --seed
```

#### Seed Users Demo Data

By default there will be 10 users seeded, let's add some more by modifying `database/seeders/UserSeeder.php` and changing it to 100 users. The file should look like this:

**database/seeders/UserSeeder.php**:

```php
class UserSeeder extends Seeder {
    public function run() {
        User::factory(100)->create();
    }
}
```

And re-seed our database again:

```bash
php artisan migrate:fresh --seed
```

#### Setup Front-end

Install npm dependencies and compile the assets for our project:

```bash
npm install
npm run dev
```

Now, if you navigate to `<APP_URL>/users`, you should see the default table of users with our seeded data.

Ok, preparation is done, now let's build a button to export users, with Soketi.

---

### Install and Run the Soketi Server

For the WebSockets server we're going to use Soketi, it is a simple and fast WebSockets server. Node.js LTS (14.x, 16.x, 18.x) is required due to uWebSockets.js build limitations.

Soketi may be easily installed via the NPM CLI: When using `-g` flag you need to be root (or use sudo) to be able to install the Soketi server globally.

```bash
npm install -g @soketi/soketi
```

If installation fails with error code 128 as shown, delete the `/root/.npm` folder and try again.

After installation, a Soketi server using the default configuration may be started using the `start` command:

```bash
soketi start
```

By default, this will start a server at `127.0.0.1:6001` with the following application credentials:

- App ID: `app-id`
- App Key: `app-key`
- Secret: `app-secret`

---

### Configure Laravel Broadcasting

Before broadcasting any events, you will first need to enable the `App\Providers\BroadcastServiceProvider`. This can be done by uncommenting the `// App\Providers\BroadcastServiceProvider::class,` line in the `config/app.php` file.

From:

```php
/*
 * Application Service Providers...
 */
App\Providers\AppServiceProvider::class,
App\Providers\AuthServiceProvider::class,
// App\Providers\BroadcastServiceProvider::class,
App\Providers\EventServiceProvider::class,
App\Providers\RouteServiceProvider::class,
```

to:

```php
/*
 * Application Service Providers...
 */
App\Providers\AppServiceProvider::class,
App\Providers\AuthServiceProvider::class,
App\Providers\BroadcastServiceProvider::class,
App\Providers\EventServiceProvider::class,
App\Providers\RouteServiceProvider::class,
```

To broadcast events, we will use Pusher Channels, so we need to install the Pusher Channels PHP SDK using Composer:

```bash
composer require pusher/pusher-php-server
```

When using Laravel's event broadcasting feature within your application, Soketi is easy to configure. First, replace the default pusher configuration in your application's `config/broadcasting.php` file with the following configuration:

**config/broadcasting.php**:

```php
'connections' => [
    'pusher' => [
        'driver' => 'pusher',
        'key' => env('PUSHER_APP_KEY', 'app-key'),
        'secret' => env('PUSHER_APP_SECRET', 'app-secret'),
        'app_id' => env('PUSHER_APP_ID', 'app-id'),
        'options' => [
            'host' => env('PUSHER_HOST', '127.0.0.1'),
            'port' => env('PUSHER_PORT', '6001'),
            'scheme' => env('PUSHER_SCHEME', 'http'),
            'encrypted' => true,
            'useTLS' => env('PUSHER_SCHEME') == 'https',
        ],
    ],
    // ...
],
```

Finally, in your `.env` configuration change `BROADCAST_DRIVER` and add Pusher variables:

From:

```
BROADCAST_DRIVER=log
PUSHER_APP_ID=
PUSHER_APP_KEY=
```

to:

```
BROADCAST_DRIVER=pusher
PUSHER_APP_ID=app-id
PUSHER_APP_KEY=app-key
PUSHER_APP_SECRET=app-secret
PUSHER_APP_CLUSTER=mt1
PUSHER_HOST=127.0.0.1
PUSHER_PORT=6001
PUSHER_SCHEME=http
```

Next, the Channels. The application's broadcast channels are defined in the Routes Channels file.

**routes/channels.php**:

```php
use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('App.Models.User.{id}', function ($user, $id) {
    return (int) $user->id === (int) $id;
});
```

This is why we need the Auth from Laravel Breeze in the first place: every user will have their own separate broadcasting channel. It actually comes with Laravel by default and is completely sufficient for our objectives. No changes are needed here.

The channel method accepts two arguments: the name of the channel and a callback which returns true or false indicating whether the user is authorized to listen on the channel. More information about defining channels can be found in official Laravel documentation.

---

### Configure Front-end Client

Laravel Echo (a JavaScript library) can listen to the events within the browser client. Laravel Echo is compatible with the PusherJS library. Therefore, its configuration resembles the typical configuration of a PusherJS client.

To configure the client side we need to install Laravel Echo and PusherJS libraries:

```bash
npm install laravel-echo pusher-js@7 --save-dev
```

Once again, update your `.env` values:

From:

```
VITE_PUSHER_APP_KEY="${PUSHER_APP_KEY}"
VITE_PUSHER_APP_CLUSTER="${PUSHER_APP_CLUSTER}"
```

to:

```
VITE_PUSHER_APP_KEY="${PUSHER_APP_KEY}"
VITE_PUSHER_APP_CLUSTER="${PUSHER_APP_CLUSTER}"
VITE_PUSHER_HOST="${PUSHER_HOST}"
VITE_PUSHER_PORT="${PUSHER_PORT}"
VITE_PUSHER_SCHEME="${PUSHER_SCHEME}"
```

In that way, we reuse the same variable values we used for Pusher to be used by Vite to compile our client-side assets.

The last thing we need to do is to update our frontend bootstrap to include those libraries and values by updating the `resources/js/bootstrap.js` file:

From:

```js
// import Echo from 'laravel-echo';
// window.Pusher = require('pusher-js');
// window.Echo = new Echo({
//     broadcaster: 'pusher',
//     key: import.meta.env.VITE_PUSHER_APP_KEY,
//     cluster: import.meta.env.VITE_PUSHER_APP_CLUSTER,
//     forceTLS: true
// });
```

to:

```js
import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

window.Pusher = Pusher;

window.Echo = new Echo({
    broadcaster: 'pusher',
    key: import.meta.env.VITE_PUSHER_APP_KEY,
    wsHost: import.meta.env.VITE_PUSHER_HOST ?? `ws-${import.meta.env.VITE_PUSHER_APP_CLUSTER}.pusher.com`,
    wsPort: import.meta.env.VITE_PUSHER_PORT ?? 80,
    wssPort: import.meta.env.VITE_PUSHER_PORT ?? 443,
    forceTLS: (import.meta.env.VITE_PUSHER_SCHEME ?? 'https') === 'https',
    enabledTransports: ['ws', 'wss']
});
```

Make sure that `enabledTransports` is set to `['ws', 'wss']`. If not set, in case of connection failure, the client will try other transports such as XHR polling, which Soketi doesn't support.

---

### Implementing Export Functionality

All setup is done, and our main goal now is to have the export button for the user. When the user clicks the button, the request is sent to the Controller. The Controller dispatches the Events and a Job. When the Job process is finished, a link will appear to download the newly-formed PDF.

The whole workflow process can be drawn like that.

#### Server API Endpoint and Logic

When calling API endpoints, we need our requests to be authenticated. Since we are using Laravel Breeze and Sanctum, it is done by enabling the `EnsureFrontendRequestsAreStateful` middleware in the `app/Http/Kernel.php` file. Find the API section in middleware groups and uncomment it:

From:

```php
'api' => [
    // Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful::class,
    'throttle:api',
    \Illuminate\Routing\Middleware\SubstituteBindings::class,
],
```

to:

```php
'api' => [
    \Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful::class,
    'throttle:api',
    \Illuminate\Routing\Middleware\SubstituteBindings::class,
],
```

Now, we need a set of new files:

1. Job to generate PDF
2. Event to be fired to wait for that job to finish
3. Controller that will fire both job and Event

Create a Job that will generate a PDF file with data:

```bash
php artisan make:job ProcessPdfExport
```

Next, create an Event, which will be broadcasted to all clients that requested to export data.

```bash
php artisan make:event ExportPdfStatusUpdated
```

Now, create a Controller which will use that Event and Job:

```bash
php artisan make:controller Api/ExportPdfController
```

**app/Http/Controllers/Api/ExportPdfController.php**:

```php
namespace App\Http\Controllers\Api;

use App\Events\ExportPdfStatusUpdated;
use App\Http\Controllers\Controller;
use App\Jobs\ProcessPdfExport;
use Illuminate\Http\Request;

class ExportPdfController extends Controller {
    public function __invoke(Request $request) {
        event(new ExportPdfStatusUpdated($request->user(), [
            'message' => 'Queing...',
        ]));

        ProcessPdfExport::dispatch($request->user());

        return response()->noContent();
    }
}
```

The `ExportPdfStatusUpdated` Event accepts two parameters:

- The user: so the event knows to which channel it should be broadcasted, defined in the `broadcastOn` method
- The data: Array in `['message' => '', 'link' => '']` format, for the message and the link to display in the browser when the event happens.

**app/Events/ExportPdfStatusUpdated.php**:

```php
namespace App\Events;

use App\Models\User;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Arr;

class ExportPdfStatusUpdated implements ShouldBroadcast {
    use Dispatchable, InteractsWithSockets, SerializesModels;

    protected User $user;
    public string $message;
    public $link;

    public function __construct(User $user, array $payload) {
        $this->user = $user;
        $this->message = Arr::pull($payload, 'message');
        $this->link = Arr::pull($payload, 'link');
    }

    public function broadcastOn() {
        return new PrivateChannel('App.Models.User.'.$this->user->id);
    }
}
```

Now, the Job to generate the PDF. First, to be able to generate PDF files at all, we need to install the DomPDF package via:

```bash
composer require barryvdh/laravel-dompdf
```

Job updates status when the export process begins, and once again when PDF export is complete and attaching a link to the generated file for the user to download.

**app/Jobs/ProcessPdfExport.php**:

```php
namespace App\Jobs;

use App\Events\ExportPdfStatusUpdated;
use App\Models\User;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Storage;

class ProcessPdfExport implements ShouldQueue {
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    protected User $user;

    public function __construct(User $user) {
        $this->user = $user;
    }

    public function handle() {
        event(new ExportPdfStatusUpdated($this->user, [
            'message' => 'Exporting...',
        ]));

        $pdf = Pdf::loadView('pdf.users', ['users' => User::all()]);

        Storage::put('public/users.pdf', $pdf->output());

        event(new ExportPdfStatusUpdated($this->user, [
            'message' => 'Complete!',
            'link' => Storage::disk('public')->url('users.pdf'),
        ]));
    }
}
```

We need to create a template for our PDF file, too:

**resources/views/pdf/users.blade.php**:

```blade
<table>
    <thead>
        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Created at</th>
        </tr>
    </thead>
    <tbody>
        @foreach($users as $user)
            <tr>
                <td>{{ $user->id }}</td>
                <td>{{ $user->name }}</td>
                <td>{{ $user->email }}</td>
                <td>{{ $user->created_at }}</td>
            </tr>
        @endforeach
    </tbody>
</table>
```

And finally, one of the most important parts: add the route to the end of the `routes/api.php` file which will be called when the user presses the button:

**routes/api.php**:

```php
use App\Http\Controllers\Api\ExportPdfController;

Route::group([
    'as' => 'api.',
    'middleware' => 'auth:sanctum',
], function () {
    Route::post('/export-pdf', ExportPdfController::class)->name('export.pdf');
});
```

---

### Client Button and Status Updates

We are going to have two smaller parts in the `resources/views/users/index.blade.php` file.

The first part is the button itself: the only thing we do here is that we display the Export PDF button for authenticated users only.

```blade
@auth
    <div class="pb-6">
        <button id="export-button" class="bg-blue-600 text-white rounded px-4 py-3 mr-4" type="button">Export PDF</button>
        <span id="export-status" class="font-bold"></span>
    </div>
@endauth
```

The second part is more interesting. We register a new browser event, `window.addEventListener('DOMContentLoaded', ...` so the script runs only when the document is fully loaded. Then we listen to a channel for a specific `ExportPDFStatusUpdated` event and update DOM to display a message and link with the data event carries. The final event listener just sends a request to API to start the whole process.

```blade
<script>
    window.addEventListener('DOMContentLoaded', function () {
        var channel = window.Echo.private('App.Models.User.' + {{ auth()->id() }});
        channel.listen('ExportPdfStatusUpdated', function (e) {
            var span = document.getElementById('export-status');
            if (e.link !== null) {
                var link_template = ' <a href="' + e.link + '" target="_blank" class="text-blue-600 underline">' + e.link + '</a>';
                span.innerHTML = e.message + link_template;
                return
            }
            span.innerHTML = e.message;
        });

        var button = document.getElementById('export-button');
        button.addEventListener('click', function () {
            axios.post('/api/export-pdf');
        });
    });
</script>
```

The complete file looks like that:

**resources/views/users/index.blade.php**:

```blade
<x-app-layout>
    <x-slot name="header">
        <h2 class="font-semibold text-xl text-gray-800 leading-tight">
            {{ __('Users') }}
        </h2>
    </x-slot>

    <div class="py-12">
        <div class="max-w-7xl mx-auto sm:px-6 lg:px-8">
            <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                <div class="overflow-hidden overflow-x-auto p-6 bg-white border-b border-gray-200">
                    <div class="min-w-full align-middle">
                        @auth
                            <div class="pb-6">
                                <button id="export-button" class="bg-blue-600 text-white rounded px-4 py-3 mr-4" type="button">Export PDF</button>
                                <span id="export-status" class="font-bold"></span>
                            </div>
                        @endauth

                        <table class="min-w-full divide-y divide-gray-200 border">
                            <thead>
                                <tr>
                                    <th class="px-6 py-3 bg-gray-50 text-left">
                                        <span class="text-xs leading-4 font-medium text-gray-500 uppercase tracking-wider">Name</span>
                                    </th>
                                    <th class="px-6 py-3 bg-gray-50 text-left">
                                        <span class="text-xs leading-4 font-medium text-gray-500 uppercase tracking-wider">Email</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody class="bg-white divide-y divide-gray-200 divide-solid">
                                @foreach($users as $user)
                                    <tr class="bg-white">
                                        <td class="px-6 py-4 whitespace-no-wrap text-sm leading-5 text-gray-900">
                                            {{ $user->name }}
                                        </td>
                                        <td class="px-6 py-4 whitespace-no-wrap text-sm leading-5 text-gray-900">
                                            {{ $user->email }}
                                        </td>
                                    </tr>
                                @endforeach
                            </tbody>
                        </table>
                        <div class="mt-2">
                            {{ $users->links() }}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script>
        window.addEventListener('DOMContentLoaded', function () {
            var channel = window.Echo.private('App.Models.User.' + {{ auth()->id() }});
            channel.listen('ExportPdfStatusUpdated', function (e) {
                console.log(e);
                var span = document.getElementById('export-status');
                if (e.link != null) {
                    var link_template = ' <a href="' + e.link + '" target="_blank" class="text-blue-600 underline">' + e.link + '</a>';
                    span.innerHTML = e.message + link_template;
                    return
                }
                span.innerHTML = e.message;
            });

            var button = document.getElementById('export-button');
            button.addEventListener('click', function () {
                axios.post('/api/export-pdf');
            });
        });
    </script>
</x-app-layout>
```

And here's the final result. That's it, the final code repository is here on GitHub. Happy broadcasting!

---

## Laravel Multi-Tenancy with Multi-Database: Step-by-Step Example

The term "multi-tenancy" has different meanings and implementations in Laravel. In this article, let's take a look at a multi-database approach, using the package `stancl/tenancy`. I will show you step-by-step, how to make it work.

This is a text-form excerpt from one of the sections of my 2-hour video course: Laravel Multi-Tenancy: All You Need To Know.

---

### Initial Laravel Project

Before starting everything about multi-tenancy, let's set up our project very quickly.

```bash
laravel new project
cd project
composer require laravel/breeze --dev
php artisan breeze:install blade
```

This is straightforward: install the Laravel project and then install Laravel Breeze for quick authentication scaffolding.

Next, we will have two basic CRUDs:

- Project (string: name)
- Task (string: name, foreignId: project_id)

---

### Tenancy Installation and Configuration

We will use the `stancl/tenancy` package for managing multi-tenancy. Installation is the same as with any other Laravel package:

```bash
composer require stancl/tenancy
php artisan tenancy:install
php artisan migrate
```

After installing the package, we need to register `TenancyServiceProvider` in the `bootstrap/providers.php` file.

**bootstrap/providers.php**:

```php
return [
    App\Providers\AppServiceProvider::class,
    App\Providers\TenancyServiceProvider::class,
];
```

**IMPORTANT NOTICE**: Version 3 doesn't support the database session driver. The easiest change would be to use `file` as a session driver.

Next, the package created migration for the Tenant model, but we need to create it manually.

```bash
php artisan make:model Tenant
```

And replace the content of the Model with the code from the quickstart.

**app/Models/Tenant.php**:

```php
namespace App\Models;

use Stancl\Tenancy\Database\Models\Tenant as BaseTenant;
use Stancl\Tenancy\Contracts\Tenant\WithDatabase;
use Stancl\Tenancy\Database\Concerns\HasDatabase;
use Stancl\Tenancy\Database\Concerns\HasDomains;

class Tenant extends BaseTenant implements WithDatabase {
    use HasDatabase, HasDomains;
}
```

Next, in the `config/tenancy.php` we need to set that package would use our created Model.

**config/tenancy.php**:

```php
use Stancl\Tenancy\Database\Models\Domain;
use Stancl\Tenancy\Database\Models\Tenant;

return [
    'tenant_model' => \App\Models\Tenant::class,
    // ...
];
```

Next is routing. This package suggests that we need to have two types of routes: central routes and tenant routes. Add a few new methods to the RouteServiceProvider:

**bootstrap/app.php**:

```php
use Illuminate\Support\Facades\Route;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        using: function () {
            $centralDomains = config('tenancy.central_domains');

            foreach ($centralDomains as $domain) {
                Route::middleware('web')
                    ->domain($domain)
                    ->group(base_path('routes/web.php'));
            }

            Route::middleware('web')
                ->group(base_path('routes/tenant.php'));
        },
        web: __DIR__.'/routes/web.php',
        commands: __DIR__.'/routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        //
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })->create();
```

Now, what is that central domain? It comes from the `config/tenancy.php`. In our case, it will be `project.test` as a central domain, and everything else will be subdomains. So, someone will go to `project.test`, register, and then will be redirected to their subdomain, which will be covered by tenant routes.

**config/tenancy.php**:

```php
return {
    // ...
    'central_domains' => ['127.0.0.1', 'localhost', 'project.test'],
    // ...
};
```

If you're using Laravel Sail, no changes are needed, and default values are good to go, otherwise, add the domains you use.

As for tenant routes, after package installation, the new `routes/tenant.php` is automatically created. In that file, you need to place the tenant routes. In our case, all routes from `routes/web.php` in the auth middleware group need to go into tenant routes.

**routes/web.php**:

```php
Route::middleware('auth')->group(function () {
    Route::view('/dashboard', 'dashboard')->name('dashboard');
    Route::resource('tasks', TaskController::class);
    Route::resource('projects', ProjectController::class);
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});
```

**routes/tenant.php**:

```php
Route::middleware([
    'web',
    InitializeTenancyByDomain::class,
    PreventAccessFromCentralDomains::class,
])->group(function () {
    Route::view('/dashboard', 'dashboard')->name('dashboard');
    Route::resource('tasks', TaskController::class);
    Route::resource('projects', ProjectController::class);
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::get('/', function () {
        return 'This is your multi-tenant application. The id of the current tenant is ' . tenant('id');
    });
});
```

Now, let's move to creating a Tenant when the User registers. First, add a field to the register form.

**resources/views/auth/register.blade.php**:

```blade
<!-- Subdomain -->
<div class="mt-2">
    <x-input-label for="subdomain" :value="__('Subdomain')" />
    <div class="flex items-baseline">
        <x-text-input id="subdomain" class="block mt-1 mr-2 w-full" type="text" name="subdomain" :value="old('subdomain')" required autofocus />
        .{{ config('tenancy.central_domains')[2] }}
    </div>
</div>
```

The backend part for registration in Laravel Breeze goes to `app/Http/Controllers/Auth/RegisteredUserController.php`. Here we create Tenant, then we create a domain for that tenant and attach the tenant to the User.

To be able to attach a Tenant to a User, we need to create a many-to-many relation.

**database/migrations/xxxx_create_tenant_user_table**:

```php
return new class extends Migration {
    public function up() {
        Schema::create('tenant_user', function (Blueprint $table) {
            $table->foreignId('tenant_id')->constrained();
            $table->foreignId('user_id')->constrained();
        });
    }
};
```

**app/Models/User.php**:

```php
class User extends Authenticatable {
    // ...
    public function tenants(): BelongsToMany {
        return $this->belongsToMany(Tenant::class);
    }
}
```

To make it work, we also need to change the Tenant migrations to use `id()` instead of `string` for the primary key.

**database/migrations/xxxx_create_tenants_table.php**:

```php
class CreateTenantsTable extends Migration {
    public function up(): void {
        Schema::create('tenants', function (Blueprint $table) {
            $table->id();
            // your custom columns may go here
            $table->timestamps();
            $table->json('data')->nullable();
        });
    }
}
```

**database/migrations/xxxx_create_domains_table.php**:

```php
class CreateDomainsTable extends Migration {
    public function up(): void {
        Schema::create('domains', function (Blueprint $table) {
            $table->increments('id');
            $table->string('domain', 255)->unique();
            $table->foreignId('tenant_id')->constrained()->cascadeOnUpdate()->cascadeOnDelete();
            $table->timestamps();
        });
    }
}
```

**config/tenancy.php**:

```php
return [
    'tenant_model' => \App\Models\Tenant::class,
    'id_generator' => null,
    'domain_model' => Domain::class,
    // ...
];
```

For now, we haven't set up a package to use multi-database, so at this point, we need to temporarily comment out all bootstrappers in the `config/tenancy.php` file. Also, in `app/Providers/TenancyServiceProvider` we need to comment out two jobs: `CreateDatabase` and `SeedDatabase`.

The last thing: we need to set the session domain so that users would be authenticated in subdomains.

**.env**:

```
//...
SESSION_DRIVER=database
SESSION_LIFETIME=120
SESSION_ENCRYPT=false
SESSION_PATH=/
SESSION_DOMAIN=.tenancy.test
//...
```

So now, after successful registration, the User will be redirected directly to their subdomain.

---

### Multiple DBs

First, the `DB_CONNECTION` value should be the main database, which in this package is called central. This database consists of tenants, users, and all the global things. Then, every tenant has their own database with data tables like projects and tasks, in our case.

If you have commented out lines in the previous section, in `app/Providers/TenancyServiceProvider.php` and `config/tenancy.php`, now it is time to uncomment them.

We change the logic of initializing tenancy: instead of by domain, now it will be by subdomain. This change needs to be done in the `routes/tenant.php`:

**routes/tenant.php**:

```php
use Stancl\Tenancy\Middleware\InitializeTenancyBySubdomain;

Route::middleware([
    'web',
    InitializeTenancyBySubdomain::class, // Changed from InitializeTenancyByDomain
    PreventAccessFromCentralDomains::class,
])->group(function () {
    //...
});
```

Currently, we have all migrations in one directory, but the package created a tenant directory inside of `database/migrations` which is empty. You need to move all the migrations of the tenant-able data to that folder. So in this example, Project and Task migrations need to go into the `database/migrations/tenant` directory.

Now, after the User registers and Tenant is created, the `TenantCreated` event is fired. It fires two jobs by default: `CreateDatabase` and `MigrateDatabase`.

What would be the database name? It is configurable in the `config/tenancy.php`: the database value has prefix and suffix. All the databases will be named `prefix + tenant_id + suffix`.

In this example, we have a Users table in the central database, so we need to overwrite the Model to use the central connection.

**app/Models/User.php**:

```php
use Stancl\Tenancy\Database\Concerns\CentralConnection;

class User extends Authenticatable {
    use HasApiTokens, HasFactory, Notifiable;
    use CentralConnection;
    //...
}
```

For registration, when using multiple databases, when creating a domain for a tenant, you only need the subdomain part.

**app/Http/Controllers/Auth/RegisteredUserController.php**:

```php
class RegisteredUserController extends Controller {
    // ...
    public function store(Request $request): RedirectResponse {
        //...
        $tenant = Tenant::create([
            'name' => $request->name,
        ]);

        $tenant->domains()->create([
            'domain' => $request->subdomain,
        ]);

        $user->tenants()->attach($tenant->id);

        event(new Registered($user));
        Auth::login($user);
        return redirect('http://'. $request->subdomain . '.' . config('tenancy.central_domains')[0]);
    }
}
```

Finally, front-end assets: if, after successful registration, your assets for subdomain don't load well, you need to uncomment the `ViteBundle` class in the configuration.

**config/tenancy.php**:

```php
return [
    'features' => [
        // Stancl\Tenancy\Features\UserImpersonation::class,
        // Stancl\Tenancy\Features\TelescopeTags::class,
        // Stancl\Tenancy\Features\UniversalRoutes::class,
        // Stancl\Tenancy\Features\TenantConfig::class,
        // https://tenancyforlaravel.com/docs/v3/features
    ],
];
```

---

### Conclusion

The beauty of this solution with separate databases is that you don't need to add any scopes, traits or filters to your Eloquent Models. The whole model is working with that specific database, so it doesn't touch projects and tasks by other tenants/users.

That said, the downside is extra work when making future changes to the database: you need to migrate them in all databases separately. As always, for more information about the package, read their official documentation. You can find the source code in the GitHub repository.

---

## Laravel Spatie Media Library: 8 Less-Known Features with Demos

Spatie Laravel Medialibrary is a very popular package to store and associate images with models. But it has so many less-known features under the hood! Let's explore some of them.

Here's the list of what features we will show:

1. Preventing Bad Cropping or Resizing
2. Using a Default "Fallback" Image
3. Ordering Images
4. Adding Custom Properties and Custom Fields
5. Assigning Media to Multiple Models
6. Retrieving All Media from Multiple Models
7. Displaying Responsive Images
8. Working with API Resources - Unifying the Output

Let's dive in!

---

### Our Setup

Our base project setup can be found in the GitHub Repository. In there, you will find each step of the tutorial as a separate branch, while the base is on the main branch.

---

### 1. Preventing Bad Cropping or Resizing

When using this package, you might quickly notice that some images get cropped or resized incorrectly. This can be caused by incorrect settings while generating a conversion. To fix this, we have to add a `fit` method to the conversion:

**Model**:

```php
public function registerMediaConversions(Media $media = null): void {
    $this->addMediaConversion('thumbnail')
        ->fit(Manipulations::FIT_MAX, 200, 200)
        ->nonQueued();
}
```

In this example, we've used the `Manipulations::FIT_MAX` method which will make sure that we respect MAX width and height, and will not crop the image.

There are more manipulations available, such as:

- `Manipulations::FIT_CONTAIN` - will make sure that the image fits inside the given dimensions, and will not crop it
- `Manipulations::FIT_MAX` - will resize the image while respecting the given dimensions. The image will not be cropped or stretched.
- `Manipulations::FIT_FILL` - will resize the image while filling the background with white background by default (can be customized). The image will not be cropped or stretched.
- `Manipulations::FIT_FILL_MAX` - acts like `Manipulations::FIT_FILL`, but will upscale the image if it's smaller
- `Manipulations::FIT_STRETCH` - will stretch the image to fit the given dimensions
- `Manipulations::FIT_CROP` - will make sure that the image fits inside the given dimensions, and will crop it if it doesn't

---

### 2. Using a Default "Fallback" Image

What if some of your models don't have an image? How to avoid a broken image icon?

To fix this, we have a couple of options:

1. Adding a default image when creating a resource
2. Adding a default image when rendering the image

To add a default image when creating a resource it's as simple as storing the default image in the `storage/defaults` folder and adding it to the media collection:

**app/Http/Controllers/PostController.php**:

```php
public function store(StorePostRequest $request) {
    $post = Post::create($request->validated());

    if ($request->hasFile('images')) {
        foreach ($request->file('images', []) as $image) {
            $post->addMedia($image)->toMediaCollection();
        }
    } else {
        // Adding default image
        $post->addMedia(storage_path('defaults/defaultPostImage.png'))->preservingOriginal()->toMediaCollection();
    }

    return redirect()->route('posts.index');
}
```

But this will only work when creating a new Database entry. If you want to add a default image when rendering the image we can use the `fallbackUrl` method:

**Model**:

```php
public function registerMediaConversions(Media $media = null): void {
    $this->addMediaConversion('thumbnail')
        ->fit(Manipulations::FIT_FILL, 200, 200)
        ->nonQueued();
}

public function registerMediaCollections(): void {
    $this->addMediaCollection('default')
        // Url of the default image
        ->useFallbackUrl(asset('fallback/fallbackPostImage.png'))
        // Url of default image thumbnail
        ->useFallbackUrl(asset('fallback/fallbackPostImage.png'), 'thumbnail')
        // Path to the default image
        ->useFallbackPath(public_path('fallback/fallbackPostImage.png'))
        // Path to the default image thumbnail
        ->useFallbackPath(public_path('fallback/fallbackPostImage.png'), 'thumbnail');
}
```

And then in our view, we should change how we display images from:

```blade
<img src="{{ $post->getFirstMedia()->getUrl('thumbnail') }}" class="object-contain" alt="{{ $post->title }}">
```

To:

```blade
<img src="{{ $post->getFirstMediaUrl('default', 'thumbnail') }}" class="object-contain" alt="{{ $post->title }}">
```

That's it! Now if the image is missing, we will see the default image.

---

### 3. Ordering Images

Media library packages come with an `order_column` field which is used to sort the images in the order you want. There are two ways to set the order for the images:

1. Mass updating the order
2. Updating the order one by one

With mass updating it's as simple as passing all IDs in the order you want:

**Controller**:

```php
use Spatie\MediaLibrary\MediaCollections\Models\Media;

public function reorderMedia() {
    Media::setNewOrder([3, 2, 1]);
}
```

This will start at 1 and increment by 1 for each ID.

Another way is to manually update the order for each image. For this, we have a few links and one controller method:

**resources/views/posts/show.blade.php**:

```blade
<div class="p-4">
    @foreach($post->getMedia() as $media)
        <div class="flex flex-rows space-x-4">
            <div class="flex flex-col justify-center">
                @if($media->order_column !== $post->getMedia()->min('order_column'))
                    <a href="{{ route('posts.moveMedia',[$post,$media,'up']) }}" class="text-blue-500 hover:text-blue-600 underline">Move up</a>
                @endif
                @if($media->order_column !== $post->getMedia()->max('order_column'))
                    <a href="{{ route('posts.moveMedia',[$post,$media,'down']) }}" class="text-blue-500 hover:text-blue-600 underline">Move down</a>
                @endif
            </div>
            <div class="flex flex-col justify-center">
                <span>Current position: {{ $media->order_column }}</span>
            </div>
            <div class="">
                <img src="{{ $media->getUrl('thumbnail') }}" alt="{{ $media->name }}">
            </div>
        </div>
    @endforeach
</div>
```

**routes/web.php**:

```php
use App\Http\Controllers\PostController;

Route::resource('posts', PostController::class);
Route::get('posts/{post}/move/{media}/{direction}', [PostController::class, 'moveMedia'])->name('posts.moveMedia');
```

**app/Http/Controllers/PostController.php**:

```php
use Spatie\MediaLibrary\MediaCollections\Models\Media;

public function moveMedia(Post $post, Media $media, string $direction): RedirectResponse {
    if ($direction === 'up') {
        // Find the media in a higher position
        $mediaInFinalPosition = $post->media()->where('order_column', '<', $media->order_column)->orderBy('order_column', 'desc')->first();
    } else {
        // Find any media in a lower position
        $mediaInFinalPosition = $post->media()->where('order_column', '>', $media->order_column)->orderBy('order_column', 'asc')->first();
    }

    $currentPosition = $media->order_column;
    $media->order_column = $mediaInFinalPosition->order_column;
    $media->save();

    $mediaInFinalPosition->order_column = $currentPosition;
    $mediaInFinalPosition->save();

    return redirect()->back();
}
```

Now you should see something like this. Clicking a link will move the image up or down.

---

### 4. Adding Custom Properties and Custom Fields

Sometimes an image needs additional information like `alt_text` or `caption`. This can be done in two ways in the database:

1. Adding more columns in the media table
2. Using the existing column for custom properties

For both of these options, an implementation is quite simple. I will show you 2-in-1 example.

Start by adding a migration with the `caption` column:

**Migration**:

```php
return new class extends Migration {
    public function up(): void {
        Schema::table('media', function (Blueprint $table) {
            $table->string('caption')->nullable();
        });
    }
};
```

Then we will write a Controller method to update the `caption` and `alt_text`:

**app/Http/Controllers/PostMediaController.php**:

```php
class PostMediaController extends Controller {
    public function update(Request $request, Post $post, int $mediaID) {
        $this->validate($request, [
            'caption' => ['nullable', 'string', 'max:200'],
            'alt_text' => ['nullable', 'string', 'max:200'],
        ]);

        $media = $post->media()->find($mediaID);

        // Updating the caption in a separate column
        $media->update(['caption' => $request->input('caption')]);

        // Updating the alt_text in a custom property
        $media->setCustomProperty('alt_text', $request->input('alt_text'));

        // Save is needed for both!
        $media->save();

        return redirect()->back();
    }
}
```

Add missing route:

**routes/web.php**:

```php
use App\Http\Controllers\PostController;
use App\Http\Controllers\PostMediaController;

Route::resource('posts', PostController::class);
Route::resource('posts.media', PostMediaController::class);
```

And finally, add a form to the view:

**resources/views/posts/show.blade.php**:

```blade
@foreach($post->getMedia() as $media)
    <div class="w-full flex flex-rows space-x-4 justify-between">
        <div class="">
            <img src="{{ $media->getUrl('thumbnail') }}" alt="{{ $media->name }}">
        </div>
        <div class="">
            <form action="{{ route('posts.media.update', [$post, $media]) }}" method="POST" class="flex flex-col space-y-4">
                @csrf
                @method('PUT')

                <div class="flex flex-col">
                    <label for="caption" class="text-gray-700">Caption</label>
                    <input type="text" name="caption" id="caption" value="{{ old('caption', $media->caption) }}" class="border rounded-md p-2 mt-2 focus:outline-none focus:ring-2 focus:ring-blue-600">
                </div>

                <div class="flex flex-col">
                    <label for="alt_text" class="text-gray-700">Alt Text</label>
                    <input type="text" name="alt_text" id="alt_text" value="{{ old('alt_text', $media->getCustomProperty('alt_text')) }}" class="border rounded-md p-2 mt-2 focus:outline-none focus:ring-2 focus:ring-blue-600">
                </div>

                <button type="submit" class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                    {{ __('Submit') }}
                </button>
            </form>
        </div>
    </div>
@endforeach
```

Now you should see something like this. Filling them will trigger our Controller method and save the data.

For the caption field we are using a separate column in the media table and the update is done using the `update` method:

```php
$media = $post->media()->find($mediaID);
$media->update(['caption' => $request->input('caption')]);
$media->save();
```

For the alt_text column we are using a custom property and the update is done using the `setCustomProperty` method:

```php
$media = $post->media()->find($mediaID);
$media->setCustomProperty('alt_text', $request->input('alt_text'));
$media->save();
```

That's it! Now you can store additional information about your images.

To display this information in the view, you can use the `getCustomProperty` method:

**resources/views/posts/index.blade.php**:

```blade
@foreach($posts as $post)
    <tr class="bg-white">
        <td class="px-6 py-4 whitespace-no-wrap text-sm leading-5 text-gray-900">
            @foreach($post->getMedia() as $media)
                <img src="{{ $media->getUrl('thumbnail') }}" class="object-contain" alt="{{ $media->getCustomProperty('alt_text', $post->title) }}">
                <span class="text-center w-full block">{{ $media->caption }}</span>
            @endforeach
        </td>
    </tr>
@endforeach
```

In the code above you'll see that `caption` is directly accessed on the Model, while `alt_text` is accessed using the `getCustomProperty` method. This method has a second parameter - a fallback value in case the property is not set:

```php
$media->getCustomProperty('alt_text', $post->title)
```

In our case, we will display the title of the post if the `alt_text` is not set.

---

### 5. Assigning Media to Multiple Models

Media Library is great at assigning an image to a single model, it's not that great if you have a single image and need it to display on different models. With this, you have to get more creative.

Quick overview of what we will do:

1. Create a new model called `MediaHolder` and store the image only once using the default Media Library workflow
2. Create a many-to-many relationship between Post and MediaHolder and assign the same image to multiple posts
3. Modify how we are displaying images in the view

Let's look at the code:

**Migration**:

```php
return new class extends Migration {
    public function up(): void {
        Schema::create('media_holders', function (Blueprint $table) {
            $table->id();
            $table->softDeletes();
            $table->timestamps();
        });

        // Creating a many-to-many table
        Schema::create('media_holder_post', function (Blueprint $table) {
            $table->foreignId('media_holder_id')->constrained()->cascadeOnDelete();
            $table->foreignId('post_id')->constrained()->cascadeOnDelete();
        });
    }
};
```

Our `MediaHolder` model will be a simple Eloquent model with a many-to-many relationship to the Post model:

**app/Models/MediaHolder.php**:

```php
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Image\Manipulations;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;
use Spatie\MediaLibrary\MediaCollections\Models\Media;

class MediaHolder extends Model implements HasMedia {
    use SoftDeletes;
    use InteractsWithMedia;

    public function registerMediaConversions(Media $media = null): void {
        $this->addMediaConversion('thumbnail')
            ->fit(Manipulations::FIT_MAX, 200, 200)
            ->nonQueued();
    }

    public function posts(): BelongsToMany {
        return $this->belongsToMany(Post::class);
    }
}
```

Extending this: you can simply add more relationships to this model, for example, if you have a Product model, you can add a relationship to it as well.

And now we need our Post model to have a relationship to the MediaHolder model:

**app/Models/Post.php**:

```php
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Post extends Model {
    //...
    public function media(): BelongsToMany {
        return $this->belongsToMany(MediaHolder::class);
    }
}
```

That's it, our database is ready and relationships are in place. Now to make this function work, we need to add a new Controller with a route:

**app/Http/Controllers/PostMediaController.php**:

```php
use App\Models\MediaHolder;
use App\Models\Post;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class PostMediaController extends Controller {
    public function create() {
        $posts = Post::pluck('title', 'id');

        return view('postMedia.create', compact('posts'));
    }

    public function store(Request $request): RedirectResponse {
        $this->validate($request, [
            'image' => ['required', 'image'],
            'posts' => ['required', 'array'],
            'posts.*' => ['required', 'exists:posts,id']
        ]);

        $media = MediaHolder::create();
        $media->addMedia($request->file('image'))->toMediaCollection();

        $media->posts()->sync($request->input('posts'));

        return redirect()->route('posts.index');
    }
}
```

**routes/web.php**:

```php
use App\Http\Controllers\PostController;
use App\Http\Controllers\PostMediaController;

Route::resource('posts', PostController::class);
Route::resource('media', PostMediaController::class)->only(['create', 'store']);
```

This Controller will take care of the creation of a new MediaHolder model and assign its images to multiple posts. Here's the UI we will build:

**resources/views/postMedia/create.blade.php**:

```blade
<form action="{{ route('media.store') }}" method="post" enctype="multipart/form-data">
    @csrf
    <div class="p-4">
        <div class="flex flex-col">
            <label for="image" class="text-gray-700">Image</label>
            <input type="file" name="image" id="image" class="border rounded-md p-2 mt-2 focus:outline-none focus:ring-2 focus:ring-blue-600">
        </div>
        @error('image')
            <div class="text-red-500 mt-2 text-sm">
                {{ $message }}
            </div>
        @enderror
    </div>

    <div class="p-4 flex flex-row justify-around space-x-4">
        @foreach($posts as $id => $title)
            <div class="">
                <label for="post-{{ $id }}">
                    <input type="checkbox" name="posts[]" id="post-{{ $id }}" value="{{ $id }}">
                    {{ $title }}
                </label>
            </div>
        @endforeach
    </div>

    <div class="p-4">
        <button type="submit">
            <span class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                {{ __('Submit') }}
            </span>
        </button>
    </div>
</form>
```

As you can see, we take a single image upload and display a selection of posts that we can choose from (a very simplified display).

To display the related images, we have to modify our code a little bit:

**resources/views/posts/index.blade.php**:

```blade
@foreach($posts as $post)
    <tr class="bg-white">
        <td class="px-6 py-4 whitespace-no-wrap text-sm leading-5 text-gray-900">
            @foreach($post->media as $media)
                <img src="{{ $media->getFirstMedia()?->getUrl('thumbnail') }}" class="object-contain" alt="{{ $post->title }}">
            @endforeach
        </td>
        <td class="px-6 py-4 whitespace-no-wrap text-sm leading-5 text-gray-900">
            {{ $post->title }}
        </td>
        <td class="px-6 py-4 whitespace-no-wrap text-sm leading-5 text-gray-900">
            {{ $post->post_text }}
        </td>
    </tr>
@endforeach
```

In this case, we are taking all related MediaHolder models and displaying their first image.

Remember: This might cause an N+1 queries issue, so make sure to use eager loading when displaying this data:

**app/Http/Controllers/PostController.php**:

```php
public function index() {
    $posts = Post::with(['media.media'])->paginate(10);
    return view('posts.index', compact('posts'));
}
```

---

### 6. Retrieving All Media from Multiple Models

If you ever need to retrieve all media from multiple models, you can easily do that with the Media model that's in the package.

To do this we need a controller, route, and view:

**app/Http/Controllers/AllMediaController.php**:

```php
use App\Models\Post;
use Spatie\MediaLibrary\MediaCollections\Models\Media;

class PostImagesController extends Controller {
    public function __invoke() {
        $images = Media::query()
            ->with('model')
            ->where('model_type', Post::class)
            ->orderBy('order_column')
            ->orderBy('name')
            ->get();

        return view('postImages.index', compact('images'));
    }
}
```

**routes/web.php**:

```php
use App\Http\Controllers\PostImagesController;

Route::get('postImages', PostImagesController::class)->name('postImages');
```

**resources/views/postImages/index.blade.php**:

```blade
<div class="flex flex-row justify-between">
    @foreach($images as $image)
        <div>
            <h2 class="w-full text-center text-xl font-bold">{{ $image->model->title }}</h2>
            <img src="{{ $image->getUrl() }}" alt="{{ $image->name }}" width="200"/>
            <span class="w-full text-center block">{{ $image->name }} / {{ $image->order_column }}</span>
        </div>
    @endforeach
</div>
```

As you can see, our Controller uses Media just like any other model, so we can apply filters, eager loading, and order by clauses. Displaying the images is pretty straightforward, as you loop through the collection and display the image using the `getUrl()` method.

---

### 7. Displaying Responsive Images

We all know about responsive designs but have you looked into Responsive Images? It allows you to scale your image based on the device's screen resolution! Cool, right? But it's even cooler to know that you can do this with the Laravel Media Library package!

This can be done by using the `responsiveImages()` method while adding an image to the model:

**app/Http/Controllers/PostController.php**:

```php
public function store(StorePostRequest $request) {
    $post = Post::create($request->validated());

    foreach ($request->file('images', []) as $image) {
        $post->addMedia($image)
            ->withResponsiveImages() // <- This function generates responsive images
            ->toMediaCollection();
    }

    return redirect()->route('posts.index');
}
```

And that's it! You will get a full set of different-resolution images for each image you upload.

But how do you display them? Well, it's pretty simple:

**resources/views/posts/index.blade.php**:

```blade
<img
    src="{{ $post->getFirstMedia()?->getUrl('thumbnail') }}"
    srcset="{{ implode(',', $post->getFirstMedia()?->getResponsiveImageUrls()) }}"
    class="object-contain"
    alt="{{ $post->title }}"
>
```

Let's see what we are doing here:

- `src` attribute is used to display the image on devices that don't support the `srcset` attribute (older browsers).
- `srcset` attribute is used to display the image on devices that support the `srcset` attribute (newer browsers). This is the part that will list all the different resolution images that we have generated.
- `getResponsiveImageUrls()` method returns an array of all the different resolution images that we have generated.
- `implode('', $post->getFirstMedia()?->getResponsiveImageUrls())` makes sure that we format it into a string that is required by the `srcset` attribute.

---

### 8. Working with API Resources - Unifying the Output

Working with API means setting clear expectations on what's going to be returned. And while the documentation really helps - you should set up your media to be returned consistently across your application.

To do this, we can use API Resources:

**app/Http/Resources/Media/MediaCollection.php**:

```php
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\ResourceCollection;

/** @see \Spatie\MediaLibrary\MediaCollections\Models\Media */
class MediaCollection extends ResourceCollection {
    public $collects = MediaResource::class;

    public function toArray(Request $request): array {
        return $this->collection->toArray();
    }
}
```

And individual resource:

**app/Http/Resources/Media/MediaResource.php**:

```php
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Spatie\MediaLibrary\MediaCollections\Models\Media;

/** @mixin Media */
class MediaResource extends JsonResource {
    public function toArray(Request $request): array {
        return [
            // Fields that I use
            'uuid' => $this->uuid,
            'humanReadableSize' => $this->humanReadableSize,
            'name' => $this->name,
            'file_name' => $this->file_name,
            'mime_type' => $this->mime_type,
            'order_column' => $this->order_column,

            'urls' => [
                // Full URL to the image
                'full' => $this->getFullUrl(),
                // Each conversion with Full URL to it
                'conversions' => collect($this->generated_conversions)->map(function ($value, $key) {
                    return $this->getFullUrl($key);
                }),
                // Responsive images with Full URLs to each of them
                'responsiveImages' => $this->getResponsiveImageUrls()
            ],

            'custom_properties' => $this->custom_properties,

            // Other fields you might want to add
            // 'previewUrl' => $this->previewUrl,
            // 'id' => $this->id,
            // 'type' => $this->type,
            // 'extension' => $this->extension,
            // 'originalUrl' => $this->originalUrl,
            // 'model_id' => $this->model_id,
            // 'model_type' => $this->model_type,
            // 'collection_name' => $this->collection_name,
            // 'disk' => $this->disk,
            // 'conversions_disk' => $this->conversions_disk,
            // 'size' => $this->size,
            // 'manipulations' => $this->manipulations,
            // 'created_at' => $this->created_at,
            // 'updated_at' => $this->updated_at,
        ];
    }
}
```

With this setup, we'll constantly return the same fields and structure for our media. Including the URLs to the images in both conversions and responsive images.

For example:

```json
{
    "media": [
        {
            "uuid": "c301304d-5e6a-4dc2-b70b-a8fbd25bbd66",
            "humanReadableSize": "493.12 KB",
            "name": "Untitled-1 (1)",
            "file_name": "Untitled-1-(1).png",
            "mime_type": "image/png",
            "order_column": 1,
            "urls": {
                "full": "http://spatie-medialibrary-demo.test/storage/5/Untitled-1-(1).png",
                "conversions": {
                    "thumbnail": "http://spatie-medialibrary-demo.test/storage/5/conversions/Untitled-1-(1)-thumbnail.png"
                },
                "responsiveImages": [
                    "http://spatie-medialibrary-demo.test/storage/5/responsive-images/Untitled-1-%281%29__...",
                    "..."
                ]
            },
            "custom_properties": []
        }
    ]
}
```

This will make it easier to work with the API and will make sure that we don't forget to return some important fields.

To use this, all you have to do is load the `MediaCollection` in your `PostResource`:

**app/Http/Resources/PostResource.php**:

```php
use App\Http\Resources\Media\MediaCollection;
use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin Post */
class PostResource extends JsonResource {
    public function toArray(Request $request): array {
        return [
            'id' => $this->id,
            'title' => $this->title,
            // ...
            'media' => new MediaCollection($this->media),
        ];
    }
}
```

That is it!

Did you know about all these features? Or maybe we missed something amazing?

---

## 20+ Best Laravel Eloquent Packages

Eloquent is a great feature of Laravel, but also great is the list of packages that add more features on top of the framework. Let's explore them, in this article! The title says 20 packages, but there are quite a few alternatives mentioned along the way, so the actual number is even bigger than this.

Ready? Let's jump in!

---

### 1. spatie/laravel-query-builder

GitHub: <https://github.com/spatie/laravel-query-builder>

This package allows you to filter, sort and include eloquent relations based on a request.

Your users may type something like:

```
/users?filter[name]=John
/users?include=posts
/users?sort=id
```

Then, your Controller will filter the records based on those parameters.

Code example:

```php
$users = QueryBuilder::for(User::class)
    ->allowedFilters('name')
    ->allowedIncludes('posts')
    ->allowedSorts('id')
    ->get();
```

It reminds me of GraphQL logic where the server defines the rules for possible queries, and the client has freedom to choose what and how exactly they want to get in the results.

Alternative similar package: <https://github.com/Tucker-Eric/EloquentFilter>

---

### 2. spatie/laravel-searchable

GitHub: <https://github.com/spatie/laravel-searchable>

This package makes it easy to get structured search from a variety of Eloquent models, like a global search in your whole project.

How does it work? First, you prepare your Models, providing what fields identify each of them:

```php
use Spatie\Searchable\Searchable;
use Spatie\Searchable\SearchResult;

class Post extends Model implements Searchable {
    public function getSearchResult(): SearchResult {
        $url = route('posts.show', $this->slug);
        return new \Spatie\Searchable\SearchResult(
            $this,
            $this->title,
            $url
        );
    }
}
```

Similarly, you define other search result parameters for User model and other models. Then, in your Controller, you may have this:

```php
$searchResults = (new Search())
    ->registerModel(User::class, 'name')
    ->registerModel(Post::class, 'title')
    ->search('john');
```

The results will contain a multi-dimensional Eloquent collection, which you can iterate by various methods of the package.

Here's a Blade example from the docs:

```blade
@foreach($searchResults->groupByType() as $type => $modelSearchResults)
    <h2>{{ $type }}</h2>
    @foreach($modelSearchResults as $searchResult)
        <ul>
            <li><a href="{{ $searchResult->url }}">{{ $searchResult->title }}</a></li>
        </ul>
    @endforeach
@endforeach
```

Alternative similar package: <https://github.com/protonemedia/laravel-cross-eloquent-search>

---

### 3. staudenmeir/eloquent-hasmany-deep

GitHub: <https://github.com/staudenmeir/eloquent-hasmany-deep>

This extended version of HasManyThrough allows relationships with unlimited intermediate models. It supports many-to-many and polymorphic relationships and all their possible combinations.

Consider this example from the Laravel documentation with an additional level:
Country → has many → User → has many → Post → has many → Comment

```php
class Country extends Model {
    use \Staudenmeir\EloquentHasManyDeep\HasRelationships;

    public function comments() {
        return $this->hasManyDeep(Comment::class, [User::class, Post::class]);
    }
}
```

Then, you can use the N-th level relationship like a simple `hasManyThrough`:

```php
Country::with('comments')->get();
```

I also recommend other Eloquent-related packages by Jonas Staudenmeir.

---

### 4. calebporzio/parental

GitHub: <https://github.com/tighten/parental>

Parental is a Laravel package that brings STI (Single Table Inheritance) capabilities to Eloquent. It's a fancy name for a simple concept: Extending a model, but referencing the same table.

Simple usage:

```php
// The "parent" class
class User extends Model {
    use HasChildren;
}

// The "child" class
class Admin extends User {
    use HasParent;

    public function impersonate($user) {
        //...
    }
}
```

Then, in the Controller:

```php
use App\Models\Admin;

// Returns "Admin" model, but reference "users" table:
$admin = Admin::first();

// Can now access behavior exclusive to "Admin"s
$admin->impersonate($user);
```

Without Parental, calling `Admin::first()` would throw an error because Laravel would be looking for an `admins` table. Laravel generates expected table names, as well as foreign keys and pivot table names, using the model's class name. By adding the `HasParent` trait to the Admin model, Laravel will now reference the parent model's class name `users`.

---

### 5. michaeldyrynda/laravel-cascade-soft-deletes

GitHub: <https://github.com/michaeldyrynda/laravel-cascade-soft-deletes>

This package solves a problem: when you use Soft Deletes in a parent-child `hasMany` relationship, if you soft-delete a parent record, children records do NOT get automatically soft-deleted.

For example, if you have Post → hasMany → Comment, both Models use Soft Deletes, and you want to delete the Post with its comments automatically, you need to provide this in the Post model:

```php
class Post extends Model {
    use SoftDeletes, CascadeSoftDeletes;

    protected $cascadeDeletes = ['comments'];

    public function comments() {
        return $this->hasMany(Comment::class);
    }
}
```

Now you can delete a Post record with `$post->delete()`, and any associated Comment records will be deleted.

---

### 6. spatie/laravel-model-status

GitHub: <https://github.com/spatie/laravel-model-status>

Assign statuses to Eloquent models.

Imagine you want to have an Eloquent model hold a status. It's easily solved by just adding a status field to that model and be done with it, right? But in case you need a history of status changes or need to store some extra info on why a status changed...

Just add a trait `HasStatuses` to your model:

```php
use Spatie\ModelStatus\HasStatuses;

class YourEloquentModel extends Model {
    use HasStatuses;
}
```

And then, in Controller, or wherever, you may perform these manipulations:

```php
// set a status
$model->setStatus('pending', 'needs verification');

// set another status
$model->setStatus('accepted');

// specify a reason
$model->setStatus('rejected', 'My rejection reason');

// get the current status
$model->status(); // returns an instance of Spatie\ModelStatus\Status

// get the previous status
$latestPendingStatus = $model->latestStatus('pending');
$latestPendingStatus->reason; // returns 'needs verification'
```

---

### 7. spatie/laravel-model-flags

GitHub: <https://github.com/spatie/laravel-model-flags>

Similar to the previous one about statuses, you may flag certain models with some condition, without having to add an additional column using migrations.

Code examples:

```php
$user->hasFlag('receivedMail'); // returns false
$user->flag('receivedMail'); // flag the user as having received the mail
$user->hasFlag('receivedMail'); // returns true
```

It also provides scopes to quickly query all models with a certain flag.

```php
User::flagged('myFlag')->get(); // returns all models with the given flag
User::notFlagged('myFlag')->get(); // returns all models without the given flag
```

---

### 8. owen-it/laravel-auditing

GitHub: <https://github.com/owen-it/laravel-auditing>

Laravel Auditing allows you to keep a history of model changes by simply using a trait. Retrieving the audited data is straightforward, making it possible to display it in various ways.

Just add a trait to your model:

```php
class Article extends Model implements Auditable {
    use \OwenIt\Auditing\Auditable;
    //...
}
```

And then, you can retrieve the records:

```php
// Get first available Article
$article = Article::first();

// Get all associated Audits
$all = $article->audits;

// Get first Audit
$first = $article->audits()->first();

// Get last Audit
$last = $article->audits()->latest()->first();

// Get Audit by id
$audit = $article->audits()->find(4);
```

There are alternative similar packages:

- VentureCraft/revisionable
- WildsideUK/Laravel-Userstamps

---

### 9. spatie/laravel-medialibrary

GitHub: <https://github.com/spatie/laravel-medialibrary>

Associate files with Eloquent models. This package can associate all sorts of files with Eloquent models, but mainly is used for saving images.

With this package, you can do something like:

```php
$newsItem->addMedia($pathToFile)->toMediaCollection('images');
```

For that, prepare the Model with the interface and the trait:

```php
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;

class User extends Model implements HasMedia {
    use InteractsWithMedia;
}
```

The information about the files is saved in the `media` DB table, using polymorphic relations. You may also define the thumbnail image sizes (named "conversions") to be generated, whenever the image is saved, add this method in the same model:

```php
use Spatie\MediaLibrary\MediaCollections\Models\Media;

public function registerMediaConversions(Media $media = null): void {
    $this->addMediaConversion('preview')
        ->fit(Manipulations::FIT_CROP, 300, 300)
        ->nonQueued();
}
```

Then, you can retrieve the media items of the model in various ways:

```php
$mediaItems = $user->getMedia();
$url = $user->getFirstMediaUrl();
```

---

### 10. spatie/laravel-translatable

GitHub: <https://github.com/spatie/laravel-translatable>

Another package from Spatie, surprised? :) This is a trait to make Eloquent models translatable. Translations are stored as json, so no extra table needed.

Code example:

```php
$newsItem = new NewsItem; // This is an Eloquent model
$newsItem
    ->setTranslation('name', 'en', 'Name in English')
    ->setTranslation('name', 'nl', 'Naam in het Nederlands')
    ->save();

$newsItem->name; // Returns 'Name in English' given that the current app locale is 'en'
$newsItem->getTranslation('name', 'nl'); // returns 'Naam in het Nederlands'

app()->setLocale('nl');

$newsItem->name; // Returns 'Naam in het Nederlands'
```

---

### 11. spatie/laravel-tags

GitHub: <https://github.com/spatie/laravel-tags>

This package offers taggable behaviour for your models. Just add a trait to the model:

```php
use Spatie\Tags\HasTags;

class NewsItem extends Model {
    use HasTags;
}
```

Then, you can perform manipulations like these:

```php
// create a model with some tags
$newsItem = NewsItem::create([
    'name' => 'The Article Title',
    'tags' => ['first tag', 'second tag'], //tags will be created if they don't exist
]);

// attaching tags
$newsItem->attachTag('third tag');
$newsItem->attachTag('third tag', 'some_type');
$newsItem->attachTags(['fourth tag', 'fifth tag']);

// retrieving tags with a type
$newsItem->tagsWithType('categories');
$newsItem->tagsWithType('topics');
```

In addition to just tagging, this package has support for translating tags, multiple tag types and sorting capabilities.

Alternative similar package: <https://github.com/rtconner/laravel-tagging>

---

### 12. spatie/laravel-sluggable

GitHub: <https://github.com/spatie/laravel-sluggable>

This package provides a trait that will generate a unique slug when saving any Eloquent model.

Add a trait to your model, but you also need to implement the logic of the slugs yourself:

```php
use Spatie\Sluggable\HasSlug;
use Spatie\Sluggable\SlugOptions;

class YourEloquentModel extends Model {
    use HasSlug;

    public function getSlugOptions() : SlugOptions {
        return SlugOptions::create()
            ->generateSlugsFrom('name')
            ->saveSlugsTo('slug'); // you need to create this column in DB
    }
}
```

Then, in your Controller, you may do something like this:

```php
$post = new Post();
$post->name = 'activerecord is awesome';
$post->save();

echo $post->slug; // outputs "activerecord-is-awesome"
```

Someone may ask, why you would need a package when there's a default Laravel `Str::slug()` method? The thing is that this package takes care of unique slugs as well, and has more options to configure.

Alternative similar package: <https://github.com/cviebrock/eloquent-sluggable>

---

### 13. cybercog/laravel-love

GitHub: <https://github.com/cybercog/laravel-love>

Laravel Love lets people express how they feel about the content, by making any model reactable.

In your model, add Reactable to who can react to items:

```php
class User extends Authenticatable implements ReactableInterface {
    use Reactable;
}
```

In the model of what to react to, add these:

```php
class Comment extends Model implements ReactableInterface {
    use Reactable;
}
```

And then, in Controllers, or wherever, you can use these:

```php
$reactor->reactTo($reactant, $reactionType);
$reactor->reactTo($reactant, $reactionType, 4.0);
$isNotReacted = $reactor->hasNotReactedTo($reactant);
```

---

### 14. maize-tech/laravel-markable

GitHub: <https://github.com/maize-tech/laravel-markable>

A similar package to the one above, just maybe easier to use. This package allows you to easily add the markable feature to your application, as for example likes, bookmarks, favorites and so on.

In your model, add these:

```php
use Maize\Markable\Markable;
use Maize\Markable\Models\Like;

class Course extends Model {
    use Markable;

    protected static $marks = [
        Like::class,
    ];
}
```

And then, use it like this:

```php
$course = Course::firstOrFail();
$user = auth()->user();

Like::add($course, $user); // marks the course liked for the given user
Like::count($course); // returns the amount of like marks for the given course
```

By default, the package supports four "marks": Bookmarks, Favorites, Flags, and Likes.

---

### 15. spatie/laravel-schemaless-attributes

GitHub: <https://github.com/spatie/laravel-schemaless-attributes>

Add schemaless attributes to Eloquent models. Wouldn't it be cool if you could have a bit of the spirit of NoSQL available in Eloquent? This package does just that. It provides a trait that when applied on a model, allows you to store arbitrary values in a single JSON column.

To use, add a migration for all models where you want to add schemaless attributes to:

```php
Schema::table('your_models', function (Blueprint $table) {
    $table->schemalessAttributes('extra_attributes');
});
```

Then, prepare the model:

```php
use Spatie\SchemalessAttributes\Casts\SchemalessAttributes;

class TestModel extends Model {
    public $casts = [
        'extra_attributes' => SchemalessAttributes::class,
    ];

    public function scopeWithExtraAttributes(): Builder {
        return $this->extra_attributes->modelScope();
    }
    //...
}
```

And then, you can use it like this:

```php
// add and retrieve an attribute
$yourModel->extra_attributes->name = 'value';
$yourModel->extra_attributes->name; // returns 'value'

// you can also use the array approach
$yourModel->extra_attributes['name'] = 'value';
$yourModel->extra_attributes['name']; // returns 'value'

// setting multiple values in one go
$yourModel->extra_attributes = [
    'rey' => ['side' => 'light'],
    'snoke' => ['side' => 'dark']
];
```

---

### 16. kirschbaum-development/eloquent-power-joins

GitHub: <https://github.com/kirschbaum-development/eloquent-power-joins>

This package allows to use a different syntax for DB joins, kind of a middle ground between Eloquent and Query Builder.

In your Model, define this:

```php
use Kirschbaum\PowerJoins\PowerJoins;

class Task extends Model {
    use PowerJoins;
}
```

And then, you can join and use relationships easily:

```php
User::select('users.*')
    ->joinRelationship('roles')
    ->where('roles.name', 'admin')
    ->get();
```

---

### 17. andreia/rememberable

GitHub: <https://github.com/andreia/rememberable>

This package adds a `remember()` method to your queries to cache them automatically.

Example:

```php
$posts = Post::remember(5)->get();
```

It's much simpler than using the standard Cache methods for quick caching of queries. This is especially useful for long-running queries that don't change often.

---

### 18. awobaz/composite-foreign-keys

GitHub: <https://github.com/awobaz/composite-foreign-keys>

This package allows you to use composite foreign keys in Laravel.

In your model, define the relationship like this:

```php
class Team extends Model {
    public function tasks() {
        return $this->hasMany(Task::class,
            ['team_id', 'category_id'],
            ['team_id', 'category_id']
        );

        // Schematically:
        // return $this->hasMany('B',
        //     ['foreignKey1', 'foreignKey2'],
        //     ['localKey1', 'localKey2']);
    }
}
```

---

### 19. cjmellor/approval

GitHub: <https://github.com/cjmellor/approval>

Easily approve new Model data before it persists. On the Model, add the `MustBeApproved` trait.

```php
use Cjmellor\Approval\Concerns\MustBeApproved;

class Post extends Model {
    use MustBeApproved;

    // ...
}
```

When a record is saved, it is stored in a JSON field on the `approvals` table. The package has scopes and helpers to get approval records.

Scopes:

```php
Approval::approved()->get();
Approval::rejected()->get();
Approval::pending()->count();
Approval::where('id', 1)->approve();
Approval::where('id', 2)->reject();
Approval::where('id', 3)->postpone();
```

Helpers:

```php
$approval->approveIf(true);
$approval->rejectIf(false);
$approval->postponeIf(true);

$approval->approveUnless(false);
$approval->rejectUnless(true);
$approval->postponeUnless(false);
```

---

### 20. oddvalue/laravel-drafts

GitHub: <https://github.com/oddvalue/laravel-drafts>

A simple way to add drafts/revisions to your Models. Just add the `HasDrafts` trait to your Model.

```php
use Oddvalue\LaravelDrafts\Concerns\HasDrafts;

class Post extends Model {
    use HasDrafts;
    // ...
}
```

The package has helpers for creating fields in the Migration.

```php
Schema::table('posts', function (Blueprint $table) {
    $table->drafts();
});

Schema::table('posts', function (Blueprint $table) {
    $table->dropDrafts();
});
```

By default, new records will be created as published. You can change this either by including `'is_published' => false` in the attributes of the model or by using the `createDraft` or `saveAsDraft` methods.

```php
Post::create([
    'title' => 'Foo',
    'is_published' => false,
]);

## OR
Post::createDraft([
    'title' => 'Foo'
]);

## OR
Post::make([
    'title' => 'Foo'
])->saveAsDraft();
```

When saving/updating a record, the published state is maintained. If you want to save a draft of a published record, you can use the `saveAsDraft` and `updateAsDraft` methods.

```php
## Create published post
$post = Post::create([
    'title' => 'Foo'
]);

## Create drafted copy
$post->updateAsDraft([
    'title' => 'Bar'
]);

## OR
$post->title = 'Bar';
$post->saveAsDraft();
```

This will create a draft record, and the original record will be left unchanged.

So that's it for this long list, but it may be even longer. Did we miss any package? Add them in the comments!

---

## How to Use WYSIWYG Editors in Laravel: CKEditor, TinyMCE, Trix, Quill - With Image Uploads

There are a lot of textarea so-called WYSIWYG editors on the market. In this article, I took 4 popular ones - CKEditor, TinyMCE, Trix and Quill - and explained how to add them to a Laravel project, also adding a file/image upload feature in each case. Let's look at those examples.

---

### Prepare Tasks CRUD

For demonstration of those text editors, we will prepare a demo project with a form: it will be a basic Tasks CRUD with only title (text) and description (textarea for the upcoming editor) fields.

You can check CRUD's commit here to see how form fields will look initially. Also, we're preparing two things for the upcoming file upload with the editors:

- For the file upload, every editor will POST to the route named `upload` which will use `TaskController` method `upload()`. For now, it's empty - we will fill it in for every editor separately.
- For managing images, we will use Spatie Media Library package. To install and prepare model to work with that package, read their documentation.

Ok, now as we prepared our form, let's add the editors, one by one. Each of those editors will have a separate branch in the Github repository, the links will be provided below.

---

### CKEditor

First, of course, we need to initialize the CKEditor. According to the docs, we need two steps for that:

1. Load editor
2. Create editor

In both create and edit forms, at the end of the file, before `</x-app-layout>`, add JS code.

**resources/views/tasks/create.blade.php & resources/views/tasks/edit.blade.php**:

```blade
@push('scripts')
    <script src="https://cdn.ckeditor.com/ckeditor/35.1.0/classic/ckeditor.js"></script>
    <script>
        ClassicEditor
            .create(document.querySelector('#description'))
            .catch(error => {
                console.error(error);
            });
    </script>
@endpush
</x-app-layout>
```

Now you should see CKEditor in your form.

Now, for file uploading, we will use a CKFinder plugin. Again, for both create and edit forms, the code will be the same. We just need to add parameters when creating the editor.

**resources/views/tasks/create.blade.php & resources/views/tasks/edit.blade.php**:

```blade
@push('scripts')
    <script>
        ClassicEditor
            .create(document.querySelector('#description'), {
                ckfinder: {
                    uploadUrl: '{{ route('upload', ['_token' => csrf_token()]) }}'
                }
            })
            .catch(error => {
                console.error(error);
            });
    </script>
@endpush
```

With `uploadUrl`, we tell the plugin which endpoint to send a POST request to. And, of course, we need to send a CSRF token.

For the backend part, `upload()` method should look like this:

**app/Http/Controllers/TasksController.php**:

```php
public function upload(Request $request) {
    try {
        $task = new Task();
        $task->id = 0;
        $task->exists = true;
        $image = $task->addMediaFromRequest('upload')->toMediaCollection('thumb');

        return response()->json([
            'uploaded' => true,
            'url' => $image->getUrl('thumb')
        ]);
    } catch (Exception $e) {
        return response()->json([
            'uploaded' => false,
            'error' => [
                'message' => $e->getMessage()
            ]
        ]);
    }
}
```

A few things here:

- CKEditor sends the uploaded file named `upload`.
- We create a new "fake" Task with ID of 0 and add media from the Request to the `thumb` collection.
- If upload is successful, we return `uploaded => true` and URL with the uploaded image's address.
- If failed, we send a message with the error.

Full code for the CKEditor example can be found in GitHub repository branch here.

---

### TinyMCE

The second in the list is a popular TinyMCE.

Again, first we need to replace the textarea with the editor. For this, in both form files, add this code at the end:

```blade
@push('scripts')
    <script src="https://cdnjs.cloudflare.com/ajax/libs/tinymce/6.2.0/tinymce.min.js"></script>
    <script>
        tinymce.init({
            selector: 'textarea#description',
            menubar: false,
            plugins: 'code table lists image',
            toolbar: 'undo redo | blocks | bold italic | alignleft aligncenter alignright | indent outdent | image',
        });
    </script>
@endpush
```

While there's no link to the CDN in TinyMCE docs, you can find the link to a CDN library directly at cdnjs.com.

In addition to initializing the editor, we also do a couple of other things:

- Disable menu bar: we don't need this here, but you can remove this line to enable it.
- Provide plugins for the editor: The most important plugin here is the `image`, which we will use for image uploads.
- We need to make a custom toolbar, so that we could show the image button.

Now you should see the TinyMCE editor in create and edit forms.

Before uploading images, first we need to add new parameters when initializing the editor.

```js
tinymce.init({
    selector: 'textarea#description',
    menubar: false,
    plugins: 'code table lists image',
    toolbar: 'undo redo | blocks | bold italic | alignleft aligncenter alignright | indent outdent | image',
    convert_urls: false,
    images_upload_handler: image_upload_handler_callback,
});
```

What we have added:

- `convert_urls` won't convert URLs received from the media library when upload is finished.
- `images_upload_handler`, well, handles the images upload.

Now, when you press the image button in the toolbar, you should see the upload section.

The `image_upload_handler_callback` function is taken from the official docs, with two changes:

- Route name where to send a POST request.
- Added request header to send CSRF token.

The whole `<script>` tag now looks like this:

```blade
<script>
    const image_upload_handler_callback = (blobInfo, progress) => new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.withCredentials = false;
        xhr.open('POST', '{{ route('upload') }}');

        xhr.setRequestHeader('X-CSRF-TOKEN', '{{ csrf_token() }}');

        xhr.upload.addEventListener('progress', (e) => {
            progress(e.loaded / e.total * 100);
        });

        xhr.addEventListener('load', () => {
            if (xhr.status === 200) {
                const json = JSON.parse(xhr.responseText);
                if (!json || typeof json.location != 'string') {
                    reject('Invalid JSON: ' + xhr.responseText);
                    return;
                }
                resolve(json.location);
            } else {
                reject('Image upload failed: ' + xhr.status);
            }
        });

        xhr.addEventListener('error', () => {
            reject('Image upload failed due to a XHR Transport error.');
        });

        const formData = new FormData();
        formData.append('file', blobInfo.blob(), blobInfo.filename());
        xhr.send(formData);
    });

    tinymce.init({
        // ... other config
        convert_urls: false,
        images_upload_handler: image_upload_handler_callback,
    });
</script>
```

Full code for TinyMCE example can be found in GitHub repository branch here.

---

### Trix

Trix editor is initialized a little differently. First, like with every script, we will add a CDN link to both create and edit forms.

```blade
@push('scripts')
    <script src="https://cdnjs.cloudflare.com/ajax/libs/trix/1.3.1/trix.js"></script>
@endpush
```

Next, we need to add Trix styles. We will do that in `resources/views/layouts/app.blade.php` file, before the `</head>` tag.

```blade
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/trix/1.3.1/trix.css">
```

Now, for the textarea, we need to add a CSS class `hidden`.

**resources/views/tasks/create.blade.php**:

```blade
<textarea id="description" class="hidden md:block mt-1 w-full rounded-md shadow-sm border-gray-300 focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"></textarea>
```

And after the textarea, we add a Trix editor:

```blade
<trix-editor input="description"></trix-editor>
```

Now you will see the Trix editor in forms.

With uploading files, it's basically the same as Trix provided example. We just need to change the route and add a CSRF token to headers. So the whole `<script>` will look like this:

**resources/views/tasks/create.blade.php & resources/views/tasks/edit.blade.php**:

```blade
@push('scripts')
    <script src="https://cdnjs.cloudflare.com/ajax/libs/trix/1.3.1/trix.js"></script>
    <script>
        addEventListener("trix-attachment-add", function (event) {
            if (event.attachment.file) {
                uploadFileAttachment(event.attachment)
            }
        })

        function uploadFileAttachment(attachment) {
            uploadFile(attachment.file, setProgress, setAttributes)

            function setProgress(progress) {
                attachment.setUploadProgress(progress)
            }

            function setAttributes(attributes) {
                attachment.setAttributes(attributes)
            }
        }

        function uploadFile(data, progressCallback, successCallback, errorCallback) {
            var formData = createFormData(data);
            var xhr = new XMLHttpRequest();
            xhr.open("POST", "{{ route('upload') }}", true);
            xhr.setRequestHeader("X-CSRF-Token", "{{ csrf_token() }}");

            xhr.upload.addEventListener("progress", function (event) {
                var progress = (event.loaded / event.total) * 100;
                progressCallback(progress);
            });

            xhr.addEventListener("load", function (event) {
                if (xhr.status >= 200 && xhr.status < 300) {
                    var response = JSON.parse(xhr.response);
                    successCallback({
                        url: response.url,
                        href: response.url
                    });
                } else {
                    errorCallback(xhr, data.attachment)
                }
            });

            xhr.send(formData);
        }

        function createFormData(key) {
            var data = new FormData()
            data.append("Content-Type", key.type);
            data.append("file", key);
            return data
        }
    </script>
@endpush
```

The only change in the backend is that we need to accept `file` instead of `upload`:

**app/Http/Controllers/TasksController.php**:

```php
public function upload(Request $request) {
    $task = new Task();
    $task->id = 0;
    $task->exists = true;
    $image = $task->addMediaFromRequest('file')->toMediaCollection('thumb');

    return response()->json([
        'url' => $image->getUrl('thumb')
    ]);
}
```

Full code for Trix example can be found in GitHub repository branch here.

---

### Quill

For Quill editor, first we will add a CSS file for the theme in `resources/views/layouts/app.blade.php`.

```blade
@vite(['resources/css/app.css', 'resources/js/app.js'])
<link href="https://cdn.quilljs.com/1.3.6/quill.snow.css" rel="stylesheet" />
```

Now let's go to forms. In both create and edit forms, add a CSS class `hidden` to the textarea and a new div below with the ID of `content`.

**resources/views/tasks/create.blade.php**:

```blade
<textarea id="description" class="hidden md:block mt-1 w-full rounded-md shadow-sm border-gray-300 focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"></textarea>
<div id="content">{!! old('description') !!}</div>
```

**resources/views/tasks/edit.blade.php**:

```blade
<textarea id="description" class="hidden md:block mt-1 w-full rounded-md shadow-sm border-gray-300 focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"></textarea>
<div id="content">{!! old('description', $task->description) !!}</div>
```

JS will be the same for both forms. Here we add Quill from the CDN and initialize a new Quill. The only difference from other editors is that we need to tell Quill that after changing the text, its value needs to be set as textarea ID. In our case, it's `#description`.

**resources/views/tasks/create.blade.php & resources/views/tasks/edit.blade.php**:

```blade
@push('scripts')
    <script src="https://cdn.quilljs.com/1.3.6/quill.min.js"></script>
    <script>
        const quill = new Quill('#content', {
            theme: 'snow',
        });

        quill.on('text-change', function(delta, oldDelta, source) {
            document.getElementById("description").value = quill.root.innerHTML;
        });
    </script>
@endpush
```

Now, after visiting the create form, you should see a working Quill editor.

For the backend part, nothing new there: just create, upload, and return JSON with the URL.

**app/Http/Controllers/TasksController.php**:

```php
public function upload(Request $request) {
    $task = new Task();
    $task->id = 0;
    $task->exists = true;
    $image = $task->addMediaFromRequest('image')->toMediaCollection('thumb');

    return response()->json([
        'url' => $image->getUrl('thumb')
    ]);
}
```

For the JS part, we will use a Quill ImageHandler Module. We add this module from CDN and then we have to register it. Next, we need to make our toolbar and add Image to it. Now we can use the imageUploader to handle image upload.

The whole JS part will look like this:

**resources/views/tasks/create.blade.php & resources/views/tasks/edit.blade.php**:

```blade
@push('scripts')
    <script src="https://cdn.quilljs.com/1.3.6/quill.min.js"></script>
    <script src="https://unpkg.com/quill-image-uploader@1.2.1/dist/quill.imageUploader.min.js"></script>
    <script>
        Quill.register("modules/imageUploader", ImageUploader);

        const fullToolbarOptions = [
            [{ header: [1, 2, 3, false] }],
            ["bold", "italic"],
            ["clean"],
            ["image"]
        ];

        const quill = new Quill('#content', {
            theme: 'snow',
            modules: {
                toolbar: fullToolbarOptions,
                imageUploader: {
                    upload: file => {
                        return new Promise((resolve, reject) => {
                            const formData = new FormData();
                            formData.append("image", file);

                            fetch("{{ route('upload') }}", {
                                method: "POST",
                                body: formData,
                                headers: { "X-CSRF-Token": '{{ csrf_token() }}' }
                            })
                            .then(response => response.json())
                            .then(result => {
                                resolve(result.url);
                            })
                            .catch(error => {
                                reject("Upload failed");
                                console.error("Error:", error);
                            });
                        });
                    }
                }
            },
        });

        quill.on('text-change', function(delta, oldDelta, source) {
            document.getElementById("description").value = quill.root.innerHTML;
        });
    </script>
@endpush
```

This JS code is taken from the modules example which can be found here. We just needed to change the route path and, as always, set headers to send the CSRF token.

Now image upload should work!

Full code for Quill example can be found in GitHub repository branch here.

---

### Outro

So, we're done with all four examples. In my opinion, all editors are almost the same in terms of initializing them with file upload, just the "skin" is different. Which editor do you prefer? Or you have other suggestions? Shoot in the comments below.

---

## Laravel and Chart.js: Simple Examples of Bar / Line / Pie Charts

One of the most popular simple JavaScript libraries for charts is Chart.js. Let's see how to use it in Laravel, with three practical examples: bar, line, and pie charts.

In this tutorial, we will create three charts based on "users" DB table:

- Bar chart of registered users per day, in the last 30 days
- Same chart just in "line" mode instead of "bar"
- We will add a birth_date field and build a "pie" chart of birthdays per season: winter/spring/summer/fall.

But before building those charts, we need to have some kind of visual layout, and the data in the DB to show on the charts, right?

---

### Prepare Laravel Application

For this tutorial, we will use our own Laravel Breeze Skeleton that gives us a simple design.

Next, the database schema. We'll add a `birth_date` field to the users table, in the default migration.

**database/migrations/2014_10_12_000000_create_users_table.php**:

```php
class CreateUsersTable extends Migration {
    public function up() {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->date('birth_date')->nullable();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->rememberToken();
            $table->timestamps();
        });
    }
}
```

Next, the fake data. We will edit a UserFactory to create data for charts: randomize the `birth_date` and `created_at` field values.

**database/factories/UserFactory.php**:

```php
public function definition() {
    return [
        'name' => $this->faker->name(),
        'email' => $this->faker->unique()->safeEmail(),
        'birth_date' => $this->faker->dateTimeBetween('-72 years', '-2 years'),
        'email_verified_at' => now(),
        'password' => '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
        'remember_token' => Str::random(10),
        'created_at' => $this->faker->dateTimeBetween('-30 days'),
    ];
}
```

Also, we will change the UserSeeder count to 1000 so that we would have more data.

```php
public function run() {
    User::factory(1000)->create();
}
```

Run `php artisan migrate --seed` to run migrations and seed data.

---

### Prepare Chart.js

Before showing the charts, we need to add the Charts library to our app. For this demo, we will use the link from CDN. In `layouts/app.blade.php` of Laravel Breeze, add a script tag with CDN and a `@stack('scripts')` blade directive before the `</body>` tag.

**resources/layouts/app.blade.php**:

```blade
<head>
    // ...
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    @stack('scripts')
</head>
```

Now, on every page where you want to add charts, you need to add a canvas tag:

```blade
<canvas id="myChart"></canvas>
```

Now, we need to add the JS. On every page with charts, add this code before `</x-app-layout>`:

```blade
@push('scripts')
    <script>
        const myChart = new Chart(
            document.getElementById('myChart'),
            config
        );
    </script>
@endpush
```

This will create a chart on canvas with id `#myChart`. We will add the config later.

---

### Bar Chart

For the bar chart, we will make a chart of how many users registered in the last 30 days.

In your Controller, add this Eloquent query code, and return it to view. For this example, we will add it to `$data` variable.

```php
$data = User::selectRaw("date_format(created_at, '%Y-%m-%d') as date, count(*) as aggregate")
    ->whereDate('created_at', '>=', now()->days('-30'))
    ->groupBy('date')
    ->get();

return view('home', compact('data'));
```

In this query, we explicitly select the `created_at` field as date, so that we could group by it in SQL query, instead of grouping it later (and slower) in the Collections.

Now, let's add this data to the chart. In your view file, in `@push()` blade directive add this code:

```blade
@push('scripts')
    <script>
        const data = {
            labels: @json($data->map(fn ($data) => $data->date)),
            datasets: [{
                label: 'Registered users in last 30 days',
                backgroundColor: 'rgb(255, 99, 132, 0.3)',
                borderColor: 'rgb(255, 99, 132)',
                data: @json($data->map(fn ($data) => $data->aggregate)),
            }]
        };

        const config = {
            type: 'bar',
            data: data
        };

        const myChart = new Chart(
            document.getElementById('myChart'),
            config
        );
    </script>
@endpush
```

Here, we add two variables: `data` and `config`. For the data variable, we add labels that return dates from our `$data` variable, and in datasets we return the count for each day in the `data` property. For config variable, we just set the type of chart ("bar") and add data.

Now, if you visit your page, you should see this bar chart.

---

### Line Chart

To create a line chart, we just need to change the `type` property in the config. Everything else remains the same.

```js
const config = {
    type: 'line',
    data: data
};
```

The line chart will display the same data but as a line instead of bars.

---

### Pie Chart

For the pie chart, we will use the `birth_date` field to show the distribution of birthdays across seasons.

First, in your Controller, add this query to get the count of users by season:

```php
$data = User::selectRaw("
    CASE
        WHEN MONTH(birth_date) IN (12, 1, 2) THEN 'Winter'
        WHEN MONTH(birth_date) IN (3, 4, 5) THEN 'Spring'
        WHEN MONTH(birth_date) IN (6, 7, 8) THEN 'Summer'
        ELSE 'Fall'
    END as season,
    COUNT(*) as count
")
->groupBy('season')
->get();

return view('home', compact('data'));
```

Now, let's add this data to the chart:

```blade
@push('scripts')
    <script>
        const data = {
            labels: ['Winter', 'Spring', 'Summer', 'Fall'],
            datasets: [{
                label: 'Birthdays by seasons',
                data: @json($data->map(fn ($data) => $data->count)),
                backgroundColor: [
                    'rgb(255, 99, 132)',
                    'rgb(54, 162, 235)',
                    'rgb(255, 205, 86)',
                    'rgb(205, 125, 186)',
                ],
                hoverOffset: 4
            }]
        };

        const config = {
            type: 'pie',
            data: data
        };

        const myChart = new Chart(
            document.getElementById('myChart'),
            config
        );
    </script>
@endpush
```

Now you should see a pie chart showing the distribution of birthdays by season.

---

## Laravel Dynamic Columns Table: Group by 2-Level Relationship

Notice: this tutorial has both video version (see above) and text version, and also has links to the repository at the end.

I received an email from a person asking for help showing the table of data with dynamic columns. In this tutorial, I will show you exactly how I did it. This will also be a good practice on these topics:

- `groupBy()` on Eloquent/Collections
- Seeding Data with Minimizing DB Queries
- Generating a Field Value with `str()` -> Multiple Transformations
- Eager Loading to avoid N+1 Query Problem

The link to the GitHub Repository is provided at the end of the tutorial.

---

### The Original Question

Notice: the question is shortened for clarity.

"I have been struggling to generate a HTML table with php/laravel. See below:

**Products table**

| Id  | Code | Name       |
| --- | ---- | ---------- |
| 1   | 123  | Polo shirt |

**Colors table**

| Id  | Code | Name  |
| --- | ---- | ----- |
| 1   | BL   | Blue  |
| 2   | GR   | Green |

**Sizes Table**

| Id  | Name |
| --- | ---- |
| 1   | S    |
| 2   | M    |
| 3   | L    |

**Product_color_size table**

| product_id | color_id | size_id | reference |
| ---------- | -------- | ------- | --------- |
| 1          | 1        | 1       | 123-BL-S  |
| 1          | 1        | 3       | 123-GR-X  |

**Expected output:**

| ##  | S        | M   | L        |
| --- | -------- | --- | -------- |
| BL  | 123-BL-S |     | 123-GR-X |
| GR  |          |     |          |

The sizes (headers) will be created by the user, so they are dynamic and therefore might be in different order, which makes it a bit harder for me to match the header with the row. Another point is, even though there is no color/size associated with the product, I still want to display the table as an empty field for those ones, like in the example above."

---

### The Challenge -> The Plan

So, to rephrase, we have two main challenges here:

1. Dynamic columns that should come from DB
2. Showing the cell/column with empty values

So, what we need to do:

1. Prepare the project and seed the data
2. Get the Product data grouped by color name
3. Get all Sizes to populate the column names
4. Present it all in Blade, including empty values

Here's the screenshot of the table I got at the end.

Now, let's build it step by step.

---

### Preparing DB Schema

I will summarize the DB structure to just the Migration files. If you want all the details of Models, there's a repository link at the end of this tutorial.

**Migration for "products"**:

```php
Schema::create('products', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->string('code');
    $table->timestamps();
});
```

**Migration for "colors"**:

```php
Schema::create('colors', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->timestamps();
});
```

**Migration for "sizes"**:

```php
Schema::create('sizes', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->timestamps();
});
```

**Migration for "product_color_sizes"**:

```php
Schema::create('product_color_sizes', function (Blueprint $table) {
    $table->foreignId('product_id')->constrained()->onDelete('cascade');
    $table->foreignId('color_id')->constrained()->onDelete('cascade');
    $table->foreignId('size_id')->constrained()->onDelete('cascade');
    $table->string('reference_number');
    $table->timestamps();
});
```

---

### Seeding Semi-Fake Data

Typically, developers seed data with one Seeder per model and use Factories. But in this case, I decided to create one seeder file and generate data that would be realistic and similar to what the question author posted.

```bash
php artisan make:seeder FakeDataSeeder
```

Then you may or may not add it to the main DatabaseSeeder:

**database/seeders/DatabaseSeeder.php**:

```php
class DatabaseSeeder extends Seeder {
    public function run(): void {
        $this->call(FakeDataSeeder::class);
    }
}
```

Then what's inside the Seeder? It's a pretty long piece of code. Let's divide it into two steps.

First, we seed sizes and colors from a list:

**database/seeders/FakeDataSeeder.php**:

```php
use App\Models\Color;
use App\Models\Size;

class FakeDataSeeder extends Seeder {
    public function run() {
        $sizes = [
            'XS', 'S', 'M', 'L', 'XL', 'XXL',
        ];

        foreach ($sizes as $size) {
            Size::create(['name' => $size]);
        }

        $colors = [
            'Red', 'Blue', 'Green', 'Yellow', 'Black', 'White',
        ];

        foreach ($colors as $color) {
            Color::create(['name' => $color]);
        }

        //...
    }
}
```

Then, we prepare the data: we take all those records into Collections and choose which product names/types we seed. This way, we don't need to query the DB to select color/size/name each time. Finally, we make 10 iterations to create a product with various names/colors/sizes.

I will comment on the code itself for more clarity.

**database/seeders/FakeDataSeeder.php**:

```php
use App\Models\Product;
use App\Models\Color;
use App\Models\Size;

class FakeDataSeeder extends Seeder {
    public function run() {
        // $sizes = [...];
        // $colors = [...];
        $productNames = collect([
            'T-Shirt', 'Polo Shirt', 'Hoodie', 'Sweatshirt', 'Jacket', 'Jeans', 'Trousers',
        ]);

        // We will create 10 products
        for ($i = 1; $i <= 10; $i++) {
            $product = Product::create([
                // Pick one random name from the Collection
                'name' => $productNames->random(),
                'code' => rand(1, 1000)
            ]);

            foreach ($colors as $colorId => $colorName) {
                // We generate up to 6 random sizes
                // But they shouldn't be repeated, so we have $usedSizes
                $usedSizes = [];
                for ($j = 0; $j < rand(0, 6); $j++) {
                    $size = $sizes->whereNotIn('id', $usedSizes)->random();
                    if ($size && $colorId) {
                        $usedSizes[] = $size->id;
                        // We use hasMany relationship to create record
                        $product->productColorSizes()->create([
                            'size_id' => $size->id,
                            'color_id' => $colorId,
                            'reference_number' => str($product->code)
                                ->append('-')
                                ->append(str($colorName)->limit(2, '')->upper())
                                ->append('-')
                                ->append(str($size->name)->upper()),
                        ]);
                    }
                }
            }
        }
    }
}
```

I like two things about this method:

1. We filter the data from pre-filled Collections with `->whereNotIn()` and `->random()` without touching the database. It's much faster.
2. We generate the `reference_number` with a chained operation using Laravel `str()` helper. This beauty needs individual attention.

So you will understand better, this is the result. I enjoy using `str()` -> methods if I have multiple string transformations.

Ok, so now, to seed the data, you can run the primary seed or a specific class:

```bash
php artisan db:seed
```

Or:

```bash
php artisan db:seed --class=FakeDataSeeder
```

---

### Controller: Group Data by Color

Now, in the Controller, we need to get the data grouped by color name. We also need to get all sizes to show them as column headers.

**app/Http/Controllers/ProductController.php**:

```php
use App\Models\Product;
use App\Models\Size;

class ProductController extends Controller {
    public function __invoke(Product $product) {
        $product->load([
            'productColorSizes.color',
            'productColorSizes.size'
        ]);

        $sizes = Size::pluck('name');
        $productSizingTable = $product->productColorSizes->groupBy('color.name');

        return view('product', compact('product', 'sizes', 'productSizingTable'));
    }
}
```

Let's break down what's happening here:

1. `$product->load([...])` - we're eager loading the relationships to avoid N+1 queries later. This loads both the color and size relationships for each productColorSize.
2. `$sizes = Size::pluck('name')` - we get all sizes as a Collection of names to use as column headers.
3. `$productSizingTable = $product->productColorSizes->groupBy('color.name')` - this is the key part. We group the productColorSizes by the color name using the `groupBy()` method on the Collection. This creates an array where keys are color names and values are Collections of productColorSizes.

Now we have:

- `$sizes`: Collection of all size names (e.g., ['XS', 'S', 'M', 'L', 'XL', 'XXL'])
- `$productSizingTable`: Grouped data where each color has its associated productColorSizes

---

### Blade: Display Dynamic Columns

Now, let's display the data in a table with dynamic columns.

**resources/views/product.blade.php**:

```blade
<table class="table-auto w-full">
    <thead>
        <tr>
            <th class="px-4 py-2">#</th>
            @foreach($sizes as $size)
                <th class="px-4 py-2">{{ $size }}</th>
            @endforeach
        </tr>
    </thead>
    <tbody>
        @foreach($productSizingTable as $color => $colorData)
            <tr>
                <td class="border px-4 py-2">{{ $color }}</td>
                @foreach($sizes as $size)
                    <td class="border px-4 py-2">
                        {{ $colorData->where('size.name', $size)->first()?->reference_number }}
                    </td>
                @endforeach
            </tr>
        @endforeach
    </tbody>
</table>
```

This line is the most important for showing the specific cell:

```blade
{{ $colorData->where('size.name', $size)->first()?->reference_number }}
```

Things to notice here:

- The `$colorData` is a Collection, so we don't query the DB anymore
- We just use `->where()` on the Collection. That Collection is multi-dimensional, so we need to query the second level value of `size.name`
- We use PHP nullsafe operator to check if there's the `first()` record at all, and then we return its `reference_number` if it exists. This syntax avoids additional if-statement to check if the record exists.

And this is the visual result.

---

### Avoiding N+1 Query with Eager Loading

I already showed you the Controller line to `->load()` additional data. But I want to emphasize it and show you before/after if we didn't do this.

For that, I've installed Laravel Debugbar to see the SQL queries running under the hood.

```bash
composer require barryvdh/laravel-debugbar
```

This is what we see at the bottom of the page: 5 DB queries, no big deal.

And now, let's comment out one line in Controller:

```php
public function __invoke(Product $product) {
    // $product->load([
    //     'productColorSizes.color',
    //     'productColorSizes.size'
    // ]);

    $sizes = Size::pluck('name');
    $productSizingTable = $product->productColorSizes->groupBy('color.name');

    return view('product', compact('product', 'sizes', 'productSizingTable'));
}
```

Refresh the page and see this in the Debugbar: 33 queries, 26 of them duplicated! Wow.

Why is this happening? Look at this statement in our Controller:

```php
$productSizingTable = $product->productColorSizes->groupBy('color.name');
```

We're trying to group by `productColorSizes.color` relationship, with two levels. The first level doesn't need to be eager loaded in our case, but the second level causes additional color queries if we don't use `->load()`.

Also, another line of grouping, this time in the Blade:

```blade
$colorData->where('size.name', $size)->first()?->reference_number
```

If we don't load the `productColorSizes.size` in the Controller, Laravel will query the database each time for each size.

So, use Eager Loading if you search or group by two-level relationships. And, of course, prevent/log N+1 queries.

---

## Laravel Validation: Stock/Price Change with or without Livewire

What if your customer is filling in the order form, and meanwhile the product price has changed? Or, some product becomes out of stock? We need to re-validate the quantities/prices after the submit, right? In this article, I will show you two ways: regular Laravel and more UX-friendly "live validation" with Livewire.

Look at the validation messages above: this is exactly what we will be building. After the submit, the price of Product 1 changed in the DB, and also someone bought Product 2 so there are not enough items left. It's a pretty complex validation, there's no ready-made Laravel validation rule in the official list. We need to create a Custom Validation Rule.

But first, the initial project structure.

---

### Initial Structure

The database structure is simple - just one "products" table.

I've created a simple demo project with the design based on our Laravel Breeze Skeleton, two Routes, and one Controller.

**routes/web.php**:

```php
Route::get('orders/create', [OrderController::class, 'create'])->name('orders.create');
Route::post('orders', [OrderController::class, 'store'])->name('orders.store');
```

**app/Http/Controllers/OrderController.php**:

```php
use App\Models\Product;

class OrderController extends Controller {
    public function create() {
        $products = Product::all();
        return view('orders.create', compact('products'));
    }
}
```

The form in Laravel Blade looks like this:

**resources/views/orders/create.blade.php**:

```blade
<x-validation-errors class="mb-4" :errors="$errors" />

<form action="{{ route('orders.store') }}" method="POST">
    @csrf

    <table>
        <thead>
            <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
            </tr>
        </thead>
        <tbody>
            @foreach($products as $product)
                <input type="hidden" name="prices[{{ $product->id }}]" value="{{ $product->price }}" />
                <tr>
                    <td>{{ $product->name }}</td>
                    <td>${{ $product->price }}</td>
                    <td>
                        <input type="number" name="products[{{ $product->id }}]" value="{{ old('products.' . $product->id, 0) }}" />
                    </td>
                </tr>
            @endforeach
        </tbody>
    </table>

    <x-button>Place Order</x-button>
</form>
```

Notice: I intentionally deleted CSS classes and layout HTML tags here, to focus on the form functionality, you can find the original code with all classes in the Github repository.

As you can see, we pass two array parameters from the form:

- `products[]` as ID => quantity array
- `prices[]` as ID => price array in the hidden field

Now, the submission of the form goes to the `store()` method of the Controller, where we get to the main question:

**app/Http/Controllers/OrderController.php**:

```php
use Illuminate\Http\Request;

class OrderController extends Controller {
    //...

    public function store(Request $request) {
        $request->validate([
            'products' => '????', // <- WHAT TO PUT HERE?
        ]);
        // ... Create the order and more
    }
}
```

---

### Custom Validation Rule

We need to validate two things for each of the products:

1. Has the price changed?
2. Do we have enough items in stock?

As I mentioned above, there's no available rule for this in Laravel, so we need to make our own.

```bash
php artisan make:rule ProductStockPriceRule --invokable
```

I will use the new "invokable" syntax of validation rules that appeared in Laravel 9, you can read about it in the official docs.

The initial generated structure of the rule is this:

**app/Rules/ProductStockPriceRule.php**:

```php
namespace App\Rules;

use Illuminate\Contracts\Validation\InvokableRule;

class ProductStockPriceRule implements InvokableRule {
    public function __invoke($attribute, $value, $fail) {
        // Validate here and call $fail('message') if validation fails
    }
}
```

Then, we apply that rule to our Controller:

**app/Http/Controllers/OrderController.php**:

```php
use App\Rules\ProductStockPriceRule;
use Illuminate\Http\Request;

class OrderController extends Controller {
    //...

    public function store(Request $request) {
        $request->validate([
            'products' => ['required', 'array', new ProductStockPriceRule()],
        ]);
        // ... Create the order and more
    }
}
```

So, the `products[]` array will become the `$value` in our Custom Rule method.

Now, let's fill it with the validation logic. First, let's make a simple validation of checking if at least one product was chosen at all.

```php
class ProductStockPriceRule implements InvokableRule {
    public function __invoke($attribute, $value, $fail) {
        $products = array_filter($value);

        if (count($products) == 0) {
            $fail('Please select at least one product');
        }
        // If we don't call $fail, it means validation passed successfully
    }
}
```

Now, with the help of the `array_filter()` PHP method, we have `$products` as a key-value-based array of product IDs and quantities from the form, with filtered products where the quantity value is above 0.

Next, let's validate the product stock. A typical performance mistake here would be to launch a `foreach()` loop, querying the DB for each product's quantity. Instead, let's query the database one time, get the results into a Collection, and then launch the `foreach()`, comparing the form quantities with the Collection data, instead of comparing with the DB.

**app/Rules/ProductStockPriceRule.php**:

```php
use App\Models\Product;

class ProductStockPriceRule implements InvokableRule {
    public function __invoke($attribute, $value, $fail) {
        $products = array_filter($value);

        if (count($products) == 0) {
            $fail('Please select at least one product');
        }

        $DBProducts = Product::find(array_keys($products))->keyBy('id');
        $errorText = '';

        foreach ($products as $productID => $quantity) {
            // Check stock
            if ($DBProducts[$productID]->stock_left <= $quantity) {
                $errorText .= 'Sorry, we have only ' . $DBProducts[$productID]->stock_left . ' of ' . $DBProducts[$productID]->name . ' left in stock. ';
            }
        }

        if ($errorText != '') {
            $fail($errorText);
        }
    }
}
```

A few things to notice here:

- Did you know that Eloquent `find()` method accepts the array of IDs and then returns the Collection?
- We find Products in DB and use the Collection method `keyBy('id')` to be able to access the data like `$DBProducts[$productID]`
- We fill in the variable of `$errorText` with errors, because there may be multiple products out of stock

Next, validate the prices. To do that, we need to compare the DB prices to the ones from the "hidden" field. But the problem is that our validation rule is assigned to the "products" field, how do we additionally pass the "prices", too?

Invokable Validation Rules has this "trick" to access ALL the request:

1. Implement the `DataAwareRule` interface
2. Define the `$data` property
3. Define the `setData($data)` method to assign it
4. Then we will have `$this->data['prices']` that we can use

```php
use App\Models\Product;
use Illuminate\Contracts\Validation\DataAwareRule;
use Illuminate\Contracts\Validation\InvokableRule;

class ProductStockPriceRule implements InvokableRule, DataAwareRule {
    protected array $data = [];

    public function setData($data) {
        $this->data = $data;
        return $this;
    }

    public function __invoke($attribute, $value, $fail) {
        // ...
        $errorText = '';

        foreach ($products as $productID => $quantity) {
            // Check stock...

            // Check price with $this->data['prices']
            if ($DBProducts[$productID]->price != $this->data['prices'][$productID]) {
                $errorText .= 'Sorry, the price of ' . $DBProducts[$productID]->name . ' has changed. Old price: $' . number_format($this->data['prices'][$productID], 2) . ', new price: $' . number_format($DBProducts[$productID]->price, 2) . '. ';
            }
        }

        if ($errorText != '') {
            $fail($errorText);
        }
    }
}
```

And that's it! We can now inform our customers, after they submit the form, that the stock/prices have changed.

---

### Showing Total Price with Livewire

First, before transforming our validation to live mode, I want to show you how Livewire works, in general. So let's start by showing the current total price before submitting the form, re-calculating it on each change of any quantity field.

You can do it in various ways, possibly with JavaScript, but if you are a back-end developer, you may prefer writing NO JavaScript at all, so your choice could be Laravel Livewire.

First, we install Livewire:

```bash
composer require livewire/livewire
```

Then, in our main layout Blade file, we need to include `@livewireStyles` in the `<head>` section and `@livewireScripts` before the `</body>`.

**resources/views/layouts/app.blade.php**:

```blade
<!DOCTYPE html>
<html lang="{{ str_replace('_', ' ', app()->getLocale()) }}">
<head>
    // ...
    @vite(['resources/css/app.css', 'resources/js/app.js'])
    @livewireStyles
</head>
<body class="font-sans antialiased">
    <div class="min-h-screen bg-gray-100">
        // ...
    </div>
    @livewireScripts
</body>
</html>
```

Then we will create a Livewire component that would replace our Create Order form.

```bash
php artisan make:livewire NewOrder
```

It will generate two files:

- `app/Http/Livewire/NewOrder.php` where will put the logic and variables
- `resources/views/livewire/new-order.blade.php` where we will cut-paste our Blade form, with extra `wire:xxxxx` "magic"

Now, let's take our `resources/views/orders/create.blade.php` and cut a big portion of it, and place it into a Livewire blade file.

**resources/views/livewire/new-order.blade.php**:

```blade
<form action="{{ route('orders.store') }}" method="POST">
    @csrf

    <x-validation-errors class="mb-4" :errors="$errors" />

    <table>
        <thead>
            <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
            </tr>
        </thead>
        <tbody>
            @foreach($products as $product)
                <input type="hidden" name="prices[{{ $product->id }}]" value="{{ $product->price }}" />
                <tr>
                    <td>{{ $product->name }}</td>
                    <td>${{ number_format($product->price, 2) }}</td>
                    <td>
                        <input type="number" name="products[{{ $product->id }}]" value="{{ old('products.' . $product->id, 0) }}" />
                    </td>
                </tr>
            @endforeach
        </tbody>
    </table>

    <x-button>Place Order</x-button>
</form>
```

And then we use our Livewire component in our main non-Livewire Blade file:

**resources/views/order/create.blade.php**:

```blade
<x-app-layout>
    // ... some more <div>'s for structure
    <div class="min-w-full align-middle">
        <x-validation-errors class="mb-4" :errors="$errors" />

        @livewire('new-order', ['products' => $products])
    </div>
</x-app-layout>
```

As you can see, we're passing the `$products` variable into our Livewire component, so for that we need to define it as a variable in the main Livewire component:

**app/Http/Livewire/NewOrder.php**:

```php
namespace App\Http\Livewire;

use Illuminate\Support\Collection;
use Livewire\Component;

class NewOrder extends Component {
    // Important to define the type here, like "Collection"
    public Collection $products;

    // This is generated automatically with "make:livewire"
    public function render() {
        return view('livewire.new-order');
    }
}
```

And that's it: we have re-created our form with Livewire, you can reload the page and see absolutely the same form!

So, this is our "introduction" to Livewire, without any dynamic behavior, for now. The main points are:

1. You install and configure Livewire
2. You create Livewire components which consist of a Component class and a Blade file
3. You define the Component properties that would be accessible in the Livewire Blade file
4. You call the component with `@livewire()` in non-Livewire regular Blade file

Now, let's calculate the total price.

In our Livewire Blade file, at the bottom, let's show the result variable:

**resources/views/livewire/new-order.blade.php**:

```blade
<table>
    <thead>
        // ...
    </thead>

    <tbody>
        @foreach($products as $product)
            // ...
        @endforeach
    </tbody>
    <tfoot>
        <tr>
            <th colspan="2"></th>
            <th class="px-6 py-4 text-left font-semibold">
                Total price: ${{ number_format($totalPrice, 2) }}
            </th>
        </tr>
    </tfoot>
</table>
```

Next, we need to define this `$totalPrice` as a property in the Livewire component.

**app/Http/Livewire/NewOrder.php**:

```php
class NewOrder extends Component {
    public Collection $products;
    public int $totalPrice = 0;

    public function render() {
        return view('livewire.new-order');
    }
}
```

The interesting part: if you define the properties in the Livewire component, you don't need to pass them to the Livewire Blade, they are available in the Blade automatically. So, our price is hardcoded to 0 for now, and it shows below the table.

Now, let's actually use the Livewire power to make it dynamic. For that, let's define a property `$quantities` which will contain the array of all the chosen quantities.

In the Blade file, we change the old `<input type="number">` to this Livewire syntax:

Old code:

**resources/views/livewire/new-order.blade.php**:

```blade
<input type="number" name="products[{{ $product->id }}]" value="{{ old('products.' . $product->id, 0) }}" />
```

New code:

**resources/views/livewire/new-order.blade.php**:

```blade
<input type="number" wire:model="quantities.{{ $product->id }}" name="products[{{ $product->id }}]" />
```

The `wire:model` means that we're wiring this Blade input to the Livewire component property `$quantities`: whenever the input value changes, we will be able to access it in the Livewire component and make re-calculations.

Now we need to define those `$quantities` and assign the default values of 0 to them. For the initialization, Livewire has its own constructor-like method called `mount()`:

**app/Http/Livewire/NewOrder.php**:

```php
class NewOrder extends Component {
    public Collection $products;
    public int $totalPrice = 0;
    public array $quantities = [];

    public function mount() {
        foreach ($this->products as $product) {
            $this->quantities[$product->id] = 0;
        }
    }

    public function render() {
        return view('livewire.new-order');
    }
}
```

Finally, we need to catch the updated quantity whenever it's changed. And this is where Livewire really shines. All we need to do is define the method `updatedProperty()` in the Livewire component, in our case it would be called `updatedQuantities()`. In there, we can make the calculations and assign the value to `$this->totalPrice` which will be automatically re-rendered in the Blade!

**app/Http/Livewire/NewOrder.php**:

```php
class NewOrder extends Component {
    // ...

    public function updatedQuantities() {
        $this->totalPrice = 0;

        foreach ($this->quantities as $productId => $quantity) {
            $product = $this->products->find($productId);
            if ($product) {
                $this->totalPrice += $product->price * $quantity;
            }
        }
    }
}
```

We're searching for the product in the internal Collection (not in the database), and adding its price to the `$totalPrice` variable.

That's it, change some quantities and see the price changes immediately at the bottom!

---

### Validation: From Controller to Livewire Component

Now, as we've seen how Livewire works, we can transform the validation from after-submit to the dynamic Livewire component itself, so the full page wouldn't even refresh.

First, generally, with Livewire, you can enable any validation rules like this:

**app/Http/Livewire/NewOrder.php**:

```php
use App\Rules\ProductStockPriceRule;

class NewOrder extends Component {
    public function updatedQuantities() {
        $this->validate([
            'quantities' => new ProductStockPriceRule(),
        ]);

        // other functionality
    }
}
```

Instead of our custom rule, you could have any Laravel validation rule, like "required" or "array". This validation will work with checking the quantity of stock, but we have a problem with price validation.

For the invokable rule, we implemented the `DataAwareRule` which will not work with Livewire, as it doesn't automatically pass the "prices" to the request. For that, we will change the validation rule to specifically accept the prices in the Constructor.

**app/Rules/ProductStockPriceRule.php**:

```php
namespace App\Rules;

use App\Models\Product;
use Illuminate\Contracts\Validation\InvokableRule;

class ProductStockPriceRule implements InvokableRule {
    protected array $data = [];

    public function __construct(array $prices = []) {
        $this->data['prices'] = $prices;
    }

    public function __invoke($attribute, $value, $fail) {
        // all the other unchanged functionality as it was
    }
}
```

And that's it, now the validation will happen and the errors will appear as soon as we change the quantity!

The repository for this demo project can be found here: <https://github.com/LaravelDaily/Laravel-Price-Stock-Validation-Demo>

<!-- markdownlint-enable MD036 MD040 MD024 -->
