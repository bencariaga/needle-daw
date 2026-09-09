# By Unity Coding

## Episode 1: Setting Up Native PHP Environment and Creating Your First Native App

Hello everyone, welcome back. In this video, I'm going to show you how to set up native PHP and create your first native application. This is our very first episode in this series. It's a getting started video, so we will focus on properly installing everything and making sure your environment is ready to build a native app using PHP. If you already know PHP or Laravel, this is going to be really exciting for you because now you can build native desktop and mobile apps with the same tools.

Let's start. I just come here to the site [nativephp.com](https://nativephp.com) and click on "Build Mobile". It brings me to the introduction page where you can read the description as well. First things first, we need to set up our environment. I go to the "Environment Setup" section. There are some requirements to start working with Native PHP and create native apps.

We need to make sure our PHP version is above 8.2 – it must be 8.3 or 8.4 or higher. Also, we need a Laravel version above Laravel 11. I open my command prompt and check the PHP version using `php -v`; I have PHP 8.3.29, so it works. That's my first requirement done.

Second, we need to make sure our Laravel version is above 11. I check the Laravel installer version – it's 5.2.24.6, which is the latest. We can check the Laravel version when we create the project because the composer version is shown there.

Now I go to the "Quick Start" section. We need to install the **Jump** app on our iOS or Android device. Then we can use this native app on our mobile device and run our application.

First, we create our first project. I create a new folder named `native-php-course`, and inside that, a folder named `episode-1`. I open VS Code and open that folder. In the terminal, we need to install the NativePHP package globally: `composer require nativephp/mobile`. Also, we need to install the Jump app.

Now I create a project using:

```bash
composer create-project laravel/laravel mobile-app
```

You can name it anything else. If your composer is not updated, you can run `composer update` to update the Laravel version. Then it will be compatible.

After the project is created, navigate into it:

```bash
cd mobile-app
```

Then install the NativePHP package:

```bash
composer require nativephp/mobile
```

It starts installing and sets up successfully.

Now we can run the app using:

```bash
php artisan native:mobile
```

This gives us a QR code to scan on our mobile device using the Jump app. On Android, select the device, and it builds assets and creates a zip file. Once the server is running, it shows a QR code. You need to scan it with the Jump app. Also, you need to install **7-Zip**; otherwise, you may get an error. I already installed it, so it runs fine.

After scanning, the app connects and downloads the bundle, then shows the Laravel 12 welcome page on your mobile device. That's it – we successfully set up Native PHP and prepared our environment. In the next video, we'll start building something special.

---

## Episode 2: Core Basics – Events, Haptics, and Dialogs

Hello friends, welcome back to the Native PHP Mobile series. In episode 1, we got our environment ready. Today, in episode 2, we are diving into the core basics. We are going to transform a standard Laravel view into a true native mobile experience.

Here is my page. In the previous video we completed the introduction and quick start. If you didn't watch that video, I placed the link in the description. Now we start with the basics. The NativePHP documentation is easy to read and understand. Basically, a native app is likely the same as a Laravel application – we have the same migrations, cache, storage, etc.

I go to the "Web View" section, where we have mobile app built with NativePHP, viewport layouts, settings, and CSS classes. We can adjust it using CSS classes like `inset`, `right`, `top`, etc. You can read that and easily understand it.

Now we have NativePHP functions and packages for browser, camera, etc. We'll need to install plugins first. In this video, we focus on events, haptic feedback, and dialogs. We have edge components, events, haptic systems, and dialogues. We'll do this practically.

Let's open my IDE. I create a new folder `episode-2` and open it. I create a new NativePHP project:

```bash
composer create-project laravel/laravel mobile-app
```

Navigate to it:

```bash
cd mobile-app
```

Install the NativePHP dependency:

```bash
composer require nativephp/mobile
```

Now I open `resources/views/welcome.blade.php` and `routes/web.php`. I import the necessary classes:

```php
use Native\Mobile\Facades\Dialog;
use Native\Mobile\Facades\Haptic;
```

