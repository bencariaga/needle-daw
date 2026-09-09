# By Neider Ruiz

## Introduction

This video is very interesting. I hope you can subscribe and like. If you have any questions, leave them in the comments and then let's get to the video. Have a good day everyone. I hope you are all doing well. Today I'm here to give you my opinion about Native PHP for Mobile, which as you know is now free; before, it was a paid service. So I'm going to show you the pros and cons that I see from my perspective. Okay? So, to begin, here's the article that came up in a Facebook post. So, here, if you look, this was on January 31st. So here it says that this, this Native PHP plugin that we have here on the web, used to be a paid product, okay? So now it's free and anyone can use Laravel to create an application in a very simple way, okay?

---

## Overview and Context

But that's what I'm getting at. I'm going to explain what I see as good about it and what I see as potentially bad about it. Okay, obviously it's something new in the Laravel PHP ecosystem. I've been using Laravel for many years, about 7 years, if not more, so I already have some knowledge, so that's why I'm here to talk to you about this. So, if you look here, this is the website. I'll also leave the link below in the video description so you can check it out. But then, here we have the website, I'm going to explain step by step what I see, and that's what it's about, okay? It's not very complex. So, I'm going to get straight to the point.

---

## Benefits: Learning Curve and Laravel Integration

So, what personal benefits do I see in this? So, the most important thing, obviously, is the learning curve. Because? Because obviously, if you already know Laravel and you know something about PHP, you'll be able to create a very simple application. Well, we're already used to using what would be called controllers, views, if we use Blade, we use Inertia, so we could practically create our applications using this. But one very specific thing they say is that the way they use this for development is better to use with Blade because it's better integrated and already has some plugins that make our lives easier.

One such great advantage is that we practically have the core of PHP, the executable so to speak, in our application. So it's like us having our PHP server inside our application. So, anything we want to run, as long as it's compiled or executed on PHP, will work in our mobile application. This is also good for applications that don't have internet access. So, there you have it, something to keep in mind.

One interesting thing we have is that, since it's our application and we can already integrate what would be PHP, then in this way we have access to Eloquent, we can also run migrations within our project, just as we do directly on our server. But in this case, we have to keep in mind that the application and the data we have there will obviously be inside the device. If you understand me, it's not that we run `php artisan migrate` and something is executed on the server, no, that remains inside the user's device. So, that's something similar to, or different from, what local storage would be. I put it here as if it were different, but it's practically the same. Obviously, the advantage here is that we use Eloquent's syntax, meaning that to make the queries we wouldn't point to the user's device's local storage, but rather, since this executes SQLite, we can take advantage of Laravel's ORM to make our internal queries.

For example, a typical migration file might look like this:

```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('posts', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('content');
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('posts');
    }
};
```

And you would run it with `php artisan migrate` as usual, but the database resides on the user's device.

---

## Blade Integration and Native Components

One other interesting thing I see is that we already have native functions, which we can see in the documentation here. I'll go to the documentation section and here we have native functions, which is an interesting way to have practically native functions on our device from our Laravel application. So, for example, if we need to use the camera, we import the facade and use it, okay? Here it gives us an example in case we want to do it from the web, but we do it this way. I'll be explaining this in another video where we'll create an application. First, we'll configure a development environment, and then we'll create an application, even a small one, to make it clear how we can create a mobile application, in this case using Laravel. Ready? So, this is what I'm telling you about the native functions, which are simply functions that we already have within our Laravel ecosystem with which we can communicate with the hardware of our device, okay?

Now, another thing that's very interesting and that I find very good are the Native Components, which are like a stack that it already provides by default. What do I mean by this? Because when we create a mobile application, we will obviously need either a menu at the bottom or a menu at the top or a side menu. So, in this case, that's why I mentioned that it's more familiar with Blade, because in this case, if you look, here we have what would be the UI, right? Too bad, it's with Blade, it's not the same, but what I mean is that it uses Blade templates. And in this case, in this way we can create a menu like this that is compatible with both Android and iOS, and it makes this part of the development process much easier. So, in this case, it's not just that we have this one, as I mentioned, here we have the list of Blade components, and if you look, here we have the tab, okay?, which is practically writing this code within our application with these tags, so we could have a tab like this. We also have the navigation button, which I find interesting, and which is very simple. I don't know if it's fully compatible with iOS's Liquid Glass feature. Here on the right side of my screen it looks like this. I don't know if this is 100% compatible, but as you can see in the image it's kind of transparent. Perhaps you already have it. And the other thing I mentioned is that we also have side navigation. Obviously, the applications need to have their own navigation menu. In this case, we have it this way as well. And it's interesting because here we can group more information that we want to show the user so they don't have to navigate so much through different cards and things, but simply have greater accessibility to parts of our application from here.

