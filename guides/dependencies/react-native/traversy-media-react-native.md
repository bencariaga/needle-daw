# By Traversy Media

Hey guys. So, it seems like every channel now is filled with videos about AI, including this one. I'm not taking myself out of that. And it seems like everyone has forgotten about the people that actually need to learn how to code. Well, we got you back at Traversy Media. We're going to still be creating crash courses on popular technologies so that you can learn the fundamentals before you even touch AI. And in this crash course, we'll be learning how to create mobile applications with React Native. So you'll learn about its features, how to get set up, and we're going to build a real macro tracking app from scratch using Expo, which is a popular framework for building React Native applications. And I'm going to have all the resources in the description, including the diagrams that we use, the source code for the project, as well as an in-depth guide, all the steps to take to get to the finished product, including all the code samples. So you'll be able to follow along on your own machine. So if you're ready to learn React Native along with the Expo framework, then let's get started.

All right, so we're going to start with a quick overview to understand what React Native is and how it works. And if you want to skip this part, you want to jump right into the project, that's fine. You can use the timestamps and get right into it. So the goal of this crash course is to learn the concepts quickly while building an actual project. And by the end, you should have a solid understanding of how React Native works, how the Expo framework works, and you should be well on your way to creating mobile apps with these modern tools.

Now, this sheet here I have I'll have as a download in the description if you want it, but I just want to cover some basics. So, what is React Native? How does it work? So, React Native is essentially a framework for building native mobile applications using JavaScript and React. It allows developers to create apps for iOS and Android using a single codebase. Now there are other web technologies that will let you build mobile apps using JavaScript, HTML, and CSS, but a lot of them are essentially just web apps running in a wrapper. So they don't have that kind of performance of a real native app where React Native lets you build truly native mobile apps. Not to say that there's not a use case for some of these other technologies, but having the ability to build real native apps gives you a real advantage.

Now, React Native's biggest advantage—and you have a lot of different benefits from this one advantage—is having a single codebase. So, traditionally, if you were to build a mobile app, you have two major platforms to think about: Android and iOS. Traditionally, if you wanted it to run on Android, you would use a language like Java or Kotlin, and if you wanted iOS, you would use a language like Swift or Objective-C. Well, React Native lets you build for both using one single codebase, and that's JavaScript, which to me is an easier language to learn and use anyway. And then, of course, if you're already a web developer and you know React, then it's a no-brainer really.

So by having a single codebase, you have a lot of other advantages. Of course, cost-effective development: if you're paying someone to create a mobile app for you, you're not paying for two separate platforms or two separate projects. And if you're building it yourself, obviously it's going to be easier to have one code base. Code reusability because much of your application logic and UI can be shared across platforms. You have easy collaboration because one team can manage a shared code base and they all have a common skill set, which in this case would be JavaScript and React. You have native-like performance because React Native renders with real native components rather than just web views. You have less maintenance because updates and bug fixes usually only need to be made once. And then complexity obviously, you avoid managing two separate code bases which makes it a lot less complex. So all of these advantages basically come from this one advantage of having a single codebase.

Now I also want to get into how React Native works, and it's important to understand that the React framework that we use when we build web apps is no different than the one we use when we build mobile apps with React Native. React is just the core library, right? So it's responsible for the component model, state, hooks, all of that. It doesn't actually know anything about rendering to a screen on its own. Now with a web app, we use an additional library called React DOM, and this will render HTML tags in the browser, right? So divs, paragraphs, etc. Well, when we use React Native, we use that instead of ReactDOM, and that will render UI components, native UI components such as `View`, `Text`, `Pressable`, and these will render to real iOS native components if it's being viewed on iOS and real native Android views.

All right, so just remember that it's the same exact core library. React is technically a library even though everyone calls it a framework. Now, I do want to talk about how it works under the hood just a little bit. I mean, this stuff isn't really super important to know when you're just getting started, but I think it's a good idea just to have a general overview of how it works. So, basically, you can kind of think of it as having two sides, right? We have the JavaScript side, which is your code, your source code that you write, your components, your state, your logic. It runs in the Hermes engine, which is the JavaScript engine that React Native uses with the new architecture, which I'll talk about in a second. And then you have your native side, which is the actual UI elements. These are real native platform components written in other languages like Swift and Kotlin. And it's important to know that you don't write or manage any of that native code, right? So you don't need to know any of that stuff.

Now I'll give you a very high-level overview of how this works. This is called the new architecture because prior to I think it was 2025 or late 2024, React Native used to use a bridge to communicate with the native elements and it would use JSON messages with that bridge, but now it actually uses something called JSI or the JavaScript Interface, and that's how React interacts with the native side, right? So on the React Native layer on the native side, we have `Fabric`, which is the rendering engine. So this takes care of the actual rendering. And then for functionality like dealing with the camera, storage, and things like that, we have something called Turbo Modules. So that's the native API functionality. But yeah, just know that JSI, the JavaScript Interface, is how we basically communicate our JavaScript to the native side. And this is actually a C++ interface. Now just to give you a rundown of how it works: the process React runs in the JavaScript runtime, right? So basically here, and then React Native processes and prepares for the native UI. JSI, the JavaScript Interface, is used to cross that boundary right into native, and then Fabric handles the UI and Turbo Modules handles the APIs. So that's just a very high-level overview, and again it's not really that important for you to know right now. I just want to give you a general idea.

Now when it comes to building React Native apps, there are two main approaches. You can use something called the React CLI, but that can be a bit time-consuming and complex, especially for beginners. So what I use and what I suggest is Expo, which is a framework built on top of React Native that provides a set of tools and services that makes it much easier to build and deploy React Native applications. It abstracts away a lot of the complexity of setting up native development environments and provides a lot of features out of the box. You can almost think of Expo as like a Next.js for React Native.

Now, as far as features and what it offers, you have a complete development environment and it's cross-platform. You can run or build for iOS, Android, even the web because it comes bundled with React Native Web. Now, if you want to test on a simulator—an iOS or Android simulator—there are some other things you need to set up and I'll talk about that in a minute. Then you have a rich set of APIs you can use for things like camera access, location services, push notifications; there are all kinds of Expo APIs for that. The Expo Router is a file-based navigation system, and this works similar to how Next.js works where you have a specific folder that you put files in if you want them to pertain to specific routes. And then there's also a client app called Expo Go that you can download on iOS or Android. Basically, when you run your application using Expo, it'll show you a QR code that you can scan and it'll come up on your physical device through Expo Go. So it's a good way to test on a physical device. And then there's also a whole suite called Expo Application Services. This allows you to basically build for iOS and Android in the cloud, so it makes everything just a lot easier. It even has cloud-based over-the-air updates and also makes it easy to submit to the app stores as well.

Now when it comes to developing, testing, and building, there are some rules that you need to follow. So, for instance, if you're on Windows or Linux, you can't run an iOS simulator because in order to do that, you need to be on macOS with Xcode. Okay? So if you want to use a virtual iPhone, the iOS simulator, you need to be on a Mac with Xcode. Now for Android, you can run the Android emulator through Android Studio whether you're on Mac, Windows, or Linux. So that's cross-platform. And then you can obviously run your application in a browser because like I said, Expo does include React Native Web, but if your application is using native APIs like the camera, storage, GPS, or something, then a lot of that's not going to work within the browser.

All right, so, and again, if you're using Expo, you can use EAS Build, which will build in the cloud for iOS and Android. You can also use Expo Go, which will allow you to kind of test on your physical device without having to do anything except scan a QR code. All right, so yeah, that's pretty much it. I just wanted to kind of go over some of this stuff to give you an idea of what React Native is and how it works. So now we're going to jump in and set up an application and build our macro zone app.

All right, guys. So, we're going to jump in and create our project. Now, for those of you that have watched my tutorials, you know that I like to build start to finish. I don't have highly edited videos where I just throw a bunch of stuff at you. I format them in a way where you can sit down and you can follow along. All right. So in the description, you'll have a link to this repo which is called `macrozone` and it has the final code, but in addition to that, it has this `steps.md` file. This is basically an outline of the entire video, the entire project, with all the commands we're going to run, all the code samples, so you can copy and paste and follow along. You don't have to type everything out. I'll be copying and pasting some of this stuff, but I'll explain exactly what it does so you won't be lost and you'll understand the code.

So, this is a screenshot of what we'll be building. It's called Macro Zone, and it's basically a nutrition tracking application. It's made to track daily where you add your calories, or you add a meal with the calories, the protein, the carbs, and the fat. So you'll have tabs down here. You have "Add Meal" which will be the form, and then "All Meals" will list out all the meals. On the dashboard, obviously, you have your macros and you have your goal and then recent meals at the bottom. And towards the end, we're going to use some of the Expo APIs like the Share API. So this button here will allow you to share through other apps on the device. And then "Copy Summary" uses the Expo Clipboard API where you can just click that and you'll get a nicely formatted text if you want to paste it in a text file or something. And then "Meal Reminders" will use push notifications. So it's a good project to start learning with and it's useful.

So let's go to the first one here. The very first thing you should do is create an account at `expo.dev` because that's going to allow you to use the Expo Application Services where you can build for iOS and Android in the cloud. It helps you deploy, it helps you submit to app stores. So all around, it's just a good way to manage all your React Native projects. It's completely free. So, you know, not trying to sell you anything. So we're going to go to `expo.dev`, log in. I have a couple accounts. I'm going to use this Google account here, which is my demo account. And then up at the top right, there's a "New Project" button. We're going to click that and just give it a name. I'm going to call it `macrozone`. And then what it's going to do is give you these four commands here. So the first one is to install the EAS CLI, which is a command-line tool basically to manage your Expo Application Services account and all your apps that you create within `expo.dev`. And you're installing it globally so you can access the `eas` command from anywhere. And the next one is to create the project. We're using `create-expo-app` with `npx`. And then in the `macrozone` folder (or whatever you call it), we're going to run the `eas init` command with this ID (not this one, but whatever is on your screen obviously). And what that does is it'll connect your project to this project in `expo.dev` and then you can use the services.

All right. And then in my sheet here or in the steps, that's my first command as well, to install the EAS CLI globally. So let's do that. I'm going to jump into my terminal and I'm on a Mac, so I'm going to just add `sudo` in front of it.

```bash
sudo npm install -g eas-cli
```

All right. And then while that's installing, I just want to take a look at the next command, which is `create-expo-app`. That'll generate your React Native and Expo project. However, I want to use the latest SDK which at this point is 55. So there is a flag that I want to add which is `--latest` and `--template default@SDK55`. SDK55 has some new features; it uses the native tabs API, refresh design, new source folder structure. So that's the command I have here.

