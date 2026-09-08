# By Code With SJM

## Introduction and Project Overview

Hello and welcome back to Code with SGM. In today's video, we are going to learn how you can build a full-stack student attendance tracking application. This application is a full-stack application, meaning that I'm going to use a T-stack application, which is Tailwind CSS, Alpine.js, and Laravel Livewire. As you can see, I'm going to use all the latest versions of these technologies. For example, in Tailwind CSS, I'm going to use version 4, which is the latest version of Tailwind, Laravel 12, Livewire 3, and Alpine.js. Those are the technologies that we are going to use.

Down here are the features and amazing functionalities that we are going to cover in this tutorial. The first thing I want to mention is this project is built from scratch. So we are going to see how we are going to add each and every one of these features from scratch, from adding the users, adding the CRUD operations for the students, grades, and the attendance, to seeing how to generate the reports. Then we are going to see how we can generate the analytics in our dashboards for that overview. Then I'll be showing you how to test the full application, and then we are going to deploy our application to the server. This is the overview of the things that we are going to cover.

We are going to have the user roles and authentication. We are going to cover the multi-authentication in this application. We are going to have users of three roles, meaning we're going to have the admin, teacher, and student. Then we are going to see how when you will register them, they'll be able to login and be redirected to their specific dashboard. In this authentication system, I'm going to use the Livewire starter kit, which is the new updated starter kit from the Laravel 12 update. If you're not aware of it, you can just visit the link that is shown here. You can visit and see the latest version of Laravel 12.

Then we are going to have this CRUD operation and student and grade management. We are going to cover that one. We're going to cover the attendance management, how you can filter the attendances by month and grade. Also, we are going to see how to generate the attendance table. Then you can display the attendance records with actions within the dropdowns. Then we are going to see how you can send notifications and reports. We are going to send the daily and weekly attendance reports via email. Then we are going to allow the users to export attendance data as CSV or PDF. We are going to cover all of these features in a minute, and then we are going to generate the data analytics in order to give the overview of the attendance data in our dashboards. We are going to see how to do so.

The last one will be the final testing and deployment. We are going to test the application workflow and then we are going to deploy our application on our live server. This is important, so that's why I'll do it. Here I've summarized some of the tasks and subtasks that we are going to cover in this tutorial. We are going to see how you can install an application and Livewire, and then how you can configure your database and authentication. Also, we are going to see how to generate the database and models. Also, we are going to see how to generate the factories and seeders. Also, to add the relationships between those models. Then we are going to see how you can implement attendance filtering so that you can be able to filter those attendances by month, grade, and year. Also, we are going to see how you can build the attendance table, meaning that you can be able to see the list of students with their attendance according to the month and the grades. Also, we are going to see how you can be able to change the status of a student, let's say from present to absent, sick, or other. Also, we are going to see how to generate reports and notifications. Also, we are going to generate the dashboards and the data analytics, and lastly we are going to deploy the app as I've mentioned here.

That's the introduction part of this amazing tutorial, which we will be building from scratch, and it is mostly user-friendly for those who are beginners in Laravel, Livewire, and the T-stack in general. In general, we are going to learn this from scratch, and at the end of this tutorial, you'll have this working project, and it will be deployed on your server.

---

## Application Demonstration

The next part will be the demonstration part. Let's go to the demonstration part. In the demonstration part, this is the up and running application, and as you can see, this is running on this domain. You can see this is a deployed application which is running on this domain, which is my domain, but I've just added the subdomain here to show that this is for the attendance. After that, you can see this is the latest version of Laravel, which is 12, and this is the welcome page, and then here you have options to register and login.

Here we have two users: we have admin and we have a teacher. To have a teacher, we can be able to register ourselves. For example, to login as a teacher, we can register from here. So, for example, I can register here. I can just say "teacher one," for example, and then I'm going to say "<teacher@example.com>," then I'm going to give my password and password again. Then you can see this is our dashboard, and the dashboard is looking very clean. You can see it shows the summary of data that we have in our system. Here you can see the teacher can be able to see the total number of students, which is seven for the moment. We have the attendance of today, which will show the present attendances for today, which is the same with this one. But this will be specific, this one will be general, and then this one will be for absentees, and this one will be for the attendance rate for the week.

Down here you can see we have another chart which shows the attendance count for the present, and it shows within the current month that we are in. Now, while I'm recording this video, this was on March 23rd. You can see this is March. You can see the date ends on 31st, which is the same as the date that you can see on your calendar. So this ends on 31st. That's how this system works. This is just the monthly trend of the attendances for presentees in your application.

The teacher can only see this beautiful dashboard and can, for example, hide the data and make it back. You can see how Chart.js responds amazingly, and also the teacher can be able to navigate. You can see on the dashboard on the sidebar, the teacher has the option to go to attendance management. And here you can see we have the repository, which is a repository for Laravel and Livewire starter kit, but you can remove them if you want on later stages. Then you can see the documentation, and down here on the right bottom corner, you can see this will be the name of the logged-in user. So you can see the logged-in user is "teacher one," and you can see the email. Here you have the option to go to settings and log out. If you go to settings, you can see how fast the application is when you run it on the server. Likewise, it is very fast, and I can assure you that it is the best thing that you can do.

For example, I can update this data to capital later. I can just capitalize the first characters, and then you can see the data has been saved, and I can change the password also. I can change the appearance. For example, here we can switch to dark mode, or we can switch to system so that the system can decide, but I think the dark mode is the best. Let's go back to the page, and you can see this is our dashboard in dark mode, and this is how professional it looks like. This is very friendly for those who are beginners, as I've mentioned before; we are going to create this system from scratch.

For the teacher, for example, can navigate to this page for attendance management. You can see this is attendance here. The teacher can be able to select a year that he wants to do that attendance. For example, now we are in 2025, and on month, we are on March. We can select the grade. So here, if there is any grade that exists, the teacher can be able to select. For example, I can select here grade two, and when the teacher clicks on this search button right here, it will fetch the list of students that belongs to this grade and will be generated according to the month that has been selected here. For example, you can see we have two students, student one and two, and here we have the dates of the month. These are the days of the month with this option to update the whole column. We are going to see how to generate this, but you can update for a single student if you want. You can scroll up here; you can see the dates are going up to 31st because this is March. If we go back to February and search again, now you can see the end date has been generated up to 28th of February. That's how this system can be dynamic and very reactive. Let's go back to March. You can see if I go back here, you can see the system just generates the data automatically, and you don't see the system refresh right here. That's how Livewire is too powerful.