An example of using a Blade component for a tab might look like:

```blade
<x-native-tab>
    <x-native-tab-item label="Home" icon="home" />
    <x-native-tab-item label="Profile" icon="user" />
</x-native-tab>
```

---

## Native Functions and Hardware Access

Now, we'll review the icons. What I was telling you here is that we also have access to hardware with Laravel syntax. It's practically the same as what I mentioned a moment ago, but wait and see, here I'll show you the events feature, which I think is really great. Here, for example, if we want to make the phone vibrate, we can be invoking, so to speak, these functions within our Laravel project and we would already be acting as a bridge, directly connecting to our hardware. So, it seems to me that it's a simple way to do it without needing to do so much configuration. Here, for example, it also gives us examples with what would be the camera, biometric things and push notifications. So, I think this syntax issue is very simple, although obviously depending on what we're going to use, we have to install some packages for it to work. It's not 100% guaranteed to work like magic, but it does make this integration easier.

A hypothetical usage could be:

```php
<?php

use NativePHP\Facades\Native;

public function vibrateDevice()
{
    Native::vibrate(1000); // Vibrate for 1 second
}
```

Or to access the camera:

```php
<?php

use NativePHP\Facades\Native;

public function takePhoto()
{
    $image = Native::camera()->capture();
    // Process the image
}
```

---

## Native Permissions and Build Tools

Here's something else that I find very interesting: the issue of assigning native permissions. I really think he does it very well. In the application I developed when I saw the news, I think it automatically added what would be the permissions in the manifest. Okay, I'll check this way. If we enter here, getting started, we enter the configuration section. Here he talks about the issue of permissions. And if you look, we simply have our file called `native.php` here I think, okay, here it is, it's inside `config/native.php` and this configuration file as such, well, it provides us with all this configuration here, okay? Obviously, it has more settings that we can edit, but this section is very interesting because simply adding it from the permissions section here adds it directly into the manifest. If you've already developed an Android app, you know that we have to add every permission we need there. So, being able to add it this way from here seems very simple to me, and if we're also developing our application for iOS, it will automatically add them as well.

Example configuration snippet in `config/native.php`:

```php
<?php

return [
    'permissions' => [
        'android' => [
            'android.permission.CAMERA',
            'android.permission.VIBRATE',
        ],
        'ios' => [
            'NSCameraUsageDescription' => 'We need access to your camera',
        ],
    ],
];
```

And the ease of packaging for stores. This is an advantage I see because, as I mentioned, for example, the permissions issue is very easy to do this way, and it also provides us with the commands for development. So here, for example, we're going to review the deployment. Here it gives us some guidelines that we should follow. Obviously they also treat us like they're trying to sell us this Mayfrost stuff that I'm going to show you right here, since I'm already here. I don't know if they're selling it as such, but ultimately what this does is something, it's like an expo where we can develop our application within Laravel, so to speak. This generates a QR code, and we scan this QR code with our device, download an application, and then scan the QR code. With that QR code, as we develop our device, the changes will be reflected in our mobile application in a very simple way. I tried to implement this, but I couldn't do it. I don't know why, maybe because I didn't register or log in. I did it simply, just as it appeared in the documentation, and it didn't work. So maybe it was because I wasn't logged in. Ready.

And well, that was for the section I was telling you about regarding the build. It's very simple because, for example, with just this command we can already have a release of our version, okay? This is very simple, really. Well, I thought it was very good. The whole keys thing makes it easier for us to do it in a simpler way, because we would otherwise have to manage the keys and all this configuration ourselves. So, he gives us access so that we can manage the keys in a very simple way in this Android section, and in iOS it's practically the same. Ready? Uh, we add the configuration here, but we create this directly from a command, so we don't have to worry too much about creating the security keystore in this case for Android.

For building, you might run:

```bash
php artisan native:build
```

This would generate the APK or IPA file.

---

## Use Cases

So, what use cases do I see that we could be using? So, here I have some, maybe I'm wrong or maybe I'm missing other use cases, obviously, but here it's like things that have more to do with offline topics. Because? Since we have access to a relational database practically within our application, for offline use, I think it works great. When we have an application that needs to run in places with poor signal, we essentially create our system there, so to speak, by having our database, in which we manage everything offline, and when we have Wi-Fi, we can send that data from the application to our external server. I think it's a very assertive way to do this, although we obviously have to look at how we handle the synchronization issue, but regardless, we'll develop it with React Native or with a native language. We're definitely going to have this problem here.

