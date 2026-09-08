# By The Codeholic

Hello everyone and welcome to my Laravel API course for absolute beginners. In this tutorial, I'm going to teach you what is REST API and how to build production ready APIs using a Laravel framework. If you don't know me, my name is Zura. I have 13 plus years of experience working as professional software developer and my mission is to help you build your dream projects sooner. If that sounds interesting to you, please subscribe to the channel.

This tutorial is for beginners. You don't need prior knowledge of Laravel. You just need a little bit of knowledge of PHP and object-oriented programming. We're going to start from scratch. We're going to understand what is a RESTful design principles. We're going to create new Laravel project. We're going to learn the basics of Laravel routing controllers, how to work with models, migrations. Then we're going to build basic REST CRUD API endpoints. We're going to implement registration and authentication. We're going to learn how to protect our routes from guest users. We're gonna learn how to rate limit our REST APIs so that we only allow like x amount of requests per minute or per second.

We're going to also implement real world API endpoints. We're going to upload image into our API endpoint and use OpenAI's API and GPT-4o model to generate prompt out of the uploaded image. And then you can take this prompt and put in any image generation model to generate similar image. That part is really important because we're going to learn how to use OpenAI's package. How to talk to third-party APIs, how to use a large language models in our project.

We're going to implement versioning in our REST API. We're going to also understand what is CORS (Cross-Origin Resource Sharing) and we're going to create a very simple basic Vue.js application and we're going to connect from Vue.js application into our API and we're going to understand how to solve CORS problems. We're going to also create tests for our REST API endpoints and finally I'm going to teach you how to deploy your production ready API on custom domain, assign SSL to it and have this automatic deployment setup as well. Whenever you push something, it is going to be automatically deployed to the server. And for the deployment, we're going to use new open-source package, which simplifies the deployment process a lot.

As a choice of the hosting solution, we're going to use Hostinger, who is also sponsoring this video. Go to hostinger.com/thecodeholic and you're going to find their Black Friday sale. You get 80% off and you can get the hosting for $2.49 per month. I personally have been using Hostinger and I think it's one of the best hosting providers out there if not the best for shared hosting exclusively. It's really affordable. It's really simple to deploy your projects and it comes with a lot of benefits. As an example, you can get this business plan hosting for $3.29 which includes ability to deploy up to 50 websites. You have five mailboxes per website as well. 50 gigs of world's fastest storage and you get the free domain as well as SSL certificates and MySQL databases and backups and couple of other useful things. If you decide to get the hosting, I recommend to choose the larger period if you're dedicated to the project and you know you're going to need that. I recommend to get this choose this for a larger period of time. And if you provide my coupon code, you're going to get extra discount. And finally, the hosting will be under $3.

And believe me, the deployment part is going to be really fun. We're going to use this open source package. I created this open source package and we're going to install this in our project and with just one artisan command, we're going to deploy our project on shared hosting and also automatic deployment will be set up for us. The proper workflow file will be generated, the proper secrets and connection from the GitHub to the server will be set up and next time when you push something, it's going to be deployed automatically and it's going to be really fun. Believe me, you're going to need to have a look at the deployment section. Go to hostinger.com/thecodeholic or click to the first link in the video description and start with this Black Friday sale and hurry up because it is going to end soon during this course.

If you have any questions, feel free to leave them in the comment section down below. I will do my best to answer all your questions. However, if you want me to be your personal mentor in terms of coding and building real world applications or if you want one-to-one coaching, you can reach me on Instagram. All right, if you are as much excited as I am right now to show this course to you, please leave a like and let me know your thoughts in the comment section down below.

Let's talk about some essential concepts which are crucial to understand before start building your own REST APIs. We're going to understand what is REST and what are RESTful design principles.

REST stands for Representational State Transfer, is an architectural style for building APIs using HTTP protocol. Each URL represents a resource like users, posts or orders or products and HTTP methods define the actions on those resources such as reading resource, updating resource, creating resource and so on.

There are several core principles which is the default state, default behavior of the REST:

- **Statelessness**: No session state stored on the server. So every request is independent from the previous request and the server does not have any information about the user or about the previous request of the user unless we send specific token in every request to identify who is the user making request.
- **Client-Server Separation**: Backend and frontend are independent. So that's the crucial part of REST API. Backend is an independent API and frontend can be anything. It can be a mobile application client. It can be a web application. It can be Android TV application. Anything basically that can send requests into the API can be client of that API and they can be absolutely independent.
- **Uniform Interface**: There is consistent predictable endpoints. All endpoints are named, all resources are named in a plural form and that gives you ability to have this consistent and predictable endpoints for new resources.
- **Responses define caching rules**.
- **Layered System**: In case of REST API, it supports load balancers and proxies as well.

Everything is basically resource-based. We are going to focus on nouns, not verbs. And we're going to have nouns in plural forms.

Let's see an example. Resources and endpoints. So correct API endpoints will be `/api/users`, `/api/posts`, not `/api/getUsers` or `/api/createPost`. If we want to get a specific resource, we still use plural for `/api/users/1`, `/api/posts/22`. If we want to get the nested relationships such as all posts for the user one, we still use the same approach `/api/users/1/posts`. So that's the basic rule of resources and API endpoints in REST.

Now let's talk about HTTP methods. There are five core HTTP methods. There are a few more totally, I think there are seven, but these five are the core HTTP methods:

- `GET` - for reading the information
- `POST` - for creating the information
- `PUT` - for updating the information
- `PATCH` - also for updating the information
- `DELETE` - for deleting the information

Here's an example. We are reading all posts a list of posts or we are reading a specific post with `GET` method. We are creating a post with `POST` method. We are updating a post with the `PUT` method or `PATCH` method. And we are deleting the post using `DELETE` method.

The difference between `PUT` and `PATCH` is that typically when we make request using `PUT` method we replace the entire resource with the new one we send. So we update it. Yes. But we replace let's say the resource has 10 properties. So we send only seven. The other three will be like lost or null values will be written inside. However, when we send `PATCH` requests, we can only send one property if we want to update only one property and that one property will be updated. So that's the idea of `PATCH`.

Now let's talk about some consistent naming conventions. So when we have REST API resources and if those resources especially are combined of multiple words, let's say country products. So we use the following naming: all will be in a lower case and we're going to use snake case or kebab case approach. Lowercase snake case or kebab case. All right so as I mentioned if we have like country products that will be `country_products` or `country-products` that should be the proper resource name in the URL.

All right. So, we talked about that we are going to avoid verbs in the URLs and this is the correct, this is incorrect. We're going to have everything in a plural form.

Now let's talk about some important HTTP status codes because understanding status codes is crucial for building the REST APIs but also building a client whether that's going to be a mobile application or web application that uses the REST API because you should understand what each status code means when the REST API returns them.

We have three main groups of status codes in REST API: 200 status codes, 400 status codes, and 500 status codes.

**200 Status Codes (Success)**:

- `200 OK` - request successfully completed
- `201 Created` - request successfully completed and a new record was created in the database
- `204 No Content` - request has been successfully completed and nothing is necessary to be returned

**400 Status Codes (Client Errors)**:

- `400 Bad Request` - user sent some invalid input
- `401 Unauthorized` - user was not properly authorized, probably missing or expired token
- `403 Forbidden` - user doesn't have permission to perform that specific action
- `404 Not Found` - resource not found
- `422 Unprocessable Entity` - validation failed
- `429 Too Many Requests` - sending too many requests in a short period of time

**500 Status Codes (Server Errors)**:

- `500 Internal Server Error` - something unexpected happened on the server
- `502 Bad Gateway`, `503 Service Unavailable`, and a couple of others

All of them typically means that there is some issue on the server, not in the client. When you get something related to 400, you should know that the issue is on your side. So you're doing something incorrect. But in case of 500, the server has some issue.

Now let's talk about request and response format. We use typically JSON to exchange data. Recently we had XML, but I'm not going to talk about XML right now. JSON stands for JavaScript Serialized Object Notation. And it looks like this:

```json
{
    "data": {
        "id": 1,
        "name": "Zura",
        "email": "zura@example.com"
    }
}
```

So if this is the first time you're coming across JSON, this is how it looks like. We have curly braces. Inside curly braces, we have some key and then we have colon and then the corresponding value of that key. As an example, in this case we have `data` then colon and then the following object corresponds to the data. Inside that object we have `id` colon and then `1` corresponds to `id`. We have `name` and `Zura` corresponds to `name` and we have `email` as well.

This is going to be the typical request what we're going to send when we want to update one specific user. Let's say we want to change the name. So we're going to provide new name here and send something like this.

In case of error responses, we're going to also expect to receive JSON. And this is one example how you might receive the following response that like we have the field name and we have the message, but this is just one example. So in our Laravel application we might receive error responses in a different format.

Here are a couple of best practices which I want you to pay attention:

- We're going to never return HTML or plain text
- We're going to always try to include helpful error messages
- We're going to use camelCase or snake_case consistently. We are not going to mix them. Snake case is when we use underscore. This is the snake case example. Camel case is when every first letter of next word is uppercase like C in this case and the first letter is always lowercase
- In case of pagination we're going to always provide some additional helpful meta data

Now let's talk about versioning because versioning is crucial when building REST APIs if you plan to scale your API. Why? Because when you just release your API initially the first time you have something different and people start using that and after one year you decided to change something and you made so crucial changes that those people's API usages were completely crashed. So the clients which were using your API and you made some important changes, some crucial changes which changed the response as an example or request structure, how you accept the data or how you return the data, those clients were crashed. They are not working anymore. That's why if you decide to make such big changes in your API it's important to release a new version.

In this case we have `/api/v1/users`. Let's say this is the one you initially released and after one year you made a very big and important changes for which you just simply created new API endpoint and let's say you gave your users like 6 months notice: "Hey we now released new version of the users resource and please start using that because after 6 months we're going to drop the version one users resource" and it's going to be completely gone if you want. So you can do this as well if you think the version one should not be supported anymore. The whole idea is that we're going to support multiple versions at the same time during this transition period. We deprecate old versions and then we simply remove them.

Now let's talk about what is statelessness. So we have self-contained requests which means that every request is isolated. It doesn't have anything common with the previous request and we send the whole information what we need the server to know in this specific request. No server-side sessions. We don't have sessions which means that no information about the user is saved on the server side and the only information that can identify who is the user is transferred inside the request itself like JWT token as an example. Benefits is the scalability: any server can handle any request and that's a very good thing. Simplicity: we don't need session management and that makes it very simple. The scalability part is also an example when we have multiple clients because we don't have sessions, we don't have anything like this, we can create mobile application using the same API, we can use web application, we can create web application with the same API and so on. We have caching as well: responses are easier to be cached. And we have reliability as well because we don't have session state to lose and because of this we can create multiple clients out of the same API. That's also a great thing.

Now in case of pagination, filtering and sorting this is also supported in the RESTful API and here we have typical examples. Let's say we want to get the posts from the second page and per page we want only 10 items. This would be a typical example:

```txt
GET /api/posts?page=2&per_page=10
```

Let's say we want to sort the items, sort the posts by the `created_at` in descending order meaning the latest created post should be at the top of the list:

```txt
GET /api/posts?sort=-created_at
```

And in case of filtering, we can also specify we want to filter the posts with the `author_id` equals 3 and status to be published:

```txt
GET /api/posts?author_id=3&status=published
```

That's also really great thing. And finally, we are going to stay consistent and we're going to preserve some standards. Resource name should be in plural form as I mentioned. That's the one thing. And based on the framework you're using to build REST APIs, you should follow that framework standards. We're going to maintain this predictable patterns. Again, plural nouns in case of our REST API, we're going to use Laravel and we're going to leverage Laravel features. We're going to use resource controllers and API resource classes to follow these standards, which is going to be great thing, believe me. And in some cases and in our case as well, but in some cases in other frameworks as well, there are abilities to automatically generate RESTful API routes and that's a great thing because when the framework automatically generates those routes like they are going to be in a consistent way always, when you manually write something you might make some typo there or you might name it inconsistently a little bit, although you should try to be very consistent, but when automatically generate the routes, that's going to be always consistent. Laravel API resource also creates the standard routes automatically in the following way and we're going to see this in action.

And the last example, a real world case example would be using the following command:

```bash
php artisan make:controller PostController --api
```

That would create a controller with five methods inside. One method `index` method will be to list all the posts. `show` method will be to get a specific post. `store` method would be responsible to create a post. `update` method to update the post and `destroy` method to delete the post. And this would be the URL examples for each of them for five of them.

Now that's the theory. Now let's focus on the practice because I want to make this tutorial very beginner friendly. I'm going to mention a couple of very basic things around Laravel such as the laravel.com website itself which is going to be the main point if you are looking for some information from the documentation. You just click on docs and it's going to redirect you into the official docs. Laravel 12 is the latest version at the moment when I'm recording this and you can have a look everything what you are looking for in the documentation.

I'm going to also mention Laravel Herd which is the Laravel development environment for Windows and for macOS. If you are on one of these operating systems then you can go with Laravel Herd. It's the perfect tool. It gives you Composer which is the package manager for PHP. It gives you the PHP versions and you can easily switch between different PHP versions. It gives you also Node.js and npm which is also very important when building Laravel websites. Not necessarily for Laravel APIs but for Laravel websites, for building JavaScript CSS assets, building the frontend frameworks it is crucial. And it also gives you SQLite database out of the box for free. In Herd Pro you can get the MySQL as well. So if you are on Mac or on Windows I really recommend to get Laravel Herd, make it up and running.

At the moment I am on Linux operating system on Ubuntu. And if you are a Linux user, I assume you are a little bit more advanced user and you know how to set up PHP, how to set up Composer on your Linux operating system. So if this is the case, I just trust you that you can set up PHP, Composer, and SQLite package as well on your operating system.

So in my case, I'm on Ubuntu. So I'm going to simply create new project using terminal. Before I do this, I'm going to mention two coding editors. One is VS Code. Again, I'm trying to make this tutorial very beginner friendly. That's why I mentioned VS Code. But there's very low chance that you don't know what is VS Code. So, VS Code comes with AI as well and Cursor AI, which is my preferred choice of AI based coding editor. I have both and I'm going to start with VS Code in this tutorial. So if you want to evolve and move your development into the next step, I also recommend to get Cursor and get the Cursor subscription as well. But for the beginning, VS Code is totally fine. It is free. You can get it. You can start it.

All right. So now I'm going to create my first Laravel API project. And for this, we need to make sure that we have a Laravel installer in our project. For this, we're going to execute the following Composer command:

```bash
composer global require laravel/installer
```

Again, if you install Laravel Herd on Windows or on Mac, you're going to have Composer command. Then you can execute this `composer global require laravel/installer`. On Ubuntu, you have to manually install the Composer after which you will be able to execute the following command.

Now I'm updating my Laravel installer. It seems like there's new version since I last installed that. After which I'm going to navigate into my folder where I typically put all my projects and I'm going to create new folder by executing:

```bash
laravel new laravel-api-course-2025
```

Okay, this is my folder name. So you can name it whatever you want. By default since Laravel 12, we don't have API inside the starter kit when we create new project. So we have React, Vue, Livewire. We don't hear any of this. We want to choose none. I'm going to choose Pest as testing framework. It's going to download and set up Laravel project for me. After which I have to install separately. I have to install API separately in my project.

