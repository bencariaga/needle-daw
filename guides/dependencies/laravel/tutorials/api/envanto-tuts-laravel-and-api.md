# By Envanto Tuts

Building a RESTful API can be a daunting task because there are a lot of things that you need to consider. For one, you need a suitable framework that is both powerful and flexible, but it also needs to provide built-in tools to help you be more productive so that you can go from development to deployment in a relatively short amount of time. And Laravel has got you covered.

Hi, I am Jeremy McPeak with Tuts+ and I invite you to join me so that I can teach you how to build a RESTful API using Laravel. We'll start from scratch by defining our data models and seeding our database with test data. We'll then dive right into developing our API by handling basic `GET` requests, and you'll learn how to transform the data from the database into a consistent and conventional JSON format. You'll then learn how to build a flexible and reusable filter syntax so that end users can easily query and filter data. From there, you'll learn how to handle and validate manipulative requests such as `POST`, `PUT`, and `PATCH`. We'll also discuss how to implement a bulk insert feature so that end users can quickly insert multiple entities with a single request. We'll then look at how to protect your API endpoints with Laravel Sanctum and how you can use its token capability feature to not only authenticate requests but also authorize them for specific tasks.

We have a lot of ground to cover, so let's get started.

Of course, the first thing that we need to do is make sure that you have everything that you need to follow along, and the list is relatively short, but there's a variety of ways that you can obtain and set all of these things up. You need PHP, you need an HTTP server, some kind of database (preferably SQL or something compatible), and then you of course need Laravel.

Now, the one solution that's going to give you everything is a Laravel Docker image. If you're not familiar with Docker, it is a virtualized environment; it's not a virtual machine, it is a virtual operating system (which I know kind of sounds like I'm splitting hairs, but there is a technical difference). Docker is for creating what are called containers so that you can run applications regardless of hardware and host operating system, and that's all it is. A virtual machine is for setting up CPU, RAM, all of that other stuff, but that's getting off into the weeds.

If you go to laravel.com, click on the documentation, and then click on your first Laravel project, it's going to kind of walk you through the process of setting all of that up regardless of what operating system you're on—macOS, Windows, or Linux—this is an option for you. However, for Windows it's a little bit more involved because you have to install Windows Subsystem for Linux version 2 and enable that and get all of that set up, but that is an option.

And when it comes to development environments, I'm all for virtualization because it completely separates your development environment from your main machine. However, this particular machine has some technical issues which prevent me from using Docker, so instead I'm going to use something called XAMPP. This is an all-in-one solution that has everything but Laravel. So this will give you PHP, it gives you Apache, MariaDB (which is a MySQL clone), and Perl. One of the things that I really like about this is that there's no configuration, and so by downloading and installing XAMPP, you get everything installed and configured. And that is a very nice thing because if you install everything manually, you have to configure everything manually. But that's not it—you also get a nice little control panel application so that you can turn these services on and off at will. And of course, using something like XAMPP gives you a little bit more than just what it says on the screen here—there are other tools that are built in that allow you to work with a database, like phpMyAdmin and a few other tools. So this is a very nice little thing to have.

Now, if you're going to take this route, or if you are going to install and configure everything manually, then you will need to install Laravel, and we do so using Composer. The website is getcomposer.org and basically it is a very easy thing to get set up on your system. Then from there, you just need to go to the command line and type this out:

```bash
composer global require laravel/installer
```

This is going to download and install the Laravel installer so that you can create new projects on the fly using the `laravel` command. And to do that, simply type:

```bash
laravel new laravel-api
```

We'll call this `laravel-api`. This will take a few moments to finish creating our project, but when it's done, we can start configuring our project to interact with our database.

The installer creates a new directory with the name of your project, so the first thing you want to do is `cd` into that new directory and we'll go ahead and fire up the code editor because we need to modify the environment file that contains the information about the database. Now in my case, everything is already set up because my system uses all of the defaults. If you are using something like XAMPP or some other kind of all-in-one tool, then chances are you won't need to change anything either. If you manually set up your environment, then you might need to visit this file and make some changes. If you're using the Docker image, then I think everything is already done for you, so you don't have to do anything.

Now in my case, I need to create this database. We can change the name of the database if we want, but I typically name the databases the same as my project—that just makes things a little bit easier for my brain to process. So you can name your database whatever you want, but do be sure that your connection information is correct. For me it is, so all I need to do is go to my XAMPP control panel, I need to start up the MySQL database (which is actually a MariaDB database), but I'm going to go to the admin. Really this is the only thing that we need an administration tool to do. You could use the command line for the database if you wanted to take that approach; however, when it comes to working with databases, I prefer a graphical tool. So I'm going to use what is given to me by XAMPP, which is phpMyAdmin, and I am simply going to click on "New" here because this is for creating a new database. It shows you the databases that are already here; many of these are built-in system databases, so we don't want to do anything there. But as far as the database name, I'm going to use the name of the project—`laravel_api`—and create that. That is going to get this set up so that now whenever we use Artisan to make our migrations and stuff like that, it's going to connect to that database and everything is going to work.

So in the next lesson, we are going to do just that. We are going to create our models and our migrations for the data that we are going to be working with as we build this RESTful API.

In this lesson, we are going to do much more than just create our models. We are going to create the migrations, the factories, the seeders, as well as the controllers. And of course, that sounds like a whole lot of work, but some of that is going to be done by Artisan.

Now we are going to take a smaller piece of a much larger project, to where we are just working with a couple of types of data such as customers and invoices that we would issue for those customers.

So let's get started by using Artisan to make our model called `Customer`. We're going to use the `--all` flag. This is going to create well just about everything that we need to work with this type of data, and then we will do the same thing for the `Invoice` as well.

```bash
php artisan make:model Customer --all
php artisan make:model Invoice --all
```

The relationship between these two types of data is going to be a one‑to‑many: one customer can have many invoices.

So the first thing I want to do is go ahead and open up our models so that we can make that relationship. Let's go to `app/Models/Customer` and we are going to add in our `hasMany` relationship. This will be just a method called `invoices` where we will return the `hasMany` and we want to specify the `Invoice` class.

```php
// app/Models/Customer.php

public function invoices()
{
    return $this->hasMany(Invoice::class);
}
```

And then for the `Invoice` class, we will have just the inverse relationship. So really let's just copy this so that we can paste it inside of `Invoice` and then make the necessary changes. If the inverse of a `hasMany` is a `belongsTo`, our class is of course going to be the `Customer` class and the name of our method will be simply `customer`.

```php
// app/Models/Invoice.php

public function customer()
{
    return $this->belongsTo(Customer::class);
}
```

