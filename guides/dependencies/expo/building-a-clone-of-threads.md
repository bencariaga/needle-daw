# Building A Clone of Threads

## Introduction with React Native, Expo, and Gluestack

Hey everyone, what is up? Welcome to this new series on how to build Threads from scratch. Let's get right into it. We're going to see what we're going to build.

When we first go into the login screen, we're going to use a text verification. Right now, if you put in a test number, but if you were to put in your phone number, you'll get a text message with a code to enter in automatically. If you don't already have a user in this system, it'll ask you to go create a username. If you already have a user, then you'll be logged in.

Let's test it out. We're going to click next and put in our verification code, and then it automatically logs us in. It's a pretty quick two-step process. We're going to use Twilio Verify for that, and we're also going to use Supabase to integrate Twilio Verify to create that user. With the whole application, we're going to use React Native and Expo.

Once we do log in, we can see it looks and feels exactly like Threads. We go around, we could scroll, we could like photos, we could friend people, so we're going to follow people. We can retweet things—or whatever they call them, the Threads—we could send it to friends. We can comment. This one has a comment, so we can see all the comments. We can reply, put "hello," and we can post. Now that's a comment, we're going to go back, and now we can see that post has two comments.

We could also search by tags, by users, by places. If we click on here, we can create a post. We're going to have access to our photo library. We can add access to our camera itself and can see my coffee. We can add GIFs, so we're going to integrate with the GIPHY API. We can do voice notes. We can do hashtags. We can tag people. We could do places. We can add a GIF real quick—good morning—and we can go see our post and we can like our own post. We can go ahead, if we want, we can delete our own post.

Let's see what else we got. If we go home, we can see all of our recent—the ones we just commented on, the post we just put—we could see the places we've been since we put a place on here, we could see everything that we've liked. We can do settings, we can sign out. Let's see, we could do follows, messages, mentions, repost.

We're going to do all of this throughout this whole series. We're going to use a lot of the same libraries we used on how to build TikTok with React Native, Expo, and Supabase. Gluestack UI is similar to ShadCN for the web, but this Gluestack UI is formerly Native based, and that allows us to get some of these styles up and running pretty quickly. Obviously, it's not out of the box—we have to use some of our own icons, so we're going to integrate with Lucide icons. We can integrate with React Native SVG, so if you want to use your own icons, you do that as well.

We're going to do all of this functionality through the next series. I hope you join me and see you next time. Peace.

### Code Example: Project Initialization with Expo

```bash
npx create-expo-app threads --template
cd threads
```

### Code Example: Installing Gluestack UI

```bash
npx gluestack-ui@latest init
```

### Code Example: Basic App Structure with Gluestack Components

```javascript
import { GluestackUIProvider } from '@gluestack-ui/themed';
import { config } from './gluestack-ui.config';
import { Box, Text, HStack, VStack } from '@gluestack-ui/themed';

export default function App() {
  return (
    <GluestackUIProvider config={config}>
      <Box flex={1} justifyContent="center" alignItems="center">
        <VStack space="md">
          <Text size="2xl" fontWeight="bold">
            Threads Clone
          </Text>
          <HStack space="sm">
            <Text>Login</Text>
            <Text>Sign Up</Text>
          </HStack>
        </VStack>
      </Box>
    </GluestackUIProvider>
  );
}
```

---

## React Native Expo + Gluestack Setup: Build a Threads Clone | Episode 1

Welcome to episode one of how to build Threads from scratch. First, we're going to get started the same way we're going to use a regular Expo app, and then we're also going to install Gluestack.

This is going to be a new UI framework that we're going to use. Gluestack is actually built on top of NativeWind, which is built on top of Tailwind, and it's very similar to ShadCN for the website of things. Basically, it's ShadCN for React Native—and not even just React Native, because if you were to build this for both web and native, there are breakpoints that it would work on a web page as well. You could technically use React Native and Gluestack to build for mobile first and then it would also work on web as well.

For this one, we're just going to do an app. There are a lot of specific things that you have to get used to. Instead of just views and text boxes—or text components—they use these things called boxes. HStack and VStack are the two most popular ones. H is just a horizontal view. Let's say if we were to put a view component with a class name of `flex-row` and `justify-between`, this is basically the same thing, but instead of that, we could just do `HStack`.

It has a lot of cool features that are already styled out of the box, specifically modals—these are pretty cool. So these all work in mobile. Portals—we don't use portal, but in our tutorial we do use a popover, we use a modal, and a drawer. There's a side drawer and a bottom drawer. I really like this one too. In the past, I've used a different library called Gorhom Bottom Sheet Modal, and they actually have this as an alpha feature and they use the same library, Gorhom Bottom Sheet. But the action sheets are a lot more straightforward and a lot simpler. Of course, you don't have the same flexibility as you do with Gorhom, but it has a lot of cool components right out of the box that look nice.

We're going to use this to get started. Let's first go over to Expo, let's install our project. We'll copy and paste it and we're going to call it `threads`, and we're going to let that install. Once we go back to Gluestack, we want to see how we get this installed. In Gluestack, once you do `npx gluestack-ui@latest init`, this will install Tailwind for you and install NativeWind for you. It'll also do all the setup with the Metro config and everything.

We're going to `cd` into `threads`, and we have our app. We have our default components. Let's get this up and running: `npx expo start -c`. The `-c` is just a habit of mine—it's clearing the cache, but there's nothing cached right now, so you don't really have to do that.

Before we do Gluestack, we're going to remove a lot of the default code. Right now we have the same Expo template with this bottom bar, so we're just going to delete everything that we don't need. We'll keep the same `tabs` layout, but we don't need all of this code. HTML layout—we're going to keep all this. Let's just remove Explorer and then go to layout and remove Explorers there as well. Assets we'll keep for now. Components—I'm actually going to delete this whole folder, and you'll see why in a second, because Gluestack will actually install it for you and it'll install a bunch of components.

Constants colors—I'll leave that for now, whatever. Going to remove all the hooks and font can stay the same. Hooks use color scheme—no, we're not going to do that. Gluestack also has its own color scheme format, so we don't definitely don't need this. Color focused—let's see. Use color scheme—I don't think we need theme provider either. Make this simple, super simple. Themed text—I forgot it uses all this in here. We're just going to replace it with a `View` and `Text` in React Native.

Index—we're just going to remove all of this. So we don't have Tailwind installed yet or NativeWind installed yet, so we can't use class names. I'm just going to keep all of this with regular styles. Okay, so we have icons, Expo Vector Icons built in. That works anyway. Let's reload.

Now we just have a plain home layout, plain home screen, plain regular layout. We didn't touch HTML, not found. Assets will update later. Constants—these aren't being used anywhere, but I'll just delete the file. Hooks—nothing, no modules. So now we have a plain app. We have Threads. All we have is Expo Router.

Next step we're going to do is actually add Gluestack. Let's have a plain Expo project. If you download the code, you'll have access to each branch that I create, so let's do `git checkout -b setup`. We have `npx gluestack-ui@latest init`, and I wanted to remove everything first because you'll see everything that gets added from Gluestack.

It shows you all the files that it's going to modify—Babel, Metro. It's going to add a Tailwind config and global CSS. Click yes. That's why you want to make sure you save what you're working on before, because it does make a lot of changes.

Everything green is what it added. It has this Tailwind config. In the TikTok tutorial, we had to add this ourselves. Basically, it added a bunch of custom styles. Before this, you're using Tailwind or NativeWind in everything in the app folder, everything components folder. If you create a new folder, you have to make sure you put it in there. This theme is overwriting what comes default into Tailwind already, so you can customize—you could add to this if you'd like. But Gluestack has its own custom add-ons.

We have NativeWind, so this file is added so that once you type in class names, without this `nativewind-env.d.ts` file, it will complain to you. Metro config is just bundling the package with this global CSS. Global CSS—if you've ever done a web project with Tailwind before, it's the same exact thing. It's importing the base styles from Tailwind, the base components and utilities, and then integrating that into the whole build itself. Then `gluestack-ui.config` is for Gluestack and then components.

Right now we only have `components/ui/gluestack-ui-provider`. This is the very basic part. We don't actually have any of the actual Gluestack components yet. What you can do is add each one individually. Right now, `npx gluestack-ui@latest add box`. Let's show what that looks like. I don't want to add a box—I'm going to do `HStack` actually. If we do that, we can see it's already cloned and then it'll add to your components folder.

Now we have access to this `HStack`. If we go to import `HStack` from `components/ui/hstack`, this is kind of cool because you can actually modify this if you want. It's not like pulling in from a hosted repo; it actually pulls in the files itself, which has its positives and negatives. But I kind of like it because you can see where it's pulling in from—it's not just pulling in from the magic cloud. If you want to add some of your own components, you can do that yourself as well.

If we do `HStack`, we don't have access to a button yet. So let's just do two texts and remove that one test. Let's remove this styling because this actually does the same thing. We could just wrap the whole thing in an `HStack` and do `SafeAreaView`—which you can also import from Gluestack.

HStack—maybe because I need to import text. This is the part that's a little confusing about Gluestack, because sometimes if you rely on AI and Cursor a little too much, it'll import from the wrong area. Let's see if I need to reset. Oh yeah, detected a change with Babel config. That's probably what it was—I installed the library and didn't actually rebuild, so it didn't have any of the Tailwind components or NativeWind components in it.

I think if I just do text and use that instead, it still does the same thing. Okay, that's what it was—not that it needed to be in a specific Gluestack text component, but that no Tailwind was actually being imported because we didn't rebuild.

You can do that for each component, importing each one individually. But if you go back to the documentation, there's actually a lot here. What I'm going to do is just add all of them. If you want, you can come back later and delete each one individually. This is the good part—you can see what's actually being called and you can manually delete it if you really want to.

Let's do `npx gluestack-ui@latest add --all`. Few components already exist. See how instead of adding a specific component, you could just do `--all`. Instead of like going back and forth and adding what you want, you can see I'm glad to have that folder open actually because you could see right away it has a bunch of stuff—accordion, action sheet, alert—all the things that you would need.

There you go. That's our project set up. We have a very basic starter for any type of project because we have Gluestack, which installs NativeWind, which installs Tailwind. We have access to all of those components. We installed all the components itself. We cleaned up the files.

We're going to commit those changes—`git commit -m "add gluestack"`. That's going to be lesson number one. I'm going to try and keep these a little bit shorter and to the point. This is our app.

In the next video, we're going to start adding Supabase and our login method. We're going to add that phone authentication feature from Supabase into our application. Hope you join, click subscribe, click that notification bell. We'll release episodes every week and you'll get notified once a new episode goes live. Hope you're joining!

### Code Example: Gluestack Initialization Commands

```bash
## Initialize a new Expo project
npx create-expo-app threads --template

## Navigate to project directory
cd threads

## Initialize Gluestack UI
npx gluestack-ui@latest init

## Add all Gluestack components at once
npx gluestack-ui@latest add --all

## Add specific components individually
npx gluestack-ui@latest add hstack
npx gluestack-ui@latest add vstack
npx gluestack-ui@latest add button
npx gluestack-ui@latest add avatar
```

### Code Example: Basic App Layout with Gluestack Components

```javascript
import { GluestackUIProvider } from '@gluestack-ui/themed';
import { config } from './gluestack-ui.config';
import { SafeAreaView, HStack, VStack, Text, Box } from '@gluestack-ui/themed';

export default function App() {
  return (
    <GluestackUIProvider config={config}>
      <SafeAreaView style={{ flex: 1 }}>
        <Box flex={1} bg="$white">
          <VStack space="md" p="$4">
            <HStack space="sm" justifyContent="space-between">
              <Text size="xl" fontWeight="bold">Threads</Text>
              <Text>Settings</Text>
            </HStack>
            <Box>
              <Text>Welcome to Threads Clone</Text>
            </Box>
          </VStack>
        </Box>
      </SafeAreaView>
    </GluestackUIProvider>
  );
}
```

---

## React Native + Supabase: Add Routes & Backend Setup | Episode 2

Okay, for our next episode number two, after our Expo setup, we're going to add some default pages so that we can have a scaffolding of what our app is going to look like with all the routes that we need, and then also hook up Supabase and create a new Supabase instance.

First, I want to go over to our layout—our main layout file in the folder `app` and `_layout`—just to point out that Gluestack actually added another thing in here which I was going to mention but I kind of forgot. This Gluestack UI provider is required, so this has to wrap your entire app for Gluestack components to work as well. This is the same thing we're going to do for a couple different things—let's say a global state provider or an auth provider is going to go in this. Anything that you want to be accessible globally will have to be on this main page and accessible to all of the child pages.

First, what we're going to do is create a new folder called `screens`. What we're going to do is keep this `app` folder as clean as possible with Expo Router. It does take a little while to get used to the fact that a file corresponds directly to a route. Right now we have a couple routes and basically only one route. Instead of putting code in here and importing everything in here, we're going to have a corresponding `screens` folder for every single page that we have.

We're going to create a new folder inside `screens`, we're going to call it `home`, and then in `home` we're going to create a new file called `index.tsx`. We're going to export default, and then in here instead of this, we're going to import `Home` and let's make this even cleaner. We're going to have the same exact look on the right-hand side.

Let me open up Threads actually to remember what all the pages are. We have our first home tab, and then we're going to add a few others in here. We're going to have `search.tsx`, and then we're going to do `new folder search`, `new file index.tsx`. I'm going to do a lot of copy and pasting right now.

Then we have `post`, `activity`. Okay, now we have all of our files for the bottom tab, but you can see it's not showing up because we didn't define them in our layout folder or sub-layout folder. Remember, there's two different layout folders—this is the main one and we have our defined tabs. In that, we have this bottom tab bar.

Instead of using Ionicons, I actually want to add icons. We're going to do `npm install lucide-react-native`. Then we're going to import `Home` from `lucide-react-native`. Let's see, I'm going to have to reset—remember to restart every single time you add a new library or else the change isn't going to take effect.

Okay, we don't want to have a title, just want to have a blank, just the icon itself. Let's take `title` and keep it blank. There you go. Okay, so now we have home, title search. Search, post. For some reason my emulator has been very slow lately. At first I thought it was activity—let's do `Heart`. At first I thought Gluestack was actually making my emulator super slow, but it turns out I don't really know why it's really slow, but it doesn't have to do with Gluestack which is a good thing.

Okay, so now we have our pages and we can see it changes at the top left-hand side—activity, profile, post, search, home. Let's clean up home a little bit. There you go. We also want to instead of having this as just a tab, we want to have it as a modal. The way we do that is with a listener. Let's click on it—the beautiful thing about TypeScript—I have the right key name but I just put it in the wrong spot. So on `tabPress`, `console.log(e)`. We could kind of hijack this event to push out a different page. You can't have a modal inside the tab view directly, so we can't define like "okay this tab screen we wanted to have the modal functionality," we have to put a separate page inside of this. We're going to do `router.push('post')`—that doesn't currently exist. So let's import `router` as well and then import it.

Then if we go here, `post` is actually actually post does exist, but it's just pushing to itself. We're going to actually rename this `empty`. I mean you could rename it whatever you want—put it `empty` and then create a new `post` file out here with this part empty. What do we want to put in empty? Just `null` actually. This is going to be exactly what it sounds like—an empty route.

Okay, so there we go. It doesn't have the action we want just yet. There's another action we want yet, but we also didn't define it, so we have to define our new screen here. Here's the difference—we want to do `presentation: 'modal'`.

Let's try this one more time. Search, home. There we go. I don't know why it's so slow.

Next thing we're going to do is set up our Supabase account. We're going to use Supabase basically for everything. Just like I did in the TikTok one, there's two reasons why I do that. I like to use the same auth provider, and then it's easy to authenticate a user and then allow them to write or read to the database. You could also authenticate with Firebase and then use Supabase of the database—you could just use Firebase altogether. The reason I like Supabase is because it's a Postgres relational database, and especially with some of these joins on posts, comments, likes, mentions, it's a million times easier to do it with a relational database than a non-relational database like Firebase.

I might do Appwrite in the future—I've heard good things about that, but I also think that's a non-relational database. Also, it's just regular Postgres, so if you really didn't want to use Supabase and you start off with Supabase, you could just migrate that database to host it wherever you want and still use Supabase for authentication, or migrate entirely off it all together. It's just very flexible. You can also host open source versions of Supabase.

We're going to use it for the phone authentication as well. First, we're going to go to Supabase. I just created a blank canvas of a project. I already have my account, and then I just create a new instance. There's nothing in here just yet—there's no tables, no authentication, no storage, nothing. You just want to create a blank one.

Once we have all that information, we want to go home. If we click "connect," this is where you can see all of your information. I have in the readme the format that you want to use, but you can see like this Postgres—this is your Supabase username and whether you're using authentication, whether you're using the database or storage—this is your username. Of course, you're going to use your password. This is the format you're going to use to connect to the database itself.

If we go to the readme, I'll have this in the course as well—I have all the files. You can see that these are the keys that I'm going to end up using. It's going to be this format: you have `https://[supabase-username].supabase.co`, you're going to have the anon key which is going to be in your account as well, and then you're going to have the database URL. It's going to have `postgres://[supabase-username]:[password]@[host].supabase.co:5432/postgres`. This might be different, but usually by default `us1`, and then there's two different ports—this is the port that they want to connect to, 5432, to be able to push up changes to the database.

We're going to end up using Prisma again to create our formatted tables. There's two different types of database URLs—there's a pooled URL and then there's an actual direct connection. We're not going to actually use Prisma ORM. If we were going to use that, there is an experimental feature with Prisma that you connect with their ORM. I tried it in the last one with TikTok—it's not quite there yet. Maybe in a future tutorial I'll use Prisma in React Native instead. I'm just going to use Supabase since we're using Supabase for everything else in tandem with TanStack Query.

There's two different URLs—one you want to push up changes when you do schema updates, and the other one that you want to connect directly to the application itself. This is the one that you want to use to push up our schema updates. We also have the keys for GIPHY and Google Maps once we get there, and then the bucket URL. We have the same file—so you can see this Supabase username is used in multiple places, and this is going to be the folder that we create for our files in the future.

First thing we're going to do is copy and paste this. A big problem a lot of people have when they're getting started with Supabase is that there's this idea of RLS—row level security—and honestly, it is very confusing at first. The reason they have row level security is so that let's say you allow one user to create a row of their user instance. You really only want to give access to that user to be able to let's say update their name, update their phone number, update information about themselves. You could lock down that row so that only that UID that gets created—only that person logged in can edit their own user profile. You can allow public access to read, and so with row level security you can restrict the people that can read it. So you just allow everyone to read it, but only allow that one person to edit it.

It's super important for security reasons. What this is doing is just giving the ability for everyone authenticated to basically do what it's saying here—`select`, `insert`, `update`, `delete` on all tables. When we add new tables, we're going to do this—this is just for testing purposes. We're going to come back and add back those row level security, but that's a big thing that people get stuck on in Supabase.

First, let's go to Supabase React Native. First thing we're going to do is just kind of copy and paste this line right here. Let's stop the application actually. Let's go through each one of those: `supabase-js`, `react-native-async-storage` which allows it to store like the user information and not call it every single time. This is a new one—`rn-ui-themed`—I'll be honest, this is the first time I've seen that one. Oh, they're just bringing in a UI library, so we don't need that because we're using Gluestack instead.

Okay, then we have `react-native-url-polyfill`. This is just basically on web—it's kind of like the same thing when you have on web you're trying to backfill and account for users using Internet Explorer 5 even though everyone's using Chrome. It's just kind of like a backfill for certain functionality. We're going to come back here and this part we're going to copy and paste.

We're going to create a new folder called `lib` and let's do `touch lib/supabase.ts`. We want some TypeScript in there. So then we're going to have these files. We want to put `EXPO_PUBLIC_` in front—that's kind of like a little Expo magic to be able to expose `process.env`. If you don't put those `EXPO_PUBLIC_SUPABASE_URL`, you won't be able to read it and you're going to be banging your head against the wall for quite a while figuring out why it's not working. The best way to do it is if you just like `console.log(process.env)` and it will show you everything that you have in your `.env` file.

We have it already. We're going to do `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`. We're going to create a client and we only want to do this once so that we're not reinstantiating an instance of Supabase every single time we call for the database. This is just adding a listener when the state changes—when you leave the app you don't want to keep refreshing Supabase.

We're not going to do sign up with email, we're not going to do sign in with password just yet because we're going to do a phone number.

Okay, so now we have Supabase installed. We have `supabase.ts` the file. We have all of our basic routes—not all of them, but main screens: we have `activity`, `home`, `post`, `profile`, `search`. Let's start running again, make sure nothing errors out. Nothing errored out, so we're good to go. We still have our files. We have this weird little bug on clicking twice—activity, profile.

One more thing—we want to add a new folder for authentication. I forgot to add those screens. We're going to do the same thing, `auth`, and we're going to need a layout file actually has to be `tsx` since it will have React in it, and then `index`. Let's do `login`—actually let's just create a folder called `auth` and then a new file called `login`. The interesting part with the phone field is like you have the same screen for login and sign up. How it works is you go to the same screen no matter if you've been there before or not. You put in your phone number, and once you get that response back from the phone number, you check Supabase to see if that user exists. If they don't already exist, we're going to push them to a username to create a username. That's technically the create an account page, even though the phone number part already creates an account for them. If they already have an account, then it just returns their user and then pushes them into the app.

Let's just do it `index`. Let's just do `auth` whatever. Copy and paste this. In here we actually want to have the same thing similar layout to here, but we want to use screens. Stack screen—that's what it's called Expo default. So we have a stack screen `index` and stack screen just going to call it `username` actually. Let's create another file—just want to be explicit and be clear what each screen is doing because it's technically sign up, but all we're doing is creating a username.

Add screens `auth/username`. Export default `Username`. I don't know why it keeps doing that—takes a little while to realize that screen exists. Maybe that's just my emulator being slow.

Okay, so we have our auth screens, and then in our main layout file the first tab right now is once we have our tabs with the bottom tab bar, we have our auth with basic index and username, we have our screens, and we have Supabase.

In the next video series, we're going to start to actually add functionality. We're going to connect to Supabase, have a user logged in. The first thing we're going to do is do the whole auth flow with the phone number and authentication through that. Hope you join, click subscribe, and that notification bell when new videos get released. You come join and build Threads from scratch. Peace.

### Code Example: Supabase Client Setup

```typescript
// lib/supabase.ts
import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL as string;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
```

### Code Example: Expo Router Layout Structure

```typescript
// app/_layout.tsx
import { GluestackUIProvider } from '@gluestack-ui/themed';
import { config } from '../gluestack-ui.config';
import { Stack } from 'expo-router';
import { AuthProvider } from '../screens/auth/AuthProvider';

export default function Layout() {
  return (
    <GluestackUIProvider config={config}>
      <AuthProvider>
        <Stack>
          <Stack.Screen name="tabs" options={{ headerShown: false }} />
          <Stack.Screen 
            name="post" 
            options={{ 
              presentation: 'modal',
              headerShown: false 
            }} 
          />
          <Stack.Screen 
            name="auth" 
            options={{ headerShown: false }} 
          />
        </Stack>
      </AuthProvider>
    </GluestackUIProvider>
  );
}
```

### Code Example: Environment Variables (.env)

```bash
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
EXPO_PUBLIC_SUPABASE_BUCKET_URL=https://your-project.supabase.co/storage/v1/object/public
EXPO_PUBLIC_GIPHY_API_KEY=your-giphy-api-key
EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=your-google-maps-api-key

## Database URL for Prisma migrations
DATABASE_URL=postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres
```

---

## React Native + Twilio Authentication with Supabase: Build a Threads Clone | Episode 3

Hey everyone, what is up? Welcome to this episode of how to build Threads from scratch. In today's episode, we're going to go over authentication and more specifically text authentication. If you go to the app, you put in your phone number, you'll get a text message with a six-digit code, and it will automatically add it into the input, and then you go log in.

This is definitely the least amount of clicks. I think it's the best way for login for mobile because you know you're going to get the phone number, you know you're going to get the message on the phone that you're on versus like a website or having to switch to an email browser or email client. The biggest downside though is that it does cost money, so every single time you send a text it does cost a couple cents. But since this is a social media app, we can create like long session time, so really we could have them use their phone number to authenticate the first time, and then maybe you could set sessions to either a week, a month, or a couple months so you don't have to keep on asking them to verify their phone number and then log in.

One thing I do really like about it with social media app is that it prevents bots. It's a lot easier to create a bot with a limited amount of emails—not everyone has a limited amount of phone numbers to use. So I also like it for that as well.

First thing we're going to do is actually go create an auth provider. I created a basic layout of a provider here. What a provider is—let's go actually to layout real quick just explain what a provider is. A provider is basically you could think of a global state object that you have access to to all the children pages. Let's use this Gluestack UI provider as an example. This is a custom one from Gluestack so that all of the child components—so all the screen stack screens here—have access to the Gluestack components whether it be a button or a text or any of the functionality, showing modal, hiding modal, whatever it may be. Every child item has access to that.

We want to create our own provider so that when someone logs in, we have access to that user throughout the app. When they like a post, we know who's liking it—we can use that user ID. If they're posting, if they're commenting, if they're reposting, you don't have to call Supabase auth every single time to get that user information and to make sure they're still logged in.

To do that, we're going to create an auth provider and we're going to put it in our layout. Right now our auth provider doesn't do anything. Let's go back here—I put the structure of a very basic provider. We have importing React, we're creating a context from this auth provider, and then we could `useContext` and turn this into a function so that we could use this just like a hook in any of our sub pages.

As an example, we could just do `const { setUser } = useContext(AuthContext)`. Just like a regular React state, and then pass in `user` and `setUser`. We have to define it here as well, so `user`—it's just going to be an empty object and a function that doesn't really do anything just yet. Let's do that.

Then we're going to go into our auth page and we're going to import it. So `const { user, setUser } = useAuth()`. Let's say `React.useEffect` on load—we need to import React—on load we want to set the user to `John Doe`, and then we want to display that `Hello user`. Do an optional here because we don't have default state yet. This is going to be empty on load, and if we reload it doesn't show. Of course not—make sure everything's saved, we're passing down user.

Oh, there's actually one more thing we want to do as well—we want to set `initialRouteName` as an auth route so we make sure it always gets loaded. Right now it's random. Okay, so now we have "Hello John Doe," but we want to replace this function because this is not really what we want to do. We want to replace it with a sign-in function. Let's remove that and let's create `handleSignIn`.

We're going to put in an input. This is going to be the first page where they put in their phone number and we send the text verification. What we want to do is input—and notice it's yelling at us. Typically a component would look like this, and `phone` doesn't exist. It shows the actual component, but if I try to click on it, I can't type anything. That's because this is importing from Gluestack and not just React Native, and Gluestack has a different format.

If we go to the Gluestack documentation—I kind of just always had this up when I started working with Gluestack—we can see we have a regular input but then inside of that we have an input field. That's what we actually need. We need to wrap our input in an input field, or we need to wrap our input field in an input. We also need to import it. Let's do the same: `value={phone} onChangeText={setPhone}`. Reload, and now we can type in.

Keep in mind that it does take some getting used to at first, the Gluestack formatting, because it is named the same way you would name components from React Native. Even Cursor or GitHub Copilot doesn't always know how to import. Let's say it's suggesting `Button` on press `handleSignIn`—this would typically be right, so now trying to import from React Native and we're getting an error. Why are we getting an error? "Title prop must be a string"—that's because it's a React Native component. But let's say we do `import Button from '@gluestack-ui/themed'`—you're going to get this message that isn't really clear. I did this at first and I was a little confused because it's yelling at you "text strings must be rendered within a text component," and then it's saying "load async—there's something wrong with your font hook," and that's not actually the issue.

If we go back to Gluestack and we put in `Button`, it's the same thing. We have a button component that looks just like a React Native component, but inside we have `ButtonText`. If we were to just put in this `ButtonText` here and put "Sign In" and then import it, then it works just fine. Just keep that in mind.

If we log—let's say whatever we put in here—sign in. But we want to make sure we want to change this input. If you do `Command + K`, it'll show the keyboard, but then if you type on your computer it'll disappear the keyboard. To get it back, press `Command + K`. See how it's a regular alphabetic keyboard? We want to change it to `keyboardType="phone-pad"`. If we do that again, now the phone pad comes up. We also want to do `secureTextEntry={true}` for the phone number.

Okay, so now we have our phone number. Handle sign in—set user—that's not what we want just yet. Setting user isn't even going to be used here at all. What we want to do now is we want to enable the text verification in Supabase. The way you do that is if you go here, you go to authentication, auth providers. On default, email will be enabled. I just disabled that because we're not using that. You want to enable the phone, and then if you click SMS provider, there's a bunch of options—Twilio, MessageBird, TextLocal, and Twilio Verify.

In this case, we just want to use Twilio Verify because we're not going to be sending regular Twilio—typically used for sending marketing messages or anything. We just want to verify that this person has this phone number. The way you could do that is creating an account with Verify API, and they'll give you actually $15 for free of verification code sends. All you have to do is verify your phone number, and it's a good way to test.

Another way to test is we could just put in a test phone number and OTP. Here we put `+15555555555` equals and then this is the OTP code `123456`. This is valid until November 29th, so we could use that actually for right now.

What we want to do is go to the documentation and we want to do sign in with OTP. I figured OTP—sign in with OTP. Here we have a couple different options: sign in with email, sign in with SMS OTP, and sign in with WhatsApp OTP. I'm curious if signing with WhatsApp OTP actually needs the same SMS verification payment as regular SMS because it is two different options—it's an app instead. But anyway, we're going to use sign in with SMS OTP.

All it does is `supabase.auth.signInWithOtp`. We're going to copy and paste this and put it here. Turn this into an async function, import Supabase. All we're going to do is log the response. Instead of `phone: '13334445555'`, we're going to do `phone: phoneNumber`. Remember we need the country code for this, so this is just US country code and then the phone number that we're going to input.

On input change, we're going to change the local state, and then we're going to pass that into `signInWithOtp`. We're going to log that response. 555-555-5555, click sign in. We have `555`, `message_id: 'test-otp'`, `session: null`. The session is null, and then also the error is null. So we don't have the information we need—we have no user, we have no session, but there's also no error. That's because we're not actually signed in yet. This is just sending the text message. We still need to verify that code—the `123456` that we set here—to verify that this number exists.

What we need to do is let's search "verify." Yeah, there we go. This one worked this time—verify sign up one-time password, verify SMS one-time password, and then verify email OTP. So we want to do verify SMS one-time password. If there's no error, we want to import `useRouter` and then create `router`. Remember it has the brackets. Auto-complete is pretty great sometimes, but then sometimes it also doesn't know where it's going. It should have found that this needs the brackets.

It does find the right page—or actually doesn't find the right page, but just find the next page that exists. We have the username page. How the flow goes is this first page `index` is putting in the phone number. The next one needs to be a verify page which doesn't exist yet, where you put in the code `123456`. If that user already exists, it'll just push him to the main page. If they don't exist, then to create a username.

That's actually going to be the next video, because the username doesn't exist on a native Supabase user, so we're going to create a new table. That's going to be the next one. But for right now, we want to add a new page called `verify.tsx`. Let's just copy and paste this, import React. It's pretty ugly right now, but for now we're just going to copy the same inputs, then ButtonText—actually let's just do text so we know that's just the right page.

We want to do `token`, `setToken`, replace this `handleVerify`, and then we want to create another function to verify the token. Let's test this out without sending another code. If error, we're logging the phone number. If there's no error, then push to verify. There we go. It's TypeScript yelling at us because that page doesn't exist here yet. Do `verify.tsx`—copy and paste this and rename verify. If we go back, it shouldn't be yelling at us anymore.

So that goes to verify. This page—once we get to this page, we need to be able to handle a token, but we also need the phone number. We don't have the phone number in global state, or we could just pass it as a param. We could do `pathname: '/auth/verify', params: { phone: phoneNumber }`. Pass in the phone number that we just used. We want to make sure we have that country code because that's going to be the full phone number.

On verify, we could do `const { phone } = useLocalSearchParams()`. So we have the token inputs, we have the phone number, and then we need to verify. Copy and paste this verify function into here. We need to import Supabase, and `phoneNumber` as a string, and then pass in the token that we're going to push in. This one we want to do `console.log(data, error)`.

Let's try this. Okay, so now we're on index page. We put in our phone number `555-555-5555`—sign in. There's no error and it goes to the verify page. This weird form adding is probably because I needed to restart. Oh nope, it's because I didn't define it: `Stack.Screen name="verify"`.

Let's try this again. 555-555-5555, sign in. There we go, that page worked that time. So we're on the verify page. We should have the phone number passed in through params, and then we need to put in the token of `123456`. Click verify, and there we go. So we could see now this session has an access token, which we're going to use to call other Supabase functionality.

What we could do after this is in the next episode, we want to actually check to see if this person also has a row in the users table—which doesn't quite exist yet. If they don't, then we want to push them to the username page to create that row with this new information. All we really need is we don't even need to store the phone number—we're just using it for verification purposes. All we need is the username, because that's how they respond to messages.

We have all the function we have right now. We have login—`signInWithOtp`, `router.push`, and all this. We probably want to pass this into our auth provider. Let's say they were to sign in—they already have a user. We also want to create more functionality to save that user up here instead of just going through the steps to sign in. That's what we're going to do in the next episode—we're going to pass this sign-up information once we actually have a user object and a user table. We're going to save that into auth provider so that we can then use it throughout the app.

Hope you join me for the next episode. Peace.

### Code Example: Auth Provider Setup

```typescript
// screens/auth/AuthProvider.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Session } from '@supabase/supabase-js';

interface AuthContextType {
  user: any;
  setUser: (user: any) => void;
  session: Session | null;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  setUser: () => {},
  session: null,
  signOut: async () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<any>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, session, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
```

### Code Example: Phone Authentication Sign-In

```typescript
// screens/auth/index.tsx
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { VStack, Input, InputField, Button, ButtonText } from '@gluestack-ui/themed';
import { supabase } from '../../lib/supabase';

export default function LoginScreen() {
  const [phone, setPhone] = useState('');
  const router = useRouter();

  const handleSignIn = async () => {
    const { data, error } = await supabase.auth.signInWithOtp({
      phone: phone,
    });

    if (error) {
      console.error(error);
      return;
    }

    router.push({
      pathname: '/auth/verify',
      params: { phone },
    });
  };

  return (
    <VStack space="md" p="$4" flex={1} justifyContent="center">
      <Input>
        <InputField
          placeholder="Phone Number"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
      </Input>
      <Button onPress={handleSignIn}>
        <ButtonText>Sign In</ButtonText>
      </Button>
    </VStack>
  );
}
```

### Code Example: OTP Verification Screen

```typescript
// screens/auth/verify.tsx
import { useState } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { VStack, Input, InputField, Button, ButtonText } from '@gluestack-ui/themed';
import { supabase } from '../../lib/supabase';

export default function VerifyScreen() {
  const [token, setToken] = useState('');
  const { phone } = useLocalSearchParams<{ phone: string }>();
  const router = useRouter();

  const handleVerify = async () => {
    const { data, error } = await supabase.auth.verifyOtp({
      phone: phone,
      token: token,
      type: 'sms',
    });

    if (error) {
      console.error(error);
      return;
    }

    // User is now authenticated
    router.replace('/(tabs)');
  };

  return (
    <VStack space="md" p="$4" flex={1} justifyContent="center">
      <Input>
        <InputField
          placeholder="Verification Code"
          keyboardType="number-pad"
          value={token}
          onChangeText={setToken}
        />
      </Input>
      <Button onPress={handleVerify}>
        <ButtonText>Verify</ButtonText>
      </Button>
    </VStack>
  );
}
```

---

## Building a Sign-Up Flow with React Native, Expo, and Supabase | Episode 4

Hey everyone, what is up? Welcome to this episode of how to build Threads from scratch. In the previous episode, we went over text authentication through Supabase and using Twilio Verify. This one we're actually going to clean up this sign-up flow, use `KeyboardAvoidingView` to make this look a lot nicer, integrate React Native SVGs so we're going to import an actual Threads logo to make it look a little bit more legit, and then we're going to store the session token.

We'll start off with that. In the previous one, we had signed in, we put in the code, we click verify, and then we get this huge object with a session access token. There's a bunch of information in here—the provider confirmed that. What we're going to eventually do is use some of this information, but we're going to end up using our own user that we're going to create in the database, probably in the next episode.

Right now, every single time we reload the app, it forces us to go back to this sign-in screen. This is definitely not what we want, because like I said previously, it is expensive using Twilio every single time to verify. We want to extend this session token. Right now, the session token does exist, but we're not doing anything with it.

If we go back to the Supabase documentation in the login flow, they're using sign up with email and username password, but every single sign-up method has this access to `supabase.auth.getSession()` and then `onAuthStateChange`. Each one of these gets called when there's a change in the session. That would mean if they log in—there's no session, and then before they log in there's no session, then they log in then there's this session token. We can get access to this session token without having to force the user to log in every single time.

We're going to copy and paste this and we're going to put it in our auth provider. I know we created our auth provider last episode, we didn't really add much to it—it's super basic—but we're going to start adding to this as we add more variables to the user itself.

Let's fix some of these errors and then import from Supabase. Okay, so now we have our session. It's just the session script from Supabase—`getSession`, `setSession`. Let's just log in each one of these. We don't actually need to pass it down, so we're just going to call it in here. You can see as soon as I reloaded, you can see let's actually add something else here—`console.log('auth state changed')` and `getSession`. Let's reload again and we can see "auth state changed" and "getSession"—both of these are actually getting called, and they return the same exact object. We could get the session token without having to force them to log in every single time and start adding up the cost of the text.

With this session, we have it stored, so that's step one. The next thing we want to do is actually redirect the user once they do have a session, because they're logged in—we don't want to keep them on this page. What we could do is let's just create a new function. We're going to eventually create this function called `getUser`, and it's going to get a user that is in the database table that we didn't create just yet. But for right now, we're just going to create some of the logic to be able to see if that session exists and then do something about it.

If session, eventually we're going to do get the user from the database, and then this is going to set user with the user from the database, and then we want to do `router.push('/home')`. So this doesn't exist here just yet, so we want to create that. Okay, and then let's just log "getting user" and pass in the session token in here. There we go.

Okay, so we don't want to go to `/home`, we want to let's go back to the app and we want to go to `(tabs)`. Oh, there we go. Okay, so now as soon as they're already logged in, it'll go directly to the homepage. That's exactly what we want.

To test this again, we had actually put a logout button now. Let's do `const logout = async () => { await supabase.auth.signOut(); }` and then we want to do that. This one we actually do want to pass down so that we could call it probably on the profile page. We can add a basic button to the profile page. Let's go to `profile/index.tsx`, do `Button`, remember we have to add the `ButtonText`. Don't forget that part. Then we got to import `useAuth` to log out.

If we come here, we can see this logout button. On this logout button, we're going to sign out which actually clears the session token, and then push back home. Let's try that out—and there we go. Then if we reload this time, since we cleared the session token, it keeps us on the login page. Once we log in again, it'll allow us to log in and log out.

Okay, so now we have super basic functionality to log in and log out. Next thing we want to do is make this a lot prettier, because this is super ugly. What I did before—since this login flow has multiple pages—right now there's first page is entering your phone number, second page is entering OTP code, third page if you don't already have a user is create that username. You could add as many pages as you want, because every big app has a sign-up flow that kind of explains the app and makes it more clear of what the app does, and get them to do things like share their location if you need a location for something, enable notification. You can add it to this auth flow because you could track when they've first signed up versus when they sign in—you could skip all that stuff.

What I did was I created a new folder or a new file called `layout.tsx` and then let's copy and paste a super basic site. Right in this layout, we're going to pass in the children, and then we're going to wrap this whole thing. In each step, it requires a keyboard, so we're going to use the `KeyboardAvoidingView`. We're going to pass in a header as well with a logo.

First things first, let's wrap this in layout and import it. That way we could see if we do text—now that's using this layout. Actually, I want to call this `AuthLayout`—actually this is fine for now.

First thing we want to do is add an icon. Just to make it look a little cooler, I added this Threads icon SVG. We do have to add React Native SVG first. We're going to do `npm install react-native-svg`. If you've ever worked with SVGs before, it's going to look very similar, but in a regular SVG the first letter is always lowercase. This is what an actual SVG looks like, and you could see it doesn't have a color. Some of the cases are camel case with React SVG where they're not in regular SVGs, so it is a little different format. You have to import it from `react-native-svg` and then `Path`. This just converts it into a normal SVG that React Native can actually render.

Remember we installed it—let's restart our application. Let's go back to this layout. We're going to show this logo on each step, so that's going to be consistent. We're going to show the same button on the bottom on each step, and then in the middle is going to be the children. We want to put a header on top here and a footer on the bottom which has—we can pass in whatever functionality we want, but at least we have a consistent look and feel through each step.

Let's do `import ThreadsIcon from '../../assets/threads-icon'` and then import the icon. Wait for it forever to load. Let's create an `HStack`—this is from Gluestack. `HStack` stacks things horizontally, a `VStack` stacks things vertically—it's a lot more simpler. Okay, so `components/ui/hstack`—we can see oh, actually we do want to be stack. So this is a different import. There we go. In here, we want to align items center. I didn't know that actually worked—actually what I've been doing before is just doing `className="items-center"`.

We can put a size—in our Threads icon, we pass in the size. The default is 75, so you can set it to 50 if you want to make it a little smaller. Here we want to do text black and then maybe just `xl`. Yeah, that looks good. Okay, then we want to put another one below and we want to do a button. Hopefully you're getting used to this formatting with button.

Oh, wait, I'm already importing it. Why do I have two buttons? Oh, because I have this button. What we want to do is pass in `handleOnPress`—actually `onPress`—we want to do this. We're going to pass it in and remove this. Now it's yelling at us because this doesn't exist on this layout function just yet. We can pass in—we could create a new one `onPress` and pass it in. That's how we could have different functionality on each page but keep the same look and feel.

The next thing we want to do is put this button at the bottom and then use `KeyboardAvoidingView` to move the items around. You'll see what that looks like in a second. If we go to `KeyboardAvoidingView`, we have a couple components that are required—`KeyboardAvoidingView` and then `TouchableWithoutFeedback` to dismiss it. Let's just copy and paste this for now and put it inside. Let's import it from React Native. We also have to import `Platform` because Platform iOS and Android do react differently.

`styles.container` was being defined as `flex: 1`, so we just do `flex: 1`. I don't think `className` works on this. I'll try that in a second actually. Keep in mind that `className` for NativeWind doesn't actually work on all components, but we could test it out to see how it runs here. Children—okay, so we need to put a view, so let's do `VStack`. The cool thing with this is you could see that you could infinitely stack a `VStack`, `HStack` however you want things to be aligned. We're going to do `justifyBetween` and maybe it's not `flex: 1`—let's do `h-full` and then `w-full` or what is it? Height and width. Do I need that? Oh, there we go.

Okay, so now we have the layout we want. We have this header part which is basically right here, and then we have the footer part which is the button, and then we have the children. We could each page do something different. You can see like I like the animation here where you can click on the input field and it moves the button up automatically. That's what `KeyboardAvoidingView` does, and it also moves up the text field. It just has like a nice little animation to it.

Let's make this a little bit more clear—we need a text "Enter your phone number." Let's remove these items that we're not using anymore. Since layout is treating each one of these items as `justifyBetween`, we want to put this one in another `VStack`. Yes, import `VStack`. There we go. Let's indent this. Indent okay. `justifyCenter`—I don't know if I need—yeah, there we go. I don't think I need either one of these actually. But let's put `space="md"`—space you could see. Space this element has as a prop on both `VStack` and `HStack`, and for `VStack` it does space in between the text—so each one of the items. It's almost like `gap`. We're going to do `className="p-3"`. Problem with margin is it doesn't always work the way—oh, there we go. `p-3` yeah, that works.

Okay, so looks a lot nicer and it has a cool little animation. On the layout, we want this button a little bit bigger—`variant="solid"`, `size="lg"`. Yeah, that works. We don't need threads. There we go.

This layout should show on every page that we put it in. We have it on here, but we want to put it on the verify step as well. Let's import it. `handleVerify` and phone pad button—we can remove that. Remember we need to put this in my `VStack` as well. Actually, what we could do—we could just put this `VStack` in the layout if we wanted. Yeah, let's do that just to consolidate because we wanted to keep the consistency throughout. If we accidentally put `p-3` for one, `p-2` for the other, might look a little off. Instead, we could just pass it in. The whole point here is to make everything look consistent.

Next thing we want to do is actually let's copy some of this over to the username one as well, because we're going to eventually need to do that anyway. It's still going to have an input name—enter username. It's going to be a regular keyboard type, so we don't need to do that. Let's remove all of this—`setUsername`, `setUsername`. Let's create an empty function right now—`const handleUsername` and just log it.

Okay, so we got verify, username, index—all consistent look and feel. Next thing we're going to do is right now on verify, we actually only have a plain input field, but there is a library that I do want to use that will automatically take in that code from the text message input and have like the separate boxes. Instead of me trying to explain it, let's go to the library. We can see like it has the little area and it works both on iOS and Android. This is exactly what it does. This is from the Twilio account as well, so this is a good example.

Install that and then basic usage—put it in here. Remember, let's restart. It has a bunch of different things—`autoFocusOnLoad`—you could automatically input it, `codeFilled`. Let's just do `CodeField` and we'll comment out this one for now. It's going to be six digits actually. `styles.underlineCodeBase`—let's see what kind of styles they have—width, height, border color. We could just remove them for now, and we can see `onCodeChanged` and then `onCodeFilled` we can do `handleVerify`.

Let's restart—we should have our full sign-up flow. The next step after this should just be creating a username, and for that one we'll have to create a new table. We don't have any tables right now, so we're going to get into Prisma next. But let's just make sure this flow looks as we want.

Right now we click on it and nothing's happening right now because remember you have to do `Command + K`. Once we start using our keyboard, it disables the input. So we do `1 2 3 4 5 6` and then click sign up—and there we go. We have our nice verify. Although the verify is all the way at the top—why? We have layout. Okay, either way. And then the code is `1 2 3 4 5 6`—so we're going to have to style that a little bit. Border—there we go. Looks a lot nicer. Still can't see the damn input though. Text—let's do text or color black. Okay, much better. Still the same error, but we have the flow that we want.

The "Sign Up" button—we don't want that on every page, so we do have to do `onPress` and then let's do `ButtonText`. Okay, and then we have to do on here `ButtonText` "Sign In." I think we want this button to do full width too. Okay, here we go. Rounded `xl`—looking better. Okay, so there we go. We have our new layout. Let's remove some things that we're not using. We have our sign-in verify. In the next one, oh, we need this one needs a button—"Next." Enter username—let's do "Create Account." Verify needs one too. Okay, so now we have each step in the flow. We could add more pages or whatever we want because we have this layout that is flexible—passed into the children, whatever button we want with the title.

I want to do one more thing actually. Let's put a menu up here so we can go back. Let's say we never get the text message—you're kind of stuck on that page unless there's a back button. We're going to do an `HStack`—no, we'll just put back for now. We're going to copy and paste this. `ButtonText` is going to be "Back," and then `onPress` is going to be `router.back`. Oh, that's not what I want. Variant—I think variant is "link"—we do not want it full width. We want `justifyBetween`, and then let's add some more padding. Let's put here we go. Okay, we could replace these once we actually get some icons—we could replace these. If we do `555-555-5555` and then we could go back, so that's helpful. Let's just put—we don't need "Next" because we already have "Sign In," so we can do just an empty view. Yeah, okay. Awesome.

So we could definitely keep making this look nicer, but we have a good start. In the next episode, we're going to create a user table so that once we do log in, we could actually create that user, add it to the table, and then start calling some of that functionality—or add actual functionality here to set the user so that we could use that user throughout the whole app experience. Hope you join me for the next one and see you next time. Peace.

### Code Example: Auth Layout Component

```typescript
// screens/auth/_layout.tsx
import { Stack } from 'expo-router';
import { GluestackUIProvider } from '@gluestack-ui/themed';
import { config } from '../../gluestack-ui.config';
import { AuthProvider } from './AuthProvider';

export default function AuthLayout() {
  return (
    <GluestackUIProvider config={config}>
      <AuthProvider>
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="verify" options={{ headerShown: false }} />
          <Stack.Screen name="username" options={{ headerShown: false }} />
        </Stack>
      </AuthProvider>
    </GluestackUIProvider>
  );
}
```

### Code Example: OTP Code Input with React Native Code Field

```typescript
// screens/auth/verify.tsx (with CodeField)
import { useState } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { VStack, Button, ButtonText } from '@gluestack-ui/themed';
import { CodeField } from 'react-native-confirmation-code-field';
import { supabase } from '../../lib/supabase';

const CELL_COUNT = 6;

export default function VerifyScreen() {
  const [code, setCode] = useState('');
  const { phone } = useLocalSearchParams<{ phone: string }>();
  const router = useRouter();

  const handleVerify = async () => {
    const { data, error } = await supabase.auth.verifyOtp({
      phone: phone,
      token: code,
      type: 'sms',
    });

    if (error) {
      console.error(error);
      return;
    }

    router.replace('/(tabs)');
  };

  return (
    <VStack space="md" p="$4" flex={1} justifyContent="center">
      <CodeField
        value={code}
        onChangeText={setCode}
        cellCount={CELL_COUNT}
        rootStyle={{ marginTop: 20 }}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        renderCell={({ index, symbol, isFocused }) => (
          <View
            key={index}
            style={{
              width: 40,
              height: 50,
              borderWidth: 2,
              borderColor: isFocused ? '#000' : '#ccc',
              borderRadius: 8,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text style={{ fontSize: 20 }}>{symbol}</Text>
          </View>
        )}
      />
      <Button onPress={handleVerify} size="lg">
        <ButtonText>Verify</ButtonText>
      </Button>
    </VStack>
  );
}
```

---

## Building a Custom User System with React Native, Supabase & Prisma | Episode 5

Hey everyone, what is up? Welcome to this episode of how to build Threads from scratch using React Native, Expo, and Gluestack. In this episode, we're going to actually go through creating a user with a username.

In the previous episode, we did the login method. The person's logged in, we have a session token—they've created a "quote-unquote" Supabase user. But we're not going to use a Supabase user because we want to be able to add our own custom fields like an avatar, a username, or any other information we want to use. We're going to create our own user table that can work alongside the default Supabase table. That just gives us more flexibility—you can join to other tables, you could find that user—it just makes it a lot more consistent.

We have this person—they're able to log in—but they don't actually have a user yet because if we go to Supabase, we don't have any tables. If we reload, we want to add a user table here so that we can start adding information. We can go to the next step after this one. They could create an account and then they can add a username to their user object. Once we have that user object, we're going to set it and we're going to use that same object when they navigate the app—when they like an item, when they repost an item, when they post an item—we're going to use that user object.

First thing we want to do is instantiate the database instance. We're going to use Prisma to be able to manage some of the data, and we're only going to use it locally so we can see like I put it in here—`npm install prisma --save-dev`. That's because we're only going to use it to update the database and manage the schema. We're not going to use the ORM part. We're going to use just regular Supabase.

Prisma has its own version of that, but for specifically for React Native, it's still in like a native early access mode and there's a lot of extra steps. I am excited to use this once it is kind of in production mode and I can use it in another project moving forward. But for right now, we're just going to use regular old Prisma to manage our migrations and update the database.

The first thing we're going to do is `npm install prisma --save-dev`. Then we're going to initialize that database with a Postgres instance. You could use Prisma with different types of databases, so that's why it's cool—you don't have to get stuck into one kind of ecosystem. If you use Supabase and you use Prisma, maybe in the future you want to migrate off Supabase into a different database—you can do that because all your data structure is being managed with Prisma, not Supabase directly. You can run migrations with Supabase, but I think Prisma is a lot more clear—you can manage the schema and whatnot.

When we run `prisma init`, it gives us a couple steps. We could set the database URL in the `.env`, and then we run `prisma db pull`, and then we can stop right there. `prisma generate` is for the ORM—the Prisma client—and you can see it's referencing the ORM here, so we don't need to do all the steps.

Up here, I have we already added `DATABASE_URL` to our `.env` file. It's going to follow this structure: `postgresql://[supabase-username]:[password]@[host].supabase.co:5432/postgres`. The default usually is `aws-0-us1`. I just double check that. This is the big part—the port number `5432`. If we go to our Threads account, go home, click connect, the default you can see is the same format—Postgres, our username, the password—we have `us-west-1`, but we have `6543` for the port. Why do we have `5432`? That's because there's two different types of URLs. There's a connection string like a connection pooler. This is the type of URL that we want to use if we're using the ORM. Let's say we did like `prisma.user.findMany()` in our React Native app—this is the URL we want to use. This is the database URL—the pooled URL. But there's also a direct URL. You can see if I unclick this, we get a little bit of a different format—`5432` is the port—so the format is a little bit different too. You can see this `pooler`—`5432`. We want to use this one, and that allows us to do migrations.

We don't want to do the `pull`—well, actually we can do the `pull`. If it were to get stuck—so on either this `db pull` or the `db push`—"Intersect D was empty." Okay, this makes sense because we have no databases, so there's nothing for it to pull down just yet. But let's say we were to run that one or this next command of `npx prisma db push`. If it were to just like get stuck, it wouldn't error out but it doesn't actually do anything either. That means you have the wrong URL and the wrong port. You just want to double check that—pretty common error to come across.

We want to actually push up our changes, but first thing we want to do is this is the default file that it created—`prisma/schema.prisma`. We're using a Postgres database. We have this environment variable `DATABASE_URL`. If we go to readme, I added a few extra things—this `postgresql` extensions and this `uuid-ossp`. I don't actually know what that stands for, but it allows us to use a database-generated UUID string. It's just like a collection of numbers and letters with dashes—a random string for our ID instead of like the default is just a number value that increments. The first user would be ID number one, the second user would be ID number two.

What we're actually going to do is just copy and paste this and overwrite the whole thing. So this stays the same, and this is what's new here. This is how we use it—`@default(dbgenerated("gen_random_uuid()"))`. Let's go line by line. The ID is a string and it's the ID—every table has to have one ID. This main value that we're going to find things on. The `@default` is saying that when we push—let's say we were to insert a new user into the table—all we really need to pass in, since this is optional, is just like an empty object and it'll create a row. If we were to make it required—which honestly username should be required—I don't know why I had that as optional. Then we would just need to pass in the username. That's `@unique` so it couldn't have already been created already. This ID and `createdAt` will automatically get created because we're using the `@default`. This one is using `dbgenerated`—the database is generating this ID and inserting it as the ID.

We're going to pass in this username, make sure it's unique. If it's not unique—if something already exists, if someone has a username of Tim and you try to create another user name of Tim—it's just going to fail. That's what we want. Avatar is optional right now because we're not going to force them to create an avatar right on sign up. Created at is just an easy way to track your users and when things were created—`@default(now())` is also generated by the database.

How do we get these changes up to Supabase? It's this line right here: `npx prisma db push`. If we reload this—we have no database right now—but let's save these changes to our schema and run `prisma db push`. Remember if it gets stuck here, that means you have the wrong URL. You want to double check that port number.

Okay, now that we ran the command, we could see if we go back to Supabase, reload—we don't even have to reload—we can see the user table is now generated. We're actually going to run across an error with RLS disabled for right now, but we're going to see what that looks like in a second. We're not going to touch anything, but we have our table up and ready.

Now we want to actually insert into that table. If we go to our `username` file, we have this `handleUsername` function and right now we're just logging in the username. This is probably something that we want to add into our provider. Maybe do `const createUser = async (username: string) => { ... }` and then Supabase from the user table—make sure this matches—is the model name `user`, and then we insert the username. Everything else would—this ID will automatically get generated, this needs to be unique, avatar is optional with this question mark, and created at will automatically get created. We're just going to log the response.

We want to pass it down—add it to our context. We're going to pass in username as a string, and there we go. So now we should have access to `const { createUser } = useAuth()`. Once it creates a user, we're just going to log the data. Let's just make sure this works first. Let's just enter username of "Tim" and create an account. On press, typing and putting in a ButtonText of "Create Account"—`handleUsername` and it should call `createUser`. Let's click it—it's logging "Tim" here and responding with `null, null`—"something went wrong." Let's reload. Oh, here we go. Okay, so `null, null`—you would think typically when you enter into the database, if it's successful, it returns that object. But with Supabase, you have to put `.select()`.

If we were to do this again—actually let's just do two different things. First thing we're going to do is try to create a user with the same username "Tim"—it's going to yell at us "Tim already exists" because we put in this unique restraint. So let's just put "Tim2" and then this time it should log the response. There we go, so it logs the response as an array—interestingly enough. There we go—we have our avatar, created at, ID, and the username. So now we should have two users if we reload. Yep, there we go.

Okay, so now that we have the user, we want to be able to actually set the user and use that user once they log in. Here `data`—let's say `const user = data[0]`. `setUser(user)`. We want to do like if error, `return console.error(error)`. If there's an error, it'll never hit this line. If there is no error, we want to set the user.

One change I do want to make now that I'm thinking about it is we want to actually instead of having the database decide what the ID is, we want to pass in the ID from the actual user—the user from Supabase. Remember we have the session token—we have this session token—and in that token we have an ID. We want to associate the Supabase user with the database user that we just created. Instead of this ID, we want to just insert ourselves. What we're going to have to add is `id: session.user.id`. Perfect.

We want to select it and then we want to do it. So we just made changed the database already. How do we do that? We want to do `push` again. We can create a migration, but since we're making so many different changes, I just like to use `push` in the beginning because I don't need to track the change of updating a field just yet. Once you're in production, you're going to want to use migrations because you'll see in a second that if we do `push`—remember it's `--force`—if we ran this again with this change, it's going to at least warn us. Let's see what happens. Oh, I guess I could still use—let's see if we were to remove this field and then do a `push`, then it should warn us because it doesn't exist anymore. There you go. So it says when applying these changes, you're about to drop the column "username" which still contains two non-null values. If you click ignore, it'll push it, it'll overwrite it, and we can see the field is now gone.

Actually, we want that, but we want to just have the ID and then run another `db push`. I just want to be able to show you the warning that'll show you when it drops a column. Oh, here's another one—and then "added the required column username to the user without default value." Since username is required in our schema and it doesn't exist right here in this scenario, you'll see all of your data will be lost. At least it gives you pretty good warnings. If you click "Yes" this time, then it'll—if we go back to our database after this runs the migration and click reload—it'll be empty. Yes, there we go. These are some very default functions and error messages that you'll come across, so make sure you read everything—of course everything in red—it'll probably overwrite all of your data, so be careful with that.

Okay, so now we have our changes to our table. `handleUsername`—`createUser`—honestly we could just we don't even need the function `createUser`. In the auth provider, we're creating the user with the `session.user.id`. We want to add another function to `getUser`. Here `const getUser = async (userId: string) => { ... }`—we want to be able to from the user table select where the ID equals `session.user.id`. This is why we're going to replace the ID with the session ID so that we could use this functionality on `supabase.auth.getSession()`. That user—"quote-unquote" user from Supabase—has an ID that we're just going to use as our table ID as well. See we have `select` here, so it's actually going to return one item. We can pass in `data`. If we just log `data` here, it'll be the user. But we want to pass in—we don't want to create the user, but we want to be able to set the user—`setUser(data[0])`. I don't think it's an array for this one, but let's double check anyway.

We have this session and in here somewhere is the user—here we go, `session.user.id`. It might have actually already logged us in because we have all the steps. So we have `logData` and let's just log the error as well. "Permission denied for schema public"—so this is what I was talking about earlier. We were able to add into the database—insert into the database—but we don't have permission so that you can't read from the database as well. In development, when we're adding and removing, updating tables all the time, what I put in the readme was kind of just a workaround. Just think of it just as that—a workaround for now. That's because it just opens up all the tables for development to be able to just make them public.

If we were to run this one more time—you have to, the reason I put this in here is because you have to change it every single time you add a table. We're not going to add all the tables at once—we're going to keep on modifying it and it just gets annoying sometimes to be able to keep on running it. We want to come back eventually in the future. In the future, we want anyone to be able to create a user and also to be able to read a user, but you don't want anyone to be able to update a user. That user object should be unique to that person logged in. So you want to make sure those IDs of the person logged in matches the ID of the user that they're trying to update.

If we were to reload this, go to auth provider, and this time it gives us an empty array—which is not what we want either—but it's also not giving us an error, so that's progress. Let's make sure we're logging the right thing. The reason it's getting called is because of this effect—we have the session token already, so it's setting the session token and then it's getting the user. We're passing in that session token here. Honestly, we don't even need to store the session token—we can just pass it down. Actually, you know what, I'll just keep it for now. But it's passing in the `getUser` and it's passing in `session`. If there's a session, then get that session ID from the user. Let's make sure this is the right thing. Okay, that's correct. Oh, but we don't actually have a user, so that's why it's not finding anything. That would do it. So let's log out. Let's try this all over again.

Now we're going to create a user. Okay, okay, we're going to create "Tim". We're going to create account. Okay, it created our user Tim and then the ID `c44` should match the ID that we were logging—yes, on the session ID. So `getUser`—`select * from user where id = '${session.user.id}'`—we `console.log(data, error)`. Oh, so `data` is an array. Okay, so what we want to do is `setUser(data[0])` if no error. Then we want to push to tabs. This means the user already exists, so we want to skip the username page and then redirect to tabs.

There we go. So on session and let's reload real quick and it should redirect us home. Okay, here we go—just hit all the errors we possibly could, but we're finally logged in.

Let's recap what we just did. We created a new user in the database. It's using the ID of the session so that the user from Supabase matches the user we have in the user table. That allows us to use this `supabase.auth.getSession()`—in session we have `session.user.id`—and we could find the user by that. They don't have to log in every single time. It's returning it as an array, so we're going to pass in the first item. Since ID is unique, that array should always be just one item long. We're just always going to get the first item, and then we're going to redirect to homepage—`(tabs)`.

If we go to the username page and we call `createUser`, we're going to insert with that ID and the username, and we're going to select because we want to return the item. Again, it's an array of items—array of users—it should always just be one. We're going to set that user. Now we have this user object available to us throughout.

If we go to `home/index.tsx` and import `user` from `useAuth()`, we can see "Home Tim." There we go. That's our full sign-in sign-up method. We can even log out again and we log in again. If I put in the right phone number—I think I put too many digits in—yep, and then it goes home right again. So we have the full flow.

You could add as many pages to this onboarding flow as you want. There's a lot of apps like I said that have a full onboarding flow to kind of enable some features, but also like you could have a whole page just to upload your avatar, or maybe enable notifications or location services, and then teach them about the app as well.

In the next episode, we're going to start with the homepage and be able to create posts so that this user can actually create and view posts from their Threads account. Hope you join me, hope you like this video, and like and subscribe and see you next time. Peace.

### Code Example: Prisma Schema for User Model

```prisma
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  username  String   @unique
  avatar    String?
  createdAt DateTime @default(now())
  posts     Post[]
}

model Post {
  id        String   @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  userId    String   @db.Uuid
  text      String
  parentId  String?  @db.Uuid
  createdAt DateTime @default(now())
  
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  parent    Post?    @relation("PostParent", fields: [parentId], references: [id], onDelete: Cascade)
  children  Post[]   @relation("PostParent")
}
```

### Code Example: User Creation with Supabase

```typescript
// screens/auth/username.tsx
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { VStack, Input, InputField, Button, ButtonText } from '@gluestack-ui/themed';
import { supabase } from '../../lib/supabase';
import { useAuth } from './AuthProvider';

export default function UsernameScreen() {
  const [username, setUsername] = useState('');
  const { user, setUser } = useAuth();
  const router = useRouter();

  const handleCreateUser = async () => {
    const { data, error } = await supabase
      .from('User')
      .insert({
        id: user.id,
        username: username,
      })
      .select();

    if (error) {
      console.error(error);
      return;
    }

    setUser(data[0]);
    router.replace('/(tabs)');
  };

  return (
    <VStack space="md" p="$4" flex={1} justifyContent="center">
      <Input>
        <InputField
          placeholder="Choose a username"
          value={username}
          onChangeText={setUsername}
        />
      </Input>
      <Button onPress={handleCreateUser}>
        <ButtonText>Create Account</ButtonText>
      </Button>
    </VStack>
  );
}
```

---

## Build Threads from Scratch: Creating Posts in React Native with Expo & Supabase | Episode 6

Hey everyone, what is up? Welcome back to this course on how to build Threads from scratch with React Native, Expo, and Supabase. In this episode, we're going to go over how to create a post. We're going to start getting into some of the components of Gluestack so we can make it look a lot nicer. This home page right now we don't have anything—we just have "Home" and all the titles of each page and a logout button.

We're going to actually create a post. A post is kind of the core feature of a Thread. Every single thing is grouped around this post and linked to a post—whether it's a user, whether it's a location, whether it's a like, whether it's a repost, a mention—they're all linked to this post. It's going to be a core feature of the app, and we're going to keep adding to it. We're going to create a basic post that we can add to in the future.

First thing I did was I actually took a screenshot of Threads section. What we want to do is recreate this section. When you first come to the homepage, instead of just saying "Home Tim," it has the Threads icon, it has like a little Avatar that we will eventually be able to replace with an image, the username, and then some icons to be able to do some actions. Each icon does something a little different. Right now we're just going to show the icons, and then in the future we're going to do each episode on how to actually integrate with the photo library for this one, the camera, GIPHY API for this one, voice recording, hashtag, and location services using the Google Places API.

Hope you join for this one. Like and subscribe to get notifications for all new videos as we build out Threads from scratch.

First thing we're going to do is let's see—we want to recreate this image. We already have the Threads logo from the login screen, so we just want to bring it into the home screen. Right now we just have `index`, home screen—we could remove all of this and then we want to import it. There we go, the beauty of TypeScript—just guess until the error goes away. Okay, there we go. Let's do an `HStack`—we don't need a view—import it so that we could center it. There we go. Okay, step number one finished.

It's nice every time we reload it doesn't force us to log in every single time, so all the work we did with the authentication in the previous episode is helping us in development. That's why we spent so much time on that flow.

Okay, so now we want to get into Gluestack. This little Avatar is actually seems simple, but you have to account for a lot of different things—whether the person has an image or not. Because when we first log in, they're not going to have an image yet, and any fallback. Gluestack makes it super easy to have this Avatar. You can actually kind of just copy and paste this. They have the Avatar, they have a fallback text, so we're going to see what that looks like because we don't have an image. You just pass in and it styles it, circles it, makes it look nice, and even has like this little badge which we're going to use for a plus button so you could add that person as a friend or start following them.

First thing we're going to do is actually wrap this whole thing in a `Card` which is a component from Gluestack, and then import `Avatar`. A card is just kind of a component that gives some spacing around it. If we go to Gluestack card—yeah, it's just like a grouping of a text heading. We're going to add an image to this, so we're going to come back to that in a second.

So we have card and we have this image. Right now it's passing in a default image, but if we were to pass in an empty string—this is the cool part—it still looks nice and it has the fallback text. So instead of the text, we could do `user.username`. Make this optional and then it has "T" as the fallback. I think that's just like a cool little feature that it has. Once we do have an avatar, we could pass it in there obviously. Right now we don't have anything.

Actually, I think the card we want to put this `HStack` instead, and the card is supposed to go inside the `HStack`. Let's copy and paste this over. I love how there's just assuming AI is great, but sometimes it's just assumes the wrong thing. Okay, there we go. Why does it have a white background—variant elevated? Oh, interesting. Okay, I don't think we need a variant. Let's just do `className="bg-white"` or no `bg`—what is this color? Transparent. There we go.

Okay, so we have this justify—we kind of want this `justifyBetween`—maybe not. I think one of the most annoying things actually with NativeWind and Gluestack is the padding and margin is so inconsistent versus just inline styles. That's my biggest gripe with it.

Okay, so we have "Quick Start"—instead of "Quick Start," we want to put `user.username` and let's do "What's new?" Perfect. Close enough. Medium. Okay, so we have it starting to get there—maybe let's do `px-5` because that's a lot of spacing.

The next thing we want to do is these icons. We want a row of these icons, but we want it right below the card. You can see how it doesn't go below the icon itself or below the Avatar itself. What we want to do is put this in a `VStack` because we want it to be vertically aligned. Let's import it and it should look the same. If we do `HStack`—you can see it just aligns it. But instead of text, we want to do Lucide icons.

I believe in a previous episode I already installed Lucide icons—let's double check. Yeah, so if we go to Lucide, I like this library because it's a little different. If you just use the Expo icons which is easy—it's already installed—I just like the look of these icons and they look very similar to the Threads icon. We can see like if we search "photo," we'll be able to find one very similar. So we have `Images`—I think this is the closest one. So we could do `Images`. We go back home, `import { Images } from 'lucide-react-native'`. Let's see how that looks.

Okay, so now we want to do color—it's like an off gray—and then size. It's pretty tiny right now, so `size={24}`—is that too big? Looks good. Let's put it's pretty close to the text above, so let's do `space="md"`. Let's put this in a `VStack` because we don't want the same space around these as we do the next item. Yeah, see—we want that spacing right around there tighter, but in between this item and the icons we want a little extra space. So instead of `gap`, we could just do `space`—it does the same thing, just a lot more concise. So this space is going horizontally, this space is going vertically. Okay, that's better—maybe large instead. Actually, okay.

We got the camera. So let's go over here—look for "camera." Next one will be GIF. I don't know if we have a GIF one—that's not going to work. We can just use `ImagePlay`. Voice—record—maybe here we go, `Mic`. And hashtag—I don't know what this one is—I'm just going to skip it. Location—`MapPin`. Okay, now let's import them down here. There we go. Okay, they look a little thicker here, so we could do `strokeWidth={1.5}`—whoa, that's way too small. `2`—I'm surprised 1.5 works actually. Okay, looking pretty close. Let's give us some more spacing between them—`space="3xl"`. Okay, that's pretty dang close.

Okay, so we got all of our icons. It's not perfect, but it's pretty dang close. We have the basis of what we're trying to accomplish—we have username, we have "What's new?" On the app itself, on click, it actually presents like the ability to start writing a post. What we want to do is kind of just wrap this whole thing in a `Pressable` event. Is it `HStack` or no? Import it, of course. I think there is a pressable on—so if we do `onPress`, we want to actually present this post which is empty right now. So we can do `router.push('/post')`. Instead, let's import it from Expo Router. There we go. It's interesting how this one works right away, and then this button down below—I think there's something with the layout that it's a little delayed, but we could come back.

So this listener is not—oh, maybe it's `preventDefault`. There we go. Okay, so now it works. Remember in a previous episode we're kind of like overtaking this action. Typically, you can't just do this native modal overlay in just a stack screen or a tab screen layout. What we're doing is we're kind of hijacking the event—the listener—so we're passing in listeners on tab press, and that's where we just added the `preventDefault`. We want to prevent the default action and instead push to the post. We're going to do the same place from either clicking here or clicking the plus button, so there's two ways to get to the same place.

Next thing we want to do is in the post, we have this similar type layout. What I when I first started doing this, I actually created a component because anytime you copy and pasting code, that's a pretty good indication that it should be a component. But in this scenario, this is just a view, so this never actually changes—up here on the homepage it's literally just a button. This "What's new?" is not a text input—none of these actually do anything—they just go to the post. What I did instead was what I hate doing—copying and pasting code onto this post screen, because each one of these buttons is going to do something else, and it was just a little cleaner that way.

Let's copy and paste this whole `HStack` and bring it into post. We got to import everything of course. Let's just copy and paste, and then if something—okay, there we go. So now we click, we get the same stuff. This page—this item is not going to change at all, but on the post page we're going to basically change all these. It's still going to look the same, but each one of these icons is going to have a touchable opacity and an action around it. This text is going to be a text input instead. Avatar will be the same, but that's fine to copy and paste because it's already a component.

Actually, we want to do one more thing. We have this like little green item—that's kind of meant to indicate that they're online on home. On the post, we don't need that either. We're going to come back to that one because what we're going to do is add the plus icon, but we don't want to friend ourselves, so it's kind of pointless to have the plus icon there.

Okay, next thing—before we start adding actions to these icons, we want to start creating our basic schema post. I think what a pretty good idea around creating a post—when you're on Threads and you reply to a post, it kind of looks exactly the same as if you were to post from scratch. Let's say I were to go into my app, click post. If I were to create a post and just like "today hello good morning today's a great day" or "checking into this restaurant"—whether I do that or if I go home and I click reply to someone—that view is basically the same. When I reply, it still prompts you with the same input.

What I did was a reply and a thread and a regular post are all using the same post model. What I mean by that—maybe a better way to explain this is if I just start creating the model. We're going to do `model Post`. This post is going to have an ID. I'm actually not going to use the UUID just yet, and that's because in this scenario we want to be able to create a thread. A thread is like aligned post—a thread is like one post and then a linked post. You have like five different items, five different posts that are all associated with each other. I'm doing a terrible job of explaining this, but hopefully it makes more sense when I put it through.

So right now we have an ID, we have a `userId`—this user already exists, so we're going to pass in the user ID and it can have that association. This is calling like if you were to call `post`—as long as you pass in an existing user ID, you'll be able to do `post.user` and get all of the same information. It's associated with each other—AKA database relationship.

The same thing we want to do is actually a `parentId`—the parent is going to be itself. It's going to reference the model—is going to reference itself—and that's how we get this threads associated post or replies. Hopefully that makes sense. We also want to do `onDelete: Cascade`. That means if we let's say delete one post with 10 replies, we don't want to delete the post without deleting the replies. That will throw a bunch of errors, and the replies will be referencing a post that no longer exists. This `onDelete: Cascade`—if you delete the parent, that'll delete all the children posts. Or in this case, if you delete a user account, it'll delete all of their posts that they've created. You don't want to have orphaned posts that don't have a user associated with it.

Anyway, text—so every post has a text. Every post has a user. Post is optional actually—we want text to be required too. Let's see what else we got. I think that's all the main stuff. We have eventually we're going to add like images, GIFs, recordings, locations, but for right now we have a basic layout.

What we want to do is do `npx prisma db push`. Let's see what we got here. All right, so this is a good error. Remember we talked about relationships—we have this relationship to the user, but we have to tell this model that there's a relationship as well. You can't just put it here. There is a command with Prisma that will try to fix it—if we go back to the readme and we do `npx prisma format`, it will try to fix the errors. You can see "validating model post—ambiguous self—if they're part of the same." Okay, so this is a little bit different. So do `Post posts`—this is saying that this user can have multiple posts, and that's where these brackets—it's an array of posts. That's one error.

The other one is we need to clearly define the relationship of post to itself. Let's try to do—it's probably going to realize the same area. What we need to do is put this part right here: `@relation(name: "PostParent")`. I believe we have to also do—what do we want to call this—`PostParent`. Okay, so error validating—`Post` in model `Post` relationship `Post`—okay, since it's actually named the same thing, I forgot we have to put just like we have this reference the user to posts, we have to do the same thing with itself because we have a child item. We have to do this `@relation` since it's referencing two different things, we have to clarify what we want to relation. We want this relation to be here.

If we do `npx prisma format`, now I could format it—I could do simple things and it'll just fix the spacing and everything. Now that we did `prisma format` with no errors, we're good to go and we're good to do `npx prisma db push`. Remember if it gets hung up here, that means you have the wrong URL—remember `5432`—if you go to the previous episode I covered that a little bit more.

Now if we go to Supabase—Threads—database, now we have two tables: a user and a post. Okay, so what we want to do is just create a very simple post. I don't want this video to go too long, but we're going to create one post with our user and some simple text and just make sure it shows up in the database.

On post, let's do `const onPress = async () => { ... }`. Let's just add a button for now. Remember we need `ButtonText` and it has to be imported from Gluestack. Okay, so import `Button`, `ButtonText`. Got it. So we click on this, we got post, and then on press we want to do Supabase—wait, `supabase.from('post')`—well that's not the name of the model. Good try though. `supabase.from('Post')`. Insert user—so it's going to create the post. It's going to be our user ID and we're going to do "testing." Then we click post and then do `router.back()`.

Let's just do `const { error } = await supabase.from('Post').insert(...)`. If no error, go back. Let's do another one because that one probably worked. Let's try another post. Oh, might have been an error. Let's see—reload did not work. Let's see what the error was. "permission denied"—okay, so this is why I have this code. Remember what I said in the last episode—it's going to be an error you come across quite often, and that's why I just like to make it public for right now. We want to come back and put RLS permissions around who can create a post and update a post. We want to give the user the ability to go ahead and delete their own post, but you don't want them to be able to delete someone else's post. That's where we want permissions to come in. But for development, not a problem.

Let's try this one more time. Then we get post, press, then we have failing—oh, it's failing for something else this time. "Post—non-null." Okay, so the other thing we want to do is since we're not letting the database decide the ID, we still need to put an ID in here. What we can do is go import `crypto`. I think I have to install this actually. Yeah, so we have to install `crypto`. `crypto.randomUUID()`—we could create this UUID ourselves instead of having the database do it.

So let's stop it—`npm install expo-crypto`. Then we're going to do `crypto.randomUUID()`. I'm going to pass it in here. `import * as Crypto from 'expo-crypto'`. Let's reload. While we wait, we could do `if (!user) return`. I wonder if that'll—hey, okay, so we got `null` which is a good thing. If we go back to our database post, we got our post. So now we have user ID, ID of the post itself. This is what a `crypto.randomUUID()` looks like—it's just a bunch of numbers and letters similar to the user ID—and then a text of "hello world" and when it was created at. Right now we don't need parent, so it's a single thread. But in the future we could associate other posts with itself, so we could have like a thread of a conversation.

There we go—we have our super simple input. It looks like Threads. Right now none of these buttons actually do anything outside of present the post. We have our post, and so in the next episode we're going to add keep on adding features to this. This is really—we're going to spend a lot of time on this part because it does a lot of things. We want to be able to actually put in text, so we're going to use the text input. This is going to click the library and so on and so on.

Hope you join me for the other episodes and hope you learned a lot here. Like and subscribe and join me for the next one. Peace.

### Code Example: Post Model with Self-Referencing Relation

```prisma
// prisma/schema.prisma
model User {
  id        String   @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  username  String   @unique
  avatar    String?
  createdAt DateTime @default(now())
  posts     Post[]
}

model Post {
  id        String   @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  userId    String   @db.Uuid
  text      String
  parentId  String?  @db.Uuid
  createdAt DateTime @default(now())
  
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  parent    Post?    @relation("PostParent", fields: [parentId], references: [id], onDelete: Cascade)
  children  Post[]   @relation("PostParent")
}
```

### Code Example: Creating a Post with Supabase

```typescript
// screens/post/index.tsx
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { VStack, HStack, Input, InputField, Button, ButtonText, Avatar, AvatarImage, AvatarFallbackText } from '@gluestack-ui/themed';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../auth/AuthProvider';
import * as Crypto from 'expo-crypto';

export default function PostScreen() {
  const [text, setText] = useState('');
  const { user } = useAuth();
  const router = useRouter();

  const handlePost = async () => {
    const { error } = await supabase
      .from('Post')
      .insert({
        id: Crypto.randomUUID(),
        userId: user.id,
        text: text,
      });

    if (error) {
      console.error(error);
      return;
    }

    router.back();
  };

  return (
    <VStack space="md" p="$4" flex={1}>
      <HStack space="sm" alignItems="center">
        <Avatar size="md">
          <AvatarFallbackText>{user.username}</AvatarFallbackText>
        </Avatar>
        <Input flex={1}>
          <InputField
            placeholder="What's new?"
            value={text}
            onChangeText={setText}
          />
        </Input>
      </HStack>
      <Button onPress={handlePost} alignSelf="flex-end">
        <ButtonText>Post</ButtonText>
      </Button>
    </VStack>
  );
}
```

---

## React Native + Supabase: Creating a Linked Thread | Episode 7

Hey everyone, what is up? Welcome to the episode of how to build Threads from scratch. In this episode, we're going to actually create a thread. In the last episode, we created the schema for a post. We created this page where it says "What's new?" but everything here is just static. It's just pulling in the username, the Avatar. This "What's new?" isn't actually clickable, so we're going to replace that with a text input. Once we create a post here, we'll be able to list them on that homepage.

I created a screenshot of what we want it to look like. This is what Threads looks like with the cancel button, this little header on top so it's clear what this page is. We have this little line—this is actually an input. We have the "X" to kind of remove—start from scratch if we have any information in there that we want to clear out. We have the "Add to thread" which we're going to do, and then we have this "Anyone can reply and quote with a post."

First, we already have this post button, so let's clean that up a little bit. First, we're going to put this in an `HStack` and let's style this a little bit—`variant="solid"`, `roundedFull`. I don't think we need `primary` actually—yeah, it's the default. Okay, so now we have this post button looking a little nicer. We want to put this whole thing in a `VStack` so you can put the two `HStack`s in a `VStack`. What's going on with this spacing? We want to do is have this go to the bottom, so we're going to do `className="flex-1 justify-between"`. There we go. Okay, and then the next thing we're probably going to do—remember on the auth layout we have this `KeyboardAvoidingView`—we're probably going to want the same thing because this button is going to get covered once we put the text input. But maybe we could come back to that one.

Essentially, we're going to do the same exact thing. We're going to do `Platform.OS === 'ios' ? 'padding' : 'height'` and `KeyboardAvoidingView`. Actually, you know what, now we're talking about—let's just do it and then let's make sure to import it and let's put it up here. Clean it up a little bit. Okay, all this spacing is kind of janky, but it should all work for now.

To test this, we need to turn this into a text input. Let's go to Gluestack—we have this input—same exact thing everywhere else—input and then we have `InputField` in there. Let's just copy and paste that. We're not going to use all of the fields, but we just copy and paste it for now. Let's import it from Gluestack. Remember Gluestack and not React Native. It's not read-only, it's not disabled, and we won't do isInvalid just yet. Okay, variant—I don't know if there's a variant without the border, so we might have to override with `className="border-0"`. That worked. Size `md`, `InputField` placeholder—what was the placeholder it wanted to do? "What's new?"—so that would be the placeholder. We touch this, we could show the keyboard. It's moving, but not quite enough—this bottom part down here. We could add more spacing—see if that fixes it. Oh, yeah. Okay, so we can do this `keyboardVerticalOffset={75}`—so that's to account for some of the spacing. Oh, there we go. Perfect.

There's like a little space here—I think that's just the default input margin. If I put `p-0`, `h-`—what about that one? There's a—since we don't have a border, you can see like there's a little space here, but without the border it doesn't really look right. So we might have to come back to that. So that's probably the `InputField` `className="m-0"`—that's just zero. Okay, this next one doesn't work—then we'll come back to this later. Oh, there we go. Okay, so it's `padding`—so we'll do `px-0`. Sweet—that was actually simpler than I thought.

Okay, so next thing we want to create a custom header with a cancel button—which is probably just `router.back()`—and then a title. Let's put that just between—let's just create a new `HStack`. They got pretty close. Text—what was it? "New thread view." So for this one, we're just putting a view so that it's `justifyBetween`. If we were to just do `justifyBetween` without this empty view, the thread would be in a place where we don't want it. To keep the spacing consistent between each side, we want to put an empty view with a width of 10. Actually, I want to put a width on this button as well, and so that's why this will be centered.

We want like a little line below this to differentiate between the two, and also our spacing got a little borked doing this little header spot. So if we put it—oh, `TouchableOpacity` has to have a child item. No worries, we can just put it in another `VStack`. We're going to be using these a lot. Put this whole entire thing in another `VStack`. Yep, and then in between these items, we have this line which we're going to use in a couple places—if I could find it. So we have `Box` center—a divider. This divider we can do either horizontal or vertical. There is the orientation of horizontal and vertical, and that's important because we have this vertical one right here. So we could use the same divider up at top and then the same divider here. We're going to import `Divider`.

Only thing I don't like about Gluestack is like it blows up our imports because we have to import from each individual folder. Not the end of the world, but don't love the look of it. Here we go. Okay, so `px-1`—that's very small.

Okay, so next thing we want to do is I think there's so much spacing above because of this card, but again I don't want to get too much into the details just yet. We got the main stuff. We also want to put this divider below the Avatar. We have this `HStack`—what we want to do is put this Avatar in a `VStack` I think. Won't change the look of it just yet, but it allow us to put divider. I don't know if we need to define a height—let's see. Okay, maybe we do have to define height better. This is the beauty of CSS, also this is the beauty of hot reloading in React Native because this would be a pain—reloading every single time.

Okay, so we got `HStack`—`VStack`—in this `VStack` we want to align items to the center. There we go. I think below this Avatar we want to put some spacing—maybe `p`—padding instead of margin. Oh, okay, okay. We don't want to put on the Avatar—we want to put it on—let's put `space="md"` here. There we go. Okay, now that's looking nice—actually it's looking really nice.

So we have tester—"What's new?" Let's add like the little "Add to thread." This is going to be a button. Since we're posting, we want to put like another—let's see—another Avatar instance, but we want to put it below the card I believe. In here, we want to put a the Avatar. So this card has to be in another `VStack`—probably going to want to come back and clean all this up because it's already starting to become a mess. So this card `HStack` and then we put the whole thing in a `VStack` so it's vertically aligned. Okay, much better.

We want to put "Add to thread" text—actually this is going to be a button. The whole thing's going to be a button. Button text—I think the variant is "link." Oh my goodness—`roundedFull` does not matter. On press—"Add to thread." We want this—we don't want it `justifyBetween`. We want the Avatar smaller—so you have `size="md"`, we have `size="xs"`—yeah.

What we're going to do next is actually do something on this click. What we're going to do is kind of just turn this part into actually—you know what, we'll wait for another video.

First thing I want to do is actually put this input into a new post. Right now on load, it's just passing in "hello world"—no matter what we type in here, it's always going to post "hello world." What we want to do is `const [text, setText] = React.useState('')`. Let's import React. You can either do `text` and `setText`—since it's that's what it is—the state text and then the key text. But since they're one and the same, we could just do `text` or the name the same—that's why. On our input, `onChangeText={setText}`.

All right, so we have all the function on it. Cancel goes back. It's "New thread"—that's off center. We have a text input that updates the text state and then passes it into the `onPress` event. We'll come back to this "Add to thread" later. On "Post," it still presses—it still calls `onPress`. Let's reload and try this and create a simple—"this is a simple text post." On post, `onPress`—we already did—right, did that go back? Okay, so if it's successful, it goes back.

How do we know if it worked or not? Well, we can check Supabase, or we can just populate it as a basic field in the homepage. Let's do that real quick. So we have this—maybe I want to put another divider in here—import it. There we go. So this is come to the homepage and then below this divider, we want to add a `VStack`. In here, we want to be able to put a post. We're going to create a separate component view for this eventually, but for right now let's just pull it in and then we're going to put it into a `FlatList`.

A `FlatList`—a scroll view, list—if you `map` through something, it's all kind of the same thing. But a `FlatList` is optimized, so it's just the fastest way to do it. It could cache some of the information, so if you want to list through any certain type of items, it takes in an array of items and then this `renderItem`—we can pass in just text or we could pass in like a whole component. This is what we're going to use. We're going to import it from React Native. Let's put it up here so not importing multiple rows for no reason.

Right now it's an empty array, so what we want to do is `const getThreads = async () => { ... }`—that works. It's from Supabase—`supabase.from('Post').select('*')`. Let's `console.log(data, error)` for now. We call this on load, so we're going to do `React.useEffect(() => { getThreads() }, [])`—on load one time. There's no dependencies, that's why this array is empty. We can see we got one, two posts—yes—and null is the error, so that's good.

What we want to do is `setThreads(data)`—it's going to be an array. If no error, `setThreads(data)`. Yes—select query error cannot infer type—no, let's just remove the type for now. Okay, so this should set this array of objects, and in here we got `createdAt`, `id`, `parentId`, and then `text`. The only thing we really have is the text itself, but we also have `userId`. We could do `select('*, user:userId(*)')`. Since we have that association in the schema, we have on a post we don't just have `userId`—it's a relation to the user table, so we can include that on the query. If we had a `parentId`, we can do the same thing with post—AKA a thread.

The way we do that is `select('*, user:userId(*)')`—that's calling get everything in this table. If we want to just text—actually let's remove this for now so we could see this if we wanted just text, and then reload—we could return just text. But right now we want everything plus we want to join the user from this post. We can see now we have this `user: { avatar, id, username }`. With that, we can do `threads` and we're going to turn this part into a component eventually, but `item.text` and then we could pull in Avatar.

Actually let's put this whole thing in an `HStack`, bring in an avatar, and then text. So here we call `item` because that's what we defined it as. `item.user.username` and `item.text`. There we go—"hello world," "this is a simple text post." We can even create another one—"what's up?" We could do actually `onPathNameChange`—`const pathname = usePathname()`. This means if `pathname === '/'`—I don't think it's home but actually let's double check. `console.log(pathname)`—it's just `/`. So we can call this `onPathNameChange`—that's on load, but then also another post—this `pathname` changed—so it went from `/` to `/post` and then it'll go back to `/` and then it'll call post again.

One more thing we could do—`orderBy('createdAt', { ascending: false })`—I always mix these up—ascending false or true. Another post. Okay, so this will also return it as most recent. You could also do—I mean we're going to add probably other information here, but we do like `text`, `username`. I can do bold. In here, you could even do another `HStack`—I don't think he—I know what I'm trying to do just yet. We can do `closeCreatedAt`—`date = new Date(item.createdAt).toLocaleTimeString()`. You can clean this up however you want, so this is just plain JavaScript.

Here we go—text, access, item center. You can see you can keep modifying this, making this a little bit nicer. This Avatar is pretty small, so we just want to do `sm`—actually that's really small—so `className="h-8 w-8"`. Add that back. Okay, this is already getting long. There we go—maybe three. You can see how this is starting to come together. We have the main section, we have a list of posts.

On click—oh, interesting—on click we're showing all the posts. Eventually we're going to want to put like reactions so you can repost, you can like. Next, probably going to be able to access the photo library. Right now all we're going to do is text, but we want to be able to click some of these and add photos or use the camera or use GIF, whatever it may be.

In the next couple videos, we're just going to keep on adding to this functionality. Hopefully you join me. We're also going to turn this into a hook because we don't want this being called every single time, and we're going to use TanStack Query to cache some of this information so we could use it again in the future. Hope you join me for the next video in the series. Peace.

### Code Example: Home Feed with FlatList

```typescript
// screens/home/index.tsx
import { useState, useEffect } from 'react';
import { FlatList } from 'react-native';
import { VStack, HStack, Text, Avatar, AvatarFallbackText, Divider } from '@gluestack-ui/themed';
import { supabase } from '../../lib/supabase';

export default function HomeScreen() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const { data, error } = await supabase
      .from('Post')
      .select('*, user:userId(*)')
      .order('createdAt', { ascending: false });

    if (error) {
      console.error(error);
      return;
    }

    setPosts(data);
  };

  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <VStack space="sm" p="$3" borderBottomWidth={1} borderBottomColor="$gray200">
          <HStack space="sm" alignItems="center">
            <Avatar size="sm">
              <AvatarFallbackText>{item.user.username}</AvatarFallbackText>
            </Avatar>
            <VStack>
              <Text bold>{item.user.username}</Text>
              <Text>{item.text}</Text>
              <Text size="xs" color="$gray500">
                {new Date(item.createdAt).toLocaleString()}
              </Text>
            </VStack>
          </HStack>
        </VStack>
      )}
    />
  );
}
```

---

## Building Threads from Scratch: Adding Sub-Posts and Threads with React Native | Episode 8

Hey everyone, what is up? Welcome to this episode of how to build Threads from scratch. In this episode, we're going to continue on the Threads approach of being able to add actual sub-posts to a main post—AKA a thread. We started the last episode, but we're going to continue this episode because it is of course the main feature of Threads—AKA why it's called Threads.

Right now we have this post page and this is what it looks like. We have the cancel, we have the header up here. What we want to happen is right now when we click on "Add to thread," nothing happens. But what we want to do is just basically copy what we have right here and then post it again so that you could start with one text block, then continue on another text block, and then we could display that how we want on the homepage. This is what a reply is going to be as well.

You can have a parent ID and a parent item so that we can associate posts with itself. You don't have a different data structure for replies or posts or threads—they're all the same thing. They're all stored the same way. It's just how you display it at the end.

First thing we want to do is since we want to be able to click this and duplicate this structure up here, we want to basically turn this into its own component. I kind of marked out where we have—so right now we have this `HStack`, we have this Avatar which is right here, we have the vertical divider, we have our username, input field, and then each images. Turning this into its own component also will be easier to handle a thread. You don't want to be able to have to handle like "okay in this post we have three different threads—three different posts but associated with each other—if you edit each one specifically and it's all in the same component, then you have to track okay, right now this person selected the third item in this post and we want to update the text there, not the first one." It just makes it a lot simpler to turn it into its own component.

We're going to create a new component inside our post screen folder called `Card.tsx`. We're going to do `const PostCard` and just ignore this for right now. This is going to be a regular component and we're eventually going to pass in some data but not right now. We're going to call this `PostCard`—we could also just export default as well. We're going to copy and paste this section right here. If we were to delete this and reload, that's the part that disappears—that's the main part with all the icons. We're going to turn that into a component.

We also have to import everything. Actually, you know what, it might just be easier if I just copy and paste this whole component and then just remove everything above here and above and below. That's because we have this input field—so we still want to manage `text` and `setText` here. `onPress` is on the other component, so we don't even need this. All of this can get deleted. Debatable whether that was faster than just typing it out or not, but whatever—we got what we want.

Okay, so now if we reload it should still—oh, we still didn't delete it—so now if we reload it's gone. We have to import that component `PostCard` from `./Card` and then put it there. When we reload, it should be there again.

Now we still have to add the ability to add multiple of these items, but since this as its own component, it makes it a lot easier. We could do a `FlatList`—right now we have no concept of posts. Let's import it from React Native. We have no concept of posts or `renderPost`—but instead of `renderPost`, we're going to do `PostCard`. What this does—a `FlatList` like I said in the last one—you have to pass in an array and it'll loop through each array and render as this item. Right now it will actually render nothing because this array is empty.

Let's say we were to create a new state of `posts`. Let's remove all this stuff that we're no longer using because it's in a different component. Here we have to replace `posts`—it's still an empty array, so it's not going to show anything. But let's just put in an empty object so the array is not empty anymore and it has an item in here. Let's say we were to do that again—now it should show two items.

What we want this button to do is add a new object in this array to display extra items in here. You can see like if we add the text here, it doesn't affect the other one because now each one is encapsulated into its own component in this card component. There's two post—what do we call it—post items. Each one of them has its own individual local state of `setText`, and so it just makes it easier to manage especially when we have images for each one, a GIF for each one, a location whatever it may be. It makes it a lot easier to manage that way as well.

What we want to do first is actually add some action to this console log on click. We have `setPosts` up here. Let's default to an empty—a single item—because that's how it defaults to usually. On `setPosts`, we could take the existing posts and this `...` means like I want to modify the data—existing posts—and I want to add an object. Now when we click it, it shows multiple items. If we click cancel, since it's local state, it just resets the main part. There we go—we have some basic functionality of creating a thread.

But what we don't want is this empty object. What we want to do—this kind of comes into why I use this `crypto.randomUUID()` instead of letting the database decide—and you'll see that in a second. When you're creating a thread, hopefully all this makes sense because I'm going to mix up some of the terminology here. When you create a thread, let's say this first item—this first post—is kind of the main item—the starting item. When you click "Add to thread," each one of these is "quote-unquote" children.

When you go to Threads the actual app, it doesn't show like the children post outside of without showing the parent post first. Like if you go to the homepage, you don't want to just show all posts like we are right now. Right now all the posts are "quote-unquote" parent posts, so it's fine. But once we start adding these threads, that's not going to be the case anymore.

What we want to do is if we go back to schema, we see okay—how do we define a parent-child relationship? It's optional, so we don't always need it. Right now they're all "quote-unquote" parents. But we have to pass in an ID to reference a parent. The parent post would be `id: 'blah blah blah'` and then the parent ID would be empty. The child would have a `parentId` that was posted from the first item.

In practice, hopefully that makes sense. What we want to do is create a default post. On load, we don't want to just show an empty item. We're going to create a default post and we're going to call it `const defaultPost = { ... }`. You could just pass it in like that. Instead of down here, we can `setPosts([defaultPost])` and it would do the same exact thing. But we want to pass in an ID—and we could even do—you're not going to be able to do user ID if it's outside. We could do `Crypto.randomUUID()` since it's defined above. But if we try to reference a user ID, we need to put it in here and then let's define it right here.

What that looks like is instead of doing `insertPost`—we can do `posts` and you can pass Supabase an array of items. When you pass an array of items to basically any database or any API, the order of the array isn't like—technically the API or database doesn't have to respect the order of which you put it. If you put item 1, 2, 3, it could get stored as 3, 2, 1. That's why we're doing this parent-child relationship. No matter what order they get stored in, we know the relationship between a parent and a child—parent and child post.

Next thing we want to do is when we reload it should still continue to have the same functionality. Now we get this little error—"Encountered two children with the same key." In order to remove that error, what we don't want to do is pass in `defaultPost` on load. Instead, what we can do is `React.useEffect(() => { setPosts([defaultPost]) }, [])`. That's because `user` might not be there and it's allowing `crypto.randomUUID()` to get called. When we click this now, we're not getting that error again. What was happening before was okay, on load it's getting a random UUID and was using that same UUID when you clicked `setPosts` again.

Next thing you want to do is actually update the post. Right now we add the thread—this is updating the local state in each item, but it's not updating like the main post array. Let's just ignore all this for now—we are actually going to use it, but I just want to log everything. Okay, finally add a thread—one, two, three. You would think it would have three items and it would have text of one, two, three. But if we look down here, it has different IDs, the right user ID, but there's no text.

In order to update the text, we're going to create `updatePost`. Let's do `setPosts(posts.map(post => { if (post.id === postId) { return { ...post, text }; } return post; }))`. That's actually right. But why is it getting TypeScript error? Let's see what happens if we try it out. We have to update—`updatePost` here—and then we want to call it in this card. It should be `post.text` and then here we want to do `updatePost(postId, text)`.

Okay, so this is looping through all the posts and then here actually let's fix one of these. Instead of passing in `any`, we can do `interface Post`—right now we have an ID of string, a user ID of string, text of string. Actually created at—that won't be there just yet, so we can add it but let's just add it as optional because it won't be there until it gets to the database. Instead of `any`, we put `Post` and then here it's `addPost`. Okay, fix a few of the types. Oh, there we go—now it's not erroring out.

To update the post, we want to pass in the ID of the item that we're updating and the text that we want to update. This is just mapping through all the posts that we have in the array and checking to make sure the IDs match. If they do, then update that post with this text. Otherwise, return the regular post as is.

Let's try this—post ID, text. Although now—`text` is passing in here. Okay, so that should be right. Now we don't need this actually. Let's add a few—one, two—there's no errors, so that's plus. Here we go—we have text one, text two, text three. If we were to come back here and add this, let's see how this works—one, two, three—and then click post. That's good. And there we go—one, one, two, two, or okay.

This is a perfect example of what I was just talking about earlier. See how we're actually ordering items on how we want to return items in the order that they are created at. But since we passed an array of items, just because you pass it in the first item, the second item, and the third item, doesn't mean that's how they get returned. See here, you can see like the third item is actually getting returned before the second item. You can't trust the order of which you have an array from the front end once you push it to any API or database—unless you're handling it by creating the date on the front end and then passing it through. You're not going to maintain that order.

But for this, we don't really want to show all the items at the same time anyway. What we want to do is actually update this query. Eventually this will turn into a hook. From select, do `where not parentId is null`. Select from post—`select(*)` and we don't want the items where the parent ID is null. If we go to Supabase, I'll show you what I mean. Table editor—post—and so we have one, one, two, two, three, three—well they're all null, so that won't work anyway.

What do we have to do? We actually have to update on post as well. Let's say `updatePost`—`setPosts(posts.map(...))`—you could do. What do we want to do here? On click "Add to thread," you want to take this ID created for this one—or sorry, you want to take the ID created for this one and put it into the parent ID field here. So `setPosts([defaultPost, { ...defaultPost, parentId: postId }])`. Parent ID is null here—parent ID is null the first item in the array—and we can respect the order of the array since it's still in the front end.

If we try it again—let's undo this—let's reload a few times so it's clear. Right now we have none with parent IDs. Let's try this again. Okay, let's try, try this again—it's out of order again, but like I said it doesn't really matter. Now we have this—this is the main parent ID, so it should match here and here as well. So `2e5...` matches `2e5...`—so that's right.

Now what we want to do is update the home feed to only return items where the parent ID is null. Oh, I was like "what is going on?" Okay, so let's try again—is not there. Let's actually remove these so it's super clear what's going on here. I'm going to reload this and I'm going to try the one, one, two, two, three, three again. Now when we do it—one, one, one, one—two, two, two, two—three, three, three, three—now the only one that should show up on the home feed is one, one, one. And there we go.

The goal of this is that okay, now we're going to eventually get to the homepage and show all the features around it. But now we'll be able to click on this one and then it'll show—once you get a more detailed view—it'll show the children and the full thread. On Threads, it doesn't just show everything at one time, or else your home feed will just be taken over by someone with a really long thread.

There we go—that's Threads in a nutshell. We created a new thread, we added it. Again, it's super basic—all we have is a couple fields—parent ID, here we go to back to index, we have parent ID, ID, user ID, and text. Eventually we're going to add photos, cameras, whatever type of functionality you want to this post. But we have the main functionality there—the main idea around Threads—and we can expand on it from there.

Hope you join me for the next couple videos and see you next time. Peace.

### Code Example: Thread Creation with Parent-Child Relationship

```typescript
// screens/post/index.tsx
import { useState, useEffect } from 'react';
import { FlatList } from 'react-native';
import { VStack, Button, ButtonText } from '@gluestack-ui/themed';
import * as Crypto from 'expo-crypto';
import { useAuth } from '../auth/AuthProvider';
import PostCard from './Card';

interface Post {
  id: string;
  userId: string;
  text: string;
  parentId: string | null;
}

export default function PostScreen() {
  const [posts, setPosts] = useState<Post[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    const defaultPost: Post = {
      id: Crypto.randomUUID(),
      userId: user.id,
      text: '',
      parentId: null,
    };
    setPosts([defaultPost]);
  }, []);

  const addThread = () => {
    const parentId = posts[0].id;
    const newPost: Post = {
      id: Crypto.randomUUID(),
      userId: user.id,
      text: '',
      parentId: parentId,
    };
    setPosts([...posts, newPost]);
  };

  const updatePost = (id: string, text: string) => {
    setPosts(
      posts.map((post) =>
        post.id === id ? { ...post, text } : post
      )
    );
  };

  return (
    <VStack flex={1} p="$4">
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PostCard post={item} updatePost={updatePost} />
        )}
      />
      <Button onPress={addThread}>
        <ButtonText>Add to Thread</ButtonText>
      </Button>
    </VStack>
  );
}
```

### Code Example: Post Card Component

```typescript
// screens/post/Card.tsx
import { HStack, VStack, Input, InputField, Avatar, AvatarFallbackText } from '@gluestack-ui/themed';

interface PostCardProps {
  post: Post;
  updatePost: (id: string, text: string) => void;
}

export default function PostCard({ post, updatePost }: PostCardProps) {
  return (
    <HStack space="sm" alignItems="center" p="$2">
      <Avatar size="sm">
        <AvatarFallbackText>U</AvatarFallbackText>
      </Avatar>
      <VStack flex={1}>
        <Input>
          <InputField
            placeholder="What's new?"
            value={post.text}
            onChangeText={(text) => updatePost(post.id, text)}
          />
        </Input>
      </VStack>
    </HStack>
  );
}
```

---

## Threads Clone: Efficient Caching, Reusable Hooks with Tanstack Query & React Native | Episode 9

Hey everyone, what is up? Welcome back to this episode of how to build Threads from scratch. In the last episode, we went over the whole Threads flow of creating a post, being able to create different threads, and then being able to show a very basic return of what's in the database. Remember we're only adding this is a thread itself—"1111"—but there's a thread of "222" and "333," so we're only going to show like the parent item on this home feed. But what we want to do is also be able to click on this and be able to see the full thread just like on the Threads app. You want to see the whole conversation going around a main post, and that'll show the thread that's created by the user and then also the replies as well. I don't know if we're going to get to the replies just to be able to reply just yet, but we want to be able to extend this Threads functionality.

But first thing I'm going to do is actually go into using TanStack as a hook. Hooks allow you to repurpose some API calls or code. Let's say for example, use getting posts—right now we're just calling `getPosts` or we're calling it `getThreads`—whatever it may be. We're calling get all the posts on just this home feed, but we're going to be using this actual call a lot. The inputs might change like what we select or how we query, but we're always going to be pulling from the post quite often.

For example, on this home feed we're going to be calling `getPosts` on search. There is the ability to search a post by the location, search a post by a user—and those are all calling `getPosts`. Likes—activity—you're going to get all the posts that you've liked. You're going to get all the posts that you're mentioning. You're going to get all the posts that—in your location—not that one, but anyway you kind of get the point. On profile, you're going to get all the posts that you created, all the posts that you liked. It's all different variations of the same API call.

Not only do we want to create a hook because it's going to be reused a lot, but we're going to use this library called TanStack Query. This is a library that allows us to call API calls—which we can actually do without this library—but there's a ton of functionality that comes along with it.

Let's install it—`npm install @tanstack/react-query`. While it's installing, we're going to go over some of the other functionality. We'll use `useQuery`—I definitely passed it—`useQuery`. We can see all the inputs that it comes with. Like `data`—we're going to be using that one—that's just actually if you call the API, this is the data that's being returned. `error`—that's being returned. What other common ones are there? `fetchStatus`—we're going to use `isLoading`—so maybe an API call is taking a little longer to load than the front end expects, so you can put like a loader screen in it. You could do `isStale`—that's a good one. If you have the same data, since TanStack Query actually can cache the data as well.

Let's go over that real quick. Since it can cache the data, we don't have to inherently call this `getThreads` call every single time. What do I mean by that? Right now when we put this `supabase.from('Post').select('*')`—it's calling `getThreads` every single time this `pathname` changes. We're doing that because we just want to be able to get the most up-to-date information in development. Information isn't really changing that much, so it's not that big a deal. But in production, that would change all the time. Every single time we change a page—okay, we're coming back here—it's getting called again. We're going to put a post—it's getting called again. You can't actually see it, but it is getting called. If it's the same information, it doesn't really matter—it's still getting called, it's still querying the database every single time.

In order to prevent it from being called and to increase the speed of it—right now speed's not an issue because there's only one, two, three, six posts—so it's not that big a deal. But of course that's not going to be the case when you go into production. We're going to use TanStack Query to kind of cache that data. TanStack Query allows you to do like "okay, this set of data is the same." TanStack Query can do like a diff of the new information coming in, it can keep what it already has—so it can keep all these six—but if you put a new post, it can append that new item to the list of posts while having the query then the remaining six every single time. Maybe instead of calling the function itself, we could call another function called `refetch`.

What does that look like in practice? We have this `hooks` folder that was empty and I put a very basic TanStack Query in here. What this is going to look like is we have one function called `usePosts` and this is where TanStack Query comes into play. We're going to import `useQuery`. `useQuery`—you can see some of the data inputs or outputs that we just went over—so `data`, `isLoading`, `error`. That comes from `data`, `error`, `isLoading`. We can import any one of these. We could do like `status`, `refetch`—and we could see like if we import one that doesn't exist, it'll throw an error because that doesn't exist as an option. Right now we're just going to go with the basic ones—`data`, `isLoading`, `error`.

We have this `queryKey`. This is kind of cool because this `posts` key right now we're only calling this one time, so we're only on the homepage. It's going to be the key is always going to be the same. The cool part here is that we could pass in like `userId`—a good example—like okay, pass in the `userId`. This homepage is going to call `getPosts` without a user, and then on profile maybe we pass in the user ID. It has like two different sets of data that it could cache—it's going to be using on two different pages. It's the same API returning different things for different pages, so it could cache each one of them separately so that when you go back and forth between home and profile, home and profile, it's not calling the same thing over and over again.

Right now we're going to keep it simple with `posts`. The actual query itself—we could put the call here and do `const { data } = await supabase.from('Post').select('*')`—but we want to kind of consolidate and make it a little bit cleaner. What we're going to do is instead call `getPosts` and then put the Supabase in here. Actually, what we want to do is on the homepage we want to just copy this whole thing—I think it's all already the same but just in case. If no error, return data.

How we call that is we're going to export `usePosts`. This `getPosts` right now is only called internally. If we didn't want to use TanStack Query, we could just do—actually we would have to export it first. We import `getPosts`, so it'll throw me an error—but oh, it threw me an error because it could be null. But essentially this is calling the API directly. Almost this is exactly the same thing we just had, but with it being abstracted into its own function. But we want to use TanStack instead.

We're going to do `usePosts` and the cool thing about this is we can actually get rid of this. Right now let's comment this out for a second. Right now we're calling `usePosts` and this is since it's a hook, it gets called on load, so we can pass in `data`. Oh, okay, I did miss a core step actually—now that I'm seeing this error message. The other thing you have to do is `no QueryClient provided`. We actually have to wrap just like we have our auth provider and our Gluestack provider—we also have to add a `QueryClientProvider`. Definitely forgot that part. All good though—import it and initialize it and fix some of the spacing. There we go.

You guys got to let me know if you like seeing these error messages—I think it's helpful. Of course I didn't do that on purpose—sometimes I do, sometimes I don't—I just kind of forgot as I'm talking through it. Luckily that was a clear error message, but hopefully those error messages are helpful. It's pretty common in coding in general—you're always going to hit a bunch of error messages. I hate when tutorials just go everything through perfectly—that would never happen in real world. You're always going to hit some errors sometime or another.

Okay, so we have this query working. In order to get this same functionality going again—like we could see "hello post"—it doesn't call it right away. If we were to like reload it, then it calls it. This `data` from `usePosts` is only getting called on load. What we can do is remember that `refetch` function—we could import it into `usePosts`—`const { data, refetch } = useQuery(...)`—and then we can export it.

This is returning what we have available to us in the React component. Remember this is just regular JavaScript or in this case TypeScript, and that's why it has `.ts` instead of `.tsx`. In the React component—if I could find it—this is `.tsx` because this is React. We could do `refetch()`—let's do `onPress={refetch}`. This is basically calling the same thing. This will call `refetch` on a new post. Let's try "new post here"—there we go. We have the same type of functionality with TanStack Query, and it'll just kind of built into it the caching and the optimization part of it. Of course we could improve it as we go, but it's a good starting point.

Now we can actually remove this local `threads`, we can remove Supabase because that's not being used here anymore. Yes.

Next thing we want to do is—what do we want to do? I think we want to make it look a little bit nicer. Right now it has the information but it looks pretty dang ugly. Let's clean that up a little bit.

Okay, home—we got this card and honestly this is probably going to end up being its own component as well. Oh, sorry I meant this part anyway. Okay, so we got username—we're just going to add some more spacing here. It's pretty tight actually. We could just do `space="md"`—there we go. What did I use? `p-3` for—oh, the whole thing in `p-3`. Okay, okay, I do like that better though. Username is bigger and bolder—`text-lg`—that looks nice. For this date, we can actually use another library. Let's just do `space-md`. We use another library that I kind of like that does like takes the date and does like "from now"—so you do like "3 days ago" this was posted. Let's install `date-fns`. This is just plain JavaScript—that's the cool thing about React Native as well—you kind of switch between native components or native libraries and just regular JavaScript. This is pretty straightforward—you don't need a whole specific React Native library—just to format some date.

We're going to do `import { formatDistanceToNow } from 'date-fns'`. The format is `formatDistanceToNow(new Date(item.createdAt))`. I'm not actually sure what the format is—let's try a few things. Okay, so this is the date that we have and then new date—we want to get the difference between right now and when it was created. Let's reload.

Next we want to do these icons. Of course we're not going to in this example—there's some images but we don't have images just yet. This little ellipses we don't really need to do it right now, but the idea is that it does a popup so that you could report content—which is a requirement for both iOS and Android to get approved to the App Store. But we're going to cover that in a later episode.

Okay, so in about 5 hours, about 14 hours ago—this is a fun one. "In about 5 hours" means it's in the future. How does that happen? The database is in UTC format and we're displaying it in a local time format. You have to turn your local time format into UTC format. `formatDistanceToNow`—got it. I was importing the wrong thing. Put `item.createdAt` date—because this `FlatList` could technically render with an empty array before the data gets populated—since we don't have any stops in there for it—and then it would try to evaluate `item.createdAt` against which might be null. It would be `null - this date` and then that's when you get into an error. That's why you put `item.createdAt`—definitely ugly, but we could fix that in another episode.

Okay, so now we have what we're looking for—"11 minutes ago," "12 months ago," "about 19 hours ago." Keep that in mind—almost I mean I'm not going to say 100% but I'm 99% sure that all databases are stored in UTC format and then the app is going to be if you just do `new Date()` it's going to be local time format. You're going to get errors where things seem like they're in the future even though the dates are correct. Just make sure to turn everything into UTC in order to get the right time.

Okay, so next thing you want to do is add those icons. This should be quick since we already have Lucide icons. We want to put `Heart` icon, `MessageCircle`—yeah—I think `Repeat` icon and then `Share`. Let's see I'm just guessing what these icons right now. Let's see how they look. Right now we have this `HStack` and we want it to be below—okay, it's already in a `VStack` so we want to put an `HStack` under here. Heart, message, repeat, share—almost what is this one—view all icons—where the hell are the icons at? Oh, `Share`—or maybe `Send`—there we go—`Send`. Almost got it. They're pretty large—that works. Let's put some spacing around them—`space="lg"`. Let's put some space between each one of these—`space="md"`. Better. There's a lot of space between this text bold large—text `xs`—let's do `md` here. Okay, and then this is still a good amount of spacing. I wonder if do—do we need `itemsCenter`? There we go. Actually now that we changed that, I kind of like that—looks good.

Okay, so now we got all of our functionality. We're going to start adding some features—want to make some of these buttons actually do something. I think one more thing I want to do is be able to make this clickable. You want to be able to show the post and `View.tsx`—view. In this view, I want to pass in this card. In here, we want to import—see this is annoying—you can't just import it all from `@gluestack-ui/themed`. I'm going to go back here and copy and paste these items. Screw it—remove everything that's not being used or duplicated. SafeAreaView not being used—nope. Let's put this down here. Okay, there we go.

Now we want to pass in this `item` which is basically the post information—post. Okay, so we already have—we created this `Post` interface. For TypeScript, what I want to do is create a `types` file and then move that type in there and export it so that we can then use it everywhere. We're going to be using this post a lot of places. Now we could pass it in as a type which is nice.

In order to get rid of some of these errors, we want to put actually add to that type. See this is where it's helpful. We can actually create another type as a user—ID, avatar—okay, perfect. Actually that one will be optional because that's not always going to have—well actually in this case it is always going to have a user, so I lied. You also got post reference itself because it could have children from the parent.

Now let's go to where that was initially so we can import it. Here is missing the following properties: `post`, `user`—see we need to make it optional. There we go. I think we use this somewhere else too. Oh, there you go. Instead of doing `any` like we put in the other day, we could put in `Post`. `updatePost` should be a function that takes in a string and some text. `item.post`—is it used here at all? Nope. Okay, not exactly I was planning on doing, but fix the type as well.

Now we can keep adding to this file because we're going to keep on getting like a like model, a repost model, an attachments model—actually maybe not attachments model—but we can keep adding to here and then use them throughout the application that we see fit.

I'm going to save the clicking on creating a new post since we're already at a lot of time right now. But we have our basic homepage looking a lot nicer. We have this gray stuff—kind of—let's do `bg-white`. There we go. Okay, so now it's looking a lot nicer.

On `FlatList`, now that I'm doing this, you could do another thing too of on refresh. So you got to do `refreshControl`—waiting refresh—`onRefresh`. This is a cool part with hooks too. Typically when you're like having a loading screen, you have to do some custom logic to see when it's loading or not. But since we're using TanStack Query, we can do `isLoading` and then refresh. On pull down to refresh, call this again to update the items and then put the loading state. Let's just show that real quick. We don't actually need that item. Right now if we pull it down, you can see it load real quick but there's no new information. If we did a new post here and posted it, it wouldn't show. But if we pulled down the refresh, it shows new. Oh, that's confusing because I just put "new post here"—okay, so yeah, there you go.

In the next episode, like I said, we're going to make this clickable, maybe give this some functionality, and then be able to reply and see the threads on a detailed view. Hope you join me for the next one. Click subscribe, notification bell so every single time I upload a new video you get notified. Hope you join me for the next one. Peace.

### Code Example: TanStack Query Setup

```typescript
// app/_layout.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

export default function Layout() {
  return (
    <GluestackUIProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <Stack>
            {/* ... screens */}
          </Stack>
        </AuthProvider>
      </QueryClientProvider>
    </GluestackUIProvider>
  );
}
```

### Code Example: Custom usePosts Hook

```typescript
// hooks/usePosts.ts
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';

export const usePosts = () => {
  return useQuery({
    queryKey: ['posts'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('Post')
        .select('*, user:userId(*)')
        .order('createdAt', { ascending: false });

      if (error) {
        throw error;
      }

      return data;
    },
  });
};
```

### Code Example: Using usePosts in Home Screen

```typescript
// screens/home/index.tsx
import { FlatList, RefreshControl } from 'react-native';
import { usePosts } from '../../hooks/usePosts';
import PostView from '../shared/PostView';

export default function HomeScreen() {
  const { data, refetch, isLoading } = usePosts();

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <PostView post={item} />}
      refreshControl={
        <RefreshControl refreshing={isLoading} onRefresh={refetch} />
      }
    />
  );
}
```

---

## Building a Photo Upload Feature in Threads App - Expo Image Picker & Supabase Integration - Ep 10

Hey everyone, what is up? Welcome back to this series on how to build Threads from scratch. In today's episode, we're probably going to add some more functionality to this post—this new thread section where right now we could add some new text and post it, but right now that's the only thing we could do. We don't have any functionality around these buttons.

We're going to start off with the first one—the image picker. This one will allow you to access photos on your phone, post it to the thread, and then post it and then view it on the home. This is going to be a big one because we're going to connect with Supabase storage as well—a bucket in the storage section—which we have none of right now. We're going to create that bucket as well.

First thing we're going to do is let's create a function called `const addPhoto = async () => { ... }` and then wrap our `Images` in a `Pressable` event. How did that happen? It decided it was going to help me and then delete some of the other icons. Lovely. Okay, let's just keep what we have right now—we still have `addPhoto` and none of these others clicked anything yet.

Next thing you want to do is we're actually going to use the image picker library from Expo. If we go to Expo—Expo Image Picker—there's a little GIF that shows you what it actually does. In Expo Go, the nice thing is it does have a default set of images we can select to test them out, because that's going to be helpful. In the next one where you use the camera, you can actually use the camera functionality in Expo Go—so you have to use it on the device to actually test it. We'll be able to get most of that functionality being uploaded here.

We're going to install this library—`npx expo install expo-image-picker`. We do have to do one other thing—we have to add it in `app.json` or `app.config.js`—they're one and the same. We have `app.json`, so we're going to want to add it in our plugins. Right now all we have is `expo-router`. We're going to copy this whole array—it's an array of objects and it can be an array have arrays. Plugins—we have `expo-router`—that's just the whole item itself. But for image picker, we need to pass an array because it has options—`photosPermission`. This will allow you to ask the user to give permission to their photo feed to be able to post it on your Threads app.

Scrolling down a little bit more, it's a basic example—`ImagePicker.launchImageLibraryAsync()`—this will actually launch the image library and you can select the media types that you want to do. We're just going to do images right now. You can select the aspect ratio and then the quality, which is helpful because sometimes you have like a 10 megabyte photo quality in your camera and the app just shows small preview, so don't really need that big of a photo. You could save some space that way as well.

Let's copy and paste this and we're going to put this in the post card component. We can just copy this, turn this into an `async` function. Let's reload this app. Now remember, every single time you install a native module especially like this one—launch you're accessing native functionality—you're going to have to reinstall. If you're doing a development build, you have to do like `npx expo pre-build`—but I don't want to get too much into that right now since we're just using Expo Go. Of course it doesn't reload, so let's force reload.

All right, let's try this and then we click photo and we get access to the photo library. This is the default set of images. If we select one, you can see you can move it around, you could change it. I do want to change it to `0.1` quality—well, I did not like that. Let's try that again—choose—and we can see this gets logged as assets—we have height, the type, and the URI. The URI is the main one that we want to upload to Supabase. We're going to do `result.assets[0]`. Let's set the URI and then `let fileName = result.assets[0].fileName`—fileName is null. Usually what I do for fileName is I take—okay, you split this string and just get this last item. It has a unique ID and the type. That's what we're going to store the name as. `let type = result.assets[0].mimeType`.

Let's try that again—boom, photo choose. Okay, we got the file and then the type. Great. This type is going to be important because in order to upload to Supabase or anything really, you need to pass in the type because obviously it could be a PNG, it could be a JPEG, it could be a GIF—we're going to do that eventually—it could be a video. The storage needs to know what type of file it is.

First, we're going to just show this photo. Let's do `const [photo, setPhoto] = React.useState(null)`. We can just set it to the URI—we're not going to use type just yet. In here, we want to put it right below the input field. I'm going to do `Image`—we got to import `Image` from React Native. `source={{ uri: photo }}`—there we go. I don't know why the whole thing moved. Oh, I also like to add some border radius—makes it a little bit nicer. Yeah, I'll come back to this. I guess you have to dynamically set this height—or you could set it to `position: 'absolute'` but then you'd have to change the size of this divider. Not really important for right now.

Okay, so now we're showing the image right away. But if we were to post this new image here, obviously this is not going to post anything—there's no image. What we have to do is two things. We want to add a new key on our post—I don't know if I want to do `photo` because it could be other file types, so we're going to do `file` and we're going to do—remember, go to readme—`npx prisma db push`. Usually it's pretty safe to do this because we're just completely adding a new optional field. Now if it was a required field, it might delete all of your data from your database to start from scratch. Keep that in mind—this only worked well because it's optional and doesn't relate to any other table.

Next thing we want to do is create our bucket. Right now we don't have a bucket. We're going to create it—it's going to be called `files`, it's going to be `public` for right now. But even if it's a public bucket, you still have to add permissions to it. That one confused me a little bit when I first started doing this, because you think okay—public means like anyone can access, upload, download, whatever it may be. But you still have to add policies to it. We're going to add a new policy and it does give you a bunch of different options. Allow access to JPEG images in a public folder to anonymous users—to their own level. What you technically want to do is give access only to those who are authenticated to their own bucket, but you could allow anyone to read from any bucket.

For right now, let's do—bucket ID is `files` and the extension name—we don't necessarily want to restrict it to the extension name of `jpeg` because we're going to have GIF files as well. Lower folder name is `public` and they're anonymous. I feel like every single time I do this I do something a little bit different, so we'll see what type of errors we get here. Select, insert, update—we're probably going to come back to that in a second.

The next thing I want to do is if we go to Supabase—storage—upload, you have this example: `supabase.storage.from('files').upload('public/avatar1.png', file)`. We're going to copy and paste this one. Go back to card and we're actually going to create an `uploadFile` function outside of here. That's because we're going to upload different types. For consistency purposes, let's just create here—`uploadFile`—we're probably going to move this function to its own file eventually.

Okay, I'm passing a URI and a type. We have this import Supabase—`supabase.storage.from('files').upload(url, file)`—you can pass in cache control and `upsert`, but we're just going to keep it simple for right now. `uploadFile`—okay, so the reason this is yelling is because we need to turn this into a form. Before uploading this file, you need to save it locally and then upload it to Supabase. What that looks like is `new FormData()`, `formData.append('file', { uri: uri, type: type, name: uri.split('/').pop() })`. Remember this is what I was saying of like I want to split the URI—which is just a local URL instead of `http`—it's `file://`. Looks like a URL—we want to split it on slashes and the last item in the array would be like the ID, the file type. Let's see what it wants—`formData` for right now—`uploadFile`.

Let's see kind of error we get here. "Access denied, unauthorized"—that was close. Okay, since we're getting the row level security, we're going to try a new policy here. Actually what we want to do is our custom. Bucket ID is `files` and the `auth.uid()` equals the storage.folder name. Do select, insert, update—delete public. Let's try this again—same thing. Oh, wait, we actually want to change the name of this. The file structure—`userID/`—I think I want to do `posts/` actually. Let's just try this for a second—there we go. Okay, so the reason it worked this time is because—let's double check that here—it's because the policy we just put in says we want the bucket ID, we want the destination of the bucket to include `files` and then slash the UID so that's the user ID is to be the folder name. That's why we passed in here. Now we could store all the images by user.

Next thing we want to do is upload this data—this path—to our post. We want to do `updatePost` but I think right now `updatePost` only passes in a text and an ID. Instead of a text ID, we want to do an input—actually let's put `key`, `value`. There we go—that makes more sense. This means that we could pass in any type of input—you could put in text, you could put in file, you could put in whatever you want on that post. As long as you put it in as a key-value and have to make sure that IDs match each other.

Let's try this. We're also going to have to update—yeah, it's going to yell at us right now because let's update `PostCard`. Let's make sure this still works actually with just regular text. We have `postId`, `text`—and then `text` is the key which is called `text`—so that has to match whatever the field name is. For `file`, we're going to pass in `file` as a string and then `text` is the value—which is yelling at us because TypeScript—we haven't updated our types. Let's do `interface PostCardProps` and then it's easier to read that way. Updated—okay, that works.

We want to leverage that same `updatePost` with what we're getting returned—`data.path`—so yeah, this is the file name itself. We want to do `if (data) updatePost(postId, { file: data.path })` and then `setPhoto(null)`. This `setPhoto` allows us to upload it locally to show it locally. It's nice because it's super quick—you already have this file on your device, so that's why it shows up so fast. But if you were to wait to get this response from Supabase, you would have like a long pause and would make it look like it's not working. We only want to update the post itself with the full URL because right now this is just showing the file URL—this is updating the remote Supabase URL.

Now theoretically we should have that file field updated. But let's double check—`onPress`—`supabase.from('Post').select('*')`—we could `console.log(posts)` and try this again. Click post—so then we have file ID, "waterfall" text. It's actually going to show a waterfall, but it should be there—it's just not accessible. Wait, what happened here? Oh, so we have a bunch of different images. This is the one we just uploaded and you can see it's all in the folder of this user.

We know how to get it on the front end. Here is where we want to do the next step—this is turning into a long one. Next step is—since it's a public item, there's two different ways to get files from Supabase. You could download it, you can list it, and you can get a signed URL of it—if I ever get to that. You create a signed URL. But since this is a social media app, we made the bucket public and so you should need a signed URL. Instead, you can do `getPublicUrl` and even then we don't even need to call this every single time. This just returns a URL.

But since it is public, we know what the URL is going to be. What do I mean by that? If we go to home view—where do we want to put this? Text, username, time—we want to put an image here. If `item.file` exists, then show image `item.file`. Let's import `Image` from React Native. Instead of just this, let's say I just copy and pasted this example—let's turn into a URL. `https://[project-ref].supabase.co/storage/v1/object/public/[bucket-name]/[path]`. What we want to do is find our specific Supabase ID. Instead of this full URL, `process.env.EXPO_PUBLIC_SUPABASE_BUCKET_URL` and then it's just going to be a matter of guessing the full `item.file`. The other thing we need here is the `post.userId`—in this case it's always going to be us, but since we're testing—oh, there we go.

Okay, so it was two things—our URL was a little wrong and then so now we can see this is going to be your Supabase account ID, and then `/storage/v1/object/public/`—that's because we put the folder as `public` and then the file name is `files`. In that `files` bucket, we have like child buckets—everything has a parent-child association apparently—of the post's user ID and then the actual file name which we're storing on the post itself.

Let's do one more thing—let's make it look a little nicer with this `rounded-lg`—consistency is key. Here we go. Okay, so let's try one more from scratch. "This is a new post"—remember let's reload—and oh, there we go—got a little scared there—thought it wasn't going to show up. Now we have the ability to create a new post with an image while uploading it to our Supabase public bucket.

Remember, see it's `public` and `files`—that's where like the name `public` right here and then `files` comes from and then the rest they're filling in through the path of that specific image. They're looking for the user—this is all the user's bucket and these are all the images that they will have posted.

There we go—our posting functionality is starting to get more in-depth. With this, the next one we're going to actually use the camera itself, but we're going to use the same upload functionality. That's why we might want to change this and put this into its own file just to clean it up a little bit. It's going to have the same exact format—you're going to pass in the URI and even for GIFs as well—GIPHY—we're going to download the image from GIPHY.com and then upload it into a specific type, specific name, and URI. But it's all going to use the same exact format and you're going to update the post the same way. That's why we just did a generic field name of `file` instead of `photo` or `video` or `GIF` so that we could use any type of file in that post and then render it appropriately.

Hope you join me for the next one and see you next time. Peace.

### Code Example: Uploading Images to Supabase Storage

```typescript
// screens/post/Card.tsx
import * as ImagePicker from 'expo-image-picker';
import { supabase } from '../../lib/supabase';

const uploadFile = async (uri: string, type: string, postId: string, userId: string) => {
  const formData = new FormData();
  const fileName = uri.split('/').pop() || 'image.jpg';
  
  formData.append('file', {
    uri: uri,
    type: type,
    name: fileName,
  } as any);

  const { data, error } = await supabase.storage
    .from('files')
    .upload(`${userId}/${postId}/${fileName}`, formData, {
      upsert: true,
    });

  if (error) {
    console.error(error);
    return null;
  }

  return data.path;
};

const addPhoto = async () => {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    quality: 0.1,
  });

  if (!result.canceled) {
    const asset = result.assets[0];
    const path = await uploadFile(asset.uri, asset.mimeType || 'image/jpeg', postId, user.id);
    setPhoto(asset.uri);
    updatePost(postId, { file: path });
  }
};
```

### Code Example: Displaying Images in Posts

```typescript
// screens/shared/PostView.tsx
import { Image } from 'react-native';

const imageUrl = `${process.env.EXPO_PUBLIC_SUPABASE_BUCKET_URL}/${post.userId}/${post.file}`;

{post.file && (
  <Image
    source={{ uri: imageUrl }}
    style={{
      width: '100%',
      height: 200,
      borderRadius: 8,
      marginTop: 8,
    }}
  />
)}
```

---

## Building a Threading App from Scratch: Integrating Camera and Photo Uploads | Episode 11

Hey everyone, what is up? Welcome back to this series on how to build Threads from scratch. In today's episode, we're going to keep on adding more functionality to our post or thread functionality. In the last episode, we were able to update the post by using our photo library—pick a photo, choose it, upload it, and then post it as a photo. We're just going to expand on that but actually being able to use the native camera of the device.

One thing to keep in mind is that when you're doing native functionality especially with the camera, it's not going to work on Expo Go in the emulator. One of the cool things about Expo is that they have an app called Expo Go—if you look in the App Store and download it and as long as you're on the same Wi-Fi as your computer and your phone, they should sync up.

You'll see at the bottom here I do have a few new warning messages and that's because I just upgraded from Expo 51 to 52. The reason for that is because Expo now forces you to get on the latest version if you want to use Expo Go. That is one of the downsides recently—it's been pretty easy since 50 going from 50 to 51 was pretty straightforward, 51 to 52 is straightforward. So as long as this continues, I think it's fine. This latest version is on React Native 0.77 which is nice as well—the new architecture.

First thing we're going to do is actually get it running on our device. For this tutorial, I have it on the device as well, so you see I have the emulator on this side and then I have my actual device on this side. We'll see what that looks like once we install the Expo Camera.

First thing we're going to do is actually add a new route. What we want to be able to do is click this and have like another modal pop up and we can just use it as a route and it take over the whole screen. First thing I'm going to do is go to `app`—create a new file `camera.tsx`. Let's copy and paste this, replace `Card`—it doesn't currently exist exactly. Not `tabs`—we want to go to layout and then we just want to have the same exact view—no header and we want it to do `presentation: 'modal'`.

Let's create a new folder in `screens/camera` for consistency purposes—`index.tsx`. There you go—the warning goes away. Let's copy it—basic file. We're going to be able to route to it from the icon. Let's create a `Pressable` event and then import Expo Router—`router.push('/camera')`. Okay, let's see—yep, the whole screen.

Let's then add Expo Camera. Keep in mind, Expo Camera does work in Expo Go on the app, but there are a lot of React Native specific camera functionality that has a lot more functionality in it—like editing the photo and maybe adding tint or some type of emojis on top of it. Some of those they don't work with Expo Go, so you have to do like a `npx expo pre-build`. One was because you would have to eject from Expo for certain functionality. But now with pre-build, it's kind of like a no-brainer question and answer—it should definitely start with Expo because it gets you up and running pretty quickly. If you ever need to do native functionality, you could just do pre-build instead while still using Expo.

We're going to do `npx expo install expo-camera`. We do have to add a plugin. Speaking of native functionality, this is what the plugins do—it's saying okay, this Expo Camera module you need to add some specific native functionality and that's what it's adding. Some permissions in `Info.plist` for iOS and then for Android it's adding native functionality to both devices. We're going to add that in `app.json`. If you don't have `app.json`, then you have `app.config.js`—same thing. We don't need to record audio and we don't need microphone permission for a photo. Neither device likes it but especially Apple, so you might get rejected from the App Store if you do that if you have to be explicit and explain clearly to the user why you need permissions—like asking for location permissions and not ever actually using it or using it without telling them why.

Okay, so now we have this. Let's do `npx expo start`—let's get this up and running again. While that's getting running, we're just going to copy and paste this example. Basic camera usage—it's very basic, doesn't even take a photo, it just shows you the view. But at least it's a good example to get started with.

We're going to copy and paste that. We're going to end up removing honestly a lot of this. Something's wrong with this—it keeps loading weirdly, but I'm just going to show you this in a second because we're going to revert to using the device itself. If we click on this and then click on the camera, it has a black screen and it won't be immediately clear why until you go to the device and try to do the same thing. I feel like there's definitely a bug in the latest Expo version where it doesn't do full screen.

Okay, camera—and now we can see it's the same functionality—it works on the device but it doesn't work on the emulator. We're just going to throw this one in the back for right now and start using the device. All it shows is the camera view—you see I'm moving around.

What we want to do is change a few things. We don't care about facing forward or back, so we're just going to default to back. Let's import `Camera`—oh, just `type` refers to a type but is being off—`CameraType.back`. Let's remove this for now—we don't need this functionality. `CameraType`—if there's no permissions, we could just return no—I'll keep that there for now.

On first load, since we're in development it's not going to ask, but you'll want to request permissions if they didn't already give you permission. We could replace this with NativeWind. Let's go down here—we're going to get rid of some of this `StyleSheet`. So that `Camera` is just `flex: 1`. `className` won't work here—it won't give you an error but it just won't work either. Yeah, see. What we want to do is just use inline style right here since it's just `flex: 1`. Just do that. The view in here—`flex: 1`, `bg-black`. Just keep that there for now.

Flip counter—I'll `justifyEnd` and then `itemsCenter`. We have that flip camera. What we want to do is actually let's do some padding—yeah. We want to actually replace this flip camera with an icon just to take a button like a photo. Do like a `Circle` from Lucide icons. Let's make it a big circle—yeah, that works. Right now on click doesn't do anything.

What we want to do is actually take a photo of this. In this example, it doesn't show you how to do that, which is interesting. This one does the screenshot. What we want to do is create a reference to this camera. Let's call it `cameraRef` and then `const cameraRef = useRef(null)`. Import React. On this camera reference, we have access to `takePhotoAsync`. If `cameraRef.current` exists, we do `cameraRef.current.takePhotoAsync()`. Let's replace `takePhoto`.

Now what we do is just press this button and we could see similar to what we saw yesterday with the image library—we have the height, we have the URI, and the width. It doesn't give us the type, which is interesting—surprised it doesn't do that. But the main thing we need here is the URI. We want to use like the same functionality of uploading this file to Supabase. That's what I said yesterday—the other video—I wanted to abstract this into its own file because we already use it in other places, but I just kept it in this file for simplicity's sake that moment. We're going to have to abstract it now.

What we want is this `photo` and we want to return it and update the post. When I did in the past is using like params and like passing the ID back and forth. You get like pass the ID from—I keep touching—pass the ID from this because you could have two different threads, three different threads, and each one of them can have their own different photo. Since this is a different route in Expo Router, you have to pass it through as params. Remember with Expo Router, we can't just like pass in the whole object. I got it working before, but honestly it was a little messy.

What I want to do this time is create another provider. We have our auth provider that gives us a lot of functionality globally to the user like create user, update user. We're going to do a similar thing with post because there's just so much functionality with this post. We're only on the second item—we have access to the photo library, we have access to the camera, we're going to create a new GIF tab and another route, we're going to use a location—that's another route. Instead of passing params back and forth updating those items, it did get messy before. I want to create a provider instead.

We're just going to copy and paste this whole thing and create a new file called `PostProvider.tsx`. I'm just going to remove everything—`PostProvider`, `usePost`—yeah, that works. Remove all the context—`PostContext`, `PostContext`—okay. This is a super basic provider for our post. Of course we have to add it to layout, so we can just put it below `AuthProvider`. Now whether we're on the tab screen, post screen, the camera screen, we'll have access to this global Post provider. It just makes it easier to update the post as we go through no matter what route we're on—if we're on a different route, a sub-route, whatever it may be.

What we want to do is first go to this card. We have this upload functionality—this `addPhoto`—we can move this functionality all to the provider. Let's copy and paste all this. Let's go through this again. We have `defaultPost`—we get in—these are `auth`—so remember since if we put this Post provider above `AuthProvider`, we wouldn't have access to the user. That's why you want to make sure you put it below it.

We have our default post—`userId` of the current user. We do `updatePost` or `uploadPost`. I'm just trying to abstract some of this stuff. `updatePost`—what we're going to want to do is pass down this `updatePost`. I don't know if we need `posts` just yet because I think we're just going to do all the functionality in here.

Let's move some—`setPhoto`—in here let's change this first. Actually technically we should be able to comment that out and then see what errors we're heading. `setPosts([defaultPost])`—oh, add this. Okay, so we can create a new function that just does this—`addThread`—doesn't take anything—`uploadPost` doesn't take anything. Then we could create `usePost`—import our post provider—`post` doesn't exist—we don't need it right now.

Down here—Place—`addThread`—okay, we do have to pass down `post` because I got a loop—so that makes sense. So `post` here—`post`—probably get a bunch of errors right now. I just want to make sure this works okay. So `post`—let's import it. We are going to have to do something with that idea because this is a reply. We'll have to like do something on load to pass in thread ID and update it—we should come back to that.

Okay, I am already starting to like this even though it's probably going to break something. To take out some of the logic out of here—`onPress`—so this should be `uploadPost`, `addThread`, `userAvatar`, `updatePost(item.id)`, and then—add to—works. Yeah, thing is if we do this again—now see before on cancel, since that state was local, now it stays the same. So we might want to add another functionality—so like on cancel, it doesn't only `router.back()`, but we want to not update post—maybe clear—like `clearPost` and then `setPosts([defaultPost])`. You don't have to do that, but maybe it might be confusing if you come back and now there's already three things added. So now if we do it, cancel and go back—yeah.

So in here now, we can do `uploadFile`, `addPhoto`—we can move this as well. It doesn't know exactly what posts you're on, so you want to pass in ID string—and then pass it ID which would be a post ID. `uploadFile`—this could stay in this card but we still need to pass and post ID. `postId`—and then we can export `uploadFile`.

So `uploadFile` here—passing—yeah. This is really the main reason why we're doing this—so we have access to this `uploadFile` function that we call on both the image library and the camera, no matter what page you're on. Import it from Post provider. This actually works because now we get `setPhoto` locally so it's fast, and then also upload it and update that post. If no results, not then return—`updatePost`.

Now we can actually pass this from here and instead—and on card, we don't need to pass it through because it's global now. Still want the `post` because we're looping through in this item. Okay, let's reload and then try this again to make sure the post functionality—the image library—still works. We do this—keep current selection—yeah, you can see the post. Okay, so that works still. Always be refactoring.

Next thing you want to do is use this from the camera. Now we have access to this `uploadFile` that we import into this camera. We need to do `const { uploadFile } = usePost()`—let's import it. We have the photo already. Before we do this actually—what we didn't do yet—just like in the image library, we want to store it locally as well. So we could do `setPhoto` and we do the same thing so we could show that photo before we go to the next thing.

We do like if `photo` then `photo`—let's import it from `react-native-svg`—and in here we're going to do—for return it—`position: 'absolute'` because we want to show like it like a checkbox button so that if we like it, we can use the photo. I want to do a `CheckCircle`—let's see if I guessed that right—`CheckCircle`—`setPhoto`.

Let's try this—use the camera, click photo—so now it's checked. That's good. On this check, we already took the photo, we already set the photo URI. Honestly we could like upload it as well—`uploadFile`. This one doesn't have the type, so we have to like create the type—we need `image/jpeg`. Let's go back to path. In `uploadFile`, we need the ID, the URI—so let's start with those two. The ID of the post—we don't have—so what we need to do is `threadId` and then when we come to camera, `router.push({ pathname: '/camera', params: { threadId: postId } })`. Let's make sure—get that—yeah, so you can see it down here—we have the thread ID. We're going to pass that to `uploadFile`—we have the photo URI, we have `image/jpeg`, and then we need the photo name. We need the type and the name.

Remember in the photo URI, we have the name—the path—this doesn't exist. We have the photo URI, so we can do `let name = photoUri.split('/').pop()`. That's the file name. We're going to do `fileName.split('.')`—and then this should be the extension. If no photo, return. If `cameraRef.current` and `threadId`—and then if no file name, return.

Okay, so now we got `uploadFile`—we got `threadId`, `photoUri`, `image/jpeg`. Let's do this. If that's successful, we want to click this and it's going to be `router.back()`.

So—permission, permission are granted—if not, request permissions. If there's a photo that's local, then show the photo. If there's no photo, then show the camera view. Be able to take a photo, call that function, get the photo, set the photo URI, and then get the file name from the `.split('/')`—so get the name of it. Let's pass—let's keep this in the provider. We don't want to put it on the post because it's going to be different—this is just the local URI. We do `setPhoto` and then pass it in. Let's clean this up.

Okay, here we don't have `photo` anymore, so we want to do is `setPhoto` here so then we have access here as well. Okay, finally there we go. If we pick an image from the image library, it would actually overwrite it—yeah, I see how fast that is too—it's so nice. If we were to just do—okay, that's a bug—that's a fun one. Let's do this—`onPress` we want to `setPhoto(null)` on both that one and this—`addPhoto`—in here let's try this. So now—yeah, there we go—so now it clears out the photo because you can upload another one. Boom, yo. Then I got to press post. Let's see if that post button did—I fix that—`onPress`—`post`—`uploadPost`—`flow`—post—`Survivor`—if no error—`router.back()`—hey, there you go.

Okay, so now we changed a lot of things. Let's recap real quick because this is already a long video. We moved all of our functionality because we're going to use different pages. Right now on image library, it's just a child post—so this is a new route. We want to be able to actually set the photo to—on upload—`clearPost`—`setPhoto(null)`—all there.

What we did is take all the functionality that we have and consolidate it so it all has access to `uploadFile` and `uploadPost` and `updatePost`. It's just easier to consolidate and also easier to manage state across multiple files. Right now we only have one extra route—this route right here—this is a different route, but we're also going to have a different route with the GIF, the next one, the location one. Hashtag will be the same one but because this is a popup that's a child one, but this is a different route—you don't want to have to pass params back and forth—it does get a little messy. This way we can consolidate all the views to themselves and import the functionality we want. We need `uploadFile` to both—`uploadFile`, `setPhoto`, and `photo` to both—this one to be able to show us taking a photo and then we also need it for the library as well. We use the same one so we override each other. That makes it a lot simpler.

We're going to keep adding to this Post provider. Next one we're going to do is we're going to create a new route for the GIPHY library and attach that to it. Hope you join me. Like and subscribe and click that notification bell so that every single time I put up a new post, we could finish this Threads app together and get it launched into the App Stores. Hope you join me for the next one and peace.

### Code Example: Post Provider for Global State Management

```typescript
// providers/PostProvider.tsx
import React, { createContext, useContext, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../screens/auth/AuthProvider';
import * as Crypto from 'expo-crypto';

interface Post {
  id: string;
  userId: string;
  text: string;
  parentId: string | null;
  file?: string;
}

interface PostContextType {
  posts: Post[];
  setPosts: (posts: Post[]) => void;
  addThread: () => void;
  updatePost: (id: string, updates: Partial<Post>) => void;
  uploadFile: (uri: string, type: string, postId: string) => Promise<string | null>;
  clearPost: () => void;
}

const PostContext = createContext<PostContextType>({
  posts: [],
  setPosts: () => {},
  addThread: () => {},
  updatePost: () => {},
  uploadFile: async () => null,
  clearPost: () => {},
});

export const PostProvider = ({ children }: { children: React.ReactNode }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const { user } = useAuth();

  const addThread = () => {
    const parentId = posts[0]?.id || null;
    const newPost: Post = {
      id: Crypto.randomUUID(),
      userId: user.id,
      text: '',
      parentId: parentId,
    };
    setPosts([...posts, newPost]);
  };

  const updatePost = (id: string, updates: Partial<Post>) => {
    setPosts(
      posts.map((post) =>
        post.id === id ? { ...post, ...updates } : post
      )
    );
  };

  const uploadFile = async (uri: string, type: string, postId: string) => {
    const formData = new FormData();
    const fileName = uri.split('/').pop() || 'image.jpg';

    formData.append('file', {
      uri: uri,
      type: type,
      name: fileName,
    } as any);

    const { data, error } = await supabase.storage
      .from('files')
      .upload(`${user.id}/${postId}/${fileName}`, formData, {
        upsert: true,
      });

    if (error) {
      console.error(error);
      return null;
    }

    return data.path;
  };

  const clearPost = () => {
    setPosts([
      {
        id: Crypto.randomUUID(),
        userId: user.id,
        text: '',
        parentId: null,
      },
    ]);
  };

  return (
    <PostContext.Provider
      value={{
        posts,
        setPosts,
        addThread,
        updatePost,
        uploadFile,
        clearPost,
      }}
    >
      {children}
    </PostContext.Provider>
  );
};

export const usePost = () => useContext(PostContext);
```

### Code Example: Camera Screen with Photo Capture

```typescript
// screens/camera/index.tsx
import { useState, useRef } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Camera, CameraType } from 'expo-camera';
import { Circle } from 'lucide-react-native';
import { usePost } from '../../providers/PostProvider';

export default function CameraScreen() {
  const [photo, setPhoto] = useState<string | null>(null);
  const cameraRef = useRef<Camera>(null);
  const { threadId } = useLocalSearchParams<{ threadId: string }>();
  const { uploadFile, updatePost } = usePost();
  const router = useRouter();

  const takePhoto = async () => {
    if (!cameraRef.current) return;
    const result = await cameraRef.current.takePhotoAsync();
    setPhoto(result.uri);
    const path = await uploadFile(result.uri, 'image/jpeg', threadId);
    if (path) {
      updatePost(threadId, { file: path });
    }
    router.back();
  };

  return (
    <View style={{ flex: 1 }}>
      <Camera
        ref={cameraRef}
        style={{ flex: 1 }}
        type={CameraType.back}
      />
      <View
        style={{
          position: 'absolute',
          bottom: 40,
          alignSelf: 'center',
        }}
      >
        <TouchableOpacity onPress={takePhoto}>
          <Circle size={64} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
```

---

## Mastering GIFs: Search and Post with Giphy in Threads | Episode 12

Hey everyone, what is up? Welcome back to this series on how to build Threads from scratch. In today's episode, we're going to continue on adding functionality to our post. In the last two episodes, we added this ability to access our photo library to be able to post. Click one real quick—we added the ability to add the camera. Right now we're back in the emulator so it won't show any images. Next thing we want to do is this next icon is GIF. We want to be able to search GIFs and then post a GIF just like you would a photo from the library or from the camera.

Again, we're going to use the same upload file functionality that we created for both the camera and the photo library, but add a little bit of extra logic in there to account for a GIF versus a JPEG. Let's get started.

What I actually took—a screenshot—this is what we wanted to look like. It's going to be a new page, same modal type of thing. It's going to be a modal on top of a modal. We're going to search the GIFs. Once we click a GIF, then it's going to go back to this post page and then post it just like you would a photo, but of course as a GIF.

First thing I'm going to do is actually add the route. Let's do that and go to layout. Just going to keep on adding routes here. Just like camera, I'm going to add this—let's just do `gif` and then add the file `gif.tsx`. Screens—`gif`—that doesn't currently exist. Let's add a new folder, put some default text there for now, make sure shows up. Click reload—go back to our card—add a little button to this. We're going to keep on going down this line and add a press event to each one. `router.push('/gif')`—and there we go—there's our new route.

Okay, so next thing I want to do is let's get this like little input text input. We're going to go back to Gluestack. The cool thing about this one is it has a little—a bunch of types—so it makes adding this like little search icon pretty simple. Let's see an example—I think they give examples for the inputs. Yeah, there we go. This is a perfect—this is exactly what we want to use—input with icons. We're actually going to just copy and paste this one.

Let's go over to—and then let's see if I get—no, that worked surprisingly well at first try. Look at that. Keep in mind this how it's passed in the input icon because I actually made a mistake of trying to pass it in as another file like this, but it's going to yell at you—yeah, of course. So it is a little bit different than typical. Input icon—as—and then you pass the icon without any brackets. Let's see—maybe we do a `VStack` to import it.

What if we put `className="p-5"` here instead? There we go. Oh, yeah—there we go. I want to add some spacing as well—`p-2`. Here we go. So now we have our input—perfect.

Okay, now that we have our inputs, we want to actually do something with it. Let's add `const [search, setSearch] = useState('')`. Let's import React. Let's remove this text from before. Do `value={search}`, `onChangeText={setSearch}`. Okay, so now we actually are storing the value in this `search`.

Next thing we want to do is integrate with the GIPHY API. With GIPHY, you don't actually have to pay—you are rate limited. We're going to come to that in a second. You can sign up for GIPHY for free and just get an API key. We already did that and put it as an environment variable.

What we're going to do is then create a hook called `useGif`. Could use `useGiphy`, `useGif`—whatever. Let's copy and paste one of these hooks so we can just delete it. `getGifs`—`useGifs`—okay. We don't need Supabase here. The API we're going to use—what we're going to do actually at first on load—which is this on load—and it's going to just get trending which is cool because then it changes with the holidays, so right now showing holiday-based GIFs. Once they start typing in, you could do the search endpoint so you can update that view.

What we're going to do—`useQuery`—going to do `const API_KEY = process.env.EXPO_PUBLIC_GIPHY_API_KEY`. Let's make sure we got the right syntax—`https://api.giphy.com/v1/gifs/trending?api_key=${API_KEY}&limit=10`. We're going to limit to 10. Like I said, you are rate limited, so this is one way to limit it—the amount of GIFs that actually show up because especially during development, every single time you reload the page it's going to reload that API endpoint as well. It helps with that query, but every single time you type in we're going to want to update the search. We're going to use a `debounce` function to fix that.

At first, let's just import it as is. Let's import our hook—and then I don't understand why every single time I copy and paste the file and then you just retype the same thing and it goes away—TypeScript time—gotta love it.

The next thing you want to do is add a `FlatList`. Let's do `FlatList` and then import from React Native. Right now we'll just import text—light on that title. Let's also log the data that we're going to get. Remember this runs on load, so this should call this trending API as soon as you reload this page. We could see "unauthorized" of course. Okay, I just realized we just named this wrong. We had the right API key but I put `EXPO_PUBLIC_GIPHY_API_KEY`—and that's so that the front end—you have to put `EXPO_PUBLIC_` for the front end to be able to read API key. Let's reload real quick—I didn't actually retest it but 99% sure that was the problem. Let's try it again—so we go post, click GIF—there we go.

Okay, so not exactly what we want to show, but we have this long array of data of items that we want to show. We got a bunch of different things in here. The main thing we want is so we have an `embed_url`, `id`, `import_datetime`, `alt_text`, oh even the username. The main thing we want here is the URL. What we're going to do is actually we could actually store this URL as a different field into the post, but I want to treat a photo from the library, a photo from the camera, a GIF, and even if we do recording or maybe not location—I want to treat them all as the same. That's why we put a generic `file` key name on the post. What we're going to do is actually download this file to our Supabase account and then show that URL instead of this URL. We could just show this URL because actually we're going to do that in this `FlatList`—so we show see what that looks like in a second.

Let's just do that right now. Let's import `Image` from React Native. So it's `item.images`—is it `images` or is it `url`? Interesting—let's see what this—I don't think that's right. Yeah, so it's `item`—it should be `item.url`. Let's do height 100, width 100—it's going to be small. Okay, there we go—so very tiny.

But I think what we want to do is just cover—do the same thing we did here—each one uses about one third of the screen. If I remember correctly, we can do—well height doesn't want to be one third—so height and let's just see what happens. Of course—I do height 100, width `1/3`—and then in here I wonder—columns instead—maybe okay. I think we just have to reload—should work or not. Okay, so we just had to add a number of columns. But interestingly enough, `item.url` doesn't always exists even though it showed up that one time. Instead we used `item.images.original.url` and then they showed up.

Okay, so then we want to do—maybe—there we go—put some margin around the corners. Now we got a bunch of items. We're only showing this many items because that's what we limited the API to. We can just change that if we were to do like `limit=18` and then reload—and then now we got a full list of items. You could call more items as you scroll down, but that's good enough to fill up the whole screen.

Next thing you want to do is actually we already made this clickable. Actually let's get rid of this `console.log` to show all of them because can't see anything otherwise. Now it's logging actually just log the URL. Okay, perfect—so now we get the URL. This is the URL that we want to download.

But first let's implement search. We do `export const searchGifs = async (query: string) => { ... }`—actually we don't—so let's fix this for a second. We don't need to export both of these—it doesn't hurt but we don't need it because we're just going to use both of them in here. All we need to do is export `useGifs`. In `searchGifs`, we're going to pass in a query string and this is the different API that we're going to use—`https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&q=${query}&limit=18`. You can do stickers as well—what's the difference between stickers and GIFs? I'm not really sure.

So `v1/gifs/search`—API key—same API key—and then our `q` and then we're going to limit to 18 as well. What we do is in here—`query`—and then if there's a `query` passed in, use the `searchGifs` function. If there's not, use `getTrendingGifs`.

Then let's go back to our file. Search right now is empty—actually let's need reload to make sure this still works—make sure it still loads everything—yeah, perfect. What we want to do is type something in—"t"—there you go—"hello"—okay, our search works. Problem is though that just called the API 1, 2, 3, 4, 5—five times. Every single time this search input changes, it calls the API and you're actually limited to 100—I think it's 100 API calls per hour on the free version. You can imagine you're going to hit that limit pretty quickly.

What we want to do is we created this `useDebounce` functionality. You can also import it from a library called `lodash` that does it—which has a ton of different functionality—but all we really need is `debounce`. We just create our own. This just sets a delay of 500—we could pass in more if we want but this is the default. You pass in the value that you wanted to debounce—or wait to input—there's a timer of 500 milliseconds—half a second. Once that half a second passes, then return that item.

You could do here—let's pull this in—`import useDebounce from '../../hooks/useDebounce'`. Instead of passing in the search directly here, we pass it into the `debouncedSearch`—just hold off for 500 milliseconds and then pass it into data. Let's see what that looks like real quick—if we just do search—let's log—see how it gets—this is how many times it's been—it would call `useGifs` if we just use `search` directly—every single different I typed something that reloaded every single keystroke. But with `useDebounce`, it does—"hell"—see how it logs a bunch of empty things and then it only gets the last thing—so "testing"—so it only calls it—it's still calling it two times which I'm not really sure why it's doing it two times—but two times is still a hell of a lot better than 20. You could also increase this to 500 or 5000 which would be 5 seconds which would be a little ridiculous—"hello"—and one, two, three, four, five—and then it searches—so that's way too long. But you can change it to whatever you want. We're going to change to 500 milliseconds. Use debounce—and then if there's no value, it goes back to trending which is nice.

Next thing you want to do is do something on click. We want to be able to download this GIF file. We're going to use the same—let's see—the same functionality from `uploadFile`. What we want to do though is to be able to account for—let's just show—let's see what this logs—`new FormData()`—URI—we're just going to log the URI because everything we've passed into this `uploadFile` to this point has been like a file call and stuff—so a local file. Right now we have a GIF or `https`—what we're going to want to do is account for handle `https` files differently because we want to download them first.

Let's go to our GIF file. Let's do—we're going to create a function called `const handleUpload = async (url: string) => { ... }`. Actually we don't even need to create a new one—we already have one. So let's import `uploadFile` from the post provider. Of course, import the post provider. Remember this `uploadFile` takes in an ID, a URI—which is the URL right now—and type which would be `image/gif`, and then the name of the file.

To make it clear, actually `handleUpload`—this is going to be—we don't have the post ID. We need to just like we did before when we navigate to this page—let's comment this out for now. When we navigate to this page, we need to pass in `threadId`—but then we need to actually pass it when we navigate to this page because we're not doing that right now.

Let's go back to card. Just like we're doing right here, let's do the same exact thing—`router.push({ pathname: '/gif', params: { threadId: postId } })`. Now when we go to this page, we should—want to close some of this stuff confusing me—this should be `threadId` as string. Then the URL, then `image/gif`—that's the type of file it is. `url.split('/').pop()`—that's the name. Let's make sure that's all correct. `console.log(name)`—let's try that. So the name would be `gif.gif?`—all this. So maybe we split on `?` first, get the first item, then split and then pop. Let's try that again—so it's just `gif.gif`—that works.

Although since we only have a folder of the user ID, you're going to this means you're only going to have one GIF ever. Let's use `Crypto.randomUUID()` just like we're using—if I could find it somewhere—oh, I moved it to post provider—so like we're using `crypto.randomUUID()`—we could do the same thing with GIF because that's too generic of a name—that's just not going to work. Let's do `name =`${Crypto.randomUUID()}.gif``. Yes. Remember we want to import—I think it's `import * as Crypto from 'expo-crypto'`—consistency is key. There's a million ways to do the same thing in coding, but I think the important thing is to keep consistent.

Okay, so now we have the name. Let's log the name just to make sure. Okay, perfect. So now we got our name, `image/gif`, and then `threadId`. I still—this probably still not going to work—but press handle upload—okay, it's not going to work because—oh, this is sorry—this is logging the URL from this upload function. Let's `console.log(data, error)`—so this is the URL and then—oh, actually it worked. So the full path is `files/` and then the ID and the path. Okay, I thought we were going to have to make some changes. Let's check to see that `d1b`—let's reload—`d1b`—there we go. That file is very large, but it worked.

The next thing we want to do is we want to dismiss this on click and then show it where we would show the post. Let's remove this. So this should call `storage.from('files')` with the ID, the file, and the data path—so that should already be set. I think we might have seen it real quick but then it disappeared. Let's do `handleUpload`—so it uploads it—once it uploaded, we want to do `router.back()`. Let's import `router`. Let's try this one more time—wow, that took a while and it's not showing up. Let's see what's going wrong here. Oh, and it took a while because we were waiting for the file to upload.

What we could do is just like we did in the other ones—for it to show up quicker—let's set photo—let's see if that works actually without uploading a file. Yeah, here we go—that works. But it's not working as—let's make sure we don't have to wait for it because it's going to take a little while in the background. Let's cancel—start from scratch.

Okay, let's make sure this post gets updated—of long post—so now I can see it logging—this file is null—and then click this guy—then the file is updated—okay, that worked. Let's post—reload—oh, okay, it just took a second—perfect. So we got exactly what we wanted. We wanted to be all to search GIF, Thanksgiving—gobble—it's really quick because it just shows the URL but that's not the URL we're going to use—we're going to download it and then it gets downloaded to—so we can see test—oh, I removed that log already—so gets downloaded, then we post, reload—here we go—"Gobble Gobble to you"—Babble.

Hope you join me for the next couple episodes as we keep on adding more functionality to this Thread and subscribe. Peace.

### Code Example: GIPHY Integration with Search

```typescript
// hooks/useGifs.ts
import { useQuery } from '@tanstack/react-query';

const API_KEY = process.env.EXPO_PUBLIC_GIPHY_API_KEY;

const getTrendingGifs = async () => {
  const response = await fetch(
    `https://api.giphy.com/v1/gifs/trending?api_key=${API_KEY}&limit=18`
  );
  const data = await response.json();
  return data.data;
};

const searchGifs = async (query: string) => {
  const response = await fetch(
    `https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&q=${query}&limit=18`
  );
  const data = await response.json();
  return data.data;
};

export const useGifs = (search: string) => {
  return useQuery({
    queryKey: ['gifs', search],
    queryFn: () => search ? searchGifs(search) : getTrendingGifs(),
  });
};
```

### Code Example: GIF Picker Screen

```typescript
// screens/gif/index.tsx
import { useState } from 'react';
import { FlatList, Image, TouchableOpacity } from 'react-native';
import { VStack, Input, InputField, InputSlot, InputIcon } from '@gluestack-ui/themed';
import { Search } from 'lucide-react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useGifs } from '../../hooks/useGifs';
import { usePost } from '../../providers/PostProvider';
import useDebounce from '../../hooks/useDebounce';
import * as Crypto from 'expo-crypto';

export default function GifScreen() {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);
  const { data } = useGifs(debouncedSearch);
  const { threadId } = useLocalSearchParams<{ threadId: string }>();
  const { uploadFile, updatePost } = usePost();
  const router = useRouter();

  const handleSelect = async (url: string) => {
    const path = await uploadFile(
      url,
      'image/gif',
      threadId,
      `${Crypto.randomUUID()}.gif`
    );
    if (path) {
      updatePost(threadId, { file: path });
      router.back();
    }
  };

  return (
    <VStack flex={1} bg="$white">
      <Input p="$2">
        <InputSlot pl="$3">
          <InputIcon as={Search} />
        </InputSlot>
        <InputField
          placeholder="Search GIFs"
          value={search}
          onChangeText={setSearch}
        />
      </Input>
      <FlatList
        data={data}
        numColumns={3}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => handleSelect(item.images.original.url)}
            style={{ flex: 1, margin: 2 }}
          >
            <Image
              source={{ uri: item.images.original.url }}
              style={{ width: '100%', height: 150 }}
            />
          </TouchableOpacity>
        )}
      />
    </VStack>
  );
}
```

---

## Developing Location-Based Features for Threads | Episode 13

Hey everyone, what is up? Welcome back to the series on how to build Threads from scratch. In this episode, we're going to continue on adding functionality to our post functionality. In the previous couple episodes, we added the ability to communicate with the photo library to post a photo, the camera obviously we're in the emulator so that's not going to work, the camera to post photos, GIF to be able to search GIFs and post them. We've been going in order, but we're actually going to skip the voice recording and the hashtag for now and go over to location simply because it's a similar layout to the previous GIF one.

We want to be able to create a different route just like this to be able to show it—to be able to type in location. We're going to use like the same search bar. Instead of showing GIFs, obviously we're going to show locations. To be able to click on location and then add it to this post. This is going to be a little bit different because it's not going to be obviously it's not going to be a file, but instead we're going to create a new model for this place. You could just show the name itself, but creating a new model and storing the place by itself and then linking it to the post allows you to search other posts by that same location. You can search by it—technically you could search by location by name and string match—but that's just messy. Instead, you'd be able to click on this location and see everyone that's posted from this location. Just gives you a lot more flexibility moving forward.

First thing we're going to do is going to add—oh, not the mic actually—the last one press—we're going to add another button. We're going to create a path of `places` and then yes, we're going to have to add the thread ID, post ID—the same thing as well. Type—this, because of course that page doesn't exist yet. Again, creating a new `places`—wait, did I put that in there? Place? No, I did not—not in tabs—I put it in here. So now we're going to add `places`. Let's just copy from post—`addPlace`—`places`—again. If I just retype this for some reason—oh wait, no this one's actually legit—for some reason it keeps yelling out—this doesn't have a screen just yet. Let's close some of these to actually—just a lot of copy-paste stuff right now. `places`—new file `index.tsx`—and then `places`. Okay, so now it's not yelling at us—shouldn't be—still yelling at us. But see if I just type `screens/places`—corresponding type declarations not exist even though it does exist—I feel like it just delayed on finding.

Okay, so now we have our page. Let's make sure it works—oops, this page doesn't exist—what did I forget? Places—we got the screen, we got the file, we got this file—we just reload—yeah, that's all it was—just reload. I don't know why this is healing. Okay, so we have our new page.

Next thing we want to do is like I said—it's very similar to the GIF page. We have this `SafeAreaView`, we have this input, and then we have `FlatList`. Honestly, we can just copy and paste this for now and put it into places. Let's just return this. This is eventually going to be text, so let's import actually—it's going to be text with a button inside. So we could have kept the touchable opacity. Let's do text in here—let's log nothing—text import—and remove all this stuff. Still going to have `threadId`, still going to have `search`, can still use `debounce`, and it's actually only one column—this is probably going to—yeah, okay. So that's why I wanted to just skip over to location real quick—because we get just copy and paste that same thing we just spent all that time on the last episode.

Okay, next thing we're going to do is actually add our hook. I did start with the hook because every single time I tried to do this from scratch, I forgot the URL. If we just go over to Google Google Maps API, they have a bunch of different SDKs for React Native or Swift or one for Android. Honestly, we're just going to keep it simple and just do the API. We're going to do `https://places.googleapis.com/v1/places`—and then they have a bunch of different functionality—finding a place with a text search, finding nearby, getting place details, getting place photo. The only thing we're going to use is the text search and the search nearby. It takes in a couple different components, but the main thing is getting your API key. You can sign off through Google to get your API key. We already have one set up as `EXPO_PUBLIC_GOOGLE_MAPS_API_KEY`.

Let's go through this real quick. We have like I said search and get nearby. You could just do one of them honestly—I think I did `getNearby` on load. Just like we did with GIPHY, we're getting trending on load. I think I was doing `getNearby` on load and then once they search, use the search. So it's two different URLs. They both start with `https://maps.googleapis.com/maps/api/place/` and then where they differ is `nearbysearch` and then `textsearch`. They're both `json`. Radius of one mile—so you can see that right there—of `1`—and then `query` is the search term that we're going to pass down from here.

Let's import actually—and then we could use `usePlaces` and then this takes in `search` which is the search and then `location`. This is the main part we want to do—we want to get the user's location to be able to find places near them. If they're posting, it's very likely they're posting about something that they're near right now. It just allows the API to get a more accurate reading of things around them. We can pass in the search term—we do the lat/lng. That's what we're going to do next—we're going to get the user's location because we need lat/lng for each one of them, or else you're going to have Google API completely guessing what you're trying to search for. Without using a location, you type in like "Starbucks"—like okay, how many Starbucks are there in the world? The location just allows you to get ones near you.

Then we have this `usePlaces` and again the same thing—if there's a search, we use the `getSearch` function. If not—on load—then `getNearby` and show a default list of places.

The next thing we want to do is similar actually to the camera here. We like get permission from the camera—if they're not if it's granted, we're going to ask for permission—if it's not already granted. If it is granted, then show this. We're going to do something very similar. If we go to location—Expo Location—we're going to install this location module. We're going to do `npx expo install expo-location`. Same thing—we need to add a plugin because any type of native functionality you're going to have to add one of these plugins again in either your `app.json`—if I can find it—or `app.config.js`—same thing.

So we have `locationAlways` and `whenInUse` permission. There is a couple different options—you can see down here—`locationAlways` and `whenInUse`—`locationAlways` we definitely don't need it always. `locationWhenInUse`—iOS background—honestly we might want to use this one because it calls location less times. To use a location and to get approved to the App Store, you're going to have to give a little bit more description in these—which I didn't really cover in the last one. So allow our product name—whatever you call it—to find places near you to post to share with your friends. Sometimes they'll allow you to give more descriptive reasoning because this is what will show up to the end user to allow them to use your location.

So we installed—we added a permission. Let's restart. Okay, and then if we hold on a little further—there is an example similar to the one that before—`useEffect`—`getCurrentPosition`—if it's granted, then set the location locally and then if it's not then—so let's just copy and paste last time—basically didn't use most of it. Let's copy and paste this part and then in places—okay—and then import `Location`. We don't really need to show the error message. So `async function getCurrentLocation() { ... }`—this could be its own function. Let's see the difference is `getStatus`—if it's not granted, we could just alert and tell them. If it was, set the location. We could just call it in the `useEffect`.

Okay, so on load of this page, get the current location. If it doesn't—if it isn't allowed from the user, it'll alert them why they won't be able to use that feature. Then set the location locally. Let's lock this location as well. Let's reload to make sure everything is set. This is a little confusing thing about dev—it doesn't specifically ask our permissions since it's in dev, it's automatically enabled. You can actually use in the emulator—this is one feature that it's a native functionality—you can take your location which is cool to test. You can have like custom locations to on—Freeway Drive.

So it did get our location and it gives us this object—coordinates—accuracy. What we really need is latitude and longitude. Nothing else we really need. It doesn't have to be honestly—it doesn't have to be super accurate—it just doesn't—we just don't want it to show up across the country. We can find places near us. So it's going to be `location.coords` and then `lat` and `lng` in here. Actually for right now, I don't want to do that. So I want to do like default latitude longitude—yeah, I like that better actually because I don't really care about all the other stuff—we just care about that lat/lng. Then we have a default value as well.

What we're going to do is—in order to use—maybe we do one—no, sorry—probably doing on the fly—change on mind—another the time. The reason I say that is because right now we're passing in no—so on no it uses `getNearby`—although we need location for each one of them. Oh, sorry I messed that up—on default we need location—so never mind, ignore everything I just said. I like the idea of a default lat/lng, but it has to be above here so that we pass it into `usePlaces`.

Argument type `lat/lng` is not assignable to parameter location—interesting. Oh, because I'm passing in `location`—I just specified `lat/lng`—there we go—now that TypeScript error goes away. We could do pass in `data`—place—this empty array—and let's see. "Each child in list should have unique key prop." All right, let's first see the type of response we're getting back. We go up here—so `console.log(data)`—whoa, a lot here. Okay, so we have an array and we get a lot of information here—`business_status`, `geometry`, `location`. Here what we really need—since we already have the lat/lng, we don't really need the lat/lng of the place—we just need the address. I cannot read this—so we have the address and the name. "Pure Vida Miami"—good spot.

Now that I'm doing this, we do want to do one more thing. We want to create a new model. If we go to Prisma right now, we have two very basic models—a post and a user. We're finally going to add a new one. We're going to do `model Place` and it's going to have an ID of string. This is where we're going to want to use our default UUID—remember from the beginning of the episode we added this extension UUID—so we're going to have that finally use that as a default. `name` is required, `lat`, `lng`, and then I think that—oh, `address`—and then we get to add `createdAt`. We wanted this to be associated with a post, so we want to do `post` and then up here we're going to do `placeId` and then a `place` and then this post can be related to a place. This is how we search based on—we can find all the posts that are associated with a certain place. So it makes it easier for search in the future.

`npx prisma db push`—and we're good to go. If we go back to Supabase table editor, now we can see we have a place. But remember—so see the little icons for this one says RLS disabled—remember we add a new table, so unless we change the permissions, we're going to get an error. What I've been doing is just making it public for now, and then we see like the little icon is—is enabled or is disabled—sorry. So now it'll allow us to actually push stuff to the database.

Okay, so we have that. Next thing we want to do is actually loop through all this information and just return the stuff that we need. First, let's go to our post provider and we're going to end up updating the post. But our default post doesn't have this `placeId`, so we're going to put a `placeId` and then we're going to—what we're going to do is actually on press, we want to insert a row into the places database table, get that ID, and then return it to the post to associate it as a post ID or a `placeId`—sorry.

Let's do `const addPlace = async (place: any) => { ... }` and we can add a new type actually—now that it's reminding me—we can do `export interface Place { id: string, name: string, address: string }`. Here we could import our new type. We don't want to update post just yet—instead, we want to add a row to the database. We do something similar to this. Let's go back to—man, there's so many things open now—places. Make this an async function. `await supabase.from('Place').insert({ ... })`—import Supabase from `Place`—is it `Place` or `places`? `Place`—remember has to match right here. Insert `name: place.name`, `latitude: place.geometry.location.lat`, `longitude: place.geometry.location.lng`, and `address`. We need `addPlace` here instead. It's `Place`—do `name`—we want to show the name but up here do `name` and then I think it's not `latitude`—it's `geometry.location.lat`—do `geometry.location.lng`—and `formatted_address`. You know what, let's just log because this is so hard to read—just log `place`.

Something's going wrong because we're not getting any. What if we do search first—off it's not looping through correctly—oh, if we had some information that would help—we don't pass in—there you go. Okay, so there we go. `item.id` doesn't exist. What you could do instead is just do `index` and then put a key—`key={index}`—yeah. So this is the error "each child in list should have unique key prop"—you can either do `keyExtractor` but `item.id` doesn't exist, so we could just use `index` which would always be there.

Okay, so now let's do—we have the `ItemSeparatorComponent` and we can do `Divider`—there we go—that's nice. Let's make this text—are we importing this from—we could import text from—I'm trying—Gluestack—yeah, looks a little nicer. Let's do `size="sm"`, `bold`. Okay, so then on click it should log the place. Now we have this down here—this a lot easier to read. Okay, so we have `geometry.location` and then `lat` and then `lng`—so that part was right. Address—there's also this icon which is nice—you do icon background color—the name—so it's just `item.name` which is right. Opening hours, got photos—if you want to use the photo for something. There's also `place_id`—so instead of using a UUID, we could honestly use the `place_id`.

Vicinity—I think you get two different items returned on `getNearby` and `getSearch`. I think on search it's `formatted_address`—so do "Pure Vida" and then select this one—that's okay. `geometry` is the same—location—`lat`, `lng`—name is the same. But search has `formatted_address` while `getNearby` has `vicinity` which is a little annoying. I don't know why it would format it like that when everything else is the same. But whatever—let's make sure that's optional. Yeah, so let's do this and then we run the `npx prisma db push`—we just want to make it optional—they don't technically need it.

Reload. Okay, so now we want to go back to our—not camera—not readme—so places. Let's uncomment this out. So it's actually going to be `place.vicinity` or `formatted_address`—which I don't like it all to be honest—but it's what we're working with. At least lat/lng and name is the same. Let's log `data` and `error`. After it's successful, we should be able to do `updatePost` with a `placeId` of—it wouldn't be `placeId`—it would be `data[0].id`. Actually if you remember correctly, `Place.insert` doesn't always return the object, so we're going to have to do `select` as well. Let's comment that off for a second so we can see what it looks like. Location—let's just do this and click the first one. Okay, and then we have this array—address, created at—so this is the object from our database and the error is null—perfect.

So then what we want to do is if no error, then we want to `updatePost`—and this is yelling at us—why? I think we're missing something—oh, I keep forgetting we moved it. So ID key and string—uh, it thinks it might be—you know, cannot find—oh, we just didn't import it. Man, TypeScript is great sometimes because it saves you from your own dumb mistakes. Still throwing errors—but different ones now—this is just because it might be empty. `placeId` as—all right, let's try this again. Oh, I just need to save it. If error, okay.

Now we have this location, but it's not—we're not showing it yet. But if we go to our post, we should have this `placeId` and then we should have a place—well, have a bunch of places—it's all the same place. Honestly, you could cancel this by actually—let's fix this because you're not going to be able to search by specific location for every single time someone clicks on Pure Vida to add a specific with the same exact lat/lng. So we can make this unique. I think they have this `place_id` right here.

Okay, now that our last migration deleted—we just had to sign in and create our user again. Now we have starting from a clean slate—which honestly isn't a bad thing. What we did was we updated our place with the ID and we're going to use actually the `place_id` so we know it's a unique value from Google and it won't get created multiple times. On our place, we're going to pass in as the ID and then use `upsert` instead of `insert`. Let's `console.log` to make sure everything is working correctly. Once it's successful, it should update that post.

Let's try it again. So then we have our address—but if we do click it one more time, it will also return the same—let's make sure it's the same coordinates—yes. Let's check to see if it only created one row because we're using the `upsert` instead. The only thing that actually would change would be the `createdAt`—which it's not that big a deal. But you could also do `createdAt` and then `updatedAt` timestamp since we know this is going to get updated.

Let's create a post—"test location"—and then click—failing row of course—I maybe our user ID—anything yet. Let's try it again—here we go—let's reload. Okay, it has that and then the kicker is if it has a `placeId` on this. All right, so it has a `placeId`. In order to show it here, what we want to do is go to our `usePosts` and then we have a new table to associate. We want to get grab everything from that—honestly you could just do `name`—we don't need the full object. On our view—a `PostView`—we're going to put it right below the username. So there's a little space right here—we have `createdAt` and we could put it right above the image. So saying if `item.place.name` exists, then show that name. Oh, we want it a little higher actually—oh, above the text—there we go. Actually, let's put it in this little—oh, no we don't want an `HStack`—let's put this thing into the another `VStack`—put it right here—put it in the `VStack`—there we go—that's exactly what I wanted.

Okay, so now it looks like these two are little associated—you could do `size="xs"`—looks nice—maybe bold. Okay, so now you can see username, time, and then the location. Actually, let's add it to here as well. So this is—what is this—this is this thread—it should already be taking effect because we're using the same `PostView`. Oh, because we're not—the view is fine—but remember we're using a different query. We're going to have to do let's add it here actually—`place.name`—and then if we click on it again—yep, it shows there—okay, perfect.

There we go—we have the location to our post now. Right now it does—it's not clickable—it just goes to the post itself. But you could add a feature where someone clicks on this location—let's show all the posts associated with this location. I want to check out this restaurant—I want to see what people are saying about this restaurant—and you just click on it and get all those associated places. Then you can get the address and the lat/lng—you could show it on a map. You don't—they don't do that on Threads—but this gives you a lot of flexibility to do whatever you want with that location—that place—and how it's associated with people posting about it.

There we go—next one we're going to—next couple episodes—we're going to do the voice recording, the hashtags. So we get this full functionality of a post up and ready. Honestly, the rest of this application is hinging on the fact that all this functionality works, so it will be easy—all the associations, all the databases will already be there to be able to do search pretty easily—likes, mentions, hashtags, whatever it may be.

Hope you join me for the next one and see you next time. Peace.

### Code Example: Places Hook with Google Maps API

```typescript
// hooks/usePlaces.ts
import { useQuery } from '@tanstack/react-query';

const API_KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY;

const getNearbyPlaces = async (lat: number, lng: number) => {
  const response = await fetch(
    `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=1609&key=${API_KEY}`
  );
  const data = await response.json();
  return data.results;
};

const searchPlaces = async (query: string, lat: number, lng: number) => {
  const response = await fetch(
    `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${query}&location=${lat},${lng}&radius=1609&key=${API_KEY}`
  );
  const data = await response.json();
  return data.results;
};

export const usePlaces = (search: string, lat: number | null, lng: number | null) => {
  return useQuery({
    queryKey: ['places', search, lat, lng],
    queryFn: () => {
      if (!lat || !lng) return [];
      return search ? searchPlaces(search, lat, lng) : getNearbyPlaces(lat, lng);
    },
    enabled: !!lat && !!lng,
  });
};
```

### Code Example: Location Picker Screen

```typescript
// screens/places/index.tsx
import { useState, useEffect } from 'react';
import { FlatList, TouchableOpacity } from 'react-native';
import { VStack, Text, Divider } from '@gluestack-ui/themed';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Location from 'expo-location';
import { usePlaces } from '../../hooks/usePlaces';
import useDebounce from '../../hooks/useDebounce';
import { usePost } from '../../providers/PostProvider';
import { supabase } from '../../lib/supabase';

export default function PlacesScreen() {
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const debouncedSearch = useDebounce(search, 500);
  const { data } = usePlaces(debouncedSearch, location?.lat || null, location?.lng || null);
  const { threadId } = useLocalSearchParams<{ threadId: string }>();
  const { updatePost } = usePost();
  const router = useRouter();

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      alert('Location permission is required to find places near you.');
      return;
    }
    const location = await Location.getCurrentPositionAsync({});
    setLocation({
      lat: location.coords.latitude,
      lng: location.coords.longitude,
    });
  };

  const handleSelect = async (place: any) => {
    const { data, error } = await supabase
      .from('Place')
      .upsert({
        id: place.place_id,
        name: place.name,
        lat: place.geometry.location.lat,
        lng: place.geometry.location.lng,
        address: place.formatted_address || place.vicinity,
      })
      .select();

    if (error) {
      console.error(error);
      return;
    }

    updatePost(threadId, { placeId: data[0].id });
    router.back();
  };

  return (
    <VStack flex={1} bg="$white" p="$4">
      <Input>
        <InputField
          placeholder="Search for a place"
          value={search}
          onChangeText={setSearch}
        />
      </Input>
      <FlatList
        data={data}
        keyExtractor={(item, index) => item.place_id || index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handleSelect(item)}>
            <VStack p="$2">
              <Text bold>{item.name}</Text>
              <Text size="sm" color="$gray500">
                {item.formatted_address || item.vicinity}
              </Text>
            </VStack>
            <Divider />
          </TouchableOpacity>
        )}
      />
    </VStack>
  );
}
```

---

## Unlocking Expo Audio for Voice Recording Capability | Episode 14

Hey everyone, what is up? Welcome back to the series on how to build Threads from scratch. In the last couple episodes, we went through the different functionality of creating this little popup post modal with accessing the photo library, the camera, the GIPHY library, and last while we added our location. This one we're going to add back—or go back to—the voice recording functionality.

Let's just jump into it real quick. For a little bit of background, there is a couple different libraries in Expo that you could use to record audio. Prior to Expo 50/51 (SDK 52)—which we actually updated in the middle of this tutorial—they released two different versions of Expo Audio and Expo Video which were previously part of the same Expo AV library. You can still use Expo AV if you wanted to, and in a previous setup for this tutorial I actually did use Expo AV. But since we're now updated, I wanted to look into the Expo Audio version because by the time this tutorial goes out, I just want to be ahead of new technology and try to test this out in production. Also, it's a lot cleaner in the way that they use hooks—they have this `useAudioPlayer`, `useAudioRecorder`—so it's also a lot cleaner and easier to get up and running. It's not bundling in the video library which we're not even going to use in this tutorial, so it's also a smaller library which is good for bundling your app and uploading to the App Store.

First thing we're going to do is just `npx expo install expo-audio`. Make sure the app isn't running. Just like any other native functionality, we're going to have to add a plugin to our `app.json` or `app.config.js`—they are the same files. We're going to have to add this Expo Audio to be able to ask for microphone permission. So let's go to `app.json`. So far we have Expo Router, Expo Camera, Expo Image Picker, Expo Location. `expo-audio`—or instead of just regular `expo-audio`, we're going to put in `microphonePermission: "Allow $(PRODUCT_NAME) to access your microphone to create voice recordings"`. We're going to start again.

Let's go back down to the example. The example is a little bit more straightforward. If you go into the Expo AV one, it almost has too much functionality and so they can't even give examples for each one. The example they have is just playing sounds and then recording sound, so you have to ask for permissions, set audio session to allow recording, and then get the recording with `createAsync`. But for Expo Audio, it's a little bit more straightforward. We just use this `useAudioPlayer` hook—import it—and then we could play a sound right away—that's three lines of code to play a sound. Then to record one, you're going to import `useAudioRecorder`—again it's a hook, so it's just one line of code. We define a `record` function, a `stopRecording` function, and of course the ability to—just like we did with the camera in the photo library—we have to get permission. But of course since we're in dev, it's not going to ask—it's going to give us automatically—and start and stop recording.

What we want to do is actually combine these two examples. We want to be able to start and stop recording but then be able to listen to our recording before we post it or attach it to a post. First thing we're going to do is actually let's put the UI for the recording. There is the ability to get metering from audio—which is the ability to—like if you've seen in Spotify or WhatsApp or your iOS messages app—if you record a voice recording, it shows different decibel levels and it visualizes that with different lines of higher and lower. I don't want to get too in-depth into that because then you'd have to create a new model for audio—I actually want to cover that in a different tutorial. I think I'm going to do Spotify as the next one and then we'll get really in-depth into audio and playing playback material and showing that metering based on how high or low the audio is. Instead, we're just going to use this audio lines to make it look nicer and then also use like the play/pause button.

Let's get that set up real quick. It's probably easier for me to just show you instead of trying to explain it blindly. First thing we're going to do is let's create a new component. This is going to be different than the other tutorials where we created new routes for camera and GIF and location—we just want to show it in line here. So this is going to be a little bit different.

We're going to do `create audio.tsx` and say copy and paste a basic component. We're not going to need—it's not a full component so we don't need to put a `SafeAreaView`—`HStack`—I just want to show this in the UI for right now. We're going to import it into card—although `audio.tsx`—that's a bad naming because maybe it's fine—we might have to change it if—I know on `expo-av` they define `Audio` so that's why I said it would be a bad naming—but I guess for now it's okay.

So import `Audio` from `./Audio` and we want to just put it below—I think I'm going to put it just right below the text. Okay, so right now we have photo—what we're going to do is actually show—we're not going to allow both a photo and audio because it's going to use the same `file` key value pairing. If we record an audio file, we're actually going to store on the same `file` key here instead of creating a separate one. We just rename this key `file` just so it can take in any type of file—whether it's MP4, M4A which is audio, JPEG, PNG, GIF—it shouldn't matter. We can do the same thing with storing it in Supabase.

Let's reload this. Okay, so we got background—fold—rounded-full—height 10, width 10—no, we don't want that. I'm going to replace this `HStack` again and then I want to use a play/pause button. So right now we're just going to pass in—record—let's just do `Play` actually. Oh, here we go—`CirclePlay`—that's what I wanted. Import `CirclePlay` from Lucide and replace this `CirclePlay`. Don't need the text anymore—there we go. Then I want to do this audio lines to fake the look. I'll be honest—it's definitely faking it. Let's do—you know what—let's do a couple—see—I feel—don't look bad—don't judge me. I mean maybe instead of just repeating the same thing, I could just do—and just change the amount of—honestly I like it—I'm not going to lie—it's better than I thought it was going to look.

Okay, so let's make sure it is centered and since we made it smaller, maybe want to do `h-8`—definitely not `h-12`—dude—I know—I think that looks pretty good. Okay, maybe too much padding. Okay, and then so right now everything is black—you could do it like change the color based on whether it's recording versus playing—and then in the future I'm going to like actually progress through each one of these so you know how long it is. For right now, we could just show the length of it. But this is what I wanted.

So let's just create a UI—`const [playing, setPlaying] = useState(false)`—maybe if it's playing, but we also need a button too, obviously. Let's do—yeah, `Pressable` works—import it from React Native. Okay, so this is just going to change the state—this isn't actually doing anything—but at least this is the functionality that we want. Maybe `CirclePlay`—do the fill red—never mind—I wanted to see if I can do the inside of this play button to fill—but that might be a little—need some custom work. But for right now, it's what I was going for.

If we now want to be able to show and hide this based on this clicking of this mic button, what we want to do is of course add another `Pressable` event and it's not `setPlaying`—but we can do `const [showAudio, setShowAudio] = useState(false)`—and then in here we only want to show this if `showAudio` is true and then be able to toggle it back and forth instead of showing it. Okay, there we go.

So now we want to actually make this do something. We're going to go back to our actual recording functionality. Let's go back to Expo Audio. We already added our plugin, so we have no audio source. In this example, they're not even importing audio source, so right now we don't have any audio source to play. We actually want to do the recording functionality first. Let's just copy and paste this audio import—`import { useAudioRecorder, AudioModule, RecordingPresets } from 'expo-audio'`. We might not even use all of them. Let's copy this functionality.

Okay, so we're going to define `const audioRecorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY)`. We have this `record` function—the recording will be available on `audioRecorder.recording`. I'll just keep that there for now. I want to abstract the permissions—audio permissions. There is this `useAudioPermission` but I think it's from Expo AV, so we do want to use this one instead. `getPermissionsAsync`—that makes more sense actually—`async` and then `AudioModule`—so we want to do the same thing up here—`requestPermissionsAsync`—if it's not granted, then let the user know it's not granted. On load, I want to call to get permission—let's put that up there—there we go.

Okay, so we ran into the error of Expo Audio not found. I did actually have to take a break to actually look into the error and it turns out—oh, it's even warning us down here—and it turns out that you can't use Expo Audio in Expo Go just yet. This is as of two weeks ago. I think Brett also pointed out that it should be in the documentation but it is not there yet. Hopefully by the time you look into this, it is in the documentation or can be used in Expo Go. That's partly on me for using a beta library, but also a good learning point because we do are able to use it still.

What you have to do is run—instead of `npx expo start -c` which will run in Expo Go—you have to do `npx expo run:ios`. What this does is installs the iOS and Android packages—or I guess since we did iOS, it's only iOS packages. You'll see that we have this iOS folder here because it builds it and then we run it locally. This is more what the environment would look like if you were to run it on a device itself. When you were to build this application without having to run `npx expo run:ios`, when you push up to EAS you have EAS build and it actually builds this file itself but it just never puts it locally. We're just going to build it locally and then run it locally.

One change we do want to make though is make sure that this folder is in `.gitignore` so we don't really want to commit it because we still want Expo to handle the build process and we could just run it locally. This is why the question of "should I use Expo or React Native" is a moot point—because you could just run `expo start` to run Expo like we did, and if there's a native module that you need to use, you could just run `pre-build`. You could run `npx expo pre-build` which would create both folders of iOS and Android, but just running `npx expo run:ios` I will also add to the folder as well.

Okay, so let's go back here and then actually try to run our recording. Right now we have the function `record` and then `audioRecorder`. Let's just see what this logs. We have it running—let's see if it's still—oh, it does work. So it's still—it's funny because it's still saying error "cannot find native module expo-audio"—but then it is recording false. Recording false because we're just logging it—we don't have anything to call `record` right now. Let's just—let's put `onPress={record}`. Change this to `startRecording` and then instead you do—maybe you want to change this to `recording` and then set recording. So if it's recording, you want to show the circle stop button. If it's not recording—because play assumes that you're playing a file and not recording—then let's just do fill red—and then okay.

So it logs—it's logging `audioRecorder` which is not recording—then it is recording. Let's stop it and okay—recording stop—then we get the URI. Okay, now we have this URI. Let's see if we can—so now we want to set the URI and then if audio URI—we could do if—you know what, let's do `const [audioUri, setAudioUri] = useState('')`. Now we want to play and pause it. Let's do `const [playing, setPlaying] = useState(false)` and then we want to be able to do `playAudio`.

Let's go back to use—so the audio source—it's not clear what audio source is here. If it's just a string—that would be convenient. If it's playing, you want to do `player.play()`—maybe `player.stop()`. I am assuming a lot right now. So playing sounds—okay, `pause`—it should work for now. So is playing—`CirclePause`—and then `CirclePlay`. Okay, let's try this again. You probably want to consolidate these, but to separate what we're trying to do here, I think it makes it more clear for right now.

Okay, so recording—recording—recording stop—and then we want to be able to play. So now it's playing—this play button invalid calling play function has failed. Okay, so now we got the error of it not being able to play audio and that's because it was a local file. I actually imported an MP3 to check to see is this just the file issue or is this just an actual recording issue. I just imported this actual file from `assets/test.mp3`. So what we do is pause—pause—and of course nothing is actually recording. So all it does is recording and then stop it—should show the play button—and replace it with `audioUri`. What we actually want is this `audioUri` to be our local one. But just to make sure this works with regular audio file, let's do recording—blah blah blah—stop—and then play—and so it is playing. The difference between this file and the one that we're recording is that it's a local file.

What we want to do instead—we have to eventually upload this file to Supabase anyway—so we're just going to do it here. Once it stops recording, let's upload the file. Remember we need the ID of the post, the audio recording URI which is the local URI, the type, and then the name of the file. Right now we just have `audio.m4a` and we're going to want to update this for sure because this will only allow us to ever have one audio file in our Supabase user account. But let's try this again.

Recording—record—"hello hello hello"—stop—and of course not working. So let's see what we're getting back from the file—record. "Duplicate resource already exists"—okay, exactly. So this audio file is erroring out because it already exists. Since the name is just `audio`, it worked once. So let's use this—let's do the same thing we did in the card—create a UUID from Crypto. Let's import it and then instead of `audio`, let's do `Crypto.randomUUID()`. Get that path—we're going to log the file path. Let's try this one more time—recording—stop—we're logging upload file—okay, no error this time. The full path is `m4a`—let's check to see our database or our bucket to see if it uploaded—yes, that worked.

Let's reload this just so it's not confusing. This is the audio file. We want to take that path which is that UUID we just created—the path would be the bucket name, this is the user ID of the bucket, and then the file. That should be right. So it should set the audio—let's do `let url =`—just so we can log the URL. Upload file—is it not getting returned? Let's do `filePath` and you do `filePath` here instead. I wonder if it's just not getting to this step—file—oh, wait—I wonder if it's just taking a while—very well might be—"hello world"—interesting—okay, there's the file and then there we go.

Okay, so now that we actually got it to play, let's try to—test audio—create a post about it and then post it. Of course failing row because of user ID—seems like that happens quite often for some reason—our user ID isn't getting passed through all the time. Maybe it should because we're testing—and we have—I testing post—yeah, see I didn't make any changes and it worked that time.

All right, so now we have testing—but it accounts for a space—but that's not what we want to show. We want to be able to pass in an audio URI to be able to show it here. I want to use this same component and then maybe we're going to pass in `uri` that is a string and it's optional, and then you do `uri`—`setAudioUri`. We want to be able to pass it through—can remove this `test.mp3`—and then in the card—show audio—so this is going to be the actual view so that's not where we want to—home—this view—okay, so we want to import the same audio—yes, there we go.

So let's just use—at `screens/post/audio`—and then we could put—where do we put it? We have `item.file`—so we want to only show the image if it's a—yeah, so here we go—we only have the file—it wouldn't differentiate between the two. What's the best way of doing this for right now to get it working—we could do `const fileType = item.file.split('.').pop()`—we know the file type of the audio—so we could do `fileType === 'm4a'`. There's a lot of different types that could be for the image—you can see PNG, JPEG with an e, and also GIF—which is not accounting for—but for the audio it's always going to be `m4a`. So do this, otherwise show this image—but now—so I also want to do—if `file` or `item.file` actually—you know what, sorry—and—yeah, there we go.

Okay, so if there's a file and the file type equals `m4a`, then show the audio. If there's a file and the file type isn't `m4a`, then show an image. Otherwise, don't show anything. So we have three examples here and we don't want to be able to record here. What we want to do is pass in the URI and this is going to be the `item.file`. Let's reload this again. Okay, let's try this one last time. Okay, there we go. Then we do a recording—"hello"—gets uploaded—there we go.

Okay, there we go—that was a very long convoluted way getting our audio to work. So now you can clean this up, restrict this length, make it a little bit shorter, and then you probably also—we also want to come back and fix—okay, the play/pause thing works on the first load but it looks like you have to do like `player.reload()` or something to reload the file and then to be able to play again. But we got all the main functionality—we're able to upload an audio file to our bucket and store it just like a—so we know we can see we have audio files in here, we got GIFs, and that's actually it for right now. But then we have—we could upload any type of file in here whatever it may be, so it really works for a lot of different things.

In the next episode, we're going to go over the final boss—hashtags—which actually is the most custom solution we'll have because of the way you could hashtag inside of a comment and bold it. That'll be the last feature of our post. We're going to start filling in the rest of our functionality from search, likes, and profile—but the rest of that should be pretty straightforward to have everything in the main post ready to go.

Hope you join me for the next one and see you next time. Peace.

### Code Example: Audio Recording with Expo Audio

```typescript
// screens/post/Audio.tsx
import { useState } from 'react';
import { HStack, Pressable } from '@gluestack-ui/themed';
import { useAudioRecorder, AudioModule, RecordingPresets } from 'expo-audio';
import { CirclePlay, CirclePause } from 'lucide-react-native';

interface AudioProps {
  uri?: string;
}

export default function Audio({ uri }: AudioProps) {
  const [playing, setPlaying] = useState(false);
  const audioRecorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);

  const startRecording = async () => {
    const permission = await AudioModule.requestPermissionsAsync();
    if (!permission.granted) {
      alert('Permission to access microphone is required!');
      return;
    }
    await audioRecorder.record();
  };

  const stopRecording = async () => {
    await audioRecorder.stop();
    // Upload to Supabase
  };

  return (
    <HStack space="md" alignItems="center">
      <Pressable onPress={audioRecorder.isRecording ? stopRecording : startRecording}>
        {audioRecorder.isRecording ? (
          <CirclePause size={32} color="red" />
        ) : (
          <CirclePlay size={32} color="black" />
        )}
      </Pressable>
      <HStack space="sm">
        {[1, 2, 3, 4, 5, 4, 3, 2, 1].map((height, index) => (
          <Box
            key={index}
            style={{
              width: 4,
              height: height * 4,
              backgroundColor: audioRecorder.isRecording ? 'red' : 'gray',
              borderRadius: 2,
            }}
          />
        ))}
      </HStack>
    </HStack>
  );
}
```

---

## Implementing Hashtags for Better Search and Trends | Episode 15

Hey everyone, what is up? Welcome back to this series on how to build Threads from scratch. Before I get into today's episode, I want to mention that if you go to reactnativenerd.com/threads, soon the full course of the Threads app will be up with all the source code and it's also a good place to ask questions or communicate if you run across any problem. So sign up today and submit your email and just get notified as soon as that goes live.

First off, once we get into this app, we have almost all this functionality ready to go. We got photos, we got GIFs, we got voice recordings, we got location. The last one to go is hashtags. What we want to do is to be able to start typing in—`#hello`—and then continue on the conversation—whatever I'm wishing, whatever that may be. The reason we want to use a hashtag is so that first we want to make this bold so we can see `#`—but the whole point of a hashtag is so we can see what's trending, what people are talking about, and then you could also search by this hashtag. If a post had a hashtag in it, we want to be able to click on that—right now it goes to the post—but we want to be able to click on the hashtag specifically. In search, you could be able to search posts given a hashtag. So maybe something popular happened and you want to find all the posts that are mentioning that recent event, whatever it may be. Tags are a good way to do that.

Just like you could do with location—right now we don't have clicking on location—but we'll be able to search on location as well. Once we have this last hashtag functionality, it'll give us a lot of freedom in the search page to be able to show posts on what we want to use.

The first thing we're going to do is I added right now we have this card and we have an input and an input field—and this is actually from Gluestack and right now it's pretty straightforward—it's nothing special. What I'm actually going to do because I played around with this for quite a bit—what I'm actually going to do is use the regular `TextInput` from React Native. That's because in regular JavaScript or HTML, you would be able to just find—okay, given a string, find a hashtag in it and then return just that item bold. You could do like a span or like a text inside of a text. It's not as straightforward in React Native.

What I did—I created this new input and this just uses the regular `TextInput` from React Native. We're going to pass in the post and `updatePost` just like we're doing in the card. So we're going to do the `post.text` and `updatePost`—so the same exact functionality but just with the React Native component instead. That's because with this you can—maybe you can do it with Gluestack but it was giving me a lot of problems. But with this `TextInput`, instead of just having—previously I think you would we would just do—let's comment this out for now—and then you would put `value={post.text}`. Honestly this is how I use text inputs most of the time. But after playing around with it for a little bit, you can actually pass in `children` into it. You just do `Text` and then you can do—this is the same thing as doing `value={post.text}`. That's important because we can't just distinguish what should be bolded and what shouldn't be bolded in this `value`, but we can do that with `Text`.

In this `renderText` component, let's uncomment out—remove this—you can loop through and just put `Text` inside of `Text`. So you could do a parent-child of itself and this allows us to do—okay, if it's a tag, we want to make it bold, and if it's not, we just want to render it as is. We could use this RegEx. The whole reason I did this already is because this RegEx took me a little while to figure out what exactly I wanted. This RegEx allows you to match on hashtags globally—so no matter how many times you put a hashtag in this, it would find it. We're going to loop through that array so it finds it and then it separates it out from the rest of the text. Here we can do—okay, if it starts with `#`, then we're going to do something with this tag outside of just rendering it bold. We're going to add it to a database object.

This allows you to—you can also do this if you were to mention someone. So I did do one version of this—like part starts with `@` symbol so you can mention someone. So the same functionality you have with hashtags, you could render users that you're following. So it gives you a lot of flexibility moving forward.

Let's just start with the hashtag and we're going to replace this. We have to go to card—let's replace this `Input` with `Input` and we can name it whatever you want—I just did `Input` and then that takes in a post and `updatePost`—`post.updatePost`—and we have to remove it and then import our own version of `Input`. That warning should go away—yes—post—so you can see nothing really changed but—"hello #world testing"—see how it's cool—actually you can do—"hello #world"—and you do "test"—and so right now it just all it's literally doing is just passing in—just restyling it.

If we were to let's hijack the post button just to log what that looks like—let's just do our `React.useEffect` and then post on post change—`console.log(post)`—let's try this again—let's delete it—this okay—so now I got this text `#test`—so it literally looks the same. So it's the same but we're just rendering it as bold here and uppercase—like doing uppercase here—so let's comment that out for now because we're probably want to test that.

The next thing we want to do is actually make it a tag. I went back and forth on a few ways you could do this. You could do the simple way and just put a tag string field on this post and then you could do a text search on that tag to find—okay, all the posts that have this tag that matches this string. Which for a proof of concept does work, but for actually more flexibility and for growing the app to millions of users, you want to turn that into a new model. If we go to our schema—one I was saying before is like you could just do `tagName: string` and then this is an array of different tag strings and then match on it. What you would want to do is make maybe do a trending list and find all the trending tags. But then what you would have to do for that is—okay, I got to find all the posts that were created recently and match these tag names—it's just a query that is not really scalable honestly.

What we're going to do instead is we're going to create a new model called `Tag`. We're going to have an ID, a `name`—we want it to be unique—we could do `createdAt: DateTime @default(now())`—and also for this one I also want to do `updatedAt` as well because this way you could see—okay, created at is helpful to see when I created that—when we would use it—but I want to do `updatedAt` because okay, maybe 10 people use the same tag but I want to see who used it most recently. Now would be `updatedAt`. Maybe a tag was created a year ago and now it's getting started to use—people are starting to use it a lot like today. If I were to just go on created date, that wouldn't give me trending, but I could get a trending functionality out of `updatedAt`. That's because we're going to do it would be updated every single time we're going to do the find or create—and that would update the `updatedAt` datetime.

Lastly, we want it to be associated with a post. So we want to do `tags`—and then we want to do `tagId`. Let's just stick with one tag for right now and it's going to be optional. We have a `tagId` that we're going to get from here after we create the tag.

Okay, so we're able to actually show the styling of hashtag—"hello #world"—but we need to be able to do something with it. We need able to create a tag from it. Instead of maybe having this RegEx and parts logic inside of this input container, we might want to put it inside of our card component instead and then do `post.text.match(regex)`. Maybe this `parts` is not very clear what the hell it is. So I do `textArray` instead. This means it'll still get updated every single time—`post.text.match(regex)`—`textArray` and we could pass in `textArray` here and then remove this—do `textArray`—move this `text` and pass in `text` right here. Finally, `textArray` is a string as an array of strings—sorry.

So let's see if that still works—"hello #hash"—okay, that still works. Let's comment this out first because that sizing is confusing. So then on post—when do we want to what it—this—when do we want to create these tags—that's what I'm thinking. Okay, so now that we have our RegEx and `textArray` in the card component itself instead of the input component, we have access to the `textArray`. In this we want to do—`textArray`—we don't have to `console.log` it—but we want to find the index of the item of the hashtag. So "hello #hashtag world"—type `#world`—so we want to find the index of this word of this tag and then return it and create a tag from it.

What we can do is let `index = textArray.findIndex(text => text.startsWith('#'))`. If that index is not `-1`—that means it doesn't exist—and we also don't want it to be the last item in the array because they could still be typing. If it's the last item in the array, it would create a tag for "w", "r", "l", "d"—so it would create all those tags. We only wanted to do it when they did "hello #world" and then there's a space—now no longer the last item in the array—and they're done typing "test". So in here we would be like—this is the—I guess the zero item in the array and then one and then two—that's why we do `textArray.length - 1`. With that, let's just `console.log` that item—yeah, it's possible—no—I wonder if—yeah, so we can either do `null` or if it's null then just return empty array.

Let's try this—"hello #world"—let's do a different one because it's already logging "world" at the bottom—"testing #threads"—so it shouldn't log into the space—space because it's no longer the last item in the array and then you should actually do another one—"test continuing"—to log find index the text that starts with—maybe it's just the first one—let's start with the first one.

So now we have this tag. We want to create a `const createTag = async (name: string) => { ... }`—makes sense. We want to do `data`—`error` from Supabase—`Tag`—and we don't want to do an `insert` because it could already exist. Let's make it `async` function. Where else did we do `upsert`? Just like here—there's the place might exist already and so we want to `upsert` the information if it doesn't already exist—then we're going to create it, otherwise just update it. Let's try to see what that looks like because then we should be able to see the `createdAt` time stay the same and the `updatedAt` times change while returning the same thing. Actually we don't need to copy paste—it's pretty simple.

Let's go back to card. We're going to do `upsert` and it's going to be on `text` and it's pretty simple—all we have is the `name` has to be unique—`createdAt` should all get updated already. So let's just log `data` and `error`—if error, `console.error`—otherwise return data. Okay, restart just to make sure—oh, we also need to call the function—that would help. "hello #world" and space—then it should have called it right there—so null but "failing row contains #World"—hint—match by ID tag—follow.

Okay, so we have had to look into this a little bit. The `upsert` works but I had to change up the schema a little bit. Instead of having an ID automatically created, we're going to use the `name` as the ID because it should be unique anyway. That allows us to use `upsert`. I was under the impression that I could still use `upsert` since it was a unique field—so you could `upsert` on `name`—but you're going to need to pass in the ID as well if that is the case. So you could do a `findOrCreate`—but I was thinking about it—to make this super simple, we could just use the `name` as the ID and then update the tags to `tagName` and then references the `name` field which is the ID. I like it and hopefully it's not too confusing that the `name` is also the ID here. We might come back to this and decide it's not a great idea, but for now I like it.

If we do the Prisma database update and we go back to card, we should now be able to use `upsert` and then `select`. So let's try this out—"hello #world"—and then we have our database row from Supabase—if we reload we have `#world`—and then let's see if we do the same word over again, it returns the same thing over again. I did notice this that the `updatedAt` is not working as I would think. First off, you had to do `@default(now())`. This `updatedAt` field should just be automatically created—we might need another extension for this to work because this actually does work in Postgres. I'm also thinking maybe since we're not technically updating this field, that's why it's not getting called. So instead of relying on this, we can go back to the card and just pass in `updatedAt: new Date().toISOString()`—I don't think I have to do ISO string—and then try this again. So "hello #world" space—so did this work? `15:29`—as long as these dates don't match up—yeah, there you go. Okay, so now we could see `updatedAt` and the reason we're doing this is so that we can do like trending of the most recently used tags—just makes it super easy.

All right, so now we finally have the value that we want and then the tag name is also the ID. What we want to do is on success, we want to do `updatePost` with the post ID, the tag name, and data. This is an array—we want the first item and then the `name`—and then if there's if no error—let's remove this—so if there's no error and then I think we have to update the type as well because we didn't add—yeah, so let's add `tagName`—and I don't know if we're going to use `Tag` but that that works for now—actually it's just `name`—so that's why I don't even know if we need a type because it's so simple which is a good thing. So it's updating the post on successful creating the `tagName` and then it should work.

So let's cancel this—reload. Let's try to create a post with a tag. Right now we don't have any tags right here—and then "hello #world"—and then post. Let's reload—okay, "hello world" that worked. If we go back here and reload—do we have a `tagName` here? Yes, we still have our tag here. What we need to do now is actually—we just need to render this actually—so we can use the same input—oh, and then we also want to update that content actually if it's too long—so `renderText`—honestly all we need to do is `renderText` so we can just export this instead and it takes in `textArray`. So this is on—which one is this—this is home—view—and then import `renderText`—and where's our text at? We got username, we got created at, we got place here—so here we want to do `renderText`—`split`—oh, okay, so `item.text.split(' ')`—so it's actually this one's removing the space—so maybe we do want to use the same RegEx—how back to view. Okay, so post should the item—let's—should try that—okay, there we go—head add to the space—so the other one kind of worked but it's just going to remove—it's hard to tell because all of our sentences are so short—but it would just have removed all the spaces from all the words. So now we got what we're looking for—we got our hashtag world.

In the future, we can make this actually clickable—right now we don't have it yet—and create a search page for that tag and just find all the posts related to that tag. Quick recap—on a sentence, it will add a new post or a new tag to our tag database. So now we should have two—yep—post and if it's reused again, it'll update the date as well. So this post should have the same `15:35`—`15:35`—now it's off by half a second because one of the dates is rendered from the front end and the other date is rendered from the back end, so it's going to be like a millisecond off. But this helps us when it's reused again in the future to just find all the trending tags and rendering that way.

So yeah, there's our hashtag functionality. We did change it up a few times—again back to the schema—we're using the `name` as the ID and manually updating the `updatedAt` time and then using that in the post.

For the next one, we're going to start adding the rest of these pages from search, likes, profile—but those should come together pretty quickly because we have all the functionality already on the post itself. Hope to join me for that one and see you next time. Peace.

### Code Example: Hashtag Parsing with RegEx

```typescript
// components/RenderText.tsx
import { Text } from '@gluestack-ui/themed';

const HASHTAG_REGEX = /#\w+/g;

export const renderText = (text: string) => {
  const parts = text.split(HASHTAG_REGEX);
  const matches = text.match(HASHTAG_REGEX) || [];

  return parts.flatMap((part, index) => {
    const result = [];
    if (part) result.push(<Text key={`text-${index}`}>{part}</Text>);
    if (matches[index]) {
      result.push(
        <Text key={`hashtag-${index}`} bold color="$blue500">
          {matches[index]}
        </Text>
      );
    }
    return result;
  });
};
```

### Code Example: Tag Model with Upsert

```typescript
// prisma/schema.prisma
model Tag {
  id        String   @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  name      String   @unique
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  posts     Post[]
}

model Post {
  // ... existing fields
  tagId     String?  @db.Uuid
  tag       Tag?     @relation(fields: [tagId], references: [id])
}
```

### Code Example: Creating Tags from Posts

```typescript
// screens/post/Card.tsx
const createTag = async (name: string) => {
  const { data, error } = await supabase
    .from('Tag')
    .upsert({ id: name, name, updatedAt: new Date().toISOString() })
    .select();

  if (error) {
    console.error(error);
    return null;
  }

  return data[0];
};

// Inside the component
const handlePost = async () => {
  const textArray = post.text.split(' ');
  const tagIndex = textArray.findIndex(t => t.startsWith('#'));
  
  if (tagIndex !== -1 && tagIndex < textArray.length - 1) {
    const tagName = textArray[tagIndex].slice(1);
    const tag = await createTag(tagName);
    if (tag) {
      updatePost(post.id, { tagId: tag.id });
    }
  }
  // ... rest of post creation
};
```

---

## Boosting Engagement: Integrating Likes and Reposts into Threads | Episode 16

Hey everyone, what is up? Welcome back to this series on how to build Threads from scratch. Right before we get into this episode, just a reminder, if you go to reactnativenerd.com/threads, soon the full course with all the source code will be available. So sign up and if you want to get notified.

In today's episode, we're going to go over adding like functionality, adding some functionality to these bottom buttons. Right now, they don't do anything. It's just the whole thing is clickable and you go to the thread. But the first thing we're going to tackle is adding likes. Since the last couple episodes, we added all of the functionality to the post itself. We want to actually interact with the post after it's already been made.

First thing we're going to do is update our schema to be able to add a like. We want to add a new model. Let's just name it `Like`. The ID of at default—`dbgenerated("gen_random_uuid()")`—this is honestly the first time we're going to use that ID string. In the last episode, we're using the `name` as the ID because that's unique. And post, we're using the Google ID as the ID since it's unique to that Google post. On the post, we're creating on the front end. On user, it's the ID from the Supabase user because there's our user database and then the user generated from Supabase.

We're just creating our own model. Finally, we're using this `dbgenerated` UUID version 4, which is from the extension `uuid-ossp`, which we need because we're using Supabase. It comes default on Postgres database, but for Supabase, we need to add an extension. With that, we're going to have that user ID. If you like a photo, you want to put your user ID on that. It's going to be associated with a user. The association is going to be this `userId` has to match this field and then that references the ID on the user right here. Cascade of course—if you delete a user, then you want to delete the likes as well. Same thing for post—we have this `postId`—so both are required—`userId` and `postId`—otherwise this table is pointless if it's not required.

Let's associate with a post on `postId` here and then the ID of the post itself and the same thing on cascade. The next thing we need to do is add likes—not comments not there yet just yet. So we just need to add likes actually. Oh, and then on user too of course. So we have the association of likes. I don't know why I lowercase this one. That's going to be a little confusing. You can do either lowercase or uppercase. But since I uppercase all of them down here—you know what, I like lowercase better. So this might change the whole database and remove everything we just created. You know what, I'll come back to this. Maybe this is a cleanup one. I don't want to change everything just yet. But for this user I am going to lowercase it. This really means that this user can have multiple likes of course.

Let's run `npx prisma format` first. So remember, we got to stop. We're good to go. And then we can do `npx prisma db push`. And then if we go to the table, we should have a new table of likes. And again, same thing to unlock it, let's run this public permissions. Then we go back. I keep doing this because I see on Reddit post that like it's the most asked question on the Supabase subreddit—it's like "what the hell is going on with RLS?"

Okay, so let's rerun it. What we want to do is first we could update our post query. If we go to our hooks, we have this `usePost` and this `getPost` gets called on this home page when it reappears. Right now all the association we have is `star`—all the information on the post, the associated user, and the associated place name. The query needs to include the uppercase version of this. I think maybe that's why I added for consistency purposes, but it's referencing two different things. When we go model, and we do this query, it has to match the model name, which should be uppercase. And then on the lowercase part of it is when we call item—let's say `item.post.likes`—that will be under case. So we do want to differentiate the differences between those two.

All right, so now we're getting our posts still, but none of them are going to have likes. Now we have to add the ability to add a like to that post. Let's go to our view and make it pressable. We're just going to add an empty pressable event on all of these. I guess that's fine. As long as it doesn't remove some information like it happened last time.

Okay, so right now the heart on press, we want to add a new function called `addLike`. And then we're going to import Supabase. I don't like the uppercase parts. `await supabase.from('Like').insert({ userId: user.id, postId: item.id })`. This is why you might want to create two different users to create a bunch of posts and then associate it who's liking it because we're just going to be liking our own stuff. User ID would be one in the same, but we actually want to do `user` from `useAuth`. So this is going to be the person logged in is the person liking it. So it's going to be their user ID, not the item which is the post. And then the ID of the post.

So I'm logged in as Tim. So I want my ID and I'm going to like this post and the ID of the post. So let's make sure that's all we need. We have `userId` and it'll get associated with the user and then `postId` and it'll get associated with the post. `createdAt` gets automatically generated. ID gets automatically generated. So we should be good to go now.

Let's try to like this. No error—which is good. Remember, it's `null` because we're not doing `.select()`. We don't necessarily need it right here. And we have our ID. So we got the ID that was created, the user ID—so our ID that liked it. And then the post ID. But now we need to show that the person actually liked it. So what we could do is fill color gray. We want to do fill `item.likes.length > 0`. Now, that's not going to be the case. See how it's lowercase now. This is technically correct. Put that in and this means it's going to make it red fill if it has more than if anyone liked it.

If we reload, what we have to do is we're already doing the query, but it's not going to reload right away. So `item.likes`—let's just console log `item.likes`. Undefined. `item`—Ah, it's still uppercase here. `item.Likes`. Okay, we're going to want to fix this, but for right now let's just—we want to be able to show that—okay, our ID—so when it's checked to see if the array contains our user ID.

So, we don't really need all this other information, post ID. So we go to post and we can just do `userId`. And then load. And it should just show—yeah, user ID. I mean, if we're not going to use all the information, we don't need to return it.

We're going to go back to the view. All right, so we don't want to just check if the length is greater than zero. We want to check that—maybe we want to do this up here, so `const isLiked = item.likes.some(like => like.userId === user.id)`. Yeah, looks right. And then let's just replace this down here. So it should still be the same. So that allows us to do down here as well. So we want to do `isLiked ? 'red' : 'gray'`. See the outside of the heart? That's what we want to do. I have that reversed, though. There we go.

All right, so now we want to actually be able to remove a like as well. So here we can do if it's already liked, then we want to call our `removeLike` function. And if it's not, then we want to call our `addLike` function. So let's do `const removeLike = async () => { await supabase.from('Like').delete().eq('userId', user.id).eq('postId', item.id) }`.

Okay, so now let's click it. Below, it worked, but it's not going to show it on the front end right away because it doesn't re-query the database to show that updated query. So if we reload, then it should show an empty heart. Yeah, there we go. All right, so in order to show it right away, instead of having to reload manually, we could call `refetch`. Remember on this `usePosts`, we have this `refetch` call which we're calling on reload. So if we were to do this, so let's click the like and then call `refetch`, then it shows the little heart icon. So we could actually pass this down to the `PostView`. And then let's import it. And then we could call it on each one. So there we go.

One other thing I thought was cool—if we go to Expo Haptics, to give more feedback to the user, you can install Expo Haptics which vibrates the phone—does like a short vibration of the phone on any type of action. We want to install that. And then also call that when you add and remove it because it's like a main action that someone likes and it's nice to give the user feedback. In order to call that, there's a `notificationAsync`, `impactAsync`. So you can decide like the heaviness, I guess, or the impact feed style—what is it that they call it? So it's very light, medium, heavy, rigid. I don't know what the difference between light and soft is—that sounds like the same. But you can play around with it and see what you're looking for. So let's just do `medium`.

Of course, this isn't going to work on the emulator, so you're going to have to build on the app to check this out. And you could even change it so that maybe liking it is `heavy` and then removing a like is `light` because you don't want people to remove likes. I just think it's a nice little touch.

The next thing we want to do is do a repost. Reposting—I guess this is another thing I did a couple different ways. When you're reposting, you're basically just showing the original content creator. Like Tim, you're going to show all their same information. But you want to show it or you don't want to show it eventually on a profile—republishing means like I liked something and I thought it was helpful and I want to post it on my feed, but I still want to show all the original information.

How I did this was we're just going to repost almost all the same information and then we're going to add just one line that has `repostUserId` so that we can query that when we want to show specific items that we've reposted. I'm just going to put it in the same post table. That's so that I don't have to do a different query to be like, "okay, get all the posts, then get all the reposts, and then order them by date because we still want to show the most recent information"—and then merge those two arrays. It's just not a very clean way to do it. You could say the way I'm about to do it is not super clean either, but I just think it's a lot faster and more scalable. Because you want to treat a repost just like you would a regular post, but you just want to be able to differentiate to the front-end user.

We're going to add another new row, or sorry, column. We're going to do `repostUserId`—string, optional. And you could associate it with a user, but I didn't because there's really in Threads only one scenario that reposting is being used. It's when on the home feed, which you don't need all the information of the user. So you could add the relation. I don't think I'm going to. It's just going to be a string that we could query on. `npx prisma db push`. And of course it's optional because most of the time this is going to be empty.

This is one of those things that if you want to add more functionality to it, you could just join on the user. I just don't want to do too much overkill, too many joins to the user, especially when we're not going to use it at all.

To add a repost, let's make this button pressable. So let's go back to view. Remember we put our pressable thing on everything already. Honestly, in the message circle, we could just do a `router.push('/thread')` because it does the same exact thing that the overall item does. Definitely we could remove this pressable and maybe we might eventually do that, but this router does the same thing. So if we were to click this icon, and even if we were to click this, it goes to the same place. Both areas you can click reply. And then repost—so repost doesn't do anything just yet. So let's call `addRepost`.

Let's create it. We want to add our repost functionality. This honestly, this is where I'm a little conflicted because I want it to show up in the main feed. If we do it the way I'm going to do it, it's just copying all the information from this post. So you could just do like `item`—`console.log(newPost)` and then we'll repost. `userId: user.id`—and you `console.log` this post. So if we were to repost this thing, it would show exactly the same information, the same parent ID, but it would have a difference, like it would have a different regular ID in general. So we would have to create a new ID here. `Crypto.randomUUID()`.

This would be where you wanted to maybe create your own thing on add a repost. If you want to add more real functionality to reposting, what I'm trying to accomplish is just being able to show it as in a different line here. I'm going to be able to do—let's see—where should we put it? I want to show it right above the user information. So `HStack`—no, I don't want an `HStack`. And I want this to be in another `HStack`, actually. Username—it's a little confusing because we're logged in as the same user, but maybe a little smaller, black—bold. I don't know if that's a—yeah, that's a—let's just do a stroke width 12.

So I just want to be able to differentiate this as a repost. Obviously right now I'm showing everything as a repost. So it'd be like if `item.repostUserId` exists. So none of them have it. So we would show that otherwise. Just to show it again—this is all I'm trying to do. You might want to add an association so that you can show that person's username. So maybe we will update the schema to add repost user associate with this repost user ID, and then this field.

But maybe this is a good example—but if we do this, it's going to yell at us. And that's because we have two referencing the same model for user and repost user, which is why I originally didn't put this as the association. So in order to fix that, you're going to have to clearly differentiate the two. So here we could put `user` and `username`—`post` at relation to `user`. And then we would have to do the same line to—`repostUser`—and this would have to be different than this field. So maybe can't be `user`. `repostUser`—I think that makes sense. So you have to differentiate the relation between the two, or else it's going to be conflicted. So it says like "error validating model post—ambiguous relation detected." It's ambiguous because you have two fields referencing the same model. So then that asks you to do `relation.name`. It's pretty helpful with this error handling. So if we do `format` again, it's successful. And then where you could do a `post.repostUser.username`—and there we go.

Now we could go back to the view. We would have to change our query as well in our hook. So you have to differentiate between the repost user is still referencing—they're both referencing the user model, but they're referencing different fields of the repost user ID and the user ID. So you can see it if we go to repost user ID and user ID. So you have to clarify that in your query now. Which does certainly makes it a lot more complicated, but now we should be able to go to—let's comment this out because I forget the syntax.

So let's `console.log(item)`. Let's find where the repost user is not null. Okay, this one right here. See how—see, we got null down here, so there should only be—let's check the database, actually. There should only be one. Yeah, there should only be one post with a repost user. So we could reference it as `item.repostUser.username`. And it's joining on this repost user ID. So repost user down here. If `item.repostUser` exists, then we do "Reposted by" `repostUser.username`. There we go. I don't know why I added this space down here. But I want to add "Reposted by" and next to I don't want next to down here. So what I just want the username to be bold.

All right, so you can see "Reposted by Tim." And if you wanted to, now you could click on that person, but you could see who reposted and then how it—okay, so we got to fix—see how that's what disappeared. So that's what the space is. Now this `item.user` we changed it to—what did we change it to? Okay, lowercase `user`. `user_id`. So that should be an easy fix. So wherever I can find it—oh, `user`. There we go. Okay. So now we can see who reposted it. And then, putting this in the same table allows us to just query based on time, no matter when it was created, because maybe this was only reposted 1 day ago, but so—okay, let's try—we need to make this whole thing scrollable.

Let's say this was a couple days ago, but I would we want to resurface this. You're like, "Okay, I thought that was very interesting." Or it was reposted a year ago, and you could resurface it, and still post, and the person still retains all their information. So this whenever we do have an avatar, it still show their avatar, their username, their content, their original post. It wouldn't show the comments.

So this one—yeah, we have to fix this query now. Since we really changed a lot on this query, because it still says across on thread. So it's no longer `user`. Although I think if we—I wonder if we just do this—`user_id`—I don't know if that'll work. I don't think any of these have comments. Okay, let's double check this actually. One, you're going to add a thread, two, three. Oh my goodness. Okay, so we're getting different error—failing row contains null value of—is this the same error that we're running into before when doesn't always carry over the right username? No.

Okay, so code failing row doesn't have a user ID—post provider—update post. Okay, I think this `useEffect` just isn't always getting called. So maybe in this map—if ID equals ID return and you could do `userId: user.id`. I definitely want to mess this one up because I don't love this already, but I want to see if it works. So that only gets called once. `updatePost` gets called every single time we run anything. So let's try to create another post. And do one, two, three—user ID—okay, and then let's just do the same—post. All right, this is actually a bug we created in a previous episode, but glad we're fixing it now. There we go.

And then the whole purpose of this was to make sure it still shows the comments. Yeah, okay. So now we saw to fix this as well. So in the thread—let's go to post view. Because it's using the same post view. Because our query that we're passing in here is different than the query that we're using. Got it. Got it. Got it. Okay. So we either need to update this to capital U for user or update the use thread. So see how one is capital and one's lowercase. So if we were to reload that—oh, wait, we need to do this one, too. If we wanted to do that. All right, so we get—and now we have username. Since the view is actually using a query from two different—we probably could combine these, make sure it's consistent, but whatever it is, it has to be the same format. So you can either do either uppercase or lowercase, but it has to be the same on both of them.

We did a lot more than I thought we were going to do. So we got the main part of this was to be able to like and unlike, which was honestly the easy part, and then being able to repost a post. So we click that and now we can do repost and then this one should not show any comments because it's a reposted version, but this one should. Yep. Okay, so there we go.

Reposting, likes, unlikes. In the next episode, we're going to actually maybe start creating the actual search and profile pages to be able to click on some of those and get to see more information. So hope you join for the next one. Peace.

### Code Example: Like Model and Functions

```typescript
// prisma/schema.prisma
model Like {
  id        String   @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  userId    String   @db.Uuid
  postId    String   @db.Uuid
  createdAt DateTime @default(now())

  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  post      Post     @relation(fields: [postId], references: [id], onDelete: Cascade)
}
```

```typescript
// hooks/usePosts.ts - updated query with likes
const { data, error } = await supabase
  .from('Post')
  .select(`
    *,
    user:userId(*),
    place:placeId(name),
    likes:Like(userId)
  `)
  .order('createdAt', { ascending: false });
```

```typescript
// components/PostView.tsx - like functionality
import * as Haptics from 'expo-haptics';

const handleLike = async () => {
  if (isLiked) {
    await supabase
      .from('Like')
      .delete()
      .eq('userId', user.id)
      .eq('postId', post.id);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Light);
  } else {
    await supabase
      .from('Like')
      .insert({ userId: user.id, postId: post.id });
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Heavy);
  }
  refetch();
};
```

### Code Example: Repost Functionality

```typescript
// components/PostView.tsx
const handleRepost = async () => {
  const { error } = await supabase
    .from('Post')
    .insert({
      id: Crypto.randomUUID(),
      userId: user.id,
      text: post.text,
      parentId: post.parentId,
      repostUserId: post.userId,
    });

  if (!error) {
    refetch();
  }
};
```

---

## Profile Navigation and Avatar Upload: Complete Walkthrough | Episode 17

Hey everyone, what is up? Welcome back to the series on how to build Threads from scratch. In today's episode, we're going to actually work on a tab other than the home or the post screen for once. Right now we don't have a search page, we don't have an activity page, or we don't have a profile. But like I said in the previous episode, all these will come together pretty quickly since we have all the components already built out to populate these pages.

First thing we're going to do is actually the profile one. Right now if we go to the homepage, we don't have an image—it's just the username. That has to be updated as well to have a fallback text. But what we really want is to be able to upload an avatar or a photo of ourselves so that it shows up here instead of the black screen. But before we get to that part, we need to be able to give them a page that they could actually edit their profile, and that would be this tab at the bottom for profile.

In the future—as in maybe this episode or the next episode—we want to be able to click on a user as well and see their profile as well. So if we were to click on—it's hard to tell because we're going to have to create a new user to differentiate between our user and someone else's accounts—but when we click on this, we want to be able to see that user's profile, and then if we click on this profile, we want to be able to see our profile. But they're going to look the same, but they're going to use the different obviously user information. So we want to create a shared component between those two.

First thing we're going to do is go to app and we actually already have the page itself. Let's create a folder and we have this as well. Okay, so all we have is the button to log out. I created a screenshot just to see what it looks like in Threads. It's a pretty simple page—we have our username. In Threads it's a little different because they have the name and then the username at the bottom. All we are asking for from the user is their username, which for now I'm just going to keep the same. So we could just do this top bold part, we have the little icon to upload your photo, we have edit profile which we're going to use in an action sheet. I really like this one because it's nice and it's pretty simple—it's actually cool because it works on web as well but it looks like a native modal action sheet. We have share profile—going to be able to share it—and then these three tabs of threads, replies, and reposts. Threads we just want to show our own threads that we've created. Replies maybe we'll skip replies for now—I guess that would be like mentions. Reposts we just did that in the last episode, so this one will be super simple. Maybe we'll fill in threads and reposts and then come back to replies later.

First thing I want to do is create a shared component. Like I said before, we want to be able to use the same profile component in two different pages. Let's say just to show this actually—let's create a new—we already have this profile tab, but we want to create another profile tab that is not a modal but it slides in from the left. Just create a new file. I might be a little hesitant to call it `profile` as well since we have it in here as well—so that might be confusing. But at the same time, it is using the same components—that might not be a problem. We're going to eventually change this to the profile component, but for right now that works.

Let's put in a stack screen—profile—header shown. Let's just see—we need to be able to go back. What I was thinking for this one is—okay, if we go home, we go to view—right now this just goes to thread. Actually I'm going to remove this for now because remember we already had this—we added this in the last episode—`router.push`—this does the same thing. So you have to click on the little message icon. So that goes the same thing because it gets a little confusing of what's clickable because almost everything in here is clickable but it goes to different places. This name should be clickable—it should go to the page. Recursing right now for the profile comment goes to the thread instead. Repost doesn't go anywhere—just repost. And send—once we actually start to have friends, we can send post to people. We want to differentiate between the clicks here, but on this one—so we have this Avatar—we don't want to make this one actually—we probably can make this whole thing clickable, but the main thing I wanted to make clickable was the username. So this right here—so you could just make the whole `HStack` clickable. Obviously we're going to have to change this path name, but let's make sure it doesn't change the styling at all.

Now if we click this, should go—try this—oh yeah, so if we click that it goes to thread, but we're going to change this to `/profile` and then we want to pass in the ID of `item.userId`. Yes, that's right. Let's try that again—yeah, okay. So see how it just goes to this profile tab—that's because we just pushed it to the same screen right now. But we want to create a new file.

Usually how I create shared components—you just create this `components` folder and then in here it's assumed whatever components are in here, they're building blocks for the other pages. But we have this automatically created UI from Gluestack, so I didn't want to put it in here with the Gluestack components because this is a little confusing. But then I realize there's another folder in here of UI—so we can just create a new folder and then we just call it maybe `shared`. So now it differentiates between the Gluestack automatically generated components and then the ones that we create for shared. Do we want to call it `profile` again—maybe just `user`—call it `profile` for now—whatever. And then we copy and paste this.

What I want to do is—new user profile—differentiate between the two. And then actually we do want to create another—just for consistency purposes—it is another page and we're going to keep the share profile. This is probably why I want to rename it—damn it. So this `profile` is going to be the tab profile, and then we're going to create another screen of `/profile`. So maybe I could do in `screens/tabs`—not caps—and then in this tabs one I can Lally Define—okay, search, home, activity—and then in off you have the off—GIF—these are the sub pages.

What I'm trying to do is copy—okay, here in this main layout I have `tabs` which corresponds to this tabs folder down here. We have `off` which corresponds to this off—and then below this we have other individual pages—`post`, `camera`—unique because it's technically part of tabs but the way the structure is to get it to be a modal, that's why it's its own screen. But I just put it here anyway. `gif`—it's its own—`places`—`thread`—I got actually. But then in here we have to change—not that one here—activity—all these updated already—nice—empty—all tabs.

Okay, so this is going to be our profile and then this one's going to be the user profile, but we're going to put a shared component on each one of these. All right, there we go. So screens—we had to restart a million times but at least it works now.

Let's try if we click it to change the route that we're clicking to now—in that home view, this pressable event—it's going to be `/profile`. Since on this route we're on `/tabs/profile` and you click on this one, it just goes to `/profile`—the `/tab` or `tabs` is still there, so it's like keeping the parent item. Since we haven't named the same thing—okay, so I figured this is going to be a problem. Okay, so we just want to rename it to like `user` and then in layout—just `user` down here—so let's try this—still goes to profile because we got to update the route. So if we change this to `/user`—same thing for this `/user`—we still want to pass the user ID—here we go. Okay, that was an interesting one.

So now that we have the different routes fixed, I'm just going to rename this to `user` as well. Okay, so we want to use this `UserProfile` in both the profile and then like we could differentiate between the user. So we're going to pass in like a `user` item here—or actually we're going to pass in—this is a route, so we're going to pass it via params. We'll come back to that in a second.

We're going to do `const params = useLocalSearchParams()`—`console.log(params)`—okay. Let's use the shared component in both places. Going to do `import UserProfile from '../../components/shared/UserProfile'`—you can just return `UserProfile` for now. On this page, let's just fix the other one for a actually. And then on this page, do the same thing, but here we know the user always going to be us on this profile page—we always want to go to our profile on this click—or whoever is logged in. Let's not say our profile, but you get the point—use `auth` and then we're going to pass in `userId` here.

So the difference between these two is we're going to navigate one the params and one via tab click—trying to decide if we want to pass in `user` here—we just pass in the full user, but the other one we can't do that same thing—which is where my hesitation comes from. And then here we're going to get to this page via params—so actually don't pass in here. Okay, so I got it—I got an idea. We don't want to pass in here—instead we're going to put it in here because when we route to a page, it's actually going to be this page—this screen in here first—and then the screen is going to use a component. So what we do is get params and then we can get a user—so we can create a new hook called `const user = useUser(params.id)`—pass an ID and then pass that user into the component. So basically both components—both pages—get the user a little bit different, but the end component shouldn't care how the user was received—it just has to have the same format. And then in here we can pass in `user`—we can use our import user type from `@/lib/types`.

I like this actually—get the ID and then we have the ability to just do whatever we want with the user. This page doesn't really care how we got it. We're probably going to want to keep these off to differentiate between—we want to know when this component is the user logged in versus another user. I hope all this makes sense—I feel like I'm just repeating the same words over and over again. So we shall see.

Okay, so what we want to do right now is create this hook that doesn't exist yet. Let's remove all this and then we essentially want to do the same thing that we're doing in `auth` provider. So we have this `getUser`—so we could just turn this into a hook and then use that hook here. But for right now, let's just create the hook—new file `use-user.ts`—or `tsx`—no React, just TypeScript.

This `useUser` is going to pass in a query key of the user ID—`supabase.from('User').select('*').eq('id', userId)`—and let's just use the auth provider one. It's going to be a little bit different. We're going to pass in `userId`—we want to match on the ID from the user table. If there's no error, then return the data. I think this is going to be an array, so we want the first item in the array.

Let's call it in our newly created—oh no, sorry—newly created page. I want to import `useUser` from `hooks/useUser`. If no userId, return—still complaining—as a string as a user—okay, because this can technically be null—that's why it's yelling. I just want to see what we're getting here first. All right, so this is the page where we call it here—so it should be called right here—it's undefined—undefined—lovely. Are we passing a user ID? No, they're not either—we aren't, or we're not getting it correctly.

Okay, go to tabs—home view—so we're going to `/user/${item.userId}`—oh, it's just ID—jeez. There we go. There's ID—there's our user—which is an array, so we want the first item in that array. Let's return `data[0]` if there's no error. We're passing in this user ID so that we could query on it. If we come back to that user is cached and to differentiate between—this allows us to use the same hook whether and not caching the wrong data—whether we're using our own profile or someone else's profile—and it returns you two different sets of data from the same query and caches both of them, which is nice.

Right, so in here we got data—yeah, okay—so here got remove this other log because it's confusing—but right here we're returning an object, so that's what we want. With this colon, you can just rename it—so if you have two things named the same thing, but for this case it's just clear to read. In profile, we have this thing—user—`console.log(user)`—and this should be the same exact user format. In this case, this is the same user—so it's returning the same thing—but in a perfect world, this is two different people logged in and it's two different sets of data. But at the very least, it's returning the same thing we want for two different pages using the same shared component.

These components should be very simple where the complexity comes in is this page. So now we're going to start editing everything from this page. Let's come back to here. Let's just do this bold—put an avatar and add these buttons. We don't have any followers, so we're going to come back to that one.

Okay, so let's actually start creating our component—finally—`user.username`. Let's do an `HStack`—yeah, because both of these are next to each other. I don't think we want `itemsCenter`—maybe we do want `itemsCenter`. So we're importing from text—why is it—I swear sometimes—all right—bold and then `size="3xl"`—we want some spacing on this whole thing—we could put it on `p-3`—oh man, I hate—oh, there you go—just so slow—can't tell if it's working or it's broke.

Right—and then in this other side, we want to do an avatar. So maybe let's just create—copy and paste our avatar from this page—put it in our shared component. Of course import all of our files plus import. All right, so here it's just going to be `user.username`—`user.avatar`—we want to do `justifyBetween`—and this one's pretty big—I don't know if I like that—but Avatar size `2xl`—two times—it's so quick to update another times it's not—I'm take off of this one—this is black test.

Okay, next thing we want to do is add these buttons—edit profile and share profile. So it's going to be another `HStack`—this one doesn't have a logout button, so I think it's an edit profile modal. We can actually get rid of this button or just repurpose it. Class name I think `flex-1`—yeah, `flex-1`—just fills up the whole space. Borders are a little grayer—`border-gray-300`—there you go—and then rounded `xl`—maybe `xl`—`p-3`—okay, so then when I put another button—why is one button bigger than the other? This makes—this is something that makes zero sense—they're literally the same thing—why would this—well, right one—it doesn't matter if CSS is in the browser or the emulator—that's literally a copy and paste. Sometimes if this text is a little bit longer it gets weird, but this one makes no sense. So fun stuff.

Edit profile—let's just do an empty function for now. The same thing for down here—oh, is it "Share Profile"—lowercase—and then the spacing just changed—that makes—I swear—okay. We got our little icon which we're going to make clickable soon.

Let's just do these tabs down here—threads, replies, reposts—another `HStack`. Okay, and then instead of doing outline, actually going to remove these buttons—we're going to loop through and we're going to create a `const tabs = ['Threads', 'Replies', 'Reposts']`. Instead of doing an outline, it's going to be a link. That allows us to do—don't make this mistake—`border-1` does not exist—it's just `border` is inherently `border-1`—don't ask me how I know—AKA found out the hard way. Okay, rounded.

What we want to do is actually do this like little—see how it's highlighted when it's selected—and then we do `const [selectedTab, setSelectedTab] = useState('Threads')`. On click, we want to set the tab to whatever the person's clicking. We want to do some styling—so right now they all the same styling, but if `tab === selectedTab`, I want the border to be black—otherwise `border-transparent`. That's not exactly what we want—we want it to be like `border-gray-200`—maybe it's a light—I can't even see it—delays so much that I can't tell—this is actually what I want or it's not. We'll just do the same—we'll do three under right here and change these up to `300` just so it's consistent.

Okay, so we got threads—see—and then it does that—and then on here we can do the same thing with color—`className="text-black"` if it's selected, otherwise we want it `gray-500`. If it takes an hour—sorry if you could hear construction in the background. But okay, we got pretty close to what we were going for. So we got edit profile, share profile, we have threads, replies—each one of them are clickable. Eventually we'll put actual information right now, but to wrap up this episode, we want to also be able to update the avatar on click.

Let's add one more functionality—we could comment this out for now—we're not using logout just yet. But of course you need to be able to log out to your profile, so maybe we'll put like a little modal profile—clickable button to be able to log out. But right now we want to copy the same functionality we have for post—what are we looking for—the ability to upload a photo—post audio—card—oh, it's in this card—that's why I thought it was its own component—which maybe it shouldn't be.

But okay, so we want to basically copy this same exact thing. We want to be able to add a photo and upload it to an avatar field—which we should have empty—yeah, avatar string is optional right now—but we're going to be able to populate that and show that in the profile shared component. Right.

So let's do `addPhoto`—`setPhoto`—import Image Picker—and this will open up the library—it'll get the URI. I'm not going to go over this too much because we already did this—get the type, name, it set the photo locally. So we get that photo real quick. Actually I don't know if we need this or not, but we could just update the user part away—but TBD—we'll see. But we definitely want to upload the file. We want to do `const { uploadFile } = usePost()`—see—AI confuses you—oh, `usePost`—that makes sense—that should be right. Well, that's not what we need—for better or for worse.

All we need is how we could use photo and upload. Although that's not really—is it the cut post either. So we might even want to abstract this even more from the post provider—`uploadFile`—because we have no post to update. We update the user files—user ID—we still want to save it in the same folder and we're just going to name it like `avatar.jpeg`, but we don't want to update the post. So this `uploadFile` is getting called in here—right. I want to get this working before I clean up or refactor this because what we want to do is refactor this post provider so that we can use this `uploadFile` outside of just creating a post. We're going to come back to that, but I just want to make sure it works for right now. So let's comment out that—but we want to return the path still, so it's still going to be this—everything else is still going to be the same.

Let's go back to our component—show new `const path = await uploadFile(user.id, result.assets[0].uri, 'image/jpeg', 'avatar.jpeg')`. The ID, the URI, the type, and then the name is going to be `avatar.jpeg`—that's so we could do like—we don't have to keep saving all of our profile photos—we could just overwrite it. Type is undefined or can be undefined—might not necessarily be undefined. Let's just log this path. Oh, we have to make it clickable too—that would help. So `Pressable` from React Native—we should log just the path.

Almost got it—avatar—oh, the type is the whole—this just hard code for now. Actually okay, so this actually—this time that should have worked—let's double check and then if we do it again it's going to yell at us and I'll show you why in a second. `avatar.image`—oh interesting—it made a folder—huh—I guess that makes sense because we did `/image/jpeg`—didn't do it on purpose, but that's how it worked out. Let's delete this and then do it again—and then `avatar.jpeg`—and then in here we'll have `avatar.jpeg`—and what we want to be able to do is like overwrite that—but this time it probably will yell at us—yell at us—that was hard to—yeah, see it didn't yell at us, but it didn't work either. That's because we have to have the ability to do like upsert storage from upload. So we want to be able to upsert—and I think it's `upsert: true`—and if we do that, this time returns JPEG—reload—yeah, there we go—cool.

And honestly, if we always have it as `avatar.jpeg`, you could assume the route of the—so that's why I named it just `Avatar` instead of a unique ID because technically you wouldn't—don't even have to store it on the user if you just always know this user avatar—it would just always be `avatar.jpeg` no matter who it is—so we technically don't need to do it. But also you want to be able to see if they actually have it or not. But for right now, I just want to show it on here.

We do the same thing—we need to create the same type of path—it's not scroll over all the way to the B—the same path that we're using for the view. So we have this `imageUrl = process.env.EXPO_PUBLIC_SUPABASE_BUCKET_URL + '/' + item.userId + '/' + item.file`—so this would be the `item.userId`—which is the name of the bucket—and then `item.file` which is always going to be `avatar.jpeg`. So you could theoretically to get this working, copy and paste this, find our shared component, use this image URL, update it with `user.avatar`—but even then you can do `avatar.jpeg`—so we know the name of the file. Pass in `imageUrl`—and look here we go—there's our image.

You could do the same thing for this homepage—you're going to change this, but just see it's showing. I want to go through this where—so basically everywhere they have a damn avatar—which is a lot of places. So here we have user here—it wouldn't be `user.username`—although this is the "What's new?"—so this one is going to be `user.username`—sorry. So maybe we have this in two different places now—we can do that in post. Okay, let's do `AvatarURL` and then it should update here. Yep, I'm going to rename this other one—I like `avatarUrl`—better—it's clear—doesn't matter. But what—all right.

Then we can do the same thing for `PostView`—`PostView` though, it's going to be `item.user.id`—`avatar.jpeg`—and instead of this one, do `avatarUrl`—so we're going to need to make that little button thingy more viewable—but now you could show avatars and then update them. The only thing here is you can see the delay in a second—so let's change it—let's do this red—so it's clear—it updates in the database—or sorry, not the database—the storage bucket—see, but it's not going to update everywhere right away. Even if you reload, I don't think this will update because this `avatarUrl` is only set one time on load—so it's not going to take effect until you reload. And now we have these flowers and this file is still 135 kilobytes—it's not too big. But that's why on these photos, these get loaded so many times—so that's why on this upload—sorry, this shared component—we have this quality of `0.1`—if you did `1` and then uploaded changed it again, it's actually a pretty large photo—especially this one—I think so. Let's reload it again—2.21 megabytes—holy cow—yeah, so that quality definitely makes a difference.

So there you go. We need to follow up with like actually cleaning this upload file and abstracting it from Post provider so we could use it in other places—uncomment out some of this stuff. But at least right now we have a profile and it's—yay—add us because we need a unique key—on this key equals `T`—and then that error goes away—and then we're able to navigate to this profile in two different places. This would be our profile as the user logged in as—we don't need that plus button—can get removed—and then we also navigate it to—oh, got a buggy—a little buggy here—so `avatarUrl`—`user`—`user.tsx`—yeah, okay. So we want to clean up this like a little tab bar, make it look nicer—but we're navigating it from this page and then also navigating from this page. So we have two different views of a user.

In the next video, we're going to keep on adding functionality. So right now we have our profile page—maybe we'll fill in our threads and repost, add like a little modal, clean it up, and then eventually get to the activity and search pages. So I hope you join me for the next one and see you next time. Peace.

### Code Example: Avatar Upload to Supabase Storage

```typescript
// screens/profile/index.tsx (tab profile)
import * as ImagePicker from 'expo-image-picker';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../auth/AuthProvider';

const handleAvatarUpload = async () => {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    quality: 0.1,
  });

  if (!result.canceled) {
    const asset = result.assets[0];
    const formData = new FormData();
    formData.append('file', {
      uri: asset.uri,
      type: asset.mimeType || 'image/jpeg',
      name: 'avatar.jpeg',
    } as any);

    const { error } = await supabase.storage
      .from('files')
      .upload(`${user.id}/avatar.jpeg`, formData, {
        upsert: true,
      });

    if (!error) {
      // Update user avatar in database
      await supabase
        .from('User')
        .update({ avatar: 'avatar.jpeg' })
        .eq('id', user.id);
    }
  }
};
```

### Code Example: Displaying Avatar URL

```typescript
// lib/utils.ts
export const getAvatarUrl = (userId: string) => {
  return `${process.env.EXPO_PUBLIC_SUPABASE_BUCKET_URL}/${userId}/avatar.jpeg`;
};

// components/PostView.tsx
const avatarUrl = getAvatarUrl(post.userId);
```

---

## User and Profile Differentiation: Implementing Advanced Features | Episode 18

Hey everyone, what is up? Welcome back to the series on how to build Threads from scratch. Before we get started, just a reminder—if you go to reactnativenerd.com/threads, the full source code along with the full course will be available. Just check that out if you're interested.

In today's episode, we're going to keep on adding functionality to our profile. In the last episode, we differentiated between a user and then the profile. Right now it's the same because we only have one user on our platform. But with two different routes, we could treat them a little bit differently—the navigation is a little bit different too. See how this one slides in and this one is just the tab. But we want to start adding some functionality. Also, we're not going to want to add this edit profile and share profile on someone else's profile, so we will want to differentiate between the user ID and the person that's logged in—which will be a little difficult since we only have one user, but we'll come back to that later.

First thing though, let's add some functionality to these tabs. I swear—don't ask me why—in the last episode we styled this and it's supposed to show gray if it's not selected and then black if it is selected. I think NativeWind just has a mind of its own sometimes because nothing really changed here—it should just show—and this is not going to show anything right now. I'm going to look into this a little bit later and figure out what's going on. Because look, now for some reason now it shows something. But if I just go back and I just save it back to what it was, now it's working—makes zero sense. I don't understand.

But anyway, for this threads—I honestly don't know what replies are. I'm thinking at mentions—we didn't get to yet. So we're just going to cover threads and repost right now because we have both those items. What we want to do is be able to just show this user-specific post. So it's going to have the same feed here but related to just this user. We leverage the hook that we already have.

We did run into one bug because we are joining on users from multiple tables. We have to differentiate between how we're going to join on this user table. One's going to be on the user ID, the other's going to be on repost user. This is only going to get more complicated as we move forward because we're going to do mentions—so that's going to be another reference to the same user table. One's going to be a mention user, one's going to be a repost user, one's going to be the actual user that posted the post or the thread—whatever you want to call it.

We had some discrepancies and we still have discrepancy between these two: the `getPosts` and `getThreads`. Just to recap, `getPosts` gets called on this load so it grabs everything where the `parentId` is `null`. I actually just changed it—I think what we had this one was—we have to use `is` to find null values where we just want to show that where if you have a thread, we only want to show the first item in that thread—and that's where the `parentId` is `null`. Here we have to use `equals`. I want to find this specific post—`getThread` gets called and that's where like the ID of the thread equals the ID of the post that we want to return. In here, we want to do like posts—like the sub posts, so if there's any replies—I think the only one I have to reply on is not that one—this one—so we can see the replies—so that's how this gets comes into play.

But I want to consolidate both of these hooks because as we add more select query on this, there's more likelihood of messing something up between the thread and the homepage—and we're going to use it for Threads as well. Then we're going to add another key for finding repost. In order to do that—hinted at it—I'm going to use `filter` instead because I can't use `equals` here—this isn't going to work if we do this and then reload—it's just going to show nothing. So this has to be `is`, and if I do `is` here—which kind of you would think it might make sense—"this ID is this ID"—so if I reload again, the home feed works but then when I go click on a thread, then I get an error. So what I'm going to use instead is `filter`—filter where the parent ID and then you could pass in the query type—so `is`—`null`—home page still works—and then we can do `filter`—`filter` ID equals—so basically it just allows you to pass in the type of query param and both of them work now.

I'm actually going to not use this `getThread` anymore—I'm going to just change everything so we could use posts everywhere. The way we do that is since the query is different between each of them—like I'm going to do the ID equals ID here, parent ID is `null`—everything else is the same. What we could do is create a new param—let's create an interface `PostParams`—and we're going to pass in a key and a value. The key and the value—the key would be `parentId` and the value would be `null` for Thread. The key would be `id` and the value would be the ID of the actual—the key is `id` as the string and then the ID is like some UUID in this case.

What we're going to do is—also what we do want to do—since we're doing `filter`, each one of these filters—one is using `equals` and the other one is using `is`. So let's just do—I was thinking you could either do like `type` or query—no, I like `type`—yeah, I think that makes the most sense. Replace those values and then pass it in. We have to pass it in—we're calling the `usePosts` on the component itself. We're going to pass in a key, value, type—it's going to be on the query key so it can differentiate between the different types of queries and cache them. Pass it into `getPosts` and then of course it's going to fail because on our homepage we're not passing those values in. So what we want to do is do `key: 'parentId', value: null, type: 'is'`—reload and it works. What we want to do also is the Threads as well—so wherever `getThread` is getting called, we want to replace it with `usePosts` and then it's going to be—what was it—ID equals ID? `key: 'id', value: id, type: 'equals'`. Pass in the params—`usePosts`—import `usePosts`—it's `usePosts` or `usePost`—`usePosts`—yes. And then we can remove `useThread` and then reload it and then check to see if it passes in the thread. We do have to change one more thing—we have to change the queries. Remember like I said in this `getThreads`, it's passing in—okay, so we got star, user ID, and then place. So we got star, user ID—I guess it's fine—it's just I just trying to copy it exactly—and then place—and then we also have like here—and then we also want to add this sub posts to here as well.

So let's reload and then try again—yeah, there we go. This actually helps us because now that we're doing the sub posts, we weren't doing this on the home page before. Now we can actually put a count next to this comment thing so you could see how many comments each thread has without clicking on it. But first let's clean up what we have and honestly—oh, interesting—trying to put this on multiple lines because it's getting long—but yeah, okay. So just to make sure to be clear of what's going on—okay—and then we just remove this `useThread`—doing anything anymore—make sure we don't have any errors—first—yep.

Okay, so then on homepage, let's log to see—the image—play—flat list—we want to do in the `PostView`—and then here we could put `MessageCircle`—`item.children.length`—yeah. So you can see that this is—I think this is the only post that actually has replies—and it's number two. So let's do a second here—and I forget—I don't know what it looks like on Threads—I don't know what side it's on—but I don't think it really matters either. Is it on this side? I feel like for some reason that looks right, but honestly have no idea. Here we go—nice—and let's see—testy—and then we can see now this one has on comment and then it shows up. We could change it—you could see that when we posted it right away, it didn't show the post right away because it didn't call a refetch—so that could be part of our cleanup as well. But now we have our little icon with how many comments there are—you're more likely to click on if there's some action going on.

Okay, right, so now let's go to the actual profile—which is what we're supposed to do from the start. We're going to put this—I keep forgetting—this component is all the way up here. So we want to use `const { data } = usePosts({ key: 'userId', value: user.id, type: 'equals' })`—let's import our hook. This one is where the user ID equals user ID—yeah, so `user.id`—so we want to make sure it's the `user.id` instead of the auth user. I know I'm just going to be all over the place—I guess we only got one—easier. There we go—there—and then let's loop through them. On home feed, it's just copy and paste the same thing. Since this view is already its own component, honestly we might want to change move this `PostView` and rename it because `View` is a terrible name—what was I thinking—and put it in our shared component as well. For right now, let's just get it working though—put it or share—and it's going to be on threads—so we only want to show it on threads—but right now I'm just going to show it for all of them—the button won't do anything just yet.

So `PostView`—screens—tabs—view—now that this is being shared into multiple components—that's probably what I want to move it to the shared components thing—and then we want to import the same—is loading—remember the cool things we get with TanStack Query. Okay, so we got flat list, passing in data, refetch, we got the divider, and then the `PostView`—yeah, see that's why components are great—just works out of the box. Now these things aren't going to do anything just yet because it's just showing the same data.

What we want to do is update this `usePosts` query on this click. But first move this `PostView` and rename it because it is being shared. Of course this is going to yell at us because it's not—and I do want to rename it to `Post`—so it'll be `shared/components/shared/PostView`—and then we got to update here—close—tried to fix it—and then I think we just got to reload. Honestly this Thread—I don't know why I put it in home—it should be its own page just like the rest of these. It doesn't have to be, but just for consistency purposes because everything else is—oh, lovely—screens—tabs—home—thread—oh yeah, sometimes React Native just can't—or the emulator just can't handle all the changes, especially when you're doing file changes—that's usually when it just completely zones out on you.

I got `PostView`—honestly I should probably call this `Profile` but whatever. So now we got `PostView` being used in three or four different places and that's only going to continue. So now we got thread, we got profile, we have this—so see how it took a second to load right away—but if we go there again, it won't reload it—so it's just super quick to go back and forth. That's part of TanStack Query.

Okay, so now we want to change to repost as well. This is the first time doing this query—we haven't done this one yet. For reposts, we want the query to be where `repostUserId` equals our user ID. Actually this is an easy one—only thing we want to change is this key because the value is still the same, the type is still the same. So can we get creative here? Maybe instead of enum—`const tabs = ['Threads', 'Reposts']`—maybe we could just do an array of objects so the name can be—oh, yeah, that actually works. I was just going to replace this but like that instead. So the name is—the value is going to be `tabs[0]`—Threads would be `Threads`—no, so the name is just going to be—let's replace this one—okay—and then the key—there we go—the key `parentId`—the type is always going to be the same so—`parentId`—user ID here—the key is going to be—I don't know what this key is going to be, so let's just keep it the same as `userId` for now—and then key is `repostUserId`—so that's the one we really want. Let's do—yeah, that makes more sense. Let's reload to make sure that worked. So we have the enum—just making sure it's consistent with the name—and then we're going to pass in if the selection changes, we're going to change this key. Let's make sure this works though—yeah, okay. So now what we have to do is—do actually that's a log—it should be `tab` and then the default is `tabs[0]`—so we do `tab.name`—yeah, yeah, there we go. All right, `tab.name`—`setTab` is just going to be `t`—normalize—what the hell is that? Okay, so no more TypeScript errors—`console.log(tab)`—so see how it gets the key—so the name changes—we're just playing the names up here—but what we really want is `tab.key`—and then these two should be the same and this one should be different. Heyo dude—hooks—I love hooks—it's so slick. So see how this is gone the same thing and it doesn't reload it—it only reloads the section—okay, that's nice. I did it in a worse way the last time I did this, so I like this method much better.

Okay, so then we got threads and reposts—whenever we figure out what the replies are, we could do that one too—that should be an easy update.

Let's add some action to this edit profile and share profile page. For share profile, we're going to use the `Share` functionality which is actually built into React Native—don't have to use Expo for that. For the edit profile, we're going to use this action sheet which is super nice—it looks good, it works on web which is cool, but it looks great on mobile as well. This action sheet is actually what reminded me—made me think of building Threads because this whole Gluestack stuff looks like Threads UI—especially this action sheet.

First thing I'm going to do is let's just create a new file called `BottomSheet`—we're probably going to want to specify because we're gonna use this a couple different times. We're just going to copy what we have here and we're going to import `useAuth`—log out—and then we're actually going to handle the action states—edit—let's just call it `BottomSheet`—default—actually that's my easy way of not naming things. Then we want to import it into `PostView`—but here in this user, it's going to be `BottomSheet` and honestly it doesn't really matter where you put it because it's going to overlay all the content. I want to move this to—yes, exactly in here—`default false` and it in—that's so we can put the action to this button right here—so it's like ask set—`setShowActionSheet(true)`—thought was going to yell at me for something but that worked really easily.

Yeah, this—I don't need—don't need this. So all it does is take in this action sheet which is all from Gluestack—this is one of the cool features of Gluestack—I didn't do any of this—this is already pre-built and it looks nice. On logout, you're going to `setShowActionSheet(false)` and then sign out. The reason I say we're probably going to want to rename this is because we're going to use this in a couple different spots—but for right now, it works fine. Let's clean it up—interface `BottomSheetProps`—the cool part is it also makes the background faded away and then if you press it, it automatically—it's like keyboard avoiding view—it goes down. So I really like that a lot. We could keep we could add other buttons to this if we want, but for right now let's just sign out.

Share—we're going to go to the React documentation and you just have to import it from React Native and then `await Share.share({ message: 'Check out my profile on Threads!' })`. It'll show the default share modal from whatever device you're on—whether it's Android or iOS. So let's import `Share` from React Native. This is different from the share functionality in Expo because that's sharing a file between devices—that's a lot more functionality that we don't need yet. We don't have—her check—yeah, sure—share profile—pass it in—but yeah, okay—anyway it works now.

So now we got our full profile—edit profile—you can sign out—share a profile—there's nothing really to share just yet unless you send a deep link which we don't have set up just yet. Then we have our threads—replies is just the same as threads—and then we have our reposts. So we have most of our functionality for a profile.

In the next episode, we're probably going to want to start doing the—share sheet invalidated—I don't know what's going on with that—we're going to want to do like followers and friends and be able to friend people from here and from here as well—and then be able to show and hide this and actually put functionality to this plus button. So yeah, hope you join me for the next one and see you next time. Peace.

### Code Example: Unified Posts Hook with Filters

```typescript
// hooks/usePosts.ts
interface PostFilter {
  key: string;
  value: any;
  type: 'equals' | 'is' | 'like';
}

export const usePosts = (filters: PostFilter[] = []) => {
  return useQuery({
    queryKey: ['posts', filters],
    queryFn: async () => {
      let query = supabase
        .from('Post')
        .select(`
          *,
          user:userId(*),
          place:placeId(name),
          likes:Like(userId),
          children:Post!Post_parentIdToPost_id(*)
        `);

      filters.forEach((filter) => {
        if (filter.type === 'equals') {
          query = query.eq(filter.key, filter.value);
        } else if (filter.type === 'is') {
          query = query.is(filter.key, filter.value);
        } else if (filter.type === 'like') {
          query = query.like(filter.key, `%${filter.value}%`);
        }
      });

      const { data, error } = await query.order('createdAt', { ascending: false });

      if (error) throw error;
      return data;
    },
  });
};
```

### Code Example: Profile Tabs with Dynamic Queries

```typescript
// components/shared/UserProfile.tsx
const tabs = [
  { name: 'Threads', key: 'userId', value: user.id, type: 'equals' },
  { name: 'Reposts', key: 'repostUserId', value: user.id, type: 'equals' },
];

const [selectedTab, setSelectedTab] = useState(tabs[0]);
const { data } = usePosts([selectedTab]);

// Render tab content
<FlatList
  data={data}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <PostView post={item} />}
/>
```

---

## Building a Social Media Following System from Scratch | Episode 19

Hey everyone, what is up? Welcome back to the series on how to build Threads from scratch. In today's episode, we're going to go over adding followers and following section. We can go to a different profile—right now we're not showing anything—but on Threads there's like a little section here to see who this person is following and then also be able to click on one of these and actually be able to follow this person so that you could change the main thread to either show everyone that you're following or just everything that's new—so you have that flexibility.

First thing we're going to do—and we're also going to show the activity—I think I have—yeah, I took a little screenshot of what we wanted to look like—this the activity page and a couple different sections on top—but we're just going to focus on the follow section for today.

So let's get started. First thing we're going to do is create a new—actually close some of these tabs—a new model for followers. Let's go to schema and it's going to be pretty similar to the association between this repost user and post—they're both referencing the same table—so we have to define this relation. We're going to have to do the same thing with followers because it's going to reference two of the—it's going to reference the same table—follower and following is going to be the same thing.

We're going to create `model Follow`. ID—we're going to use this default generated ID—and then `followerId`—it's going to be required and it's going to be a relation to the user model—and then have the `followingId`. The big thing to remember here is we have this `followerId`—believe me, this part gets really confusing because this is my second time recording this and I just don't think it was very clear in the first one. The followers is going to be—we're going to use it a bunch of different times and different ways. We're going to use the same table and we're going to create two different hooks for the same table because we want a list of people that we're following so that we could see—okay, if we're already following this person then we don't want to show the plus button. If we aren't following, then we want to give the option to start following them. Then in activity, we're going to show the people that started following us—so those are two different things. Like the follow—everyone we're following—it would be `followerId: user.id`—people that are following us—our user ID would be the `followingId`.

Let's run `npx prisma format` to make sure we don't get any errors and clean up the spacing—and then `npx prisma db push`—shouldn't run into any errors because it's a completely new table and everything here is required—there'd be no use in this if these were optional.

Okay, so now let's restart again. I guess the first thing we want to do is add two different functions. Just like we have `addLike` and `removeLike`, we want to be able to do `const followUser = async (followingId: string) => { ... }` and then `const unfollowUser = async (followingId: string) => { ... }`. If we want to follow these, it's going to be the followers table—they're both going to be the same table—but it's going to be where our user—so the person logged in is the `followerId` and the person we're following is the `followingId`.

We will actually refetch because—oh no, sorry—I don't even have that functionality yet—so there's nothing to refetch. So let's just add that for now. Then to unfollow user, we want to find where the `followerId` is our user ID and the `followingId` is the ID of the person of this post.

Then we want to put the functionality around this plus button—so let's just put a `Pressable`—although can I make this `Avatar` badge clickable? I don't think so—but worth a shot—no—okay, so let's just make it pressable. For now, we're just going to do `addFollower`—this is what we want to do—we want to change the functionality based on if we're already following or not. But for right now, we're just going to on this click `followUser`.

We're going to go to database—oh, yeah—good thing I came over here—remember we added a new table—so we want to make sure we all the little lock signs are all lined up for development purposes—clarify that—and then we go back and now it's RLS disabled—so now we should be able to push to that table.

We'll want to fix this because right now I did create a different user because this already confusing following follower model would be even more confusing if we're using the same user. So I am logged in as "reactnative.nerd" and you can see that by the top part—so we want to just—we'll remove this one in a second—we just want to follow Tim.

All right, let's try this again. So we click this—no—after a bunch of logs—check our database—okay, we got the field there—just had to restart the application because I think I just cached old code. So now we have the ability to follow a user.

Now we want to do something with that—we want to change this—we don't want to show this plus button after you follow. So you want to be able to change that. What we're going to do is create two different hooks like I said—two different hooks with the same model. So `useFollowing`—let's start with `useFollowing.ts` and we could just do copy and paste this for now. So we just do `useFollowing`—`getFollowing`—change this up here.

Okay, so then we do `supabase.from('Follow').select('followingId')`—and remember since we have this association, it's a little bit more complicated join because you have to define specifically what user relationship you're using. We have the `followerId` where our user ID—so `followerId: user.id`—and then we want to return—what we're doing here instead of just returning data, we want to return `data.map(f => f.followingId)`. You'll see here—let me `console.log(following)`—then we want to return `following` and let's call this in `PostView`—so `components/shared/PostView`—right now we have `followUser`—let's import our hook—so `following` we're going to rename it as `following` so it's clear—`useFollowing`—so these are people we're following—so we're passing in our user ID. Ultimately what we want to do is if the following includes—if who we're following includes the post of this user ID, that means we're already following—we don't want to show the plus button. We have this `unfollowUser` but I don't know if I'm going to keep that—usually it's just it removes the—doesn't like that—that'll do an empty function—usually on Threads, if you're already following then it just removes this ability to add a plus. Actually it doesn't show it at all. So actually we want this on the outside—and so we're going to want to do if it doesn't include then return this Avatar—and here it's really only going to be `followUser`—otherwise it's just not even shown at all. So it doesn't matter.

Okay, so it disappeared—so that should mean that's because it's taking in here and then down here—okay, perfect. You could see in here I'm logging two different things—this new one that we created. So we're just looping through the data and the data that is getting returned is this—so we got `createdAt`, `followingId`—right now I added this—for this, technically we only need to return `followingId`—yes. So technically I could just put this up here for future reference—`console.log` it out—and then put this key right here and just return that—and then reload—and so that it's at least a shorter less data getting returned. Right now this is all we need—in the future we're actually going to need to return this full part, which why I just removed it for now—but then we're just turning this into an array. So then we could do `array.includes`—this instead of like mapping through—it's just cleaner honestly. We can do this on the front end, but for right now let's do that.

Okay, oh actually I'm not doing in the front end because we are going to come back and add this query in the future—so we're going to have we're going to return two different things like I said. For right now, we just care if we're following them already or not.

Then we're going to do—so in this activity page, we have this follow section—so it's going to be the opposite of this query. So it's going to be called `useFollowers`—so let's call it `use-followers.ts`—just copy and paste this baby for now. So `useFollowers`—`getFollowers`—and then here this one's a little different—we don't want this part and that's because we're going to show their—we want to join on user so we could get their avatar, their username—just their avatar and their username actually—but that's on the user table and not on the followers table. What we have to do here actually is here's where we do have to do a join—and then it would be `user` and `followerId`—yeah, because they're following us—it would be their user information—but we want to find it where the `followingId` is our ID.

Before we remove this—we only want to show this plus button also if—or we don't want to show it if it's our own profile. So you could do `and user.id !== item.user.id`—and that should disappear. Yeah, so let's just check if this is our post then don't add the ability to follow yourself—because that's cheating—no, it's just confusing honestly if you're able to follow yourself—especially for this tutorial.

Okay, we actually don't need this `unfollowUser` just yet—I'll just comment it out—make things super simple for right now. Okay, we're good for this page for now.

Let's go to activity and like I said we're going to start making it look like this over here—activity. So let's add some text—this is from—yeah, so `size="lg"`—bold—I think it's going to be `extraLarge`—oh, maybe `3xl`—and then plus name—text black—yep, there you go. Let's move this over—this keeps getting overlapping—and then here we want to show a—this is like a scrollable list of like buttons. What we do is do a `FlatList`—not `PostView`—definitely not what we want—turn no stops—adjusting post—jeez. We want a button—oh, from Gluestack—we're going to contact to this in this section—this section in a bit. First, we want to do `Button` and it's really going to be differentiate between an outline and a solid button. I think Threads does like outline and then like really lightly colored outline—but I like the differentiation between like solid and not. We're going to compare to see if like they're already—we're already following them—if they're following us—and be able to follow back if not.

So let's import from `@gluestack-ui/themed`—and okay, so we want to do `const tabs = ['Follows', 'Mentions', 'Reposts']`—and then let's loop through—okay, and then let's make this horizontal—here we go—and you can see it's scrollable—let's hide that scrollable thing so `showsHorizontalScrollIndicator={false}`—and then `item.name`—there we go—and let's add some content container—no, class name I think it is—yes—I'll be honest, I was very surprised NativeWind worked on this—yeah, so that works. Then let's add some padding to the whole thing—yeah, I'm going to have some padding up here too—although—maybe just do `px-4`—yeah, that works.

Okay, I was going to make this outline—a little border—or sorry, rounded—not full but maybe large—yeah, that works—and then we want to be able to add some clickable functionality to this. So on this one, there is `onPress` event and we want to be able to select the tab—`import React`—and then if the selected tab—we're going to right now it's defaulting to Follows—so just `selectedTab.name`—you could just do an array of strings but whatever—and then we want to do if `selectedTab === item.name`—do `solid`—otherwise do `outline`. Hey, look at that. Okay, so now we got our button header—you know what, I am going to change it to just strings—I think it's—oh, I just forgot one thing—so close—okay, same thing.

The next thing we're going to do is we want to show the following section. Right now we're only going to do the functionality for this one tab—honestly we're probably going to want to do each one have this being the parent item and then in activity show different—I'm just going to do that actually. We want to be able to show the follow section is going to show users—the likes can show users—I think I just added that one—repost is going to be show the actual post—so `PostView`—so it's going to treat each section a little different. Let's do new file `Follows.tsx`—copy this and then remove all of this—we do need—let's just put a empty array for now and then returning nothing—it's going to yell at me so I got to return `null` I think—and then let's import the from down to here—so yeah, we're going to do something like this—so change the views depending on what's selected. For right now honestly we just do `Follows` and that's it—so right now it's nothing but at least this allows us to abstract the code a little bit because this is going to be we're going to add some functionality in here.

First of which is importing—so here we want—not the people we following—actually we're going to import both but for different reasons. What we want to show is just everyone that's following us for right now. So let's import that hook—we don't need to pass user ID—we could just use our hook `useAuth`—I don't know why this no matter what I do, it never gets this `useAuth` right—it's very odd. Okay, user—passing into `useFollowers`—and let's `console.log(data)`—right now it's empty.

Okay, so I'm going to have to log in as the other user and then follow myself. So let's see if this works—I think the other user is—thought I thought—one, two, three—one, two, one, two—okay, nice. Okay, so it's logged in as Tim and then let's like—or follow—oh, did that work? I don't know—yeah, it did work—we just didn't add the refetch functionality. So if we reload it would show—would not show—yeah, there we go—disappears. Okay, we got to fix that actually. But since each person's following themselves—I'm just going to stay logged in as Tim right now—because if we could see down here, it's returning the data that we want.

So we want to loop through this data—the user is ourself so we don't want that—oh, wait—no, sorry—oh my God, I'm confusing myself—the user is the person that we want to show. Okay, we're logged in as—this is Tim—so "reactnative.nerd" data—and then let's put some stuff down here. So what do we want to do? Probably an `HStack`—an overall `HStack` here—we're going to do an avatar—use the same avatar from the profile—then inside that is like a `HStack` right here, a `VStack` right here. Okay, so we'll start with the `HStack` to import it—components—and then in profile—which is actually user—we have a lot more logic on the other avatar—I just want to copy and paste this one.

Let's import it and then it's going to be `item.user`—Avatar URL—we're going to have to create because remember we did—and if we go back to user, we have this `avatarUrl`—let's copy and paste that. If they have one in their bucket—and so I really—this breaks because all we use the user ID and we know the extension of `avatar.jpeg`—if it exists then it'll show, otherwise it'll do the fallback. So we want to do—in can't do it up here because that's going to change for each user—have to do it down here—and this is going to be `item.user.id`—the item this whole thing is the `item.user.id`. Okay, do username—okay, so that's "reactnative.nerd"—yes. Then we want to do a `VStack`—we don't have a bio so it's going to be—follows you—nice. Okay, uh in this `HStack` we want to make sure there's some space and then `itemsCenter`—maybe this Avatar is a little too big—yeah, I think it looks better—and it also has the dates—it has the actual date but we can copy and paste the same date format that we have from the `PostView`—but for now let's do text going extra small—so again—created that date—oh, wait—did my other text disappear? I didn't—I don't—I created that date—okay, and then remember this gives us the time difference which I think looks cool. Somehow my text got removed—there we go—21 minutes ago—let's align these items center—there we go—and then let's finish it off with a button—so we can just copy our button component from over here—import from our UI.

Okay, so not selected tab but this is going to change because it's either going to be like "Follow back" or "Unfollow" based on if they're already following them or not—but we don't have that imported yet. So let's just make sure this shows correctly first—`console.log` just empty—and then `solid`—okay, `itemsCenter`—`p-2`—this is going off screen so we might have to make this a little shorter—okay, it's fine for now.

Next you want to do is `const { data: followingData } = useFollowing()`—yeah, and then import that. So remember if we do `console.log(followingData)`—it's just an array of IDs—so it'll say if we already follow this which we do—yes—we do. So then we can do let's change the buttons actually based on following data—do `includes`—okay, if—why is it doing that? Yeah, okay—if our if we're already following that person, we want to put "Unfollow"—if we are following, then we have to give them the option to "Follow back"—if we already are following them, let's do `outline`—and then if we want to "Follow back," make it more clear—put `solid`.

Okay, so now let's actually add those functions of follow and unfollow—so `const followUser = async (followingId: string) => { ... }`—we have the same functions already in somewhere you put you—so we could do this now—we can actually delete that one—come back here—paste it. Now this one we actually have to pass in information because this let's import Supabase first—we don't have access to this item right here, so we got to pass it in—user is already there though, so we have to do—put following me—just put `followingId` is a string—here we go—and `followingId` equals `followingId`—okay, let's try this again.

So `followUser`—it's going to be our user ID and then the `followingId` which we're going to pass down here—and we're going to pass in `followUser(item.userId)`—`unfollowUser(item.userId)`—so that should be the same. Following—oh, sorry—I had to mix up—unfollow and then follow—and then to get it to show up right away, we could do if no error—we actually want to refetch both of them—we could just rename them `refetchFollowers`—let's import this one—`refetchFollowing`—like I said, we're going to do both on each one of them.

Reload—if we unfollow—okay, it still shows because they still follow us—and now we could to follow them back—unfollow—now if we go home—we like—we're following them—oh, we didn't add that functionality—but if we go here—okay, let's fix that—what am I calling—oh, interesting—I don't know why name is important—we're importing error from the wrong section. Okay, so now we reloaded—it went away—but let's make that immediate by adding the same refetch to our `PostView`—so we're going to do if no error—yep, import error—and then here we only have—okay, so we only have such following—so here we only care about the one—actually on the other page only came about the one too. So I don't know why on `followUser` we only care about refetching following—I think yeah—we actually don't need that other one—but I'm going to keep it named the same way so it's not confusing, but we don't need to import that one—this just because we don't really care if someone follows us in the middle—like it doesn't need to be real time—but this does. So if I go back home, that should show this button that should disappear—now it says "Unfollow"—awesome.

Okay, there's our functionality for following and unfollowing user. Now that we have all of these hooks and followers and whatever it may be, what I want to do next—profile—right now on profile there's two different things I want to do. If you were logged in as Tim for some reason, we could see this person's edit profile—so we don't want to show that—and then on here we want to do this little avatar thing which I've never used before but it looks cool—so it's right here—AvatarGroup—say it's looping through the avatars—has a color, so I guess we don't really need color. Let's just copy and paste this—see what we need to do.

So let's go over to profile—no, user—yes—okay, so in profile we have—so we want to put it right below the username—it's also a bunch of empty space so it's perfect. We're going to do a `VStack`—let's remove this one in here and put this AvatarGroup—again, I've never used this before so we'll see how this goes. Say okay, in this AvatarGroup—avatars—we don't have avatars but we do have followers—and we have our followers hook—do `data`—we can call it `avatars`—`useFollowers`—and then let's import it. I don't want to do `avatars`—that's more confusing—okay, so `avatars`—okay, let's only show this if followers and—yeah, or else it's going to yell at us—otherwise it's still should be fine now—but I'm going to ignore it for now.

The other thing we need to do is construct that Avatar URL—so let's go back to `Follows`—we need to do the same thing you do it right here—so we do—avatar—no, let's just do `item.user.id`—`item.user.id`—yes—and then Avatar—wait, avatar alt—oh, this one doesn't—this is just colors—I want the photos fallback text. Okay, so I could still loop through—so let's see—fallback text is right here—fallback text—I just want to put the image right below—I don't really care about the color—yeah, remaining count is huge—okay, that works. How large—I don't do it—that's okay—then on this one we really only want to show it if `followers.length > 3`—yeah, otherwise I don't want to show plus minus—although it's a little sad—just doing a single one—but that's the reality—we only got one follow right now. It's fine for right now, but it's a little sad that we only have—let's fake it for a second—okay, we could put some fake users—make us seem a little bit more popular. Okay, now this is—I'm starting to waste some time here—but you get the point.

Let's clean this up—what is it—I'm right back—okay, okay, so now we got three followers—not really—but okay—now it's—margin—border outline—border to—okay, so you could do the little—that's cool—I like it.

We don't want to show this edit profile—so in order to change that, let's go to here—if—um—it's not—oh, did I create that already—oh, I did. Okay, if you're not the owner—oh, if you are the owner—so I put this—I forgot we had in another episode we created this like in a couple different places—like if the `authUser.id` equals the `user.id`, you want to do things a little bit differently. I just made it a variable so you like is it the owner of the profile? We don't own this profile, so we're not going to show these buttons—and we come back to our profile and it shows said buttons—where we sign out and where we're probably going to have more functionality. We have our one real user and then our two other fake users in this little icon thing—and then we have the ability to unfollow and then follow people back based on who's following us. There we go.

Oh, interesting—oh, because it's anyway. In the next episode, we're going to add more functionality to these—so right now we just have `Follows` and that's why we turned this into its own component because we could just hide and show different components based on what tab is selected at the time. For this one really only want to do if it equals `Follows` then show the files—otherwise just don't show anything. So we're going to add some components to this section so we can tab between them.

Hope you join me for the next one. Subscribe and see you next time. Peace.

### Code Example: Follow Model and Hooks

```typescript
// prisma/schema.prisma
model Follow {
  id          String   @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  followerId  String   @db.Uuid
  followingId String   @db.Uuid
  createdAt   DateTime @default(now())

  follower    User     @relation("FollowerRelation", fields: [followerId], references: [id], onDelete: Cascade)
  following   User     @relation("FollowingRelation", fields: [followingId], references: [id], onDelete: Cascade)
}
```

```typescript
// hooks/useFollowing.ts
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';

export const useFollowing = (userId: string) => {
  return useQuery({
    queryKey: ['following', userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('Follow')
        .select('followingId')
        .eq('followerId', userId);

      if (error) throw error;
      return data.map(f => f.followingId);
    },
  });
};

// hooks/useFollowers.ts
export const useFollowers = (userId: string) => {
  return useQuery({
    queryKey: ['followers', userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('Follow')
        .select('follower:User!Follow_followerId_fkey(*)')
        .eq('followingId', userId);

      if (error) throw error;
      return data.map(f => f.follower);
    },
  });
};
```

### Code Example: Follow/Unfollow Functions

```typescript
// components/PostView.tsx
const followUser = async (followingId: string) => {
  const { error } = await supabase
    .from('Follow')
    .insert({ followerId: user.id, followingId });

  if (!error) {
    refetch();
    refetchFollowing();
  }
};

const unfollowUser = async (followingId: string) => {
  const { error } = await supabase
    .from('Follow')
    .delete()
    .eq('followerId', user.id)
    .eq('followingId', followingId);

  if (!error) {
    refetch();
    refetchFollowing();
  }
};
```

---

## Building Interaction: Implementing Replies in Threads | Episode 20

Everyone, what is up? Welcome back to this series on how to build Threads from scratch. In today's episode, we're going to go over replies. I know in the previous episode I kept saying "what the hell are replies? I don't know what they are." But after looking at actual Threads and going on to the Zuck profile, you click on replies and you can see it's pretty straightforward—obviously it's a main post view and then without a parent ID and then the comments. So it's just one comment. Even though this post has three comments, we only want to show the one comment that he made on his profile. We're going to do the same thing in here—we only want to show the one comment that we made as Tim on someone else's profile—aka "reactnative.nerd's" profile.

Before we started, just a reminder—if you want the full source code and tutorial that goes along with this series, go to reactnativenerd.com/threads to go check it out.

Okay, so replies—I'm actually going to go through this episode a little bit differently because I recorded it a few different times and got a little confused on the code of being able to show replies for an activity and being able to show replies for a profile—and then updating our query based on both of those—and why it's a little bit more complex than the other ones of okay, we have our full home feed and everything and we have the comments associated with that home feed. The big difference here is that we have always gone from parent post—so we have this parent post and then getting all the child items. But with replies, it's a little bit different—it's getting the child comment first and then getting the parent associated with that.

So look at this example—we have "Happy Penguin"—that's the comment that we made on this post. So we're logged in as Tim—so to clarify, we're logged in as Tim—and so we want to show our comments. If someone comes to our profile, we could see what comments that person has made. That's going to be a little bit different than replies. So replies to someone else shows a little bit different—for replies we want to show okay, this is our post—someone commented on our post—"It's so good—I love this place—it's so good." So this gives us opportunity to decide whether we want to comment on this ourselves or just know that it happened. This is a little bit different because we could like we could do two different queries—okay, get all the posts that we've created and then get all the comments—and then I created the update—but the main goal here was to just use the same query of `usePosts` basically everywhere in an application.

If we go to our hook of `usePosts`, I did clean it up a little bit. First off, I made it more consistent—so even though place right here is uppercase, I lowercased it so that when we go to `PostView` and we find `place`—if we spell it, it's going to be lowercase instead of uppercase like it had before. I just changed it for consistency purposes—you don't need to—we did the same thing for likes—did it all lowercase—so now this part's a little easier to read.

Okay, we want to get this post—all the information on the post—we want to join on `userId` so we could do `post.user.username`—we want to join on `Place`—let's do it's not highlighted—we want to join on `place` and return the `place.name`—and a good example is this one right here—"Mr. 01"—we want to join on `likes` and `likes` where the—and then return the `userId`. Okay, so we only want to do the `userId` so that we could check to see okay, did we already like this item? If not, then we can like it. If we didn't like it, then we can't like it more than one time. Basically, repost user—honestly we don't even need this on home feed, but we do need in other places—so you could make this one optional if you wanted to clean up this query, but for right now we're just going to use it.

And `post`—so I lowercase this one before it was just `post`—we just added the key of `_post` so it's consistent with the rest of them. We're joining on basically the child post like we've been doing on all of these so that we can find the thread of that post. The one thing we did add was this `parent`—so we didn't change the schema at all—the schema is exactly the same and it's actually been working really well for us. But what we've been only doing is okay, this post has a bunch of child posts—so I want to find my `post.children` and then that's a thread. But like I said before, for the reply is different in that I want to find the comment first, not the parent item first. I want to find the comment first and then the parent associated with that comment so that I only have to show two comments—I don't want to show if that post has 10 comments from other people—I only want to show my comment from that one post. That's where we join on the `parentId` where the user and `userId`.

Okay, so let's get to replies. I also did some of this—I put a lot of boilerplate code because if you go to profile and activity, we have a lot of the same tabs. So we have `Threads` is a little different, but we have `Replies` in both profile and activity—but the queries are going to be different. That's because replies we show here—I mean we got to remove this one—but because it doesn't have a child—so let me fix that real quick. So this is in profile replies and we just do `filter` or `item.parent`—yeah, there we go. So we just didn't want to show that was a post that Tim created and Tim had a comment on it as well—so I didn't want to show that in replies.

Okay, so back to replies—there's the same code and the reason I copy and paste it is so it's clear—hey, we go to profile—this is profile—and then we have three tabs—Threads, Replies, and Reposts—and here we have three files—Threads, Replies, and Reposts—even though it's copy and pasted, it's easier to find. The big thing is this query—the `FlatList` is basically the same—`ListEmptyComponent` is the same—no repost—it's using the same `PostView`.

Let's do replies actually because this one is a little bit different—it's using two `PostView`s. The way we get this view is just using the same `PostView` twice—but pulling in the parent item for this one and then the actual item that we created. The way that we found that query is by `usePosts`—and `usePosts` before we had just one filter object—we would be like key, value, type—but now only difference is we're looping through so that we can create an array of filters instead of just a single filter. So we do `filters`—this is our original query—but then we do `filters.forEach`—so we're just looping through and then we're setting it here—`filter.key`, `filter.type`, `filter.value`—so the same thing but just allowing us to add multiple of them—and then querying on `createdAt`—the same thing we did before. So it's just a little bit different format—nothing changed down here—the only thing that changed down here was actually passing in key, value, type—before now we're just passing in the array.

That allows us to do this—so before we were limited and that we would have to do—oh, wait, I just deleted way too much—we would only have to be able to do one item in here—and that's just not going to work for what we wanted. This is from the activity page—this just not going to work. What we need to do instead is be like okay, we want to find all the replies—let's save this actually—so we want to find all the posts where—now we could do `parent.userId` because we added this field. So now we have access to `parent` and it's joining on the parent post—so we do `parent.id`—oh, I keep clicking the wrong one—that's the only downside of having two files named the same thing.

So this is just preference—you don't have to—they're pretty simple components but they're two different queries. So everything else is the same but the query. So we want to do where the `parentId` is not null and then where the `parent.userId` equals our user ID. So we want to find the posts where we created the original post and then we just want to get the comments. So we're actually querying on the comment first and just getting where the post equals our name. This is just a lot cleaner than having to do two different queries and looping through on the front end. Not only is it a ton slower if you do it that way, you're hitting Supabase multiple times with and then returning a bunch of data that you don't need just to get this end result. So using this query just allows us to do all the computation in the database which is going to be the fastest way of doing it.

Okay, so let's see—we have `parentId` is not null—`parent.userId` equals our user ID—and then the `userId` does not equal our user ID—so we don't want to show—even though I comment it—the only reason I have this line actually is I comment it on my own post and I don't want to show that—so that's optional.

This one's going to be similar but you can see that we want the `userId` where our ID equals—or where the `userId`—our user ID that we're logged in as is the user ID of the comment. So that's where we could see this one's our comment—"Happy Penguin" is our comment—and then we want to get the parent where the `userId` is not our user ID—and where the `parentId`—this one's the same. So these two are just swapped with equals and does not equal between replies and activity.

I think you could see why I coded this out already because just trying to explain this is a little difficult versus trying to code it at the same time. Okay, so replies—as you could see—it's just instead of one `PostView`, it's two `PostView`s. Honestly, the only thing we changed in `PostView` was to be able to show this line because before this was only showing on child threads—or yeah, child thread of a parent. What we did is we just made it our own variable instead—so now we could show divider on this part or we can show it on this bottom part which doesn't make as much sense because this is what was happening before. So we want to link it—just allows you to like visually link the two posts—of course they're already linked in the database, but just to visually for the end user—that's what we're showing. In `PostView`, we just did `showDivider` whereas before it was `item.parentId`—and you can see it changes right there and it's going to change on the same thing—so all we did is just show divider instead.

Okay, and that's all the changes we made—nothing to the schema, nothing to anything else. I added some empty tabs—so right now all we have is `Follows` and we still the same follow/unfollow functionality which is going off screen and we still got to fix. Replies—mentions—we don't have any mentions, but I added like an empty file—it's just an empty array right now—I'll say we don't even need user because we're not using it. Repost is the same but the query is different—so now the same thing with repost goes here—we have repost—the same type of query—but you can see it's a little different. So repost is—okay, we're logged in as Tim and we want to know who reposted our parent item—who reposted our stuff—so maybe we could—we want to comment on it—whatever it might be—on our profile it's different—it's what we have reposted. That allows us to go okay, yeah, I'm curious what Tim's up to and we can see what he reposted—although that's confusing because we're logged in as Tim.

Okay, let's see—I want to see what "reactnative.nerd" is up to—want to see what they posted, what kind of replies they had, and what type of content they're interested in enough to repost it on their own feed.

Okay, and that's our episode—where we got replies, we got threads, we got reposts. This profile is almost finished. The next thing we're going to do is just go to activity and add some more features here. So right now we got follows, we got replies here, we got reposts. Messages—I added this like little tab here—actually if you go to Threads, you can send messages but it actually goes to Instagram which is interesting—that doesn't help us for our tutorial. So we're just going to create our own messages section which is what I add here—this doesn't actually exist in Threads. So we want to be able to like actually send click this button and send someone a post—and that's going to be in a message. And then also mentions is a little bit different—that's when I'm creating a post—I have random content here but I want to do "hey hello world at" I'm logged in—I can do "reactnative.nerd" since I'm friends with them—so we want to add like this ability to tag people and then also message those people. One is public—a mention is public—a message would be private—and that would be interactivity feed.

I hope you're enjoying for the next one and see you next time. Peace.

### Code Example: Replies Query with Parent Join

```typescript
// screens/profile/Replies.tsx
const { data } = usePosts([
  { key: 'parentId', value: null, type: 'isNot' },
  { key: 'parent.userId', value: user.id, type: 'equals' },
  { key: 'userId', value: user.id, type: 'notEquals' },
]);

// screens/activity/Replies.tsx (for activity page)
const { data } = usePosts([
  { key: 'parentId', value: null, type: 'isNot' },
  { key: 'userId', value: user.id, type: 'equals' },
]);
```

### Code Example: PostView with Divider for Threaded Replies

```typescript
// components/shared/PostView.tsx
export default function PostView({ post, showParent = false, showChildren = false }) {
  return (
    <VStack space="sm" p="$3">
      {showParent && post.parent && (
        <>
          <PostView post={post.parent} showDivider={false} />
          <Divider />
        </>
      )}
      <PostCard post={post} />
      {showChildren && post.children?.map(child => (
        <PostView key={child.id} post={child} showDivider={true} />
      ))}
    </VStack>
  );
}
```

---

## Building the Ultimate Search Page: Tags, Users, and Places | Episode 21

Everyone, what is up? Welcome back to the series on how to build Threads from scratch. In today's episode, we're going to get finally started on the one page that we don't have—and that's the search page. I thought about doing messages or mentions next, but messages actually don't—like I said—don't exist in Threads; it just pushes you to Instagram. And the mentions also relies on users, so it's like the public-private version of the message. But before I got started on that, I wanted to do search page. That's because now that we have tags, locations, users, friends—we got it all almost. Now we want to be able to, let's say, click on "world" and then be able to see all the posts that are tagged with "world"—or be able to click on "test"—or be able to click on "Mr. 01 Pizza" and then see all the posts that people have posted recently at that location. Or you can just search in general with a search page.

This is what it's going to look like. We're going to have the search—it's going to be similar to this activity layout. So we're going to have instead of just follows, replies, we're going to have tags, users, and places—and we can search by each one of those. On each one of those clicks, it'll have—like I didn't define it here—but we could do like recent or trending tags, or recent users, or trending places, or just be able to search in general for those tags, users, and places. But we'll probably just show everything right now because we just don't have enough information right now.

Okay, so this lonely search page—the only thing we haven't touched yet. First thing we're going to do is let's style it actually. Like I said, it's very similar to activity—I can just copy and paste it for now. We are going to have different tabs: tags, users, and places. So it's going to be tags, users, places. Let's just—we don't have any of these pages right now—default return—none of these exist.

Okay, so search and then we got the same tabs as before. Tags—do we want to have individual components or just render each one? Yeah, let's just do components—like I said in the last episode, some of this is copying and pasting. But for home—oh, sorry—for profile specifically, just like we have in profile, we got index, replies, reposts, threads. In activity, we also have replies, reposts. And I just like the naming of it. So these are pretty simple components—there's just one flat list with a different hook, but it's clear of how to find the component that you're looking for.

Screens—each one I associated with a different folder. You don't need to do this, but it's just easier to find stuff like—okay, I want to go here and I want to find where the hell this GIF page is—just GIF and then index or tabs. The big thing is like tabs—I need to find search. Okay, I go to tabs and I go to search—or I go to tabs, profile, and reposts—so I go to tabs, profile, replies. And we're going to do the same thing for search. Like I said, might be overkill, but whatever.

So we're going to do a new file called `tags.tsx`. And let's see—I think it's just going to be a flat list—sure, that works for now—we just need something to render really. Okay, so let's import it from `tags`—okay—and let's do default—default of tags. So that's why like once you get the main data structure in place, it's pretty quick to get everything, all the views set up. It's really the data that you have to set up correctly.

Okay, so we got search—let's finish adding the other default pages for right now. So got search—new file `users.tsx` and then `places.tsx`—and then let's import those and then render them. There should be no default because it'll never get to default—there's only three clicks to make.

We can actually—I wanted to do—let's do a `VStack`—I want to define the page so we could see the title—and I'm also going to want to put like trending—trending places. So this trending will be default—I don't want it that big though—and I don't want it great either. Sure, that works for now—"Trending Tags" or yeah, sure—"Popular Tags"—"Trending Tags"—whatever—same thing. And then we're not going to have "Trending Users"—maybe just "New Users"—"Trending Users" would be interesting—I guess you could have trending users—people posting a lot.

Okay, now we can at least differentiate between the different pages. So the next thing I'm going to do is add this search input. We're just going to go over to Gluestack—let's close some tabs and find our input. Cool thing about Gluestack is sometimes these icons inside the input are—let's be honest—a pain in the butt to do. But here we can just copy and paste—super simple. So we want to put it in the main one—I got search here we go—and let's import everything and let's give it some spacing. Oh, interesting—okay, so let's just put spacing around the whole thing—oh my goodness—`className="p-2"`—and then I think—yeah, we can remove it down here—it's a little tight but maybe `py-2`—of course that doesn't work—why would it work—whatever—come back to it.

Uh, okay—we got `3xl`—we need some spacing—so we want to make this—it's really close to the edge—and also want to make the corners rounded a little bit—and then I also want to put the background—I wonder if `style` works—`style={{ backgroundColor: '#f5f5f5' }}`—so annoying—why wouldn't `className` work on that? Okay, so border—I don't want any border—`border-0`—`border-none`—okay—and yeah, I like that better. `style` is annoying though—I hate how it's right there—and then the search input field—there's a lot of extra spacing—I just know where it's coming from—we got rid of some of it—but of course `className` works for that but it doesn't work for background.

Okay, so we got most of what we were looking for—I do want to add some more spacing—it's really tight together—okay, looking better. Okay, so now we have our main layout—it looks a little different but you could always fix the main things later.

Okay, so the next thing you want to do is do default values for tags, users, and places. So it just shows like the most recent inputs for all of them and start with tags—no, that's not what I want. So let's do `const { data } = useTags()`—do we have a hook for tags yet? I don't think we do—we do not. Okay, let's create a hook—so we get new file `use-tags.ts`—just copy another one—`useTags`—`getTags`—`tags`—select—yeah, we just select all of them and then order by `createdAt` and yeah—super simple one that'll probably update eventually. So let's import `useTags` and then pass in some data—yeah, something broke—of course—because we're trying to render a full object—unless you stringify it, it's not going to—yeah, okay—there we go—awesome.

So let's clean this up a little bit—let's add some spacing to the whole thing—better—and then let's do an item separator—import the divider—and then this is going to be pressable—so let's—H—I don't know if we need another `VStack` but we do need `Pressable`—and then on press—let's just log what we got for now—`console.log(item)`—and let's do `size="lg"`—bold—`className="p-3"`—let's see if this works—padding way too big—three—what? Dude—why—so some of these styles are so annoying.

Okay, so now we have all these tags. What we want to do next is actually be able to click on it and then see posts. I think how it happens in Threads is it goes to another page—oh, I forget—so we could either actually create another page or just replace this trending tags with—I like the idea of another page actually. So this is search—I guess this is where it makes it a little confusing because search is a page but places, tags, users are just components—and then I'm going to create another `view.tsx` and it's basically going to be the homepage—not the homepage—not this part—but all of these posts. So you want to loop through the posts with `PostView` with this trending with this hashtag.

So let's create another page—search view—so we got `post`—places—technically `posts.tsx` because they're going to show the posts for each one. I'm going to rename this `posts`—so at `screens/tabs/search/posts.tsx`—and then we got to export something from here—let's put anything for right now—posts. So then let's register our route. I did actually make a change here as well—so instead of doing a custom header which it kept giving us issues of it centering—not exactly—actually not centering—that was a problem—and so you could just leverage and instead I just leverage the current like the native navigation—and then you're just checking—okay, if it can go back then show the back button, otherwise show the title. For this one specifically like the user, you could see—actually let's go to React Native—there is some white space up here, so I guess ideally you'd want to put this bar right here and like maybe show—I mean you could still do that—but the main part where I do like it is on a thread—so you can see thread and back button—then this one makes sense. So we're going to do the same thing here and we just going to put posts—I'm just going to use this component.

Okay, and then let's add a button to go there—so tags—so let's do `router.push({ pathname: '/search/posts', params: { tag: item.name } })`—I don't want to do that—I mean you can't—that will work—but I like—let's try this again—yes—`pathname: 'posts'`—I mean that previous version of just tags or tag equals does the same thing—but obviously this is nicer—more concise—easier to read. So let's set the params with the tag name—yeah, I think that's right—but we got to import `router`—that would help. `item.name`—yeah—screen doesn't exist apparently—but because I think we got to just reset—remember new file should probably just restart the server or else it's not going to like it.

Yeah, I like—so like I was saying, we could either just click on this post and then replace like this section here with a list of posts—but I like keeping it—it's not super clear than how you get back to the regular tag—so I like having it a separate post. Okay, so we got `useTags` and then on posts we're going to have to query on those tags. This has been happening—a white screen from nowhere—only happened since I upgraded to Expo 52.

Okay, so we want to import—while that's reloading—let's import `usePosts` and then `const { data } = usePosts()`—and then remember we want to do filters—and so we'll recover this real quick because we used actually—let's make sure this route works—data that tags—me—I'm losing where I'm at—search—this—okay—I don't know why `post`—oh, maybe we need a `SafeAreaView` actually—yeah, okay—okay, so now we click on one of these—technically—so now we should be able to get local search params—let's comment this out first—make sure we get the tag—`console.log(tag)`—yes—yo—okay.

So now we want to be able to get the posts off of this—so we're going to have to change this a few times—so maybe this isn't the structure we end up going with—but for now to get this working, so let's go to `usePosts`—so remember we changed it to an array of filters—so we're going to filter on multiple items—so we're going to do key, value, type. So you want to do the key—the key is `tagName`—so we only have two tags—so hopefully I click the right one—let's do "yo"—the other tags are just me testing—the value would be `#yo`—and then we would do a type of `equals`. So let's go back to posts—key: 'tagName', value: tag as string, type: 'equals'—and then show this data—and we're not—we already have a view—so we're just going to do a `PostView`. So remember like I said—basically the same thing from the homepage—so it's loading, refetch, `PostView`, divider—honestly we could just copy and paste this and then we can import `refetch` and `isLoading`—we can import `Divider` and we can import `PostView`. Hey, look at that—let's make this background white—`bg-white`—one of the few times this styling actually works—let's get rid of this and then actually we don't even need the `VStack` since we have the `SafeAreaView`—and then remove this tag—okay, sweet.

So now let's create another post with this—"This is another test post #yo"—does have two Yos—what—yo—okay. Oh, actually there's another thing I want to do—I want to be able to click this—right now I can't click it—but let's make sure it shows up first—yep, there we go. So now we can see both the posts with "yo" and it's ordering by the most recently created—sweet. And none of these are going to show other ones. You could actually update the header to show like the specific tag that you're searching for—but we're going to want to do the same thing for users and places.

But actually since it is its own page now, I like this a lot better now that it is its own page—it's easier to go from this main homepage to that search sub-page. So what I mean by that is let's just copy and paste what we have from Tags—I'm not going to lie—having everything named the same is really starting to confuse me—I like it but I don't like it at the same time. So we have this pressable event—it's going to go to `pathname: 'posts'` and pass in the tag—`item.name`—and then ChatGPT is trying to mess this up because that's not right. So let's copy and paste—let's just use this router actually—`router.push`—it's whole thing—and then we could go to `PostView`—so our shared component—and then we have user—we click to user—we can have—and then we have this text array.

Okay, so we have this text array input. Okay, so this is where we do it—so we're rendering text—we're looping through the array of text and then rendering—since we're rendering this as—we're already separating out this component in its own thing—so I don't—we can actually just do—let's make this cleaner actually—we do a `Pressable` and then `router.push`—params—tag—I want to make sure the tag is right—so starts with `#`—that should work. Actually I'll just change the spacing a little bit—that's weird—I have to put this—it's yelling at us for the unique key—so let's just move this key onto `Pressable`—has to be on the parent item—and let's reload—there's some phantom spacing on this pressable event—but if we click on this—hey, look at that—that's cool. I actually like that a lot better because before when I had it, it would go to this page and then it wasn't clear—it would replace this part—I like this a lot better actually. So now we get if we see a post that we're interested in, we could see other posts with that same tag.

Okay, and then users actually will be simple as well because users will go—I don't know if we want to show users or actually the post of the user—actually this one is going to be different—we're going to show the actual user and we already have that page in place. So just like you click on this, we're going to use this page—and then places doesn't exist either. Okay, so we got one of them working now—let's do users.

Users—I keep having to think—what page on—oh, man—users. Okay, so we already have—I think a user hook—but I don't think it returns all the users—it just returns one—to base from users select where the ID equals the user ID. We could just modify this actually to do `getUsers`—it's not going to pass in an ID—it's just going to get all the users created—what just happen—and then order by `createdAt`—and then here we can start adding this—actually we do `limit: 20`—and then return data—and then here we have to do—we have to make this optional—although if we have to make it optional, then it might—that might be empty—actually that's fine. Okay, so if `userId`, get user—otherwise call `getUsers`. This does not like that—it's yelling at us—but I think it'll still work. Now I'm curious—`useUser`—`getUser`—`getUsers`—okay, let's see if it works—`const { data } = useUser()`—not going to pass anything in—yeah, it does—it still works—but okay.

I said we only have two users, so let's just render those users. The format we want is similar to this one—actually you know what—yeah, we could add follow/unfollow and then just make it clickable as well. So we could make this—turn this into a component if we want—but let's see how complicated it is. Activity—follows—yeah, this is—we want to turn this into a component. So honestly this file should be called `Profile` and then we should create another one called `User` because it be user row—new file `UserRow.tsx`—because that's what it is—and then in—I think we can restart this now—where is it—activity—follows—let's just copy this whole thing for now—and then in here it's going to be right—so we should have all the same functionality but then we're going to have to pass in the information. Now this is where it's going to be a little different—so we're going to have the `post` in this following data because we don't want to call it every single time—but we still want to—we could still keep follow and unfollow user in here I think—but it has no idea of an item—did we pass an item—nope. Let's just get this to view for a second—just going to remove all this for now—so we got `item`—that date—following data—let's comment this out for now.

Okay, so we got `UserRow`—I mean we could try to replace this one to see—you know, let's start with user—because if it doesn't work out, then I don't have to touch the other page. Okay, so search—users—let's import `UserRow`—we're going to loop through the `UserRow` and pass in the `item` which would be the user—yeah, of course we got an error—got an error in `UserRow`—let's see—too many brackets—not bad—but here it's a little different because it's not `item`—it would be—it's not `item`—so this is the user—`user.createdAt`—`user.createdAt`—are we getting the right user? No—undefined. Okay, so what's going on? What's going on? Let's go back to search users—`data`—item—oh, just got to rename it—hey, that an easy fix. Okay, so we got that—so I'm going to put `item`—separator—import divider—put some spacing—it's ugly—but then our photo is not coming through—what did we do wrong there? Oh, okay—just needs a reload—interesting—and then we don't—oh, it is a little different—we could import our following data—and we're importing it—we could pass it down—`const { data: followingData } = useFollowing()`—and it's going to be our user ID—and then we're going to put following data—I don't really think we need to refetch it—it's not that important. `UserRow`—`followingData`—that's why we put `refetchFollowing` there—got it—`followingData`—and we get unfollow and follow user—we do want to pass in—I guess this `refetchFollowing`—and then fix this—`item`—it's no longer an item—okay, so it's—we don't want to show—we don't want to show if it's us though—so we can do—since we could pass in multiple queries—which is nice—and now let's try it again—yeah, there we go—okay, sweet.

TBD on if I actually want to replace this section because it is a little different as we saw—but maybe that's a cleanup thing. So now we got tags, users, places—oh, other thing we want to do is make this clickable—so let's just make this whole—why is this in a `VStack`? I don't know—`Pressable`—replace the `VStack` unless it breaks something—which sure as hell might—and then we want to go to this user—so going to go `/user` and then pass in the user ID of user—not auth user—hey, look at that—that's nice. So now we got tags goes to this—we got users goes to that user page—and then places—we want to do the same thing as tags—but of course getting the places instead. One more—let's do—I'm going to say let's do the same thing—places—oh, the whole thing is in the stack—okay, let's pass an empty array for now—import everything—we got to import trending places—and then we got to remove this for now—`return null`—or else it's going to yell at us—and then we got to create a `usePlaces` hook—which we have—so this is—we have a `usePlaces` hook—but see—look—why is this one—why is this one yelling at us but the other one wasn't? Huh—okay, so `usePlaces`—`getSearch` and then `getNearby`—but these are querying both the Google Places API—I do not want to put it in here—but I do want to create another one—`get`—so let's do `get`—or—naming again—`locations.ts`—I'll say this one should be `usePlaces`—I'm renaming this one `useLocations`—and why you might ask—and then because `places` is our database name—so it just makes more sense to put `places`—`useLocations` and they're also passing in location here—yeah, that definitely makes more sense.

Okay, so now let's use `usePlaces` for what we need. So let's do `const { data, error } = usePlaces()`—there we go—so let's make this async function—let's fix everything—so `usePlaces` and `getPlaces`—we're going to query our database of places—what's the table name again—Prisma—`Place`—just `Place`—`getPlace`—select all—essentially—order by `createdAt`—and limit 10—sure. Response—no—let's `data` and `error`—and then we're going to return—`getPlace`—oh, does that work with—I guess we're not passing anything—oh, maybe is that what it was—no, I don't know—okay, so let's do `places`—`placeData`—remove this `null`—hopefully it doesn't error out on us—this router is going to be different—it's going to be `posts` and then `placeId`—`item.id`—and then `item.name`—let's see if this works—look at that—was a little surprised it worked on the first try.

Okay, so now we got to pass in this `placeId`—let's remove this `SafeAreaView`—now we got to account for different types of params—`placeId`—and then we need to do if tag, otherwise `placeId`—`tag`—`placeId` as string—equals—what's the place—yeah, `placeId`—okay, so this is when we only have two places—I think it's "Mr. O"—oh, we got three places—okay, "Mr. O"—wow, I did do two places—okay—go—a repost—that's why—sweet—but they're both the same thing—I don't think anything else has anything—okay, let's make sure tag still works—this "yo"—okay, now we got all the same functionality for search.

So that's why like I waited till the very last episode to do search—because basically everything is reliant on all the data structures being there already—and then just plug and play from there. But we have our two different sections where you go back and forth—and then we do have to update this search section—but this is a long video already—all the main functionalities here already—the rest is just like okay, searching tags—we only have so many tags—so like this is not going to reduce the items down that much—we only have one user here and then three places here. So we'll follow up on the search—but everything else is there for the page—the user—and I like the consistency between the post and the user because they are two different ones and we could navigate from here as well.

Oh, let's do one more thing actually—let's be able to click this one as well—this "Mr. 01"—so to get there, we need to do—so we have tags, places—it's going to be the same route as this inside of `PostView`—we go to location or place—and then this is going to wrap this baby in a pressable event—and then pass in the `placeId`—`item.place.id`—so I think it's going to be `item.place.id`—let's see—no—was that right before—oh, yeah—well, interesting—okay, a `place.name`—`placeId` should still work—but either way—it works now. So now we can navigate to post from the tag—we can navigate to the post from the location—and yeah, we only have one location—so that's all that's going to show.

We have our search page—we got users, we got tags. In the next episode, we're going to get to mentions and messages. So it's basically new functionality because messages doesn't exist in Threads as the way that we're going to do it at least. So I hope you join for the next one. See you next time. Peace.

### Code Example: Search Page with Tags, Users, and Places Tabs

```typescript
// screens/tabs/search/index.tsx
import { useState } from 'react';
import { VStack, Input, InputField, InputSlot, InputIcon } from '@gluestack-ui/themed';
import { Search } from 'lucide-react-native';
import Tags from './Tags';
import Users from './Users';
import Places from './Places';

const tabs = ['Tags', 'Users', 'Places'];

export default function SearchScreen() {
  const [selectedTab, setSelectedTab] = useState('Tags');
  const [search, setSearch] = useState('');

  return (
    <VStack flex={1} bg="$white">
      <Input m="$2" borderRadius="$lg" bg="$gray100">
        <InputSlot pl="$3">
          <InputIcon as={Search} />
        </InputSlot>
        <InputField
          placeholder="Search"
          value={search}
          onChangeText={setSearch}
        />
      </Input>
      <HStack p="$2" space="md">
        {tabs.map((tab) => (
          <Pressable key={tab} onPress={() => setSelectedTab(tab)}>
            <Text bold={selectedTab === tab} color={selectedTab === tab ? '$black' : '$gray500'}>
              {tab}
            </Text>
          </Pressable>
        ))}
      </HStack>
      {selectedTab === 'Tags' && <Tags search={search} />}
      {selectedTab === 'Users' && <Users search={search} />}
      {selectedTab === 'Places' && <Places search={search} />}
    </VStack>
  );
}
```

### Code Example: Search Tags with Pattern Matching

```typescript
// hooks/useTags.ts
export const useTags = (search?: string) => {
  return useQuery({
    queryKey: ['tags', search],
    queryFn: async () => {
      let query = supabase.from('Tag').select('*');
      
      if (search) {
        query = query.like('name', `%${search}%`);
      }
      
      const { data, error } = await query.order('createdAt', { ascending: false });
      
      if (error) throw error;
      return data;
    },
  });
};
```

---

## Implementing Search and User Mentions in Threads: Episode Deep Dive | Episode 22

Hey everyone, what is up? Welcome back to the series on how to build Threads from scratch. In today's episode, we're going to wrap up the search page like we started from the last episode. Right now we have all the sections, but this search doesn't actually do anything. We're going to make this searchable by whatever is in the search field, and then we're going to do mentions. Right now we don't have mentions, but the idea is that you can mention someone in a post and just like we could click on "world," we'll be able to do the same thing with mentions—see who that user is—and then it'll also show up in this mentioned section.

So yeah, let's get started. First thing we're going to do is tags. We have tags right now—we can click on them—not all of them—these are a lot of testing obviously—so not all of them are associated with a post. But the idea is that in the future, there's going to be a lot more than whatever we got here—10 tags—they will all be associated with posts and then you'll be able to click them and then search them.

Right now we're going to put something similar to what we have in—wait, we're using a search field somewhere else and now I'm forgetting where—oh, GIF. So just right now how we have like test—see there—that delay—that delay is on purpose so we're not like bombarding the GIPHY API because there's only allowed 100 API calls per day—I believe. We want to do the same thing with our own database—we don't want to be spamming our own Supabase account with calls in every single text input. So we're going to use that same `debounce` function that we used—let's just search it in GIF, GIPHY, and places. So we're going to do the same thing—`debounce` and then pass it into user location.

Actually let's just copy and paste that and then we're going to go to our tag section—oh, import `debounce`—`setSearch`—and actually our search field is in the parent component which now that I'm thinking about it we may or may not want—but right now let's just pass it in from the parent component and leave it in there. The reason I say that is because you don't want to be—it's right here—we don't want to be like okay, if we're searching for tags, we don't also want to be calling the users search as well—so we might switch it up, but for right now it's fine.

Okay, so we got `useDebounce`—let's import `debounce` here instead—so we get `setSearch`—set to `null`—we have 500 milliseconds passing—and `search`—and then we're going to pass in this `search` to our component. So the first one's going to be—we'll just wait off on the other ones—the first one's going to be tags—and so if we do tags—let's pass in `search`—remove debounce—let's just `console.log(search)` for right now to make sure it's logging—wrong tab—let's see—saving—saving—oh, it would help to actually put any functionality on the actual input field first—`searchValue`—I don't know if we need value—okay—and see how it logs the same thing—it's not logging every keystroke—what is logging every keystroke but it's not passing in each letter separately—so that means that because we're going to use our `useTags` function and it's going to pass in here as search because this is the same—it's not going to recall the same function even though it's logging multiple times—it's not going to recall `useTags` every time. So this is one of the many cool things about TanStack Query.

Okay, so we're going to pass in our search and pass it in as a query key—so that query key will be the same for one, two, three, four—like 10 calls here—and what we want to do is we're going to call—we're going to create a new function called `searchTags`—we're not going to pass it in here—we're going to do if search exists then call `searchTags`—otherwise call `getTags`—and it's going to be a little different because it's select—it's just select but it's inherently doing `*`—so that's the same thing—text search—honestly I don't—that's not what I was going to use but I'm curious if that works. What I was going to do is there's a function called `ilike`—or is it—I like what we want is if it just types in "wh"—this should be returned and anything that contains that should be returned. Let's see—I want see what this returns actually—so `searchTags` and then in tags let's actually pass it down—search—"test"—it does work—what if we do "tes"—does that still get returned? See, that's where the difference is—if we type in the whole thing that does get returned, but what I wanted was "tes" to also get returned that same tag. So let's find the query is equal to is not equal to is greater—it's less than—matches the pattern—oh, that's what I wanted right here. Okay, so you have to pass in the key—we're already passing in `name`—and then these little symbols—`ilike`—surprisingly that did work—but I want to do like name search and then if we try it again—"test"—see how it gets returned—and this doesn't have any post—but perfect—okay, that's exactly what we want—one for tags—and then it still returns this default—so because it's already storing this—it's not calling `getTags` again—but it has it cached—so I could just return it.

We want to do the same thing for—so what I'm curious about is if we type in search—the next thing you have to do is search users—let's do places first actually—that's going to be easier. Okay, so we got index search—debounce—search—save it—search—and then let's update our `usePlaces` hook—do the same exact thing—export—`searchPlaces`—query on search—yep, exactly the same thing. So right now we got only three places—so let's call "Mis"—"mr1"—perfect. Then since users is a little different, let's do this one next. This one's calling `useUser` and this already has two functions—so we do have to change this up a little bit—`getUser` and `getUsers`—so this one's doing equals ID—that's going to get a single user—and then this one's returning the most recent users—or yeah, the 20 most recent users—we only got one so it doesn't really matter. Then we're going to call `searchUsers` where the username is like—and then here we want to do—and return it as a key in here—I don't know why this one keeps yelling at us—and then re—this one's a little harder to search because there's only one option—hard to tell if it's actually working or not—"Reggie"—okay, let's oh—also we're not passing it down—also that would help—and then update our users—`useUser`—`search`—undefined—search—why is it saying undefined—`useUser`—oh, because if it passes in—so let's do—let's name our params so that we can do—if I could find my page that I'm looking for—so we don't have to pass in undefined—we could just do `search`—but then that means we also have to update wherever this is getting called—somewhere else—here—"test"—okay—`useUser`—okay, nothing's getting defined—so that's expected. So test—query cannot be defined—return another value other than defined—`query function userSearch`—"test null"—what is—`null`—search is `null` on the other page—that's why we could just turn this into a key actually—okay—users and then "test"—okay, returns nothing—that's good—and then where else are we using it—that's actually where it was throwing the error—not this page—it was throwing the error on right here—so `screens/user`—okay, `screens/user`—that works—and then if we go here—okay—so okay—now we got search working—that's good—actually that's cool that you could just flip between different users, places—so I can do "m"—got "Mr. 01"—if there was a tag it would return it as well—if there's a user return it as well—maybe not super optimized in terms of it is hitting the database three times—but it is cool functionality.

All right, so next thing we're going to do is mentions—let's close out some of these tabs so it's not super confusing. So what we want to do is be able to create a new post—right now it's "test"—no hashtag—"test"—and see how it gets bold—I'm going to do like "@tim"—so what I want to do is actually here—I think I have—yeah, I have a screenshot of what it looks like on Threads—it has this popover and then it has all the users and it looks like it will suggest the people that you're following. So they don't necessarily have to follow you back to mention them—I think messages might be a little different—you might have to be friends with them—like you follow each other—to then—but whatever. For following, we have that array of following already—so `useFollowing`—but remember I commented this out because I knew eventually we're going to need to return the actual user as well. Right now we're just returning the ID and checking if that—if we're already friends with them—like following includes our user ID—and that allows you to like friend or unfriend a person—or follow or unfollow a person. But we're going to need to return the full data as well though—so right now we're just doing `followingId`—but we're going to want to join on the user again—and we want to be able to bold this.

So first for the Gluestack thing, they do have a popover that is similar to this right here—but what I actually want to use instead is this action sheet and like loop through the users here and then be able to click one of them and then include them in the mention. That will allow us to add a mention to our database table of mention—or yeah—of mentions—that doesn't currently exist—but this action sheet of users we're actually going to use in a couple different places—so this is going to be the first time we're going to use it and I just like the way it presents it a little bit more—it takes the focus away from the top so there's an action to be taken.

First thing we're going to do is actually bold it—so we already created this—if I could find it—this input—UI input—no input—screens—post—and then it says if it starts with the hashtag then return this item that bolds it and differentiates from the rest. I think since it's already an array of text, we can do the same thing with the `@` symbol—but I'm not 100%—oh, there you go—that was quick actually—yeah—perfect—and then testing—"#hello"—all right—perfect—that's exactly what we want actually. But this doesn't do anything actually outside of just making the UI bold—it won't make it clickable—won't add a tag to it. So we're going to have to update some of this because right now it says `post.tagId`—so we're going to have to differentiate—this is probably going to be two different sections actually—if it's a hashtag then send to this section—if it's a `@` symbol then we're going to have a different route—so we're going to have to do an if/else statement.

Okay, so before we get to that actually is we're going to have to actually add the mention to the post. How do we want to do this? We have what we're going to show is users—so what we want to do is actually if there's this `@` symbol typed out, we're going to want to like display that action sheet that I just showed you and show them the options of the people they're following to mention in the post. So let's do that first actually.

In components—oh, man—UI—that's long—we have this `BottomSheet` already that we were showing on the profile—what we're going to do is just copy and paste this one and create a new sheet called `UserSheet.tsx`—paste it—and instead of doing a logout button, we're going to want to do a user—so we want to loop through users here—so we do want to pass down users—we don't need this one—don't need this—thinking maybe we could do `useUser`—no, actually `useFollowing`. So let's do `following`—let's just find `useFollowing`—wherever the hell it is right now—okay—let's use `following` first—we're going to have to update this query so select `followingId`—select all—following user ID—let's see what that returns—comes to log data—so we're actually using this in a couple different places, so we're definitely going to break a few things—that's for sure. `UserSheet`—import `useFollowing`—so we pass in our user ID to get who we're following—we don't need this because it's only going to be one—and then we can call—I'm already logging it—so we don't need to do it twice—and then this is going to show in—where do we want to show this? So right now we have this `showActionSheet` and we're showing this in the profile—and just like the profile, we're going to do the same thing. So where do we want to show this? We want to show this in the thread—so post—index—I think—yeah, we're going to show it in here—and again, it doesn't really matter where we show up because it takes over the whole screen. So we're going to do `UserSheet`—we're going to create our own `setActionSheet`—React—you're right—`BottomSheet` doesn't exist but `UserSheet` does.

Okay, so how do we prompt this? If I to mention this hashtag button doesn't actually do anything right now because we're doing a little bit different—it shows it automatically. So we could replace this hashtag button with a mention instead which I like more—so hashtag—what's the `@` symbol? Oh, this isn't card—so we have to put it—we could pass this down into the card instead—I think it should still work just as good—let's see—and then move our stuff into the card—see how many times we can break the emulator—okay—and then in here—`showActionSheet(true)`—and then Lucide icons—`@` symbol—`AtSign`—import—oh, we're definitely doing Lucide icons—what are we doing—okay—`AtSign`—okay—so now we do this—it's shown behind it—interesting—okay, so maybe that's not going to work—okay—found a fun little bug—notice that it wasn't showing up—the popover isn't showing up—why—it actually is showing up but it's showing up behind just like the other action sheet. So I honestly think there's a bug in Gluestack—I did this already and was working just fine—but for right now just to get this working, we could change it to this post or this new thread to a not a modal presentation—and now it shows above—um—and now that's actually working. I want to go back to the other action sheet that we had because I just like it more than this popover—and just like we were putting the—just like we were putting the button in the popover, we could actually do the same thing with the action sheet just so it's cleaner and more consolidated.

Okay, so we go to here—we're going to card—so `UserModal`—so I do want to put in this pressable event—`UserModal`—we could put in—so we'd keep it separate—let's import `Pressable` and `AtSign`—and now we could create our `isOpen`—no, we don't need all this—just `setIsOpen`—and then toggle it on and off—and then so this section will show and hide—but this button will always show—and then we go to `Card` and—oh, we got to remove this input—and then if we try it again—okay, it does work—super annoying—I'm going to figure out what that bug is—but for right now to continue on the tutorial, we have this little popover working—so let's clean up this format—adding a little bit.

Okay, so instead of "Sign out," we want to get the users—or get our following—which we're—oh, we're actually already logging—so oh, interesting—I want to fix the `useFollowing` a little bit—I'm going to close—what is this—camera—card—oh—save—close everything because it's too much crap—open again.

Okay, so `following`—user ID—I think we just do `user.id`—I guess it was fine before but it's just long—okay, so following user—blah blah blah—okay, so now we got the full array of data and this is what's getting returned to the front end. So we want to loop through those and show them down here. So let's do that.

First off, let's first—it's going to look similar to this—so we go to activity and copy that real quick—maybe to hopefully make this a little faster than it's going so far—run into a lot of bugs. Okay, so we got follows—so this—maybe this whole `HStack` for now—and then in `UserModal`—let's just show action sheet text—action sheet text is "Sign out"—action sheet item is this whole section—so I think action sheet item—logout button—to the—this is getting messy—cannot find Avatar—we don't need the date here—so we don't need this—we just need text—no corresponding—okay—so action sheet item—action sheet content—H—I just put it in the wrong section—okay—okay, so now we got to loop through—also it says I can't find `HStack`—oh, what the hell happened there. So now we got to loop through—so we could do a—we can do a `FlatList`—so we'll—full on this—definitely needs to be cleaned up a little bit for sure. So `FlatList` data—render item—this is the item to be rendered—see how many errors we run into now—I think we might have to do `map` through it instead—I forgot about that—yeah—okay, it's still not what we want—but at least it's not throwing an error—yeah, it's yelling at you because you have multiple scrollable items—so I guess this action sheet is naturally scrollable—so yet another thing we're going to have to fix—but at least it's not erroring out on us—it's not showing what we want either. But so we got data—so be `data`—so it just be `item.username`—so it'd be `item.id`—`item.username`—I don't know why we're showing username twice—but okay—there we go—action sheet item text—I don't know if we need that or not—I—we can—okay, "Log out"—we don't want that—but we do want a button—okay—let's put this back in an `HStack` even though I just removed it—yeah—there we go—okay—item center—make this a little bit—size—no—does that work—oh, well—and then let's just do "Select" or something—"Send"—because that's eventually what we're going to use it for—to be able to send messages to this person—does not need to be red—and it can be a little bit bigger—I don't want to blue either. Okay, this is definitely a little bit more complicated than I thought it was going to be—but I think it's looking better—okay—clean this up—this is what happens when you add a bunch of features—starts to get a lot more complicated than you initially thought—what else is new—oh, this `FlatList`—that's why—oh my goodness—this should be imported from React Native—not React Native Gesture Handler—that's why it wasn't working—ask me how I know—ran into that bug a million times—that's where ChatGPT actually slows you down.

Okay, so we got like a little list—it pulls in our following. What we want to do is on click—so on press—we also want to add it to a mention. So we're going to have to—you can only mention one person in a post. So let's update our schema real quick. We could create another model—but I like restricting it to just one mention—per post—just like we're going to do one hashtag—per post. So we could do `mentionUserId` and then `mentionUser`—yeah, that makes sense. I don't—no—mentions—yes—okay—no post relation—mention user—man, ChatGPT is—our cursor is struggling today—okay—let's do `npx prisma format`—see if we get any errors—nope—okay—remember it's optional—yes—optional—we got our association between mention user on `mentionUserId`—and then we have to add this `mentionUser`—yeah—because this user can have multiple mentions—which is a post—and is associated with the mention user. Okay, perfect—`npx prisma db push`—and then let's restart.

Okay, so we already have in our post provider we have this `updatePost`—so now we're just going to have a key of `mentionUserId` and then on `updatePost`—or at least on the `@` symbol part—check for mentions—no, we don't need to do that one because it's not going to create a hashtag on the fly—it's not like we're going to create a user—we're just going to tag them. Let's fix this because our emulator keeps showing a white screen—or we do a change—we want to create another function in our user model—can do `const mentionUser`—actually we could just pass down `updatePost` from card. So if I could find post—postcard—what are we calling this—calling `UserModal`—okay—we have access to this post—we got `updatePost`—we can import it or we just pass it down—honestly either work—but since we only need `updatePost`, I guess that's fine—`updatePost` takes in an ID—a post ID—a parent ID—so we do need to pass down `postId` as well—post—just pass in the whole thing—`UserModal` post—import our type from—nope—lib types—okay—and then `updatePost`—`mentionUserId`—and then we want to do the `item.id`—and let's just log everything to make sure—so `console.log`—we just do this whole thing right here to make sure we're getting the right thing—okay—so we have this post—let's add a key because it's yelling at us—so `key={item.id}`—goes away—add symbol—click—we got the post ID which should be the key that we want to update with the user ID—okay—so it looks good—let's do that—let's do first mention post—we also have to do the functionality to do the `@` symbol—but let's just make sure it gets associated—because we're not going to show it on the UI just yet—so it should be associated—but we shall see in a second—if we reload—that worked—but then if we go to the database—reload—here's the moment of truth—`mentionUserId`—nice. Okay, so then we could do to show it like we do here—we do need to update the UI on the post—so next thing we need to do is the `@` symbol. So what we're doing for hashtag—so what actually—what do we want to do—what do we want to do—what we want to do is on this press, you also want to update the content with this—I wonder—post ID—text—yeah—I mean you technically could—I don't know if it's going to let us—so `@` symbol—yeah, see that's what I wanted—but what I think is going to happen is if testing and then we do it, it's going to remove the text that we have—yeah, so what I want to do is maybe `post.text`—you want to do like do `concat`—but I don't think that's going to work—"testing"—ah, look at that—okay—and then set is open to false—let's start from scratch—"hello yo"—re—no—we also have to do that part on typing if we want to do that functionality—but what I'm trying to do right now is just do `@` and—"nice"—and then post—"yo"—"reactnative.nerd"—okay—so one more thing—almost there—so make sure that worked again—oh, I don't know if that one worked—first mention post—wait—did it not post at all—maybe no—it did—so it's this one did not work—okay—I did have to update something on the `updatePost`. So before we were calling `updatePost` two times and it would only call the second item—so what we did—we changed it to an array so it loops through all the updates it needs to make on this ID—so right now we have to update with text and just add `concat` with username—and then also add the mention ID at the same time—and so in here we have `updatePost` and just looping through the updates—so you pass in multiple key-value pairs—so let's try this again—make sure everything takes place—do new post—"hello"—and then do `@`—"reactnative.nerd"—we could see down here—"reactnative.nerd"—and then `mentionUserId`—okay—let's post it—let's reload—let's check the database—and it should be this one—"hello reactnative.nerd"—okay—perfect—we got our user ID—but it's not clickable yet.

So also we want to do is go to our input on post—and then we want to do—so it's already making it bold—but we don't want to go to `post.tagId`—um—okay—technically could do—if `post`—if it starts with a hashtag then go to post—otherwise go to users and tag—let's make sure the tag is right—username—we're going to have to update our route a little bit to get a user page information by the name—so username—slice—okay—so let's go to our user—not that one—user row—so this—oh, we named it—renamed it to—it's a profile—a profile view—so right now when we click on Tim—let's go to post view—it's going to `/user/${userId}`—okay—and then that's going to user—H—okay—what we need to do—maybe pass in username since that's the only thing we have access to on this tag—oh, wait—no—we have mention ID actually—so how do we get `mentionUserId` on that input? So we're looping through the text array—`renderText`—`renderText` is calling in `PostView`—so it's only calling—okay—it's calling in two places—what we need to do is make it optional—we don't need to pass it in here—but we do need to pass it in here—okay—so let's do `textArray` and then post—sure—we just do `post` the whole post—let's change it here—and then also we of course need to change our input here—so `post`—`post` is going to be optional—but then we have access to `post`—I can't read this—okay—so we got access to `post.userId`—oh, that did not like that at all—if no `textArray`—oh, that's why—`console.log(textArray)`—undefined—`textArray` just wasn't saved—okay—going to the wrong one—so almost there—so close yet so far—so `textArray` and then not the `post.userId`—but the `post.mentionUserId`—which we did not add on the new post type—so let's save this real quick—make sure it works—nope—`post`—adios—me—are you kidding me—just spelled it wrong—uh—what—why is this—oh my goodness—what is going on—`mentionUserId`—okay—there we go—I was just spelling it wrong—of course—okay—so now we got it—a lot of work—so now I got this hash "World" goes to the post—this goes to the actual user—and now we could create posts with a user. So now the only bug was like now turning this into a different type of view—but I'm going to look into that—it's definitely a bug with maybe Gluestack honestly—because it's showing everything behind the modal view which was not always the case—but we got all of this information.

So now last thing we got to do to wrap up this very long episode is just show it in this mention section. So now we could do—remove that—log—so we can use the same `usePosts`. So now since I put the placeholder in from the other episode—so we got tabs—activity—mentions—we do `const { data } = usePosts()`—not `useQuery`—`usePosts`—for some reason cursor is not playing nicely today—so `usePosts` where `mentionUserId` equals our user ID—let's import our user—let's import our provider—wow—but I got that right for the first time—and then let's pass in `data` and then our `PostView`—so it's going to be the same exact post we've been using everywhere—let's do—actually we're not mention done anything—so it's not going to show—let's log out—let's actually—I think that's the—we just had—so let's try this one—mentions—hey—at—that—okay—finally—so now we got our mentions—and this is our profile—we're logged in as "reactnative.nerd"—and then if we go in here now, we should show Tim because we're following Tim—there we go—mentions—that was a long one—a little bit—a few bugs specifically with this view and the Gluestack—but now we can add a bunch of users into this once we get more users on the platform and be able to easily show that.

So there's our episode—we got all the main functionality—I think the last thing I want to do is actually make this like a little send button clickable—probably want to update this hashtag so we updated it here to the `@` symbol—and just clean up things and start looking into messages—how to send messages. So that's really the last main part that we don't have. So hope you join me for the next one and see you next time. Peace.

### Code Example: User Mentions with Action Sheet

```typescript
// components/UserSheet.tsx
import { ActionSheet, ActionSheetContent, ActionSheetItem, ActionSheetHeader, ActionSheetFooter } from '@gluestack-ui/themed';
import { useFollowing } from '../hooks/useFollowing';
import { useAuth } from '../screens/auth/AuthProvider';

interface UserSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (userId: string) => void;
}

export default function UserSheet({ isOpen, onClose, onSelect }: UserSheetProps) {
  const { user } = useAuth();
  const { data: following } = useFollowing(user.id);

  return (
    <ActionSheet isOpen={isOpen} onClose={onClose}>
      <ActionSheetContent>
        <ActionSheetHeader>
          <Text bold>Mention someone</Text>
        </ActionSheetHeader>
        <FlatList
          data={following}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ActionSheetItem onPress={() => onSelect(item.id)}>
              <HStack space="sm" alignItems="center">
                <Text>{item.username}</Text>
              </HStack>
            </ActionSheetItem>
          )}
        />
        <ActionSheetFooter>
          <Button onPress={onClose}>
            <ButtonText>Cancel</ButtonText>
          </Button>
        </ActionSheetFooter>
      </ActionSheetContent>
    </ActionSheet>
  );
}
```

### Code Example: Mention Model and Post Update

```typescript
// prisma/schema.prisma
model Post {
  // ... existing fields
  mentionUserId String? @db.Uuid
  mentionUser   User?   @relation("MentionRelation", fields: [mentionUserId], references: [id])
}

// screens/post/Card.tsx
const handleMention = (userId: string) => {
  const username = following.find(u => u.id === userId)?.username;
  if (username) {
    updatePost(post.id, {
      text: post.text + ` @${username}`,
      mentionUserId: userId,
    });
  }
  setIsOpen(false);
};
```

---

## Building Messaging Functionality with React Native | Episode 23

Hey everyone, what is up? Welcome back to the series on how to build Threads from scratch. In today's episode, we're going to wrap up the search page like we started from the last episode. Right now we have all the sections, but this search doesn't actually do anything—so we're going to make this searchable by whatever is in the search field, and then we're going to do mentions. Right now we don't have mentions, but the idea is that you can mention someone in a post and just like we could click on "world," we'll be able to do the same thing with mentions—see who that user is—and then it'll also show up in this mentioned section. So yeah, let's get started.

[Note: This episode appears to be a duplicate or continuation of Episode 22, covering the same search and mentions functionality. The content is substantially similar to the previous episode's transcript.]

... [content continues with the same search and mentions implementation as Episode 22] ...

So there's our episode—we got all the main functionality. I think the last thing you want to do is actually make this like a little send button clickable—probably want to update this hashtag so we updated it here to the `@` symbol—and just clean up things and start looking into messages—how to send messages. So that's really the last main part that we don't have. So hope you join me for the next one and see you next time. Peace.

---

## TLDR.Place: From Concept to App Store

Hey everyone, what is up? Welcome back to the series on how to build Threads from scratch. In today's episode, it's going to be our last episode of this series on YouTube. The last episode we did for CodeWithChris was building our messages app—our messages feature—which didn't actually exist in the Threads app; it would just push you to Instagram. So at this point, we've gotten all the same features that Threads has. But I want to create—every single time I do one of these courses, I want to build an actual app that goes in the App Store because it's one thing to build a test or dev app—it's another to get it ready for production and actually have people use it and it work correctly. That's the part that takes a lot of extra time and there's like a lot of nuances sometimes around it and like small bugs that you catch along the way.

So at this point, I want to show you what we built so far. This is TLDR.Place—but before we get into that, just a reminder that if you want to get the full course with the remaining episodes of how to integrate with notifications, how to do location services—you'll see that in this app that we actually build a map and then we're using lat/lng to find locations within that map area—that map bounds. We're going to go over that—we're going to go over how to submit to the iOS and Android app stores as well. Go to reactnativenerd.com to get the course—or just reactnativenerd.com/threads is this specific course—and you can see that it's all the course material—all the code will be there as well.

Let's go see what we actually built. What we actually built was TLDR.Place—and the TLDR on TLDR.Place is that it's a location services app. So like when you want to send—let's say you went to a destination or you live in a certain city and your friends are coming to visit and you want to give them suggestions—instead of just sending them a Google Maps of the places that you've pinned, you can create a thread on TLDR.Place of the location.

So instead of me trying to explain, let's go through step by step. First, we're going to go through how our login system—the login system didn't really change at all—we're still going to use the phone number with the Twilio integration. Don't try to use this test number because I'm going to delete it by the time I publish this video. So we're going to create an account and I'm getting a bunch of alerts because it's a null account.

First we're going to do our username—so this is going to be "test"—and then of course we got to agree to terms of service because this is required for this type of app for Apple. And then we're going to create our account. I added this page for "Select your city"—initially I was asking for location services so that we could find places near them. I know people when they first download an app, the last thing you want to do really is to give this random app that you don't know your location—your lat/lng. So instead, I did this "Select City" and so these suggestions are going to be on each city. So we're going to have all these options—say we want to go out—"New York City"—so we're going to click that one as an option and we're going to click continue. Then we're giving the option for notifications—so we're going to give them the ability to enable them now or maybe later. The reason why we're doing that is so that if you just prompt them right away and they say no, the next time they actually are interested in enabling notifications, they have to go to their settings and explicitly enable it and then go back to your app to get that token. We're going to go over that in the notification course at reactnativenerd.com.

Okay, first thing we see when we come in—it looks a lot like Threads—and then I have all these posts. So all these posts are specific to New York City—"Best happy hour deals in New York City for after work drinks," "Where to find the most Instagrammable spots in New York City." So let's go click on this thread and we can see it looks exactly like Threads. But the big difference with our app is that we have location. Let's say "The Grey Mirror"—so we want to go see where this place is—we're going to click on the map and it'll take us to New York City and we can see we have a lot of places pinned. That's because these are all the posts—but the specific place for this post was—I think this one—yeah, "The Grey Mirror"—and so we could do two things—we could click on "View Post" and we could click on the post that we just saw—and then this shows us the specific post. But if there was other places tagged with this location from Google Places—which we did go over in the course—then it would show here as well so you can see everyone's reactions or feedback to this specific place. Then let's everyone to navigate there—then you could navigate there as well—so that'll open up the Apple Maps. This map feature is Apple Maps, so we didn't actually need to pay for this. There's a lot of options for maps like Google Maps API, there's Mapbox which actually gotten pretty expensive at this point—but you can see in the lower left corner there's Apple Maps and this one's free since we're building this on Apple, so that's a really cool part. We could see each one of these—that's the main gist of the app.

So let's say I'm traveling to Chicago and then I want to find places in Chicago—so you can see "Top places for Italian beef sandwiches in Chicago"—we could see all the suggestions and then we could see photos and then we could see Chicago on a map. It's a good way to put places that you're favorited. Of course, we don't have any places yet—we just created the account—but let's say we're living in Los Angeles and we have people visit all the time or they just ask for suggestions—we could create our own post, send it to them, so that they could go to the map feature and see the place for themselves. I'm actually creating some of these posts with AI—so there's actually a Supabase job that runs every day and it has different topics. The first topic is "Check out what's happening this week in Chicago"—and this uses a couple different APIs to figure out the location and what's going on in that location—whether it be concerts or things to do or just general things in that area. So we could see—maybe super familiar with Chicago—so let's go to Philadelphia—"Top spots for South Philly cheesesteaks," "Check out what's happening"—so we got "The Wells Fargo Center"—so that's going to be a photo of an ice rink but it's going to be for the Madonna at Wells Fargo—and then we have comedy, nightclub—it changes every week and it's just based on what is going on that week in Philadelphia. On Tuesdays and Fridays maybe it has like random topics about that city—"Ultimate Guide to Philadelphia's history rich Old City"—and so these are different topics specific to the city. Like you wouldn't put "Ultimate Guide to Philadelphia history rich Old City"—that's a very oddly typed sentence—but either way, it has the things to do. So these are all Independence Hall, Liberty Bell Center, the Betsy Ross House—and Alfred—those are all good options. And we can see "Reading Terminal Market"—great place for some food—"Beiler's Donuts"—oh, great spot—"The D"—oh, see this is some really good suggestions. This is based off—this is using AI to find best places based on this topic that I fed it. And then we go through each one of these places.

Let's go into the app a little bit—messages—all this is basically the same as our Threads app. So we didn't do too much here—follows, replies, mentions, bookmarks—I did add actually—so in case I wanted to find a place that I really liked, I could so we could go to this place and then I could click here and then I click "Mark" and I go back—just places that I saved and I'm interested in going to in the future.

Profile—profile changed quite a bit. So let's say we're a big traveler and we want to travel around the world or we've already traveled around the world and we have places that we've been to that we love to suggest to people. I think I had a friend that just went to Australia—I had some favorite places in Australia that I went to and so I created a thread for him to be able to see the place, a little bit what I thought about it, and then location—and then they can navigate to there or not. And also it'll find like places that we've liked—or "loved" I guess you could say. So all these features work very well.

Then we have settings—the only thing different here is we have a bio here, enable notifications are the same, upload photos the same, sign out, and then delete account—of course if they want to delete their account. That is our app as a whole.

Oh, and here's also we just moved this search page—so this search page used to be in the bottom left corner, but with the map feature we moved it around. So this is we get searched by places, we get searched by tags, and we get searched by people—that kind of stayed the same. The big thing here was the map feature—I think it's pretty cool. You click on the map and you could see—okay, in this area, let's say I'm walking around Old City—what's in Old City? I could figure out "Stratus"—Stratus is the Rooftop Bar—yes, sophisticated Rooftop Bar in Old City—and then we can navigate there if we're in the area. Based off of this, we're using Google Places API which we talked about a little bit but we just kind of spanned on that a lot in that like when you create a post, it not only shares—stores all the Google Place information like the photo, the name, the location like the address, but then also the lat/lng. The lat/lng is what we use of the bounds area. Supabase has a cool functionality that we created—and I create a whole course on this because it's a little complicated—but you can find either places within a certain distance of you—there's a feature in Supabase that allows you to do that. Or for this, we're just doing a map bounds—so this screen we know the dimensions of the screen and based on those dimensions, we want to find the lat/lng of items in that screen. So if we move around, it'll change, it'll reload—and like now the screen view is a little different and we can see this is going to be "Reading Terminal Market"—we can find all the places in this area. That's a cool feature in app that I've always wanted to build because it's location specific. I've always felt like everyone's been in that situation where you're in a new location, you want to try out new things—usually your go-to is friends that have been in that location—and then maybe if you haven't had a friend in that location, social media. So this is a good way to share great places with friends without going down the deep dark rabbit hole of Yelp or Google Places just because there's just so many places. So it's good to hear like specific suggestions for spots in that area with specific descriptions. This one's funny—"Best soft pretzels"—I mean you can't really go wrong with any of these soft pretzel places—"Annie's"—all the other ones are pretty specific to Philly—"Miller's Twist," "Philly Pretzel Factory," "Center City Pretzel"—Center City Pretzel is on there twice—kind of fix that one—but yeah.

So that in a nutshell is TLDR.Place. Again, if you're interested in learning like more of the details—how to get into the App Store, notifications, the map feature and lat/lng finding within a map bounds area—go to reactnativenerd.com/threads. It won't be called TLDR.Place because that's my app's name. And if you want to download the app and check it out, go to the App Store and just type in "TLDR.Place"—you'll be able to find it, download it—it's live right now. Would love to hear what you think—start posting, putting some posts about things to do in your area and just see what people put. Even if it's not in this city, you'll still be able to share and see places in that area. I will probably add a feature eventually of just "Rest of the World" or maybe you could search by a continent—whether it's North America, South America, Europe, Asia, Australia. So I'm going to keep on adding to this—but these are the main features—everything works—which is the core feature here—that everything works, everything is smooth. It takes a while to get a production-ready app out, so I'd love to get you to test it and check it out.

Hope you join me for the next series—I'm going to go over what AI can do and let's see how far we can take it in this series. This is all hardcoded—we used AI for some like inline suggestions but very—very basically scratch the surface. I'll admit I was like a little hesitant to start using AI, but in the next course, I just do a three-hour long live session on how to build our own locally—local-first finance app. So we'll see how many features we get in that one. So hope you check it out and see you next time. Peace.

---

## Discover and Share Top Spots with tldr.place

Everyone, what is up? Welcome to TLDR.Place—your app where you can share your favorite places with friends. Create, curate a list of the best restaurants, bars, and spots in your city.

Picture this—you're going to Austin and you don't really know anything about the city. So you go to the Austin feed and figure out what the top spots for late night eats in Austin are, any live music happening that weekend, and you could check it out. You can look at it on the map and you can see how far away it is for you. If you want to find out more, click on it—see what people are saying and you could even navigate to there from the app itself.

Another thing cool thing you could do is—let's say you're going to a new place—you're going to Sydney, Australia—and you know your friend has been there—so your friend has a list of places that they would suggest in Sydney. We could go to our homepage—we can search—we can search for friends, we could search for places, we could search for tags. Let's see what Tim has to say—so Tim has a suggestion for Sydney of his favorite places—you could check that and then you can look at it on the map and see how far away it is. So it's a great place to share with friends and comment and track where you've been around the world.

So check out TLDR.Place in the App Store and hope to see you there. Peace.
