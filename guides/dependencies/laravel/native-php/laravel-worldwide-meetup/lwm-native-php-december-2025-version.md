# By Laravel Worldwide Meetup (December 2025 Version)

## Introduction and Housekeeping

**Dan Sapela:** Hello world and welcome to the December 2025 edition of the Laravel Worldwide Meetup. My name is Dan Sapela. I'm a developer at Vehicle, and along with my co-host Margaret Tvaris, we are thrilled to once again bring you an awesome presentation from someone in this Laravel community which we love so much.

Speaking of my co-host Margaret, how are you doing today?

**Margaret Tvaris:** I'm doing pretty good Dan. How about yourself?

**Dan Sapela:** Doing well. I'm, as so often happens, we're in December and we're reflective. Can't believe we're at this part of the year already, but also looking back on all the incredible stuff that's kind of happened in the community this year and the new stuff that's been released from the Laravel team, and also at this time of year looking forward to what next year has to bring, right?

And on a personal level, I had the good fortune the last month of attending Laracon AU. So what an incredible event. I would encourage anyone to check out that event whenever you get a chance. Thank you again to Michael Dyrinda and team. It was just an incredible event and an incredible place to go and visit. So that was a really exciting community thing for me that's happened recently.

So without further ado though, we've got a little bit of housekeeping to do and then we'll bring in our speaker for today. So I'll turn things over to you Margaret. What do we have?

---

## Community Resources and Announcements

**Margaret Tvaris:** Awesome. Thanks for passing it over Dan. All right. So welcome everybody, and if you haven't heard about some amazing resources, want to list a couple of them for you.

So first one is Laravel News. It's a really great resource hosted by Eric Barnes and his team. So they have a weekly email newsletter and they also have a Laravel News podcast ran by Jake Bennett and Michael Dyrinda. I'm sure with Laracon AU there's been a lot of stuff going on. So if you want to check them out, check them out at laravelnews.com where they discuss all the latest Laravel releases in the last week and some tutorials and happenings in the Laravel community.

Up next is Laravel Podcast which is hosted by Matt Stauffer, who was our guest last month. For this season, Matt's having a member of the Laravel meetup for every single episode. So make sure to check them out at laravelpodcast.com and meet the Laravel team.

LaraJobs is another great resource if you haven't heard about it. So if you're looking to hire a Laravel developer, if you want to post a job, and for all your Laravel job needs, you can check them out at larajobs.com.

We wanted to also feature some companies in the community that are also looking for some very talented Laravel developers. So if you want to find out some more information about One Name.com and On-The-Go Systems, you can check out the description box below for some links to what they're looking for.

Laracasts is another great resource if you want to learn about some Laravel. So big thank you to Jeffrey Way for running this awesome resource for anyone looking to build their Laravel skills. And so if you want to learn from others in the community, please check them out at laracasts.com.

If you go to laravel.com website, it's a great resource going to community. It's a very in-depth source of all the meetups happening all over the world. So if you have an event or a meetup that you also want to share, you can register your event on the Laravel website on their new page.

Another great feature on the Laravel website is Laravel's Stories. So Laravel wants to shine a light on developers from every single part of the community. And so if you're just starting out with Laravel or if you're building some cool stuff, we're quietly working behind the scenes with it. They want to hear from you. So check out laravel.com/stories and then you could also answer some of Taylor's questions and share your story with the community.

Also a big thank you to our host Vehicle for helping support this meetup. They have a great team of developers and so if you're looking for any Laravel conversations or helping them with any Laravel code, you can check them out at vehicle.com or email them at <go@vehicle.com>.

We also have a giveaway. So if you scan that QR code, you can see our form. All you have to do is scan that QR code. We have our draw that's going to be starting today and we're going to have it run until December 23rd. And big thanks to our sponsor, JetBrains, for giving away one of two JetBrains product licenses for an entire year. So all you got to do is scan that QR code and enter our draw. And I'll pass it off to Dan to introduce our speaker for this month.

---

## Speaker Introduction

**Dan Sapela:** All right. Our speaker this month is a co-founder of NativePHP Mobile. One half of the team there. If you remember, a number of months ago, we had the good fortune of Simon Hamp joining us and kind of giving us a technical dive on some of the challenges in getting PHP to run on a phone. And Shane's going to join us today and kind of give us a crash course on NativePHP and how to get up and running and building your first mobile application with the platform.

So without further ado, let's bring Shane in. Shane, how are you doing today?

**Shane Rosenthal:** Oh my god, I'm so excited. I'm so good. And warmer than I think most people here, so can't complain too much. How are you guys doing?

**Dan Sapela:** Doing great. Yeah, we were talking a little bit before and it's been a very busy year for you, and that sounds like it's going to continue into 2026, right?

**Shane Rosenthal:** It's snowballing, that's for sure. No pun intended.

**Dan Sapela:** All the puns. Yeah.

**Shane Rosenthal:** Yeah, for sure. Yeah, a lot of cool things have happened this year. I was saying if you would have told me a year ago this is where I'd be, I would have punched you because I wouldn't believe you, you know.

**Dan Sapela:** That's awesome. So, yeah, very excited.

**Shane Rosenthal:** Yeah. And I think the excitement is shared across the community. There's a lot of people really excited about what you guys are doing and the prospects of being able to build with something we already know and love so much, to extend that to the mobile platform is awesome.

**Dan Sapela:** So we can get things going here if you want to share your screen. It looks like you already have. So we'll bring up your slides there. I think we're all good there. So Margaret and I will step backstage and let you take things away here Shane and we'll do some Q&A after you're done your presentation.

**Shane Rosenthal:** Perfect. I'll be here. Shane Rosenthal, everybody. Thank you.

---

## NativePHP Presentation

### Introduction and Overview

**Shane Rosenthal:** Hi everybody. We made it. We made it team. The worldwide meetup, Simon and I, we've done a lot of different outreaches and meetups and stuff all over the world this year. And to end it, this is the last one we have scheduled, to end it at the Laravel Worldwide Meetup. Thank you to all the sponsors, Laravel, Vehicle, everybody involved in putting this together. I'm super honored. I'm very happy and excited to be here to talk to you about the thing I am completely obsessed about, which is NativePHP.

NativePHP, if you haven't heard of it, you should look into this. I'm obviously a little bit biased, but you can build native mobile applications and desktop applications using the software, the framework you already know, and that's Laravel. The format for today: I've got a few slides I'm going to get through. I just want to make sure everybody's kind of on the same playing field, and then I'm going to do some demo. I'm going to show you something I've been hacking away at the last couple days and kind of like empowering you to also do the same thing and some tooling that we've been working on just to get that going.

Like I said, we've done a lot of different speaking in a lot of different kinds of communities this year. And everywhere we go, we get asked this question: "Will this work for Symfony? Will this work for CodeIgniter or WordPress, God forbid?" And the answer is, yeah, technically what we've done, we've compiled PHP. We figured out a way to compile PHP for Android and for iOS. And it ends up being just a C library. Not to get too technical on that part. But if you've ever done a `composer require` to bring in a package, you have this dependency without using a package manager. That's kind of what we've done with Android and iOS. We brought in this dependency. It's native to the device at that point. And now we can just run PHP scripts through this engine.

And yeah, we've got Laravel working. You can write your Laravel code and you will see it happen on a phone. I'm going to show you.

So it's kind of nostalgic a bit because, you know, again we get asked will it work for this or work for that? But we built this for Laravel. We ourselves are Laravel developers. I think collectively, Simon Hamp, my co-founder, and I have like 30 years experience in Laravel. And so we built this for Laravel developers first.

### About the Team

