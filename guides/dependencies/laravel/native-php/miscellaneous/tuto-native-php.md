# By Tuto

## Introduction

So yeah, we are trying out native PHP today. We are going to give it the good old try, and we're going to create and build a test app on mobile. You can do this on iOS and also Android. We are going to do it today. We're going to test it on Android only because it's kind of an easier experience than iOS. Like setting up all the requirements, you need Android Studio, which is an easy download, an easy install on both Mac and Windows. And it comes already with an emulator, which is very easy to do, very easy to use. But everything that you're going to see works exactly the same way for iOS. The only hurdles that you have to overcome on iOS are: one, you need a Mac. You can't do this on Windows. You can't build iOS apps on Windows. So, you need the device. You need a developer account. Last time I checked, it might be different, but last time I checked, it was like $90. Let me check. Actually, I don't know. Yeah, for the developer account, you have to pay $99 every year, and that gives you access to the ability to sign apps and put them in the store or test your apps on a physical device, and there is an enrollment process. So, it's not as easy as it is on Android. Android, you can—if you have a device, if you have an Android phone—you can already test your app on a physical device. So, it's a lot easier to start testing things.

---

## Setting Up Android Studio and Emulator

I already downloaded a couple of requirements. Like I said, I downloaded Android Studio. You just have to go to their website, download one installation file, and you get this by default. And you don't only get this, you also get something important: if you don't have a physical device, you can always use a virtual device. It already comes with one device pre-installed, which is a medium phone basically. And it emulates an Android device. It's basically just a phone running on an emulator. And when you're testing your app, the app will be compressed and installed on this emulator so you can see how it would run on a real device. I'm going to leave this running for now, just running in the background.

---

## Overview of NativePHP Features and Requirements

We are going to go through the documentation briefly. Also, we are going to build and install and try out the same app. Basically, we're going to do it twice. We're going to build and install two apps. The thing is, we want to test the same experience, the same app on both Windows and Mac. Current version comes with all of this native functionality. So you get vibration, toast alerts—I don't know what this is about—share, you can use the camera, your flashlight, you can use biometrics, push notifications, deep links, and NFC. And all of these other features are on the way.

These are your requirements. If you want to start trying this out, you need PHP 8.3 or higher. You need Laravel 10 or higher. If you're going to do this on a Mac, you need Apple Silicon, Mac OS 12 or higher with Xcode 16 and an active developer account. And also you need a license. I need to do this as well. I don't think I have done this section. We're going to start working in a bit. I think we're going to start on Mac OS before moving on to Windows.

---

## Initial Setup and Command Execution on Mac

We're going to go through the documentation, go through the installation process, and we're going to create a test app, and we're going to build it and run it on Android. See how much of a painless process this is. All right, we're going to do this because I haven't done any of this. I need to hope this is set. I'm guessing it is because I already installed Android Studio on my Mac as well. It looks exactly the same. So I'm guessing all of these paths have already been set for me. So let's start copying commands.

This isn't required if `JAVA_HOME` is already set in the Windows environment. I am still going to run it anyway. We might have a problem. I don't have a Java runtime environment. It's not mentioned in the requirements though. Oh, you should be able to successfully run `java -version` from the terminal. If I can't do that, then we have a problem. So, `java -v`. Nope. Forgot about Java. Damn it. All right, let's see if we can get that. I didn't have Java. Super weird.

All right, back to where we were. Can I do this? So, if I do `java -v`, it's actually `java -version`. And I can do `adb devices`. There is no devices attached. That's fine. And I'm not on Windows, but I do know that I have 7-Zip installed on Windows. All of these are set.

> **Note**: You cannot build iOS apps on Windows or Linux. For iOS apps specifically, you need the device and the developer license.

---

## Installing NativePHP into a Laravel Application

NativePHP for mobile is built to work with Laravel. You can install it into an existing Laravel application or start a new one. We're going to start a new one. The most painless way to get PHP and Node up and running is with Laravel Herd, which is already running. What version though? No, no, no. PHP 8.4 please.