```bash
npx create-expo-app@latest macrozone --template default@SDK55
```

Right. So I'm going to copy that. And then let's jump back over here. And of course, you want to navigate to wherever you want to create this. I have a directory called `code` that I want to create this in. I'm going to paste that in and run it. And that'll generate a brand new React Native project with Expo and all its dependencies.

Okay. So once that's done, we can `cd` into `macrozone`. And this is where we want to add the `init` command. So I'm going to just grab that.

```bash
cd macrozone
eas init --id <your-project-id>
```

Make sure you use your ID. And let's see, we're going to jump back over here and paste that in. Okay. So it says project successfully linked. So this project `macrozone` on this machine is now connected to that Expo project that I just created.

So now I'm just going to open up VS Code. Of course, you can use whatever text editor or IDE that you want to use. And let's close the AI chat up. All right. And then we have all of our files and folders for our React Native application. Let's look at `package.json` real quick. And I just want to show you that we have `react@19`. Okay, this is the same React whether you're building a SPA, using Next.js, or React Native. Same library. And then it also includes, since we used Expo, it also includes `react-dom` and `react-native-web`. And what that allows us to do is actually create a web app with React Native. Now, if you're using native APIs like the camera and things like that, that's obviously not going to work in the browser, but just rendering your components and stuff will work fine in the browser.

And then there's just some other Expo packages like the router, which is similar to the Next.js router. If you look in the `source` folder, there's an `app` folder just like Next.js, and there's this `index` and `explore`. So basically these are two different routes, two different screens which are just React components, but all this dummy data or dummy content, we're going to wipe that away. There's actually a command to start fresh. And then there's also a `layout` in that `app` folder.

All right. And then let's see. And then there's just some other things like the splash screen if you want to change that little logo that's displayed, status bar, some navigation packages. And then up here under scripts, we have the `start` script, which runs `expo start`. Okay, that's what you're going to use. And when you run that, you can open in several different platforms. You can open on the web. You can open your project on an iOS simulator if you're using a Mac with Xcode. You can open in Android if you have Android Studio. There'll be a QR code if you want to use Expo Go, which is an app you can download on your physical device. And then you can also run these separately like `npm run android`, `npm run ios`, those will run the simulators or web.

So we're going to go ahead and run the start. So let's say:

```bash
npm start
```

All right. And you'll see that it actually shows a QR code and you can scan this if you have Expo Go installed on your device. Now, there is a caveat. So if we look at SDK55, if you're using this, you can use Expo Go on an Android device with SDK55. If you're on iOS, you'll use the TestFlight. Okay? There's an app you can search for in the app store called TestFlight. That's if you want to try it on your physical device before actually building it out. However, what I'm going to do is just use my iOS simulator, right? So, actually, let me show you the web version first. You can see it says web `localhost:8081`. If I open that up, then it gives me the web version. And you can see the homepage which is that index and then the explore page.

All right. So, and I'll just keep this open and we can periodically check what it looks like in the browser. So like I said, I want to use my iOS simulator. So if I hit the question mark, it's going to show me a bunch of other things I can press here. Like `a` will open Android in Android Studio. `i` will open the iOS simulator. `w` will open the web. I can reload with `r`. Debugger toggle menu. So I'm gonna hit `i` and I'm gonna hit `r` just to reload. Make sure that that's fresh. And there we go. So now it's showing in my iOS emulator. Again, you have to be on a Mac with Xcode installed. And notice I have tabs down here, "Home" and "Explore", just like I do on the web version. But the web version looks a little different, right? It has a navigation bar at the top. That's because in your code you can specify "I want to show this component on web, I want to show this component on mobile devices," and you can even choose if you want to show something on Android or iOS, and I'll show you that in a few minutes.

Okay. So you'll probably see a gear icon here. So I'm just going to hit command + D, which opens the dev tools. Now I have this tools button off. Yours is probably on by default and you're going to see this. So that just opens the dev tools. And again, you can use command + D. So I like to just keep that off. And from here, you can reload. You can use the source code explorer. You can actually go and see your code through the device. Toggle performance monitor. You have an element inspector like you do in a regular browser. Fast refresh. We're going to keep that on. But yeah, that's the dev tools. And I don't like to show the icon.

Now, just to show you on Android, if I hit `a`, you do need to have Android Studio installed, but you have to open it up first. Okay, so if you're on Windows, you can use this as well as Mac or Linux. And actually, I wanted to show you this screen here. Okay, so if you have Android Studio installed, what you're going to do is go to "More Actions" and then "Virtual Device Manager". And you want to create a new device with this plus sign. As you can see, I have a Pixel 9 Pro. So I'm going to go ahead and press play. It's going to open the emulator. And I'm just going to reload this as well. And now I'm running it on Android. So I could use this to test if I wanted to. I prefer to use the iOS simulator. So I'm going to close it, but I did want to show you guys how to set that up.

All right, cool. So, let's see. I just want to make this a little smaller so we can see both. Okay. And then let's see. I think the next thing I want to do is reset the project, right? Because I don't want to have all this sample stuff here. So in the `package.json`, you can see there's a `reset-project` script that we can run. So I'm going to just go ahead and stop this and let's run:

```bash
npm run reset-project
```

Okay, it's going to ask me if I want to move the existing files to a `example` directory. So if you want to save it, I'm going to say no because I just want to do away with it. All right, and then you'll see that a bunch of files just got removed. And if I come over to my simulator and refresh, let's see. We got to run `npm start` again. Okay. And then I'll just hit `i` and it should just open up on my simulator. All right. So this is what we'll see once we reset the project. It simply says "Edit the source app index.tsx file to edit this screen", which if we look in `source/app/index.tsx`. And let's see, I'll just take this text here and we'll just say "My app". Save that. And you can see that it auto refreshes and we just have basically an empty project.

Now I want to go over some of these components. So as you can see, we have this `Text` and `View`, and that's what's being rendered in the JSX. Just like a regular React app, you have a functional component, you have JSX, but instead of `h1`s, `p` tags, and HTML tags, you have these native components coming from React Native. And if you go to `reactnative.dev` and then "Development" and "Components", you can read more about these components and see all the ones that are available. So if we look at `View`, it says it's the most fundamental component for building a UI. So a `View` is just a container, right? And in that container, you can have Flexbox styling, touch handling, accessibility controls. So basically every page you create or every screen will be wrapped in a `View` and then components within that will be wrapped in a `View` as well. Now in addition to a regular `View`, you also have `ScrollView` because with a regular `View`, if you go out of the container, it basically gets cut off. With `ScrollView`, you can actually scroll with your finger and scroll down. For instance, if we look at our thumbnail here or a screenshot, on the "All Meals" page, we'll have a bunch of these meals and you might have 50 of them and you don't want it to get cut off. You want to be able to scroll up and down, right? So in that case, you'd use a `ScrollView`. So we'll probably use a `ScrollView` on the homepage and on the "All Meals" page. The "Add Meal" page will just be a simple form. So we won't need that.

And then `Text` is another one you're going to use a lot. And you can think of that kind of as like a `div` or a `p` tag. Basically, you wrap text, right? So if we look at our project here, we just have "My app" wrapped in `Text`. We don't want to just have "My app" with nothing around it. And let's see what else. So we have `Modal`, we have `Image`. So if you want to show an image, there's an `Image` component. There's a `Button` component. There are a few things if you want to have buttons or pressable items. There's something called `Pressable` where you can actually have these different states like `onPressIn`, `onPressOut`, `onLongPress`. And there's also `TouchableOpacity` where if you click it, it just has that kind of mobile feel where it fades out a little bit. But `Pressable` is being used more these days. So let's see what else. Yeah, that's pretty much it for the base components you're going to use.

Now I want to go over let's actually look at the steps real quick. So we've done all this stuff. Live reloading, dev tools icon, checking the platform. So you might have times where you want to show certain things depending on the platform. So what I'm going to do is actually just copy this number 9 and just replace this. Don't worry about the styling and stuff. We'll get to that. But if we go ahead and actually, yeah, we also want to bring in `Text` and `View`. But let's save that. And then let's take a look here. I'm just going to refresh this. So it says "Welcome to Macro Zone" and then "Running on iOS". So this `Platform` will tell you what it's running on. If I was in the Android emulator, it would say "Running on Android". So you can always check that. And I'll update this snippet to have the imports of `Text` and `View`. I might have to change a couple of these things.

Now you can also check the device information using the Expo Device package. So if I were to copy this and notice I changed the name of the function. It was `index`. What I'll usually do is call it whatever it is and then `Screen`. If it's like an about page, I'd call it `AboutScreen`. So let's paste this in now and take a look. And you can see "Running on iOS". So that's the platform OS. And then we have simulator OS, the model name on the device, the device brand is Apple, the OS version is 26.3.1. So you can get all kinds of information about the specific device if you need to.

Now styling. Let's talk about that real quick. So I'm going to jump back in here and actually, we'll just grab this. Okay. So let's refresh this. So as you can see, this is inline styling, right? And this should look familiar if you're familiar with React. So we have a `style` attribute here. We have it set to double curly braces since it's inline styling, and we just can add styles like `flex`, `justifyContent`, `alignItems`. If I wanted to do like `backgroundColor` set that to red, then I get a red background. So you can do it this way and basically it's just CSS, but instead of `background-color`, it's going to be camelCase. So keep that in mind. Now I don't typically use inline styling very much because it just gets messy. I mean, if you have 20 different components and you're adding this kind of styling to all of them, it just gets really messy. So what you can do is you can use the `StyleSheet` API where we bring this in. Let's copy this one. Okay, so basically we bring in `StyleSheet` from React Native. What we can do is create a variable set to `StyleSheet.create`, right? So this `create` method and then we can pass in an object with styles such as `container`, and these are just JavaScript objects. So `container` we have `flex`, a `backgroundColor`, the `padding`, `paddingTop`, `paddingHorizontal`. Then we have a `title` style and a `date` style. And if we look up here, you can see instead of setting it to inline with double brackets, double curly braces, we just have `styles.container`, `styles.title`, and `styles.date`. And then that pertains to those styles. So if we save that and then take a look, you can see now we have those styles implemented where we have that background color and so on.

Now you're probably going to have styles that are repeated across pages. For instance, we'll have this `container` in other pages. You can have global styles, but I'll show you how to do that in a second. Right now what I want to do is show you how to change this header right here because you can see it just says "Index". So that's going to be in the layout. Now in the layout, we're importing `Stack` and that's part of the Expo Router. So when you're looking at a mobile app, you can think of it as a stack of cards, but it's a stack of screens. And whatever you want to show, that screen is going to go on top of the stack. And just to display it, all we have to do is return `Stack`. And there are some options we can pass in here. Like if we want to change that header, we can say `screenOptions`, which is an object. And then we can do `headerTitle`. Set that to whatever we want. I would probably set it to like the name of the app on the homepage. So `headerTitle: "Macro Zone"`. And now you can see that that shows "Macro Zone" at the top.