I'm going to stick with SQLite as a choice of the database. And in just a second, it's going to finish the project scaffolding. Now, it asks us if we want to run `npm install` and `npm run build`. This is something we can skip at the moment because we don't need `npm run` and `npm run build` because we simply want to build Laravel APIs.

So what I'm going to do right now is to open my just created `laravel-api-course-2025` folder using VS Code. So I'm using a `code` command right here to open this in VS Code. And here is our project opened. Let me zoom in even more. Then we're going to open terminal and you can open terminal by hitting the menu item at the top then Terminal → New Terminal and this is it. After which I'm going to execute:

```bash
composer run dev
```

So `composer run dev` is a combined command which executes four scripts on Linux and probably three scripts on Windows because one package is not available on Windows. If I open `composer.json` scroll down below a little bit and find under scripts section `dev` command. So it is using `npm concurrently` to execute four scripts. First is `php artisan serve` to start the PHP server. Next `php artisan queue:listen`. This is for the background jobs. We have `php artisan pale`. This is for outputting logs. And `pale` is not available on Windows. So when you create new Laravel project on Windows, you probably will not see the following command in your `composer.json` file under `dev` script. And we have `npm run dev` to build the asset files, JavaScript, CSS files and so on.

So we can execute `composer run dev`. But the truth is that we only need `php artisan serve`. We don't need `queue:listen` at the moment. We don't need logs. We don't need `npm run dev`. We just need `php artisan serve`. So for simplicity I'm going to also execute `php artisan serve`.

Now this is going to start the PHP server running on `localhost:8000` or `8001`. But because I already have one project running on port 8000, it started on port 8001. So I'm going to copy the following URL. Then I'm going to open the browser. I can close all these tabs and I'm going to open this. We see a Laravel welcome page.

Now whenever you are creating your API you should always always always use version control systems to commit and to make snapshots of your folder. Again I'm focusing, I'm targeting beginners so that's why I should mention version control system. It is a program. I'm going to simply explain this. It is a program which gives you ability to take a snapshot of your folder whenever you want that and you're going to have a list of snapshots and then you can easily recover to any specific snapshot you are looking for.

Since we created our Laravel project right now, I'm going to execute `git init` in it to initialize my folder into a git project. If you don't know what is git, you simply have to download this. As I mentioned, git is a version control system. You have to download this and install on your operating system. It's going to be pretty straightforward. Again, if you're Linux and if you're a Linux user, you are a little bit more advanced and you probably know how to download git. If you are on Windows or Mac you simply can Google "git version control system" like `git` space `version control system` VCS and it's going to open in the Google the very first link from the git repository. Okay, sorry if you are not a beginner so I just want to mention this.

Okay, now I initialize the folder into a git repository and then I'm going to add everything, start tracking those files and then I'm going to execute:

```bash
git commit -m "Initial commit"
```

`-m` basically is a flag to provide a message. "Initial commit" is my message. So now I took a very first snapshot of my folder `laravel-api-course-2025`.

Okay. Now I'm going to install API and there are two ways to install API. First is to execute `php artisan install:api` and second is to use Laravel Breeze which is a starter kit package which gives you ability to install Laravel API as well but alongside with there are going to be several crucial API endpoints which is basically essential for every project like the registration, login, password reset and so on.

So first I'm going to execute:

```bash
php artisan install:api
```

Look at this. So it is going to update the `composer.json` and it's going to require Laravel Sanctum which is the package for authentication using APIs. Okay, Laravel Sanctum is going to be installed. Then we have to type yes here and hit the enter. So new migration file was added and the new migration file was executed which created `personal_access_tokens` table in the database and that's going to be crucial when we are about to implement API token-based authentication.

All right. So now we have the API. Okay. How do I know this? Let's open our brand new project. Go inside routes and we have a new file `api.php`. In a brand new Laravel project, we don't have this new file `api.php`. But you can see that the file is green and we have it right here. Which means that this is not tracked file. It is a new file edited by the command we executed. Also inside the version control system tab, we can see that the `composer.json` was updated. Laravel Sanctum was installed inside `app`. Now we have API inside the routing section which is using that `api.php` file. Inside `config/sanctum.php` this is a brand new file inside config folder and that is solely related to Sanctum package and that's the Sanctum configuration file. So we can leave this as it is. New migration file which creates `personal_access_tokens` table. If you don't know what is migration, I'm going to explain this to you as well a little bit later. And we're going to create our first migration. So again, if you have any questions so far, feel free to leave those in the comment section down below. I'm trying to make this as beginner friendly as I can in a short period of time. I don't want to make this very very long tutorial.

And we have `api.php` as I mentioned which is a brand new file. And inside this file we have a single route to get the authenticated user information. And it also has the middleware `auth:sanctum` which simply checks that only authenticated users will be able to send the request to get the authenticated user information which will return the current user information from the request. Okay. So that's the changes that has been made after the `install:api` command which is totally fine. There are minimal changes, nothing big, but I want to install Laravel Breeze or maybe we can install this a little bit later. Yeah, I'm going to do this a little bit later but right now I'm going to focus on some basic stuff.

Okay, I'm going to close this file which is the file opened from the source control tree and I'm going to actually open `api.php` from routes and I'm going to create my first Laravel API route. For this we're going to use `Route` facade. Then we're going to listen into `GET` method on this and I'm going to define the route `hello`. Then I'm going to pass a function here and from this function I want to return an array which will have `message: "Hello Laravel API"`:

```php
Route::get('/hello', function () {
    return ['message' => 'Hello Laravel API'];
});
```

Now let's open the browser and let's access the following route `/api/hello`. We hit the enter and we see message "Hello Laravel API". So this is the JSON type response. Any route whatever we define inside `api.php` folder will be under `api` prefix in the URL. So we defined `hello` it is `api/hello`. We have the user here. It is `api/user`. So if we try to access `api/user`, we're going to probably see an error and that is because we have `auth:sanctum` middleware attached to the following route. And what this `auth:sanctum` middleware basically does is it checks if the user is not authenticated then if the application supports cookie-based authentication then it tries to redirect you to the login page. But whenever we make the request to the following URL using REST API client like Postman, we're going to introduce Postman a little bit later. Then we're going to see that it simply is not going to redirect you. It is going to give us the unauthorized error that the user is not authorized and we're going to get the status code 401 which typically means that.

Now let me introduce Artisan. Artisan which we have already used once when we executed `php artisan serve`, you remember that. So Artisan is a command line tool which gives you ability to do various tasks in your Laravel project. The most common one will be to generate new files, new components, new folders, to perform, to execute migrations, to roll back migrations and so on. So everything what you need to work with your Laravel project is inside Artisan. Another example will be to create cache or clear cache using Artisan command.

So first I'm going to execute:

```bash
php artisan list
```

Which will give you all available commands that is inside Artisan and they are grouped by a namespace. For example, `make` namespace gives us the following commands. `make:cache-table`, `make:cast`, `make:channel`, `make:enum`, and so on. I'm not going to read all of them obviously. So if you're interested to see what commands are available in a specific namespace, then you're going to execute:

```bash
php artisan list make
```

Now we're going to see all the commands that is inside `make` namespace and we can see all of them. If I'm interested in a specific command, let's say `make:seeder`. What options are there inside `make:seeder`? Then I'm going to execute:

```bash
php artisan make:seeder --help
```

Now this is the `make:seeder`. This is the usage. We're going to call `make:seeder` and provide the name. And optionally we have a couple of other flags like we can provide the `-v` to display the application version. We can provide the `-v` to output some logs. We can provide this `--silent` to not output any message and so on. So we have a couple of options. Now I give you a challenge. You have a look at the Artisan commands. Choose one command, whatever you like, and just see what information is there inside that command using `--help` flag. So okay, pause the video, do this, come back. Okay, I hope you did this.

Now let me show you a couple of commands which are really common and we're going to use it from time to time:

```bash
php artisan route:list
```

By the way, I have a terminal tool which autocompletes for me what commands are inside route cache clear list inside the route namespace. You are not going to have this. That's the Amazon Q CLI. I'm not going to mention this how to install or things like that. So simply you aren't going to have this type of autocompletion if you don't have similar tool Amazon Q CLI or something else. Okay. Don't get freaked out if you don't have the same type of intellisense I have.

`php artisan route:list`. Let's have a look. This is going to give us all the routes that is registered in our application. We can see we have a `/api/hello` which is something we created. We have `/api/user`. We have this Sanctum `csrf-cookie` and we have `storage` path and we have app route as well. So these are all the routes we have in our application. If I comment out my hello route right now then re-execute this route list, we are not going to see hello route anymore in our application. So that is really clear.

Let me have a look inside the Laravel project itself. I'm going to execute:

```bash
php artisan about
```

Which is going to give me the application name, the version, PHP version, everything about it, caching whether this is enabled or not, we have couple of drivers, we have the log driver for broadcasting, we have the database driver for caching and so on. So you have all the information. Again have a look inside `php artisan list`, understand what namespaces are there, what commands are there, just read it once. So you know what is available for you whenever you need it.

Now I'm going to introduce Tinker. Tinker is also a command line tool but this gives you ability to execute Laravel code in the terminal whenever you want to test something. And the most common usage of Tinker is to work with a database.

I'm going to execute:

```bash
php artisan tinker
```

And now I am inside this shell inside which I can execute Laravel commands. As an example, I can use `Str` facade and execute `random` static function to output some random string. And this is it. Every time I execute this, I'm going to get a new random string.

The most common usage as I mentioned of Tinker is to work with the database. So I'm going to use a User model. By the way, this User model is located inside `app/Models/User`. So this is the class and Laravel and Tinker does not need to provide the namespace when using `User` specifically. Okay, `User` class doesn't need namespace when I'm using inside this Tinker. So I'm using `User::all()`. Let's hit the enter. Now this `User` is aliasing into `App\Models\User`. So in general we can use this `App\Models\User` as well and as we can see this collection is empty collection. So we don't have any information about the users in the database.

Now let's create one user. For this I'm going to create a user variable equals `new User`. All right. Now on that user I'm going to assign `name` to be `Zura`. Let's assign `email` to be `zura@example.com` and let's assign `password` as well. However, the password needs to be encrypted. So there are two ways to basically encrypt passwords. One is to call `Hash` facade `make` function or the simpler one will be to execute `bcrypt` and provide the raw password:

```php
$user = new User;
$user->name = 'Zura';
$user->email = 'zura@example.com';
$user->password = bcrypt('password');
$user->save();
```

Now on that user I'm going to execute `save`, hit the enter, true user was created in the database. Now let's clear out everything and let's try to get the users. Okay, so we don't see anything here. Let's do like this. Let's assign this into a variable `$users` and let's print `$users`. Now we see this. All right. So look at this. So now we have only one user in the database which has the name Zura, email whatever we provided and the password is encrypted as I mentioned.

So if we want to select that specific user, we can execute `$user = User::find(1)`. And now we have this user and on that user I can do some updates as well. So I can change the name equals John and then I can call `$user->save()`. Okay, that was saved. Now if I print that user I can see it has name John. If I reselect that user again in the following way I can see that it is also John. So the change when name was changed into John is reflected in the database as well, not only inside the variable of user.

So if you want to select the user by specific information like email and so on then you need to use specific methods. We are as an example inside the model `User::where('email', 'zura@example.com')->first()`. Now this is going to give me that user. Now we have this user which we selected with this where clause. That is the Tinker. Inside the Tinker you can select the data, you can update the data, you can delete the data. And by the way let me delete the user as well. I don't want users in the database. So now that was deleted. And if we try to select any user right now with `User::all()` we get empty collection.

Now I'm going to introduce Postman and ask you to install Postman in your operating system. Postman the Postman itself is much larger thing than what we're going to use. Postman is the world's leading API platform and one of the services of the Postman is the API client. So if you click on the API client, this is going to redirect you to the following page. You have to sign up and if you don't have an account, you have to create the account. You have to sign up and then you can start using Postman in the web, in your browser or you need to download it as well. You have the ability to download it as well. But in our case, we have to download this because testing local APIs from the browser is not actually working. It's you won't be able to do this. Okay, make sure you sign up and then you download the Postman. So you can click on this download Postman as well in the Google. So once you download this and you open this in your operating system, Mac, Linux, Windows, whatever, it doesn't matter. Postman is available on all the major platforms. Then you have to authenticate in your program as well and you're going to see an interface something like this in your operating system as a already downloaded working project program.

All right. So what we are going to do is to make the requests using Postman and I'm going to show you a simple example. Let's open the browser and I'm going to type JSONPlaceholder which is a fake REST API. And it's free. You don't need even to authenticate. So it has couple of URLs. If we scroll down below, we're going to find couple of URLs. And we can use one of the following URLs to get the information or to simulate creating the information. As an example, let's click on the posts and this is the post URL. And if we use the following URL in the Postman, we will be able to make the request and simulate of getting real posts from the following API endpoint.

Now I'm going to click on this to create new request. We're going to stick with the `GET` method. This is the method area. I'm going to paste my URL here and I'm going to hit on Send. Now look at this. So we received JSON type response and we have a list of posts right here. Each post has the `userId`, `id`, `title`, and `body`. Similar to what we're seeing in the browser right now.

If we want to simulate creating new post, we're going to change the method into `POST` and we're going to leave the URL as it is. However, we're going to go into Body section and we're going to send the data. I'm going to click on this row right here and I'm going to send JSON type of data but I'm going to also specify inside the headers that I am actually sending JSON. So inside this header section I'm going to add `Content-Type` to be `application/json`. So I am telling the REST API server: "Hey, I'm sending you JSON information so treat this as JSON."

Now let's provide some simple title inside this dummy post and let's provide some simple body. Okay. Now if I send the request into this JSONPlaceholder API, we're going to see 201 status code. This is exactly what I mentioned in the introduction of this course. So 201 status code means that the new record was created successfully. And we also received this just created new record which has title, body, and ID. Because this is a fake REST API, every time we send this request, we're going to get the same ID here. The ID is not going to increment because it has 100 posts already in the database. And every time you create one, it simulates like the new one is created, but actually it is not saving that information in the database. All right. So that makes sense.

So then we can change the URL. We can switch this into the `PUT` which simulates updating that specific post with ID 1. I'm going to hit on this. Now we received post with ID 1. It seems like we have just updated post with ID 1. And we see status code 200 because this was not created. It was updated. And if I simulate deleting a post then I will get 200. Why did I get 200? I should have received 204 status code. Let's switch this into none. I'm sending DELETE request on to the following URL. Okay. Strange. I should have received 204 which is a typical status code when deleting a record from the database, which is something we are going to implement but you get the idea.

So what is Postman? It is a REST client which gives us ability to test some REST API servers and we can also test getting a single post in the following way. We get a specific post. We're going to use the following tool to send the request into our API and let's take the chance and let's use our server again.

I'm going to check this in the browser. So this is the URL we try to get the user information and we get the following message. So if I send the following requests I will see something similar. So we see something similar but that is because we have to pass `Accept` header as well. So right here we're going to pass `Accept: application/json` and we can also pass `Content-Type: application/json`. I'm going to explain both of them.

`Content-Type` means the client tells the server: "Hey, I'm sending you the information and whatever information I will send you is going to be JSON information." `Accept` means: "Whatever you are going to send me, send me as JSON." So this `Content-Type` is for the request telling the server "I'm sending you JSON", this `Accept` is for the server telling the server "Please send me JSON back".