To talk about Simon a little bit: this is us. We are the co-founders of NativePHP. I work exclusively on the mobile side. So when I say NativePHP throughout, I almost always mean the mobile side only. If I mean desktop, I'll specify desktop. Simon Hamp, we started a company back in February. It's called Bifrost Technology. This is a paid product, NativePHP. We sell licenses, the way it currently is. We do want it to be free. And I see comments all the time about this. And we're not opposed to it, we're not against it, but we also have to pay our bills. And we do feel like this deserves some full-time people working on it. And it just takes time and takes money. Eventually it will be free and we know that, and we're working on that stuff.

I'd be remiss if I didn't mention a few other folks that have been helping out a lot over the last I mean, these guys: William Luverink, Esser, Dennis, Pete Bishop. Some of them might even be in the chat. I'm ignoring the chat right now intentionally so I can stay focused. William and all of them have been working on the desktop stuff for a long time. They were all completely involved before I ever even showed up on the scene. And they're doing a ton. I see stuff from William like every single day. He's doing some kind of work, PR, something on the desktop stuff. Esser also did a ton on Zephyr, which was an older product, and helped me for a couple months work on Bifrost, which is another product that we've got as well, and I'll be able to show you that today.

And Pete Bishop, Pete actually works for Laravel. He works on customer service, customer support on Forge and Cloud. And Pete and his wife just had their fifth child, fifth or sixth child. So congratulations. They just had a baby girl last week. So congrats Pete and your wife and your whole family there. God bless you sir.

## Target Audience and Philosophy

So I want to talk about NativePHP. Let's bring it back in. All right, PHP. We get asked this a lot: "I'm from React Native. I'm from Flutter. Will this work? What am I going to experience?" And here's the nuts and bolts. Here's the truth of it all. We don't have the kind of money that Meta or Google have. We also have only like we released version one in May of this year. So we are a long ways away from being able to really compete against the reach and the performance and all of the things that they've got, but we're already finding that we can compare on quite a few things. We have a long way to go, but we're rapidly getting there.

But this just isn't for some people. Okay? I just want everyone to be clear. This is not for some people. Some people just should not use NativePHP. For example, the Grinch. Okay? That guy lives up on a mountain. He probably has horrible Wi-Fi. It's cold. He lives in a cave. He's always grumpy, so he'd be horrible customer support side too. So like probably if you're the Grinch, this probably isn't for you.

Also, like any of Rudolph's rivals, right? Rudolph the Red-Nosed Reindeer, he had a very shiny nose. If you ever saw it, you'd even say it glows. All of the other reindeer used to laugh and call him names. They never let poor Rudolph join in any reindeer games. And all of these rivals of Rudolph, they saw this new thing come in and they were like, "Boo, it's weird. It's different. I don't understand it and I don't want it around me." And you know those rivals of Rudolph, if that's how you think, you know what happened? Rudolph ended up using his nose to light the way for Santa's sleigh because it was so stormy and so dark they couldn't see and he led the way. And if you're one of Rudolph's rivals, you might not be a good fit for this product.

And also just people that don't like it, right? If you're allergic to Ozempic, don't take Ozempic, right? And we do have internally we have a name for people that just don't like NativePHP. We never really publicly said this, but we call them "cotton-headed ninny muggins." So don't be a cotton-headed ninny muggins. Say that 10 times fast. And you know, if you don't like it, don't use it, and that's fine.

But there are some people this is for, okay? Some people should use this. Even if they've never even heard of it, they should use it. People that may or may not love candy canes, for example. You might love some candy canes. I like the not peppermint ones more. But you might love candy canes. You might hate candy canes, but you should still take a look at NativePHP. All right. Anyone that's ever stood under mistletoe, okay? I think these people, they've just been looking for love in all the wrong places. So if you've ever sat under mistletoe, you probably should check out NativePHP.

But on a serious note, you okay? Again, Simon and I are Laravel developers. We built this with you in mind. I've built most of my career on freelancing. And I've said no so many times to people, my clients asking me if I can do mobile applications. And I've watched them spend money with other teams and that money go out the door. And what do I do? I go and find another client. But you could keep the same clients. You can grow your client base. You can offer more with a product like NativePHP. You better service the ones you already have and you can gain more from it. So we built this for you.

### Technical Capabilities and Features

Really though, I think when people ask this question, I think number one they have some sort of disbelief or prejudice about the performance about some of the things about PHP. I also think those people haven't really looked with a microscope at how PHP actually works really deep down in the belly of the beast. And I believe that you don't have this belief in PHP because you are building your career on PHP, right? You're feeding your kids with PHP. Simon and I, we are down there with a microscope, we're with this magnifying glass, looking in a microscope with a magnifying glass. It gets very disorienting. We're looking to see not just how far can we push PHP, but how far does PHP naturally want to work with tools like this? And we're in that space every single day.

All of these things that I'm going to pop up on the screen here, the camera, the sharing, the video, all of these APIs, these are what if you get NativePHP today, you go get a license, you try it out, these are things and some more stuff too that you directly have access to.

One thing that we are publicly working on and we're telling everybody about this, we're working on a way to build plugins. If you're familiar with Filament, go to filamentphp.com, look at their plugins. They have a marketplace. We're working on the exact sort of concept where you can develop your own plugins that other people can install. And that's going to do two things for us. Number one, these take time for us to build out. That's time that we could be spending on performance optimization, native building it into a native sort of paradigm versus having stuff in a web view, and other products that we have, we want to do video courses. We want to do work on Bifrost more and all sorts of stuff like that. So that's going to offset some of our time. It's going to allow us to focus a lot of energy back into other stuff. It also gets rid of bloat. So right now a NativePHP application the way that it currently is has microphone and biometrics. Even if you don't use that code, it's still in there and that eventually will blow things up. So we do need this sort of mechanism. We're really excited about rolling this out. It should be coming out next month.

But there's way more than that. I don't know if you're... yeah, you should know you are spoiled. You are a spoiled individual. I am a spoiled individual, and anybody coming from any other framework knows how spoiled you are. Laravel is top-notch. Laravel covers all bases. I remember the very first time that I ran `php artisan make:controller TestController` and I got to see Taylor Otwell's code appear outside of the vendor directory, and I was just super wowed, super impressed, and got that feeling, this feeling of magic, of man, this is amazing, this is they're focusing on making my life easier and better. And yeah, Simon and I are of that same mindset when we're building NativePHP, right?

So like anything that we're touching, anything that we're doing, we're coming into it with this kind of like we're looking at tooling. We're looking at the ecosystem that Laravel already is and we're playing into all these things. So if you app icons, splash screens for example, if you are building a mobile application, you have to open up Xcode or Android Studio. You have to put in certain files in certain places and you have to make them certain dimensions and you have to do all this stuff. You have to name it properly and make sure that it persists all the way to the app store. And there's some nice tools around that for us. You just go to the public directory, put `splash.png` or `icon.png` of a certain dimension. We're going to resize everything for you. Every time you run it, we'll make sure that those files are in place and they're good to go for you.

We worked very hard to make sure Inertia feels first class. We're both a little bit biased towards Livewire. But we both have a lot of Vue experience and recently we've spent a lot of time working on adapters for making sure that it's a nice smooth experience, and I'm going to be able to demo some of that here soon for Inertia.

Deep links and really not just deep links but anytime you're writing any permissions that your app is going to require. Again, you have to go to open up your `info.plist` in Xcode, you have to change some of the stuff there, or you have to go to your `AndroidManifest.xml` file and you have to change stuff and you have to make sure that's all good. Other frameworks are doing this now. React Native, that's kind of how you have to do that now. We're Laravel developers. We give you a `config/nativephp.php`. There's a permissions array. You have a bunch of permissions there that you can set to `true`. You can put your strings that you want to declare, like why you need camera. For iOS, that's more of a concern. And you're off to the races. We're building this around the Laravel developer.

### Development Experience

Live reload, hot module replacement. I don't know if you knew this, but whenever you put an app on a phone, you almost have to think of that device as kind of like a server running someplace else. So, you know, we would just think live reloading and hot module replacement should just kind of work because we're spoiled and that's what we want, and we want that too. And so we ran to that. We've been working on that and I feel like we've really got it nice and solid now. But that was a challenge.