That's all we are going to do with the model classes for now. We're going to focus more on the migrations and everything else as far as populating the database.

So let's go to the `database/migrations` folder and open up the `create_customers_table` migration. In a real application, there is a ton of information related to an individual customer, and I don't think we need to have everything, but I want a lot of data to just work with. So we're going to have quite a few columns here.

The first is going to be the name of the customer, and then we're going to follow that up with the customer type. Now the idea behind the type is that the customer could be an individual or it could be a business. So this is just going to be a column that will typically just have one character—`I` for individual and `B` for business. And of course we would need some kind of email in order to contact whoever it is that we interact with, and then it would be helpful to have the address, city, state, and postal code. So let's go ahead and get all of that set up.

```php
// database/migrations/..._create_customers_table.php

Schema::create('customers', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->string('type', 1); // I or B
    $table->string('email');
    $table->string('address');
    $table->string('city');
    $table->string('state');
    $table->string('postal_code');
    $table->timestamps();
});
```

That's all that we are going to include with our customers table. Now of course we could add a whole lot more, but this is going to be just fine.

So now let's go to the invoice migration and let's start defining this table. Now the very first thing that we need other than the ID is the foreign key for the `customer_id`. But then it would also be useful to have the amount of the invoice, and let's just keep that as an integer—ideally we would have more precision here, but for the most part, as long as we have a numeric value that's really all that we care about as far as our development is concerned. And then we will have a status which is going to be a string. This is going to be somewhat similar to the type of our customer in that it will typically just contain one character, but let's say that we could have `B` meaning that we have gone ahead and billed the customer for this invoice; we will have `P` signifying that the customer paid the invoice; and then there will be a `V` because sometimes mistakes are made and we need to void that invoice.

Now it would be useful to have some information about the status, like if it is billed then we would have a billed date, and if it is paid then we would have a paid date. Now both of these of course need to be datetime, so let's go ahead and specify that. But an invoice might not be paid, in which case paid date kind of needs to be null, so let's mark this as nullable. And then we will keep our timestamps.

```php
// database/migrations/..._create_invoices_table.php

Schema::create('invoices', function (Blueprint $table) {
    $table->id();
    $table->foreignId('customer_id')->constrained();
    $table->integer('amount');
    $table->string('status', 1); // B, P, V
    $table->dateTime('billed_date');
    $table->dateTime('paid_date')->nullable();
    $table->timestamps();
});
```

And of course there's also a whole lot more information that we can supply with an invoice, and ideally we would have another table that would list all of the line items of that invoice, but we're not going to do that at least for right now.

But of course having tables isn't enough; we need some data to work with. So let's work on our factories.

Let's open up our `CustomerFactory` first. As far as the definition, let's start with the name. Now names are going to be—well, they don't have to necessarily be unique, but it doesn't make sense to have a personal name for a company or a company's name for an individual. So really what we need to do first of all is get the type that the customer that is going to be created is going to be, and we can use Faker to do that. So we will use the `randomElement` method and our array is going to have simply `I` and `B` of course for individual and for business. And then from there we can determine what the name of this particular customer is going to be. So if the type is equal to an `I` then we want to use the `name` method from Faker because that is going to give us an individual person's name; otherwise we have a business, in which case we want to use the `company` method to give us a company name. And then we can use that value for the name, and then we have the type, so we'll go ahead and set that value as well. And then for the email it doesn't matter there—I mean, ideally the email would be somewhat related to the company if this is some kind of business, but we'll just use Faker to give us an email. And then for address, city, and state, we will use Faker's methods to provide those values.

```php
// database/factories/CustomerFactory.php

public function definition()
{
    $type = $this->faker->randomElement(['I', 'B']);
    $name = $type === 'I' ? $this->faker->name() : $this->faker->company();

    return [
        'name' => $name,
        'type' => $type,
        'email' => $this->faker->email(),
        'address' => $this->faker->streetAddress(),
        'city' => $this->faker->city(),
        'state' => $this->faker->state(),
        'postal_code' => $this->faker->postcode(),
    ];
}
```

With our `CustomerFactory` defined, let's hop on over to the `InvoiceFactory`. The first thing we will set is the `customer_id`. Now one thing that we can do here is to specify that this `customer_id` is going to come from the `CustomerFactory`, in which case we need to import that model class.

```php
// database/factories/InvoiceFactory.php

public function definition()
{
    return [
        'customer_id' => Customer::factory(),
        'amount' => $this->faker->numberBetween(100, 20000),
        'status' => $this->faker->randomElement(['B', 'P', 'V']),
        'billed_date' => $this->faker->dateTimeThisDecade(),
        'paid_date' => $this->faker->optional()->dateTimeThisDecade(),
    ];
}
```

And then for the amount, all we need is some numeric value, and it would be useful to have something that is not zero and not negative, so we're going to use Faker to give us a number between—let's say 100 and 20,000. Man, I would like to be able to invoice for that much. And then we need the status. Now the status can be one of three values: it can be `B`, `P`, or `V`. And really the next two fields, the billed date and the paid date, depend upon this status. So let's kind of do the same thing where we are going to go ahead and get the status where we will use Faker to once again give us a random element from an array that contains our statuses—so we have `B`, we have `P`, and then we have `V`. And then for the billed date, really it doesn't matter what it is because we will always have a billed date, so we will go ahead and use Faker to give us a datetime value that is going to be sometime this decade. I mean, really the dates don't matter; this is just test data to work with. However, we do want something that is a little bit realistic. Now one thing that we probably should do is get this billed date and then base the paid date off of that if the status is indeed paid. So we do need to check that here, and if it is paid then we want a paid date, but you know, let's just do this: once again we will call the `dateTimeThisDecade` method, and if it is not paid then the value is going to be `null`.

Now that we have our factories, we can use them to seed our database.

So let's close our factories, let's go to the `database/seeders` folder and let's open up `CustomerSeeder` and `InvoiceSeeder`—and really the `DatabaseSeeder` as well, because we will need that too. And now that I think about it, I don't really think we need the `InvoiceSeeder` because we can create everything from our `CustomerSeeder`. This is exactly what we can do:

```php
// database/seeders/CustomerSeeder.php

public function run()
{
    // 25 customers with 25 invoices each
    Customer::factory(25)->hasInvoices(25)->create();

    // 100 customers with 5 invoices each
    Customer::factory(100)->hasInvoices(5)->create();

    // 100 customers with 3 invoices each
    Customer::factory(100)->hasInvoices(3)->create();

    // 5 customers with no invoices
    Customer::factory(5)->create();
}
```