I define some routes to test events, haptic, and alerts:

```php
Route::get('/toast', function () {
    Dialog::toast('Hello from Native PHP');
    return back();
});

Route::get('/haptic', function () {
    Haptic::vibrate();
    return back();
});

Route::get('/alert', function () {
    Dialog::alert('Hello from Native PHP', 'This is an alert message');
    return back();
});
```

In the `welcome.blade.php`, I paste the code for the UI. I include the icon image from the public directory. I use the `@native` directive for navigation components. For the toast, haptic, and alert buttons, I link to the respective routes.

I also install NPM dependencies for Tailwind:

```bash
npm install
npm run build
```

Then run the app with:

```bash
php artisan native:mobile
```

Select Android, and it builds the assets. Scan the QR code with the Jump app. The app shows the interface with the icon. Clicking "Show Toast" shows the toast message; "Trigger Haptic" vibrates the phone; "Native Alert" shows an alert dialog. All in just a few lines of code – we implemented haptic, dialogs, event listeners, and native bottom navigation.

In the next episode, we'll look at deeper integration like camera, push notifications, and more.

---

## Episode 3: Database Connection and CRUD Operations

Welcome back to the Native PHP series. In the previous episode, we explored the basics and how native components work inside our mobile app. Now in this episode, we are going to make our app dynamic by connecting it with the database. We will create a proper database structure using migrations, generate a model and controller, and understand how data is stored inside our mobile application. Then we implement two important operations: insert data and fetch data. We are not building full CRUD yet; we keep things simple and focused so you properly understand how the database works inside NativePHP. By the end of this video, you will be able to store tasks in your database and display them inside your mobile app.

Let's start. Open my IDE and create a fresh folder `episode-3`. I open the terminal and create a fresh Laravel project:

```bash
composer create-project laravel/laravel mobile-app
```

Navigate to it:

```bash
cd mobile-app
```

Install the NativePHP package:

```bash
composer require nativephp/mobile
```

Now we set up the database. First, create a migration and model for tasks:

```bash
php artisan make:model Task -m -c
```

This creates a migration file and a TaskController. In the migration, add the `title` column:

```php
Schema::create('tasks', function (Blueprint $table) {
    $table->id();
    $table->string('title');
    $table->timestamps();
});
```

In the Task model, specify the fillable field:

```php
protected $fillable = ['title'];
```

In the TaskController, define `index` and `store` methods:

```php
public function index()
{
    $tasks = Task::all();
    return view('welcome', compact('tasks'));
}

public function store(Request $request)
{
    $request->validate(['title' => 'required']);
    Task::create($request->all());
    return back();
}
```

In `routes/web.php`, import the controller and define routes:

```php
use App\Http\Controllers\TaskController;

Route::get('/', [TaskController::class, 'index']);
Route::post('/task-store', [TaskController::class, 'store'])->name('task.store');
```

In the view `welcome.blade.php`, I paste the code for task management (the code is long, so I paste it). It includes a form for adding tasks and displays the task list. I also include the icon image.