Now you can also remove the header, and that's what I want to do on the homepage. I do want to have a header on the inner pages because we can have a back button right here. But for the homepage, I don't want to show it. So what I'm going to do is instead of `headerTitle`, we can say `headerShown` and we can set that to `false`. And then that will completely get rid of it.

Now for the global styles that I was talking about, what I'll usually do is in the `source` folder, I'll create a new folder called `styles`. And then in that, I'll have a file called `global.ts`. And that will be my global styling. And if we look at the guide here, the steps number 15, I'm going to grab that and paste that in.

```tsx
// styles/global.ts
import { StyleSheet } from 'react-native';

export const colors = {
  primary: '#007AFF',
  background: '#f2f2f7',
  card: '#ffffff',
  text: '#1c1c1e',
  textSecondary: '#8e8e93',
  border: '#c6c6c8',
  green: '#34c759',
  red: '#ff3b30',
  orange: '#ff9500',
  blue: '#007aff',
  purple: '#af52de',
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 16,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginTop: 16,
    marginBottom: 8,
  },
  empty: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: 4,
    paddingHorizontal: 16,
    backgroundColor: colors.background,
  },
});
```

So here we're bringing in the `StyleSheet` API just like we did within the index page. And I also just am exporting an object of `colors` so that we can bring in colors to any component or any page we want and we can do `colors.background` and we can get this color here. That way if we have to change a color, we only do it in one place. And then down here, we're exporting our global styles which uses `StyleSheet.create` just like we did in the page. And we have `container`, `title`, `sectionTitle`, `empty`, and `header`. So these would be my global styles that I want.

So I'll save that and then go back to my index page and let's at the top here import global styles.

```tsx
import { globalStyles } from '../../styles/global';
```

And since I have a `container` and a `title` in the global styles, I can get rid of it here. Right? So I'll get rid of that. And then here instead of `styles.container`, it's going to be `globalStyles.container`. And then here as well. Okay. So it's just not the date because that isn't global. That's only in this component or this page. So I don't want it to be global. So I'll keep `styles.date`. So we got `globalStyles.container`, `globalStyles.title`, and then `styles.date`. And if we take a look, it should look the same. I'll go ahead and refresh. And it looks the same. But now, you know, if we want to change the background color, for instance, since the `container` uses `colors.background`, we could just change it here to red and then anywhere that this is used, obviously it will change.

So now we can close up `global` and `layout`. And what I want to do next is take this date here which is just hardcoded and I want to create a home header component. So what we'll do is in `source`, we'll create a new folder called `components` just like you would with a regular React app, and we'll create a file called `HomeHeader.tsx`. And then we can get that code here.

```tsx
// components/HomeHeader.tsx
import { Text, View, StyleSheet } from 'react-native';
import { globalStyles, colors } from '../styles/global';

export default function HomeHeader() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <View style={globalStyles.header}>
      <Text style={globalStyles.title}>Macro Zone</Text>
      <Text style={styles.date}>{today}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  date: {
    fontSize: 14,
    color: colors.textSecondary,
  },
});
```

So very simple. We're bringing in `colors`, which is that object of colors from our global file. And also global styles. So we can do this. And then we're just getting the current date using `toLocaleDateString`. And then we're inserting it here. And we have some global styles `header`. And we have styles. Since this `date` style isn't being used anywhere else, I kept it in the component rather than putting it in the globals.

All right. Now we just need to bring that into the index so that we can use it. So let's import `HomeHeader`.

```tsx
import HomeHeader from '../../components/HomeHeader';
```

And right here where we have the text and the date, we'll get rid of that and we'll add the `HomeHeader`. And then we can get rid of `styles` altogether because now this date style is within that `HomeHeader` component. So we don't need to bring in `StyleSheet` in the index page. So let's save that. Oops. Let's open up. Okay. So now it says "Wednesday, April 8th". So it's no longer hardcoded. It's using that header component with the actual date.

Now I want to start talking about routing and screens because right now we just have this single index and I talked about the stack. So we have a stack of screens which right now only has one screen on the stack. So I want to create a new page here. Let's see. I just want to check this real quick. So we're going to create the meal list screen which is going to be just app. So it's going to be in the `app` folder since it'll be a route screen, and it's going to be called `meals.tsx`. So in `app`, let's create a file called `meals.tsx`. And then we're just going to grab this for now, which is simply a `ScrollView`. Remember, I said you want to have a `ScrollView` if you want to be able to scroll. I also want to be able to scroll on the homepage or home screen. So let's actually bring in `ScrollView` here as well. And let's replace this with `ScrollView`.

Okay. Now the meals page is very simple. We just have a `ScrollView` with the global `container`, using the global `title`. It says "All Meals" in the title. And that's all we have for now. So to make this a route, what we want to do is go to our layout and instead of having just a self-closing `Stack` tag here, we're going to have an ending `Stack`. And then in that, we're going to have a `Stack.Screen` with a `name` of `index` and a `Stack.Screen` with the `name` of `meals`. Okay? So you're going to match this to the name of the file. So if I save that, it should still work. Now we don't have a way to actually get to the meals screen in the stack. So what we'll do is grab this `Link` from Expo Router and use it on the index page.

So what I'm going to do is copy this number 21 and in the index page, I'm just going to paste that in.

```tsx
<Link href="/meals" style={{ color: 'blue', marginTop: 20 }}>
  Go to Meals
</Link>
```

And if we go ahead and save that and we take a look now, there's this link. It says "Go to Meals". If I click it, it brings me to the meals page. Right? I have no way to get back unless I refresh. But that's how we can link to pages. We bring in `Link` and then down here pass it in with an `href` going to `/meals` that should match whatever you have here, right? Which should match the file name. So that's basic routing. And we just have some inline styles. I'm not going to keep this link; we just wanted to show you how to do that.

Okay. And then we want in the meals screen to have a way to get back. So I want to have a header with a back button. So I'm going to copy this number 22 and we're going to go to `layout`.

```tsx
<Stack.Screen name="index" options={{ headerShown: false }} />
<Stack.Screen name="meals" options={{ title: 'Meals' }} />
```

Okay. And just check out what's changed, which is right here. We're setting the header style, the background color, and header tint color. Right? So I'm no longer hiding it here. What I'm doing is hiding it on just the index page. Okay? So on individual stack screens, you can pass in `options` and `headerShown: false` for index, but for the meals page, you can see I have `options` `title: 'Meals'`. So you can do it at this level if you want to hide the header for all screens, but you can also pass in individual options to customize the header on each page.

So now just refresh this. You see I have no header on the homepage. But if I go to meals, now I have a header along with a back button. Now notice that the back button says "Index". You probably don't want it to say that. So what you can do is on the index `Stack.Screen` here, we can pass in in addition to `headerShown` in options, we can pass in `title`. And I don't want "Macro Zone" because that will be kind of weird. So let's just say "Home". So if we go ahead and save that and then refresh, go to meals. Now the button says "Home". You could have it say "Back" or whatever you want.

Okay. So now that we've done that, there's one more page we need to add, and that's the "Add Meal" page, right? So what I want you guys to do if you want as a little challenge is to create that screen on your own. Just basically replicate what we just did with the `meals.tsx`, add an `add-meal.tsx`, add it to the stack, and add the header navigation, and then just come back. So for us to do that, we're going to first create the file. So in the `app` folder, let's say `add-meal.tsx`. And then what I'll do is just copy actually I'll just grab it from our steps here.

```tsx
// app/add-meal.tsx
import { Text, View } from 'react-native';
import { globalStyles } from '../styles/global';

export default function AddMealScreen() {
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Add Meal</Text>
    </View>
  );
}
```

Okay. And then to add it to the stack and to our routes, what we're going to do is in the layout, we'll just basically we can just copy this down.

```tsx
<Stack.Screen name="add-meal" options={{ title: 'Add Meal' }} />
```

And let's set that to the `title` "Add Meal" and the `name` is `add-meal`. Okay. And then just to test it out, if we go back to our index and change the route here, instead of `meals`, let's say `add-meal`. And we'll change the text as well. And then we'll try it out. Let's do a refresh here. We don't have to refresh with most of this; I just like to. But it says "Go to Add Meal". And now you can see we're on the "Add Meal" page. So that's how we can create routes and we can link to them using `Link`. Although that's really not what we're going to do in this because we want to have tabs.

So back in our steps here, let's come down. We just did that. So now we're going to look at tabs, right? And the way that we can do this is to create a folder. We're going to create a basically a group. So in the `app` folder, we're going to create a `(tabs)` folder because we don't want an actual route that goes `/tabs`. So the parentheses makes it just a group so we can group these files together, right? And then we're going to move all three pages into that `tabs` folder. So let's do that now. In `app`, create a new folder. It's going to be `(tabs)`. And then we're going to move all three files (not the layout, but all three files) into `tabs`. I'm just going to close this up for now. And let's see. Yeah, we'll just keep that as is for now.

So now we have `(tabs)` with our three pages and then a `_layout` outside of the tabs. Now if we check it out and we refresh, we still see the index page, right? But up here, you can see it's in the `tabs` folder. So we want to actually create a tab layout. So in the `tabs` folder, let's copy this. This is number 26. And it's going to have its own layout because we need to basically create these tabs in that layout. So in `tabs`, we're going to create a new file `_layout.tsx`. Okay. So there's two `_layout`s now. There's one that sits in the `app` folder, and there's one that's inside the `tabs` folder. This is the one that's in the `tabs` folder.

All right. So I'm going to paste this in and we'll just go over it real quick.

```tsx
// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router';
import { colors } from '../../styles/global';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="add-meal"
        options={{
          title: 'Add Meal',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="add-circle-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="meals"
        options={{
          title: 'All Meals',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
```

So we're just bringing in our global `colors`. We're bringing in `Tabs` from `expo-router`. Okay, that's where we're getting these tabs. And then some icons from `@expo/vector-icons`. And then I called this function `TabLayout`, right? The other one is our root layout. That's called `RootLayout`. So this is the tabs layout. And what we're returning here is a `Tabs` tag, right? Just like we did with how the stack works, right? We have `Stack` and then `Stack.Screen`. Here we have `Tabs` and `Tabs.Screen`. And I'm just adding a couple options here to the parent `Tabs` component which includes `headerShown: false`, `tabBarStyle` where you can add certain styles, `tabBarActiveTintColor`, `tabBarInactiveTintColor`, right? So that'll just be the icon color and text secondary. And then for each screen or each tab, we have this `Tabs.Screen` with the `name`. The `name` is going to pertain to the file name and then a `title`. And then here we have `tabBarIcon` which takes in a function. And in that function, we can pass in the `color` and `size` and just set that to the icon's `color` and `size`. Okay, so we have our home, we have our add meal, and we have our meals. So that's the tabs layout.