Let's first of all use our factory method and let's say that we want at least 25 customers that have 10 invoices each. I mean, we could be just lazy and say that we have 100 customers they each have 10 invoices, but let's not do that—let's have a different number of invoices for some of our customers.

So we're going to use our factory, we're going to create 25 customers each of them will have 25 invoices, and we will create that. So let's just copy and paste so that then we can have 100 customers that each have five invoices. Then we can create another 100 customers that have three invoices. And then finally, let's create some customers that have no invoices, and let's make this a small amount—five customers will not have any invoices and they will just be in our system.

With that in place, we can go to our `DatabaseSeeder` and inside of the `run` method we are going to call the `CustomerSeeder`:

```php
// database/seeders/DatabaseSeeder.php

public function run()
{
    $this->call(CustomerSeeder::class);
}
```

And there we go. So now we should be able to go back to the command line and we will use Artisan to migrate—let's use `migrate:fresh` and we also want to seed the database.

```bash
php artisan migrate:fresh --seed
```

If we typed everything correctly—which of course we didn't—we might get errors. For instance, we might see that we cannot find the `Customer` inside of the `CustomerSeeder` because we need to import it. So let's make sure we add `use App\Models\Customer;` at the top.

Another error might be that we used `fake` instead of `Faker`—so let's check the customer factory and change `fake` to `faker`. And also ensure that the column names are correct; for example, we might have typed `billed_date` incorrectly.

After fixing those, we can run the seed again and finally everything works. We have our data in the database, so we can start developing our API.

In the next lesson, we will look at versioning our API.

APIs are software. They are a specialized kind of software, but ultimately they are software. We write them, we release them, we fix bugs, and then we decide to add new features so that we can release a new version. However, our users are developers; they are using our APIs in their applications, and anything that we change could break their applications. So unlike conventional applications, we need to version our APIs so that as we release new versions, our old versions are still there, they're functioning, and developers who are using those old versions can opt into the new features in the new versions or they can continue to use the older versions. So unfortunately, this means that we have to not only keep track of all of the different versions, but we have to keep them inside of our project. But that's just the nature of developing an API.

One of the easiest ways to do this is to segregate the different pieces that we need for different versions. The controllers are really the most important because those are what are handling the requests. So this is what I typically do: inside of the `app/Http/Controllers` folder, I will create a new folder simply called `Api`. The idea being that this is a folder where all of the API controllers live. This is especially useful if you have a project that is both a typical web application that is serving HTML but you also have an API that you need to provide as well. And then inside of the `Api` folder, this is where I would have the version folders. So this is our first version, so we're just going to call it `V1` and then we will put inside of there the controllers that we need, such as the `CustomerController` and the `InvoiceController`. So let's go ahead and let's move those there. And of course, we need to do more than just isolate these files; we need to change their namespaces, otherwise we're going to run into naming collisions.

So now the namespaces for the customer and invoice controllers are `App\Http\Controllers\Api\V1`, and we need to make that change on both of those. So let's just copy and paste. But this is also going to change the controller class that we are extending; we need to import that controller, so that's easy enough to do—we'll just import `App\Http\Controllers\Controller`. And of course, we need that in both of those files. So any controller that we are going to add to our API will need to make those changes.

And let's go ahead and at least implement the `CustomerController`'s `index` method so that we would then simply return all of the customers that we have in the database.

Now we could take this a step further and we could also version our models because we could make changes to the database; however, those changes are typically adding new columns as opposed to changing the columns that are already there, so from that aspect, versioning your models is a little less common—actually it's a lot less common—but you could take the same approach.

Now of course we need to set up the routes for these controllers. So let's go to the `routes/api.php` file. This is where we define the routes for our APIs, and we want to include the version in the URL itself because every version should have a unique URL. If you define a route inside of the API file, then your URL begins with `/api`; we would want then our version `/v1` or `/v2` or whatever, and then our endpoints such as `/customers` or `/invoices` or things like that.

One of the easiest ways to do this is to use a group, and there are several options that we can apply here. The first is going to be the `prefix` and we can simply set the prefix to whatever version that we need. So this is the first version, so the prefix will be `v1`—that is going to append to the already existing prefix of `api`, so we will have `/api/v1`. But we can also make our lives a little bit easier by also specifying the `namespace` because all of our controllers reside within the same namespace, and that is simply going to be `App\Http\Controllers\Api\V1`. And then from there we just need to define our routes. Now we essentially have resource controllers; however, these are a little bit different because they are for an API. We don't really need the `create` or `edit` endpoints, so we can use the `apiResource` method. It essentially gives us the same thing but it omits the `create` and `edit` endpoints. So then we can specify our endpoints: we have `customers` and we would want to say that that is our `CustomerController`, and then we will essentially do the same thing for our invoices except we of course want the URL to be `invoices` and the controller is `InvoiceController`.

```php
// routes/api.php

Route::prefix('v1')->namespace('App\Http\Controllers\Api\V1')->group(function () {
    Route::apiResource('customers', CustomerController::class);
    Route::apiResource('invoices', InvoiceController::class);
});
```

With that in place, we should be able to go to the browser and at least hit the index route on our customer controller. You of course need your application up and running, and I'm using Firefox because when it receives a JSON response, it will automatically parse it into something that is halfway readable—well, it's more than halfway readable, it's very readable. So our URL is going to be `/api/v1/customers` and we should see the output.

As you'll notice, this JSON payload looks pretty good, except when you get to the fields like `postal_code`, `created_at`, and `updated_at`—instead of using underscores, we would like to use camelCase because that is the convention for the JSON format. And we want to follow the conventions of whatever language or format that we are using. So in the next lesson, we are going to look at doing just that, as well as filtering the results because we don't need to supply everything such as the timestamps.

We ended the previous lesson with code that actually works, and there's a lot to say about code that works because it's a lot better than code that doesn't. And all we are doing is returning all of the records from the customers table whenever we go to the customers endpoint. There are some things that I want to change about that, like for example the `postal_code` property. Now for PHP and MySQL, that's perfectly fine because that is the convention especially for MySQL columns. However, now we are talking about JSON and the convention in JSON is to use camelCase, and anyone using our API is going to expect camelCase, so we kind of need to address that.

Something else that I want to do is remove the `created_at` and `updated_at` fields. Now later on we're going to add authentication, and I think for authenticated users that would be perfectly fine that we could provide that information, but for just normal users that are not authenticated, they don't need to see that. So I want to hide that from a typical response. So that's two things that I want to do.