Set up the database in `.env`. For this example, I use MySQL:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=native_php_episode_3
DB_USERNAME=root
DB_PASSWORD=
```

Also update `config/database.php` to use MySQL. Run migrations:

```bash
php artisan migrate
```

The database is created and the tasks table is set up. Install NPM dependencies and build assets:

```bash
npm install
npm run build
```

Run the app on the browser using `php artisan serve`. It shows a task manager with the icon, and you can add tasks. Now the important concept: the database on the mobile app is separate from the local PC database. When you run `php artisan native:mobile` and scan the QR code, the app has its own local SQLite database (or whatever you configure). Tasks added on the mobile app are not reflected in the PC database because they are separate. This is how NativePHP works – each mobile build has its own isolated database.

I demonstrate this by adding tasks on the mobile app and showing that they don't appear in the local MySQL database. So you need to understand that the mobile app uses a local database (by default SQLite) and the data is stored locally on the device.

---

## Episode 4: Navigation Components – Top Bar, Bottom Navigation, Side Drawer

Hello everyone, welcome back to the Native PHP series. In the previous episode, we connected our app to the database and implemented insert and select functionality. Now, in this video, we are going to upgrade the UI and make our app feel like a real native mobile application. We will learn how to use NativePHP navigation components like top bar, bottom navigation, side navigation, banner, and how the icon system works on both Android and iOS. By the end of this video, your app will no longer look like a simple web view – it will feel like a proper mobile app.

Let's start. I open my folder `episode-4` and create a fresh Laravel project:

```bash
composer create-project laravel/laravel mobile-app
cd mobile-app
composer require nativephp/mobile
```

Install NPM and build assets:

```bash
npm install
npm run build
```

Now I open `resources/views/welcome.blade.php`. I remove the default content and start building navigation components. The first component is the top bar navigation – it appears at the top of the screen and contains a title, subtitle, and action buttons (like search or settings).

```blade
<nav class="native-topbar">
    <div class="native-topbar-title">My Mobile App</div>
    <div class="native-topbar-subtitle">Episode 4</div>
    <div class="native-topbar-bg" style="background-color: #4F46E5;"></div>
    <div class="native-topbar-text">...</div>
    <div class="native-topbar-actions">
        <a href="/search" class="native-topbar-action">Search</a>
        <a href="/settings" class="native-topbar-action">Settings</a>
    </div>
</nav>
```

Second, we have the side navigation (drawer). I copy the code from the NativePHP documentation for the side nav and paste it, adjusting the items and headers.

Third, the main content area with a `yield('content')` section.

Fourth, the bottom navigation bar:

```blade
<nav class="native-bottom-nav">
    <a href="/" class="native-nav-item active">Home</a>
    <a href="/explore" class="native-nav-item">Explore</a>
    <a href="/profile" class="native-nav-item">Profile</a>
</nav>
```

I also add badges and icons using the NativePHP icon system. The icons are platform-aware – `home` becomes a house icon on iOS and a material home icon on Android. You can even use platform-specific icons.

After setting up the components, I run the app:

```bash
php artisan native:mobile
```

Select Android, scan the QR code, and the app shows the beautiful UI with top bar, side drawer, and bottom navigation. The app looks and behaves like a real native mobile application. In the next episode, we will explore more advanced NativePHP features.

---

## Episode 5: Native Alerts, Toast Notifications, and Haptic Feedback

Hello friends, welcome back to our Native PHP Mobile series. This is episode 5. In this video, we learn how to add native alerts and toast notifications to provide better feedback to users. Along with that, we also understand how navigation works in NativePHP and how we can move from one view to another using navigation components.

Let's start. I open my IDE and create a fresh folder `episode-5`. Create a new Laravel project:

```bash
composer create-project laravel/laravel mobile-app
cd mobile-app
composer require nativephp/mobile
```

Create a controller:

```bash
php artisan make:controller NativeFeedbackController
```

In the controller, import necessary facades:

```php
use Native\Mobile\Facades\Dialog;
use Native\Mobile\Facades\Device;
```

Define methods for showing alert, toast, confirm, and haptic:

```php
public function index()
{
    return view('feedback');
}

public function showAlert()
{
    Dialog::alert('Native Alert', 'This is a native alert. Click OK to close.');
    return back();
}

public function showToast()
{
    Dialog::toast('Task added successfully!');
    return back();
}

public function showConfirm()
{
    Dialog::alert('Confirm', 'Are you sure you want to delete this task?', [
        'buttons' => ['Cancel', 'Delete']
    ]);
    return back();
}

public function triggerHaptic()
{
    Device::vibrate();
    Dialog::toast('Haptic feedback triggered!');
    return back();
}
```

Define routes in `web.php`:

```php
use App\Http\Controllers\NativeFeedbackController;