Now, for example, on today's date, for example, I will start with yesterday's date. I can update all the students to be present. You can see here it will give the ID of the student that has been updated and the status that has been changed. For today's, for example, I can just say sick, or we can just say absent. So this will be for today's, and for the 21st, we can just give okay. You can see the status was updated successfully. Then here, the user has the option to generate this Excel file. They can export this attendance that they have generated here. Let's try that one, and you can download that one. After downloading it and opening it, you can see this is how it looks like. If you enable editing right here, you can be able to see the student names, date, the date of that specific attendance. You can see that is the 22nd, 21st, and 23rd, and their status. It will be based on the student. Also, here you have the column for reason. I'm going to show you how you can export this data to Excel. Let me just cancel this one. Let me just close this one; don't save.

That's all about updating this status. You can just choose from here, and the system will update automatically. You can do something like this, and automatically this will be updated in your database. Now, if we go back to the dashboard and if you can see here, now we have a total of those seven students. The present for today, you can see it is now empty. We have the absentees which are three, and we have the weekly attendance rate which is 28%. You can see this has been calculated from the 21st up to the 23rd because that makes the same week. That's how easy it is on the teacher side; the user can do the changes. On the teacher side, we don't give the teacher access to add students or update their data or do anything. They just manage the attendance.

Let's go to the admin side and see how things look like. On the admin side, we can be able to login right here. I have an admin already registered, and I'm going to show you how you can add the admin. Here the admin, you can see there is a little difference here. They have the card for total students, total number of users, total teachers, attendance today. You can see the presentees, absentees, and the weekly attendance rate. The admin also can see that chart. You can see how responsive it is. If you can notice here, the admin has the option to add the student, to manage student grade management, and also attendance management. But also the admin can navigate back to settings, and you can see they can be able to update their modes. You can change to light, dark, and everything works fine.

Let's go and see what we have in student management. Here you can see we have this beautiful table that contains the list of students that we have in our system. Here you can see we have the list of these students. We can be able to add another student. We can just say "test student," and we can give the age of 25. Then we can select the grade to be in grade two. Then you can submit. Now you can see "student added successful." I'm going to show you how to add this toaster. You can see the last added student will be right here. You can see the grade, and also you can see the age in years. Also, you can be able to update this student. For example, we need to update this student. You can just change this data. For example, you can change this one to Daniel. Then let's say Daniel John. Then update. Now you can see the data has been updated automatically. That's how easy this system works, and you can be able also to delete a list of students. For example, if we delete this one, mark this one. I want to delete this one. Now you can see it has been gone. So "student deleted successful."

Now let's go to the grades because now we have grades here. But how to add it is from here. We can select this option of grades. Then here you can see we have the list of grades that we have, and we can add another grade. Let's say grade number three or grade three, and here you can see the grade E3. Also, we can update this grade. For example, we want to say this should be let's say grade four. Update. Now you can see we have grade 1, 2, 4, and 3. Also, you can be able to delete any of these data if you want. That's all on the admin side.

You can be able to see the attendances, for example, for March and for grade one, and search. Now you can see the interesting part: if this data was updated whenever you call this grid for the specific month, you will see the data will have the same and similar functionality. You can see for today's, you can see we have the absent, here we have the present, you can edit for sick, and if you change grade, let's say to grade two and fetch again, now you can see that today's data is changing. Let's go back to grade one and fetch now; you can see the data are changing. That's all, and this is the main part of the application. This was the intention of creating this application.

In this application also, we have reports generation, and I have automated the report generation apart from this one that you can just download from here. I have automated it that we created the schedulers, and those schedulers will be generating attendance reports on a daily and weekly basis, and when generating them, they are going to be sent through emails. For the demo purpose, I will just show you how those emails will be sent. For example, here we have the option to generate. Oh, this is just for the testing because for automation, this was added in cron jobs, and I will show you how to do it in this tutorial. For now, let me just test it through this command. I just generated the daily basis. For example, if I run this command, you will see "daily attendance report has been sent successful." Now if I go to my email here and refresh, now you can see this is the email that has been sent. You can see the heading here. You can see "Student Attendance Track App," and the heading of the message will be "Attendance Report." We're going to say "Hello, attached is the attendance report for daily attendance." Here you can see also the data has been attached. The user can be able to download or open it through the system. Here you can see we couldn't preview this for some reasons, but this is working very fine. The user can be able to download it and use it in any way that they want. This is all about the demonstration part. Let me see you on the coding session.

---

## Project Setup and Authentication with Laravel 12 Livewire Starter Kit

Alright, so let's start with the coding session. As I've mentioned in my previous session, in the coding session, we are going to cover these features as I've introduced you on the introduction part. Let's start directly with feature number one, which is user role and authentication. As I've explained before in my demo, we have three kinds of users, or we have users with three roles. We're going to have the admin of our system, we're going to have the teacher, and the students. Let's start by adding the authentication system. Basically, I'm going to use Laravel 12 Livewire Authentication starter kit. Let's dive into that.

I'll go to my Laravel Herd. If you are not using it, you can still create your project in your `htdocs` of your XAMPP, and if you're using any other development environment in your local machine, you can use that way. I'm going to do this project in Laravel Herd. I'm going to add a new site right here, and then I'm going to say a new project. Then I'm going to select the Livewire starter kit. Let me go with that one. Right here, I'm going to give the project name, which is "student-attendance-tracking-app". For authentication, I'm going to use the built-in authentication because I don't use the works. I'm not going to use Laravel Breeze. Let me just keep it no in testing. I'll keep the paste, and then I'll go next. This will take some time to create a project. I'll wait for it to be done.

You can see your application was created successfully. Let's close that one. Now you can see this is our application which is up and running. I can just open it in my browser so that I can see how it looks like. This is how our application looks like, and you can see this is a Laravel 12 application. You can see we have the login and register options. I can be able to open it through my VS Code through Laravel Herd. This is just simple, as you can see. When I want to see data in my database, I can be able to use TablePlus, which is a database UI management UI for your databases. You can use it for MySQL, PostgreSQL, Oracle, and so on. I'll just stick with TablePlus, and then I'll login. Now you can see this is my migrations that have been created while creating my application.

