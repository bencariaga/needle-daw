# By Devtamin

Hello everyone, in this video I'm going to teach you how to implement CRUD operations in Laravel for beginners.

Let's talk about the development tools that we are going to use. We are going to use Composer, XAMPP, Visual Studio Code, and if you don't know how to install Laravel on your computer, I will put the link in the description so you can check it out about how to install the development tools as well as how to install Laravel.

Alright, let's talk about CRUD operation. When we talk about CRUD operation, we refer to four basic functions that interact with a database: Create, Read, Update, and Delete data from the database. What you will learn from this tutorial: you will learn CRUD operation, you will learn Blade template in Laravel, and then you will learn basics of Eloquent. The next thing I want you to know is Laravel MVC architecture. We are going to use this diagram to code, so it's going to be very easy for you to understand the whole process.

Alright, let's get started.

First step: let's go to the Laravel website (laravel.com), then go to documentation and make sure you are in the installation section. Scroll down, we have to copy this code to install Laravel on our computer by using Composer. Then let's go to drive C, then to XAMPP, then to `htdocs`. Press shift and right-click over here, click on "Open PowerShell here", paste the code. The example app name is given; you can remove it and name it whatever you want, but in this case I'm going to name it `app-crud`. Laravel will be downloaded and installed on our computer. After the installation is done, you can close the PowerShell and you will see the `app-crud` folder over here. You can drag and drop these folders to Visual Studio Code to open the project with Visual Studio Code.

```bash
composer create-project laravel/laravel app-crud
```

You will get something like this. Then let's go to the terminal, new terminal, type `php artisan serve` to run the Laravel application, hit enter, and you will get a URL. Copy that URL and paste it on your web browser, hit enter; you will see our application is running.

Next step: we are going to create a database for our application. Let's go to phpMyAdmin – go to `localhost/phpmyadmin` or you can go to XAMPP and just click Admin. Let's click "New" over here. I'm going to name the database the same as the application name, so I name it `app-crud`. Click on "Create". So we have the application name over here; we can copy it or remember it. Then we go to our project and open the `.env` file. If you have set a password for your database, you have to set it here; for me I haven't set any password, so I'm going to leave that empty. The database name you have to change from `laravel` to `app-crud`. Save it.

To check if our application can connect to the database, we can run `php artisan migrate`. Let's create a new terminal. You can have two terminals: the first one is `php artisan serve` which is used to run our application, and this one we can execute Laravel commands. For example, I'm going to check if our application is connected to database, so I type `php artisan migrate` and hit enter. If the migration is successfully done like this, that means our application can connect to the database. If you go to the database, you will see many tables have been created – these tables are default tables for Laravel.

The next step: we are going to create a table for our application. In Laravel, we don't create a table from phpMyAdmin; instead we use migration files to generate a table for us. If you go back to Laravel documentation and search for "database migration", and then go to "generating migrations" – this is how you create a table in Laravel. Let me show you: if you take a look at the Laravel MVC architecture, we are in this step – create database. Let's go back to our application. We are going to use this command to create a table for us. You can copy the command; the name of the migration file we will use to generate a table. We can remove the default and name it like `create_products_table`. Hit enter.

```bash
php artisan make:migration create_products_table
```

If you go to `database/migrations`, you will see the `create_products_table` file has been created. This is how you put columns in the table. If you want a column to contain a string, you can use `$table->string('column_name')`. For example, I will put `name`. If you want to create another column, you can use `$table->integer('qty')` for whole numbers. If you want a column to have long text, you can use `$table->text('description')`. If you want a decimal, you can use `$table->decimal('price', 8, 2)`. Where can I get these column types? From the documentation: scroll down to "Available Column Types" – this is the type of columns you can use in Laravel. Okay, let's go back to the code. After you have prepared the columns, the next command to generate the table is `php artisan migrate`. Hit enter. If we run the migration file and create the table for us, you see it's done. If you go back to our database and refresh, you will see the `products` table has been created. So far we have learned how to create a table in Laravel. If you want to create other tables, you just do the same steps: start with creating a migration file, put the columns, and then type `php artisan migrate` to generate the table. It's so simple.

Let's go back to our MVC architecture. We already have a database and a table in the database, so the next step is to create a model for products. We are going to this step. Let's create a model in Laravel. When you create a model, you also use a command. If you want to know how, go to documentation, go to Eloquent, and then "Getting Started" – scroll down and you will see how to generate a model class. We can copy this command or type it directly on the command line. I like to copy and paste because it saves time.

```bash
php artisan make:model Product
```

We are going to name the model related to the table name; we are going to name it `Product` – it must be singular. Hit enter. If you go to `app/Models`, you will see the `Product` model has been created. We are going to learn how to manage the product table. In the model, you declare `protected $fillable` equal to an array of fillable fields. We are going to put the column names that we want the user to input into the database. For example, in the `products` table we have columns like `name`, `qty`, `price`, and `description` – `id` is auto-generated and `timestamps` are auto-generated as well. So in `$fillable` we put: `name`, `qty`, `price`, `description`.