We could approach these two things in a variety of different ways, but Laravel gives us something called a **resource** that allows us to transform an Eloquent model into a JSON response, and we have complete control over that transformation.

So let's create a resource. We'll do so with Artisan. The command is simply `make:resource` and then we give it a name. In this case, that's for our customer, and we'll just call it `CustomerResource`. But before you hit Enter, we need to think about versioning because this is something that is going to directly affect our users—this is the JSON response and that can change over time—so we want to version this as well. So we can say `V1/CustomerResource` and that's perfectly fine.

```bash
php artisan make:resource V1/CustomerResource
```

Artisan is going to create a new resource class that is going to be inside of the `app/Http/Resources` folder—that just popped in there—inside of `V1` and then `CustomerResource`. The namespace is automatically set how we need it to as well.

So before we start changing this, what I want to do is implement our `show` method because that is going to give us a much easier way of showing how this is going to work.

Inside the `show` method of `CustomerController`, all we are going to do for right now is return that customer:

```php
// app/Http/Controllers/Api/V1/CustomerController.php

public function show($id)
{
    $customer = Customer::findOrFail($id);
    return $customer;
}
```

If we go to `/api/v1/customers/1`, that should give us just a single customer. But we're going to modify this output by using this resource class. All we need to do here is return an array where the keys are the property names that we want in the JSON response, and then we just provide the value for those properties.

```php
// app/Http/Resources/V1/CustomerResource.php

public function toArray($request)
{
    return [
        'id' => $this->id,
        'name' => $this->name,
        'type' => $this->type,
        'email' => $this->email,
        'address' => $this->address,
        'city' => $this->city,
        'state' => $this->state,
        'postalCode' => $this->postal_code,
    ];
}
```

For example, if all we wanted to do is return the ID, we could do that very easily by just specifying `id` and giving it the value of `$this->id`. And as far as the syntax for getting those values, it's just like using our model class.

So we could save this and we could use it inside of our customer controller. The first thing we need to do is import this resource:

```php
use App\Http\Resources\V1\CustomerResource;
```

And then we are going to use this class inside of our `show` method and we are going to create a new instance of this and we will pass in the customer object as the argument to the constructor.

```php
public function show($id)
{
    $customer = Customer::findOrFail($id);
    return new CustomerResource($customer);
}
```

With that simple change, we can go back and refresh, and we are going to see just the ID. Now the overall structure changed—we see that we have this `data` key and that's part of using a resource. Now we could change that if we wanted, but personally I like that, so we're going to leave that alone.

So of course we want to provide more information, which means that we have to go back to our `CustomerResource` and we have to specify all of the keys that we want to expose. For the most part it's going to be a straight up one‑to‑one: `id` is going to be the `id`, `name` is going to be the `name`, `type` is going to be the `type`, and so on. But then we get to the `postal_code`—this is where we will use our camelCase: `postalCode` and then we will specify the `postal_code` from our model as the value. And there we go.

If we go back and refresh we see those values, and if we look at `postalCode` then we can see that that is camelCase, and of course the timestamp fields are not there because we explicitly left them off inside of our `CustomerResource`.

With that in place, let's go back to our `index` method and we are still going to get that same response to where we see everything, and we want to use our `CustomerResource` to filter down each individual object in the JSON. The way that we can do that is by creating another resource, except in this case we're going to call it `CustomerCollection`—this is still going to be a resource but it's going to be slightly different; it is specifically for working with a collection of things.

```bash
php artisan make:resource V1/CustomerCollection
```

If we open up `CustomerCollection`, we see kind of the same thing, and we can actually just leave this alone. So that inside of our controller we of course need to import this, but whenever we have our `CustomerCollection`, we will use that almost exactly like we used our `CustomerResource`—we are going to `new` up the `CustomerCollection` and then we will pass in the collection that we want to transform, which is going to be all of the records from our `Customer` model.

```php
// app/Http/Controllers/Api/V1/CustomerController.php

public function index()
{
    $customers = Customer::all();
    return new CustomerCollection($customers);
}
```

If we go back to the browser and refresh, we are going to see the new JSON format. Once again we have this `data` that's going to contain all of the data, but the data itself has been transformed—we can see the camelCase for `postalCode` and of course the timestamps are not there.

So how does all of that work then? Because we did not specify the `CustomerResource`; we just specified `CustomerCollection`. Well, it's kind of all magic—it's going to assume that there is a `CustomerResource` and it's going to use that to transform each and every record so that we get the payload that we want.

One of the beautiful things about this is that especially for our index, we don't want to return just all—it would be nice if we would paginate it. So if we call `paginate()`, it's going to automatically provide all of the information that our users are going to need to retrieve pages of that information.

```php
public function index()
{
    $customers = Customer::paginate(15);
    return new CustomerCollection($customers);
}
```

Let's go back to the browser and refresh. The overall structure is slightly different: we still have our `data`, but notice that we only have 15 items within the data, then we have the `links` that a client can use to navigate to the first page, the last page, and the next page, and then there's some metadata about the information in this particular page. So of course, if we change this to where we want page number 10, then we are going to get the data for page 10.

And we of course want to essentially do the same thing for our invoices, even though we don't have anything set up as far as the controller is concerned. But we can go ahead and create those resources so that first we will have the `InvoiceResource` and then we want an `InvoiceCollection`.

```bash
php artisan make:resource V1/InvoiceResource
php artisan make:resource V1/InvoiceCollection
```

This one is really important because the invoice had the `billed_date` and the `paid_date`, and those of course had underscores. So if we open up the `InvoiceResource`, we can change the `toArray` method to specify the properties or the fields that we want to expose and how we want to expose them.

```php
// app/Http/Resources/V1/InvoiceResource.php

public function toArray($request)
{
    return [
        'id' => $this->id,
        'customerId' => $this->customer_id,
        'amount' => $this->amount,
        'status' => $this->status,
        'billedDate' => $this->billed_date,
        'paidDate' => $this->paid_date,
    ];
}
```

And then we just need to implement that inside of the `InvoiceController`. And of course the first thing we need to do is import those classes.

```php
// app/Http/Controllers/Api/V1/InvoiceController.php

use App\Http\Resources\V1\InvoiceResource;
use App\Http\Resources\V1\InvoiceCollection;

public function index()
{
    $invoices = Invoice::paginate(15);
    return new InvoiceCollection($invoices);
}

public function show($id)
{
    $invoice = Invoice::findOrFail($id);
    return new InvoiceResource($invoice);
}
```

Let's just very briefly check that out, make sure everything is working okay. So if we go to `/api/v1/invoices`, we should see our data for the invoices as well as the links and metadata. We do—if we visit the page, well let's look at the format—we should see everything in camelCase; we do: `billedDate` and `paidDate` are camelCase. And of course if we go to an individual invoice, we will see the same format.