Well, here I put an example of productivity tools. They're like offline applications, so for example, calculators, to-do lists, things like that, this would be great because we practically don't need to be pointing to an external service, although obviously we can do that, but for applications that are more offline, to reiterate, I think this really gives us great advantages.

For the monitoring dashboard. Here's what I'm telling you, for example, we have our application, but we can have our local version and send the data to an external API. So, in this case, we would store the data within our local SQLite and then, once we have internet access, we would send it to the cloud. Ready.

I might be skipping over some things, I'm aware that this is a new project and that obviously it has many things that can be improved, but in this case I'm speaking from my perspective, which I believe are the pros of it.

---

## Security Concerns

Okay, now let's talk about some security and then we'll talk about the downsides I see so far to what this would be. So let's talk about security, and in this case, as I mentioned, most of the applications are offline. So, in this case we're going to go to the security section that we have down here. Well, here we have concepts and we have security. Ready? So, for the security section here, we have to keep something very important in mind. This application will obviously be installed on a client. Therefore, we must be very careful with the variables we add in our `.env` file. Why? Because obviously this will already be on the user's device, it doesn't mean that we as such have these keys protected. These keys are on the user's device. Someone might have the APK, you know, they unzip it or do something, and then they can extract these keys for us. So, we're not going to include, for example, the OpenAI API keys, cloud services, or any other service we use, because it's a huge security flaw that we would be adding to our expenses, because we don't get anything extra here, and it comes to us for free.

Here, well, here it talks about storage, this is another security thing. Obviously, it has security features that we can add to our system. The key takeaway here is that we shouldn't add sensitive information like API keys that we're going to use or that might generate some resource consumption for this, okay? So, keep that in mind.

Now, regarding migrations, this is what I was just talking about a moment ago, what I saw was necessary for offline applications. In this case, we have access to everything that would be the ORM, the same, `php artisan migrate` and we run our migration here our tables. All of this would be how we normally do it in our Laravel applications. If you look closely, it's nothing out of the ordinary. It says here that, for example, we don't have support for PostgreSQL or MySQL because, as you know, this runs locally on the phone device, so it doesn't make sense to connect directly to an external database to perform these types of queries. We already know that we can only use SQLite for now, which makes perfect sense. Because? Because if we use Postgres, we would have to add our environment variables at `.env` to point to our external service, whether it's RDS or wherever we have the database. And it doesn't make sense because that would be our security flaw, since we would have to add those credentials within our `.env`. That would break the pattern I mentioned, where we shouldn't add anything related to credentials at `.env`.

Well, here's the thing about migrations, and here are some other things. Well, I'm going to talk about authentication here; I don't have it written down there, but the authentication issue is that since most applications are online, not offline, we obviously have to use external services for authentication. In this case, it says here that we can use wordOS, Auth0 or Amazon Cognito, although obviously if our application is on a separate VPS and all that stuff that would be our backend, we do a normal authentication system as we would in React Native or any other application that we develop natively. We simply have our login service; the user enters their username and password, and after they have entered their username and password, we simply make our request to the API, and it returns the token and tells us if the user is authenticated or not. We then save that token in our application, and the normal flow works.

Another thing we have here is the issue of deep links, which is normal like any application. We already know that we have access to the system, and from here we can, when someone enters a certain application URL, request it to, for example, redirect them from the browser, so that the user enters, for example, playfu.com, and if we already have the application installed, we can pull that user directly to our mobile application by configuring the system. Push notification. Well, I'll show you this later, which is the topic of FCM. But it's very good.

---

## Drawbacks: Application Size