Now in my VS Code, you can see this is my application, and you can see in `composer.json`, I'm running Laravel framework which is 12 in version, and you can see PHP version is 8.2. That's the record thing, but you can see also we are using Livewire Flux, which is Livewire UI. You can learn more about Livewire UI when you go to Livewire documentation; you will find the option to get to know more about Flux. This has been added or installed in our application only because our application has installed the authentication, and that authentication is being powered by Livewire. When we add the Livewire right now, the Livewire supports Livewire Flux. That's why we have Flux in our application. If you don't understand what I'm talking about, I have a video that I'll share my link, or you can click on the card that is appearing here. You can be able to understand the authentication part of the Livewire starter kit that has been introduced in the Laravel 12 release.

Now, because we have the application up and running, let's go back to the documentation right here. We need to add the roles for admin, teacher, and student. Let's go to the migration of our user. Let's go to the database migration, and then let's go to the users. This is the `users` table. Right here, I'm going to add an enum column. I'll just say `$table->enum('role', ['admin', 'student', 'teacher'])`. By default, when a user registers automatically, I want the user to be a teacher. Admins we can add automatically with seeders, and also the students we can add them through the system. I'll also show you how to add the import and export of the students so that will be easy for you to be able to add the students, or we can also have the seeders for them.

```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->enum('role', ['admin', 'student', 'teacher'])->default('teacher');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn('role');
        });
    }
};
```

That's all about the user migration. Now let's go to the user model and add that to the `$fillable` parameter.

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'role', // Add role to fillable
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }
}
```

All right. So now the next part: because on authentication we need to have a way so that when admin logs in and teacher logs in, they are redirected to different dashboards. Let's work on that. Let's show the different dashboards for different roles. For students, we will see a way to add the student in our system, but I believe it's not that much important to show the dashboard for student so that student may not login or may login. I will just work on admin and teacher dashboards.

Let's go directly to the system right here. The first step to do: I will just create two middlewares for the application. I just say:

```bash
php artisan make:middleware AdminMiddleware
```

and then I'll create another one for teacher:

```bash
php artisan make:middleware TeacherMiddleware
```

Let me clear my terminal. Now, let's open the admin middleware.

```php
<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class AdminMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        if (Auth::check() && Auth::user()->role !== 'admin') {
            return redirect()->route('teacher.dashboard');
        }

        return $next($request);
    }
}
```

For the teacher middleware:

```php
<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class TeacherMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        if (Auth::check() && Auth::user()->role !== 'teacher') {
            return redirect()->route('admin.dashboard');
        }

        return $next($request);
    }
}
```

Now let's go to `bootstrap/app.php` and register those two middlewares.

```php
<?php

use App\Http\Middleware\AdminMiddleware;
use App\Http\Middleware\TeacherMiddleware;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->alias([
            'admin' => AdminMiddleware::class,
            'teacher' => TeacherMiddleware::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })->create();
```

In Laravel 11 and above, you register middlewares in `bootstrap/app.php` instead of the `kernel.php` file.

Right now, since we have the application with middleware, we need to make sure that when we register users, they will be registered with their roles. We've made the default role to be `teacher` in the migration. Let me run the migration again.

```bash
php artisan migrate:fresh
```

Now if I go to my database, you can see we have the role and the default value is `teacher`. Now we don't have any user. Let's go back here and try to register a user. Now you can see this is our registration page. I've shown you how to edit this page if you want. For example, we can change the layout. Let's go to `resources/views/livewire/component/layouts/authentication.blade.php`. You can be able to change this authentication layout. For example, I'll just use the `card` layout.

Now if I go back to my application and refresh this page, now you can see it has the card layout. You can change it to `split` as well. That's how easy you can be able to change those layouts for your authentication.

Now let's update the application name. Let's go to the `.env` file and set `APP_NAME=Student Attendance Track App`. Now if I refresh again, you can see the name has been shown here.

Now let's create a new user. I'm going to create a teacher. Let me just create a teacher right here and then this will be the teacher. Let me just add the password, then I'm going to create an account. You can see this is using Livewire and this is Livewire functionality which gives you the single-page mode in your application. Right now we can see this is our application and it is up and running. This is in light mode, but we can be able to change this to dark mode. Let me just open the settings. Now in your settings, you can go to the appearance, and here I'm going to choose the dark mode. Now you can see we have the dashboard right here, and this is on dark mode.

Now if we go to the database and fetch again the list of users, now we can see we have the `teacher` role right here. Now to create an admin, let's create a seeder.

```bash
php artisan make:seeder AdminSeeder
```

Now in `database/seeders/AdminSeeder.php`:

```php
<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->create([
            'name' => 'Admin',
            'email' => 'admin@example.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);
    }
}
```

Now let's seed that admin:

```bash
php artisan db:seed --class=AdminSeeder
```

Now if I go to the database and select again the data, you can see I have the admin `admin@example.com`, and here you can see the role is `admin`. Now if I log in with the admin account, you can see all of our users will be redirected to the same dashboard. We need to change this functionality so that the admin will be redirected to a different dashboard.

For the user which is a teacher, that's easy; I'll just do the same thing. The teacher has been redirected to this path, which will just return the dashboard view. For the admin, we need to create a Livewire component that I'll use as the dashboard page.

Let's add a group route here for admin:

```php
Route::middleware(['auth', 'admin'])->group(function () {
    Route::get('/admin/dashboard', \App\Livewire\Admin\AdminDashboard::class)
        ->name('admin.dashboard');
});

Route::middleware(['auth', 'teacher'])->group(function () {
    Route::get('/dashboard', \App\Livewire\Teacher\Dashboard::class)
        ->name('teacher.dashboard');
});
```

Now let's create the admin dashboard component:

```bash
php artisan make:livewire Admin/AdminDashboard
```

Now in the sidebar layout, we need to handle the active route detection:

```blade
@php
    $currentRoute = request()->route()->getName();
@endphp