Edge components. So Edge is our element description generation engine. That's our fancy almost trademarked term for you can use Blade and pretty soon I've got some cool things happening now for the JavaScript side. But you can use Blade and render native elements which is insane. You're using Laravel Blade and if you're on iOS 26 you have liquid glass navigation. It's awesome.

And Laravel Boots like vibe coding. You like vibe coding. Let's go vibe code some apps, right? So we already have guidelines inside of NativePHP for Laravel Boots, and there's so many things that we're still working on.

### Bifrost: Build and Deployment Platform

I mentioned Bifrost a little bit and I'll give a little demo of Bifrost later. Bifrost is the name of the company but it's also a product. Bifrost is like Laravel Cloud. So we don't have to worry so much about servers in the sense of where your app ultimately lives. It's going to be on the App Store, the Play Store. But you still need a way to build it. And God forbid if you're on a Windows machine and you're trying to build for iOS, you just can't do it. Good luck, Charlie. You just can't, right? With Bifrost, you can link your GitHub repository. You can share signing credentials securely with anybody else on your team and manage those credentials, which is a nightmare if you're outside of some kind of tooling like this.

We're supporting Android, iOS, we're doing desktop. It's behind a feature flag. I know there's probably some people here today or will watch this later that are like, "What's where's desktop?" It's behind a feature flag. We're working on that. We're hoping to have that out in the next couple weeks.

This last point here though, consistently building Android under 10 minutes and iOS under five. It's actually much less than that and we'll demo that a little bit. I don't do much React Native or Flutter, but I do peek my head into those communities, and they are consistently struggling to get under half an hour build times. And we just found that we're not like that. It's just the way that we're doing things, we don't really have to worry about that so much. And there's room to grow and to improve on that. So we're going to shout out about it, right? Like it's a win that we didn't even plan on.

---

## Technical Demo: Building a Mobile App with NativePHP

**Shane Rosenthal:** So who wants to see some code? I bet you do. I'm going to close this down, move this over, open this up, and I'm going to show you some code. I've got a little thing here that I've been working on the last couple days, and I'm going to walk you through a little bit of it.

My son, his name is Carson. His birthday is on December 29th of this year. Of every year. And he's going to be 16 this year. And just a couple weeks ago, he got his driver's permit. If you guys could though, as a side note, if everyone could just like say hi, Happy Birthday Carson. Happy Birthday Carson. I'm going to show him when he gets home from school today. He'll love it. He'll flip out. He's a big fan of NativePHP, of course. But he's learning how to drive, and I'm giving him lessons. And one of the things that I wanted for myself was like it'd be really cool if I could just like start a timer and end a timer when he's done driving. It would track the day, the time, and I could maybe just take some notes on what we worked on. And that's kind of what I've got here. It could absolutely improve from here, but this is what I've got. We could tie in location, put it on a map, and I could have a checklist of total overall skills, where he's at, the things that we've covered, the things that we have yet to cover. But I just vibe coded this in like a day. And then I had like Gemini 3 work on the UI, which I think is really pretty slick.

### Live Demo: Driver Said App

So I want to show you just a quick demo of how this kind of works. So this is running on an emulator on my Android device. I'm going to click sign in, and it's checking to see if I've signed in before, and I have. So with an emulator, you actually have this sensor ability in the options for emulators, which is really handy, no pun intended. And yeah, so if I use the right finger, I'm demoing like using the wrong finger to show that it is true authentication from the device. So I'll use the right finger and that lets us in and that logs us in.

And I think that is one thing that I want you to pay attention to. And I think the other part of this is that this is what pretty much the whole demo is going to be today. The paradigm shift that you have to have when you're building mobile apps versus web apps. Mobile apps, again these are kind of like their own servers, right? They have a SQLite database on them that we can use and that is good to have data on the device but that doesn't get shared with other devices, that doesn't allow you to interact with other people. You almost always need some sort of API backend that's going to host your data, that's going to provide authentication, and it's going to allow you to make secure calls, and then we have to trust the device. If we have an API token, we have to make sure that those are secure as well.

### Setting Up a New Project

I want to empower you. My son's also a Boy Scout, and they teach something called the EDGE method. The last E stands for empowerment. So you teach somebody something, you go over it, you guide them, and then you empower them. You give them the tools so that they can go out and do that themselves. And that's what I'm going to do for you right now.

I'm going to use a tool you've probably heard of before called Herd. Yep. If you haven't heard, now you heard. Herd is pretty cool. I'm going to make a new site with Herd and I'm going to make a new Laravel project. We're going to use a custom starter kit. I've been working quite a bit on starter kits. We do have a Livewire and we have a Vue starter kit. I'm going to be doing the Vue Inertia starter kit today.

Quick shout out to me actually. I was always like scrolling down to get to the readme and stuff. So I just whipped together an extension for Chrome and for Firefox called Readme. So this will just put your readme at the top of all your GitHub repositories. So you just go to a repo and it's just going to be there on the top. So go check it out. It's free.

But that's not the point. Let's get into it. We're going to copy this URL. We're going to go here. We're going to call this delete me. I have 600 delete me on my other computer. We're going to paste this in here. I don't need a git repository because we are going to push to Bifrost, but we're going to use the other driver said if the internet gods and the live coding gods allow us. But I think we'll be fine.

The application already exists. Of course, it does. So this is delete v3. We'll just call it delete v3. That worked. Cool. So let's go ahead into PhpStorm and we're going to open this up. And this is in my code directory. And here's delete me through. There's the old one, the old delete me. Cool. Open this in a new window because I want to keep driver said official open. We'll let this index for a minute. Let's make sure we can move it around. I'm going to move this over. There we go.

Okay. So we have this brand new fresh starter kit. And there's a couple things I'm going to set up and I'll try to talk my way through some of it. At the same time with developing locally, but using or building an app that's going to be using some API backend, we're going to need a couple tools to expose our code to the world. And that's what we're going to want to interface with.

So I'm going to open up Delete Me 3. And we've got a database `database.sqlite`. Let's just test that connection. So this is the one that you're already familiar with if you're a Laravel developer, which of course you are, inside of database `database.sqlite`. This is that database. Again, a fresh application. There's not going to be any data in here. No users or anything like that.

I'm going to expose my application to the worldwide web. I'm going to ask you please not to try to visit this URL while I'm demoing. If anything weird kind of happens, I'll just get a new one. But I'm going to do `php artisan serve`. That's going to serve up my local thing. I know you can do `herd share`, but I was having some technical issues with that just before this. So I'm using `expose` for now. So I'm going to do `expose http://8000`. And that should fire up. And it did. So again, please I'm going to trust you and ask you not to take this URL and I'm going to try to hide it pretty quickly.

I'm going to go into my `.env`. I'm going to scroll down here. So these are some things that this starter kit kind of helps me out with. So I'm just going to paste in this URL for Expose. And that's going to again tie my app to the server. And then I think there's not much really more I need to do. We're going to change this. We're going to call this `WWW` for worldwide meetup. How about that? I would do Laravel forever, but it's a little bit long. And you know, it's like the app name itself. So we'll call this `WWW`. And I will change this from API starter to worldwide meetup. And we'll keep this in debug mode for now.

### Installation Commands

I'm going to do `npm install` and I'm going to do a couple commands here. So let's take a look. We, Simon actually built this really nice little shell script that normally we would do `php artisan native:install` for example. But he got rid of this having to do `php artisan` and we can just do `./native install`. And I took it a step further and created just a local alias `n`. So I can do `n install`. And I do this like 10 billion times a week. And every little bit that I can shave off a little time, I'm going to try to optimize.

```bash
./native install
```