Okay, now I think I'm going to stir up some controversy here; some might like it, others might not, but it's still my point of view. So, I'm going to tell you what it's about. One drawback I see is the size of the application. So here I'm going to show you some current use cases. Obviously they're going to improve this, but for now, it's something I don't really like. Because? Because we have to understand that when we run our application, what we are doing is saving everything that would be the PHP core, so to speak, inside the APK. So, when the user downloads the application, it's going to be very large because we practically have the PHP language inside our system. So, this will make the application itself weigh more, which would be the bundle. Here I'm going to show you a real case. So, if I check the documentation here, they say that the cases, okay? Use cases. Here I'm going to show you, for example, this application. Father Log says, let's go in here. Let's open it here on this side. And if you notice, I'm not criticizing the application or anything like that, because it must have its complexity, obviously, but regardless of what the application is, I don't think it's big enough to justify weighing as much as this application does. Here I'm going to zoom in a little. And if you look, this application weighs 92 megabytes, okay? 92 megabytes. So, that's what I'm getting at. It's kind of too heavy for the task it has to do. Obviously, what I'm saying is that I don't know exactly what the application does, but it doesn't seem fair to have to download 92 megabytes to run an application. Honestly, it would have to be something super advanced for us to download something that weighs, honestly, 92 megabytes. To be honest, I think it's too much, but obviously there are different factors involved, right? So, I'm just commenting from my point of view.

Now let's look at another case here. In this case, this one from Rocket Mes, we're going to review it too. Uh, I check the Android stuff more. I think it should be the same for them, okay? So, in this case, this application will obviously have its level of authority. I'm not saying it doesn't have it, but if we check the application information here, in this case it also weighs 91 megabytes. So, the weight is really excessive, but it's obviously justified because it's practically inside the application; a PHP server is running, so obviously this means it has to have a lot of things there that weigh a lot, okay? So that's because of the size of the application.

I'll tell you why another alternative we could use, for example, if we simply want to convert our website into an application, in this case, this is my application that I'm developing called Playfood. I have it in the web version, but since I'm developing it alone, in order to speed up the development of the mobile application that some users were already asking me for, I opted to use Capacitor. And the truth is, if you look closely, the application is practically the same as the website; it's simply like a wrapper. But if we go, for example, to the size, I know that it might not be comparable because there they're setting up a PHP server and all that, but in this case, my application, since it's doing the wrapper, obviously has native implementations. But in this case, well, here it is, which is the beta version, but this version weighs 12 megabytes, you know what I mean? So, I know it's not really a fair comparison because I'm just doing a wrapper here, but any other application that might have few features, obviously if it's native it's going to weigh much less, but as we see that development is easier for us, that will be reflected in the application being heavier, okay? A React Native application obviously weighs more than a 100% native application. And the same goes for an application you're developing with Swift; obviously, it's going to be lighter than if you, for example, develop it with Reactive because you already have more native access, you avoid loading unnecessary libraries and things that won't be used, but it's practically a balance between what's better, right? The simplest way to develop is to have cross-platform compatibility, or obviously to do it natively, but that takes us longer to develop. So it's kind of a balancing act, but I still think React and Flutter are very good, okay? So, I hope I wasn't too curt with this, but I just wanted to mention it.

---

## Processing Overhead and Response Times

Now, another thing that I don't see much sense in is, for example, the extra processing layer. If you, for example, review any application, you obviously have to do this. If you're developing with React Native, then you have your React application and you consume an API, right? So far so good, but if we want to do this flow with Native PHP, from my point of view I think it gets a little more complicated because I don't know if the controller is correct here, but when we access our application, it has to load the entire PHP environment, check the routes obviously, and if we are consuming an external service, we have to make the request to that service. He gives us back the answer here, obviously, as long as it takes him to make the request. Once we have the data, we process it or send it directly to the frontend, okay? This depends on how we want to do it because obviously if we are using Blade, then we have to get this data within our controller to then serve it to the view and have it painted. Ready? But obviously if we are using Inertia, we can do it another way because since we are using React or Vue, we can do this directly from the front end. So these are different ways we can do it, but what I feel here is that it increases an unnecessary processing response time. This is from my perspective. Perhaps you might see it differently, or maybe I'm wrong.

For example, a typical controller that returns a view might look like:

```php
<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {
        $data = ['user' => auth()->user()];
        return view('dashboard', $data);
    }
}
```

This would render a Blade view on the device, which adds an extra layer of processing.

---

## Background Task Limitations

One thing, from what I saw, the application itself dies because if we check the road map, over here we have this roadmap, here it is. If we check here, it says that the background task is still in what would be the roadmap. So let's check here what it tells us directly in them. I know it's just starting, okay? So no, there's no problem with that, I just wanted to mention it. And here it says that we added the ability to run code in the background, even when your application is not in the foreground. Ideal for synchronizing data, processing uploads, and managing push notifications. But in this case, it's on the roadmap, meaning it's not finished yet. They're going to integrate it soon, and I'll obviously upload a video explaining how to do it, but the point is that for now we don't have it, so it's kind of complicated when we close our application and it practically dies because we can't be running something in the background like geolocation or some other things that we might need or want to add in the background.