@auth
    @if(auth()->user()->role === 'teacher')
        <a href="{{ route('teacher.dashboard') }}" 
           class="{{ $currentRoute === 'teacher.dashboard' ? 'bg-gray-800' : '' }}">
            Dashboard
        </a>
    @else
        <a href="{{ route('admin.dashboard') }}" 
           class="{{ $currentRoute === 'admin.dashboard' ? 'bg-gray-800' : '' }}">
            Dashboard
        </a>
    @endif
@endauth
```

Now if we refresh, you can see the admin dashboard, and this is the dashboard. If we navigate back to the teacher and refresh, you can see it is working very fine. Here you can see this is the name of our teacher, but here you can see in admin, you can see this is the admin. That's how easy we just added the authentication, and this is multi-authentication with the Livewire starter kit. That's how you can be able to add this in simple terms. That's all for the authentication.

---

## Student and Grade Management with CRUD Operations

Continuing with the second part, which is student and grade management, I'm going to show you how to add the models and the migrations. Also, I'm going to show you how to perform the CRUD operations for the students, grades, and everything that you may want to do.

Let's start with creating the models and their migrations:

```bash
php artisan make:model Grade -mf
php artisan make:model Student -mf
php artisan make:model Attendance -m
```

Now let's add the migrations. First, the `grades` table:

```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('grades', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('grades');
    }
};
```

The `students` table:

```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('students', function (Blueprint $table) {
            $table->id();
            $table->string('first_name');
            $table->string('last_name');
            $table->integer('age');
            $table->foreignId('grade_id')->nullable()->constrained()->onDelete('set null');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('students');
    }
};
```

The `attendances` table:

```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('attendances', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained()->onDelete('cascade');
            $table->foreignId('grade_id')->constrained()->onDelete('cascade');
            $table->date('date');
            $table->enum('status', ['present', 'absent', 'sick', 'other'])->default('present');
            $table->string('reason')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('attendances');
    }
};
```

Now let's run the migration:

```bash
php artisan migrate
```

Now let's add the relationships between those tables. First, in the `Student` model:

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Student extends Model
{
    use HasFactory;

    protected $fillable = [
        'first_name',
        'last_name',
        'age',
        'grade_id',
    ];

    public function grade(): BelongsTo
    {
        return $this->belongsTo(Grade::class);
    }

    public function attendances(): HasMany
    {
        return $this->hasMany(Attendance::class);
    }
}
```

In the `Attendance` model:

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Attendance extends Model
{
    use HasFactory;

    protected $fillable = [
        'student_id',
        'grade_id',
        'date',
        'status',
        'reason',
    ];

    public function student(): BelongsTo
    {
        return $this->belongsTo(Student::class);
    }

    public function grade(): BelongsTo
    {
        return $this->belongsTo(Grade::class);
    }
}
```

Now let's add the CRUD operations for the student. We'll create the Livewire components:

```bash
php artisan make:livewire Teacher/Students/StudentList
php artisan make:livewire Teacher/Students/AddStudent
php artisan make:livewire Teacher/Students/EditStudent
```

Let's add the routes in `web.php`:

```php
Route::middleware(['auth'])->group(function () {
    Route::get('/students', \App\Livewire\Teacher\Students\StudentList::class)
        ->name('student.index');
    Route::get('/students/create', \App\Livewire\Teacher\Students\AddStudent::class)
        ->name('student.create');
    Route::get('/students/{id}/edit', \App\Livewire\Teacher\Students\EditStudent::class)
        ->name('student.edit');
});
```

Now let's add the navigation links in the sidebar:

```blade
<a href="{{ route('student.index') }}" 
   class="{{ request()->routeIs('student.*') ? 'bg-gray-800' : '' }}">
    <svg>...</svg>
    Student Management
</a>
```

Now let's build the student list component. In `app/Livewire/Teacher/Students/StudentList.php`:

```php
<?php

namespace App\Livewire\Teacher\Students;

use App\Models\Student;
use Livewire\Component;

class StudentList extends Component
{
    public function render()
    {
        $students = Student::with('grade')->get();
        return view('livewire.teacher.students.student-list', compact('students'));
    }

    public function delete($id)
    {
        $student = Student::findOrFail($id);
        $student->delete();
        session()->flash('message', 'Student deleted successfully.');
        return redirect()->route('student.index');
    }
}
```

In the view `resources/views/livewire/teacher/students/student-list.blade.php`:

```blade
<div>
    <div class="flex justify-between items-center mb-4">
        <h1 class="text-2xl font-bold">Students</h1>
        <a href="{{ route('student.create') }}" 
           wire:navigate
           class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Add Student
        </a>
    </div>

    <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50 dark:bg-gray-800">
                <tr>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Student Name
                    </th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Grade
                    </th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Age
                    </th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Actions
                    </th>
                </tr>
            </thead>
            <tbody class="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                @foreach($students as $student)
                    <tr wire:key="{{ $student->id }}">
                        <td class="px-6 py-4 whitespace-nowrap">
                            {{ $student->first_name }} {{ $student->last_name }}
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            {{ $student->grade?->name ?? 'No Grade' }}
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            {{ $student->age }}
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <a href="{{ route('student.edit', $student->id) }}" 
                               wire:navigate
                               class="text-blue-600 dark:text-blue-400 hover:text-blue-900 mr-3">
                                Edit
                            </a>
                            <button wire:click="delete({{ $student->id }})"
                                    wire:confirm="Are you sure you want to delete this student?"
                                    class="text-red-600 dark:text-red-400 hover:text-red-900">
                                Delete
                            </button>
                        </td>
                    </tr>
                @endforeach
            </tbody>
        </table>
    </div>
</div>
```

For the add student component, in `app/Livewire/Teacher/Students/AddStudent.php`:

```php
<?php

namespace App\Livewire\Teacher\Students;

use App\Models\Grade;
use App\Models\Student;
use Livewire\Component;

class AddStudent extends Component
{
    public $first_name = '';
    public $last_name = '';
    public $age = '';
    public $grade_id = '';
    public $grades = [];

    public function mount()
    {
        $this->grades = Grade::all();
    }

    protected $rules = [
        'first_name' => 'required|string|max:255',
        'last_name' => 'required|string|max:255',
        'age' => 'required|integer|min:1',
        'grade_id' => 'required|exists:grades,id',
    ];