So that just installed the application, that gave me a `nativephp` directory in my root here. And that put Android and iOS folders inside. This has all of your code for the application to boot up for each of them respectively. Again, we're going to be using Android today. I didn't have to install the iOS, but I did just to do it.

So we're going to do `n run`. I could do Android or again I like short, so `run a` and then I also want the watcher on. So you could do the watch flag or again shortcut `-w`. So capital W. So that's going to start the Vite server. That's going to do a bunch of zipping and unzipping and all sorts of magic, Christmas magic. This is Santa coming down the chimney. And we're going to get this app actually deployed. And while that's sort of booting up here, it does take a second, well, a minute, usually the first time because it's building the Gradle cache.

### Examining the Code

I'm going to go and take a look at `web.php` and we're just going to look at this real quick. I want to shrink the database down for a moment and I want to show you what we've got going on here.

```php
<?php

use Illuminate\Support\Facades\Route;
use NativePHP\Http\Middleware\MobileOffMiddleware;

Route::middleware(MobileOffMiddleware::class)->group(function () {
    // Protected routes
});
```

So number one, you'll notice we have a middleware, this `MobileOffMiddleware` around some routes, and then we have some unprotected routes as well. And so when the app first boots up, we're going to hit this `OffCheckController`. And when this gets invoked, we're first checking to see if the secure storage `get('api_token')` is blank. If it's blank, then we're going to take you to the login screen. If not, we're going to hit this off check Inertia page.

Before I get to login, actually the secure storage. Let's go ahead and take a look. Let's source dive this just a bit. This is a facade. This is what you're familiar with. Again, we built this for Laravel.

```php
<?php

namespace NativePHP\Facades;

use Illuminate\Support\Facades\Facade;

class SecureStorage extends Facade
{
    protected static function getFacadeAccessor()
    {
        return 'nativephp.secure_storage';
    }
}
```

It's a facade and we're wrapping this PHP class and this PHP class knows how to call into our what we call "god method." This is `nativephp_all`. And so we have this god method. We can pass in any string that we want to that the app knows about and any sort of payload on the other side of it and it's going to just call that natively on the device whether it's Android or iOS. We figured out how to implement that on that side. So we're using PHP sort of this tunnel into the native side and we're able to call these native things.

So this is just a key-value pair sort of mechanism. So you've got `set`, you've got `get`. So you get the key and it's going to give you the value. And then we've got `delete`. And it's just basic stuff. But what's really interesting about secure storage, it is secure storage. First of all, it's siloed to your application. Other apps cannot access the data here. Number two, it's fully encrypted on the device. There's no third-party dependencies here. It's both devices, both OSes offer this ability to have secure storage, shared preferences, etc. It's the same thing that you would do if you were building an app for your bank, right? Your bank, you're going to make some API call. You're going to authenticate a user. They're going to give you back some API token and you don't want that in session because that'll like you have to log in every single time you open the app. And you don't want that in like just some plain text file someplace. It has to be secure. This is actually one of the very first APIs that we rolled out with when we started with version one.

So we're checking for the existence of that key. If that key is not there, we're redirecting to login.

```php
<?php

use NativePHP\Facades\SecureStorage;

public function __invoke()
{
    if (SecureStorage::get('api_token') === null) {
        return redirect()->route('login');
    }
    
    return inertia('MobileOffCheck');
}
```

### Authentication Flow

I'm going to go ahead and click sign up. I'm gonna put my name, Shane, and this is <shane@natphp.com>. My password is `password`. Please don't tell anybody. And I'm going to confirm that. And I'm going to click create account. And with any luck... All right. So that logged us in number one. Let's check our users table now. Yep, there we go. So that gave us our user.

We should be able to update our profile. It's a little risky. I just fixed this right before I started here. So we'll do Shane Mac. That was what they called me back in the day, right? So it looks like that updated successfully. And if I refresh, I've got that data here.

So this is how I develop apps until I get to the point where I'm pushing this to a Forge or Cloud and I want the API working out on Forge or Cloud and I want to interact with it directly. Maybe you have like a staging account someplace or something like that. Until then, this is how I get by with most things. This is how I build stuff out.

I want to take you back though. We'll show just like a real quick of this demo app that you get. It's got Laravel News. Shout out Eric Barnes on the golf course probably. And I mean what other app. What would you do if you had the coolest app in the world? You'd have Laravel News stuff in there, right? Not a paid sponsor. So yeah, we've just got like basic stuff here.

### Edge Components and Native Navigation

If I click on home, I also want to point out these are Edge. These are those edge, the element description generation engine. So this is actual native. And on iOS, this would be the liquid glass. This is actual native navigation here. Same thing for the top bar up on top. And so we're always working on trying to get this even closer to native.

### Biometric Authentication

I'm going to close the app. We can close the other one too. And I'm going to reopen it. And I'm going to walk you through a little bit of the code of what happens when I get to the next step.

Let's go to `resources/js/pages/MobileOffCheck.vue`. Open that up and let's shrink this stuff down a little bit. Number one, I did run this with the watch command, so I should be able to like change things in real time. And so, yeah, you can see that happening. And it's not just pushing that file. That is HMR. So if I did something like... I think my phone's in dark mode. Let's do dark text green 400 or something. Yeah, that just works. So that's like very very quick. Actually, before I even looked up it had already changed. See how cool that is? So we've got HMR working.

Let's walk through some of this code. So this is just like some HTML. You can see the really important part here is when you click this button right here:

```vue
<template>
    <button @click="promptBiometric">Sign In</button>
</template>

<script setup>
import { biometric } from '##nativephp';
import { onMounted, onUnmounted } from 'vue';

const promptBiometric = async () => {
    await biometric.prompt();
};

onMounted(() => {
    biometric.on('biometric.completed', handleBiometricComplete);
});

onUnmounted(() => {
    biometric.off('biometric.completed', handleBiometricComplete);
});

const handleBiometricComplete = (payload) => {
    if (payload.success) {
        window.location.href = '/dashboard';
    }
};
</script>
```

We're prompting for biometric ID. And that's going to call this function `biometric.prompt()`. `Biometric` is imported from our `##nativephp` package. This on the we have docs on this, but on the starter kit, this is actually coming in from we've already put it into the `package.json`. So you can see it here. We're importing this for you. And this is coming directly from the vendor directory. This is inside of our NativePHP mobile application. The reason we did that is number one npm registry not something that it adds complexity to everything and two it's just unnecessary. For the time being it's unnecessary. We could abstract this out but this is our JavaScript library that allows us to do all this stuff.

So we're importing `biometric` events. If you were involved with NativePHP before version two came out just about a month ago, you would know that you would have to do your `onMounted` lifecycle hook and you'd have to specify the key of the event and then this double escaped or quadruple escaped string backslash all this stuff. We recently came out with this as well. This is like a constants that we have for events.

If you're familiar with Vue, then you already know about `onUnmounted`. We have this `on` function that helps you register the listener. So this is nice and clean. You can just say "hey, on biometric completed, call this callback." Don't forget to turn them off too, because if you're listening for an alert on one page, I actually had this experience. I had when an alert was received or the dialogue was when that event fired off, I was actually in another component deleting your account which you don't want to do. So make sure you on unmounted handle turning off that callback, at least in the world of single page applications.

So when this event is fired, we're going to handle that `biometric.completed`. And so this gives us a payload and it's got a `success` boolean inside of it. And if it's `true`, then we're just going to do a `window.location` redirect. We could use Inertia redirect here, but for some reasons, and it's in our docs, but there are certain circumstances where you want this to be here, at least the way that it currently is. I've actually done some work on that.

The paradigm here of we want to tell the device to go do some work and just let us know when you're done instead of like asking or polling or waiting or like running some process someplace that's just constantly draining battery, overheating the device, etc. We don't want to do that. So we're just saying, "Hey device, go prompt the user for their biometrics." And when you're done, call back this handle biometrics complete. And that's exactly what we've got here.