So we'll save that, right? And if I come back over here and I refresh, you can see down here we now have these tabs. If I click "Add Meal", shows me the "Add Meal" page. If I click "All Meals", shows me the "All Meals" page. Now back in the steps here, we want to update the root layout. So in the root layout, instead of having multiple stack screens, we just have a single one that has a `name` of the name of that folder, which is `(tabs)`. So back in the root layout, we can clear all this up and just add that.

```tsx
// app/_layout.tsx
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.primary,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
```

Right? So we have no header shown on the stack and we have one stack screen that's equal to that tabs folder. All right. So come back over here and now we have same thing. It just shows this but we don't have the header anymore because the stack isn't showing a header. And I don't want the header because we now have these tabs, right? We don't need a back button.

So yeah, let's move on and let's start to create the rest of this app. So you should understand now how to create screens, how to navigate to different screens. So now we want to create the macro card component which is the four cards at the top with the calories, the protein, and all that. So what we're going to do is copy number 28 and we're going to create a new file in `components` called `MacroCard`. So let's do that. So `components`, new file, and `MacroCard.tsx`. We'll paste this in and then we'll take a quick look at it.

```tsx
// components/MacroCard.tsx
import { Text, View, StyleSheet } from 'react-native';
import { colors } from '../styles/global';

type MacroCardProps = {
  label: string;
  value: number;
  goal: number;
  color: string;
};

export default function MacroCard({ label, value, goal, color }: MacroCardProps) {
  return (
    <View style={[styles.card, { borderColor: color }]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.goal}>Goal: {goal}g</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 12,
    marginHorizontal: 6,
    borderWidth: 2,
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  value: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginVertical: 4,
  },
  goal: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});
```

So we're simply bringing in our `StyleSheet` API, `Text` and `View`. Now this is going to take in some props. We're using TypeScript, so we just have our type `MacroCardProps`. It's going to take in a `label`, a `value`, a `goal`, and a `color`, right? So the `label` would obviously be like "Protein". `value` would be however many grams of protein you have with your meals combined. The `goal` will be whatever goal is set. So you'll have like 1,200 out of 2,000. 2,000 would be the goal. And then the `color` because each one has a different border color. And then we're passing those props in here. And then we're simply returning a `View` with some styles. And these are all local styles because this is the only place we're using them. So we're not going to make them global. And then we're just displaying `Text` components with the `label`, `value`, and `goal`. So very simple.

All right. So that's the macro card. Now we want to have a macro grid component for the cards to go in. Right? So if I go back up and show you the screenshot real quick, we just created each of these as a macro card. Right? So there's four displayed here. The macro grid component is going to be the whole thing which will contain all the cards. So back down to I think it was 29. Macro grid. I'm going to grab that.

```tsx
// components/MacroGrid.tsx
import { View, StyleSheet } from 'react-native';
import MacroCard from './MacroCard';

export default function MacroGrid() {
  return (
    <View style={styles.grid}>
      <MacroCard label="Calories" value={0} goal={2000} color={colors.orange} />
      <MacroCard label="Protein" value={0} goal={150} color={colors.blue} />
      <MacroCard label="Carbs" value={0} goal={250} color={colors.green} />
      <MacroCard label="Fat" value={0} goal={65} color={colors.purple} />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
    marginBottom: 8,
  },
});
```

I know some of you guys don't like copying and pasting, but it would literally make this video like four times longer if I had to type everything out. And nowadays, once you learn the basics here, you're going to be using AI a lot. It's just how it is now. So it's not as important to type things out. It's just important to understand the concepts. So in `components`, let's create `MacroGrid.tsx` and paste that in. I'll go over this real quick. Here we're just bringing in our `StyleSheet` API and the `View` component. We're bringing in the macro card component we just created. This component is going to render a `View` with some local styles. And then we have four macro cards where right now we're just passing in hardcoded values: calories, value, goal, and color. Okay. So we're going to save that.

And then the next thing we're going to do is add the macro grid to the home screen. So we can actually copy this whole thing here. Although I didn't use `ScrollView`, so we'll just have to replace that and then go to `index`. So now it's in `app/(tabs)/index.tsx`. And let's go ahead and just replace this. And let's see why isn't `HomeHeader` being found. Oh, that's another thing that needs to be changed. Now we're two levels deep, right? We're in `app/(tabs)`. So this is going to be `../../components/HomeHeader`. And then I just want to make the view. And I'll change this in your version of the steps. So this is now going to be `ScrollView`.

```tsx
// app/(tabs)/index.tsx
import { ScrollView } from 'react-native';
import { globalStyles } from '../../styles/global';
import HomeHeader from '../../components/HomeHeader';
import MacroGrid from '../../components/MacroGrid';

export default function HomeScreen() {
  return (
    <ScrollView style={globalStyles.container}>
      <HomeHeader />
      <MacroGrid />
    </ScrollView>
  );
}
```

Okay. So now that we've done that, we take a look. And there we go. So we have each one of these is a macro card. The macro grid contains all of them. And obviously the macro grid is embedded in the home screen.

All right, cool. So now that we've done that, we're going to move on to the meal item component. This is going to be each of these, right? So one of these is a meal item component. And we're on number 31. Meal item component.

```tsx
// components/MealItem.tsx
import { Text, View, StyleSheet } from 'react-native';
import { colors } from '../styles/global';

type MealItemProps = {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
};

export default function MealItem({ name, calories, protein, carbs, fat }: MealItemProps) {
  return (
    <View style={styles.item}>
      <Text style={styles.name}>{name}</Text>
      <View style={styles.details}>
        <Text style={styles.macro}>🔥 {calories}</Text>
        <Text style={styles.macro}>💪 {protein}g</Text>
        <Text style={styles.macro}>🍞 {carbs}g</Text>
        <Text style={styles.macro}>🧈 {fat}g</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  macro: {
    fontSize: 14,
    color: colors.textSecondary,
  },
});
```

So, let's copy this number 31. And in `components`, we're going to create a `MealItem.tsx` and we'll paste that in. Go over it real quick. Although right now it's all just UI stuff, very simple. So we got our `Text`, `View`, `StyleSheet`. We got our props and we're just rendering a `View` with some `Text`. And we're showing each calories, protein, carbs, and we get some local styles. And this `container` is different than the global one. So that's why I'm not bringing the global container in.

So we'll go ahead and save that. And then the next thing we want to do is the recent meals component. That's going to contain all the meal items. So let's grab that.

```tsx
// components/RecentMeals.tsx
import { View, Text, StyleSheet } from 'react-native';
import MealItem from './MealItem';
import { globalStyles } from '../styles/global';

export default function RecentMeals() {
  return (
    <View style={styles.container}>
      <Text style={globalStyles.sectionTitle}>Recent Meals</Text>
      <MealItem name="Salmon Salad" calories={450} protein={55} carbs={10} fat={10} />
      <MealItem name="Protein Shake" calories={120} protein={25} carbs={10} fat={0} />
      <MealItem name="Chicken Rice" calories={600} protein={45} carbs={50} fat={15} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    paddingBottom: 20,
  },
});
```

And we're going to create `components/RecentMeals.tsx` and then paste that in. So now we're bringing in the meal item that we just created and we're just simply rendering a view. We have our section title and then three hardcoded meal items where we're passing in these values. Okay, so let's save that.

Now we want to add the recent meals to the home screen. So we'll go ahead and grab that. Go back to our index and we'll just paste this in.

```tsx
// app/(tabs)/index.tsx
import { ScrollView } from 'react-native';
import { globalStyles } from '../../styles/global';
import HomeHeader from '../../components/HomeHeader';
import MacroGrid from '../../components/MacroGrid';
import RecentMeals from '../../components/RecentMeals';

export default function HomeScreen() {
  return (
    <ScrollView style={globalStyles.container}>
      <HomeHeader />
      <MacroGrid />
      <RecentMeals />
    </ScrollView>
  );
}
```

So now it's showing not only the macro grid but also recent meals. And if we take a look, there we go. Now, obviously this is all hardcoded data. We're going to use something called `AsyncStorage`, which is like the device's local storage, in a little bit, but right now we're just handling the UI side.

Now the next thing we should do is the form, the add meal form. So I'm going to just close up this stuff for now. And let's go back to the document here and down to 34 where we add the meal form.

```tsx
// app/(tabs)/add-meal.tsx
import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { globalStyles, colors } from '../../styles/global';

export default function AddMealScreen() {
  const [name, setName] = useState('');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbs, setCarbs] = useState('');
  const [fat, setFat] = useState('');

  const handleAddMeal = () => {
    console.log({ name, calories, protein, carbs, fat });
  };

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Add Meal</Text>

      <TextInput
        style={styles.input}
        placeholder="Meal name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Calories"
        keyboardType="numeric"
        value={calories}
        onChangeText={setCalories}
      />
      <TextInput
        style={styles.input}
        placeholder="Protein (g)"
        keyboardType="numeric"
        value={protein}
        onChangeText={setProtein}
      />
      <TextInput
        style={styles.input}
        placeholder="Carbs (g)"
        keyboardType="numeric"
        value={carbs}
        onChangeText={setCarbs}
      />
      <TextInput
        style={styles.input}
        placeholder="Fat (g)"
        keyboardType="numeric"
        value={fat}
        onChangeText={setFat}
      />

      <TouchableOpacity style={styles.button} onPress={handleAddMeal}>
        <Text style={styles.buttonText}>Add Meal</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.card,
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
```

I'm going to grab that. And then we're going to put that into our add meal page here. So we can go ahead and just replace that. And let's just check it out before we go over the code. And as you can see, we got a nice looking form here. Meal name, calories, protein, carbs, fat. So we're just bringing in our usual `Text` and `View`, but we're also bringing in `TextInput`, which obviously are these input fields, and also `TouchableOpacity`. Okay, you can use a `Button` component, but `TouchableOpacity` is more native-like. As you can see when I hit it, it has that kind of fades out. So that's what I use for the most part for form submissions. And then we're bringing in `useState` as well because this is going to be a controlled component where we have a piece of state for every value, every input. So we have our `name`, `calories`, `protein`, `carbs`, and `fat`, and we have of course the function that's going to update those. So `setCalories`, `setProtein`, etc.