    public function save()
    {
        $this->validate();

        Student::create([
            'first_name' => $this->first_name,
            'last_name' => $this->last_name,
            'age' => $this->age,
            'grade_id' => $this->grade_id,
        ]);

        session()->flash('message', 'Student added successfully.');
        return redirect()->route('student.index');
    }

    public function render()
    {
        return view('livewire.teacher.students.add-student');
    }
}
```

For the edit student component, in `app/Livewire/Teacher/Students/EditStudent.php`:

```php
<?php

namespace App\Livewire\Teacher\Students;

use App\Models\Grade;
use App\Models\Student;
use Livewire\Component;

class EditStudent extends Component
{
    public $student_id;
    public $first_name = '';
    public $last_name = '';
    public $age = '';
    public $grade_id = '';
    public $grades = [];

    public function mount($id)
    {
        $this->student_id = $id;
        $this->grades = Grade::all();
        
        $student = Student::findOrFail($id);
        $this->first_name = $student->first_name;
        $this->last_name = $student->last_name;
        $this->age = $student->age;
        $this->grade_id = $student->grade_id;
    }

    protected $rules = [
        'first_name' => 'required|string|max:255',
        'last_name' => 'required|string|max:255',
        'age' => 'required|integer|min:1',
        'grade_id' => 'required|exists:grades,id',
    ];

    public function update()
    {
        $this->validate();

        $student = Student::findOrFail($this->student_id);
        $student->update([
            'first_name' => $this->first_name,
            'last_name' => $this->last_name,
            'age' => $this->age,
            'grade_id' => $this->grade_id,
        ]);

        session()->flash('message', 'Student updated successfully.');
        return redirect()->route('student.index');
    }

    public function render()
    {
        return view('livewire.teacher.students.edit-student');
    }
}
```

Now let's do the same for grades. Create the components:

```bash
php artisan make:livewire Teacher/Grades/GradeList
php artisan make:livewire Teacher/Grades/AddGrade
php artisan make:livewire Teacher/Grades/EditGrade
```

Add the routes:

```php
Route::middleware(['auth'])->group(function () {
    // ... existing routes
    Route::get('/grades', \App\Livewire\Teacher\Grades\GradeList::class)
        ->name('grade.index');
    Route::get('/grades/create', \App\Livewire\Teacher\Grades\AddGrade::class)
        ->name('grade.create');
    Route::get('/grades/{id}/edit', \App\Livewire\Teacher\Grades\EditGrade::class)
        ->name('grade.edit');
});
```

In the sidebar, add the grades navigation:

```blade
<a href="{{ route('grade.index') }}" 
   class="{{ request()->routeIs('grade.*') ? 'bg-gray-800' : '' }}">
    <svg>...</svg>
    Grade Management
</a>
```

For the grade list component, the structure is similar to the student list. We'll create a simple CRUD for grades.

Now we also need to restrict access so that only admins can manage students and grades. In the sidebar:

```blade
@if(auth()->user()->role === 'admin')
    <a href="{{ route('student.index') }}" ...>Student Management</a>
    <a href="{{ route('grade.index') }}" ...>Grade Management</a>
@endif
```

And in `web.php`, move those routes under the admin middleware group:

```php
Route::middleware(['auth', 'admin'])->group(function () {
    Route::get('/students', \App\Livewire\Teacher\Students\StudentList::class)
        ->name('student.index');
    Route::get('/students/create', \App\Livewire\Teacher\Students\AddStudent::class)
        ->name('student.create');
    Route::get('/students/{id}/edit', \App\Livewire\Teacher\Students\EditStudent::class)
        ->name('student.edit');
    
    Route::get('/grades', \App\Livewire\Teacher\Grades\GradeList::class)
        ->name('grade.index');
    Route::get('/grades/create', \App\Livewire\Teacher\Grades\AddGrade::class)
        ->name('grade.create');
    Route::get('/grades/{id}/edit', \App\Livewire\Teacher\Grades\EditGrade::class)
        ->name('grade.edit');
});
```

---

## Attendance Management and Data Export

Now let's create the attendance management component:

```bash
php artisan make:livewire Teacher/AttendancePage
```

Add the route:

```php
Route::middleware(['auth'])->group(function () {
    Route::get('/attendance', \App\Livewire\Teacher\AttendancePage::class)
        ->name('attendance.index');
});
```

In the sidebar:

```blade
<a href="{{ route('attendance.index') }}" 
   class="{{ request()->routeIs('attendance.*') ? 'bg-gray-800' : '' }}">
    <svg>...</svg>
    Attendance Management
</a>
```

Now let's build the attendance component in `app/Livewire/Teacher/AttendancePage.php`:

```php
<?php

namespace App\Livewire\Teacher;

use App\Models\Grade;
use App\Models\Student;
use App\Models\Attendance;
use Carbon\Carbon;
use Livewire\Component;

class AttendancePage extends Component
{
    public $year;
    public $month;
    public $grade_id;
    public $students = [];
    public $attendances = [];
    public $grades = [];
    public $daysInMonth = [];

    public function mount()
    {
        $this->grades = Grade::all();
        $this->year = Carbon::now()->year;
        $this->month = Carbon::now()->month;
    }

    public function fetchStudents()
    {
        if ($this->year && $this->month && $this->grade_id) {
            $this->students = Student::where('grade_id', $this->grade_id)->get();
            $this->daysInMonth = range(1, Carbon::create($this->year, $this->month)->daysInMonth);
            
            // Fetch attendance records
            $this->loadAttendances();
        }
    }

    public function loadAttendances()
    {
        $this->attendances = [];
        foreach ($this->students as $student) {
            foreach ($this->daysInMonth as $day) {
                $date = Carbon::create($this->year, $this->month, $day)->format('Y-m-d');
                $attendance = Attendance::where('student_id', $student->id)
                    ->where('date', $date)
                    ->first();
                
                $this->attendances[$student->id][$day] = $attendance ? $attendance->status : 'present';
            }
        }
    }

    public function updateAttendance($studentId, $day, $status)
    {
        $date = Carbon::create($this->year, $this->month, $day)->format('Y-m-d');
        
        Attendance::updateOrCreate(
            [
                'student_id' => $studentId,
                'date' => $date,
            ],
            [
                'grade_id' => $this->grade_id,
                'status' => $status,
            ]
        );
        
        $this->attendances[$studentId][$day] = $status;
        
        $this->dispatch('toast', 
            message: "Attendance for student ID {$studentId} on {$date} updated successfully.",
            type: 'success'
        );
    }