So when we click this, it's going to prompt the user. And then if we use the wrong finger, it's not going to do anything of value. And when we use the right finger, which is number one, then it's going to allow us to go in.

### Development Paradigm

I really wanted to drive that home. The whole paradigm here of having the API backend distant or at least in your mind think about it as being this separate thing. It's not your local anything, and always try to develop mobile apps in that direction. Number one. Number two, even though somebody might have authenticated just like your bank again, you might have signed in before, but now we need to double protect the sensitive data with some biometrics, something that's native to the device. That's another layer of security there.

---

## Bifrost: Build and Deployment

**Shane Rosenthal:** Let's take a look at Bifrost. I'm excited about Bifrost. This is the future of the company. That's why we named it this. And I want to play around with this a little bit. I'm not going to try to hide or make it look like I haven't done something that I've done, etc. I've gone ahead and I'm just making sure that I'm signed in still to all of these. I've gone ahead and I've actually created the apps on both App Store and Google Play Store. And I did it all with Bifrost and then I deleted my project out of Bifrost. I wanted to test and make sure it would be a good demo. I will tell you there was no problems with it. It was completely successful and so I'm anticipating the same level of success right now.

So let's go into Bifrost. Bifrost is, we're at the dashboard. Yeah. So I can come in here. First of all, everything is scoped to Teams. This is mine and Simon's team. This is our NativePHP team. Inside of teams, you have projects. And projects, you have all sorts of different kinds of projects. We're going to create a new project.

### Creating a New Project

So I'm going to click this. We're going to say create new. Again, like I said, desktop is currently under a feature flag. So I have access to that. But that's not the point of today. This is going to be, we're going to call this driver said. We're going to click next. Yep. I should have not shown that key. I'll have to recycle that.

I'm going to select this repository for driver. Oh, that's the name of it, by the way. Driver said, driver's ed. Driver said, you get it. I'm going to click my other GitHub user, and I'm going to select that user account, and then I'm going to type in the name of my repository. And give that a second to search. And there we go. So here's driver said, we selected it. We're going to complete the setup. Cool.

So we're redirected back into our dashboard. And you can see we have a launch checklist on our build section. If you don't have all of these things kind of set up properly, you just can't run a build. There would be a nice ship it up here. So it's saying we need some signing credentials.

### Adding Credentials

Inside of NativePHP, we've actually created a method or a function for you, a command that allows you to create credentials or to facilitate that process. We also have videos inside of Bifrost. If you go into credentials and you want to add your Android credentials, you can look exactly. I just made a video showing step by step everything you've got to do here. It can be a little cumbersome if you've not done it before. And I've done the same thing for iOS.

So I've already gone ahead and created all of the credentials that I need for this. I'm just going to go through and we're going to do the Android one. So this is `com.np.driversaid`. I know that was the other one. It is driver said. There's some things that have to match. So I'll make sure I got this right.

We're going to do this keystore. So I'm going to go into driver said official. We're going to go into credentials and it says `app.jks`. The password is `password`. The key alias is `appkey`. And the Android key password is also `password`. I'm not using FCM. FCM is Firebase. The server key for Firebase, so we're going to skip that. That's for push notifications that I just don't have wired up yet. We'll close that. Google service account key file. That's going to be this `service-account.json`. I'm going to click next. And look at that. I'm ready to deploy Android.

### Building Android

While I'm doing my iOS stuff, I'm going to do that. Let's go into builds. Let's go to ship it. Let's say this is version `0.0.2`. I think that's the next one up from `0.0.1`. It's on my main branch. I'm going to select Android. I'm going to assigned AAB. I'm going to select my... Oh, there's a typo there. That's not going to work. Wonder if I can edit that. See? See that, guys? We're going to have to delete this one. I should have a way to edit that. I don't. So there you go. The curse of the live coding gods, right?

`com.nativephp.driversaid`. Do this one more time. This is giving you good practice anyway. You guys get to see it again. We'll add this one. We will add our password and the key alias is `appkey` and `password`. Close that. Skip that. Skip it. Upload. Select. Next. See how fast that is? See how fast that is? No big deal.

Let's go back to our builds. And now we should be able to... Let's do `0.0.2` on main branch, Android AAB, build configuration. There we go. And we don't need ICU include. There's docs on why you would or wouldn't need that. So we're going to start that off.

While we're doing that, we're going to go back into our... well, we could take a look at this real quick. We also have support for if you need specific environment variables, if you have like any custom build commands. So like this is a great example, Flux UI. You add your email and your license key if you have something like that that you need some custom, again docs on all this, some sort of custom build command to be ran, that's where you would do it.

### Building iOS

Let's go back into credentials. We're going to add our iOS. Again there's a video here if you want to watch it. We're going to do the same thing `com.nativephp.driversaid`. Next. We're going to do App Store distribution type. We're going to do our certificate file. You guessed it. Password is the password. Profile. Mobile provisioning profile. Select that. We're going to skip the Firebase. So we'll skip Firebase and we'll do our App Store API connect stuff.

So this is actually I have to go into let's do this because I'm using one from another project. Let's go to dashboard just so I don't lose place. Let's go to the WooF app that I built at Wire Live, which is awesome. If you guys are there, you know. Let's go into credentials and I'm just going to steal this one real quick. Here is the App Store Connect key that I need. That's the key. No, that's issuer identifier. And this is the key ID. And I'm going to call this `bifrost`. And that's fine. Great.

Okay. So now we go back into builds. We can say ship it. We can see that the Android is actually on the packaging step. We're going to say this is version `0.0.2`. Main branch. We're going to do iOS. We're going to select that distribution that I just created. We're going to say deploy. And that's going to put it out on the App Store inside of TestFlight. And that's all there is to it.

### Build Logs

Like there's cool things you can do. You can come in here and look at the logs. If you've ever done logging like this, it's a nightmare. And to figure out like I've never done it before. I had to figure it out. So this was a challenge. This is fun. You also have the raw logs. And when you're done with everything, if there's ever a problem, you can actually download the entire raw log stack. You can send it into AI, you can send it to me, I can also see all that stuff too. And so we're always making sure trying to make sure that everything is up to snuff. And I'm really excited for the future of Bifrost.

### Future Bifrost Features

Some of the things that we're working on for the future of Bifrost are over-the-air updates. Again, we just rolled out version two just recently of NativePHP. So going into January, we're going to be start spending a lot more time back in Bifrost and getting over-the-air updates done. You could see like whenever I click ship it, I'm like selecting the different stuff. I would love to have preconfigured workflows or automated workflows. I would love to be able to like when I push to this branch, it automatically deploys to Android only or you know goes to production or whatever it is. So those are some of the things that we're working on as well as we're looking at integrating with some backend servers. So if you do need an API server, maybe we can integrate with some service provider out there. So lots of really fun cool things coming out for NativePHP, but also for Bifrost at large, the whole company.

---

## Closing and Q&A

### Pricing and Discount

**Shane Rosenthal:** I think we'll leave this here for a little bit, but I think that's about all I've got as far as the talk is concerned today.

Oh, there's one more thing. I'll do one more thing here. Let's go back to my slides. Bifrost. Let's go to bifrost.com. This is where we want everyone to ultimately be. If you go to look at the pricing, I'd have to log out. We have monthly and yearly pricing. It's $19.49 or $9.99. If you go with annual, you get two months for free. In addition to that, we normally do anytime we do a meetup, we do a 10% discount. We are actually because it's the end of the year, because it is Laravel and it's the Laravel Worldwide Meetup, it's 2025, we're going to do actually 25% off. So you can use the `LARAVEL_FOREVER_25` coupon code. You get 25% off. Just head over to bifrost.nativephp.com.