Here, well, this is the native user interface through the Blade. We'll look at this later, but in this case what I was getting at here is that we don't have, for example, access to background things. Here we can't do it like we do on Android or iOS, which is to add a background fetch or create a `WorkManager` to listen for background events, for example; we can't do that. Okay? This is confusing because it says it's compatible with FCM, which is Firebase Cloud Messaging. In this case, I do believe it's possible because ultimately what we do is simply obtain a token from the device. So, for example, here, how does it work? We have our device, we add a button, we already know that the device itself will give us a unique token for this device in that application. Then the user grants permissions, for example, for notifications. We take that token, send it to our backend, and since we already have Firebase Cloud Messaging configured, it will take care of sending the notification when we do so from our backend to this device. Then I think the notification thing might work, and then the user will click and open the application normally. I think I already explained what the deep links were about a moment ago, or at least I gave a brief overview here.

---

## Startup Time and RAM Usage

What I was talking about was the response time itself, and I'm going to show you here on the device that I made a small application yesterday. Here I share it with you. Well, it takes a while to load here, and that's where the Laravel thing comes in. Okay, I don't know if it's showing up correctly, but what I'm getting at is that from the moment I click on it and the application runs, it shows a button here that we can edit by adding what would be the splash screen, but in this case, notice that it's kind of delayed. Because? Well, if you look here in this section, the documentation, or rather, what I'm going to show you here, is that you have to start the PHP binary and internally, you have to load a server. So this takes time. I know that they're obviously going to improve it, although depending on the device it will work faster or slower, but for now I really hope it's better in this aspect because you know how annoying it is to enter an application and have it take a long time to start up, so that's something I see as a drawback right now.

Now, regarding RAM usage here, well, for the same reason, since we practically have a server running on our device, I added this, but I'm not very sure how many resources it consumes because I didn't test it. So, as in the next video, I'm going to show you how to configure the environment. We'll be doing some more precise tests there, but logically, if we have a server running, it will consume more resources, whether it's battery power or RAM.

---

## Plugin Ecosystem Limitations

And another thing I see for now is that the plugin ecosystem is very limited. If we navigate here to the plugins section here on mobile and go to the plugins section. Here we have some default plugins. These are paid plugins, but that doesn't mean they all are paid plugins. We simply click here on browse plugins and here we have the ones that are paid. Here they obviously say that these are paid, but we can create our own plugin, perhaps the same as they do, okay? That doesn't mean we have to use these. Here, for example, the free ones, well obviously here we have functionalities that we can use, but it doesn't mean that we can simply use these free ones or these ones that we have here. If we go here to the documentation section, here in the plugins section, they explain how we can create our own plugins, okay? Here, with this command alone, we create a scaffolding of the folder structure that our plugin should have. Okay? So here we obviously have to create our code, either native for Android with Kotlin, or if we're using iOS, we have to create our logic with Swift for iOS, okay? But here it also explains how we can use these plugins. We simply install the plugin here, and obviously, if we need to publish it, we do it this way. Here we can list the plugins that we already have installed, but ultimately what I wanted to mention here is that the ecosystem as such has very few plugins for now. Obviously, as we are in the midst of the boom of these plugins, they are going to grow exponentially. As you know, the Laravel ecosystem is growing very quickly. So, since we have it, I know that this section on plugins is going to grow quickly. Ready?

In the application that we are going to be making, we are going to be using this Mobile Dialog package, this one from Shared and we are going to see if we also use this one from Mobile Cera, because the idea of the application is that it is for quick answers, that we can simply share, send it by WhatsApp or by Telegram. So we need to see if we can do the integration directly with this. However, if you have an idea for another application that you might have in mind, let me know here in the comments and we'll consider it to see if we might create a different application instead of this one, okay?

---

## Final Thoughts and Call to Action

So, this would basically be my opinion about Native PHP for Mobile. Likewise, as I said, it's just my opinion. Don't just stop there, investigate, analyze further, but I know that this will be a hot topic later on because as more plugins and features are released, the ecosystem will obviously grow, because we already know that Laravel is not dead. Laravel is constantly growing in users because it offers tools for very easy and fast development. I hope you enjoyed this video. Don't forget to like, leave a comment, and follow me again for more content like this. I hope this is helpful to you. If you disagreed, please leave a comment about what I said wrong or where I went wrong. I really hope this was helpful, and I'll see you next time.