```php
protected $fillable = ['name', 'qty', 'price', 'description'];
```

Make sure these columns match the columns in the table. We have the model now.

Let's go back to our slides: the next step is to create a controller. Let's create a controller for this product. We are going to use the command line to create a controller as well. Let's go back and search for "controller" in the documentation – it's under "Controllers" and "Basic Controllers". This is how you generate a controller. Copy that command and paste it, and we can name it `ProductController` (starts with uppercase, and "Controller" is uppercase as well). Hit enter.

```bash
php artisan make:controller ProductController
```

We have the controller now. If we go to `app/Http/Controllers`, you will see `ProductController` has been created. We have the controller file.

In our MVC architecture, we see that the route interacts with the controller and the view also interacts with the controller. We are going to create a view first, and then we are going to create routes. To create a view, go to `resources/views`. Let's create a folder named `products`. Then let's create `index.blade.php`. So we have our first view – `index.blade.php`. We can generate HTML and put an `<h1>` with "Products" and a `<div>` with an index message.

We are going to create a route. How to create a route for this page? We go to `routes/web.php`. Let's create our first route together. We put `Route::get()` with the URL, for example `/products`, and then we specify the controller – `ProductController`. We copy the class name and put it, and we also need to specify the controller method, e.g., `index`. We name the route, for example `product.index`.

```php
Route::get('/products', [ProductController::class, 'index'])->name('product.index');
```

Next step: we are going to create a function in the controller. The function should be `public function index()`. So in `ProductController`, we add that. Inside, we return a view: `return view('products.index');`. In the route, we also need to import the controller; we can add `use App\Http\Controllers\ProductController;` at the top. Let's go back to the web browser and try our first route – `/products`. We see the products index page.

We have successfully created the index page. Next step: let's create a create page to create data into the database. We go to routes and copy the previous route, then change the URL to `/products/create`, the method to `get`, the controller method to `create`, and name it `product.create`. In `ProductController`, add `public function create()` and return the view `products.create`. We haven't created that view yet. Go to `resources/views/products/` and create `create.blade.php`. Generate HTML with an `<h1>` "Create a Product". Then we create a form because we want to insert data into the database. In the form, we set `method="POST"` and we'll leave the action empty for now. Add inputs for name, qty, price, description, and a submit button.

Now we need a route to handle the form submission. In `web.php`, we create another route: `Route::post('/products', [ProductController::class, 'store'])->name('product.store');`. In the controller, add `public function store(Request $request)`. For now, we can dump the request data to see it. In the create view, we need to set the form action using the route helper: `action="{{ route('product.store') }}"` and also add `@csrf` for security. When we submit, we see the request data.

Now let's do some simple validation before storing data into the database. In the `store` method, we can use `$request->validate([...])`. We want to validate name, qty, price, description. For price, we can use `numeric` and `decimal:0,2` to allow whole numbers or two decimals. Then we store the data using the Product model. We need to import the model: `use App\Models\Product;`. Then we create a new product: `Product::create($validatedData);` and redirect to the index page with a success message: `return redirect()->route('product.index')->with('success', 'Product created successfully.');`.

We test and save a product. If there are validation errors, we can show them in the view using `@if ($errors->any())` and loop through them. We adjust the validation rule for decimal: `'price' => 'required|numeric|decimal:0,2'` and ensure the description is nullable. After fixing, products are saved correctly.

Next, we need to display all products on the index page. In the `index` method, we fetch all products: `$products = Product::all();` and pass them to the view: `return view('products.index', compact('products'));`. In the view, we loop through the products and display them in a table.

Now we create the edit functionality. We start by adding an "Edit" link for each product in the table. We need a route for the edit page: `Route::get('/products/{product}/edit', [ProductController::class, 'edit'])->name('product.edit');`. In the controller, add `public function edit(Product $product)` and return the edit view with the product data. We create `edit.blade.php` similar to create, but pre-filled with the product's data. The form action will be for updating, which we'll define later.

For updating, we need a route that uses the `PUT` method: `Route::put('/products/{product}', [ProductController::class, 'update'])->name('product.update');`. In the controller, add `public function update(Request $request, Product $product)`. Validate the data, then call `$product->update($validatedData);` and redirect with a success message. In the edit view, we set the form method to `POST` and use `@method('PUT')` to spoof the PUT request. We also set the action to `route('product.update', $product)`.

We test editing and updating. It works, and we display success messages using session flash.

Finally, we implement delete functionality. In the index view, we add a delete button inside a form for each product. The form should use `POST` with `@method('DELETE')` and `@csrf`, and the action should be `route('product.destroy', $product)`. We need a delete route: `Route::delete('/products/{product}', [ProductController::class, 'destroy'])->name('product.destroy');`. In the controller, add `public function destroy(Product $product)` and call `$product->delete();` then redirect with a success message.

We also add a link to the create page from the index page: `<a href="{{ route('product.create') }}">Create Product</a>`.

That covers all CRUD operations. If you like this video, don't forget to click Like, Subscribe, and comment down below.