All right. And this isn't really doing anything yet. There is a function here that's being submitted to. Right. So if we look down here at `TouchableOpacity`, it has an `onPress` that goes to `handleAddMeal`, and then `handleAddMeal` is just simply `console.log`ging the values. And then we just have a `View` with the container. We have the title and then our text inputs. And our text inputs, just like with a regular React app, and I'm trusting that you guys already know React. I mean, there's not too many people I know that just jump to learning React Native without learning React first. So I'm not going to explain every little thing like what `useState` is and so on. I do have a React crash course and plenty of videos and premium courses. So each input has an `onChangeText` because it needs to update that piece of state when we type in here, right? When we put something in here. And then the `value` is obviously set to that piece of state as well. Let's see. And we just have an input style. But yeah, that's pretty much it. Very simple.

So now that we have our form UI, let's go to number 35. Now we're going to start to work with storage because we need to actually store our meals. Right now everything's hardcoded. So we're going to use the `AsyncStorage` package. And this works pretty much identically to `localStorage` in the browser. So let's copy that install. And another thing I want to mention is you can use `npm install`, but there's also `npx expo install`, which is what I would recommend because this is always going to give you the latest compatible version of whatever you're installing. So try to use that when you're dealing with Expo.

```bash
npx expo install @react-native-async-storage/async-storage
```

So jump in here and I'm just going to stop the server for a second. We'll paste this in and run it. Okay. So now that's installed. Let's run our server again. Okay. And we'll just check out our doc here. So basically, um, this says don't add to project. This is just how this works. And I should probably make this a little bigger. I just want to show you guys exactly how this works. So to save data, it's just like `localStorage` where a lot of times you're going to want to save JSON data, but obviously `localStorage` and `AsyncStorage` can't store actual JSON. So what we do is take the value and run it through `JSON.stringify`, which will turn it to a string. And then we just call `AsyncStorage.setItem` just like we would `localStorage.setItem`. Pass in a key (whether that's "meals" or "todos" or whatever you want to call it) and then the value, which would be a stringified JSON object. And then to retrieve it, we simply get it with `getItem` just like with `localStorage`, pass in the key, and then we just want to run it through `JSON.parse` to get it back into a JavaScript object. Okay, so that's how it works. I just wanted to show you guys that before we actually do anything.

Now the way I would handle this is to create a storage handler where we have this separate file to simply call `getMeals` and `addMeal` (or create it here and then we can call it elsewhere). So let's copy this.

```ts
// storage/meals.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Meal = {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  createdAt: string;
};

const MEALS_KEY = 'meals';

export const getMeals = async (): Promise<Meal[]> => {
  const data = await AsyncStorage.getItem(MEALS_KEY);
  return data ? JSON.parse(data) : [];
};

export const addMeal = async (meal: Omit<Meal, 'id' | 'createdAt'>): Promise<Meal> => {
  const meals = await getMeals();
  const newMeal: Meal = {
    ...meal,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  await AsyncStorage.setItem(MEALS_KEY, JSON.stringify([newMeal, ...meals]));
  return newMeal;
};
```

And what we're going to do is create in the `source` folder a `storage` folder and a `meals.ts`. Okay. So in `source`, we'll create a folder called `storage`. And then in `storage`, we'll create `meals.ts` (not `tsx`—this isn't a component where we're rendering JSX; it's just where we're storing these functions). So we're bringing in `AsyncStorage` from the package we just installed. We have our meal type. So obviously we're using TypeScript. And then I'm just putting the key into a variable here, basically a constant. And the key is going to be `meals`. But if I wanted to change that, I would just change it here. And our `getMeals` is going to return a promise that will be an array of meals. Right? So basically we're just doing what I just showed you: call `AsyncStorage.getItem`, pass in the meals key, and then we return the data. If it's not there, then we return just an empty array. And then to add the meal, we're going to call `getMeals` first. And then we're going to create the new meal with whatever is passed into this function. Right? Because you can see `meal` is passed in. And then we want to set that to an object where we pass in the meal, we pass in the `id` (created at because that doesn't actually get passed into the function; that'll be created here with `Date.now().toString()` and `new Date().toISOString()`). And the `id` I'm just using the date. You could use UUID or something like that, but I'm just using the date. And then we're going to `await` on `setItem`. Okay, this is asynchronous. So we need to call `await AsyncStorage.setItem` just like we call `await AsyncStorage.getItem`. Pass in the key. Pass in the value which is going to be `JSON.stringify` and then pass in the new meal along with the rest of the meals because this stores all of them. And then we're just returning the new meal.

All right. So we'll save that. And now we want to update the add meal form to use that storage handler because right now it just simply `console.log`s which we didn't even test. So we can test that. And by the way, you can see that this is rendering in the browser as well. I have the web app open. And it will actually save it when this kicks in the `AsyncStorage`—it'll work in the web app as `localStorage`, which is pretty cool. But yeah, let's test this out real quick just to make sure that the form is hooked up. So I'll just say "Test", calories 100, just add meal. And then if we look down here, let's see. Should see what is going on here. Let me reload this. Add meal. There we go. All right. So it's logging calories, carbs, fat, name, and protein. Good.

But now what we want to do is connect this form to `AsyncStorage`. So that's what this is, number 38. So let's grab 38, and let's go ahead and paste it in, and then I'll just go over it.

```tsx
// app/(tabs)/add-meal.tsx
import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { router } from 'expo-router';
import { globalStyles, colors } from '../../styles/global';
import { addMeal } from '../../storage/meals';

export default function AddMealScreen() {
  const [name, setName] = useState('');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbs, setCarbs] = useState('');
  const [fat, setFat] = useState('');

  const handleAddMeal = async () => {
    if (!name || !calories) {
      Alert.alert('Error', 'Please enter a meal name and calories.');
      return;
    }

    await addMeal({
      name,
      calories: parseInt(calories),
      protein: parseInt(protein) || 0,
      carbs: parseInt(carbs) || 0,
      fat: parseInt(fat) || 0,
    });

    setName('');
    setCalories('');
    setProtein('');
    setCarbs('');
    setFat('');

    Alert.alert('Success', 'Meal added successfully!');
    router.push('/');
  };

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Add Meal</Text>

      <TextInput
        style={styles.input}
        placeholder="Meal name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Calories"
        keyboardType="numeric"
        value={calories}
        onChangeText={setCalories}
      />
      <TextInput
        style={styles.input}
        placeholder="Protein (g)"
        keyboardType="numeric"
        value={protein}
        onChangeText={setProtein}
      />
      <TextInput
        style={styles.input}
        placeholder="Carbs (g)"
        keyboardType="numeric"
        value={carbs}
        onChangeText={setCarbs}
      />
      <TextInput
        style={styles.input}
        placeholder="Fat (g)"
        keyboardType="numeric"
        value={fat}
        onChangeText={setFat}
      />

      <TouchableOpacity style={styles.button} onPress={handleAddMeal}>
        <Text style={styles.buttonText}>Add Meal</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.card,
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
```

Okay. So what we've done here is we're bringing in `Alert` from React Native because I want to show an alert once we submit it. And we brought in `addMeal` from our storage function, right? From `storage/meals`. And we brought in `router` from `expo-router` because I want to redirect back to the homepage once it's submitted. Our state is the same. The only thing that we really changed here is `handleAddMeal`. What it's going to do now is a little bit of validation. It's going to check for `name` and `calories` and show an alert, right? Because we brought in `Alert` from React Native. And then we call that `addMeal` which is in the storage file and just pass in all the values. Okay, the name, the calories, etc. And we're just casting them as numbers. Then we're clearing everything out in the state. Then we set an alert, a success alert, and then we redirect using `router.push`. Very similar to what you would do in just a regular web app. And that's really it. Nothing else down here has changed.

All right. So now let's save that. Let's see. All right. So now if we come back over here and I'm just going to refresh the app and let's say add meal. And then we'll add an actual meal. Let's say like salmon salad. Calories we'll say 450. Protein let's say 55. Carbs 10. And fat 10. All right. So I'm going to click add meal. And you can see we got redirected and it shows a success message. Now it's obviously this is all still hardcoded but now that value is now in `AsyncStorage`. Let's add another one as well. So we'll say add and then let's say protein shake. Calories I think it's like 120. Protein, we'll say 25. Carbs 10. Fat zero, and we'll add that. So now we have two meals in our `AsyncStorage`. Now they're not going to show here yet. So that's what we're going to work on next.

So let's jump back over here down to let's see 39. So we're going to get meals from local storage. So this is going to happen on the home screen. So I'm going to copy this and then we're going to go back to our index page. And I'm just going to replace this.

```tsx
// app/(tabs)/index.tsx
import { useState, useCallback } from 'react';
import { ScrollView } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { globalStyles } from '../../styles/global';
import HomeHeader from '../../components/HomeHeader';
import MacroGrid from '../../components/MacroGrid';
import RecentMeals from '../../components/RecentMeals';
import { getMeals, Meal } from '../../storage/meals';

export default function HomeScreen() {
  const [meals, setMeals] = useState<Meal[]>([]);

  const loadMeals = async () => {
    const data = await getMeals();
    setMeals(data);
    console.log('Loaded meals:', data);
  };

  useFocusEffect(
    useCallback(() => {
      loadMeals();
    }, [])
  );

  return (
    <ScrollView style={globalStyles.container}>
      <HomeHeader />
      <MacroGrid meals={meals} />
      <RecentMeals meals={meals} />
    </ScrollView>
  );
}
```

So to just explain what's going on here, we now have our state, right? Our meal state set in the home screen, which is going to be an array set to an empty array by default. Then we have a function called `loadMeals` which is going to call `getMeals` from storage from our storage file. Then we're setting the meals. So we get it from `AsyncStorage` and then we set the meals which is the local state, right? This `setMeals` here, passing in the data, just doing a `console.log`. Now down here, we have `RecentMeals`, which is now going to take in a prop of `meals`. And I'm going to get an error right now because this `RecentMeals` isn't prepared to take in a prop just yet. I don't think, right? `RecentMeals` doesn't take in anything, but we'll fix that in a second.

Now this here instead of using a regular `useEffect`, right? Because we need a place to call `loadMeals`. And in regular React, you would just have a `useEffect` and you would fire that `loadMeals` off. Here we actually have to pass it into the `useFocusEffect`, right? So we're also bringing that in from `expo-router`. And if we don't do that, then what's going to happen is when we submit a meal and we go back to the homepage, it won't show up; we'll have to refresh it. But doing it this way, using `useFocusEffect`, passing in the dependency empty dependency array, then it should just refresh when we go back to the homepage.

