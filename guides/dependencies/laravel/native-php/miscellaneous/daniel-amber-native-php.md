# By Daniel Amber

## Introduction

Hey, what's up guys? In this video today, I want to make a desktop application to execute and keep track of command line processes. I'm going to do the whole thing using PHP, so let's get started.

---

## Setting Up the Laravel Project

To build this project, I'm going to be using Laravel, Livewire, and NativePHP. Laravel is going to be the framework, Livewire is going to be the way that we interact with the front end – and it's a cool tool if you don't want to use JavaScript. I'm going to package the whole thing into a desktop application using this tool called NativePHP, so it's going to be pretty fun.

Let's just get started and create a Laravel project. To do that, we use Composer and we use the `create-project` command:

```bash
composer create-project --prefer-dist laravel/laravel process-runner
```

Once that's done, I'm going to `cd` into that project and open it in VS Code.

The first thing I want to do is change the database from MySQL to SQLite. We can get rid of the environment variables and just test that it works by going:

```bash
php artisan serve
```

Then we can go to `localhost` and it looks awesome.

---

## Creating the Process Model and Migration

First, I want to create a `Process` model and process table. I'll kill the server and then make a model and a migration:

```bash
php artisan make:model Process -m
```

Let's go to that process migration. It has an `id` by default, but we also want to keep track of the name of the process, so let's add another field:

```php
Schema::create('processes', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->text('command');
    $table->integer('pid')->nullable();        // process ID
    $table->string('output_file')->nullable(); // file path for output
    $table->timestamps();
});
```

I also want to keep track of what the process should run – I'll call that `command`. When a process executes, I want to keep track of its process ID so I can kill it – that's an integer field named `pid`. I also want to keep track of the output of each process. To do that, I'm going to keep a file – when the process executes, all its output will be sent to a file, and I want to keep track of that file's location in `output_file`.

Make sure these fields are nullable because when we initially create a process, they won't be populated. Once that's done, let's migrate:

```bash
php artisan migrate
```

We don't have a database yet, so let's create one (SQLite database file) – and cool, now we can create a process.

---

## Implementing Process Execution Logic

I'll go to the `Process` model and remove the `HasFactory` trait since we're not going to be using it. Then I want to create a function to execute this process. I'll call it `execute()`:

```php
public function execute()
{
    // Delete previous output file if it exists
    $this->deleteOutputFile();

    // Generate a unique output file name
    $outputFile = storage_path('app/' . Str::uuid() . '.txt');
    $this->output_file = $outputFile;

    // Build the command: run in background, redirect output, echo PID
    $command = $this->command . ' > ' . $outputFile . ' 2>&1 & echo $!';

    // Execute and capture PID
    exec($command, $output);
    $this->pid = $output[0] ?? null;

    $this->save();
}
```

Just so you know what this does: if I open the terminal and run `ping google.com`, I can echo output to a file, continue running when I close, redirect standard and error output, and then also echo the process ID. That's what we're doing here – `exec` updates the `$output` variable with the lines from the command execution.

Now we can actually create a process. I'll open Tinker:

```php
$process = App\Models\Process::create([
    'name' => 'ping google',
    'command' => 'ping google.com'
]);

$process->execute();
```

But we need to enable mass assignment in the model, so we set `protected $guarded = [];` in the `Process` model.

When we execute, it will create a file in the storage path. We can check the PID and kill it:

```bash
kill -15 151043
```

Now let's add a `kill()` function:

```php
public function kill()
{
    if (!$this->pid) {
        return;
    }

    exec('kill -15 ' . $this->pid);

    $this->pid = null;
    $this->save();
}
```

I also want a way to clear the output file that gets created. And I want to clear it when we execute the function, otherwise we'll have a buildup of files. So let's create `deleteOutputFile()`:

```php
public function deleteOutputFile()
{
    if ($this->output_file && file_exists($this->output_file)) {
        unlink($this->output_file);
        $this->output_file = null;
        $this->save();
    }
}
```

We also need a way to check if a process is running:

```php
public function isRunning()
{
    if (!$this->pid) {
        return false;
    }

    exec('ps -p ' . $this->pid, $output);
    // If there is a second line, the process is running
    return count($output) > 1;
}
```

We can detect if a process is running by checking the output of `ps -p`. If the process exists, we get a second line.

Then we need a way to view the output. Let's create an `output()` method that returns the file contents as an array of lines:

```php
public function output()
{
    if (!$this->output_file || !file_exists($this->output_file)) {
        return [];
    }

    return file($this->output_file, FILE_IGNORE_NEW_LINES);
}
```

Now we have our model and migrations working.

---

## Building the Livewire Frontend

Now I want to create a front end for us to interact with these processes. I'm going to use Livewire – it's a way to make your GUI interactive without having to reach for JavaScript. When we click something, it sends a POST request to the server and our server responds with HTML. It's such a cool tool.

Let's start by installing Livewire:

```bash
composer require livewire/livewire
```

Then we need to add the Livewire scripts and styles to our layout. I'll clear up the `welcome.blade.php` file – this is going to be the main entry point. I'll change the title to "Process Runner", remove the Tailwind classes and fonts, and add:

```blade
<head>
    @livewireStyles
</head>
<body>
    @livewireScripts
</body>
```

Now let's make our first Livewire component – a list of processes:

```bash
php artisan make:livewire ProcessList
```

In `ProcessList` component, we'll fetch all processes from the database and return them to the view:

```php
public function render()
{
    return view('livewire.process-list', [
        'processes' => Process::all()
    ]);
}
```

Then in the `welcome.blade.php`, we add the component:

```blade
<livewire:process-list />
```

We also create a sub-component `ProcessView` to display each process:

```bash
php artisan make:livewire ProcessView
```

Pass the process to it via a public property:

```php
public $process;
```

And in the Blade template, we can loop and render:

```blade
@foreach ($processes as $process)
    <livewire:process-view :process="$process" wire:key="{{ $process->id }}" />
@endforeach
```

Now we can add buttons to execute and kill the process:

```blade
<button wire:click="execute">Run</button>
<button wire:click="kill">Kill</button>
```

In the component:

```php
public function execute()
{
    $this->process->execute();
}

public function kill()
{
    $this->process->kill();
}
```

We can also conditionally show the kill button only if the process is running:

```blade
@if ($process->isRunning())
    <button wire:click="kill">Kill</button>
@endif
```

And we can show a running indicator (rocket emoji) if the process is running.

---

## Viewing Process Output with Alpine.js

To show/hide output, I want to use Alpine.js – a lightweight JavaScript framework perfect for minor interactions. We install it by adding the script in the head of `welcome.blade.php`:

```html
<script defer src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js"></script>
```

Now in the `ProcessView` component, I'll add a button to toggle output visibility. I'll create a `refreshOutput()` function that reads the last 10 lines of the output file:

```php
public $output = '';

public function refreshOutput()
{
    $lines = $this->process->output();
    $lastTen = array_slice($lines, -10);
    $this->output = implode('<br>', $lastTen);
}
```

In the Blade template, we use Alpine to manage an `open` state and to toggle the content:

```blade
<div x-data="{ open: false }">
    <button x-text="open ? 'Hide Output' : 'Show Output'"
            @click="open = ! open; $wire.refreshOutput()"
            wire:ignore></button>
    <div x-show="open" wire:poll.visible="refreshOutput">
        <pre>{!! $output !!}</pre>
    </div>
</div>
```

The `wire:poll.visible` will automatically refresh the output while the element is visible.

---

## Styling with Sakura CSS

I'm lazy, so I don't want to use Tailwind – I'll use a classless CSS library called Sakura. We add the CDN link in the head:

```html
<link rel="stylesheet" href="https://unpkg.com/sakura.css/css/sakura.css" type="text/css">
```

Now the app looks beautiful.

---

## Adding Process Creation Form

I want to add a form to create new processes. Let's make another Livewire component called `ProcessForm`:

```bash
php artisan make:livewire ProcessForm
```

In the component, we'll have two public properties: `$name` and `$command`. We'll add a `store()` method that validates and creates a new process:

```php
public $name;
public $command;

protected function rules()
{
    return [
        'name' => 'required',
        'command' => 'required',
    ];
}

public function store()
{
    $this->validate();

    Process::create([
        'name' => $this->name,
        'command' => $this->command,
    ]);

    return redirect()->route('home');
}
```

In the Blade template, we wire the inputs with `wire:model` and handle form submission:

```blade
<form wire:submit.prevent="store">
    <input type="text" wire:model="name" placeholder="Name">
    @error('name') <span>{{ $message }}</span> @enderror

    <input type="text" wire:model="command" placeholder="Command">
    @error('command') <span>{{ $message }}</span> @enderror

    <button type="submit">➕</button>
</form>
```

Now we can create new processes and they appear in the list.

---

## Packaging as a Desktop Application with NativePHP

Now I want to make it a desktop application. I'll use NativePHP – an awesome tool to create an Electron app out of a PHP application.

First, install NativePHP:

```bash
composer require nativephp/electron
```

Then run the setup:

```bash
php artisan native:install
```

This will ask if we want to start the NativePHP development server – say yes. We get a little desktop application window.

We need to migrate the database for the native environment (it uses a separate SQLite file). Run:

```bash
php artisan native:migrate
```

Now we can serve the desktop app:

```bash
php artisan native:serve
```

But I want it to be a menu bar application, not a full window. In the `NativeAppServiceProvider`, we change from `Window::open()` to using the menu bar:

```php
use Native\Laravel\Facades\MenuBar;

public function boot()
{
    MenuBar::create()
        ->label('Process Runner')
        ->icon(storage_path('app/menubar-icon.png'))
        ->width(600)
        ->height(600);
}
```

Now the app runs as a tray icon.

---

## Adding Global Hotkeys and Building the Installer

I want to register a global hotkey so that when I press it, the window opens. We import the `GlobalShortcut` facade and register a shortcut:

```php
use Native\Laravel\Facades\GlobalShortcut;

public function boot()
{
    GlobalShortcut::register('Alt+Shift+C')
        ->onKeyDown(function () {
            event(new OpenAppEvent());
        });
}
```

We need to create an event `OpenAppEvent`. In its constructor, we'll show the menu bar:

```php
use Native\Laravel\Facades\MenuBar;

public function __construct()
{
    MenuBar::show();
}
```

Now pressing `Alt+Shift+C` will open the app.

Finally, to build the installer for Linux (Debian), we run:

```bash
php artisan native:build linux
```

This produces a `.deb` file. We can install it and run the app as a native desktop application.

---

## Conclusion

We now have a fully functional desktop application built with PHP, Laravel, Livewire, and NativePHP. We can create, run, kill, and view output of command-line processes, all from a native tray app with global hotkey support.

The code is available in the description below. I hope you guys enjoyed this one – if you did, please like and subscribe. Cheers!