    public function markAll($day, $status)
    {
        foreach ($this->students as $student) {
            $this->updateAttendance($student->id, $day, $status);
        }
    }

    public function render()
    {
        return view('livewire.teacher.attendance-page');
    }
}
```

For the view `resources/views/livewire/teacher/attendance-page.blade.php`:

```blade
<div>
    <!-- Filters -->
    <div class="flex items-center gap-4 mb-6">
        <div>
            <select wire:model="year" class="rounded-lg border-gray-300 dark:border-gray-700 dark:bg-gray-800">
                @foreach(range(Carbon::now()->year - 5, Carbon::now()->year) as $year)
                    <option value="{{ $year }}">{{ $year }}</option>
                @endforeach
            </select>
        </div>
        
        <div>
            <select wire:model="month" class="rounded-lg border-gray-300 dark:border-gray-700 dark:bg-gray-800">
                @foreach(range(1, 12) as $month)
                    <option value="{{ $month }}">{{ Carbon::create(null, $month)->format('F') }}</option>
                @endforeach
            </select>
        </div>
        
        <div>
            <select wire:model="grade_id" class="rounded-lg border-gray-300 dark:border-gray-700 dark:bg-gray-800">
                <option value="">Select Grade</option>
                @foreach($grades as $grade)
                    <option value="{{ $grade->id }}">{{ $grade->name }}</option>
                @endforeach
            </select>
        </div>
        
        <button wire:click="fetchStudents" 
                class="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
            Search
        </button>
    </div>

    @if($students->isNotEmpty())
        <!-- Attendance Table -->
        <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50 dark:bg-gray-800">
                    <tr>
                        <th class="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300">
                            Student Name
                        </th>
                        @foreach($daysInMonth as $day)
                            <th class="px-2 py-2 text-center">
                                <div class="flex flex-col items-center">
                                    <span>{{ $day }}</span>
                                    <select wire:change="markAll({{ $day }}, $event.target.value)"
                                            class="text-xs rounded border-gray-300 dark:border-gray-700 dark:bg-gray-800">
                                        <option value="present">P</option>
                                        <option value="absent">A</option>
                                        <option value="sick">S</option>
                                        <option value="other">O</option>
                                    </select>
                                </div>
                            </th>
                        @endforeach
                    </tr>
                </thead>
                <tbody class="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                    @foreach($students as $student)
                        <tr>
                            <td class="px-4 py-2 whitespace-nowrap">
                                {{ $student->first_name }} {{ $student->last_name }}
                            </td>
                            @foreach($daysInMonth as $day)
                                <td class="px-2 py-2 text-center">
                                    <select wire:change="updateAttendance({{ $student->id }}, {{ $day }}, $event.target.value)"
                                            class="text-sm rounded border-gray-300 dark:border-gray-700 dark:bg-gray-800">
                                        <option value="present" {{ ($attendances[$student->id][$day] ?? 'present') === 'present' ? 'selected' : '' }}>P</option>
                                        <option value="absent" {{ ($attendances[$student->id][$day] ?? '') === 'absent' ? 'selected' : '' }}>A</option>
                                        <option value="sick" {{ ($attendances[$student->id][$day] ?? '') === 'sick' ? 'selected' : '' }}>S</option>
                                        <option value="other" {{ ($attendances[$student->id][$day] ?? '') === 'other' ? 'selected' : '' }}>O</option>
                                    </select>
                                </td>
                            @endforeach
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
        
        <!-- Export Button -->
        <div class="mt-4">
            <button wire:click="exportExcel" 
                    class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                Export to Excel
            </button>
        </div>
    @endif
</div>
```

### Installing Laravel Excel for Export Functionality

To implement the Excel export, we need to install Laravel Excel:

```bash
composer require maatwebsite/excel
php artisan vendor:publish --provider="Maatwebsite\Excel\ExcelServiceProvider"
```

Now create an export class:

```bash
php artisan make:export AttendanceExport --model=Attendance
```

In `app/Exports/AttendanceExport.php`:

```php
<?php

namespace App\Exports;

use App\Models\Attendance;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class AttendanceExport implements FromQuery, WithHeadings, WithMapping
{
    protected $year;
    protected $month;
    protected $grade_id;

    public function __construct($year, $month, $grade_id)
    {
        $this->year = $year;
        $this->month = $month;
        $this->grade_id = $grade_id;
    }

    public function query()
    {
        return Attendance::query()
            ->whereYear('date', $this->year)
            ->whereMonth('date', $this->month)
            ->whereHas('student', function ($query) {
                $query->where('grade_id', $this->grade_id);
            })
            ->with(['student', 'grade']);
    }

    public function headings(): array
    {
        return [
            'Student Name',
            'Grade',
            'Date',
            'Status',
            'Reason',
        ];
    }

    public function map($attendance): array
    {
        return [
            $attendance->student->first_name . ' ' . $attendance->student->last_name,
            $attendance->grade->name,
            $attendance->date->format('Y-m-d'),
            ucfirst($attendance->status),
            $attendance->reason ?? '',
        ];
    }
}
```

Now add the export method in the `AttendancePage` component:

```php
use Maatwebsite\Excel\Facades\Excel;
use App\Exports\AttendanceExport;

public function exportExcel()
{
    return Excel::download(
        new AttendanceExport($this->year, $this->month, $this->grade_id),
        'attendance_' . $this->year . '_' . $this->month . '.xlsx'
    );
}
```

---

## Email Notifications and Automated Reports

Now let's create the automated report system. First, we need another export class for automated reports:

```bash
php artisan make:export AutomatedAttendanceReportExport
```

In `app/Exports/AutomatedAttendanceReportExport.php`:

```php
<?php

namespace App\Exports;