Last slide. Thank you so much for having me. Simon and I are really excited to also announce we did it on Twitter last week, I think, but we are also going to India in January. So we're really excited to go to India. I've never even thought of going to India. So this is going to be very exciting. We're going to be speaking at Laracon India there. And there's already some other cool things we'll be announcing to you. So follow us on Twitter, follow NativePHP on Twitter. And yeah, we have a lot of very exciting things coming up very soon that we're excited to show you guys.

We can go back real quick to this and see how it's going. And yeah, Android is just about done, I would imagine. But maybe we can leave this screen up and see if there's any questions from the audience.

---

## Q&A Session

**Dan Sapela:** All right. Thank you very much, Shane. It was information-packed and yeah, definitely makes me feel like it's pretty easy to get going with some of this stuff. So if you haven't given it a chance, given it a shot yet, then definitely check things out here.

There's a lot of chatter in the chat. I don't know exactly where to start. Maybe this first question here. This goes back to I think one of your first slides of I think it was the title was who this is not for and I think the Grinch was one of them. So Kyle here asks, "Isn't it better that the Grinch should use NativePHP because it supports offline first easily, right?"

**Shane Rosenthal:** Oh, that's great. Yeah, actually I don't know what happened here. Looks like Cloudflare went down. Cool. All right.

**Dan Sapela:** There is maybe a question in there. Offline first, can you speak to that?

**Shane Rosenthal:** Yeah, for sure. So everything is technically offline first. Again, we ship with a SQLite database on the device. So you absolutely don't need internet connection for these to boot up unless your application needs internet, right? And so you have to kind of think about some of the lifecycle of making any kind of API calls. I also make an effort to go and strip out all of the external fonts that are included with Laravel default application. So your `app.blade.php` usually has a font in there. Stuff like that. But absolutely we also created some functions where you can say is the system online, is it on Wi-Fi, all that kind of stuff. There's some cool things we're working on as well in regards to background services and queues. So with queues, I've toyed around with this a little bit. We're not announcing anything, but queues you actually can say the queue will only trigger when you're on Wi-Fi or when you're plugged in or when you're on cellular only or if you don't have low data. And so both of the devices actually give us hooks for some of that stuff. And we're absolutely building around that.

**Dan Sapela:** Very cool. Another question and there was a bunch of different versions of it. Let's cycle through them. Is it free? When will it be free? Payment gateway available free with a question mark trial is this not free? So maybe yeah, just to kind of summarize things, let's say right now I've never used NativePHP before. I want to build my first native app, see if this is for me. What do I need to kind of get set up and what's like kind of the initial expense that I need to get rolling?

**Shane Rosenthal:** For sure. Looks like Android failed, so we'll come back and fix that some other time. And we could probably turn that down now because those are pretty much finished. Maybe with the iOS thing and then I'll address that.

Yeah. So there's 0.0.2 processing still. So it was received on the App Store. This one failed for whatever reason. I could dig through the logs and figure that out.

So free. So we want it to be free. We're very vocal about that. We tell everybody this is the direction that we want it to be. We know that we can't actually compete against our competitors until we are free. React Native and Flutter as we see it are our really only concerns in that regards. Number one, if we made it free, it would inundate us with support right now. And again, it's just Simon and I for the most part on the mobile side, and that will very much distract us from optimizing performance and getting it to a place where we're really ready to receive that level of support request.

As far as like how do you get into it? Oh, I will say too, I can't talk much about it, but we will have a tool in the very near future that will allow you to build for free. So I can't tease too much more than that until it's really official, but we have definitely proofs of concepts and you could pretty much just like do a Laravel new sort of thing and then you can see the app running and you can code in real time and all that stuff. So that's coming out very soon.

I think as far as like pricing, if you want to get involved today, you can go that 25% discount will apply for monthly and annual. So you can use that on anything. If you go with the Loki plan, which is, you know, stay low-key with Loki, we'll give you 25% off the monthly price. So that's what five bucks-ish off. So $15. We give you a free mini license on that plan. If you go with the Thor or Hela annual package, we give you the max license that lets you build as many apps as you really want to. So you know, what would normally be about a thousand bucks is around 750 bucks, but that gives you the max license which I think we're selling for 250 something like that. 200 bucks, 300, whatever. We changed the pricing a few times, so I forget where that's at, but that gives you that for free for the next year as well as Bifrost unlimited builds, sharing everything with your team, better support. Also, we're asking for that. This is how we're paying our bills right now. We're asking for people to support us in this. The more drive and the more attention we get on all of this, the sooner we can run to having a freer version.

**Dan Sapela:** Yeah, I think a lot of people can understand that and that model. I think we've seen that before. So like, yeah, if I'm a member of the community and like I have the same goal as you and Simon, I want to eventually see this be free. What's the best thing I can do to help support that effort and move in that direction?

**Shane Rosenthal:** Shout about it. Go build apps. Like that's, we have in our Discord, we have a channel called Show Your App. We also have, I forget what it's called, but on our NativePHP site, there's a place where you can kind of show your apps that you've been building, working on. The more people that we see coming in through those channels, the more apps that are going out there, the more other people are going to see just how serious this should be taken. This is a way that you can build actual native. There's hundreds of apps now in both the Play stores. There's not hundreds of apps being showcased on our site and our channel. So we do want to be more vocal about that and get the word out more.

We want more companies to come alongside. If you're a company that wants to partner with us, if you want like dedicated first class support, I'm telling you, I'm biased about this whole project of course, but I also am very realistic about the numbers and expectations that we have. Our lofty goal is to have every app in the Play stores, half of every single of all the apps will be built with NativePHP in 10 years. That's a lot. That's a lot of apps. The thing is I have numbers to back up those numbers. Because if you look at the sheer volume of PHP developers that are out there, the fact that we're integrating first-party with AI and for JavaScript developers, there's no reason that Laravel has almost 15 years of building resources, community, and all of these tools that we can just jump in and utilize to catapult this whole project. There's no reason why this can't be that grand scale. We just need to spend more time on optimization, making it actually native, and building out all these really cool tools, DevX tools that are going to just make the experience that much better for everybody. So that's where our focus is.

If you want to partner with us, I know that in the future the floodgates will open. There will be thousands of retail sort of non-techy normies using NativePHP vibe code their way through stuff and they're going to need help from companies. Now is a great time to come in with us and learn the product, ask some questions, help us shape the way that it moves in the future, and really be able to position yourself in a position that's able to help a lot more people in the years to come.

**Dan Sapela:** Yeah. That's a very thorough answer. And I think if so yeah, I think that answers a lot of people's thoughts or concerns or whatever of just like especially if you are thinking of building something on NativePHP and you're holding back at the moment or have concerns about where things might go in the future. I think reaching out to Shane and Simon and sharing those and building a partnership there could really help that and help drive the project forward. Right. So community involvement is the name of the game as always. Right.

**Shane Rosenthal:** Very much so.

**Dan Sapela:** Awesome. Margaret, do you have any questions over there?

**Margaret Tvaris:** Yeah. Yeah. So I see a couple of questions in the chat. Maybe some simple questions to kind of just break down a little bit more about the advantage. Mike asks, "How big is a simple hello world APK?"

**Shane Rosenthal:** APKs. I actually was, the way that we've compiled PHP for Android is different than for iOS. It's just nuts and bolts. Just a Laravel APK, we're coming in about 26 megabytes is roughly where we're at currently. The binary size is sitting just under seven megabytes I believe and the rest of Laravel. There can be optimizations too. One of the things that can bloat your app a bit is if you're including assets inside of the app, if there's some vendor packages that you're just not even using but they're still there, you can exclude those inside of our config, you can add those to an exclusions array to slim down your application. So you have to be kind of careful with some of that because another package might require that, but yeah, we are looking always at making it smaller and faster.

**Margaret Tvaris:** No, that's awesome. It definitely puts some perspective in understanding capabilities. And then I guess another technical question. Someone's curious to know. So Kyle asks, "Does it work offline with data syncing?"