So now if I add this `Accept: application/json` and if I make the request into `/api/user` I'm not going to see that weird Symfony component routing exception. Instead I see 401 status code. I'm trying to get the authenticated user information but I am not authenticated, that's why I get the status code 401. That's perfect thing.

Now let's make the request into `/api/hello`. This is something what I edited. And now if we go inside `/api/hello` could not be found. That's logical because we commented out that part. I'm going to uncomment this. Save it. Send the request. And now what's that? Did I save the file? Yes, I saved it. Okay, I saved it. I swear. Okay, let's hit on this again. `/api/hello` could not be found. Let's open the browser. Now it's getting weird. So let's send a request into `hello`. We see this. Oh, that's my bad. Sorry. Now we were accessing a previous API which also has the user there. But now we are going to do like this. So this is the endpoint. So basically it worked on the user because I also have Laravel API started on port 8000 and it has the exact same behavior. So we don't change anything on the server. We simply change the response based on the `Accept` header. So if I remove this `Accept` header, I get a different type of response right here. Method not allowed weird exception. The same thing happens on our API on port 8001. So we get the exact same thing if we activate this `Accept`, now we see "Unauthenticated" as a JSON. That's perfect. I'm going to change this into `hello` again because I like this working example. All right, that's cool. And by the way, we have the application started on `127.0.0.1:8000`, but `localhost` and `127.0.0.1` is identical. So I use them interchangeably. We see here `127.0.0.1` but we can change this into `localhost` and the result is not going to change.

Now let's talk about routes and controllers together. And we're going to create a controller and assign the controller methods to the routes. We're going to create the controller by executing (actually I'm inside the Tinker so I need to exit from here):

```bash
php artisan make:controller PostController
```

And then I'm going to provide the controller name. I'm going to call this `PostController`. So let's say that I'm creating a post management API endpoints. I'm going to hit the enter. The new controller was created under `app/Http/Controllers/PostController.php`. Now this is an empty class and I'm going to add two main methods right here. The first one is going to be `index` and from here I'm going to simply return "index" text at the moment and the second one is going to be `store` from which you guess it, I'm going to return just "store" text at the moment.

Then I'm going to open `api.php` and I'm going to define two routes. First we're going to listen into `/posts` endpoint and we are going to use `PostController` for this and we are going to use `index` method of it:

```php
Route::get('/posts', [PostController::class, 'index'])->name('posts.index');
```

And optionally we can assign name to the route which is a really good practice because whenever we want to generate the routes we can use the route names for this. So as an example, we can call this `posts.index`. This is the name.

Now, I'm going to duplicate this and we're going to listen into `POST` method of the `/posts` endpoint and we're going to use `store` method:

```php
Route::post('/posts', [PostController::class, 'store'])->name('posts.store');
```

Now, we have two API endpoints. I'm going to open Postman and let's try to send the request. First, we're sending requests into `/api/posts` with the `GET` method. We hit the enter and we see "index". Now, we're going to send `POST` requests into the following URL. Hit the enter and we see "store" method right here. "store" text returned from the API. Okay, that's great.

Optionally, we can create even third method inside the `PostController` to show you one additional thing. I'm going to duplicate this. Let's call this `show`. Okay. And I'm going to return "show" text from here. Inside the `show`, the whole idea of the `show` method is to show a single post. To show a single post, we need some identificator for that post. As an example, we can accept right here `string $id` of the post and let's return that from here.

Now let's go inside `api.php` and I'm going to duplicate this again and I'm listening into `GET` method of `/posts/{id}`. So how can I define that ID? I'm going to use curly braces. Inside curly braces I'm going to use `id` as a name:

```php
Route::get('/posts/{id}', [PostController::class, 'show'])->name('posts.show');
```

Now I'm going to pass right here `show` method, `PostController::show` method and I'm going to give it name `show` as well.

Now let's open Postman again and we're going to send `GET` request on `/api/posts/{something}`. So we're going to pass ID. That ID right now can be anything. So it can be digit, it can be letter, it can be anything. So it is possible to restrict and only accept ID to be a number but I'm not going to do this. It's a little bit complicated part of the validation part of the route parameters which is possible and you can have a look in the Laravel's official documentation about routing part or I do have the full Laravel course. It's a 24 hours course on my website or I have free first 11 hours on the YouTube. So you can have a look if you are interested in every single absolute detail of the routing and route parameter validation and all sorts of things. So this course I believe is the best Laravel for beginners course out there. Genuinely believe honestly.

So right now I can pass just "1", hit the enter and we see "show 1". I can pass "a", hit the enter and I see "show a". As I mentioned we don't do any kind of parameter validation and to be honest the ID can be anything. So it can be one, it can be "a", it can be even slug which identifies the post as well. As an example, the ID can be or the part of the URL can be like "laravel-for-beginners". I'm going to hit the Enter and now see "laravel-for-beginners" is the ID which doesn't look like ID, it is more like a slug of the post, but that's also an idea. So instead of always accepting a number, we simply take anything right here. So this is how we are going to create the controller and methods and associate those methods to the API routes.

But let me show you a great way to do this. For this I actually need to delete the controller. So I'm going to go inside `app/Http/Controllers` and I'm going to delete the `PostController`. Okay, then I'm going to execute:

```bash
php artisan make:controller PostController --api
```

This is a flag to generate the `PostController` as an API controller. And the difference between a typical brand new controller like we generated previously and between this is that the `PostController` already has five methods inside it. It has `index` method, `store` method, `show` method, `update`, and `destroy` method for all five operations what we typically need on the resource like get all records, create a record, get a single record, update a record, and delete a record.

Now if I go inside `api.php`, I can use this in the exact same way like I'm using right now. The only thing is that I'm not returning anything from these methods so whenever I make request it is not going to return anything, it's going to be empty. I make request right here it is going to return empty thing. But now I'm going to modify the following part. I'm going to completely delete this and I am going to configure all five routes with simply one line and this is using `apiResource`:

```php
Route::apiResource('posts', PostController::class);
```

Now with this single line all five routes are configured and they are working like they were working previously. Let's go into `PostController` and return from `index` and `store`. Let's simply return whatever is "index" as an example. And from here I have to return "store" anyway. So let's save this, make request and we see "index". Let's switch into `POST`, make request, we see "store". But let's open terminal and I'm going to execute:

```bash
php artisan route:list
```

We hit the enter and now look at this. We see five endpoints as I mentioned:

- `GET` and `HEAD` on `/api/posts` with name `posts.index` executing `PostController@index`
- `POST` on `/api/posts` with name `posts.store` executing `PostController@store`
- `GET` on `/api/posts/{post}` with name `posts.show` executing `PostController@show`
- `PUT`/`PATCH` on `/api/posts/{post}` with name `posts.update` executing `PostController@update`
- `DELETE` on `/api/posts/{post}` with name `posts.destroy` executing `PostController@destroy`

And that's all about the API resources. So we generate a controller with `--api` flag with five methods in it and with a single line we configure all those five routes and that's basically all. Now the rest of the thing is to implement these methods and actually do working with the database.

Now let's talk about versioning of our API endpoints because versioning is really important part of building a scalable and large APIs which we plan to improve, update, maybe make some changes in existing API endpoints so that we don't break existing clients. We have to create new versions. How to create API endpoints to support versions? This is really easy. We're going to use `Route::prefix()` and inside we're going to group all routes:

```php
Route::prefix('v1')->group(function () {
    Route::apiResource('posts', PostController::class);
});
```

Now my endpoint was changed. Let me first open terminal and execute `php artisan route:list`. Now look at this. All my API endpoints are under `v1`. So `/api/v1/posts` and so on. Now if I make request in the Postman on the following URL I'm going to get not found. The route doesn't exist. I have to make request on `/api/v1/posts` and then this is going to work.

However, I don't like creating this prefix but still having the `PostController` inside HTTP Controllers. I want to put that `PostController` inside specific namespace as well. For this again I'm going to delete that `PostController`. Let's delete this. And now I'm going to create the `PostController` but inside the proper place:

```bash
php artisan make:controller API/v1/PostController --api
```

By default, this is created inside `app/Http/Controllers` folder. So inside `app/Http/Controllers` folder I want it to be saved inside `API/v1/PostController`. That's it. I'm going to hit the enter. The controller was created. We still have these five methods. I'm not returning anything but that's not important. And the `PostController` needs to be imported right now from a proper place, that is `API/v1/PostController`:

```php
use App\Http\Controllers\API\v1\PostController;

Route::prefix('v1')->group(function () {
    Route::apiResource('posts', PostController::class);
});
```

Now I save this and we make the request, that works. It doesn't return anything simply because we don't return from the store anything. But we have status code 200. So it works. Now I open terminal and execute `php artisan route:list`. And we see that we are using `API/v1/PostController@index` and `store` and so on all coming from the `PostController` which is inside `API/v1` namespace and this is how we do versioning.

So if later I decide that I want to have a version two of posts, I'm going to create a new controller under `v2` namespace and I'm going to use `PostController` right here from the `v2` namespace. While importing them, I have to give them different aliases. As an example, let's do this very quickly:

```bash
php artisan make:controller API/v2/PostController --api
```

The controller was created. Now, I'm going to duplicate this and import from `v2` as well. However, both post controllers have the same name. So, I'm going to give them aliases:

```php
use App\Http\Controllers\API\v1\PostController as V1PostController;
use App\Http\Controllers\API\v2\PostController as V2PostController;

Route::prefix('v1')->group(function () {
    Route::apiResource('posts', V1PostController::class);
});

Route::prefix('v2')->group(function () {
    Route::apiResource('posts', V2PostController::class);
});
```

And now I have two versions of posts API endpoints. Sending request 200 works. Let's switch into `v2`, hit and that works as well. And of course both can return absolutely different things. Like from here I'm going to return `index_v1` and from the version two I'm going to return `index_v2`.

Okay. Now this is `v2`. Hit on GET, we're going to send GET request to access this method. We see `v2`. Now let's change the URL. Send the request. We see `v1`. And this is how we do versioning in Laravel. Okay. I don't want to make this over complicated and have too many files which I'm not going to use. So I'm going to remove this `v2` completely from here. You know how to do this. It's really easy. I'm going to remove this from here as well. And actually I'm going to delete the controller as well from `API/v2`. I'm going to delete this `v2` folder completely. All right. Now I have the post controller which is coming from `v1` and let me actually remove this part as well. Okay. Excellent.

Now let's go into the `PostController` and I want to talk about JSON. JSON as a return type and JSON as a request type. All right. So I'm returning a string from here and that works. However, when building an API, we have to return either JSON or XML. JSON is modern and common to use. So, we're going to stick with JSON. Whenever we return something, Laravel tries to convert that into JSON by itself. So, I'm going to return an array like `[1, 2, 3]`:

```php
public function index()
{
    return [1, 2, 3];
}
```

I save this. I go into Postman. I make request. I see `[1, 2, 3]` and this is a JSON. So, Laravel is smart enough to convert this into JSON. And because I'm also accepting JSON, so Laravel knows that I want JSON, so it's going to convert this into JSON. So, if the object is not convertible into JSON, Laravel also will give me an error about this.

But let's return an associative array which looks like a post. Actually, let me do this for simplicity. Let me do this inside a single post show method:

```php
public function show($id)
{
    return [
        'id' => 1,
        'title' => 'Test Post',
        'body' => 'Post body content'
    ];
}
```

Now, let's make the request to get a single post. Hit the enter. Now, look at this. So, we received a valid JSON. So, when we are building the API, we have to define how we're going to exchange the data. We're going to use JSON. That's something what we know for sure. But maybe we want to wrap the entire content into something else. As an example, I can take this and create `data` and then I can put that inside the `data`:

```php
return response()->json([
    'data' => [
        'id' => 1,
        'title' => 'Test Post',
        'body' => 'Post body content'
    ]
]);
```

Now, I save this. I hit the Send and now I see the following format. Optionally I can return some message when the request is successfully completed. I don't need to return the message typically but I can do if I want like the message might contain the information: "Here is your post and you have only one request remaining to get the post" whatever. This is not relevant but we have the ability to return some test message as well. We're going to hit Send and we see this message.

All right, that's cool. However, if we want to control what headers we want to return or what status code we want to return, then we have to use `response()->json()` explicit methods. As an example, I'm going to use `response()` method right here. Then on that response I can call `json()` method and I can provide this array inside the `json()`. Right now it is going to do the same thing. Instead of trusting Laravel converting my array into JSON automatically, I am converting this into JSON and returning this and the result is not going to change. I have the same output. However, this gives me ability to change the status code and I have couple of options to change this status code.

First, I can provide `header()` method here and I can provide the header key as an example. This is `test-header` and the header value is `zura`:

```php
return response()
    ->json(['data' => [...]])
    ->header('test-header', 'zura');
```

So, I save this. Now, we have the seven headers right here inside the response. Look at this. So, I hit on Send. Now, we have eight headers. I can click on this scroll down below a little bit and we're going to find `test-header` which have `Zura` value inside it. So that is additional information which we can pass into our client telling something that the client needs to know about like information about caching, information about something else, how many requests the user has remaining. If we have the number of requests per user, let's say every user has 100 requests per day, we can return that information from headers: "Hey, you have now 90 requests remaining since you made that request." So headers gives us possibility to return additional information and we can call this `header()` method multiple times providing different values.

We can also provide status codes. So I can call method `setStatusCode()` and I can provide like 201, that is more common whenever we are creating a new record. So this is what I'm going to do inside `store` method:

```php
public function store()
{
    return response()->json([
        'data' => [
            'id' => 1,
            'title' => 'Test Post',
            'body' => 'Post body content'
        ]
    ])->setStatusCode(201);
}
```

Now let's send the POST request into `/posts`. We hit the enter. And we see 201 status code. If we go inside the body, this is what we returned. All right. So we have option to do this. Also, let me comment out this part. We can directly specify the status code as a second argument of this `json()`:

```php
return response()->json([...], 201);
```

I hit on Send, I get 201. I can change this into 204. Hit on this and I get this "No Content". And you can see nothing is returned because of this status code. 204 means nothing is about to be returned. So this is how we control what we return from the controller like the header, like the custom status code or something else inside the JSON.

Now let's talk about how we take the data sent in the request. I'm sending a `POST` request into the posts endpoint and I'm going to go inside the Body and I'm going to have a couple of options basically right here and I'm going to stick with the raw. So, I'm specifying that I'm sending JSON through this `Content-Type`. So, I'm going to provide JSON right here. And you know what? I'm going to actually take that response. I don't have this response. Okay, I'm going to type this:

```json
{
    "title": "Post One",
    "body": "Post One Body"
}
```

Now I send the request and that information is not taken into the controller. So I have to take this and use that. Let's go into the `store` method and how I should take that information. If I want to take everything from the request, I can simply do `$request->all()`. That `$request` is the variable injected by Laravel here which is an instance of the `Request` class:

```php
use Illuminate\Http\Request;

public function store(Request $request)
{
    $data = $request->all();
    return $data;
}
```

So then I can assign this into a variable `$data` and I can simply return that `$data`. So I return whatever is sent into the request. I'm going to save this. I'm going to hit on Send and I receive whatever I send. I send `post two`, I receive `post two`.

If I'm interested to only take specific fields, not everything, but I want to take only title, let's say. So, I'm going to duplicate this and instead of `$request->all()`, I'm going to use `$request->only()`:

```php
$data = $request->only(['title', 'body']);
```

I want only title and body. So I'm going to comment out the first line. I have the data. Now I only take title and body. And the truth is that I only pass title and body. But if I provide ID here as well, ID will not be used and I'm going to only return title and body. So send the request. Here we go. We only get title and body. If I remove body, I only take title, then I'm going to only receive title in the response because this is how I typically do this. And this gives me ability to take the control on the request data. Take out only the information I need, take out the every information and return that or process this or save in the database. And we're going to talk more about the validation and all sorts of things. But now you know how to take requests JSON and how to work with that.

Optionally, if you want, you can change the body format from raw into form-data as an example and provide title right here. So we're sending `test two` inside the title or let's change this into `test three`. Send the request and Laravel is smart enough to understand how we're sending the data and parse it properly and when we get only title it is going to take that information. So we can pass additional information `body` as well `body three` let's say, but because we're only taking title, we return title. Or we can even switch into `x-www-form-urlencoded`, we send title, `test two`, hit on Send and again Laravel is smart enough to parse that information and take out the information we are looking for and then we're returning that information from here.

Now let's do a little bit of data validation and let's implement these five methods to return proper status codes from all of them. So in the `index` method, we're going to simply return status code 200, which is returned by default if you return successful response. So simply what I'm going to do is return array of arrays and I'm going to return just one post inside there:

```php
public function index()
{
    return [
        [
            'id' => 1,
            'title' => 'Test Post',
            'body' => 'Post body content'
        ]
    ];
}
```

So this is the index simulation of the index. Let's go into Postman switch `GET`. We're going to get all posts. So I am getting array of arrays. And at the moment we have only one object inside with the status code 200. That's important.

Now let's go into `store` and do the simulation of creation. New record. I'm going to remove this. So we are accepting something inside the data and I can take `$data['title']` here and I can take `$data['body']` here and let me actually take both title and body and I'm returning them with status code 201. So that's a simulation that it's like we are creating new record. Awesome. Okay, we don't have body. So, we have this undefined array key `body`. That's a good thing. We're going to fix this through validation. Let's go into raw. We have I'm going to remove ID and we have to send title and body as well. Click on Send and we get 201 status code created. We're going to do the validation and then we are going to see the proper message.

Let's scroll down below inside the `show`. We're going to return, I'm going to simplify this and I'm going to return it like this. Awesome. With status code 200. I'm going to comment out this part inside the `update`. This is where I'm going to do the validation. Okay. And I'm going to return different status code. So on request we have a method called `validate()` which accepts an array and we have to provide a key of the property we want to validate like `title` and then we have to define the rules how we're going to validate:

```php
public function update(Request $request)
{
    $data = $request->validate([
        'title' => 'required|string|min:2',
        'body' => 'required|string|min:10'
    ]);
    
    return $data;
}
```

We have two syntax to define rules. One is to separate rules by pipe as an example. Title must be `required`, `string`, and the minimum length can be 2 characters. So this is the rule or more specifically list of rules. Now let's define body the second syntax: one rule, second rule, third rule. This is it.

So now since the validation is completed successfully, we get the validated data right here. All right. And then we can take the data and perform the update. But I want to show you what happens if the validation is failed by Laravel itself. All right. So right now let's do the simulation and let's simply return data if the validation is successful. Right. So let's send `PUT` request for a specific URL and inside body we send both title and body. So we're going to get successful response. We return whatever we send.

But now if I remove body and send request, now this is it. We see status code 422 Unprocessable Content which typically means there is a validation error. We see a general message "The body field is required" and we see errors array as well where we have body and the list of errors on the body itself. Right? So this is how we perform the validation.

Now let's go into `destroy` and I'm going to return response with no content. No content typically means 204 status code:

```php
public function destroy($id)
{
    return response()->noContent();
}
```

Let's send `DELETE` request on the following URL for ID 1. Send and we see 204. So that's all, that's how we implement all of these five methods with their corresponding status codes: 200 status code, 201, 200, either 200 or validation 422, and 204.

Now we're going to create migration for posts table and we're going to create model as well and it's time to actually save data into the database and return the data from the database.

To create model in migration we're going to use Artisan:

```bash
php artisan make:model Post -m
```

`-m` flag to generate migration alongside with the model. I'm going to hit the enter. Two files were created. We have the `Post` model and we have this migration class as well.

Now let's first open migration class. So Laravel is smart enough to generate the following boilerplate code. It understands that we want to create new table `posts` and the new table has `id` and `timestamps`. The timestamps are basically two columns: `created_at` when the record was created and `updated_at`.

Now to tell you a little bit more what the migration is and why this is helpful if you are absolute beginner to Laravel. Migration is a special file which saves all the database schema changes. It has two main methods: `up` method and `down` method. `up` method applies the changes into the database. `down` method reverts those changes. And migrations are absolutely crucial when building Laravel applications or any other modern application because we want to keep track all the changes we are making in our schema in a structured and sequential way because when we create some tables, when we add some columns into the table and then our colleague wants to continue working on our project, the colleague should have the same tables and same columns as what I created. So I document those changes into migrations and my colleague simply executes unexecuted migrations and those changes will be applied into his or her database as well. So this is exactly the main purpose of migrations.

Now let's generate several columns into this post table. Let's define several columns. So we need `title` which must be required and I'm going to define `body` to be text and I'm going to define also foreign key to the users table because every post belongs to a user:

```php
public function up()
{
    Schema::create('posts', function (Blueprint $table) {
        $table->id();
        $table->string('title');
        $table->text('body');
        $table->foreignId('author_id')->constrained('users')->cascadeOnDelete();
        $table->timestamps();
    });
}
```

There are two ways to define this foreign key relation. One is using `foreignIdFor()` in which case I have to provide the model name like `User` as an example and that's it. The second way is to do this using `foreignId()->constrained()` and we're going to provide the table name `users` and we can also provide `cascadeOnDelete` whenever user is deleted, posts that user's posts will also be deleted.

Which one to use? Whenever we define relation into `users` table, we can use this `foreignIdFor()` with the model usage. But whenever we define the relation into another table, we must always use the references with the table name. We should not use model name into the migration file unless it is the user model. That's the rule. That's because whenever in the future whenever we execute migrations or whenever we roll back our migrations, the model at some point might not exist.

So if we are not talking about the user model, this is the practice you should follow. When the migrations are about to be executed, the user table will be created. Everything will be executed and at some point, let's say after hundreds of migration files, the user's model will be dropped. So that's totally fine. All right. I hope this makes sense. But because we are talking about the user model and I don't plan to delete user model in my project because it comes with Laravel, it is essential for Laravel, I am not going to delete the `User` model. That's why it is fine to define the relation like this. But for any other table use the following syntax.

Okay. Now we can execute:

```bash
php artisan migrate
```

We hit the enter. No, `create_posts_table` migration was executed and now we have posts table in the database.

Now let's open `PostController` and find the `store` method and let's implement creating new post like we did the validation. I'm going to do the same thing. So I'm going to copy that part. I'm going to actually remove this. And we have the following validation rules for title and for body. So we receive the data and inside the data we are going to save, we're going to assign the `author_id` as well because our posts table has `author_id` as well. So at the moment I'm going to assign `author_id` to be 1. So simply we're creating a post for the user with ID 1. That user by the way does not exist in the database. Our users table in the database is empty. So I'm going to create that user manually. But for now let's assume that it is already there.

After which we are going to use `Post` model. And then on the `Post` model I'm going to call `create()` method. Inside the `create` method I'm going to pass data. So I'm taking this entire data with a title, body and author ID and creating post out of it:

```php
use App\Models\Post;

public function store(Request $request)
{
    $data = $request->validate([
        'title' => 'required|string|min:2',
        'body' => 'required|string|min:10'
    ]);
    
    $data['author_id'] = 1;
    $post = Post::create($data);
    
    return response()->json($post, 201);
}
```

One last thing is to go inside the `Post` model and I am going to define right here `protected $fillable` and I'm going to define three properties or three columns: `title`, `body`, and `author_id`. Why I need to define this inside the fillable? Let me explain this.

Whenever we are calling `create()` method and providing this associative array, we are doing a mass assignment of multiple properties at the same time into the model. So we have only three properties right now data inside the data: title, body, and author ID. But that data might be massive data: 20, 30, 50 properties inside. So when we do the following we are assigning all properties at once and sometimes if we don't define this fillable there might be some sensitive data as well inside the post model which we don't want to be filled and saved in the database. As an example, we might be filling and creating user model like this and user table has `is_admin` column in the database. And whenever you are creating a new user, you are registering a new user, we don't want this `is_admin` to be passed right here. Of course, we do the validation. Of course, if we don't include `is_admin` inside the validation rules, they will not be presented. So simple example is that if we simply open Postman make POST request and we provide title and we're going to provide body as well, even if we provide additional flags like `is_admin: true` as an example, when we validate the data we only get the data which was validated. So if I return the data right now, `is_admin` is not going to be there because we don't have any rule for `is_admin`. So that's one really good security measurement by Laravel. So when we validate the data, we don't have any unintentional data inside it. That's good.

However, Laravel provides an extra security level when creating posts. So even if we have `is_admin` flag for the user as an example and we provide that inside through this data, if that `is_admin` is not defined inside fillable, then it will not be provided, will not be filled and will not be saved in the database. I want to make this very very clear that's why I'm explaining the same thing.

Cool. Now since we define `title`, `body`, and `author_id` into fillable, we know that we can create post. So I'm going to save this. Let's go into `Post` model. Save that model as well and send the request. Let's see what we're going to get. We get 201 status code. We get just created post with author ID.

And by the way, how was that possible? Because I thought we didn't have user in the database. So if we provide `2` here, that also works. It looks like that this `author_id` doesn't have a proper relationship on the users table because we don't have users with ID 1, 2, and 3 in the database. I missed that constraint part. That constraint part is a crucial and important part because right now it is just a column. We try to set up this relation but it is not constrained meaning that we are allowed to put any information inside the `author_id`. But since I add this constraint now it means that we will not be able to enter some information inside the `author_id` which does not exist in the users table.

Now this is what I'm going to do. I'm going to roll back only one migration file which is `create_posts_table`:

```bash
php artisan migrate:rollback --step=1
```

So it's going to drop posts table and now I have updated code here. So I am going to re-execute that migration:

```bash
php artisan migrate
```

And now I'm going to have this `author_id` to be constrained. Meaning if I send request to create post with the author ID 3, this should not work. Let's send the request. Look at this. So we have this "Integrity constraint violation: foreign key constraint failed". This is exactly what I just said. So we are trying to use the author ID 3 but there is no user with the author ID 3. Even there is no user with the author ID 1. That's why I expected an error. Right?

So now what we are going to do, we're going to create one user. `php artisan tinker`. Now let's do the following:

```php
$user = User::create([
    'name' => 'Zura',
    'email' => 'zura@example.com',
    'password' => bcrypt('password')
]);
```

This should create the user. Okay, the user was created. And by the way, what is the ID for the user? We're going to check this because it might not have the ID 1 because we already created and deleted some of the users. So it might not have ID 1. Exactly. Okay, it has ID 2. So, you know what? Let's update the users. Let's print the user. This is it. Let's update the user's ID to equal one. `$user->save();` Okay. Now, we have a user which has ID 1. So, if I select the user with ID 1, we're going to find it. Now, if I send the request, that should already work because we have user with ID 1. So that created new post for the author ID 1. Really cool, really awesome. And we return the status code 201.

Now let's do `update` as well. Or maybe let's simply first return all the posts from the database. For this, we're going to use `Post::all()` method:

```php
public function index()
{
    return Post::all();
}
```

At the moment, I'm going to return all the posts for all the users no matter what. So sending `GET` request to get all posts. We are going to get the following list of the posts. Awesome. Store is implemented.

Let's go into `show`. Now here we have the ID. That's really interesting thing. So what we can do here is to select the post with the following method. `Post::find($id)`. If it finds the post will be populated. If not the post will be null. All right. So if the post doesn't exist, we're going to return Not Found 404. There is a built-in method in Laravel which is called `findOrFail()` which will exactly do that. If the post does not exist, it will return with 404 status code. If the post exists, we are going to return that post:

```php
public function show($id)
{
    return Post::findOrFail($id);
}
```

Save it. `GET` request for a specific post. We hit the enter. The post was returned. Now let's try to find a second post. It doesn't exist. Now we have this 404. "No query result for model Post 2."

Now I'm going to show you a shorthand version of this. Laravel supports route model binding. So if we type `php artisan route:list`, we have the following routes. And if you pay attention to GET a specific route, we have a `post` variable here. So what we can do is change that string into `Post` and give this also `post` name:

```php
public function show(Post $post)
{
    return $post;
}
```

Now, Laravel is smart enough to identify that if user is trying to get the post instance from here, Laravel will try to select the post by itself with the given ID and pass the post here. So, we don't need this line at all. I save it. We make the request. The result is pretty much the same. If we make the request for the first post, we get the first post. This is route model binding. When we take the model class right here, provide the model class and take the model instance.

Now let's do the `update`. So we get the data again. We have the string ID which we can change into `Post`. Instead of selecting the post manually by the ID, we take the `$post` here. Then on `$post` I am going to call `update()` providing the entire data. The post is updated and then let's return updated post object:

```php
public function update(Request $request, Post $post)
{
    $data = $request->validate([
        'title' => 'required|string|min:2',
        'body' => 'required|string|min:10'
    ]);
    
    $post->update($data);
    return $post;
}
```

Now let's perform the update for the first post which has the title "Post One", body "Post One Body". I'm going to change the title into "Updated Title". Send the request. Now look at this. We have the title updated for the post.

And let's do the `destroy` as well. In which case again we can change this into route model binding. Instead of ID we accept `Post $post`. We take the post and we call `delete()` on this. The post is deleted and we return with no content:

```php
public function destroy(Post $post)
{
    $post->delete();
    return response()->noContent();
}
```

Now let's send the DELETE request. We get 204 and there are no posts in the database. If we send the request to get all posts it returns with empty array.

When we have small data and small models like posts in this case with only two three properties, it is okay to have this validation data inside the controller. But for building scalable large APIs, it is always good practice to move the validation into a separate place which is called Form Request class.

Now let's create this Form Request class:

```bash
php artisan make:request StorePostRequest
```

So this is the name. I'm going to hit the enter. A new class was created under `app/Http/Requests/StorePostRequest.php`. Let's open this and have a look. This is a basic class. It extends `FormRequest`. It has two methods out of the box: `authorize()` and `rules()`. `authorize()` determines if the user has permission to make this request or is authorized to make this request. I'm going to change this into `true`. I'm allowing user to make the request. Inside `rules()` we're going to define all the validation rules we need:

```php
public function rules()
{
    return [
        'title' => 'required|string|min:2',
        'body' => 'required|string|min:10'
    ];
}
```

Then we created the Post Request. Awesome. That's all what we need basically. Now let's go inside the controller and I'm going to change this `Request` into `StorePostRequest`:

```php
use App\Http\Requests\StorePostRequest;

public function store(StorePostRequest $request)
{
    $data = $request->validated();
    $data['author_id'] = 1;
    $post = Post::create($data);
    return response()->json($post, 201);
}
```

We only change the class and now the request is instance of `StorePostRequest` and we don't call `validate()` anymore here. Instead we call `validated()` which returns validated data done by this `StorePostRequest` rules what we defined here. Now that's all what we need to change. Nothing else, it's going to work in the same way.