So let's save that. And if I refresh that, nothing's going to change just yet because `RecentMeals`, we have to now pass that in. So I believe that's the next step. Update recent meals to use storage handler. So we have this right in our index. So now recent meals we want to change to this code. So let's see `RecentMeals`. Right now it doesn't take any props, but now we're going to paste this in.

```tsx
// components/RecentMeals.tsx
import { View, Text, StyleSheet } from 'react-native';
import MealItem from './MealItem';
import { globalStyles } from '../styles/global';
import { Meal } from '../storage/meals';

type RecentMealsProps = {
  meals: Meal[];
  onDelete?: () => void;
};

export default function RecentMeals({ meals, onDelete }: RecentMealsProps) {
  if (meals.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={globalStyles.sectionTitle}>Recent Meals</Text>
        <Text style={globalStyles.empty}>No meals logged yet.</Text>
      </View>
    );
  }

  const recent = meals.slice(0, 5);

  return (
    <View style={styles.container}>
      <Text style={globalStyles.sectionTitle}>Recent Meals</Text>
      {recent.map((meal) => (
        <MealItem
          key={meal.id}
          id={meal.id}
          name={meal.name}
          calories={meal.calories}
          protein={meal.protein}
          carbs={meal.carbs}
          fat={meal.fat}
          onDelete={onDelete}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    paddingBottom: 20,
  },
});
```

So this is going to have it take in a `meals` prop. Obviously it's going to be a meal object. And then we're first going to test to see if there are any meals. If the length is zero, it'll say "No meals logged yet." Then else, if there are meals, we're going to just get the latest five. So that's what the `slice(0, 5)` is. We want the first five. And then we're going to map through the meals and output a `MealItem` for every meal which will pass in each value.

Okay, so let's save that and let's go back here. And now you can see under recent meals we have "Protein Shake" and "Salmon Salad". So those are loaded in local storage. Okay, so hopefully this makes sense. We have our index page, right? where we have our meal state and then we get the meals from `AsyncStorage` and then we put it into this piece of state. Then we pass that state into `RecentMeals` as a prop and then `RecentMeals` loads it.

So the next step is to update the macro grid to calculate the totals. So we also want to pass meals into that. So `meals` is our single source of truth, right? We want to just pass that into these other components so that they update at the same time. So `MacroGrid` will also take in `meals`. But of course we need to update `MacroGrid` to take that in. So if we go there, you can see that it doesn't take in any props currently. So now this is number 41. We're going to grab that.

```tsx
// components/MacroGrid.tsx
import { View, StyleSheet } from 'react-native';
import MacroCard from './MacroCard';
import { colors } from '../styles/global';
import { Meal } from '../storage/meals';

type MacroGridProps = {
  meals: Meal[];
};

export default function MacroGrid({ meals }: MacroGridProps) {
  const totals = meals.reduce(
    (acc, meal) => {
      acc.calories += meal.calories;
      acc.protein += meal.protein;
      acc.carbs += meal.carbs;
      acc.fat += meal.fat;
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  return (
    <View style={styles.grid}>
      <MacroCard
        label="Calories"
        value={totals.calories}
        goal={2000}
        color={colors.orange}
      />
      <MacroCard
        label="Protein"
        value={totals.protein}
        goal={150}
        color={colors.blue}
      />
      <MacroCard
        label="Carbs"
        value={totals.carbs}
        goal={250}
        color={colors.green}
      />
      <MacroCard
        label="Fat"
        value={totals.fat}
        goal={65}
        color={colors.purple}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
    marginBottom: 8,
  },
});
```

Now macro grid takes in meals just like recent meals does. And then we're just getting the totals. We're using the `reduce` higher-order array method, passing in the accumulator and each meal and then adding the calories, protein, carbs, and fat and then returning that. We start off with zero. And then we're just adding that to each value. So `totals.calories`, `totals.protein`, etc.

So now let's save that. Let's come back over here. And now you can see it's calculating our values. So if I add a meal now, let's take a look at what we have. 570 calories. So if I add, let's say, steak dinner, calories we'll say 670, protein 60, carbs 20, fat 10. Add meal. And now we get a success. And you can see that that got added to all of these. And it's added to state. It's added to recent meals.

Now the next logical step would be to be able to delete these meals. So let's just close this up for now and then jump back over to our steps. And number 42 is the delete meal functionality. So I actually want to add a function to our storage file. So let's copy this.

```ts
// storage/meals.ts
export const deleteMeal = async (id: string): Promise<void> => {
  const meals = await getMeals();
  const filtered = meals.filter((meal) => meal.id !== id);
  await AsyncStorage.setItem(MEALS_KEY, JSON.stringify(filtered));
};
```

And this is just the delete meal function to delete it from `AsyncStorage`. So in `storage/meals.ts`, we're going to just add this at the bottom here. And just like you would with `localStorage`, you're going to basically just get them first, filter the one out that you don't want. We're just using the `filter` method and then just reset it, right? So `setItem`, use the key, and then pass in the filtered meals. So that's that.

And then we want to update the meal item component to allow us to delete. So let's copy this.

```tsx
// components/MealItem.tsx
import { Text, View, StyleSheet, Alert } from 'react-native';
import { colors } from '../styles/global';
import { deleteMeal } from '../storage/meals';

type MealItemProps = {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  onDelete?: () => void;
};

export default function MealItem({
  id,
  name,
  calories,
  protein,
  carbs,
  fat,
  onDelete,
}: MealItemProps) {
  const handleLongPress = () => {
    Alert.alert('Delete Meal', 'Are you sure you want to delete this meal?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteMeal(id);
          if (onDelete) onDelete();
        },
      },
    ]);
  };

  return (
    <View style={styles.item}>
      <Text style={styles.name}>{name}</Text>
      <View style={styles.details}>
        <Text style={styles.macro}>🔥 {calories}</Text>
        <Text style={styles.macro}>💪 {protein}g</Text>
        <Text style={styles.macro}>🍞 {carbs}g</Text>
        <Text style={styles.macro}>🧈 {fat}g</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  macro: {
    fontSize: 14,
    color: colors.textSecondary,
  },
});
```

And then we're going to go into our meal item component and let's just replace this. Okay. And I'll just go over this. Basically, all we're doing is importing `deleteMeal`. And then we're coming down here. And we have a function called `handleLongPress`. So basically the way it'll work is if you just tap it, it's not going to do anything. If you hold on it (long press), then it'll delete or it'll actually alert and ask you if you want to delete. Okay, so we're using that `Alert` component passing in just saying "Are you sure you want to delete?" You can specify what you want the buttons to say. So "Cancel" and "Delete" style. Basically we're just passing in `destructive` as our style, which will be like a red button or red alert. And then `onPress` is where you put the functionality. And of course, we're going to call our `deleteMeal` from storage file. All right. Now we're just calling `onDelete` here, which is going to get passed up or passed in as a prop. All right. because I want to be able to redirect on delete.

So basically what we're going to do next is update the recent meals to pass that delete callback. So let's copy this.

```tsx
// components/RecentMeals.tsx
import { View, Text, StyleSheet } from 'react-native';
import MealItem from './MealItem';
import { globalStyles } from '../styles/global';
import { Meal } from '../storage/meals';

type RecentMealsProps = {
  meals: Meal[];
  onDelete?: () => void;
};

export default function RecentMeals({ meals, onDelete }: RecentMealsProps) {
  if (meals.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={globalStyles.sectionTitle}>Recent Meals</Text>
        <Text style={globalStyles.empty}>No meals logged yet.</Text>
      </View>
    );
  }

  const recent = meals.slice(0, 5);

  return (
    <View style={styles.container}>
      <Text style={globalStyles.sectionTitle}>Recent Meals</Text>
      {recent.map((meal) => (
        <MealItem
          key={meal.id}
          id={meal.id}
          name={meal.name}
          calories={meal.calories}
          protein={meal.protein}
          carbs={meal.carbs}
          fat={meal.fat}
          onDelete={onDelete}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    paddingBottom: 20,
  },
});
```

And this is going to be our recent meals and then we'll just paste that in. So basically all I did here is where we embed the meal item, you can see this was added. `onDelete` equals a function called `onDelete`, and up here you can see that `onDelete` is getting passed into `RecentMeals`. All right. Then we want to pass it up one more time. So right here we want to in the on the index page where recent meals is embedded, we just want to have an `onDelete` and then call `loadMeals`. So basically we're just kind of refreshing when we delete. We're just calling `loadMeals` again. I know that we're prop drilling here a little bit, but let's go to index. So `app/(tabs)/index.tsx` and then recent meals. We're just going to add that `onDelete`. And when that's called, basically when it's deleted, it'll call `loadMeals`, which is this right here, which will get the meals from `AsyncStorage`.

```tsx
// app/(tabs)/index.tsx
// ...
<RecentMeals meals={meals} onDelete={loadMeals} />
// ...
```

Okay. So we should be able to test this out. Let's come over here. And I should be able to do a long press by just clicking and holding. So I'm going to do that. And now you can see an alert pops up. Click delete. And there we go. Everything refreshes because we have one single source of truth, which is this meal state.

So now the next step is to do the all meals, right? I want to list all meals here because only the latest five will show on the homepage. And it's going to be very similar to the index or home screen functionality. So number 46, all meals data.

```tsx
// app/(tabs)/meals.tsx
import { useState, useCallback } from 'react';
import { ScrollView, Text, View, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { globalStyles, colors } from '../../styles/global';
import MealItem from '../../components/MealItem';
import { getMeals, Meal } from '../../storage/meals';

export default function MealsScreen() {
  const [meals, setMeals] = useState<Meal[]>([]);

  const loadMeals = async () => {
    const data = await getMeals();
    setMeals(data);
  };

  useFocusEffect(
    useCallback(() => {
      loadMeals();
    }, [])
  );

  if (meals.length === 0) {
    return (
      <ScrollView style={globalStyles.container}>
        <Text style={globalStyles.title}>All Meals</Text>
        <Text style={globalStyles.empty}>No meals logged yet.</Text>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>All Meals</Text>
      {meals.map((meal) => (
        <MealItem
          key={meal.id}
          id={meal.id}
          name={meal.name}
          calories={meal.calories}
          protein={meal.protein}
          carbs={meal.carbs}
          fat={meal.fat}
          onDelete={loadMeals}
        />
      ))}
    </ScrollView>
  );
}
```