use App\Models\Attendance;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class AutomatedAttendanceReportExport implements FromQuery, WithHeadings, WithMapping
{
    protected $startDate;
    protected $endDate;

    public function __construct($startDate, $endDate)
    {
        $this->startDate = $startDate;
        $this->endDate = $endDate;
    }

    public function query()
    {
        return Attendance::query()
            ->whereBetween('date', [$this->startDate, $this->endDate])
            ->with(['student', 'grade']);
    }

    public function headings(): array
    {
        return [
            'Student Name',
            'Grade',
            'Date',
            'Status',
            'Reason',
        ];
    }

    public function map($attendance): array
    {
        return [
            $attendance->student->first_name . ' ' . $attendance->student->last_name,
            $attendance->grade->name,
            $attendance->date->format('Y-m-d'),
            ucfirst($attendance->status),
            $attendance->reason ?? '',
        ];
    }
}
```

Create a mailable class:

```bash
php artisan make:mail SendAttendanceReportMail --markdown=mail.attendance.report
```

In `app/Mail/SendAttendanceReportMail.php`:

```php
<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Attachment;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class SendAttendanceReportMail extends Mailable
{
    use Queueable, SerializesModels;

    public $period;
    public $filePath;

    public function __construct($period, $filePath)
    {
        $this->period = $period;
        $this->filePath = $filePath;
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Attendance Report - ' . ucfirst($this->period),
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'mail.attendance.report',
            with: [
                'period' => $this->period,
                'downloadUrl' => asset('storage/' . $this->filePath),
            ]
        );
    }

    public function attachments(): array
    {
        return [
            Attachment::fromStorage($this->filePath)
                ->as('attendance-report.xlsx')
                ->withMime('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'),
        ];
    }
}
```

Create a command for sending reports:

```bash
php artisan make:command SendAttendanceReport
```

In `app/Console/Commands/SendAttendanceReport.php`:

```php
<?php

namespace App\Console\Commands;

use App\Exports\AutomatedAttendanceReportExport;
use App\Mail\SendAttendanceReportMail;
use Carbon\Carbon;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;
use Maatwebsite\Excel\Facades\Excel;

class SendAttendanceReport extends Command
{
    protected $signature = 'attendance:send-report {type : daily or weekly}';
    protected $description = 'Send daily or weekly attendance report via email';

    public function handle()
    {
        $type = $this->argument('type');
        $now = Carbon::now();

        if ($type === 'daily') {
            $startDate = Carbon::yesterday();
            $endDate = Carbon::today();
        } elseif ($type === 'weekly') {
            $startDate = Carbon::now()->startOfWeek();
            $endDate = Carbon::now()->endOfWeek();
        } else {
            $this->error('Invalid report type. Use "daily" or "weekly".');
            return 1;
        }

        $fileName = 'attendance_report_' . $type . '_' . $now->format('Y-m-d') . '.xlsx';
        $filePath = 'attendance_reports/' . $fileName;

        // Generate Excel file
        Excel::store(
            new AutomatedAttendanceReportExport($startDate, $endDate),
            $filePath,
            'public'
        );

        // Send email
        Mail::to('admin@example.com')->send(
            new SendAttendanceReportMail($type, $filePath)
        );

        $this->info("{$type} attendance report has been sent successfully.");
        return 0;
    }
}
```

Register the scheduled command in `routes/console.php`:

```php
<?php

use Illuminate\Support\Facades\Schedule;

Schedule::command('attendance:send-report daily')->everyMinute(); // For testing
Schedule::command('attendance:send-report weekly')->weeklyOn(1, '8:00'); // Every Monday at 8 AM
```

---

## Dashboard Analytics and Visualization

Now let's create the dashboard overview component:

```bash
php artisan make:livewire DashboardOverview
```

In `app/Livewire/DashboardOverview.php`:

```php
<?php

namespace App\Livewire;

use App\Models\Attendance;
use App\Models\Grade;
use App\Models\Student;
use App\Models\User;
use Carbon\Carbon;
use Livewire\Component;

class DashboardOverview extends Component
{
    public $totalStudents;
    public $totalTeachers;
    public $totalUsers;
    public $attendanceToday;
    public $presentToday;
    public $absentToday;
    public $weeklyAttendanceRate;
    public $monthlyTrends = [];

    public function mount()
    {
        $today = Carbon::today();
        $weekStart = Carbon::now()->startOfWeek();
        $weekEnd = Carbon::now()->endOfWeek();
        $monthStart = Carbon::now()->startOfMonth();
        $monthEnd = Carbon::now()->endOfMonth();

        $this->totalStudents = Student::count();
        $this->totalTeachers = User::where('role', 'teacher')->count();
        $this->totalUsers = User::count();

        $this->attendanceToday = Attendance::whereDate('date', $today)->count();
        $this->presentToday = Attendance::whereDate('date', $today)
            ->where('status', 'present')
            ->count();
        $this->absentToday = Attendance::whereDate('date', $today)
            ->where('status', 'absent')
            ->count();

        $totalClasses = Attendance::whereBetween('date', [$weekStart, $weekEnd])->count();
        $presentCount = Attendance::whereBetween('date', [$weekStart, $weekEnd])
            ->where('status', 'present')
            ->count();
        $this->weeklyAttendanceRate = $totalClasses > 0 
            ? round(($presentCount / $totalClasses) * 100) 
            : 0;

        // Monthly trends
        $daysInMonth = range(1, Carbon::now()->daysInMonth);
        $this->monthlyTrends = collect($daysInMonth)->map(function ($day) use ($monthStart) {
            $date = Carbon::create($monthStart->year, $monthStart->month, $day);
            return [
                'day' => $day,
                'count' => Attendance::whereDate('date', $date)
                    ->where('status', 'present')
                    ->count(),
            ];
        })->toArray();
    }