Route::get('/feedback', [NativeFeedbackController::class, 'index']);
Route::post('/feedback/alert', [NativeFeedbackController::class, 'showAlert']);
Route::post('/feedback/toast', [NativeFeedbackController::class, 'showToast']);
Route::post('/feedback/confirm', [NativeFeedbackController::class, 'showConfirm']);
Route::post('/feedback/haptic', [NativeFeedbackController::class, 'triggerHaptic']);
```

Create a Blade view `feedback.blade.php` that extends a layout and contains buttons for each action. Use a yield section for content. I also add bottom navigation with a "Feedback" tab that becomes active.

Install NPM and build assets. Run the app with:

```bash
php artisan native:mobile
```

Scan the QR code. On the mobile app, when you click "Show Success Alert", a native alert appears. "Show Toast" shows a toast notification. "Confirm Dialog" shows a confirmation with buttons. "Haptic" vibrates the phone and shows a toast. This demonstrates how to use NativePHP's built-in components for better user feedback. In the next video, we'll continue improving the app.

---

## Episode 6: Multiple Views and Navigation Between Screens

Hello friends, welcome back to the Native PHP series. In the previous video, we explored how to use native alerts and toast notifications. Now, in this episode, we are going to take our application a step further and learn how to create multiple views and navigate between them. In real mobile applications, features are usually separated into different screens such as home page, categories page, or books page. We will learn how to structure our application using multiple views and move from one page to another.

Let's start. I open my IDE and create a fresh folder `episode-6`. Create a new Laravel project:

```bash
composer create-project laravel/laravel mobile-app
cd mobile-app
composer require nativephp/mobile
```

Now create three Blade views: `home.blade.php`, `categories.blade.php`, and `books.blade.php`. Also create a layout file (or use `welcome.blade.php` as the base). In `routes/web.php`, define routes:

```php
Route::get('/', function () {
    return view('home');
})->name('home');

Route::get('/categories', function () {
    return view('categories');
})->name('categories');

Route::get('/books', function () {
    return view('books');
})->name('books');
```

In `home.blade.php`, include the top bar with title "Home" and subtitle "Welcome to mobile screen". Add a main section with links to categories and books. Also include bottom navigation with three items: Home, Categories, and Books. Use the `active` attribute to highlight the current page. For example:

```blade
<a href="{{ route('home') }}" class="native-nav-item {{ request()->routeIs('home') ? 'active' : '' }}">Home</a>
```

For categories and books, similarly set active based on the route. In `categories.blade.php` and `books.blade.php`, copy the same layout but change the title and active state. Also add a "Go to Home" link.

Install NPM and build assets. Run the app with `php artisan native:mobile`. Scan the QR code. The app shows the home page with buttons to go to categories and books. The bottom navigation also works – tapping on a tab navigates to that page. The active state highlights the current tab. This demonstrates how to create multiple screens and implement basic navigation, which is essential for any real-world mobile application.

---

## Episode 7: Complete Task Management CRUD System

In the previous episode, we learned how to create multiple views and navigation between different pages. Now, in this episode, we are going to take things to the next level by implementing a complete task management system. We learn how to create, update, and delete tasks along with handling task data efficiently inside your application. By the end of this video, you will have a fully functional task feature that feels much closer to a real-world mobile app.

Let's start. In my terminal, I create a fresh project with Laravel 12 explicitly to avoid compatibility issues with the latest Laravel 13:

```bash
composer create-project laravel/laravel mobile-app 12.0
cd mobile-app
composer require nativephp/mobile
```

Set up the database (MySQL) in `.env` and update `config/database.php`. Create a model, migration, and controller for tasks:

```bash
php artisan make:model Task -m -c
```

In the migration, add columns: `title` (string), `priority` (enum: high, medium, low), `status` (enum: pending, completed). Default priority to medium and status to pending.

```php
Schema::create('tasks', function (Blueprint $table) {
    $table->id();
    $table->string('title');
    $table->enum('priority', ['high', 'medium', 'low'])->default('medium');
    $table->enum('status', ['pending', 'completed'])->default('pending');
    $table->timestamps();
});
```

In the Task model, add `$fillable` for title, priority, status.

In TaskController, implement index, store, update, and destroy methods. Also add filtering by priority and status.

```php
public function index(Request $request)
{
    $query = Task::query();
    if ($request->has('priority')) {
        $query->where('priority', $request->priority);
    }
    if ($request->has('status')) {
        $query->where('status', $request->status);
    }
    $tasks = $query->latest()->get();
    return view('tasks', compact('tasks'));
}