However, we can define much more rules right here. We can even customize messages which is something I'm going to do also. I'm going to define right here:

```php
public function messages()
{
    return [
        'title.required' => 'The title is required',
        'title.string' => 'The title must be a valid string',
        'title.min' => 'The title must be at least :min characters',
        'body.required' => 'The body is required',
    ];
}
```

Now let's go into Postman and send POST creation request. Now because I am passing title, it will simply work. Let's do this. It works. That's right. Now I remove the title. Hit on Send. And now we have the following message. "The title is required". That is the custom message. By default, if I comment out this, I'm going to get the default message. "The title field is required."

All right. So I can even customize the rules for or excuse me, I can even customize the messages for specific rules. Instead of having hard-coded values here and here, we can use `:min` which will be replaced with the actual number what we have here.

```php
return [
    'title.required' => 'The title is required',
    'title.string' => 'The title must be a valid string',
    'title.min' => 'The title must be at least :min characters',
];
```

Now I'm going to save this, hit on Send and now we have "The title must be at least 2 characters". If I change this into 4 then we have 4 characters here. So this is how we can customize messages not only for a single property but for different rules of a property as well which is really helpful.

At some point if we decide that we want to allow tags on the post as well, we're going to define rules such as `tags` as an example. Let's say that we allow user to provide multiple tags on the post. Let's remove this `is_admin` because we don't need this anymore. So `tags`, let's say it is an array and we provide couple of options like the post is for PHP and it is for Laravel. We provide multiple text. Now how we're going to validate this?

```php
public function rules()
{
    return [
        'title' => 'required|string|min:2',
        'body' => 'required|string|min:10',
        'tags' => 'array',
        'tags.*' => 'string|min:2'
    ];
}
```

We have `array` validation rule. So we provide the `tags` is an `array`. And then we can provide `tags.*` which means every tag inside this tags array should be whatever we decide like `string` and the minimum should be 2 characters. So this is how you can also validate an array type of data in your request.

Now we're going to talk about API resources which is in my opinion really important part of building scalable and secure APIs. All right. So what is API resource? API resource is a special class which gives you ability and control on what you are returning from your API.

A simple example. So we are returning everything from posts as you can see. So when we make the request we see ID, title, body, author ID, created_at, and updated_at. Maybe we have some sensitive information in the post table which we don't want to be returned. So if you're talking about post maybe there is not that much sensitive information, but let's talk about users. So users might have the access token, secure access token. Users might have the email verification date and we don't want that information to be displayed in the API. So we're going to control what is returned from the API. That's why API resources are actually crucial.

To create new API resource:

```bash
php artisan make:resource PostResource
```

`PostResource` is a logical name because we are creating this resource for posts. I'm going to hit the enter. `app/Http/Resources/PostResource.php` was created. I'm going to hit it. It was opened. Now let's define what we are going to return from here. So this `toArray()` method defines the format what we want to return.

Now before I do anything here let's go into `PostController` and I'm going to change what I'm returning from here. Instead of `Post::all()` I'm going to use `PostResource::collection()`:

```php
use App\Http\Resources\PostResource;

public function index()
{
    return PostResource::collection(Post::all());
}
```

Inside I'm going to provide the posts `Post::all()`. So I'm taking all posts, giving into the `PostResource::collection()` and the rest will be handled by the `PostResource`.

Okay, awesome. Now I'm going to define what I'm returning here. So I want to return ID, and inside this `PostResource` the `$this` keyword corresponds to actual post model. So I'm using `$this->id` which will be post ID. I'm gonna return `title` which is going to be post title. I'm gonna return `body` which is going to be post body. I'm going to return `created_at` and I am going to return `updated_at`:

```php
public function toArray($request)
{
    return [
        'id' => $this->id,
        'title' => $this->title,
        'body' => $this->body,
        'created_at' => $this->created_at->format('Y-m-d H:i:s'),
        'updated_at' => $this->updated_at->format('Y-m-d H:i:s'),
    ];
}
```

Yet I'm not returning the `author_id` information and also I am formatting my `created_at` and `updated_at` dates into the following format. Year, month, day, space, hour, minute and second. If we have a look in the Postman, this is the default format how the dates are returned. Now I send the request and look at this what I get. So first we have everything wrapped inside `data`. If I collapse the data, we don't have anything else inside the data. But inside each data now we have ID, title, body, created_at, and updated_at are formatted as I requested. We don't have author information.

Let's say I want to return author information as well. So there are two ways what I can do. First is that I can provide `author` here as an associative array and then I can access author information from the post model itself. For this I need to open `Post.php` and I need to define proper relationship from post to user model:

```php
public function author()
{
    return $this->belongsTo(User::class, 'author_id');
}
```

So I define this relationship. Now let's go into `PostResource`:

```php
return [
    // ...
    'author' => [
        'id' => $this->author->id,
        'name' => $this->author->name,
    ],
];
```

Let me save this and make the request. Now look at this. So now we have author information alongside with every other post information. We have the ID and name as well. This is pretty cool.

But what if we need same type of format for products, for notes, for some other resources. Now it's good thing to create a separate resource for the user:

```bash
php artisan make:resource UserResource
```

I'm going to open this. I'm going to return an array from here:

```php
public function toArray($request)
{
    return [
        'id' => $this->id,
        'name' => $this->name,
        'email' => $this->email,
    ];
}
```

Now let's go into `PostResource` and now `author` corresponds to new `UserResource`:

```php
'author' => new UserResource($this->author),
```

I'm going to save this. I'm going to hit on Send. And now I see author has ID, name, and email. And this is pretty cool.

All right. Awesome. Let's go into `PostController`. And I want to change few things here. We're going to return the instances of this `PostResource` not only inside the `index` method but we want to return this inside other methods as well. So we want to change when the post is created, we're going to return `new PostResource($post)`:

```php
public function store(StorePostRequest $request)
{
    $data = $request->validated();
    $data['author_id'] = 1;
    $post = Post::create($data);
    return new PostResource($post);
}
```

Now let's send the POST request. Click on Send. We get the post model as resource. We have author information as well which might not be ideal. So sometimes we want the author information, sometimes we don't want the author information because when I'm creating a new post, I am the author typically. Right now we haven't done the authentication part but we will do, and when new post is created I am the author. I know who is the author. Why do I need to get the author back? Also in some cases when I'm getting the post, if I am getting my post, why do I need the author? That's a question probably and we will answer that question.

But let's first change all places and return resources because that's the important part when building APIs. When getting a single post, we need to return it:

```php
public function show(Post $post)
{
    return new PostResource($post);
}
```

When updating the post and then returning it:

```php
public function update(Request $request, Post $post)
{
    $data = $request->validate([
        'title' => 'required|string|min:2',
        'body' => 'required|string|min:10'
    ]);
    $post->update($data);
    return new PostResource($post);
}
```

And when deleting the post, obviously we don't return anything. Now, we are using `PostResource` everywhere. And let's test getting a single post with ID 2. Here it is. We get the post. If we try to get the first post, I think this doesn't exist. So, we get 404, which is great. Ideal.

Okay, now we are getting author every time as I mentioned. Let's actually get all the posts what we have. So we have couple of posts and we get the author every time. This is how I'm going to control whether the author should be returned or not. I'm going to go inside the `PostResource` and instead of getting this `author`, I'm going to change this into `whenLoaded()` and provide `'author'` string here:

```php
'author' => $this->whenLoaded('author', function () {
    return new UserResource($this->author);
}),
```

Author is a relation into user from post. So when this relation is loaded then pass it into the `UserResource`, otherwise it will not pass it. So in this case the relation is not loaded. So the author information is not going to be presented in the API resource in the response.

So if I go into `PostController` scroll at the top and let's say that I am getting all posts, I'm going to call `with(['author'])`:

```php
public function index()
{
    return PostResource::collection(Post::with('author')->get());
}
```

So I'm getting the posts with author which means now relation author will be loaded. So I save that. I'm going to hit on Send. Now we have all the data and we have author information as well.

And one last thing about the resources. Resources allow us to return paginated response as well. So I'm going to call `paginate()` here instead of `get()`:

```php
public function index()
{
    return PostResource::collection(Post::with('author')->paginate(2));
}
```

Now let's see how this changes the result. So we have data at the moment. Click on Send. Now we have `data`, `links`, and `meta` as well. And that information returns everything about the pagination like what is the current page, from which record to which record we're displaying, how many items we're displaying per page and so on. If I change this pagination into 2 and I'm returning only two records, now this is how it looks like. Let me collapse the link section. Now last page is 2, we are displaying from one to two per page, and totally there are two records. So based on that information on any client whether this is a web or mobile application you can construct pagination links and show how many links are available totally based on the current page, based on total, and based on the per page as well. So that is actually really good.

And one additional thing, if I go and get a single post, that single post is returned. That's because we are explicitly converting this resource into JSON. So if I remove this `response()->json()` and return this in the following way:

```php
public function show(Post $post)
{
    return new PostResource($post);
}
```

Now look at this. What happens? Now the returned post is wrapped inside the `data`. So that is sometimes convenient depending on your use cases and your client as well. And that wrapping everything inside the `data` is also done in couple of other frameworks. So that might be the case what you are looking for. Even right now when we create new post we are returning this with a custom response JSON. That's why when we create new post we don't see this `data`. If I remove that and save it and send the request, so we see this wrapped inside the `data`. And by the way, look at this. The status code is also automatically set by Laravel. Laravel knows that we just created a new record and it sets the status code by itself. Right? That's pretty cool. But this is wrapped inside the `data`. And the same thing will happen in the update as well. If we try to send a PUT request for a specific post, we still get wrapped inside the `data`. So this is the default behavior and that might be okay for you.

If you want to disable this, however, you need to go into the `PostResource` class and we have `public static $wrap = null`:

```php
public static $wrap = null;
```

And that data wrapping will be disabled for that resource. Now when we update the data or when we get a single post, we don't see this wrapping inside the `data`. However, when we get a list of posts, we're going to still see everything inside the `data` because except data, we have additional columns, additional properties here. And we want this to be returned like that. However, we disabled this wrapping for only one resource and that is `PostResource`. If you want to globally disable that, you're going to open `AppServiceProvider` and you're going to use `JsonResource::withoutWrapping()`:

```php
use Illuminate\Http\Resources\Json\JsonResource;

public function boot()
{
    JsonResource::withoutWrapping();
}
```

Depending on your use case, maybe you want everything to be wrapped inside the `data` and if this is the case, you should always return resources directly without custom response JSON and you should not disable this wrap property on the `PostResource` like this or globally from `AppServiceProvider`. However, if you want to remove this `data`, you know what to do.

Now we're going to start working on registration and login. But before I do this, I'm going to make commit of all the changes what we have so far. VS Code has integration into version control system Git in this case and we can make a commit from the following interface or we can open the terminal and execute first `git status` to see the result of the files. So these files have been modified. These files were added. So I'm going to execute `git add .` to add all files and then after `git status` will give me all files as green. So Git is watching those files now and I can perform a commit:

```bash
git commit -m "Create posts CRUD with resources"
```

So now I created a second snapshot of this project. Typically, you're going to do these snapshots as often as you can, but also make them meaningful. Like don't do one line change and then a snapshot. It's not recommended thing.

Okay. So now since we have the typical CRUD functionality, I want to focus on authentication and then we can actually start building the project which is our really cool AI based project.

So first I'm going to install Laravel Breeze. To install Laravel Breeze, we're going to execute the following command:

```bash
composer require laravel/breeze --dev
```

To install this as a dev dependency. So Laravel Breeze is a first-party package which gives you ability to scaffold your project with authentication into different technologies. So if I execute:

```bash
php artisan breeze:install
```

Then it's going to give me a couple of options like Blade with Alpine. So this is the default scaffolding which gives you ability to create this registration, login, profile management using Blade and Alpine.js. We have Livewire with API as well as the functional API. We have React with Inertia, Vue with Inertia, and API only. So we are looking for API only:

```bash
php artisan breeze:install api
```

And I'm going to also choose the testing framework to be Pest. So let me wait a couple of seconds until this scaffolds everything. Okay. First of all, it detected that `api.php` routes file already exists. That's great because we executed `php artisan install:api` command which created that API routes. That's fine. One new database migration has been published. Would you like to run all the pending database migrations? We can execute yes. Nothing to migrate because we also have the Sanctum access tokens. So nothing to migrate, but right now it is going to do a couple of other things.

Okay. So everything has been scaffolded successfully. Now I want to show you what has been changed in our project. So if I click on this source control, we see bunch of changes in our project. Let me have a look if I have an option to view this as a tree. Yes, I do have this option. So I'm going to minimize everything and let's understand what has been changed so far.

So inside `composer.json`, Laravel Breeze was installed. `package.json` and `vite.config.js` was completely deleted because `package.json` is for asset building for JavaScript for CSS and we don't have any kind of website, we don't need JavaScript and CSS, we have only API. So this was gone. `vite.config.js` the same, it is for the Vite server, Vite is a npm server for building assets, so we don't need that.

Inside `app` folder it created couple of controllers inside `Auth` folder that is for the registration, email verification, password reset and so on. It also published the middleware `EnsureEmailIsVerified` that's for the email verification process. We also have `LoginRequest` class right here. We also modified `AppServiceProvider`. We can have a look at this as well. So it edited the following create URL using the following syntax. So that's basically for the password reset functionality.

Now inside `bootstrap/app.php`, we have couple of new middlewares. Again, let me collapse the left side. `EnsureFrontendRequestsAreStateful` which is something we don't need to be honest because frontend requests will not be stateful.

So before I continue here, we see bunch of changes. I said so many right now. So we see bunch of changes and not all of them is relevant right now to us. But as a beginner developers, because I'm targeting this tutorial to beginner guys, as a beginner developers, we should understand how to work with existing code. That existing code might be generated using AI. It might come with some first-party package like Laravel Breeze. It might come with third-party package, something else. So we need to understand how to read that code, how to modify that code, how to get along with that and how to delete unnecessary code as well.

So again I'm going to continue and give you a couple of overviews like we have this `cors.php` which is Cross-Origin Resource Sharing. I'm going to talk about this a little bit later. We have this `sanctum.php` updated. It has inside the stateful basically some of the URLs were updated. Not so important right now. Resources are completely gone. CSS file was deleted. JavaScript files was deleted and the Blade files was also deleted. This is excellent.

Inside routes, we see `api.php` is modified. And the thing is that our routes are completely gone, which is not something what we want. We have to recover this. Inside `web.php` we have also some changes and we have a new untracked file which is `auth.php` and the `auth.php` contains all the authentication related logic that was generated by Laravel Breeze. And we have tests file as well.

Okay let's start with this `auth.php` and I'm going to simply delete, not delete, close all the tabs and let's open `auth.php`. So `auth.php` is used inside `web.php`. Inside `web.php`, we have included this `auth.php`. So what's the thing? What's going on right here? So why do we have everything inside `auth.php`? What is `auth.php`? How it is included inside `web.php`? And why don't we see those `auth.php` inside `api.php` as well?

So there are two types of authentication using Sanctum. One is the session-based and cookie-based and the second is the fully token-based authentication. So right now I have to open the official documentation and I'm going to type Sanctum here, Laravel Sanctum. So this is the URL. And here we have a couple of sections and we have three main things I want to focus on: API Token Authentication, SPA Authentication, and Mobile Application Authentication. So this is what I want to target on.