    public function render()
    {
        return view('livewire.dashboard-overview');
    }
}
```

In the view `resources/views/livewire/dashboard-overview.blade.php`:

```blade
<div>
    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div class="flex items-center">
                <div class="p-3 bg-blue-500 rounded-full text-white">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>
                    </svg>
                </div>
                <div class="ml-4">
                    <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Total Students</p>
                    <p class="text-2xl font-semibold text-gray-900 dark:text-white">{{ $totalStudents }}</p>
                </div>
            </div>
        </div>

        @if(auth()->user()->role === 'admin')
            <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <div class="flex items-center">
                    <div class="p-3 bg-green-500 rounded-full text-white">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                        </svg>
                    </div>
                    <div class="ml-4">
                        <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Total Teachers</p>
                        <p class="text-2xl font-semibold text-gray-900 dark:text-white">{{ $totalTeachers }}</p>
                    </div>
                </div>
            </div>
        @endif

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div class="flex items-center">
                <div class="p-3 bg-yellow-500 rounded-full text-white">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                </div>
                <div class="ml-4">
                    <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Present Today</p>
                    <p class="text-2xl font-semibold text-gray-900 dark:text-white">{{ $presentToday }}</p>
                </div>
            </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div class="flex items-center">
                <div class="p-3 bg-red-500 rounded-full text-white">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                    </svg>
                </div>
                <div class="ml-4">
                    <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Absent Today</p>
                    <p class="text-2xl font-semibold text-gray-900 dark:text-white">{{ $absentToday }}</p>
                </div>
            </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div class="flex items-center">
                <div class="p-3 bg-purple-500 rounded-full text-white">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                    </svg>
                </div>
                <div class="ml-4">
                    <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Weekly Rate</p>
                    <p class="text-2xl font-semibold text-gray-900 dark:text-white">{{ $weeklyAttendanceRate }}%</p>
                </div>
            </div>
        </div>
    </div>

    <!-- Monthly Trend Chart -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Monthly Attendance Trend</h3>
        <canvas id="attendanceChart" height="100"></canvas>
    </div>
</div>

@push('scripts')
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script>
    document.addEventListener('livewire:initialized', function () {
        const ctx = document.getElementById('attendanceChart').getContext('2d');
        const monthlyTrends = @json($monthlyTrends);
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: monthlyTrends.map(item => item.day),
                datasets: [{
                    label: 'Present Students',
                    data: monthlyTrends.map(item => item.count),
                    borderColor: 'rgb(59, 130, 246)',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4,
                    fill: true,
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: true,
                        labels: {
                            color: document.documentElement.classList.contains('dark') ? '#fff' : '#000'
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1,
                            color: document.documentElement.classList.contains('dark') ? '#fff' : '#000'
                        }
                    },
                    x: {
                        ticks: {
                            color: document.documentElement.classList.contains('dark') ? '#fff' : '#000'
                        }
                    }
                }
            }
        });
    });
</script>
@endpush
```

---

## Deployment to Production Server (Hostinger)

Now let's deploy the application to a production server. I'll use Hostinger shared hosting for this deployment.

### Step 1: Create a Subdomain

1. Go to Hostinger dashboard
2. Navigate to Domains > Subdomains
3. Create a new subdomain (e.g., `attendance.yourdomain.com`)
4. Set the document root to `public_html/attendance`

### Step 2: Prepare the Database

1. Create a new MySQL database in Hostinger
2. Import your local database:
   - Export your local database using phpMyAdmin or MySQL dump
   - Import it into the Hostinger database

### Step 3: Configure Environment Variables

Update the `.env` file with production credentials:

```env
APP_NAME=Student Attendance Track App
APP_ENV=production
APP_DEBUG=false
APP_URL=https://attendance.yourdomain.com

DB_CONNECTION=mysql
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=your_database_name
DB_USERNAME=your_database_user
DB_PASSWORD=your_database_password

MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=your-email@gmail.com
MAIL_FROM_NAME="${APP_NAME}"
```

### Step 4: Prepare the Application for Upload

1. Generate optimized autoloader:

```bash
composer dump-autoload --optimize
```

1. Build production assets:

```bash
npm run build
```

1. Create a ZIP file of all files except the `public` directory

### Step 5: Upload Files to Server

1. Use Hostinger File Manager or FTP to upload files
2. Extract the files in the directory you created for the subdomain
3. Upload the contents of the `public` directory to `public_html/attendance` (or the document root of your subdomain)

### Step 6: Configure Public Path

Update `public/index.php` to point to the correct bootstrap path:

```php
<?php

$app = require __DIR__.'/../attendance-files/bootstrap/app.php';
```

Create a service provider to handle the public path:

```php
<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->bind('path.public', function () {
            return base_path('public_html/attendance');
        });
    }
}
```

### Step 7: Set Up Cron Jobs

In Hostinger, navigate to Advanced > Cron Jobs and add the following commands:

```bash
# Daily attendance report
/usr/bin/php /home/u123456789/domains/yourdomain.com/public_html/attendance-files/artisan attendance:send-report daily

# Weekly attendance report (run every Monday at 8 AM)
/usr/bin/php /home/u123456789/domains/yourdomain.com/public_html/attendance-files/artisan attendance:send-report weekly
```

---

## Application Testing and Final Verification

Let's test the complete application workflow:

1. **Admin Login**: Login as admin (`admin@example.com` / `password`)
2. **Add Grades**: Create grade 1, grade 2, grade 3
3. **Add Students**: Create multiple students and assign them to grades
4. **Teacher Login**: Register a new teacher account
5. **Attendance Management**: Teacher selects year, month, and grade, then marks attendance
6. **Export Data**: Export attendance data to Excel
7. **Dashboard**: View analytics and charts
8. **Email Reports**: Verify that scheduled emails are being sent
9. **Settings**: Update profile, change password, switch theme
10. **Student Management**: Admin adds, edits, and deletes students
11. **Grade Management**: Admin adds, edits, and deletes grades

### Troubleshooting Common Issues

1. **Public Path Error**: If you get "public path not found", ensure the `AppServiceProvider` has the path binding
2. **Storage Link**: Run `php artisan storage:link` on the server
3. **Permissions**: Ensure storage and bootstrap/cache directories are writable
4. **Database Connection**: Verify database credentials in `.env`
5. **Email Sending**: Check MAIL configuration and ensure app password is correct for Gmail

---

## Conclusion

This tutorial covered the complete development of a full-stack student attendance tracking application using Laravel 12, Livewire 3, and Tailwind CSS 4. We implemented:

- Multi-authentication system with roles (Admin, Teacher, Student)
- CRUD operations for students and grades
- Dynamic attendance management with monthly calendars
- Excel export functionality using Laravel Excel
- Automated daily and weekly email reports
- Dashboard analytics with Chart.js
- Deployment to a production server

The application is now fully functional and can be extended with additional features such as:

- PDF report generation
- Student self-check-in
- Parent notifications
- QR code attendance scanning
- Real-time updates with Laravel Echo

Thank you for following along with this tutorial. If you found it helpful, please subscribe to the channel, like the video, and share it with others who might benefit from it. See you in the next tutorial!