I'm going to grab that and let's go into our `app/(tabs)/meals.tsx` and let's replace this. And if we take a look, we're doing the same exact thing. We're bringing in `getMeals` from our storage and we're setting it here. We're calling `loadMeals` when the page loads or when the screen loads and putting it into our piece of state here. And then down here, we're just mapping through that state and outputting a `MealItem` for each one. And we're passing in all our values. We're passing in our `onDelete` because when it's deleted from that page, we also want to call `loadMeals`. All right, so let's save that.

Let's come back over to our simulator. And there we go. And just to add a test, I just want to make sure we can delete from here as well. Okay. So if I go to all meals and I go and I hold this down, delete. And there we go. Now I also want to have the ability to just wipe them all clean to clear all. So if we go back to our steps and we look at number 47, I just want to add this simple function to our storage, our meal storage, which is to clear all meals.

```ts
// storage/meals.ts
export const clearAllMeals = async (): Promise<void> => {
  await AsyncStorage.removeItem(MEALS_KEY);
};
```

So if we go to `storage/meals.ts`, we're going to paste this in. And all it does is it calls `await AsyncStorage.removeItem` and passes in the key. So it clears everything. So we'll save that.

Now we need to integrate that into the `meals.tsx` that's in the tabs folder. So that's going to be this block of code here.

```tsx
// app/(tabs)/meals.tsx
import { useState, useCallback } from 'react';
import { ScrollView, Text, View, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { globalStyles, colors } from '../../styles/global';
import MealItem from '../../components/MealItem';
import { getMeals, Meal, clearAllMeals } from '../../storage/meals';

export default function MealsScreen() {
  const [meals, setMeals] = useState<Meal[]>([]);

  const loadMeals = async () => {
    const data = await getMeals();
    setMeals(data);
  };

  useFocusEffect(
    useCallback(() => {
      loadMeals();
    }, [])
  );

  const handleClearAll = () => {
    Alert.alert('Clear All Meals', 'Are you sure you want to delete all meals?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear All',
        style: 'destructive',
        onPress: async () => {
          await clearAllMeals();
          loadMeals();
        },
      },
    ]);
  };

  if (meals.length === 0) {
    return (
      <ScrollView style={globalStyles.container}>
        <View style={styles.header}>
          <Text style={globalStyles.title}>All Meals</Text>
        </View>
        <Text style={globalStyles.empty}>No meals logged yet.</Text>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={globalStyles.container}>
      <View style={styles.header}>
        <Text style={globalStyles.title}>All Meals</Text>
        <TouchableOpacity onPress={handleClearAll}>
          <Text style={styles.clearButton}>Clear All</Text>
        </TouchableOpacity>
      </View>
      {meals.map((meal) => (
        <MealItem
          key={meal.id}
          id={meal.id}
          name={meal.name}
          calories={meal.calories}
          protein={meal.protein}
          carbs={meal.carbs}
          fat={meal.fat}
          onDelete={loadMeals}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  clearButton: {
    color: colors.red,
    fontSize: 16,
    fontWeight: '500',
  },
});
```

So we'll grab that and then replace all of that. And basically, all we're doing here is bringing in `clearAllMeals` and then creating this handler, which calls `clearAllMeals` and then `loadMeals`. And we're just making it so down here we have this `TouchableOpacity`, right? So this button with an `onPress` that calls `handleClearAll`. And we just have a little bit of styling. `clearButton`, color red, font size 16.

So let's go ahead and make sure that's saved. And then jump back over here. Let's just refresh. All meals. Now we have a "Clear All" button, right? If I click that, then it just clears it all. Okay, it says "No meals logged yet." If I go home, "No meals logged yet." So now we basically have a full CRUD—well, it's not full CRUD because we don't have an update. If you want to add that on your own, you can. It's pretty easy. But this video is getting very long. And there's still a couple other things that I want to show you that I want to add to this.

So now what I want to do is a couple things using some of the Expo APIs, some of the Expo packages. And the first one is for haptics, which is when your mobile device vibrates. So I want it to vibrate when a meal is successfully added and when a meal is deleted. So we're going to use the Expo Haptics package for that.

```bash
npx expo install expo-haptics
```

So this `npx expo install` command, we're going to go ahead and run that. So I'll just open up a new terminal, paste that in, and run it. And then once that's installed, we just want to import it into the add meal.

```tsx
import * as Haptics from 'expo-haptics';
```

And all we have to do is this one line: `Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);`. So let's copy that import and then go into `add-meal.tsx`. And we want to just throw this in here at the top. So import that. And then where I want to actually do this is going to be in the `handleAddMeal` function. And I want to do it right after the success alert, before we redirect. So I put this `notificationAsync` right after the alert.

```tsx
// app/(tabs)/add-meal.tsx
// ...
Alert.alert('Success', 'Meal added successfully!');
Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
router.push('/');
// ...
```

All right. And then, like I said, I also want to do it when it deletes. So that's going to be in the meal item. And that will reflect both on the homepage and the all meals because they both use the meal item. So let's go to `components/MealItem.tsx`. And then let's import `import * as Haptics from 'expo-haptics';`. And then we want to go right here. So after `deleteMeal` but also before `onDelete`, and we're going to call the same method:

```tsx
// components/MealItem.tsx
await deleteMeal(id);
Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
if (onDelete) onDelete();
```

Okay. So that should do it. Now you can't actually test this on a simulator, but if you're using Expo Go, if you're using a physical device, you can do that. And then obviously once you build it and you have it on your physical Android or iOS device, then it'll work. But let's just make sure that we can still add meals and stuff. So I'll say protein shake and say calories 120, protein 30, 10, add meal. So right then it should do—you should feel the vibrate.

Now the next thing we're going to do is use the Share API. So basically what this allows us to do is share with other apps, right? So it could be social media, it could be just a notes app or reminders or something. So this is actually a React Native API. As you can see here, `Share` is being brought in from `react-native`. The rest of the stuff that I'm going to show you are from Expo, but this is from React Native itself. So what we're going to do is create a share button component. We're going to copy this. This is number 50.

```tsx
// components/ShareButton.tsx
import { TouchableOpacity, Text, Share, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/global';
import { Meal } from '../storage/meals';

type ShareButtonProps = {
  meals: Meal[];
};

export default function ShareButton({ meals }: ShareButtonProps) {
  const handleShare = async () => {
    const totals = meals.reduce(
      (acc, meal) => {
        acc.calories += meal.calories;
        acc.protein += meal.protein;
        acc.carbs += meal.carbs;
        acc.fat += meal.fat;
        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );

    const message = `Macro Zone Daily Summary\n\nCalories: ${totals.calories}\nProtein: ${totals.protein}g\nCarbs: ${totals.carbs}g\nFat: ${totals.fat}g\n\nMeals logged today: ${meals.length}`;

    await Share.share({
      message,
    });
  };

  return (
    <TouchableOpacity style={styles.button} onPress={handleShare}>
      <Ionicons name="share-social-outline" size={20} color={colors.primary} />
      <Text style={styles.text}>Share</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  text: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '500',
  },
});
```

And I'll go over it after I paste it in. So let's go to `components`. Let's create a component called `ShareButton.tsx`. And we'll paste this in. And it's pretty simple. We just bring in `Share`. We're also bringing in our meal type. We're bringing in `colors` and icons because we're going to have a share icon. And then it's going to take in `meals` because that's what we're sharing. And we have a `handleShare` handler which as you can see is being called down here on `onPress` for this `TouchableOpacity`. And when that's called, it's going to basically just total everything together using `reduce`. So it's going to add all the calories, protein, carbs, and fat. And it's going to share that here. Right? So we're calling `Share.share` with an uppercase `S` and then whatever you pass in there will be shared to whatever app you choose. And what we're sharing is a message of "Macro Zone Daily Summary" with all the macros and also the number of meals logged. Okay. So that's what we're sharing.

So let's save that. And then we're going to go to the index tab index page. And I want to put this where we have the just the macro zone title. Actually I think I have—Yeah. So I have that right here. So basically I'm going to replace that text with a `View` that has that text in it, the macro zone, and then the share button underneath it. And the share button gets the meals passed to it.

```tsx
// app/(tabs)/index.tsx
// ...
import ShareButton from '../../components/ShareButton';

// ...
<View style={styles.headerRow}>
  <Text style={globalStyles.title}>Macro Zone</Text>
  <ShareButton meals={meals} />
</View>
// ...
```

And make sure you import `View` if you don't have it already. And make sure you import `ShareButton`. All right. So let's save that. And then we're going to go to our simulator. And there it is. So I'm going to click that. And then there's nothing really installed on this simulator. We can test it with Reminders. So now you can see it'll actually add it as a reminder. So and it's formatted nicely. We have calories, protein, carbs, and fat, meals one logged today. So I mean, if you had like Facebook or something like that installed, then you could share it through that. So that's the Share API.

And now I want to use the Clipboard API from Expo. So we need to install this package here, `expo-clipboard`.

```bash
npx expo install expo-clipboard
```

So I'm going to copy this. And we're using `npx expo install`. So let's go ahead and install that. And then what we're going to do is create a copy button component. So we're going to copy this code here under number 51.

```tsx
// components/CopyButton.tsx
import { TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/global';
import { Meal } from '../storage/meals';

type CopyButtonProps = {
  meals: Meal[];
};

export default function CopyButton({ meals }: CopyButtonProps) {
  const handleCopy = async () => {
    const totals = meals.reduce(
      (acc, meal) => {
        acc.calories += meal.calories;
        acc.protein += meal.protein;
        acc.carbs += meal.carbs;
        acc.fat += meal.fat;
        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );

    const summary = `Macro Zone Daily Summary\n\nCalories: ${totals.calories}\nProtein: ${totals.protein}g\nCarbs: ${totals.carbs}g\nFat: ${totals.fat}g\n\nMeals logged today: ${meals.length}`;

    await Clipboard.setStringAsync(summary);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert('Copied!', 'Macro summary copied to clipboard.');
  };

  return (
    <TouchableOpacity style={styles.button} onPress={handleCopy}>
      <Ionicons name="copy-outline" size={20} color={colors.primary} />
      <Text style={styles.text}>Copy Summary</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  text: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '500',
  },
});
```

And then we're going to go to components and create a new `CopyButton.tsx`. Paste that in. And this is very similar to how the share works. I'm also bringing in haptics so that when we copy, it'll make the phone vibrate. But yeah, we're bringing in `Clipboard` from `expo-clipboard`. We have a handler here called `handleCopy` which will run when our `TouchableOpacity` is clicked. And that `TouchableOpacity` wraps an icon and a "Copy Summary" text. All right. And then when that happens, same thing. It's going to use `reduce`. We could actually put that into like a utility if we wanted because it's the same thing we did in share. And then we create the summary here with all the values, the totals. Then we call the Clipboard API. So `Clipboard.setStringAsync` and then pass in the summary. So that's what'll be copied. Then we fire off our haptics and then we fire off the alert. So very simple.