### Install NativePHP for Mobile

To make NativePHP for mobile a reality has taken a lot of work and will continue to require even more. For this reason it is not open source and you are not free to distribute or modify its source. Before you begin, you will need to purchase a license. Licenses can be obtained [https://nativephp.com/](https://nativephp.com/). Once you have a license, you will need to add the following to your `composer.json`:

```json
{
    "repositories": [
        {
            "type": "composer",
            "url": "https://nativephp.com/composer"
        }
    ]
}
```

Okay, we need a new project first and foremost. Let's go to Herd. What do we have here? Uh, let's do Laravel. This is not big enough. Bigger, more. Let's run:

```bash
laravel new native-php
```

We're going to go with Livewire as always. Built-in authentication, that's fine. Laravel Vault? Nah. Would you install? Would you like to install and run `npm install` and `npm run build`? Yes, please.

All right. Here we go. Make it bigger. There. So, we need to edit our `composer.json` file to install the license. So, let's grab this section here. Copy and paste. Where do we put it? Doesn't really matter. I'm going to put it over here. And then run:

```bash
composer require nativephp/mobile
```

Copy. Open a terminal and run it. When is it going to ask me for the username? That should be my email, which is no secret. So the username here is the email address with which you purchase the license, and the password is the key. Is this going to show? No, it's actually hidden. I need to get that key. Hold on. So yeah, whenever you purchase a license, it shows you that license as soon as you purchase it. And also you get an email with your license key. Don't lose that. And more importantly, never share it. And that is the actual password that you use here the first time you want to install NativePHP Mobile. Do you want to store credentials for NativePHP Composer in `composer.auth.json`? Yes. So that way I don't have to authenticate every time. So it's always stored there and you always have it handy if you want to create or build another application. You don't have to authenticate again.

Let's keep it going. All right, that's done. If this is the first time you are installing the package, you will be prompted to authenticate. Your username is the email address you use when purchasing your license, and your password is your license key. This package contains all the libraries, classes, commands, and interfaces that your application will need to work with iOS and Android. Everything included, batteries included.

---

## Configuring Environment Variables and Running the Install Command

Before running the install command, it is important to set the following variables in your `.env` file. So, let's copy this:

```env
NATIVEPHP_APP_ID=com.yourcompany.appname
NATIVEPHP_APP_NAME=YourAppName
NATIVEPHP_APP_VERSION=1.0.0
```

Let's go back here. Hide this. I don't need you anymore. And let's open the `.env` file and put this at the very end. Like so. Let's change this to—oh, I changed it. It's got to be the same, isn't it? Should have chosen a different name. Does it matter? I mean, the package ID doesn't really have to be the same name as your project, I'm assuming. This is probably just for when you want to build your app and put it on the store; you do need to put something meaningful here. I guess the way that this works, if I remember correctly, is `com.yourcompany.appname`. Maybe I can change that. So that'll be `com.2902.demo`. I think that's the format of the app ID, but this is just for the app store and the approval process.

And if you're ready to deploy the application to production, I think now we're ready to run:

```bash
php artisan native:install
```

Look at that. Summoning NativePHP service provider. No info, no publishable resources for tag. Okay. Publishing NativePHP Mobile config assets. There's going to be a config file. We'll take a look at that in a moment, which is copied into `config/nativephp.php`. And which platform do you want to install? Technically, we could do both. You could do both. It's going to just bring everything that you need into your project. So, if you decide to later include an iOS build for your application, you can always go for both. I think I'm going to go for both just in case I want to try it out later. But if not, if you're just targeting Android, then just choose Android or iOS if that's your target build. I'm going to go both.

`google-services.json` not found. Okay, so this is in case you want to use push notifications if I'm not mistaken, which is done via Firebase Cloud Messaging. Skipping Android permission, post notification, use biometric, NFC, FCM, and that's pretty much it. Adventure awaits. iOS library is downloaded. Android library is deployed and ready for action. Dude, this is awesome.

---

## Testing in the Browser Before Native Run

Let's go and let's keep going. Start your app. Heads up. Before starting your app in a native context, try running it in the web. Try running it in the browser if you can. You may bump into exceptions which need addressing before you can run your app natively. And this may be trickier to spot when doing so. So yeah, always test on the browser so that you can debug and catch your bugs early so that you don't run into weird problems when running natively.

And once you're ready:

```bash
php artisan native:run
```

Since we haven't done anything in this app, it should be just the default Laravel app. So let's run this. Let's check it out.

What? Please update native in your app ID to reverse DNS style. Did I do something wrong? What happened? Your NativePHP app ID is still set to default. Is it though? Let me check something. Let's open the config file just to make sure that it is grabbing the value from the `.env` file. And this should be in `config/nativephp.php`. App version, version code, app ID: `NATIVEPHP_APP_ID`. Yeah. Do I have to use double quotes? I think that was it. I'm actually going to test that out. Hold on. Make this smaller. No, it's not the double quotes. Apparently, I had a wrong value somehow. Now I'm interested. Is this not a right value? I don't know. It works. It's working now. So, yeah. All you have to do is use a reverse DNS value for your app.

Which platform would you like to run? Please run on Android. Build type debug is fine. No devices found. Launch the emulator. Ooh, look at that. That is awesome. It already detects the emulator that I have installed on my machine and it launched on this. Oh my god, this is great. This is PHP and it's great. Look at it working in the background.

I remember doing this—there was a time when I had the inkling for creating apps and I tried React Native, I tried Flutter, and it took me forever, like a good while, to get to this point where you build the app and the app installs on your emulator and then it just runs and it works. It took me a while. And right here it's just install and build and run. Build failed. Well, spoke too soon. What is this? Gradle API intern. What is Gradle? No Java compiler found. It's always Java, man. You don't have a JRE setup properly.

---

## Troubleshooting Java and Android SDK Tools

Oh, Java. I'm going to give you a rundown of what I did to fix the error that I was having. One, missing the Java Development Kit was a very important install that I did not have. So that was one thing, and the other one is a configuration thing that I thought had no importance but it turns out it was really important, and I'll show you the error message that you are going to get if you configure it wrong. And hopefully we are going to get to build a couple of apps today. Very simple, very basic, just the starter kit. We're going to do that on Windows and Mac. We kind of had it on Mac, but we missed it by that much.

Two things you have to do. First, you need Java. That was one of the things that I was missing, and it's kind of important, right? The idea is that you should be able to run these two commands. This is actually—I don't know what is `-v`. Maybe it's an older version, but it's actually on my machine at least, it's `java -version`. So if you go to your terminal and you can do this and you get a message like that, then you're good to go. You have Java. Perfect.

The other important command that you need to be able to run is `adb devices`. If you get something like that or "no devices attached" or something like that, that message right there, then also you're good to go. Now, I was missing that as well.

The way that you solve this is by installing the SDK development tools. You can do this easily by opening Android Studio, which by the way, you should download and install as well. And once you have it, you can go to More Actions → SDK Manager → SDK Tools. Now, a couple of things here. You are going to need this first one here, Build Tools. I think that one is installed by default. The other one that you need, and it probably isn't installed, is the Android SDK Command-line Tools. You need that one. So, install it.

Now the other two that are optional but if you don't have them installed will be automatically installed for you when you run—I think the build command, the `native:run` command—`php artisan native:run`—they are NDK (Side by side) and CMake. You could, if you want, just check those off right here and save yourself a download later. So if you want them, you just have to check those two here before you even attempt to run a project. If you don't remember that, they will be installed for you at the time of building your application.

The third component is the Java SDK. I was missing that. It's a really quick Google search. Just look for your operating system JDK download and you'll be taken to the Java downloads page. Make sure you download and install the JDK package. And once you have that, you're actually good to go.

In this case, I had to nuke the other project because it got a little messy. So, I deleted that. And we're going to run the project again, create a new project again from scratch, and it should be pretty fast.

---

## Creating a Fresh Project and Understanding the App ID Requirement

Going to go to my home folder. Where is the key? There. And inside Herd. And from here you can do:

```bash
laravel new native-demo
```

And here you have to make a decision because when you are configuring your `.env` file, there is the `NATIVEPHP_APP_ID` which is a reverse DNS name starting with `com.yourcompany.yourapplication`. At the start I said this probably doesn't matter. Boy, was I wrong. It matters a lot. First of all, this key right here—your application name—has to be exactly the same name as you are creating your application here. Your application name has to match this key here. Otherwise, the build will fail. Also, you cannot use invalid characters. Dash, for example, does not work. There are reserved keywords as well. You can't use the word "native", for example. That is a Java reserved keyword and you cannot use it as your application name. So you have to make that decision early if you want this to work. In this case, I'm just going to call it—let's call it `native-demo`. So we're going for Livewire and built-in authentication. That's fine. No Vault. And that should only take a second.

And there you go. Next thing you need to do, and we already covered this, is your `composer.json` file. You're going to need this:

```json
{
    "repositories": [
        {
            "type": "composer",
            "url": "https://nativephp.com/composer"
        }
    ]
}
```

Copy. And then we go here. `composer.json`. Let's put it at the end right here. Like that. From here, you can actually install:

```bash
composer require nativephp/mobile
```

If you're doing this for the first time, you're going to have to authenticate with your username, which is your email and your license key for the password, and then save it. And if you choose to save it, then you don't have to authenticate anymore when you build later projects.

Now, from here, now that we have this, you can actually configure your `.env` file. Now, your company name can be anything you want. Remember to not use invalid characters. In my case I'm just going to go for `2902` and then your app name `native-demo`. And in fact, I'm going to do some science here—I'm just going to call it `demo`. Then you just run this command here:

```bash
php artisan native:install
```

And then:

```bash
php artisan native:run android --debug
```

And for the only emulator that we have installed, the emulator launches and then it starts building. You son of a—it didn't work the last time that I tried it and it worked now. So I was asking about the dev key. So this entry here, the app key. Last time I tried this when I was off stream, I tried to use an application name—the very end of the key—to be different than my actual app name or project name. So I thought if I use something different and my application is called `native-demo` and I use `demo` for the app key, I thought that somehow that was breaking my build. Turns out it's not the case. So I'm guessing it's only important to not use reserved keywords and invalid characters in the app key; otherwise it's open to any value.

Is that the case or am I crazy? Can't contain "native". So in that case you're saying that if I do `native` here, is `native-demo` okay, or is it going to detect the word inside the word? Or is it in the namespace here? Let's do some science.

Also, very important—and Jane Shane is going to back me up on this one—whenever you change anything on your `.env` file regarding NativePHP, you need to reinstall the package or re-run the install command again:

```bash
php artisan native:install --force
```

Because of this little line right here, "Android Studio project assembled" is going to assemble a project for you for Android Studio, package it and then send it. If something changes in your `.env` file and you don't run this command, then nothing's going to change in your Android Studio when you run it again. So, always run the install again if you change your `.env` file.

Let's try to run it with the `native-demo` app name. Okay, there it failed. All right, that is what I was looking for. So you can't—the problem is the word "native". Yeah, you get this weird error right here. I guess it's because of the "native" word inside the configuration. So if we go back to just `demo` and build again, it should work. Oh, look at that. Failed again. Wow. Isn't that weird? I went back to the same key that I had before—the word `demo`—and it's not doing it. What happens if I now do—no, I can't go back to `native-demo`; that is what was killing it. Is there something that I have to refresh in this case to go back to the build functioning that I had before with this app key? Install force. Oh. Let's do `install --force`. Okay, it's `native:install --force`. If you run install once and you change something, run `native:install --force` to make the changes stick. Good to know. And now we're back to good.

And yeah, we have a native app running on Android and it looks great.

---

## Windows Setup and Environment Variables

And let's try and do the same thing on Windows. So you can see how easy it is not just on Mac but on Windows as well. So let me switch to my Windows PC again.

Few things that you need to do. Download Android Studio. Windows sucks. Shane came back just to say that Windows sucks. Like I was saying on Windows, the things that you need to do to prepare: first of all, open your terminal. You need to be able to run those two commands. You need to do `java -version`. If that doesn't work, go and download the Java runtime environment for Windows. The other that you need to run is `adb devices`. Again, if that doesn't work, go open Android Studio. It looks exactly the same. Go on to Android Studio, More Actions → SDK Manager → SDK Tools. Make sure you have the SDK Build Tools installed and also the Command-line Tools as well. NDK (Side by side) and CMake. Once you have that, make sure also that you have the SDK installed. So if you're not sure, better safe than sorry. Look for Windows Java SDK. Download the installer, run it, and you're good.

Then for the environment variables, that's the funny part. Close this. You go to settings. You go to System → About and then under Device specifications → Advanced system settings → Environment Variables. And there you are. I set—in my case all I had to do was set up these two: `ANDROID_SDK_ROOT` and look for the Android Studio SDK folder, and `JAVA_HOME`. This is the JDK folder that I created by installing the JDK using the JDK installer. And then in the `Path` I just added those two plus—yeah, only those two. So yeah, make sure you have these two in the `Path` and also those two in your environment variables and you should be good to go.

From there, you just have to go into your terminal. I'm using the regular PowerShell. I'm going into my Herd folder and let's create a new Laravel application:

```bash
laravel new native-demo
```

We're going to go again with Livewire, Laravel built-in authentication system, Laravel Vault? No thank you. And past—it will take a little longer if you work on Mac OS and then move on to Windows. I don't know if that's only me or if this is a common occurrence but I do notice that Composer is a lot slower on Windows. So this part—generating optimized autoload files—does take considerably longer time on Windows at least on my experience. I don't know if that's just me or if this is par for the course. So we will give this a second to finish.

We will remain silent for the remainder of this. Sometime today will be great. I mean, Jesus Christ, finished already? How's it been like five minutes already? So, yeah. Windows, huh? Amazing. Seriously, what the—are you dead or no? I think it's dead. Hello. I don't know. Feels like it's dead.

---

## Fixing Windows Performance with Windows Defender

You know how to fix that? Please. Windows Defender. Really? Whitelist your project directory—whitelisting folders in Windows Defender. Okay. Start → Settings → Update & Security → Windows Security → Virus & threat protection → Manage settings → Exclusions → Add or remove exclusions. Jesus Christ. Add an exclusion → Folder → select your project folder. And I'm done. Right. Now let's go here and let's try that again.

```bash
laravel new native-demo --with=livewire
```

Wow. God damn. I've been suffering for the better part of six months while developing on this crappy operating system. Thank you so much. Why are you like this, Windows? Why are you so bad? Night and day. Stupid Windows Defender, man. That is so stupid.

All right, so we have `native-demo` installed. Now, let's do all of the things. Open it in code. First thing we need: `composer.json`. Let's go to the installation docs, which I closed for some stupid reason. Mobile installation. Let's grab this. Copy and paste. There you go.

```bash
composer require nativephp/mobile
```

Again, I have authenticated here once so I don't have to do it again. And now generating optimized autoload files. It's that fast. All right. Composer done. We need the `.env` file configured. So I'm going to take these entries here. So we now have these three lines configured just like we did in iOS. Other than that we are good. Now we can do:

```bash
php artisan native:install
```

All right. Now:

```bash
php artisan native:run android --debug
```

And zero for the only emulator that we have installed. It boots up. All right. Gradle starting compilation starting as well. I just want to make sure that it builds and that it runs. And then we're done. Here we go. Yeah. Build successful. Rise, my child. Okay. Hey, awesome.

---

## Conclusion: One Codebase Across Platforms

You can have one codebase whether on Mac, Windows, or Linux and create your apps that way. Amazing. Amazing.