So by default, Sanctum is smart enough to basically support all of them but by default it comes with a middleware and the functionality that is necessary for the browsers, for the web applications, more specifically for the single page application authentication because it supports by default sessions as well and cookies as well because if you are building your API for your browser and then you create a standalone React or Vue.js application which uses that API, then this is exactly what you're looking for.

So in fact if I open `app.php` from Bootstrap, we're going to see here `EnsureFrontendRequestsAreStateful`. What does this mean? We know that REST is stateless which means every request is independent and server doesn't have any information about the previous request. But right now `EnsureFrontendRequestsAreStateful` means that requests need to be stateful. So session need to be initialized. So I'm going to comment out this part completely. Comment out. We don't need the frontend requests to be stateful.

Also I want to have a look at the `AuthenticatedSessionController` which is basically the same as login controller. So first of all pay attention to the name `AuthenticatedSessionController`. So we don't have sessions at all in the REST API, right? But because this is targeted to the frontend, the web application frontend, because the browser whenever makes request into the even the API, then the sessions can be initialized and we see that the name includes "session" as well. So this is not what we want. We're going to modify this part.

But first, I want to understand what's going on here. Now, because this is targeted to the web application, we can see that all this authentication part, registration, login, forgot password, reset password, verify email, email verification, notification, logout, all that part is in this `auth.php` and `auth.php` is part of the `web.php`. So, they are part of `web.php`, which is something I don't want. So, I'm going to cut this out from here. I'm going to open `api.php` and I'm going to include them right here. Also, in our `api.php`, several things are lost like our endpoints are completely lost and we're going to recover them.

Git actually keeps track all the changes what has been made in this file. So, right now we can see this red carrot here. We also see red carrot which identifies that something has been deleted on these lines. And right here this blue line actually means that something was changed on this line. So I'm going to again copy this and I'm going to revert this file completely to its original state. So I'm going to click on this red carrot and revert this. I'm going to click on this blue line and revert this. I'm going to click on this red carrot and revert this. And finally, this is the last part. Revert this. So everything was reverted how we had previously. Awesome. And the only thing is that we have now this `auth` part. So authentication related routes right now are part of the API.

Okay. So far so good. Now let's go into changes again. And I want to review that everything is basically fully clear. And I want to also target the places where sessions are still used. `LoginRequest`. We're going to come back to `LoginRequest`. `AppServiceProvider`. We talked about this. Let's open `sanctum.php`. Inside Sanctum, we are using this `web` guard. Nothing significant has been changed in Sanctum. The only thing that was changed is this `stateful` domains. So if we are talking about the statefulness, nothing is stateful to be honest. So we are building an API and that API is not going to be stateful because we are doing this in a slightly different way. We are doing this instead of sessions and cookies, we're going to have API tokens. Well, for now we can leave everything as it is.

And I'm going to target to the `AuthenticatedSessionController`. And I don't even like the name. So I'm going to start by changing its name. I'm going to call this `LoginController`. Okay, good. Now let me change this here as well. Okay, good. Now let's open `auth.php` and find this `AuthenticatedSessionController` and I'm going to replace this with a `LoginController` here and here and here as well. That's more like it.

Also, we have this `RegisteredUserController` which is more like the same name I would name it. We can call this also `RegisterController`. That would be also fine. I'm going to click on this, open this, and we're going to target the registration part as well.

Now, I want us to have a look at the API Token Authentication part. How we're going to issue API tokens. How also we're going to perform the registration, which is basically pretty much the same thing what is already done in `RegisteredUserController`. But the thing is that we are not going to perform authentication in the following part.

But first let's have a look at the authentication part in this Sanctum documentation. So first we need to implement, we actually need to use `HasApiTokens` trait on the user model. So let's do this. We're going to open `User.php` and we are going to use the trait `HasApiTokens`:

```php
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;
}
```

Okay, that's first thing what we need to do. After which we can already start creating tokens with the following logic. User might have multiple tokens. We are going to assign the token name and we can optionally assign some token abilities to the token and once we create the token we are going to return that token as plain text token to the user. Okay. So this is pretty interesting and also pretty easy as well.

Let's go into registration part. In the `RegisterController` I'm going to remove this `Auth::login()` because we don't want the login and it's not going to actually do anything. So what we do is that we create the user in the following way and we can simply return just created user information or we can simply return no content which means that the user is created, there's nothing we can do anymore.

Okay so this is the first step. And actually let's try to do this now. I'm going to click on this collections and I'm going to create new collection, blank collection and let's give it name also actually we can give it name from here. Laravel REST API. Okay awesome. Next we're going to create request inside this Laravel API and that request is going to be Register.

So we are making requests on `localhost:8000/api/register`. If we have a look inside `auth.php` which is already part of `api.php`, we can see that the URL is `register`. So we are making request into `register`. Okay, let's go into headers section and we're going to add `Accept: application/json` and we're going to add `Content-Type: application/json` as well.

Now let's go into body and we can send body as raw or as `x-www-form-urlencoded` as you want. So we're going to provide `name`, and actually we already have one user in the database which is Zura. So let's create John. Name is John. Email is going to be `john@example.com`. And we're going to provide password as well. However, let's provide the password from 1 to 6. However, this is not going to work and we're going to get the validation errors.

First of all, we're sending the `GET` method. Let's change this into `POST` and make request. And now we're going to see this validation error on the password because password field confirmation doesn't match. So, if we have a look in the `RegisteredUserController` in the `store` method, we're going to see couple of rules added on each properties like `name`, `email`, and `password`. So I think this is pretty clear: `email` required, string, lowercase, email, and maximum 255 and also that `email` must be unique among users table email column. Email column is automatically detected by the property name.

So you can have a look at the whole validation rules in the Laravel official documentation. You can search for "validation" here. Just click on this and then search for available validation rules. That's it. And you can find everything here including this `unique`.

Let's go back into Sanctum documentation and the password. It's `required` and `confirmed`. That `confirmed` makes sure that there is `password_confirmation` property also in the request. And we have another rule `password:defaults` which means that the password must be minimum eight characters. It must contain uppercase, lowercase, symbols, and so on. So we have all these rules.

Now let's open Postman. And we can see these two validation rules. We are failed. First we don't have this `password_confirmation` which is something we need to do. So I'm going to pass `password_confirmation` and this is going to be from 1 to 6. All right. So send the request. Now we're going to have one more validation rule failed that the password must be at least eight characters. We provide 7 and 8 and we send the request and now it is going to work. Actually that `defaults` method doesn't have all that kind of validation rules as I mentioned like the lowercase, uppercase letters and so on, but that's very basic. However, we can provide additional methods like `letters` we can provide that the password must contain letters, we can provide `numbers` as well that the password must contain letters and numbers. We can provide some special characters as well. We can provide how many symbols the password should be minimum and so on. So we have couple of options. Anyway, there is ability to define that strong password but for now let's leave this into `defaults`.

Okay. And since we provided eight character password, right now the user is created. We see 204 status code. Now we can already try to authenticate with this email and password and generate the token.

However, we're going to take a look at the `LoginController`. Okay, let's see. We are using custom `LoginRequest`, then `Auth::attempt()`, then `session()->regenerate()` which is something we totally need to remove, and then we are returning no content. Okay, we have to change this part once the authentication is done.

Now once the authentication is done, we have the user information inside `$request->user()`. Okay, this is what we need. Then on that user we can call `createToken()` and provide the token name. So let's come into our VS Code and on that user we're going to call `createToken()`:

```php
public function store(LoginRequest $request)
{
    $request->authenticate();
    
    $user = $request->user();
    $token = $user->createToken('main')->plainTextToken;
    
    return response()->json([
        'user' => new UserResource($user),
        'token' => $token,
    ]);
}
```

Once the token is created, we're going to get this through `plainTextToken`. So, we're going to get this token as a plain text. But after this, that token will be saved in the database as encrypted token and we will not be able to get that as plain text token anymore. So once we show this to the user, there is no other way for the user to see that token.

Okay, now since we performed the authentication and we generated the token, I'm going to do the following. I'm going to return the authenticated user information through new `UserResource` and provide the authenticated user and I am going to return the `token` as well.

Now we're going to focus on this `authenticate()` part. What this actually does. I'm going to open this `LoginRequest` and we're going to have a look. So this is typical Form Request which has `authorize()` true and it has validation rules as well: `email` and `password`. Scroll down below and it has this `authenticate()` method. So it uses rate limiting functionality as well. Through this method `ensureIsNotRateLimited()`. So I will explore this method as well but for now you can simply think that this checks that the user has not made too many requests in short period of time with incorrect credentials. So if the user made too many requests in a short period of time with incorrect credentials then we're going to simply get the exception.

So `ensureIsNotRateLimited()` looks at this. And it's checking if the user has not made 5 requests in this short period of time. This `throttleKey()` is simply a unique text taken from the user's email address and the IP address. Simply converted this into a lowercase and run this into a transliterate method simply to remove any malicious characters from there and to make this email and IP address concatenation fully safe for caching. And we are using this caching through rate limiter `tooManyAttempts()`. Okay, if this is false then we return. So it means rate limit wasn't hit. However, if this is true and the code comes here, we are checking in how many seconds user is able to send the request again and we are throwing this validation exception with this message.

Let's go into Postman. I'm going to duplicate this. This is the second. Let's call this Login. The headers must be there. Inside the body, we're going to send only email and password and the URL needs to be `login`. So I'm going to save that endpoint as well.

Now I'm going to change the password and provide a different password. Okay. So send one, we get this 422. "The credentials do not match our records." Second request, third request, fourth request, fifth, and sixth. Now "Too many login attempts. Please try again in 46 seconds." Again, "Please try again in 33 seconds." So this is exactly what is done right here. Okay. So that's the whole story. We're going to talk about rate limiting by the way in this course and I'm going to give you examples how you can add the rate limiting into your application. But for now this is what it does.

Let's go back and if the rate limit is not hit and if the exception is not thrown basically, then here we try to authenticate user with email and password. If the login attempt was not successful, then we save inside the rate limiter that user tried one time authentication with incorrect credentials. And we throw this validation exception with this message `auth.failed` and that `auth.failed` message has this translation "These credentials do not match our records."

However, if the authentication was successful, then from the rate limiter, we clear all incorrect authentication attempts and the authentication does its job without throwing an exception. And this `Auth::attempt()` method also sets the request user variable. So if this doesn't throw an exception and if it returns normally, then we know for sure that we have `$request->user()`. We take that user, create the token, return that token.

Okay, I'm going to scroll down below and implement logout as well because that's important part. Instead of this `web` logout, we don't have the web guard anymore. We don't have sessions. We don't have anything. Okay. So what we're going to do, again take the current user from `$request->user()` and then on that user we're going to access `currentAccessToken()` and then we're going to call `delete()` on that current access token:

```php
public function destroy(Request $request)
{
    $request->user()->currentAccessToken()->delete();
    return response()->noContent();
}
```

Okay, so let me save this and now I'm going to make request with correct credentials. So I'm going to hit on Send. Look at this. So we received the user information. We received the token. Now I'm going to take the token and provide the token to all subsequent requests.

However, we also need to add the authentication part into our API endpoints. I'm going to click on collections. This is the Laravel REST API collection. I'm going to click on this as well. And I'm going to go into the Auth part. Inside Auth part I'm going to choose Bearer Token and I'm going to paste this token.

Now we're going to add the authentication part into our API endpoints. So for this we're going to open `api.php` and just like we are using this `auth:sanctum` middleware on the user, we're going to add this middleware to all the API endpoints we have right here for which we need authentication:

```php
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
    
    Route::prefix('v1')->group(function () {
        Route::apiResource('posts', PostController::class);
    });
});
```

Now look what happens. So everything right here is protected under this `auth:sanctum` middleware. But if I come here and send the request that still works. How? Because if we click on the authorization part, we see that the authorization type is taken from parent and the parent is the collection. That's a Postman specific thing. So if I go into Get Posts again and if I add no, so I'm not sending any authentication information. Click on Send. We see 401 Unauthorized.

In order to actually make the request and get the information through the whatever, through JavaScript, through PHP, whatever into our REST API, we are going to send Authorization header. `Authorization: Bearer {token}`. That token is what was returned in the login request. Again let's go into login request and this is the token. So I'm going to take that token, go into Get Posts and right here I'm going to paste that token. Now if I send the request we see all posts 200 status code. If I click on this and add extra symbol inside the token, the token is not valid anymore. Send the request we see 401.

Now we added authorization part in our application. We have endpoint to get the posts. We can duplicate this and let's give it name Create a Post. We're going to switch this into `POST` method. The endpoint stays the same. Inside the body we are going to provide post title to be "Post Title 11" and body "Post Body 11". So again let's send the request. Authorization part again is taken from the parent. So the Bearer token is passed through these headers. New post was created with post title "Post Title 11" and "Post Body 11". Right. Okay. Great.

Now if I go into Get Posts again and send the request, we're going to get all the posts including the one what we just created. However, here we are returning all the posts, but we want to return only posts that belongs to the currently authenticated user. So we're going to get the currently authenticated user information here:

```php
public function index()
{
    $posts = auth()->user()->posts()->with('author')->paginate(15);
    return PostResource::collection($posts);
}
```

There are a couple of ways. So I can use `$request->user()` or I can use `auth()->user()` or `auth()->id()` to get the currently authenticated user ID. Now since we have the user now we can call `posts()` and then `paginate()`:

```php
public function index()
{
    $posts = auth()->user()->posts()->paginate(15);
    return PostResource::collection($posts);
}
```

Now we see empty data because this is the new user. This is user John and John actually doesn't have any posts. The post was created through the user John even was not created by John because we have hardcoded `author_id` here 1. So, we're going to change that part as well:

```php
public function store(StorePostRequest $request)
{
    $data = $request->validated();
    $data['author_id'] = auth()->id();
    $post = auth()->user()->posts()->create($data);
    return new PostResource($post);
}
```

Now if I create new post for John and then I go into Get Posts and send the request, I'm going to get one post which was created for John. So index is perfect. We're getting all the posts for the authenticated user. Create is great.

Now to get a single post for the user, we're going to do some checks. I'm going to get the currently authenticated user through `auth()->user()` and then I'm going to check if the currently authenticated user's ID is different from the post's `author_id`. It means that I am trying to view a post which belongs to somebody else:

```php
public function show(Post $post)
{
    if (auth()->id() !== $post->author_id) {
        abort(403, 'Access forbidden');
    }
    return new PostResource($post);
}
```

We can simplify this and we have `abort_if()` function as well. That's short shorthand version:

```php
public function show(Post $post)
{
    abort_if(auth()->id() !== $post->author_id, 403, 'Access forbidden');
    return new PostResource($post);
}
```

I'm going to put this in couple of other places. We're going to put this in the `update` place because we are not allowed to update the post if that post does not belong to me. And in the `destroy` place as well, we are not allowed to delete the post if that post doesn't belong to me.

```php
public function update(Request $request, Post $post)
{
    abort_if(auth()->id() !== $post->author_id, 403, 'Access forbidden');
    // ...
}

public function destroy(Post $post)
{
    abort_if(auth()->id() !== $post->author_id, 403, 'Access forbidden');
    // ...
}
```

Now we have all the validation rules in place. Not the validation rules, but the security checks.