Now the copy button, I want to put that in the `index.tsx` and I'm going to put it right under macro grid. So let's say `CopyButton`. Actually we want to—I don't want to do that. Want to do `CopyButton` and yeah we want to make sure we pass in meals and then we want to import that.

```tsx
// app/(tabs)/index.tsx
// ...
import CopyButton from '../../components/CopyButton';

// ...
<CopyButton meals={meals} />
// ...
```

Okay. So save and then let's check it out. So we got "Copy Summary". I'll click that. It says "Macro summary copied to clipboard." And we can test that out. I'll just open up an empty text file here and paste. And you can see it's formatted nicely just like it was in the share app or share API.

All right. So that's that. And there's a ton of little packages like this you can install and use. So the next one is for notifications. Now there is, I think yeah, there's an issue if you're using Expo Go. It says as of SDK53, it won't work in Expo Go, but it will work on the simulator. It will work when you build it out for iOS or Android. So this is going to be the Expo Notifications package.

```bash
npx expo install expo-notifications
```

So let's copy that and install it. And what we're going to do is create a utility that has the functions to schedule a reminder, to request permissions, and to cancel the reminders. So I'm going to copy this right here, this code in number 52.

```ts
// utils/notifications.ts
import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export const requestPermissions = async () => {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
};

export const scheduleMealReminders = async () => {
  await Notifications.cancelAllScheduledNotificationsAsync();

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Macro Zone',
      body: "Don't forget to log your lunch! 🍽️",
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: 12,
      minute: 0,
    },
  });

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Macro Zone',
      body: "Time to log your dinner! 🍽️",
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: 18,
      minute: 0,
    },
  });
};

export const cancelMealReminders = async () => {
  await Notifications.cancelAllScheduledNotificationsAsync();
};
```

And we're going to create a file in `utils/notifications.ts`. So in `source`, not in the app folder, just right in `source`, we're going to create `utils` as a folder. And then we're going to create a file and call that `notifications.ts` and we'll paste that in.

All right. So bringing in `Notifications` here, we call `setNotificationHandler` and that takes in a function where we can set `shouldShowAlert`, `shouldPlaySound`, `shouldSetBadge`. So these are different values you have. Now here we have our `requestPermissions`. So we have to call this `Notifications.requestPermissionsAsync`. And then here we have our `scheduleMealReminders`. So this is where you set the time that you want the reminders to fire off. And we do this with `scheduleNotificationAsync`. That's the method name. And that takes in `content` which is what you want to show in your reminder: a title and a body. Here it says "Macro Zone" and "Don't forget to log your lunch!". And then the trigger, we pass in a type which is going to be daily. So `SchedulableTriggerInputTypes.DAILY`. And then the time. So here I'm just putting hour 12. So this is going to fire off at noon time. And then we have another one set here for hour 18. So that's going to set off for dinner. And it's going to say "Time to log your dinner!". There's no breakfast, but if you wanted to add that, you could. And then we just have a `cancelMealReminders` where it's going to call this `Notifications.cancelAllScheduledNotificationsAsync`. So basically we'll have a switch, a toggle, when it's off it'll call this, and when we turn it on it'll schedule.

Okay. So let's save that. And then we want to use that in a component called reminder toggle. So let's copy this one.

```tsx
// components/ReminderToggle.tsx
import { useState, useEffect } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from '../styles/global';
import {
  requestPermissions,
  scheduleMealReminders,
  cancelMealReminders,
} from '../utils/notifications';

const REMINDERS_KEY = 'reminders_enabled';

export default function ReminderToggle() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const load = async () => {
      const value = await AsyncStorage.getItem(REMINDERS_KEY);
      setEnabled(value === 'true');
    };
    load();
  }, []);

  const toggle = async () => {
    const newValue = !enabled;
    setEnabled(newValue);
    await AsyncStorage.setItem(REMINDERS_KEY, String(newValue));

    if (newValue) {
      const granted = await requestPermissions();
      if (granted) {
        await scheduleMealReminders();
      } else {
        setEnabled(false);
        await AsyncStorage.setItem(REMINDERS_KEY, 'false');
      }
    } else {
      await cancelMealReminders();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Meal Reminders</Text>
      <Switch
        value={enabled}
        onValueChange={toggle}
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor={colors.card}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
    color: colors.text,
  },
});
```

And let's go see. We're going to go into components and create a new file called `ReminderToggle.tsx`. And then we're going to paste that in. All right. So basically what we're doing here, we're actually going to save a key in `AsyncStorage` so that it remembers if we actually set it or not. And then we're bringing in those three things from the util: `cancelMealReminders`, `requestPermissions`, and `scheduleMealReminders`. We're just setting a variable of reminders key here, which I'm setting to a string of `reminders_enabled`. Then we have our function with our state, our local state, which is just if it's enabled or not, set to `false` by default. Okay. And then when we toggle, it's going to check the value. It's going to request permission and it's going to schedule the meal reminder. That's if it's toggled on. If it's toggled off, it's going to call `cancelMealReminders`. All right? And it's going to load it as soon as it loads, as soon as the screen loads. All right? And then down here, we just have our `Switch`. The value is the local state of `enabled`. `onValueChange` is going to call `toggle`. And then we also have `trackColor`. And we're just bringing in our `colors` from our global style.

All right. So let's save that. And then where we're going to put that is going to be in the index. So `(tabs)/index.tsx`. And let's put this right below `CopyButton`.

```tsx
// app/(tabs)/index.tsx
// ...
import ReminderToggle from '../../components/ReminderToggle';

// ...
<ReminderToggle />
// ...
```

We don't need to pass meals in or anything. Just simply that. Make sure you import it at the top. And then if we check it out, we see "Meal Reminders". And we can shut it off. We can turn it on. Now the reason mine was on right away is because I had already done this and I had to re-record. So it was set to `true` in the storage. Yours, I believe, will be off by default.

All right. Now I can't really test this. I mean, I could, but I don't want to go through that right now. But I'll show you. I actually installed this app on my phone, and I've been getting notifications from it. So I'll show you what they look like. Let me just make sure I have nothing else here that I don't want you guys to see. All right. So if you look at the very top, it might be backwards on the screen, but at the very top, there's two reminders: one to log my dinner and one to log my lunch. And I've been getting these daily since I created this a little while ago. But yeah, so that's all set. So we have notifications, we have copy, we have our clipboard, we have a share, we have haptics, and we're using `AsyncStorage`. So this should give you some ideas at least. You should have some ideas on some stuff that you want to create. And of course, using AI, I mean, you can build more, but I would definitely suggest learning at least understanding what we've done here before you get into any AI development.

But let's close this stuff up. And yeah, I think that's pretty much it. Now I do want to go over some of the EAS stuff. So we'll do that next. So when it comes to actually testing on a physical device and publishing and submitting to app stores, there's a few ways to do this. The easiest way in my opinion is to go through the Expo Application Services, or EAS. So basically we already connected our project when we installed the EAS CLI and we ran `eas init` and we added that ID. So that's already created. So now what you can do is run `eas build --platform all` (or `--platform ios` or `--platform android`). You don't even need `npx` if you installed it globally.

Now to publish an iOS project, you do need an Apple Developer Account that's enrolled, which I believe is $99. I paid that and enrolled many years ago, but for some reason it's not coming up as enrolled. So I actually couldn't build for my iPhone. I did get it on my phone through Xcode because you can do that. But if you actually want to publish it, you do need a developer account. And for Android, you don't need to pay anything. You can build it out for Android. And basically, it'll give you a file. It should give you an `.aab` file, which is the file type to submit to the Play Store. If you want an `.apk` file, which can be directly installed on your device, you just need to edit your `eas.json` and add this here.

```json
{
  "build": {
    "preview": {
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "autoIncrement": true
    }
  }
}
```

So I'm going to grab that and jump over to you can see I actually tried my Apple Developer Account, but it wasn't working. So let me just clear that up. And in `eas.json` right here. So build and—yeah. So I'm going to just replace that. Wait, is that right? Oh, get an extra curly brace there. Okay. So I got `build` and `preview`, `distribution: internal`, `android`, `buildType: apk`, `production`, `autoIncrement: true`. So this will allow me to create an APK file.

So what I'm going to do now is run this command here:

```bash
eas build --platform android --profile preview
```

You have preview, you have development, and you have production. So let's try this out. Okay. So uploaded to EAS. You can see the logs here if you want. My build's been queued. Now if I go back to `expo.dev`, you can actually see my build right here. Recent activity Android. This is the one that's going on now. Android internal distribution build. But before I actually ran it as an AAB file and that's the Android Play Store build. So you can easily just submit to the Play Store and you can use a command—you can use `eas submit` to do that. So Android makes things much easier than Apple does in my opinion.

But yeah, this can take a while, but what I'll end up with is an APK file that I could actually install on a physical device. All right guys, so this has completed. It took quite a while. It took like 10 minutes or so. And it says "Install and run the Android build on the emulator." So not only did it create my APK file, but I can actually run it on the emulator. So I'll say yes to that. Okay. So it successfully downloaded and now it shows that I have a Pixel 9 emulator. So we'll go ahead and open that. So this is no longer running. This is no longer running an Expo server, a development server. It's an actual APK. And that splash screen that we just saw, you can change that easily. So yeah, here's the application running. Let's go ahead and add a meal. Say test, 400, 12, whatever. It doesn't really matter. Meal added successfully. There it is. Okay. If I wanted to share it, I could choose. Oh, there's no recommended people to share with. Sharing text. I haven't used an Android device in a while, so I'm not exactly sure what does what as far as the apps. If I want to copy it. So now it's copied. If I want to enable meal reminders, allow notifications. All meals. Could clear all. Awesome.

So this is our actual app running basically not in production but it's a production file, right. So in `expo.dev` we can click on let's see, and again this is the distribution build because I used the preview profile earlier. I did use production, so I do also have that ready, but you can see the logs that went through. Now if you wanted to, you could set up a workflow as well within Expo, which is basically just CI/CD. It's you can just push to GitHub and it'll go ahead and it'll update the app. It'll update the app in production. It will submit it to the app store or update in the app store. So you could set that up as well. So Expo makes everything pretty easy—much easier than it was years ago.

But hopefully this gives you some insight on creating mobile apps with React Native. I would suggest taking what you learned here and applying it to your own projects and see what you can come up with. And in my opinion, if you understand everything in this video, then you can also use AI to assist in development. But that's it guys. As always, thanks for watching and I'll see you.