**Shane Rosenthal:** Not entirely sure what exactly that. Oh, so I guess if you want to sync data in the background, have some sort of backgrounding process. No, not currently. Though just last week I did break some ground on running background services and some other really cool things that we talk about in our live stream. By the way, every Friday we're in a live stream, Simon and I, you can check us out and we talk about a lot of these things. But we did kind of break ground also on multi-threading support which will speed up PHP quite a bit and background tasks. So at least for Android it will be possible. It will be possible in iOS, it's just a different mechanism that we have to wrap our head around a little bit better.

**Margaret Tvaris:** Great. Cool. Another question I guess more specific. So Luke asks, and I remember seeing Luke at Wire Live as well, "Can you enable a desktop flag on my account pretty please?"

**Shane Rosenthal:** He asked me about that like last week. I totally, totally. Yes. Yes. Simon, please go activate his account.

**Margaret Tvaris:** Resolved. Nice.

I had a similar just a sort of conceptual question as I think Mike here about SQLite. You showed there that you created a SQLite DB and that's what you're using internally. Do you have to use SQLite?

**Shane Rosenthal:** Yeah. So inside of the application without having any access to the internet you have a SQLite database and you have the drivers for it. So you can store data locally no problem. The reasons and this usually ends up in this next question which is like what about having MySQL PDO drivers? We intentionally did not and that could change in the future but we intentionally didn't add drivers for that because we know because hundreds of people have already told us why can't we do X, Y, and Z, which is putting production credentials in your `.env` that end up on your user's device and that's a big security vulnerability. Nobody that's a mobile developer ever would ever do that. They always are going to use some API with authentication. So it's kind of like a mechanism of safety around that.

But as far as there's a local database, and I meant to mention this for the Driver Said app, when I showed this to Simon yesterday, he suggested he's like, "You know what I would normally do is when you click start the timer to start the timer for that session, I would log that locally to the database because what if you're not even online at that point, and then when you finish it, that's when you would sync or you would check if you're online at that point and sync that up to the API." So you get a much faster, quicker response from the application. I just didn't build it in that way, but that's why I have a partner and he's got my back.

**Dan Sapela:** All right. This question here seems like a maybe three questions in one, but "How much memory does a Laravel application consume on mobile? Does it run inside a web view? And how does the payment gateway work?" Feel free to tackle any of those questions, Shane.

**Shane Rosenthal:** Next. No, I'm just kidding. So PHP by default I think it's set to 128 megabytes. So you really don't do much more than that. We are just now starting to run profiling. So within Android Studio and Xcode there are some tools where we can profile some stuff. We're getting really, really specific and just in the last couple weeks like I said we were looking very closely at multi-threading, background service tasks, etc., and ways that we can optimize that stuff.

Honestly, yes, number one, it's a web view for the way that all of the response coming from PHP is rendered with HTML. So PHP loves HTML. It just gives us a string back from PHP that we just parse and add the headers and the body and put that inside of a web view the way that it currently is. The Edge components that I was demonstrating, those are actual native components. So we figured out a way to instruct the OS to give us native elements and that kind of cracks the door, puts our foot in the door a bit on the future of that, and we do want to and we will still have web view but it will be wrapped inside of like a component of a web view. So you could have multiple web views technically inside of a single application viewport. So there's some work to do there.

The payment gateway, I'm not entirely sure if you mean like in-app purchasing or what that is. I'll answer like the in-app purchasing thing because that's a pretty often common question. We started working on that a bit, but we are full on moving the direction of plugins. We're going to make that as a plugin. It's not going to be bundled into NativePHP. It'll be a separate package that you can install into NativePHP. So we're focused right now, again it's just Simon and I, fully on getting plugins out and shipped. And once we get that, a lot of the things that we have right now inside of NativePHP are going to have to come out as plugins anyway, but we intend to either will make one or somebody from the community can make one as well.

**Dan Sapela:** What, that seems really intriguing, the concept of a plugin ecosystem. So what kinds of features do you envision that plugins might be able to add on top of the core offerings?

**Shane Rosenthal:** Oh baby, all of them. So I've already done some sample plugins just testing out dog food and kind of my own implementation of plugins. I've done some augmented reality stuff. I've done some on offline LLMs that will detect items from my camera. And I have like you can go to my Twitter and just see the videos. Like I'm just like looking around the room and it's like cat, couch, laptop, hand, foot. And it's just in real time interacting with stuff like so you can anything that the device can do you will be able to, you can do it now. We just got to empower you like I said and give you put those tools in your hands so you can let your creativity run crazy.

**Dan Sapela:** And the plugins ecosystem you envision the community be able to contribute their own plugins as well.

**Shane Rosenthal:** Absolutely 100%. Yep.

**Dan Sapela:** And if you were building a plugin then would I be writing like native code Swift or Kotlin or something at that point?

**Shane Rosenthal:** You or Claude for sure, whoever's creating the plugin. Yeah. So actually it's really funny. I created some agents for Claude and we have full support for Boots in NativePHP. What I've done with plugins though, I actually found stumbled into Claude plugins. And so it's really funny is and I tweeted this. I had to find a Claude plugin. Claude has a plugin that I can install into Claude that will help me create a plugin, a Claude plugin, so that I can help people build NativePHP plugins. So it's like this levels of inception going on. But it's so cool. It's so much more than just like you can bundle your tasks and your agents and call this tool when somebody mentions this and all that kind of stuff. And that's something I'm iterating over and basically like I'm just kind of vibe coding or trying to vibe code all of these different plugins. When I run into an issue, I'll go back to the package itself and fix plugins or I'll tell the AI the agents like I'll tweak it so that it's doing things a little bit more appropriately. I've done really probably six or seven different plugins just vibe coded. And I think in one Saturday I did like four or five of them. And it was like there's Bluetooth capabilities where I could just like find all the devices nearby. There was this one where I was like just had like a camera looking at me and I could like move my arms around. It like had this like spine on me and it was like detecting when my hands were open and closed and different gestures and you can actually train an LLM model to, I've seen people take like a thousand pictures of an up position of a push-up and a down position and so they'll feed it into the LLM and now it knows what a push-up looks like. So you can have your camera set up there and you just do push-ups and it will count your reps for you. You can do that with all sorts of different exercise. You can make your own exercise app. There's so many things you can do with this. It's really fun. A lot of people cheat with push-up counting, so I think that would be a good app.

**Dan Sapela:** Cool. Yeah. So it sounds like there is a world of possibilities for sure.

**Margaret Tvaris:** One more question maybe from the chat here, and I'm not sure what an EMV card is, but the question is, "Is it possible to read EMV card data using the phone's NFC reader using NativePHP?"

**Shane Rosenthal:** I don't know what EMV card data is. I can Google it, but I'll tell you this. Right now, we have deep link support right now. So if you tap an NFC card, and I have some around someplace, I have these little NFC cards that you can program with. There's apps that you can just write to it and read from it. And so those basically, if you put in a specific URL structure and you wire up deep links inside of your application, you can tap an NFC with your app completely off and it will boot up that app and will go to a specific URL specified on the NFC card. That's just reading, that's the device reading it and passing it off. We're just registering this intent filter saying, "Hey, we care about it. If you go to this URL or deep link, then we want to hear about that." That is not NFC reading or writing. That will be a plugin that somebody will come across. So is it possible right now? No. When plugins come out, 1000% you can absolutely do. I don't know what EMV card is, but if your device is capable of doing it, you absolutely can do it.

**Dan Sapela:** I just did a quick Google search. I think it's like a payment card, a debit card or a credit card that has an embedded chip in it. So like tap payments, I think like a Square device or something like that I think is probably what the question stems from.

**Shane Rosenthal:** I'll go back to if the device is capable then you'll be able to. I don't know 'cause I have seen other people talk about, I mean if you go to like any farmers market, they usually have this separate other little device that Bluetooths back to their device and that's separate. So look at what is out there, look at the capabilities of the devices that are out there and then go from there. But if the device can do it, you can do it with us.