So now that we have the basics working, we need to start focusing on retrieving dynamic data such as querying and sorting, and we will start looking at that in the next lesson.

One of the reasons why we have web APIs is to provide access to data, and if you're going to provide access to data, you also need to provide the ability to filter that data because who wants to try to find a needle in this haystack? I don't. Now you could say that we also need to provide search because search is different from filtering, however over the many years of writing software I've come to find that I really don't need searching when it comes to an API—there's been a few times I needed that functionality, but for the most part filtering worked just fine.

So then the question becomes: how are we going to do this? Because if you do any kind of research on API design, you're going to find a ton of different options and opinions, but this is what I've settled on. First of all, we only want to filter things that handle `GET` requests and only those `GET` requests that return a collection—that makes sense. So for our case it's going to be customers and invoices. We also want something that is going to be reusable so that we don't have to write a lot of code repeatedly for the same functionality, because as our API grows we want to provide filtering wherever it makes sense to.

But now comes time to the syntax of the query string because there's a lot of different opinions, but what I've settled on for APIs written with Laravel is something like this: we'll first begin with whatever field that we want to filter on. So let's say that we want to filter based upon the `postal_code`—and I know that this isn't a great comparison, but we only want the customers that have a postal code greater than—well what amounts to be 30,000. Postal codes are strings; they are typically five digits long at least in the US, but they could be longer and a lot of times they contain a dash, so yes this is not a very good comparison, but just run with me here because Laravel will take this and turn it into an array automatically—there's no parsing that we have to do, Laravel just does it automatically—whereas if we used something like colons where we would have `postal_code` then we would have the operator and then the value, we would have to parse that out. And you might like to parse strings—I don't. So this is what we are going to go with.

And since this can be a fairly complex type of thing, I'm going to write the code that I—well not necessarily that I want to use, but what we're going to start with—and then we will massage it into something that will be much better to use.

The first thing we are going to do is add the `Request` parameter to our `index` method because we want to take this request and pass it onto whatever is going to build whatever we need for filtering. So we'll create a new folder inside of `app` and let's just call it `Services`. And since this is something that could be different based upon the different version of the API, we need to version it—so we'll have `V1` and then inside of here we will have a new file, we'll call it `CustomerQuery`.

```php
// app/Services/V1/CustomerQuery.php

namespace App\Services\V1;

use Illuminate\Http\Request;

class CustomerQuery
{
    protected $allowedParms = [
        'name' => ['eq'],
        'type' => ['eq'],
        'email' => ['eq'],
        'address' => ['eq'],
        'city' => ['eq'],
        'state' => ['eq'],
        'postalCode' => ['eq', 'gt', 'lt'],
    ];

    protected $columnMap = [
        'postalCode' => 'postal_code',
    ];

    protected $operatorMap = [
        'eq' => '=',
        'lt' => '<',
        'gt' => '>',
        // etc.
    ];

    public function transform(Request $request)
    {
        $eloQuery = [];

        foreach ($this->allowedParms as $parm => $operators) {
            $query = $request->query($parm);
            if (!isset($query)) {
                continue;
            }

            $column = $this->columnMap[$parm] ?? $parm;

            foreach ($operators as $operator) {
                if (isset($query[$operator])) {
                    $eloQuery[] = [$column, $this->operatorMap[$operator], $query[$operator]];
                }
            }
        }

        return $eloQuery;
    }
}
```

And then in our `CustomerController` we will use this class:

```php
// app/Http/Controllers/Api/V1/CustomerController.php

use App\Services\V1\CustomerQuery;

public function index(Request $request)
{
    $filter = new CustomerQuery();
    $filterItems = $filter->transform($request);

    if (count($filterItems) == 0) {
        $customers = Customer::paginate(15);
    } else {
        $customers = Customer::where($filterItems)->paginate(15);
    }

    return new CustomerCollection($customers);
}
```

Let's test this. First we refresh the basic index to make sure we didn't break anything—it works. Now let's do some filtering. Let's filter based upon `postalCode` greater than 30000:

`/api/v1/customers?postalCode[gt]=30000`

And we see the results. Then we can add another filter: `type[eq]=I` to get only individuals.

It works, but there are a few things you might be screaming at me. First of all, we don't have the ability to do an `OR` filter—and that is correct. Unfortunately, the query string in a URL lends itself to only allow `AND` queries. So if you wanted to include an `OR`, there would need to be some way that we do that through the syntax of the query string, and frankly I don't have a good way of doing that. But that's also just the nature of URLs and query strings—it is implicitly an `AND` query, so there's that.

Second of all, this is not reusable at all, and you are correct. I mean, we could copy and paste, but really what we want to do is break this out into a base class so that we could then use that base class to implement a much smaller class for the invoices, and we will do that in the next lesson.

In the previous lesson we created a class so that we can filter the results of our customers endpoint, and it works rather well if I do say so myself. So we want to replicate the same functionality not just for the invoices endpoint but for any other endpoint that we would implement in the future. So really we want to extract all of the key functionality from this `CustomerQuery` class into a base class so that we can use that base class whenever we need to.

But first, I want to make a few changes. Instead of calling this `Services`, I want to rename this folder to `Filters` because we could make the argument that this is a kind of service class, but I think we would be better served if we keep all of the filters together and separate from everything else, especially as we implement more versions and things like that.

So there's a few changes I want to make: such as the namespace—instead of `Services` we'll have `Filters`. Let's change the name of this class as well to `CustomersFilter` that way we know that this is a filter for customers. Let's also change the name of the file so that that is apparent.

And so the idea is that this will extend—we can call this `ApiFilter`. Ideally `ApiFilter` will not be versioned; we'll start with that, and if later on we decide that we need to version this base class then we can do that.

```php
// app/Filters/ApiFilter.php

namespace App\Filters;

class ApiFilter
{
    protected $allowedParms = [];
    protected $columnMap = [];
    protected $operatorMap = [];

    public function transform(Request $request)
    {
        $eloQuery = [];

        foreach ($this->allowedParms as $parm => $operators) {
            $query = $request->query($parm);
            if (!isset($query)) {
                continue;
            }

            $column = $this->columnMap[$parm] ?? $parm;

            foreach ($operators as $operator) {
                if (isset($query[$operator])) {
                    $eloQuery[] = [$column, $this->operatorMap[$operator], $query[$operator]];
                }
            }
        }

        return $eloQuery;
    }
}
```

Then we update `CustomersFilter` to extend `ApiFilter`:

```php
// app/Filters/V1/CustomersFilter.php

namespace App\Filters\V1;

use App\Filters\ApiFilter;

class CustomersFilter extends ApiFilter
{
    protected $allowedParms = [
        'name' => ['eq'],
        'type' => ['eq'],
        'email' => ['eq'],
        'address' => ['eq'],
        'city' => ['eq'],
        'state' => ['eq'],
        'postalCode' => ['eq', 'gt', 'lt'],
    ];

    protected $columnMap = [
        'postalCode' => 'postal_code',
    ];

    protected $operatorMap = [
        'eq' => '=',
        'lt' => '<',
        'gt' => '>',
        // etc.
    ];
}
```

And then in the controller we use the new class:

```php
use App\Filters\V1\CustomersFilter;

public function index(Request $request)
{
    $filter = new CustomersFilter();
    $filterItems = $filter->transform($request);
    // etc.
}
```

We do the same for invoices: create `InvoicesFilter` extending `ApiFilter`, define the allowed parameters, column map, and operator map.

```php
// app/Filters/V1/InvoicesFilter.php

namespace App\Filters\V1;

use App\Filters\ApiFilter;

class InvoicesFilter extends ApiFilter
{
    protected $allowedParms = [
        'customerId' => ['eq'],
        'amount' => ['eq', 'lt', 'gt', 'lte', 'gte'],
        'status' => ['eq', 'ne'],
        'billedDate' => ['eq', 'lt', 'gt', 'lte', 'gte'],
        'paidDate' => ['eq', 'lt', 'gt', 'lte', 'gte'],
    ];

    protected $columnMap = [
        'customerId' => 'customer_id',
        'billedDate' => 'billed_date',
        'paidDate' => 'paid_date',
    ];

    protected $operatorMap = [
        'eq' => '=',
        'lt' => '<',
        'gt' => '>',
        'lte' => '<=',
        'gte' => '>=',
        'ne' => '!=',
    ];
}
```

Now in the `InvoiceController` we apply the filter similarly. Also, we should append the query string to the pagination links so that the filter is preserved when navigating pages.

```php
// In the controller after pagination
$invoices = Customer::where($filterItems)->paginate(15);
return new InvoiceCollection($invoices->appends($request->query()));
```

And we do the same for customers. This way the filter is maintained in the pagination links.

So now we have a reusable and versioned filtering system.

In the next lesson, we are going to implement the ability to include related data such as including invoices with our customers.

Sometimes it makes sense to include related data, like for example I think it makes sense to include the invoices whenever we request our customers, but we don't want to do that for every request; we want the client or the user to specify when they want that information. So we could do something very simple by having this `includeInvoices` query parameter—if it's true then of course we include it; if it's false or if it's not there, then we of course don't include the invoices.

There are many different ways that we can approach this type of functionality, but I want to caution you: it's very easy to get excited about implementing features, but it's very easy to over‑engineer your application and develop features that well they just aren't used. So if my experience has taught me anything, it is that build an application or build software with basic functionality and let the users tell you what features they want, because you could spend a lot of time implementing features that aren't used and then you end up with a bunch of code that's just cluttering up your code base and it's just a mess. So in this lesson we are going to take that approach—we're going to build the basic functionality of including the invoices or not including the invoices.

Let's go to our `CustomerController` and start implementing that feature.

```php
public function index(Request $request)
{
    $filter = new CustomersFilter();
    $filterItems = $filter->transform($request);

    $customers = Customer::where($filterItems);

    if ($request->query('includeInvoices')) {
        $customers = $customers->with('invoices');
    }

    $customers = $customers->paginate(15)->appends($request->query());

    return new CustomerCollection($customers);
}
```

But remember that the payload that is being sent in the response is actually being controlled by our `CustomerCollection` resource class, and by extension the `CustomerResource`, and we don't list the invoices there at all. So of course we want to include the invoices, but we only want to do that when we have that data displayed. Laravel makes it very easy to do that: we are simply going to use our `InvoiceResource` and we're going to call the `collection` method. Now this is going to essentially use the `InvoiceCollection` that we wrote, which is of course going to use the `InvoiceResource`. But what we're going to pass to this `collection` method is indeed the invoices, but we only want to do that when the invoices have been loaded. So we will use the `whenLoaded` method—and that's the magic behind this working.

```php
// app/Http/Resources/V1/CustomerResource.php

public function toArray($request)
{
    return [
        'id' => $this->id,
        'name' => $this->name,
        // ... other fields
        'invoices' => InvoiceResource::collection($this->whenLoaded('invoices')),
    ];
}
```

If we go back to the browser and add `?includeInvoices=true`, we now see the invoices for each customer. If we take out that query parameter, we only see the customers.

Now we want to implement that for the individual customer as well. In the `show` method, we can do a similar check:

```php
public function show(Request $request, $id)
{
    $customer = Customer::findOrFail($id);

    if ($request->query('includeInvoices')) {
        $customer->loadMissing('invoices');
    }

    return new CustomerResource($customer);
}
```

And because we already changed our `CustomerResource` to use `whenLoaded`, this will work. If we go to `/api/v1/customers/9?includeInvoices=true`, we see the customer with invoices; without the parameter, we only get the customer.

So now we have that functionality.

We are finally to the point where we can start manipulating our data. So in the next lesson, we are going to be looking at creating, editing, and updating our resources.

Now before we begin, it would be useful to have a client that we can use to issue HTTP requests. Now yes, we do have a browser and we could technically do that—we could pull up the console and then issue requests using JavaScript—but that's a little bit more work than I want to do. I'm going to be using Postman, which is cross‑platform; however, there are many other options available. I'm a Windows guy, so when it comes to doing anything with HTTP I typically go for Fiddler because Fiddler Classic is free and it's Windows only, however there is a Fiddler version that is cross‑platform—it's just not free unfortunately. But of course feel free to use whatever tool that you are used to using; all that matters is that you are able to issue whatever type of request that you need and provide the data for that request.

So with that out of the way, we are going to start with our `CustomerController`. Remember that this is an API controller, so there are a couple of methods that are not set up as far as routes are concerned and we no longer need them, such as the `create` method and the `edit` method. So let's just go ahead and get rid of those.

One of the great things about using Laravel to develop a RESTful API is that we can use all of the tools that are available for typical Laravel applications, such as request classes. So we can create a class called `StoreCustomerRequest` and we can put all of the validation rules inside of that class, and Laravel is going to automatically handle all of that for us. So at the end of the day, all we really need to do is return a new `CustomerResource` because that's typically what we would do for a `POST` request—we would return the new entity—and then we would just need to call the `create` method on our `Customer` model, pass in all of the data from the request, and we would be good to go.