public function store(Request $request)
{
    $request->validate([
        'title' => 'required',
        'priority' => 'required',
        'status' => 'required'
    ]);
    Task::create($request->all());
    return back()->with('success', 'Task created successfully.');
}

public function update(Request $request, Task $task)
{
    $request->validate([
        'title' => 'required',
        'priority' => 'required',
        'status' => 'required'
    ]);
    $task->update($request->all());
    return back()->with('success', 'Task updated successfully.');
}

public function destroy(Task $task)
{
    $task->delete();
    return back()->with('success', 'Task deleted successfully.');
}
```

In `routes/web.php`, define routes. I use resource routes but define the index separately to allow filtering:

```php
Route::get('/', [TaskController::class, 'index']);
Route::resource('tasks', TaskController::class)->except(['index']);
```

Create the view `tasks.blade.php` with a form for adding/editing tasks, a filter section with dropdowns for priority and status, and a list of tasks with edit and delete buttons. Use Alpine.js for interactivity (modals for editing). Include the necessary CSS and JS for a polished UI.

Install NPM and build assets. Run the app first on the browser to test. It works – we can add, edit, delete, and filter tasks. Then run `php artisan native:mobile` and test on the mobile app. Everything works seamlessly, and the UI looks native.

---

## Episode 8: Authentication – Login, Registration, and Protected Routes

Welcome back to the Native PHP series. In the previous episode, we built a complete task management system with CRUD functionality. Now, in this episode, we are going to make our application more secure and realistic by adding an authentication system. We will create a simple login and registration system, where a user can sign up, log in, access a dashboard, and log out. By the end of this video, your mobile application will have a proper authentication flow just like a Laravel mobile application.

Let's start. I open my IDE and create a fresh folder `episode-8`. Create a new Laravel project with version 12.0 to avoid compatibility issues with Laravel 13:

```bash
composer create-project laravel/laravel mobile-app 12.0
cd mobile-app
composer require nativephp/mobile
```

Set up the database (MySQL). The default users table migration is already present. Run migrations to create the users table.

Create an AuthController:

```bash
php artisan make:controller AuthController
```

In AuthController, import necessary classes and implement:

```php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

public function showLogin()
{
    return view('auth.login');
}

public function login(Request $request)
{
    $credentials = $request->validate([
        'email' => 'required|email',
        'password' => 'required'
    ]);
    if (Auth::attempt($credentials)) {
        $request->session()->regenerate();
        return redirect()->intended('/');
    }
    return back()->withErrors([
        'email' => 'The provided credentials do not match our records.',
    ]);
}

public function showRegister()
{
    return view('auth.register');
}

public function register(Request $request)
{
    $validated = $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|email|unique:users',
        'password' => 'required|confirmed|min:8'
    ]);
    $user = User::create([
        'name' => $validated['name'],
        'email' => $validated['email'],
        'password' => Hash::make($validated['password'])
    ]);
    Auth::login($user);
    return redirect('/');
}

public function logout(Request $request)
{
    Auth::logout();
    $request->session()->invalidate();
    $request->session()->regenerateToken();
    return redirect('/login');
}
```

Define routes in `web.php`:

```php
use App\Http\Controllers\AuthController;

Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AuthController::class, 'login']);
    Route::get('/register', [AuthController::class, 'showRegister'])->name('register');
    Route::post('/register', [AuthController::class, 'register']);
});