Now let's go into Postman and let's add those endpoints. So we have Get Posts, Create a Post, Get a Single Post where we're going to provide the post ID, Update a Post, Delete a Post, and Logout. Let's test logout:

```php
Route::post('/logout', [LoginController::class, 'destroy'])
    ->middleware('auth:sanctum')
    ->name('logout');
```

Now let's perform logout. We see 204 status code. And if after this we try to get posts which internally is using this old authorization token which was actually deleted because of the logout, we are going to see Unauthorized because that token is not valid anymore. After which we have to call login request again if we want to authorize and get the proper token.

We have seen a basic example of rate limiting. Actually, it was not a basic example. It was pretty comprehensive and interesting example inside the `LoginController` inside this `LoginRequest`. Here we use this rate limiter to save the record and to clear the saved records inside the limiter and also to check how many seconds is available for the throttle key to attempt it again and so on. So this is pretty interesting case. However, in most cases, we need a pretty basic and simple rate limiting functionality that a user should only make whatever 60 requests as an example per minute or 200 requests per minute, not more than that.

How we're going to do this? So, we have `throttle` middleware and we can see this inside `app.php`. There is `throttle` with two parameters like `6,1` which means 6 requests maximum per 1 minute. The same thing happens here. However, there is ability to define a group inside this `throttle` middleware and this is exactly what I'm going to do. I'm going to open `AppServiceProvider` and right here I'm going to use `RateLimiter`:

```php
use Illuminate\Support\Facades\RateLimiter;

public function boot()
{
    RateLimiter::for('api', function (Request $request) {
        return Limit::perMinute(60)->by($request->user()?->id ?: $request->ip());
    });
}
```

I'm defining rate limiter for the API. Then I'm going to return `Limit::perMinute(60)` and I'm going to group this by authenticated user ID or the request IP if the user is guest.

Now if I go into the API, I have `auth:sanctum` middleware here. I'm going to wrap everything inside `throttle` middleware as well:

```php
Route::middleware(['auth:sanctum', 'throttle:api'])->group(function () {
    // ...
});
```

Now let's go into our Postman and let's try to send the request one. We received the user information. Okay, that's fine. I'm going to take this go into collection. Go into Auth section and replace this old expired token with a new one. Okay, then I'm going to try to get the posts. Get the posts. That worked. We got the posts. Get again. Get again. Now we see "Too Many Attempts". That's it. Only 60 requests per minute is okay. But after that we get this "Too Many Requests" with status code 429.

And the great thing is that we have a function here. So we can have logic. If the authenticated user is admin, you can provide 1000 requests per minute. If the authenticated user is a regular user then you can provide 60 or 200 requests. So you have a logic and you can define how your rate limit should work. And we also have different methods like `perDay()`, `perHour()`, `perMinute()`, `perSecond()` whatever is suitable for you.

Now I'm going to start working on an actual project, our final project of this course. But first, we're going to make commit of everything. I switched right now into Cursor because we are going to basically use AI in some of the places to autogenerate the code. But don't get scared. I'm going to explain everything. We are not going to take code from AI simply without explanation. And also we are not going to like generate hundreds of lines of code. You will be able to follow along with you typing.

Now first let me commit everything. I'm going to click on commit. Now I'm making commits through this UI not using terminal. So we're going to start everything by first generating the model and the migration. You know what the project is about. We are going to generate prompts out of the uploaded image with the help of AI so that you can take that prompt, give it to AI image generation engine, and you're going to get the new image which will be really similar to the uploaded one.

Okay. So we're going to start everything from the migrations and I'm going to create new model and migration by executing:

```bash
php artisan make:model ImageGeneration -m
```

`ImageGeneration` model and the migration was created. Let's open the migration. We have this `image_generations` here and let me add a couple of properties:

```php
public function up()
{
    Schema::create('image_generations', function (Blueprint $table) {
        $table->id();
        $table->foreignId('user_id')->constrained()->cascadeOnDelete();
        $table->string('image_path');
        $table->text('generated_prompt');
        $table->string('original_file_name');
        $table->integer('file_size');
        $table->string('mime_type');
        $table->timestamps();
    });
}
```

Now I'm going to bring up the terminal and I'm going to execute this migration:

```bash
php artisan migrate
```

`create_image_generations_table` was executed properly.

And we're going to create controller as well:

```bash
php artisan make:controller ImageGenerationController
```

We created empty controller. It is not a typical resource controller. So I am going to leave it like this. So I'm going to create two methods here. One is going to be `index` from which we're going to simply return all the generations the user has performed. And second, let's add a `store` method which is going to handle uploading image:

```php
public function index()
{
    $generations = auth()->user()->imageGenerations()->latest()->paginate(10);
    return ImageGenerationResource::collection($generations);
}
```

All right, I'm going to open also `api.php` and I'm going to add these new routes:

```php
Route::apiResource('image-generations', ImageGenerationController::class)->only(['index', 'store']);
```

However, we don't have all the resource endpoints of this `ImageGeneration`. So, we don't have GET a single generation. We don't have UPDATE the generation. And we can also provide only actions we are looking for through this `only()` method. We configured only `index` and `store`. That's all what we have.

Now I'm going to import that controller `ImageGenerationController`. Okay, that was imported. Now let's bring up the terminal and I'm going to execute `php artisan route:list`. Let's have a look. Now we have two new routes: `image-generations`. We have the `index` to get all the image generations and we have `POST` to perform the image generation. Okay, cool.

Now we have the model created. We have the migration executed. Let me open `ImageGeneration` model. And we're going to add couple of properties inside fillable:

```php
protected $fillable = [
    'user_id',
    'image_path',
    'generated_prompt',
    'original_file_name',
    'file_size',
    'mime_type',
];
```

We're going to also define the relation to the user so that the image generation belongs to a user:

```php
public function user()
{
    return $this->belongsTo(User::class);
}
```

We can open this `User` and let's define the reverse relation on image generations:

```php
public function imageGenerations()
{
    return $this->hasMany(ImageGeneration::class);
}
```

Now we're going to install the correct package to communicate to OpenAI's API:

```bash
composer require openai-php/client
```

So this is the package we need and this is the package we're going to use in our project to communicate to OpenAI's API. Once this is required, then we have to open the sidebar and we're going to add API key in `.env` file:

```env
OPENAI_API_KEY=your-api-key-here
```

So I'm going to show you how you can get this. In the Google you can simply type "OpenAI API keys" and create an OpenAI API key. Just click on this. If you don't have OpenAI's account, you have to create that. Once you do this then you will probably also need to add your billing information because using OpenAI API keys basically starts charging you. So you have to fill up the billing information as well and you can claim free tokens as well if you want. So, we're going to click "Create new secret key" and you're going to give it name, whatever it's going to be, and you're going to create secret key then copy that key and put in your `.env` file.

Now, I'm going to open `config/services.php` and scroll at the very bottom and I am going to add OpenAI service:

```php
'openai' => [
    'api_key' => env('OPENAI_API_KEY'),
],
```

Now what we need to do, I'm going to create service class. I'm going to bring up the terminal and I'm going to execute:

```bash
php artisan make:class Services/OpenAIService
```

Now let's open `OpenAIService` and this is going to be a typical plain class and it's going to have one main method which will do all the job and that method is going to be called `generatePromptFromImage()`:

```php
use Illuminate\Http\UploadedFile;
use OpenAI\Laravel\Facades\OpenAI;

class OpenAIService
{
    public function generatePromptFromImage(UploadedFile $image): string
    {
        $imageData = base64_encode(file_get_contents($image->getPathname()));
        $mimeType = $image->getMimeType();
        
        $response = OpenAI::chat()->create([
            'model' => 'gpt-4o',
            'messages' => [
                [
                    'role' => 'user',
                    'content' => [
                        [
                            'type' => 'text',
                            'text' => 'Analyze this image and generate a detailed descriptive prompt that could be used to recreate a similar image using AI image generation tools. The prompt should be comprehensive, describing the visual elements, style, composition, lighting, colors, and any other relevant details. Make it detailed enough that someone could use it to generate a similar image. You must preserve aspect ratio exactly as the original image has or very close to it.'
                        ],
                        [
                            'type' => 'image_url',
                            'image_url' => [
                                'url' => "data:{$mimeType};base64,{$imageData}"
                            ]
                        ]
                    ]
                ]
            ]
        ]);
        
        return $response->choices[0]->message->content;
    }
}
```

So this is the way how we're going to get the prompt. Awesome. Now since we do this, we have this main method ready to communicate to OpenAI. We can already use it in the controller.

Let's open `ImageGenerationController` and let's focus on this `store` method. Actually I'm thinking that we need a separate request class here as well:

```bash
php artisan make:request GeneratePromptRequest
```

I'm going to open this and I'm going to modify this a little bit. So first I'm going to add `authorize()` to be `true`. Then I'm going to scroll down below and I'm going to add several rules:

```php
public function rules()
{
    return [
        'image' => 'required|file|image|mimes:jpeg,png,jpg,gif,webp|max:10240|dimensions:min_width=100,min_height=100,max_width=10000,max_height=10000',
    ];
}
```

We have several validation rules we need: we need to make the image `required`, we need to make this to be a valid `file`, we need to make this to be a valid `image`, we need to have a proper `mime` type one of the following, we need the maximum size 10MB (10240 KB), and we also need `dimensions` like minimum width and height 100 pixel, maximum width and height 10000 pixel.

Now let's go into the controller and we're going to focus on this controller class. We're going to change this into `GeneratePromptRequest`:

```php
use App\Http\Requests\GeneratePromptRequest;
use App\Http\Resources\ImageGenerationResource;
use App\Models\ImageGeneration;
use App\Services\OpenAIService;

public function store(GeneratePromptRequest $request)
{
    $user = auth()->user();
    $image = $request->file('image');
    
    // Generate a safe filename
    $sanitizedName = preg_replace('/[^a-zA-Z0-9._-]/', '_', pathinfo($image->getClientOriginalName(), PATHINFO_FILENAME));
    $extension = $image->getClientOriginalExtension();
    $filename = $sanitizedName . '_' . time() . '.' . $extension;
    
    // Store the image
    $path = $image->storeAs('uploads/images', $filename, 'public');
    
    // Generate prompt
    $openAIService = app(OpenAIService::class);
    $prompt = $openAIService->generatePromptFromImage($image);
    
    // Save to database
    $generation = $user->imageGenerations()->create([
        'image_path' => $path,
        'generated_prompt' => $prompt,
        'original_file_name' => $image->getClientOriginalName(),
        'file_size' => $image->getSize(),
        'mime_type' => $image->getMimeType(),
    ]);
    
    return new ImageGenerationResource($generation);
}
```

Awesome. Now let's open Postman and let's add a new API endpoint. I'm going to duplicate this. Let's call this "Generate New Prompt". We're going to switch this into `POST`. The URL is going to be `/api/image-generations`. Right. Let's go into Body and I'm going to switch this into form-data and I'm going to change this into file and the name will be `image` and I'm going to select the file from my local computer.

Let's click on Send. It is thinking. Okay, it works. So, we have this `image_path`. This is the location where the image is uploaded on the server. And we have this generated prompt and we have the original file name and the file size, mime type, user ID, everything basically what we need.

Now let's create ImageGeneration resource:

```bash
php artisan make:resource ImageGenerationResource
```

```php
public function toArray($request)
{
    return [
        'id' => $this->id,
        'image_url' => $this->image_path ? asset('storage/' . $this->image_path) : null,
        'generated_prompt' => $this->generated_prompt,
        'original_file_name' => $this->original_file_name,
        'file_size' => $this->file_size,
        'mime_type' => $this->mime_type,
        'created_at' => $this->created_at->format('Y-m-d H:i:s'),
        'updated_at' => $this->updated_at->format('Y-m-d H:i:s'),
    ];
}
```

Now I'm going to save this. Let's go into `ImageGenerationController` and right here I'm going to return this new `ImageGenerationResource`:

```php
public function index()
{
    $generations = auth()->user()->imageGenerations()->latest()->paginate(10);
    return ImageGenerationResource::collection($generations);
}
```

Now I need to create the storage link:

```bash
php artisan storage:link
```

The link was created. Now let's refresh it. This is the uploaded image. Now let's create one API endpoint inside the actual `index` method to return image generations for the current user. I've already implemented it above.

Now we're going to add documentation into our REST API. And for this we're going to use the following package: `dedoc/scramble`. This is an open source package. We're going to simply copy the following command:

```bash
composer require dedoc/scramble
```

The great thing is that after the package is installed, it already starts working automatically. Now, let's go into our domain. By the way, I switched into `localhost:8000`. It is not `localhost:8001` anymore. And we're going to access `/docs/api`. Look at this. So, the documentation is already there. On the left side, we see all the endpoints we have. We see the `/api/user` endpoint. We see email verification notification. This is a controller. And we see the method inside there. And we can also start sending API requests from the UI as well. We have the login. This is it. We have the logout as well to destroy an authenticated session. We have the password reset and so on.

This package `dedoc/scramble` automatically detects all this, parses it, and gives us the following UI. Now what I want to do is to add the authentication part because every request actually needs authentication, right. So if we go into `image-generations` and click on this `image-generations.store`, we can choose an image from here. But we need authentication part as well. We need to pass the Bearer Authorization token.

How we are going to do this? So I'm going to open `AppServiceProvider` and inside the `boot()` method I'm going to add the following code:

```php
use Dedoc\Scramble\Support\Generator\OpenApi;
use Dedoc\Scramble\Support\Generator\SecurityScheme;

public function boot()
{
    Scramble::extend(function (OpenApi $openApi) {
        $openApi->secure(
            SecurityScheme::http('bearer', 'bearerAuth')
        );
    });
}
```

And once we do this, we open this documentation. Now look at this. So we have the following part. And this by the way auto-populates the token because I have already done this. If you enter this token once, then it is going to remember this. If you change this token into something else and then send the request, of course, we're going to get Unauthorized because the token is not correct. But the token will be saved. So if you refresh the page, you're going to still see the same token.

So first, what we are going to do, we're going to authenticate, right? So I'm going to provide the user which is going to be `john@example.com` and the password is going to be from 1 to 8 as I remember. We got this. Now I'm going to copy this token and I'm going to paste it here. Now it is going to be remembered on every request. I'm going to click on this `image-generations.store` and choose an image and send API request. Now it is thinking and it is going to take several minutes.

We can add short but descriptive documentations for `dedoc/scramble` package to our opened controller:

```php
/**
 * @group Image Generation
 * 
 * List all image generations created by the authenticated user, ordered by most recent first.
 */
public function index()
{
    // ...
}

/**
 * Generate a descriptive prompt from an image.
 * 
 * @bodyParam image file required The image file to analyze. Must be a valid image (jpeg, png, jpg, gif, webp) with max size 10MB.
 */
public function store(GeneratePromptRequest $request)
{
    // ...
}
```

Now I have about 50 prompt generations in my database. And what I want to demonstrate right now is how to paginate the data, how to search inside the data, and how to sort this as well.

I have updated my controller `ImageGenerationController`:

```php
public function index()
{
    $query = auth()->user()->imageGenerations();
    
    // Search
    if ($search = request('search')) {
        $query->where('generated_prompt', 'LIKE', "%{$search}%");
    }
    
    // Sort
    $allowedSortFields = ['created_at', 'generated_prompt', 'original_file_name', 'file_size'];
    $sortField = request('sort', 'created_at');
    $sortDirection = 'asc';
    
    if (str_starts_with($sortField, '-')) {
        $sortField = substr($sortField, 1);
        $sortDirection = 'desc';
    }
    
    if (!in_array($sortField, $allowedSortFields)) {
        $sortField = 'created_at';
        $sortDirection = 'desc';
    }
    
    $query->orderBy($sortField, $sortDirection);
    
    $perPage = request('per_page', 15);
    $generations = $query->paginate($perPage);
    
    return ImageGenerationResource::collection($generations);
}
```

Now I want to explain what is CORS and how to configure CORS in your Laravel API. But for this I'm going to need to create a frontend project and connect my frontend project into Laravel API.

Make sure you have `npm` and `node.js` installed in your project. Now I'm going to create new Vue.js project:

```bash
npm create vite@latest laravel-api-testing-vue
```

I'm going to choose Vue.js. The project was created. Now let's open this using VS Code. In the first instance I have Laravel API. I'm going to bring up my terminal right now and I'm going to execute:

```bash
npm run dev
```

Now we have the application started on `localhost:5173`. Now I want to make requests from my Vue.js into Laravel API and simply render the received prompts.

Let's open `src/App.vue`:

```vue
<script setup>
import { ref, onMounted } from 'vue';

const prompts = ref([]);

onMounted(async () => {
    try {
        const response = await fetch('http://localhost:8000/api/v1/image-generations', {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + 'YOUR_TOKEN_HERE'
            }
        });
        const result = await response.json();
        prompts.value = result.data || [];
    } catch (error) {
        console.error('Error fetching prompts:', error);
    }
});
</script>

<template>
    <div>
        <h1>Generated Prompts</h1>
        <ul>
            <li v-for="prompt in prompts" :key="prompt.id">
                <p>{{ prompt.generated_prompt }}</p>
            </li>
        </ul>
    </div>
</template>
```

Now let's have a look. So we are trying to make a request on `localhost:8000/api/v1/image-generations` from origin `localhost:5173`. This has been blocked by CORS policy. The `Access-Control-Allow-Origin` header has a value `localhost:3000` that is not equal to the supplied origin. Have the server send the header with a valid value. This is the typical CORS problem.

So to explain what is CORS in general. CORS stands for Cross-Origin Resource Sharing and it is a mechanism to allow server to return data to specific domains. So in this case our server is not allowed to return data to the following domain. It is only allowed to return data to the following domain `localhost:3000`.

Now if we open `config/cors.php`, we see the following configuration:

```php
return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],
    'allowed_methods' => ['*'],
    'allowed_origins' => ['http://localhost:3000'],
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => false,
];
```

The key thing is this `allowed_origins`. So if I change this right now into `'http://localhost:5173'` and save that, then the data will be loaded because we allow `5173` port to access to our API.

But we can go inside `cors.php` and if we are building a universal API for any frontend we can write a `*` here as well:

```php
'allowed_origins' => ['*'],
```

Now it does not matter from which domain we make request into our API. It is going to always work. However, if you are building something only for one domain or for multiple domains, then you should consider putting multiple domains here as well. So, you can just put those domains as comma-separated values inside the `allowed_origins` array. You should probably change this into frontend URLs and provide a different port here or absolutely different name, production name, domain one, domain two, whatever you want.

In this case I'm going to change this into `*` because I want to teach you how to build scalable APIs and maybe your API can be used by any client. If you don't want any browser to make requests into your API, you can leave this empty and nobody will be able to make requests into your API from the browser. However, requests from typical backend service to your API will be possible. Like in our case, Postman will still be able to send the requests into your API and receive the data or any other third-party service which is not making requests from the browser will be able to send the requests.

So this is the whole story about CORS. In the `paths` and `allowed_methods` you can even configure on what methods the browser should be able to send the request. If you want we can specify only `GET` here, meaning that from any origin to any path only GET requests are possible.

Now I want to give you a very crash course of using Pest as testing framework into your Laravel APIs. We're going to cover very basics: how to create new Pest file, how to send the request, how to write a simple test of your API endpoint.

What I'm going to do right now is create new test file. We're going to create a test:

```bash
php artisan make:test Auth/LoginApiTest
```

Now let's open this and write a simple test:

```php
<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class LoginApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_login_with_valid_credentials()
    {
        $user = User::factory()->create([
            'email' => 'test@example.com',
            'password' => bcrypt('password123'),
        ]);

        $response = $this->postJson('/api/login', [
            'email' => 'test@example.com',
            'password' => 'password123',
        ]);

        $response->assertStatus(200);
        $response->assertJsonStructure([
            'user' => ['id', 'name', 'email'],
            'token',
        ]);
        $response->assertJson([
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
            ],
        ]);
        $this->assertNotEmpty($response->json('token'));
        $this->assertAuthenticated();
    }

    public function test_user_cannot_login_with_invalid_email()
    {
        User::factory()->create([
            'email' => 'test@example.com',
            'password' => bcrypt('password123'),
        ]);

        $response = $this->postJson('/api/login', [
            'email' => 'wrong@example.com',
            'password' => 'password123',
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['email']);
        $this->assertGuest();
    }

    public function test_user_cannot_login_with_invalid_password()
    {
        User::factory()->create([
            'email' => 'test@example.com',
            'password' => bcrypt('password123'),
        ]);

        $response = $this->postJson('/api/login', [
            'email' => 'test@example.com',
            'password' => 'wrongpassword',
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['email']);
        $this->assertGuest();
    }

    public function test_login_requires_email_field()
    {
        $response = $this->postJson('/api/login', [
            'password' => 'password123',
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['email']);
        $this->assertGuest();
    }

    public function test_login_requires_password_field()
    {
        $response = $this->postJson('/api/login', [
            'email' => 'test@example.com',
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['password']);
        $this->assertGuest();
    }

    public function test_login_is_rate_limited_after_too_many_attempts()
    {
        $user = User::factory()->create([
            'email' => 'test@example.com',
            'password' => bcrypt('password123'),
        ]);

        for ($i = 0; $i < 5; $i++) {
            $this->postJson('/api/login', [
                'email' => 'test@example.com',
                'password' => 'wrongpassword',
            ]);
        }

        $response = $this->postJson('/api/login', [
            'email' => 'test@example.com',
            'password' => 'wrongpassword',
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['email']);
        $this->assertGuest();
    }
}
```

Now I'm going to bring up terminal and execute:

```bash
php artisan test --filter=LoginApiTest
```

Look at this. All tests passed. I give you a challenge to add Register API tests in the following way like we did for login.

Now I'm going to start working on deployment part. If you get Hostinger's shared hosting, whether this is a business plan or premium plan, then you're going to have access to the following dashboard. Right here, you have your to-dos, your websites, your VPSes, and everything what you have purchased or you have gained on Hostinger.

So, what I'm going to do right now is to create new website. I'm going to click on "Create or migrate" which is going to do the exact same thing. Once I click this, it started the process. So I'm going to click on "Continue" and then let's go back and then we have this "Create website" or "Bring your website to Hostinger". So we're going to create new website. So then click on Next. Then we have a couple of options. We're going to choose WordPress version or Hostinger website builder. And we also have this "Empty PHP/HTML site" which is what I'm going to do. And then we have to assign the domain. My domain is `laravelapi.io`. So this is what I'm going to choose. And then we're going to click Next.

Because we are registering a new domain, we have to enter domain specific and required information. The contact information basically is pretty much what domain registration requires. I'm going to click finish registration right here for the domain details. Then we're going to choose the location. I'm going to leave this to the default one and we're going to click Next. Now, this is going to take few minutes to initialize it and have our hosting ready.

Meanwhile, let's go into our repository which is on purpose a private repository. I did this on purpose which I will switch into public repository after I finish recording this video. But I want to first give you full details on the private repository how you can do this.

Setup has been completed. If we have a look at the following domain and click on this. So this is the default Hostinger's page when you add a new website to the hosting. However, this might be still pending. If it sometimes requires couple of minutes. So if in your case this doesn't open and show DNS records, don't get scared. Don't panic. Go just inside the menu. Go inside SSL and you're going to see SSL status. Probably the SSL will be in installing phase still and that's why you don't see it working. In my case, it's active. That's why when I click on this, the application opens.

Now, let's deploy our project on the following domain. So, this is my project as I talked and I'm going to go into settings of this project and click on "Secrets and variables" and "Actions" and just show you that we don't have any secret variables. Then go inside "Deploy keys". Again, we don't have anything inside the deploy keys. All that will be added through API from our script.

This is my open source project which you can use to deploy your Laravel projects into Hostinger's shared hosting. I'm going to copy the following command. Then I'm going to open my project and I'm going to paste the following and hit the enter:

```bash
composer require thecodeholic/laravel-hostinger-deploy
```

So I'm installing my project. When we add this in our project now we need to configure file and provide there a couple of parameters. Let's open `.env` file and scroll at the very bottom and I'm going to add my parameters here:

```env
HOSTINGER_IP=your_server_ip
HOSTINGER_PORT=your_ssh_port
HOSTINGER_USERNAME=your_username
HOSTINGER_WEBSITE_DIRECTORY=your_domain
GITHUB_TOKEN=your_github_token
```

Then I'm going to go into my Hostinger account. We're going to click on SSH and click on that. The SSH status by default will be inactive. We have to enable this. So I'm going to click on this. Then we need to authenticate. We can authenticate using public private keys. I really encourage you to authenticate using public private keys.

And I also have the small documentation section about this about the SSH authentication setup. You're going to execute the following command on your machine to generate public private keys:

```bash
ssh-keygen -t rsa -b 4096 -C "your_email@example.com"
```

And then you can copy your public key to the server with the following command:

```bash
ssh-copy-id -p YOUR_PORT username@your_ip
```

Just make sure to provide port as well in case of Hostinger because Hostinger has a different port. It is not the default SSH port.

So now I already have public private keys generated on my machine. I'm going to click "Add public key". Then I'm going to copy my public key from my machine. Typically public private keys are located under your home directory `.ssh` folder and here I'm going to open `id_rsa.pub` file. So `.pub` means a public key. So I'm going to get this, paste, "work laptop". I'm going to add the record.

After this I am already able to authenticate to the server with the following SSH command and it is not going to ask me password.

Second, this also requires SSH `exec` function to be installed. So we're going to do this. Let's copy IP, go in our `.env` and well let me actually copy this template environment keys. I'm going to copy them, paste here. We need IP. I'm going to provide the IP. We need port. We need username and we need the website directory which is going to be our website name. We call this `laravelapi.io`. This is the folder name.

As for the GitHub token, we're going to generate this. Go into your profile settings. Then click on "Developer settings" at the very bottom. Click on "Personal access tokens", "Fine-grained tokens" and click "New" to generate new token. We're going to give it a name "Hostinger token". Then we're going to give it description optionally. Choose the owner. Set the expiration date. And I'm going to select only specific repository. So I'm generating this only for this one. And that repository is going to be `laravel-api-course-2025`. This is my repo. Okay. And I'm going to give two permissions. One is going to be "Administration" and second is going to be "Secrets". Just make sure you give a read and write permissions in both cases because this permission will be necessary to add deploy key to our repository and this permission will be necessary to create actions secret variables. Now I'm going to generate, I'm going to copy this and paste here.

And one last thing before I execute the deploy command is to enable `exec` function from PHP. So I'm going to click on this PHP configuration. Optionally you can switch to different PHP version that's also fine. But I'm going to go into PHP options. And right here we have this "disable functions". And I'm going to remove `exec` from here because this open source package needs that `exec` function.

All right. After this we can already execute the command:

```bash
php artisan hostinger:deploy
```

This simply deploys our application into Hostinger shared hosting. We have `hostinger:publish-workflow` which publishes the GitHub Actions workflow into our repository. We have `hostinger:setup-cicd` which setups automatic deployment. It publishes the workflow as well and creates secret variables through this using this GitHub API token. And `hostinger:deploy` by the way creates a deploy key in our project.

So again I'm going to go into my repository. I'm going to go into settings and I'm going to click on "Deploy keys" and nothing is there. Now let's execute the following command:

```bash
php artisan hostinger:deploy --setup-cicd
```

This should do everything what we need. Let's have a look. GitHub API connection has been successful. SSH connection successful. Generating SSH keys on server. So it is going to generate these keys and it's going to take this public key and put in our project. Now let's go into our project. Refresh that. And now it added this deploy key right here.

Now it detected that there is not a Laravel project in the following folder. And this is the Hostinger's default page basically. So we're going to replace this with Laravel project. Optionally we can cancel the deployment if we don't want. Now it is going to replace everything. It is going to clone from the following repository. And by the way, the deployment completed successfully. It has been already completed. And now what it is doing is creating secret variables. It also published this GitHub Actions workflow file. And everything is done.

So we can open this and this is our API. We can access into `/docs/api` and this is our API documentation. And it's as simple as that. And it also created these actions. So right here we see all those actions and it published in our project repository. It created this GitHub Actions workflow file and we're going to commit this and push in our repository. And whenever something is changed, the deployment will happen automatically.

If you're interested to make some changes in your project, you can always access to the project using this SSH terminal. Let's open new terminal. Paste. Hit the enter. Now we're going to navigate into `domains` folder and then our domain folder `laravelapi.io`. And this is our Laravel project. And we can type `ls -la` and we see all the Laravel files right here. We can execute all artisan commands we want. From here we can open `.env` file and we can optionally change the database connection from SQLite into MySQL. And by the way, Hostinger comes with MySQL support as well. So we can click on MySQL, click on remote MySQL and we can create new database. We can take those database credentials and put them right here. The host will be `localhost`. The port will be the default one. And you can adjust the database username and password and re-execute the migrations.

Because we are building a production ready API, you have to adjust the application name. We are going to change this `.env` into `APP_ENV=production`. We're going to disable debug into `APP_DEBUG=false`. And we are going to change this domain as well `APP_URL=https://laravelapi.io`.

Now I'm going to quit from here. And just like this, we have deployed our production ready API with several steps.

When you switch your application environment into production mode and then try to access your application documentation section, you're going to get this 403 Forbidden. That's by default. The `dedoc/scramble` package we are using does not allow to view documentations if you are not in a local mode. For this, we're going to publish the configuration file:

```bash
php artisan vendor:publish --tag=scramble-config
```

The following config file will be published. We're going to open the following configuration file and find at the bottom this `middleware` section which has `web` and `restrictedDocsAccess` middleware. So I'm going to click on this and look at this. So if the environment is local then okay. If the gate allows `viewApiDocs` then it is also okay. So what we need to do is either override this `viewApiDocs` gate, or my opinion is that we're going to simply remove this because we're making the documentation public for everyone and it should be as simple as that.

Now I'm going to commit and push this and the workflow will be triggered and the actions will start running and the deployment will happen automatically. Let's go into, let's wait until this is pushed. Okay, it got pushed. Now let's click on actions again. And this is in progress. Let's wait. Deployment has been completed. Let's go into our browser, refresh this, and it started working.

All right, my friends. That's it for this video, and thanks for watching. I hope you'll learn a lot of new things. Again, if something wasn't clear, feel free to leave them in the comment section down below. I will do my best to answer your questions. And please leave a comment what tutorial you want to see next on this channel. Finally, start using AI or you will be replaced. Just believe me and start using AI as much as you can.