Now of course there's a few things that we need to do to make this work. For example, we need to specify the `$fillable` array inside of our `Customer` model.

```php
// app/Models/Customer.php

protected $fillable = [
    'name', 'type', 'email', 'address', 'city', 'state', 'postal_code'
];
```

Always be careful when you specify the fields that you want to be fillable—really think about it because it could have some pretty damaging effects if you're not very careful. In the case of our `Customer` model, it's okay if all of the fields are fillable—I'm fine with that.

Then we're going to hop on over to the command line and we are going to use Artisan to make a new request called `StoreCustomerRequest`. Now this does need to be versioned because this is data coming from the client, and that means it's data for a specific version.

```bash
php artisan make:request V1/StoreCustomerRequest
```

Artisan is going to create that folder and create the request class inside of that folder. So inside of `app/Http/Requests/V1` we have this new `StoreCustomerRequest`.

```php
// app/Http/Requests/V1/StoreCustomerRequest.php

namespace App\Http\Requests\V1;

use Illuminate\Validation\Rule;
use Illuminate\Foundation\Http\FormRequest;

class StoreCustomerRequest extends FormRequest
{
    public function authorize()
    {
        return true; // For now, we'll handle authorization later
    }

    public function rules()
    {
        return [
            'name' => ['required'],
            'type' => ['required', Rule::in(['I', 'B'])],
            'email' => ['required', 'email'],
            'address' => ['required'],
            'city' => ['required'],
            'state' => ['required'],
            'postalCode' => ['required'],
        ];
    }

    protected function prepareForValidation()
    {
        $this->merge([
            'postal_code' => $this->postalCode,
        ]);
    }
}
```

Now because we are using `Rule::in`, we need to import that class. Also, we need to transform the camelCase `postalCode` into the database column `postal_code`—we do that in `prepareForValidation`.

Then we need to import this request into the controller and use it as the type‑hint for the `store` method.

```php
use App\Http\Requests\V1\StoreCustomerRequest;

public function store(StoreCustomerRequest $request)
{
    $customer = Customer::create($request->all());
    return new CustomerResource($customer);
}
```

Now let's test this in Postman. Set up a `POST` request to `/api/v1/customers` with a JSON body containing all the required fields. Make sure to set the `Accept: application/json` header to get JSON error responses. If we send invalid data, we get a validation error. With valid data, we get the created customer resource.

Now for updating, we need an `UpdateCustomerRequest`. This request must handle both `PUT` (replace entire entity) and `PATCH` (partial update). We'll copy most of the rules from the store request, but make them optional for `PATCH` using the `sometimes` rule.

```php
// app/Http/Requests/V1/UpdateCustomerRequest.php

namespace App\Http\Requests\V1;

use Illuminate\Validation\Rule;
use Illuminate\Foundation\Http\FormRequest;

class UpdateCustomerRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        $method = $this->method();

        if ($method === 'PUT') {
            return [
                'name' => ['required'],
                'type' => ['required', Rule::in(['I', 'B'])],
                'email' => ['required', 'email'],
                'address' => ['required'],
                'city' => ['required'],
                'state' => ['required'],
                'postalCode' => ['required'],
            ];
        } else { // PATCH
            return [
                'name' => ['sometimes', 'required'],
                'type' => ['sometimes', 'required', Rule::in(['I', 'B'])],
                'email' => ['sometimes', 'required', 'email'],
                'address' => ['sometimes', 'required'],
                'city' => ['sometimes', 'required'],
                'state' => ['sometimes', 'required'],
                'postalCode' => ['sometimes', 'required'],
            ];
        }
    }

    protected function prepareForValidation()
    {
        if ($this->postalCode) {
            $this->merge([
                'postal_code' => $this->postalCode,
            ]);
        }
    }
}
```

Then in the controller, we use this request in the `update` method:

```php
use App\Http\Requests\V1\UpdateCustomerRequest;

public function update(UpdateCustomerRequest $request, $id)
{
    $customer = Customer::findOrFail($id);
    $customer->update($request->all());
    return response()->json(null, 204); // No content
}
```

Now test `PUT` and `PATCH` requests in Postman. For `PUT`, send all fields; for `PATCH`, send only the fields you want to update. The validation will work accordingly.

Now let's implement bulk insert for invoices. We'll add a custom route and method. First, define the route in `routes/api.php`:

```php
Route::post('invoices/bulk', [InvoiceController::class, 'bulkStore']);
```

Then create a `BulkStoreInvoiceRequest` similar to the store request, but it will validate an array of objects.

```php
// app/Http/Requests/V1/BulkStoreInvoiceRequest.php

namespace App\Http\Requests\V1;

use Illuminate\Validation\Rule;
use Illuminate\Foundation\Http\FormRequest;

class BulkStoreInvoiceRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            '*.customerId' => ['required', 'integer', 'exists:customers,id'],
            '*.amount' => ['required', 'numeric'],
            '*.status' => ['required', Rule::in(['B', 'P', 'V', 'b', 'p', 'v'])],
            '*.billedDate' => ['required', 'date_format:Y-m-d H:i:s'],
            '*.paidDate' => ['nullable', 'date_format:Y-m-d H:i:s'],
        ];
    }

    protected function prepareForValidation()
    {
        $data = [];

        foreach ($this->toArray() as $obj) {
            $obj['customer_id'] = $obj['customerId'] ?? null;
            $obj['billed_date'] = $obj['billedDate'] ?? null;
            $obj['paid_date'] = $obj['paidDate'] ?? null;
            $data[] = $obj;
        }

        $this->merge($data);
    }
}
```

In the `InvoiceController`, we implement the `bulkStore` method:

```php
use App\Http\Requests\V1\BulkStoreInvoiceRequest;

public function bulkStore(BulkStoreInvoiceRequest $request)
{
    $bulk = collect($request->all())->map(function ($arr) {
        return array_filter($arr, function ($value, $key) {
            return in_array($key, ['customer_id', 'amount', 'status', 'billed_date', 'paid_date']);
        }, ARRAY_FILTER_USE_BOTH);
    })->toArray();

    Invoice::insert($bulk);
    return response()->json(null, 204);
}
```

Test this in Postman by sending a `POST` to `/api/v1/invoices/bulk` with an array of invoice objects. If validation fails, you'll get errors; if valid, it inserts all records.

Now let's look at authentication with Laravel Sanctum.