Route::post('/logout', [AuthController::class, 'logout'])->name('logout')->middleware('auth');
```

Create views for login and register under `resources/views/auth/`. Also create a layout file `app.blade.php` with a `yield('content')` section. In the main welcome page (dashboard), add a logout form and display the user's name.

Protect routes that require authentication using the `auth` middleware. For the root route, you can check if the user is authenticated and redirect accordingly.

Install NPM and build assets. Run `php artisan native:mobile`. Test the registration and login flow on the mobile app. The views look native and the authentication works correctly. This is a major step toward building real-world mobile apps where user data is secure and personalized.

---

## Episode 9: Three Ways to Run Your Native PHP App on Mobile

Hello friends, welcome back. In this video, I'm going to show you three simple ways to run your Native PHP app on your mobile. First, I will show the same Wi-Fi method using `php artisan serve` where both devices are on the same network. Second, we will run the app using XAMPP and htdocs, which gives you a real server environment. Finally, I will show a powerful method using the Jump tool, so you can access your app from anywhere, even outside your network. By the end of this video, you will clearly understand not just how to run your native app but also how it actually works behind the scenes.

Let's get started. I open my file explorer and go to my `native-php-course` folder. This is our today's video, episode 9. I go to XAMPP/htdocs and create a folder `episode-9`. Then I open the terminal and navigate to that folder. I create a fresh Laravel project with version 12.0:

```bash
composer create-project laravel/laravel mobile-app 12.0
cd mobile-app
composer require nativephp/mobile
```

Now, method 1: using XAMPP. Start Apache in XAMPP. Place the project inside htdocs, so you can access it via `localhost/episode-9/mobile-app/public`. Find your local IP using `ipconfig` (on Windows) or `ifconfig` (on Mac/Linux). Then on your mobile device, open the browser and enter `http://192.168.x.x/episode-9/mobile-app/public`. The app will load on your mobile.

Method 2: using `php artisan serve` with the `--host` option. Run:

```bash
php artisan serve --host=0.0.0.0
```

Then access the app on your mobile via `http://192.168.x.x:8000`. This runs the built-in PHP server and makes it available on the network.

Method 3: using the Jump tool. Run:

```bash
php artisan native:mobile
```

Select Android (or iOS). It builds the assets and generates a QR code. Scan it with the Jump app on your mobile. The app will launch and show the same welcome page. This method works even outside your local network because it uses the Jump tool's tunneling (or it builds a local server that can be accessed via the Jump app's QR code). The key point is that in all three methods, your application is running on your system, and your mobile is simply accessing it through the network. The only difference is how the connection is established.

You can choose the method that best fits your workflow and start testing your app more efficiently.

---

## Episode 10: Converting Your Laravel App into a Real Android APK

Welcome back. This is our episode 10 of the Native PHP series. In today's video, we are finally doing something really exciting: we are going to convert our Laravel app into a real Android app step by step. We don't need Android development, no Kotlin, no Java – just pure Laravel. By the end of this video, you will be able to install your app on your mobile device.

There are some software and packages you need to install: Android Studio (which gives you Android SDK, emulator, and build tools). After installing Android Studio, open it, go to SDK Manager, and install the SDK platforms and SDK tools. Also install NDK (Native Development Kit) which is required for NativePHP. After installing, set up the environment variables to include the paths to the emulator, platform-tools, and other binaries.

Now I open my IDE and create a fresh folder `episode-10`. Create a new Laravel project:

```bash
composer create-project laravel/laravel mobile-app 12.0
cd mobile-app
composer require nativephp/mobile
```

Now we install the Android platform:

```bash
php artisan native:install android
```

You will be prompted for your app bundle ID (e.g., `com.example.mobileapp`). This is set in the `.env` file as `NATIVE_APP_ID`.

Next, configure the Android SDK and NDK paths. Go to the `android/local.properties` file inside the NativePHP generated Android project and set the paths:

```txt
sdk.dir=C:\\Users\\YourUser\\AppData\\Local\\Android\\Sdk
ndk.dir=C:\\Users\\YourUser\\AppData\\Local\\Android\\Sdk\\ndk\\28.2.13676358
```