**Dan Sapela:** Cool. All right. Any other questions? You can see there, Margaret.

**Margaret Tvaris:** No questions, but one comment I thought that was really interesting. It was cool sharing what Carson's been learning with Boy Scouts. And happy birthday to Carson. But yeah, just learning about like Edge tools and Lucas actually just commented saying, "I really think that Edge components is the way to go." Like creating these tools for people to make some stuff of their own. I think it's pretty cool doing NativePHP and seeing what people make with the tools that you make. So I think it was a cool concept I've never heard before, but I think it's super cool.

**Shane Rosenthal:** Edge stands for Educate, Demonstrate, Guide, and then Empower. So you educate somebody, you demonstrate it to them, guide them through doing it themselves, and then empower. Give them the tools to move forward with it. So shout out troop 275. Boy Scouts, they'll love hearing that. We do plan to probably after India we will probably start doing, we're doing our weekly live stream on Friday, but I want to get in and show people more like how I just vibe code stuff. Like I told you before the show started, I initially was like two hours because I wanted to vibe code. I had this really cool idea for like Tinder for dogs, right? So imagine lick left, lick right, but it was like called Retriever, you know? It was like really and then I'm maybe it's for elves because it's the holiday season. So it's like Sleigh Mates or something like that. So I have this prompt all ready to just feed into AI. It just takes about 20 minutes or so to get it actually syncing up and doing all the stuff. But it was really cool. I got screenshots and stuff I can send over.

---

## Closing Remarks and Future Events

**Dan Sapela:** Oh, that's amazing. Well, I'm hoping people are feeling empowered after this and they try out NativePHP. I think it's super awesome. And thanks so much for joining us, Shane.

**Shane Rosenthal:** Yeah, my pleasure. Thanks for having me.

**Dan Sapela:** And a couple more just high level questions, Shane. The one thing you mentioned early on was that like a lot of the efforts that you and Simon have put in just to get PHP to run on a phone could be extended beyond Laravel even though that's not your focus right now. Out of curiosity, are you aware of any efforts in the community or otherwise to have something other than Laravel run on top of what you guys have done?

**Shane Rosenthal:** I don't know if it was Laravel or not. I did see another project that somebody, I can't remember what it was called, but they kind of had done something similar to what we were doing. I think they were using something under the hood. That's a little bit different. I don't really know how they were doing the PHP side of things. So there are other projects that we've seen. That's actually the only one that I've seen that was specific to PHP at all.

But here's the thing. We're open to talk to anybody about any of this stuff. If you're really ambitious and driven and you want to get that done, we can figure out a way or we can tell you how to go about it. You could even fork or like there's things that we can do with licensing and stuff. I think like the whole way that I came into the company was because I just started building, right? I didn't even tell Simon about it. We were friends. We already had another podcast going on with a good friend of ours, Stephen Fox. And he was getting ready for Laracon EU where he was going to show iOS. And I remember vividly watching live on one screen, I had full screen Simon talking and then swipe over to the other screen, I'm like, how do you compile PHP for Android? You know, like just figuring out the basics. So I've kind of hacked my way into the company in the first place. And that's the kind of like that's the kind of energy we're looking for from other people. Just because there's like a paywall right there now, when you have the code, if you want to talk to us about it, if you want to contribute, if you want to talk to us, we're open to those conversations. There's legally like some things that we can and cannot do, but we want to talk to people. We're open. We're always, I'm always awake, trust me.

**Dan Sapela:** Awesome. And then yeah, maybe last question just and I think you touched on this a little bit, but like what's one or two of the most requested features or the 2026 we'd like to get to this but we haven't got there yet. What comes to mind for you?

**Shane Rosenthal:** I think that the plugins concept was like scratching our own itch. Because people are always, there's like a backlog and it's like even it takes time from our day to just go and update the roadmap, right? So people are like, "Oh, this isn't on the roadmap. That's not on the roadmap. Are you not planning?" And it's like, "Let's think of a better way to solve this problem." So I'm extremely excited about that as well as like I kind of teased it, a way for you to do Laravel new and just kind of see your app running on your own device. We're getting a lot more comfortable with AI. We're getting more comfortable with the fact that other people are more comfortable with AI and vibe coding and all these kinds of things. And we're absolutely playing into that. We have big plans and actually some prototypes that Simon showed me this morning. And so the drive, I think at the end of the day for us, the number one thing that we're trying to do is reduce friction in every possible way. You have an idea, you want it on the Play Store or the App Store. We want to help you get there. You want to sell it, we want to be the guy in the middle where if whatever we're charging you, you're making 50 times, 100 times that anyway, so it doesn't matter. And we fall into that sort of category and you can trust us with that. And you can trust that the next big thing that comes out next year, which inevitably something will, we're going to be supporting that as well. So that's kind of our vision and our mentality behind everything.

**Dan Sapela:** Yeah. The Laravel philosophy, right? Developer enjoyment and empowerment. So that's awesome.

**Margaret Tvaris:** Great. Well, once again, Shane, thank you so much for joining us today and sharing all of this info. And I think myself, I speak for a lot of people in the community. We're very excited about what you guys are cooking and looking forward to see what's to come in 2026.

**Shane Rosenthal:** Thank you so much for having me again. That was amazing.

**Dan Sapela:** Thanks for joining us.

**Shane Rosenthal:** All right. Thank you, Shane. We'll talk to you soon.

---

## Closing and Wrap-up

**Dan Sapela:** All right. And with that, we've just got again a little bit of community stuff to wrap up and then we'll send everyone off on their day. So what do we have here, Margaret?

**Margaret Tvaris:** Cool. Thanks, Dan. So in January, please join us on January 27th. We're going to have Ashley from the Laravel team show us a little bit about Laravel Boots. So make sure to check us out at meetup.laravel.com for all the details and sign up for our email notifications to find out some more.

As for some other things that we got going on, if you want to scan that QR code, you can be entered into our draw. We're going to give away one of two JetBrains IDE for a full one-year subscription. So please scan that QR code if you'd like to join and then you'll get notified via email.

And as for some other stuff that's going on to keep up to date with what's going on, you can follow us on X at Laravel Worldwide Meetup. That's our official channel. So if you have any ideas or if you're interested in speaking, you could always reach out to us on there as well. And you can also reach us on Blue Sky. We do have a Blue Sky official account. So there's the details, laravelmeetup.bsky.social.

And if you'd like to stay connected again, join us at meetup.laravel.com. You can enter your email for all email notifications and see what's cooking for next month.

All right, and again, thanks for checking us out on YouTube. Follow the official Laravel YouTube channel for lots of great video content. There's a lot of great channels, a lot of great creators on here. So make sure to hit that subscribe button and stay tuned for what's going on next in the Laravel community.

**Dan Sapela:** And that's it. With that, like we said, it's hard to believe we're at the end of 2025 here. Margaret, any closing thoughts on the year for you?

**Margaret Tvaris:** Just what a blast. It's been, I don't know, there's a lot of things to look forward to. Just the year goes by so quickly, I feel with these things. It's crazy to think that we've already been doing this for two years. So it's been a pleasure with all of our guests on here. It's been such a fun experience and so very thankful to be part of this community.

**Dan Sapela:** Absolutely. I echo those sentiments. Thank you again to all the presenters that we had throughout the course of this year and since we've been doing this, you can't couldn't do that without you, and thank you to everyone for tuning in and watching. We wouldn't be able to make this happen if you weren't doing that either. And with that, you know, we're heading to the end of the year here. If you're going to be traveling in the next little bit, celebrating holidays with family and friends, please do so carefully. Enjoy that time. Get some rest and definitely very much looking forward to see what's coming in the Laravel community in 2026. So with that, I would send you all on your way and we'll see you all in 2026. Have a great day, everybody.