Laravel 7 introduced a new feature called Sanctum. It is a token authentication scheme primarily for APIs and single‑page applications, and that makes a whole lot of sense because single‑page applications typically use an API in order to work with and manipulate data. However, token authentication has always kind of been a thorn in the side of developers because a lot of authentication packages want you to use OAuth and that just complicates the heck out of everything. So thankfully Sanctum doesn't—it is an easy‑to‑use, easy‑to‑implement token authentication scheme that ties very nicely into Laravel's default authentication scheme.

Sanctum is installed by default in the later versions of Laravel. You can check by going to `composer.json` and inside of the `require` section there should be `laravel/sanctum`. Now if it's not there, then you will of course need to install it: you can use Composer to require `laravel/sanctum`, and then after that is installed you would want to publish it and you would use Artisan's `vendor:publish` command to do that. You would specify the provider `Laravel\Sanctum\SanctumServiceProvider`, and then once that's done you will want to run the migration that is created because that is going to add a table to your database called `personal_access_tokens`, and it ties in very nicely with the users table.

Now of course we haven't done anything with our users, but a typical application would have some kind of interface so that the admin can manage those users or at least the users could sign in and assign themselves tokens. Now we aren't going to implement any of that because that would take quite a bit of time. Instead, we are going to have a URL called `/setup` and we are basically going to check to see if a user exists, and if it doesn't then we are going to create that user so that then we can assign some tokens. And of course if the user does exist then nothing is going to happen.

So I've already written the code that is going to create that user. The next thing we need to do is sign in with that newly created user, so let's do that with our credentials and then we will retrieve the user because we need to use its `createToken` method. It would be a lot easier if we just assign that to a variable. So we're going to create three tokens: one is going to be the admin token—the idea being that this is going to be the token that admins would use that gives them all of the capabilities that they would need. So we're going to use our user and we're going to call `createToken`, then we're going to give this token a name. Now the name really doesn't mean much—it's just simply a name—and we could leave it like this and create a token. However, we can assign capabilities to a token so that whenever we receive a request that includes a token, we could check to see if there are any capabilities and we can determine whether or not whoever issued that request has authorization to perform whatever action that they were trying, such as creating something or editing something.

So since this is an admin, we want to essentially be able to do everything: `create`, `update`, and `delete`. (I know we haven't implemented deletion because it's just kind of straightforward—you receive a `DELETE` request and you delete the record—there's really nothing else there.) And then we would want one for a user that would be able to update—so let's call this `update-token` and they will be able to `create` and `update`, but we don't want them to be able to `delete`. And then finally we will have our basic token which is just going to be read‑only access—we don't want to provide any functionality except being able to read, and we won't assign any capabilities for this token.

Now whenever we create these tokens, we of course are going to get the plain text of that token, however what is stored in the database is actually the hash of that key. So if you want somebody to be able to use their token, you need to output the token because this is the only time that we can get that plain text. So we're going to return an array with three things: we'll have the `admin` token and we are going to get the plain text token (the actual token that will be used with the request), then we essentially want the others as well. So we'll call the second one `update` and the third one `basic`.

```php
// In a controller or route (for demonstration)

Route::get('/setup', function () {
    $user = \App\Models\User::firstOrCreate([
        'email' => 'admin@example.com'
    ], [
        'name' => 'Admin',
        'password' => bcrypt('password')
    ]);

    $adminToken = $user->createToken('admin-token', ['create', 'update', 'delete'])->plainTextToken;
    $updateToken = $user->createToken('update-token', ['create', 'update'])->plainTextToken;
    $basicToken = $user->createToken('basic-token')->plainTextToken; // no abilities

    return [
        'admin' => $adminToken,
        'update' => $updateToken,
        'basic' => $basicToken,
    ];
});
```

That's going to give us the tokens that we will then want to include within our requests.

Now, we need to protect our API routes with Sanctum. In `routes/api.php`, we can apply the `auth:sanctum` middleware to all API routes.

```php
Route::middleware('auth:sanctum')->group(function () {
    Route::prefix('v1')->namespace('App\Http\Controllers\Api\V1')->group(function () {
        Route::apiResource('customers', CustomerController::class);
        Route::apiResource('invoices', InvoiceController::class);
        Route::post('invoices/bulk', [InvoiceController::class, 'bulkStore']);
    });
});
```

Now all endpoints require a valid token. In Postman, you can set the `Authorization` header to `Bearer <token>`. If we try to access without a token, we get an `Unauthenticated` error.

Now, let's test the tokens. For the basic token (no abilities), it should have all abilities by default if we don't specify any—actually, if you don't specify abilities, Sanctum grants all abilities. So to restrict it, we need to assign a dummy ability like `none` when creating the token, or we can update the token in the database to have only 'none'. Let's instead modify our setup to give the basic token a limited ability like `read` and then we'll adjust our request classes to check for appropriate abilities.

We'll add authorization logic in the request classes using the `authorize()` method. For example, in `StoreCustomerRequest`:

```php
public function authorize()
{
    $user = $this->user();
    if ($user) {
        return $user->tokenCan('create');
    }
    return false;
}
```

Similarly, in `UpdateCustomerRequest`, check for `update`; in `BulkStoreInvoiceRequest`, check for `create` as well. For the `destroy` method (if we implement deletion), we would check for `delete`.

Now, when we create the tokens, we assign specific abilities. For the admin token: `['create', 'update', 'delete']`; for update token: `['create', 'update']`; for basic token: `['read']`. Then in the `index` and `show` methods, we might not need authorization because they are read operations, but we could still check for `read` if we want.

Now, when we test with the basic token that has only `read`, it will be denied for `POST` requests because it lacks `create`. That works.

Also, if we don't assign any abilities, the token has all abilities—so we must be careful. In our setup, we assign abilities to all tokens, even if it's just `['read']` for the basic.

With that, we have a fully functional RESTful API with filtering, resource transformations, versioning, validation, bulk insert, and authentication/authorization using Sanctum.

Laravel has the tools that we need to build usable and scalable applications, including RESTful APIs. In fact, Laravel does a lot of the hard stuff for us, making it so much more enjoyable to build software. For example, you learned how using Laravel's form request classes not only work for incoming JSON payloads, but their built‑in validation capability saves us so much time. And Sanctum's authentication and authorization features make it so easy to protect our resources. It's these types of features that help us write better and more feature‑filled software.

Laravel has a huge community, so if you get stuck on anything—not just writing an API—don't be shy; hit the web and ask questions. We are all happy to help.

Thank you so much for watching this course. Please feel free to contact me through Twitter or the Tuts+ forums if you have any questions. From all of us here at Tuts+, thank you and I will see you next time.