Make sure the NDK version matches the one installed. In `android/app/build.gradle`, update the NDK version to match your installed version:

```gradle
android {
    ...
    ndkVersion "28.2.13676358"
}
```

Also, to prevent composer timeout errors, go to `vendor/nativephp/mobile/src/Traits/PreparesBuild.php` and increase the timeout from 300 to 1800 (30 minutes).

Now generate app credentials (keystore) for signing the APK:

```bash
php artisan native:credentials android
```

Provide a keystore name (e.g., `mobile-app.jks`), key alias, passwords, and other details. This updates the `.env` file with the keystore configurations. Copy the keystore file path into the `.env` as `ANDROID_KEYSTORE_PATH`.

Now build the APK:

```bash
php artisan native:package android
```

This will copy Laravel source, build assets, compile with Gradle, and produce an APK. Once completed, the APK will be located in the `build/outputs/apk` directory. Transfer the APK to your mobile device, install it, and open it. You should see your Laravel app running as a standalone Android app.

---

## Episode 11: Fixing APK Issues – SQLite, AJAX, and Full CRUD

Hello friends, welcome back. This is our episode 11 of the Native PHP series. In the last episode, we successfully converted our Laravel app into an APK, but there was one big problem: the app looked fine but did not actually work properly on mobile. Forms were failing, data was not saving, and everything was broken inside the APK. In this episode, we're going to fix all of that. We'll build a real mobile app using SQLite database, AJAX (no page reload), full CRUD (add, delete, edit), and proper mobile behavior inside the APK. By the end of this video, your app will actually work on mobile. This is the part where most developers get stuck, so don't skip anything.

Let me open my IDE and create a fresh folder `episode-11`. Create a fresh Laravel project with version 12:

```bash
composer create-project laravel/laravel mobile-app 12.0
cd mobile-app
composer require nativephp/mobile
```

Now we need a table for books (or tasks). I'll create a model and migration for books:

```bash
php artisan make:model Book -m
```

In the migration, add columns: `name`, `author`, `description`. In the model, set `$guarded = []` for mass assignment.

Create a BookController with methods for index, store, edit, and destroy. We'll use the same store method for both create and update (by checking if an ID is present). All methods return JSON responses to support AJAX.

In `routes/web.php`, define routes:

```php
Route::get('/', [BookController::class, 'index']);
Route::post('/books/store', [BookController::class, 'store'])->name('books.store');
Route::post('/books/{id}/edit', [BookController::class, 'edit'])->name('books.edit');
Route::post('/books/{id}/delete', [BookController::class, 'destroy'])->name('books.destroy');
```

For the database, we'll use SQLite as it's the default for mobile builds. But we need to ensure migrations run automatically when the app is installed. In `AppServiceProvider`'s `boot` method, add:

```php
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Log;

public function boot()
{
    try {
        if ($this->app->runningInConsole()) {
            Artisan::call('migrate', ['--force' => true]);
        }
    } catch (\Exception $e) {
        Log::error('Migration failed: ' . $e->getMessage());
    }
}
```

This will run migrations on first start, creating the SQLite database inside the app's storage.

Now build the view `welcome.blade.php` with a form for adding/editing books, a list of books, and AJAX JavaScript to handle form submissions without page reloads. Use `fetch` API to send POST requests to the defined routes. The JavaScript functions handle form submission, rendering the book list, editing (populating the form with data), and deleting.

Include the necessary CSS for styling (gradients, cards, etc.). Also add a cancel button to reset the form.

Test the CRUD on the browser first to ensure it works. Then follow the same steps as episode 10 to build the APK: install Android platform, set SDK/NDK paths, update NDK version, increase composer timeout, generate credentials, and build the APK. After installing the APK on your mobile, the app will work correctly – you can add, edit, and delete books, and the data persists in the SQLite database inside the app.

Now you have a fully functional mobile app built with Laravel and NativePHP, with CRUD operations and no page reloads. In the next video, you can add authentication, API integration, or any other feature. If this video helped you, make sure to like and subscribe. Thank you for watching.
