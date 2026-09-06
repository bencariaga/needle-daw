# By freeCodeCamp.org

## Course Tutorial Introduction

My name's Mike. In this course, I'm going to teach you guys everything you need to know to get started writing PHP. PHP is an awesome programming language, and it's actually a programming language that you can use on the web. So, if you're looking to build an awesome, scalable, and easily maintainable website or web application, then PHP is an awesome language to do it with.

PHP is great because it integrates super well with HTML. So, you can actually write your PHP code right along with HTML, and they'll work together perfectly. There are millions of websites and web applications that are currently online which use PHP and rely on PHP on the backend. PHP is what we would call a server-side language. So, it's basically a language that's going to sit on the web server, and it'll be able to interact with the client and do different things in order to make your website more powerful.

In this course, we're going to cover the bare basics. So, I'm just going to get you guys up and running with PHP. We'll talk about installing PHP, getting everything set up. We'll look at creating your first PHP file, and we'll talk about how PHP can interact with HTML. Then, we're going to get a little bit more advanced. We'll talk about how we can use PHP to get input from an HTML form. We'll look at how PHP can be used in combination with HTML to make our websites more powerful. Then, we're going to look at some general programming concepts, things like `if` statements, `for` loops, arrays, and data structures. So, we're going to get into not only how PHP can be used on the web but also how PHP can be used just as a general programming language. Finally, we're going to talk about object-oriented programming. So, we're going to look at how we can use PHP to create things like classes and objects.

If all that stuff sounds good, then this course has something for you. I'm really excited to be bringing you guys a PHP course, and hopefully, by the end of this course, you have a better understanding of PHP and you can get started writing your very own web application.

---

## Installing PHP on Windows

In this tutorial, I'm going to show you guys how to install and set up PHP on Windows. PHP is actually pretty easy to set up. We basically just have to download a few files, and we're actually going to have to modify something in our Windows computer, and then we should be able to have everything set up and ready to go.

I'm going to show you guys how to do that. The first thing we want to do is just head over to our browser. We're going to go ahead and download something, and I'm actually over here on this website called php.net. So, it's a pretty simple web address. Over here, there's going to be an option for downloads. So, we're going to go ahead and click downloads, and you'll see over here there's a bunch of different options. We want to click Windows downloads because we're on Windows. I'm going to go ahead and click that.

Now, over here, you'll see that there's a bunch of different options. This is going to be the latest version of PHP that's going to be available. In our case, it's 7.1. What I want to do is basically pick the version that's appropriate for my operating system. In my case, I have a 64-bit operating system, and I'm going to choose this thread-safe version. So, if you have a 32-bit operating system, you can pick this guy up here. In my case, I'm going to pick this one, and you'll see here there's an option for a zip file. So, I'm just going to click on this, and that's going to go ahead and download this zip file. This zip file has all the files that we need to start using PHP.

When that is finished downloading, let's just hop over to our downloads folder, and you'll see here we have this zip file. What I want to do is I actually want to extract this. So, I'm going to go ahead and extract all the files that are in here into another folder. I'm just going to click extract all, and down here, I basically just want to type in the name of the folder where I want to store these. In my case, and just for simplicity's sake, I'm going to go ahead and just store these at the root directory of the C drive, and I'm going to store them inside of a folder called `php`. So, I'm basically making this folder here `php`, and I'm going to go ahead and extract all of these files into that folder.

Once we've typed that in, I'm just going to click extract, and this is going to go off and extract all those files into a new folder called `php` at the root directory of our C drive. Here's the thing: if you want to put them somewhere else, you can put them somewhere else. But to fully follow along with what I'm doing, you can put them at the root directory of your C drive.

All right, when that's finished extracting, you'll see that it opens up this `php` folder here. So, here I am on the C drive, and over here, we have our `php` folder. In here, there's just a bunch of files. So, you really don't have to worry about any of these files. Obviously, don't touch any of them or modify any of them, but as long as we have these here in this folder, then we're ready to go.

We have everything downloaded now. We have to do one more thing which is called configuring our Windows path variable. Essentially, what this means is we have to tell Windows that PHP is inside of this folder. Eventually, we're going to want to run PHP and use it and use all of its functionality. In order to do that, we have to tell Windows about it. So, we basically just have to tell Windows where we put PHP.

Down here, I'm going to go in my search bar, and I'm basically just going to start typing in environment. So, e-n-v-i-r-o-n, and this option over here should pop up. It says "Edit the system environment variables." This is what we want. So, we're going to click on that, and this should open up a window where we can configure our path variable.

This window is going to open up here. There should be an option down here that says "Environment Variables." You want to click that, and over here, there's going to be a couple different options. We want to go over here to this where it says variable path. So, wherever you see this `Path` variable, I'm just going to click edit. We want to edit this variable. Basically, this is just a Windows system variable that kind of tells Windows where a bunch of executable files are.

What we want to do is we want to tell Windows about PHP, and we can do that by telling Windows where it is inside of this `Path` variable. I'm just going to click new over here, and then down here in this little typing box, we can just type in `C:\php`. So, I'm basically typing in the location of the folder where I extracted all those PHP files. Once we do that, we can just click ok, and that's going to go ahead and be added to the `Path` variable. So, I'm going to click out of this, click ok, click ok over here.

Now, we want to make sure that that worked. Once again, I'm going to go down to the search bar, and I'm just going to type in `cmd` this time. This option over here for command prompt should show up, so you want to click that. The command prompt is basically just a way that we can interact with the computer using text commands.

Down here in the command prompt, the first thing I'm going to do is just type in `echo %PATH%`. This is going to go ahead and print out that `Path` variable. So, we want to make sure that the entry `php` is in here. We want to make sure that that folder is showing up there. As long as it's showing up there, then we successfully updated the `Path` variable.

Now, the last thing that we want to do is just check to make sure PHP is working. I'm just going to type in `php -v`, and I'm going to hit enter. We should get this version number popping up for PHP. So, as long as you get a version number popping up here and you're not getting any errors, then you've officially installed PHP on your computer.

Believe it or not, that's actually all we're going to need to get started writing PHP and building an awesome website. So, stick around for the next tutorial, and I'm going to show you guys how to get started creating your first PHP file.

---

## Choosing a Text Editor for PHP

In this tutorial, I'm going to talk to you guys about choosing a text editor for PHP. Whenever we're writing our PHP programs, one of the most important parts of the whole process is going to be the environment where we're writing our PHP code. Really, with PHP, it's simple: any text editor is going to work. Any text editor where you can save a `.php` file is going to be able to support PHP. So, you don't need some special configuration; you don't need some special text editor. Any old text editor will do.

Now, if you already have experience working with something like HTML, CSS, or JavaScript, then the text editor that you use for those programming languages can be used for PHP. Generally, you're going to be writing your PHP alongside something like CSS, HTML, or JavaScript. So, if you already have a text editor that you're comfortable with in those languages, then you can just use that same text editor.

But if you're new to all this, you're new to web development and stuff like that, then I'll kind of walk you guys through what your options are. I mean, really, your options range from like the simplest of text editors to something that is super specialized for PHP. Really, all you need is like Notepad or TextEdit — the simplest text editor that comes with your operating system. But a lot of people will like to use more of a specialized text editor, something that is designed to support the PHP language, something that will give you things like syntax highlighting and can maybe even show you where the errors are in your code. Really, with a simple Google search, you could find a bunch of different text editors that are designed to support PHP.

In this tutorial, I'm going to be using a text editor called Atom. This is a text editor that was created by GitHub, and it's just a text editor that I personally like to use. So, I'm actually going to show you guys how you can download and install that. But I also do just want to say that just because I'm using this Atom text editor doesn't mean that you have to. Like I said, there's a lot of these different text editors out there, and really, the best text editor for you to use is going to be the one that you're most comfortable with. So, what I would do is just do a quick Google search, look up what text editors seem to work for people with PHP, and you can kind of get an idea of what you can use. But like I said, any old text editor is going to work.

Well, I'm going to go ahead and download the Atom text editor. So, if you don't really care what you're going to use, then you can just follow along with me, and we'll be using the same text editor throughout the course. I'm going to come down here to my web browser, and I'm going to go ahead and just do a Google search for Atom text editor. This should pop up here; it's this website atom.io. So, I'm just going to click this. Depending on the operating system you're using, an option should come up here for downloading it. So, if you're on Mac, this would say like "Download OS X." I'm on Windows, so I'm just going to click this, and it's going to go ahead and give me this `AtomSetup.exe` file. I'm going to go ahead and run that. Now that I downloaded it, you can see over here it's starting to install on my computer. Basically, all you need to do is wait for that to download, wait for it to install, and you can go ahead and start using it for the rest of this course.

But like I said, you don't need to use this text editor. That's just the one that I'm going to be using, and I wanted to give you guys kind of an option if you don't really have a preference. But you know what you should do is find a text editor that you're going to be comfortable with going forward, especially if you're going to be writing a lot of code. So, yeah, that's kind of the basics of choosing a text editor. Hopefully, that makes sense, and hopefully, you guys can find a text editor that you can use for the rest of this course.

---

## Creating Your First PHP File

In this tutorial, I'm going to show you guys how to get your first PHP file up and running. We're going to set everything up that we need to set up, we'll create a PHP file, and then we'll actually print something out onto the screen so we can make sure everything is working correctly. Let's get started.

The first thing that we have to do when we're working with PHP is we actually have to start something called a PHP server. Basically, when we want to use PHP, we have to run PHP on a web server. PHP is what's called a server-side language. Basically, it means it's a programming language that's going to run on a web server, and we can use PHP on that web server in order to interact with our websites. Your website is basically just a collection of files that gets given to the user, and we can write PHP on the web server which is going to handle giving out files to users or getting input from users and doing stuff like that.

Basically, all you need to know is that PHP is going to run on a web server, and you don't really need to understand any more than that just as a beginner to PHP. I'm going to show you guys how we can set up our very own web server, and actually, a web server comes with PHP, so it's really easy.

What I want to do is I want to open up my terminal or my command prompt. Now, if you're on Mac, it's going to be called the terminal. If you're on Windows, it's going to be called the command prompt. I'm just going to come down here and just search for the command prompt. I'm going to search `cmd` because I'm on Windows. If you're on Mac, just search for terminal. I'm going to open this up. The command prompt and the terminal are basically just two programs which will allow us to interact with the computer using text commands. That's essentially all you need to know.

Over here, we're actually going to start a web server. So, you can just type in `php -S localhost:4000`, and then I'm going to click enter. Essentially, what we're doing here is we're creating a web server. We're using PHP, and PHP is going to create a little web server for us. As a beginner to PHP, this is essentially all you need. So, we can use this server that PHP is going to create for us in order to run our PHP files.

You can actually use a different web server if you want. Setting up another web server on your computer is going to take a while, and you're going to have to do a bunch of configuration. You're going to have to download a bunch of things. So, as a beginner, the easiest way to get started is to just use this `php -S localhost:4000` command. You'll see over here, basically, it just says `PHP 7.1.11 Development Server started`. This is like a little web server that we can use. You'll see over here it says `Listening on http://localhost:4000`. `localhost` is essentially just like the web address of your local computer. This basically just means that we have a web server running on our local machine, and it's running on port 4000.

Down here, you'll see it says `Document root is C:\Users\MikeD`. Now, if you're on OS X, this might be different; it's probably still going to be like `/Users/` and then your username. That's basically where PHP is going to start looking for files that we're going to run.

Now that we have our server set up, you want to just leave this running. So, don't exit out of this window. I'm just going to minimize it, but make sure that you don't exit out of it. What I'm going to do is I'm going to come down here in my file explorer, and I'm going to go to that document root. If you remember, it was Users and then my username. So, I'm just going to go down here, and we'll go to Users and then MikeD. This is where that document root was. In other words, this is where PHP is going to start looking for files that we want to run.

What I'm going to do is I'm actually just going to create a new folder here. I'm just going to click new folder, and I'm just going to call this folder `www`. `www` is just going to stand for like our website. You can name it whatever you want, but I'm just going to name my `www`. Now, what I want to do once I have this `www` folder created is I want to create a PHP file. To do that, I'm actually going to open up my text editor. Over here, I'm going to open up Atom, which is the text editor that we installed in the last tutorial. If you're not using Atom, then you can just use whatever text editor that you want; it doesn't really matter.

In here, I'm basically going to import this folder. I'm just going to come up and say File, and I'm going to say Add Project Folder. Now, we're just going to go to Users, MikeD, and then we're going to add this `www` folder. This is basically just going to let me see it while we're developing. I'm going to click Select Folder. So, now we have `www` over here in our little navigation window.

I'm going to right-click, and I'm going to click New File. We want to create a PHP file, so I'm just going to create a PHP file, and I'm just going to call it `site.php`. You can name this whatever you want; it doesn't matter what you name it. I'm going to name this `site`, and you need to have this `.php` extension. I'm just going to click enter, and this file is going to go ahead and get created for us.

Once we have this file open, now we can start writing some code. Now, here's the thing about PHP: PHP is very tightly coupled with a language called HTML. HTML stands for Hypertext Markup Language. It's basically a language that we can use to build websites. So, if you've ever built a website before, then you've used HTML. In order to program in PHP, in order to really get everything you can out of PHP, you're going to want to have a good understanding of HTML. By no means do you have to be an expert at HTML, but you should at least understand what HTML is, how it works, and sort of what's going on.

I'm just going to kind of assume that you guys have a basic knowledge of HTML. If you don't know anything about HTML, we actually have an entire course on it here on Draft Academy, so you can check that out. But for this course, I'm just going to assume that you already understand the basics of HTML. I'm not going to be going over HTML basics; I'm just going to assume that you know it.

This PHP file over here, `site.php`, is actually very similar to an HTML file. Essentially, we can write HTML inside of this file, and it's going to work just like it would work with a normal HTML file. For all intents and purposes, a PHP file and an HTML file are the same. It's just that in a PHP file, we can write PHP code, but everything else is pretty much the same. So, it'll work the same.

What I'm going to do is I'm actually going to come over here and just set up a basic HTML skeleton. Here, we just have this very basic skeleton for an HTML page. Inside of this HTML page, we're actually going to write our PHP code. Whenever we want to write PHP code inside of an HTML file, we could actually just come down here, and I'm just going to come down here into the body, and we can create special PHP tags. Everything in HTML is a tag, right? Anytime that you're laying out something or you're doing something, generally, you're doing it inside of a tag. We can create a PHP tag, and inside of that PHP tag, we can write our PHP code.

A PHP tag is very simple. I'm just going to make a less than sign, I'm going to make a question mark, and I'm going to type out `php`, and then I'm just going to make a couple new lines. You'll see down here we need a question mark and a greater than sign to end it off. So, anything that I put inside of these tags is going to be considered PHP code.

All right, I'm just going to show you guys one simple PHP instruction that we can write, and then in the next tutorial, we're going to look at some more instructions. But I just want to show you guys how we can basically set this up and make sure that everything's working. I'm just going to type out `echo`, and I'm going to make an open and close parentheses, and I'm going to type a semicolon after this. In here, I'm going to make an open and close quotation marks, and I'm just going to type out `Hello World`. So, I'm saying `echo "Hello World"`. This is actually a PHP instruction. What this is going to do is it's going to print something out onto the screen.

What we can do now is we can save this file. Remember, over here I still have my PHP server running, and it's saying `Document root is Users\MikeD`, and it has this address up here: `localhost:4000`. I'm going to go ahead and copy this, and we're going to put this into our web browser. I'm going to open up my web browser. In my case, I just have Google Chrome. Over here in the address bar, I'm going to put in `localhost:4000`.

Now, when we click enter, you'll notice that it says `Not Found`. That's because there's no PHP files here at the root directory. But if you remember, we stored our PHP file in that `www` folder. So, I can just make a forward slash `www`, and then I can say forward slash, and I'm going to type in the name of the PHP file. So, it was `site.php`. Now, we're navigating to the folder where we're storing all of our files, and then I'm typing in the file name. Now, when I click enter, it should bring us over here to this page, and you'll see when I go to `site.php`, it's printing out onto the screen `Hello World`. Basically, we have successfully run our first PHP program. We have everything set up, and we're ready to start working some more.

---

## The Echo Command and Writing HTML

In this tutorial, I'm going to show you guys how you can use the `echo` command in PHP to write HTML from inside of your PHP code. This is going to be kind of cool.

Now, in the last tutorial, I showed you guys this very basic PHP command called `echo`. We basically just typed out `echo`, open and close parentheses, open and close quotation marks, and then we typed out `Hello World`, and finally, we ended this off with a semicolon. When I went over here and refreshed my browser, we saw that `Hello World` showed up over here. That's kind of just a super basic line of code.

I'm going to actually show you guys sort of what this does, and we're going to break it down. `echo` is basically a command in PHP which allows us to write information out onto the HTML document. If I was to come over here and I viewed the page source of this HTML document, you'll see over here that we're actually printing out `Hello World` inside of the actual document. When I came over here and I said `echo "Hello World"`, this line of text got printed out inside of our HTML file. That's basically what that `echo` command does: it allows us to write HTML out to our HTML files. That's kind of cool.

Basically, the way the `echo` command works is I just say `echo`, and I can put these open and close parentheses, and then I can just basically type out whatever HTML I want to put onto the screen. After this line of code, I'm going to put this semicolon. That semicolon is actually really important. Anytime we write a line of code in PHP, we want to make sure that we include that semicolon. Actually, with this `echo` command, if I wanted, I could get rid of these parentheses, and you could just leave it like this. So, I could either use it like this or I could use it with parentheses around it.

I'm going to show you guys some cool stuff we can do with this `echo` command. In addition to just typing out regular text, I could also type out HTML code inside of these quotation marks. For example, let's say I wanted to print out a header for my website. I could go in here and just type out `<h1>`, and I could say like `Mike's Site`, and then I could end off this `</h1>`. Now, when I run my website over here, when I refresh the page, you'll see that this is actually getting rendered as an `h1`. If we came over here and refreshed this source, you'll see that an `h1` is actually getting put onto the page over here. Not only was I typing out text, but I was also typing out HTML. That's one of the cool things about this `echo` command: essentially, inside of these quotation marks, I could put any valid HTML that I want, and it'll actually get rendered over there on the browser. This is really cool.

If I wanted, I could just make another one of these. So, we could come down here, and we could say `echo`, and now I can make like a paragraph, for example. So, I could say like `This is my site`, and we'll end this off. Actually, if I wanted, I could also put like a horizontal rule here. So, I could say like `<hr>`. I also want to remember, anytime I write out a line of code in PHP, I always want to put this semicolon here. So, I'm going to put a semicolon there and a semicolon there. That basically just tells PHP, "Hey, we're done writing this line of code, and now we're going to write another line of code."

Now, when I head over to my web browser, you guys will see that we're actually getting this little website. So, it says like "Mike's Site," we have the horizontal rule, and then it says "This is my site." From inside that PHP code, we're actually able to write out an entire website. If I wanted, I could include as much text or as much HTML in here as possible. This is something that's going to come in handy when we're using PHP. As we go forward in this course, anytime I want to print something out or show you guys something, I'm going to be using this `echo` command to do it.

Real quick, I also want to just talk to you guys about how this code gets executed. Whenever we request this website over here, for example, whenever I refresh this webpage, essentially what's happening is the little web server that we set up is going to serve this page. You'll see over here when I refresh the page, it comes over here and it's basically saying like `www/site.php`. This web server is actually serving up this PHP page to us. Whenever we refresh that page over there, this PHP code is going to get executed by that web server. When I click the refresh button over here or when I navigate to this website, this web server is actually going to come down here and it's going to go into these PHP blocks, and it's going to execute all of the PHP code that's inside of here. When I request the page or when I refresh the page, all this code for our website is actually getting rendered. The PHP code is going to get executed, and then this code is basically just going to get placed into the file, and then we'll have our finished HTML file. That's kind of how it works.

Whenever we specify these PHP instructions over here, they're going to get executed in order. You'll notice that on my website, it says "Mike's Site," then the horizontal rule, then the paragraph. That's because that's the order that I specify these instructions. If I was to take this line and I moved it up here above the header one, now this is going to show up first. That's because PHP is going to execute these instructions in order. It's going to execute this instruction, then this instruction, then this instruction. Over here on our website, you'll see now that this paragraph is actually showing up above this header one, and that's because we changed the order of the code.

This is really just like the bare basics of PHP. Basically, any of the PHP that we put in here, when the user requests this webpage — so when the user requests `site.php` — this PHP code is going to get executed, and this file is going to get put together. It's basically going to render the PHP file that we see over here on the browser with all of these HTML tags, and then we'll be able to see the finished product.

That's sort of the basics. You'll see down here we're just using these simple instructions. I'm using this `echo` instruction, but as we go through this course, we're going to learn more and more complex instructions which are going to allow us to do more and more complex things. I'm really excited to show you guys some more stuff we can do in PHP. In the next tutorial, we're going to be looking into another way that we can leverage the power of PHP on our website.

---

## Variables in PHP

In this tutorial, I'm going to talk to you guys about variables in PHP. A lot of times in our PHP programs, we're going to be dealing with all sorts of data and information. A lot of times, we're going to want to be able to maintain and keep track of that data in our programs. We can actually use variables in order to do that. In this tutorial, I'm going to show you guys the basics of working with variables and using variables, and we're going to kind of get up to speed with what variables are.

Down here in my PHP tags, I have this very simple program set up. It's basically just echoing out a bunch of text onto the screen. So, it's saying:

> There once was a man named George. He was 70 years old. He really liked the name George but didn't like being 70.

This is basically like a little story that I wrote. All this program does is write that story out onto the screen. You can see over here on my browser, it just is printing out that story. Everything works. This is a valid program. You'll notice that it's very simple.

Let's say that inside of my story, I'm looking at it and I'm thinking to myself, "Hmm, I think I want to change the character's name." Well, in order to do that, I can basically just go into my story and every place the character's name is mentioned, I can just change it. Let's say instead of being named George, I want the character to be named John. I'm going to come over here and we'll change this to John, and we can change this down here to John as well. Now, I've successfully updated the character's name. Every place in the story where the character's name was mentioned, I updated it to the new value.

Let's say that I'm looking at my story again and I'm thinking, "Hmm, I think I also want to change the character's age." Well, I could basically do the same thing. I could head down here and everywhere the character's age is mentioned, I can change it. So, why don't we change the character's age to be a little younger — maybe 35? I'll change it up here, and then I'll also change it down here. Now, I've updated the character's name and I've updated the character's age inside of my program. Now, if we were to refresh the page, you'll see that all of that information got updated in the story. That works perfectly. It makes sense.

But here's the problem: in order for me to change the character's name and for me to change the character's age, I had to go through and manually modify both of those attributes. I had to manually go in here and change the name in both of these spots, and I had to do the same thing for the age. This is fine for a story with four lines, but imagine that this story was like hundreds of lines and we mentioned the character's name hundreds of times, we mentioned the character's age hundreds of times. Having to go in and manually change their name or manually change their age if I wanted to update it would be extremely tedious and difficult. I would probably make a mistake somewhere where I wouldn't catch it.

This is actually a situation where we can use something called a variable. A lot of times in our programs, we're going to have certain pieces of information or certain data values that we want to keep track of and we want to sort of organize. In this case, we have two pieces of information: the character's name and the character's age. What we can do is we can actually take these values and we can store them in something called a variable. A variable is basically just a container where we can store pieces of information in our program.

So, I could create a variable, and then I could store the character's age and the character's name inside of it. Let's go ahead and do that. I'm going to create two variables: one for the name and one for the age. I'm just going to come over here and right above this `echo` instruction, I'm going to make a new instruction. Basically, we're going to create a variable, which again is just a container.

Anytime you want to create a variable in PHP, the first thing we have to do is type in this dollar sign (`$`). Whenever you type a dollar sign like that, it's basically telling PHP that you want to create a variable. After the dollar sign, we want to name our variables. Remember, a variable is just a container where we're storing a piece of information. What I want to do is I want to give this variable a descriptive name which will tell me what piece of information is stored inside of it. In our case, I'm going to call this `characterName` because it's going to store the character's name.

```php
$characterName = "John";
```

Now that I've given this a name, I want to give this a value. So, I can just say `$characterName = "John";` and like always, I'm going to put a semicolon there to end off the instruction. Down below here, we also want to make another variable. In addition to storing the character's name John, we also want to store their age. Once again, I'm just going to type a dollar sign, and now I'm going to call this variable `characterAge`, and I'm going to set this equal to the character's age, which is going to be `35`.

```php
$characterAge = 35;
```

You'll notice over here when I wanted to store text inside of a variable, I had to use these quotation marks. When I wanted to store a number inside of a variable, I could just type out the number like that. Those are different ways that we can store information.

Now that we've stored the character's name and the character's age inside of variables, what I can do is I can actually replace every instance of the character's name and age inside of the story with that variable. You'll see in a second why that can be useful.

What I'm going to do is I'm going to come down here to my story, and over here, for example, we're typing out the character's name. Instead of having to type out John, what I could actually do is I could get rid of this, and inside of this little string of text here, I could just type a dollar sign (`$`) and now I can type in the name of the variable that I want to place inside of here. So, I could just type out `$characterName`. You'll see that this is actually getting highlighted a different color. Basically, when we put this dollar sign and we type out the variable name here in this text — in between these quotation marks — this is telling PHP that we want to insert the value that's stored inside of this variable into our little print statement here.

```php
echo "There once was a man named $characterName";
```

Now, if I was to come over here and I was to refresh the web page, you'll see that we're still printing out "There once was a man named John," but we didn't actually type out John. Remember, all we did was we just included this variable name over here in the story, and it was actually able to show up over here on the website. What PHP did was it saw that we wanted to include the value of the `$characterName` variable inside of here, it went up, grabbed the value, and basically just inserted it here into our story.

We can actually do that now for every occurrence of the character's name. I could come down here and I could do the same thing. So, I'm going to say `$characterName`, and we can do the same for the character's age. Down here we have the character's age, so I'm just going to type in `$characterAge`, and over here we can do the same thing. I'm just going to do `$characterAge`.

```php
echo "He was $characterAge years old";
echo "He really liked the name $characterName but didn't like being $characterAge";
```

Now, even though I'm not physically typing out `35` and `John`, these are still going to show up in my story. You'll see over here we get the same exact thing. It's still using the name John and it's still using the age 35.

What's useful about these variables is that they allow us to store and manage these different values in our programs — these different pieces of information that we're using in our programs. Let's say that now I wanted to update the character's name. Instead of having to go through and manually change it in all the places in my story, I can actually just come up here and I can modify it. Let's say I wanted to change the character's name to Tom. Well, I could just type Tom over here in one spot. I changed the variable in one place, and now it's going to automatically be updated throughout my story. Now, when I refresh my program, you'll see instead of using the name John, it's using the name Tom. I could do the same thing for the age. Why don't we make him 80 years old? Now, Tom is going to be 80 years old over here in my program.

That is a really awesome way that we can maintain and keep track of the different pieces of information in our programs. The point is that I can use this `$characterName` variable, and then if I want to change the value, I just change it up here when I assign it a value.

Another cool thing that we can do with these variables is we can actually modify them throughout our program. Let's say that halfway through this story, I wanted to change the character's name. What I could do is I could actually come down here and I'm going to make a new line. Let's say halfway through the story, we'll change the character's name. I could just say `$characterName` and I could just give this a new value. So, I could just give this the value of like Mike, for example. Now, halfway through our story, the character's name is going to change from Tom to Mike.

```php
$characterName = "Mike";
```

You'll see over here the first part of the story it's using the name Tom, and the second part of the story it's using the name Mike. Basically, you can just update these variables as you go through your program. You can change their values and do different things with them.

That's kind of the basics of variables. Variables are containers where we can store different pieces of information that we want to keep track of in our program. Now, you'll notice that not all pieces of information are going to get stored in variables. For example, I didn't store like the word "once" or the word "man" inside of a variable. I stored the pieces of information that I was using multiple times throughout my program, like the character's name and the character's age. These are both values that I could store about the character, and therefore, I put them in variables in order to make them easier to use. Then, whenever I wanted to access those values, I just referred to the variable's name instead of having to physically type out the value.

That's really the basics of variables. You'll see over here we're able to store text inside of variables, we're also able to store numbers inside of variables, and there's also some other different types of data that we can store and represent and work with in PHP. In the next tutorial, I'm going to talk to you guys all about the different data types that we can represent in PHP.

---

## Data Types in PHP

In this tutorial, I'm going to talk to you guys about data types in PHP. In PHP, we're going to be working with all different types of information. As we go forward in the course and we start writing more and more complex programs, we're going to be dealing with all different types of information and data. In this tutorial, I just kind of want to talk to you guys about the different types of data that we can work with and represent inside of our PHP programs. It's actually pretty simple.

Down here in these little PHP tags, I'm actually just going to be creating a couple different variables, and we'll be storing different types of data inside of those variables. The first type of data that we can work with and represent in PHP is what's called a string. A string is basically just plain text. Any time in PHP where we want to work with plain text — whether it's like a name, or it could be like a location, or a line in a book, or anything that is plain text — we can use a string.

I'm going to create a variable over here. We'll just call it like `$phrase`. Whenever I want to create a string, I'm always going to put an open and close quotation mark. Any time that we're writing out a string or we're working with a string, it's going to basically just be text inside of these open and close quotation marks. Any time you have the quotation marks there, PHP is going to know like, "Hey, this is going to be a string." So, I could just put a phrase like `"To be or not to be"`.

```php
$phrase = "To be or not to be";
```

In addition to plain text, we can also represent numbers. There's two basic types of numbers in PHP: whole numbers and decimal numbers. PHP has special names for these. The first is going to be an integer. An integer is basically going to be a whole number. Those are just like counting numbers: 1, 2, 3, 4, 5. It's essentially just a number without a decimal point. If I was to store someone's age inside of a variable, I can make this a number. With numbers, all you have to do is just type out the number. Let's say someone was like 30 years old. I can just type out `30` here. I don't need quotation marks; I can just put the number here. With numbers in PHP, you can also make them negative. But you'll notice here this number doesn't have a decimal point. It's just a whole number, and this is what we would refer to as an integer.

```php
$age = 30;
```

It's important to know the difference between decimal numbers and integers because PHP is actually going to distinguish between them. Anytime you have a number without a decimal point, it's an integer.

We can also use a decimal number. Sometimes people will call these floating-point numbers or they'll just call them floats. These are pretty straightforward: it's any number with a decimal point. Maybe we could store someone's GPA. Let's say their GPA was like a 3.7, or it could even be like a 3.0 or 2.98743. Basically, any decimal number that you want to work with and represent in PHP. There's a big difference in PHP between `30` and `30.0`.

```php
$gpa = 3.7;
```

There's one more main data type that we can work with and sort of represent in PHP, which is called a boolean. A boolean is basically a true or a false value. This is probably a little bit less intuitive than these guys over here like text and numbers, but a lot of times when we're programming, we're going to want to represent and work with true or false data. We can store that on something called a boolean.

I'm going to create a boolean variable, and why don't we call this like `$isMale`. This variable could tell us whether or not someone's a male. I could either set this equal to `true` if they're male, or I could set this equal to `false`. Any time we have a boolean variable or any time you're representing a boolean value, it can only be one of two things: either `true` or `false`. It's like a binary data type.

```php
$isMale = true;
```

There's one more data type — it's kind of a data type, it's basically a value that you'll see sometimes in PHP — and it's the null value. Anytime you see `null` like this in PHP, this basically stands for no value. A lot of times in PHP, we're going to kind of go out of our way to say something has no value. Anytime something has no value, PHP will denote that using this `null` keyword.

These are really the basic data types. As we go through this course, and really as you go through your PHP journey, I'd say 99% of the time you're just going to be using these data types. You're just going to be representing information in the form of text, numbers, or booleans. Really, with just this information, you can essentially build any program that you want.

I also do just want to point out that we don't always have to store this information inside of variables. If I was to come down here, I could just `echo` out a string. I'm printing out a string onto the browser. I could do the same thing for a number. So, you know, you don't always have to store these things in variables, although if you wanted, we could print out this `$phrase` variable, and this is going to get printed out onto the screen as well.

That's kind of the basics of different data types in PHP. These are data types that you're going to be seeing as we go forward in the course, so I just wanted to kind of give you guys an introduction into what they were and how we can use them.

---

## Working with Strings in PHP

In this tutorial, I'm going to show you guys the ins and outs of working with strings in PHP. A lot of times when you're writing your PHP code, one of the most common data types — one of the most common types of information that we're going to be working with — is going to be strings. Strings are basically just plain text. Anytime in your PHP program where you want to represent or use plain text, you're going to be working with strings. In this tutorial, I'm going to just show you guys a broad overview of how to use strings and all the different things that we can do with them. Let's get started.

Down here in my PHP tags, I want to show you guys basically how we could print out a string. I could just say like `echo`, and then whenever I create a string, I always want to make these open and close quotation marks, and then in here I could type anything. So, I could just type like `"Draft Academy"`.

```php
echo "Draft Academy";
```

Now, when I refresh my browser, this is going to get printed out over here. This is a string. This is plain text. Really, this can just be anything you want. Any plain text that you want to represent or use can be placed inside of a string.

In addition to just printing out the string over here directly, we could also store a string inside of a variable. A variable is basically just a container that will allow us to manage that string a lot easier. I could come over here, we could call this like `$phrase`, and I could set this equal to this string over here. Now, if I wanted to print this out, instead of printing out the actual string, I could just print out the variable, and this will print out the value that's stored inside of that variable.

```php
$phrase = "Draft Academy";
echo $phrase;
```

Now, strings can be very cool. When we're writing our PHP code, there's actually these little things called functions which we can use to find out information about and modify our strings. I could use one of these functions in order to do special things with the strings in my program. I'm going to show you guys a couple of those string functions which we can use.

Down here in this little `echo` command, I'm going to go ahead and use one of these string functions. Like I said, these are basically just like little snippets of code that we can call, and they'll do something to the string. They'll give us some information about the string, or they'll modify the string in some way.

One is going to allow us to convert this to either all uppercase or all lowercase. In certain circumstances in your programs, you're going to want to make the string upper or lower case, and we can do that. I could just say `strtolower`, and then I'm going to make an open and close parentheses, and I'm actually going to surround this string with these open and close parentheses. I'm saying `strtolower($phrase)`. Now, what you'll see is when I refresh my browser, this is actually all lowercase now.

```php
echo strtolower($phrase);
```

We could also do the same thing for upper. I could say `strtoupper`, and now this will convert it entirely into uppercase.

```php
echo strtoupper($phrase);
```

You don't just have to pass a variable in here. I could pass anything I wanted in here. If I passed in like `"dog"`, now this will print out dog in all uppercase like that.

There's another one of these little functions which will tell us how many characters are inside of the string. I could say `strlen`. This stands for string length, and this will tell us how many characters are in that string.

```php
echo strlen($phrase);
```

Over here, we get 15 because there's 15 characters in "Draft Academy". A lot of times in our programs, that will come in handy. We'll be able to figure out how many characters are inside of a string.

Another thing we can do is we can actually find out what the different characters of the string are. Over here, I have this string "Draft Academy". Let's say that I wanted to figure out what the first character in this string was. I can actually come over here, and I'm going to get rid of this string length. After I type out the variable name, I'm going to type an open and closed square bracket just like that. Right after the string, I'm going to type this open and close square bracket, and in here I can put what's called an index. The index is basically going to refer to a specific character in the string. Let's say I wanted to figure out what the first character in the string was. I could actually put a `0` in here, and this is now going to print out the first character in this string.

```php
echo $phrase[0];
```

You'll see when I refresh my page over here, we get this `D` because that's the first character in the string. If I wanted to print out the second character in the string, I could come down here and say `$phrase[1]`, and now I'm going to get that `r` because `r` is the second character in the string.

Whenever we're using these square brackets like I said, we can put an index in here, and it'll tell us what character is at that index position in the string. Whenever we have a string like this in PHP, we're going to start the indexing off at zero. So, I would say that this first character `D` is at index position 0 in the string. The second character `r` is at index position 1, `a` is 2, `f` is 3, `t` is 4, etc. When we start indexing these strings — in other words, when I assign index positions to the characters in the string — we always start at zero. That's why down here when I said `$phrase[0]`, that printed out that `D`.

I can do this with things other than just a variable. If I came down here and I just printed out my name, this will tell me what the first character in that string was.

Another thing we can do is we can actually modify individual indexes in the string. I could actually come down here and I could say like `$phrase[0] = "B"`, and now if I was to just print out the phrase, it's going to actually replace `$phrase[0]` with `B`. Now, it's gonna say "Braft Academy" instead of "Draft Academy".

```php
$phrase[0] = "B";
echo $phrase;
```

That can be really useful. You can actually modify individual characters inside of your string.

I want to show you guys a couple more of these little string functions — these little things that we can do to modify these strings. Another one is actually going to allow us to replace certain substrings within our string. Over here, I have this `$phrase` variable and it has this string. I can actually replace like the word "Draft" with another word if I wanted to. Let's say instead of it calling this "Draft Academy", we wanted to call this like "Panda Academy". There's another one of these little functions which will allow us to do that.

Down here, I'm just going to type `str_replace`, and this stands for string replace. Over here, the first thing I'm going to put inside of these open and close parentheses is going to be the substring that I want to replace. So, I'm going to put `"Draft"` inside of here. Then, over here, I want to put what I want to replace it with, so we could put `"Panda"`. Finally, we're going to put one more thing in here, which is going to be the actual string where we want to do this. So, I can just say `$phrase`.

```php
echo str_replace("Draft", "Panda", $phrase);
```

Now, this is going to replace the occurrence of "Draft" with "Panda" in the phrase string. Over here, I can just run this program, and you can see now it says "Panda Academy" instead of "Draft Academy".

Finally, there's one more of these that I want to show you guys, and it's basically going to allow us to get like a substring. Over here, I could just type out `substr`, and basically, this is going to allow us to just grab like a section of this overall string over here. I could just grab like a single word from it, or I could grab just like a couple different characters.

I'm going to make an open and closed parenthesis after I say `substr`. Now, inside of here, I want to pass a couple different pieces of information. The first thing I'm going to do is type out the string that I want to get the substring from. Then, I'm going to type a comma, and over here we can type a starting index. This will basically be the index where we want to start grabbing the substring from. Let's say that we wanted to use this `substr` function to grab this "Academy" word over here. The first thing I need to do is figure out at what index "Academy" starts. We could actually just start counting: it's 0, 1, 2, 3, 4, 5, 6, 7, 8. So, if I put an `8` right here, now this is going to grab a substring from this string starting at index position 8 and going to the end.

```php
echo substr($phrase, 8);
```

We should just get "Academy", and you can see over here we just get "Academy". I could also put another number in here which is going to be a length, and this will basically say how many characters we want to grab. If I said like `3` in here for example, this is going to grab 1, 2, 3 characters. So, it's going to grab "Aca" and then it's going to stop.

```php
echo substr($phrase, 8, 3);
```

That's sort of just some basic string functions that you guys can use in PHP. To be honest with you, there's a lot more of these. I could spend like a couple hours just going through each of the functions and what they do, but really what I wanted to do in this tutorial was just kind of expose you guys to what this stuff is and expose you to some different ways that we can work with and modify strings. If you'd like to find out more about these string functions, you can basically just type into Google like "PHP string functions," and they'll be like a huge list of all of these awesome string functions that you guys can use. But for this tutorial, I think that's good, and it gives you guys a little introduction into how to use it.

---

## Working with Numbers in PHP

In this tutorial, I'm going to show you guys the ins and outs of working with numbers in PHP. One of the most important data types in PHP is numbers. A lot of times in our programs, we're going to be working with and doing different things with numbers. I really just want to give you guys a full introduction into what we can do with numbers, how we can use them in PHP, and I'm also going to show you guys some cool math operations that PHP is going to allow us to do by default. This is going to be pretty cool.

Down here in my PHP tags, I'll just sort of show you guys the bare basics. I could basically just, if I wanted to, print out a number. Whenever we're typing a number in PHP, you can just type it out. You don't need to use any quotation marks; you don't need to use any special characters. You just type out the number, and this will show up over here on the screen.

```php
echo 40;
```

PHP can also handle negative numbers. I could make a negative number just like that. I could also make a decimal number. So, I could say like `8.47` or something, and now we have like a negative decimal number.

```php
echo -40.847;
```

It's important that you understand the two distinct types of numbers. PHP is going to differentiate between the two a little bit. `40` would be a whole number; it doesn't have a decimal point, so this is what we would call an integer number. But over here, if I put a decimal point on here, now all of a sudden this is what we would call a floating-point number or a decimal number. This just has decimal points after it. You just want to make sure that you're aware of the difference between those two types of numbers. Honestly, it's not going to affect anything that much, but just so you're aware that there are those two distinct types of numbers.

In addition to just printing out a number over here, I could also do arithmetic. I could perform math operations. I could say like `echo 5 + 9`, and now instead of echoing `5 + 9`, this is actually going to echo out the answer of `5 + 9`. It's going to go ahead and add both of these together, and over here we should get `14`.

```php
echo 5 + 9;
```

PHP actually solved this little math equation that we gave it. We can use addition, we could also use subtraction which is just the hyphen (`-`), we could use division which is going to be the forward slash (`/`), and we could use multiplication which is going to be the asterisk (`*`). I could go ahead and multiply like `5.7 * 9`, and over here we should get `51.3`.

```php
echo 5.7 * 9;
```

There's also one other operator that I want to show you guys called the modulus operator. I could say like `10 % 3`, and we would read this as "10 mod 3." Basically, what this means is the modulus operator is going to take 10, it's going to divide it by 3, and it's going to give us the remainder. 10 divided by 3 is going to be 3 with a remainder of 1. So, over here on the browser, we should get 1.

```php
echo 10 % 3;
```

Another thing I want to show you guys is order of operations. PHP is going to allow us to specify order of operations. For example, if I said like `4 + 5 * 10`, what this is going to do is it's going to multiply the numbers first. So, it's going to do `5 * 10` first, and then it's going to add 4 onto it. We should get 54.

```php
echo 4 + 5 * 10;
```

But let's say I wanted to do the addition first. I could just put parentheses around it. I could say like `(4 + 5) * 10`, and now PHP is going to honor the order of operations. We'll end up getting 90 because we're adding 4 and 5 which is 9, and then we're multiplying that by 10.

```php
echo (4 + 5) * 10;
```

This just follows normal order of operations rules. If you're familiar with just normal math order of operations, then it's the same thing.

In addition to just storing a number or printing out a number right here, we could also store a number inside of a variable. Over here, I could actually create a variable. Why don't we call this `$num`? I could just set this equal to any number. I can set it equal to like `10`. I could actually just print this `$num` out, and now we're going to be printing out 10 onto the screen because it's going to print out the value that was stored inside of this number variable.

```php
$num = 10;
echo $num;
```

There's also some things we can do. A lot of times in PHP, you're going to want to increment a variable that has a number in it. I could say like `$num++`, and `++` is basically just going to add 1 onto `$num`. Now, down here instead of printing out 10, we're actually going to print out 11.

```php
$num++;
echo $num;
```

You could do the same thing with `$num--`. This will subtract one from the number. Now, because we have `$num--`, we're going to end up getting a 9 instead of a 10.

Another thing we can do is we can add a number onto this number. I could say like `$num = $num + 25`. Basically, over here, I'm saying that I want `$num` to be equal to `$num + 25`. This is actually going to give us 35. There's a shorthand for this. I could actually just come over here and I could say `$num += 25`, and this is going to do exactly the same thing.

```php
$num += 25;
echo $num;
```

You could also use `-=`, `/=`, and `*=`. Basically, multiplication equals would just be the same as saying `$num * 25`. It's basically doing the same thing; it's just a shorthand.

Another thing I want to show you guys is how we can use math operations. There's a lot of more complex math operations that we might want to do in our PHP programs. For example, instead of just doing addition and subtraction, I might want to find a square root of a number, or use exponents, or do something more advanced. There's actually these things in PHP called functions. Functions are basically just like little snippets of code that we can call which will perform a specific operation for us. We're going to talk more about functions later in the course, but for now, just know that a function can basically do something for us in our program.

There's a lot of math functions that we can use in PHP which will perform math operations for us. For example, let's say I wanted to find the absolute value of a number. Absolute value is just like if the number is negative or positive, it's always just going to give you the value. I could just say `abs`, I can make an open and close parentheses, and inside of these parentheses I could put a number. I could put like `-100`, and this is actually going to give me back the absolute value of 100.

```php
echo abs(-100);
```

You can also do a bunch of other math operations. For example, let's say we wanted to take a number to a power. I wanted to do like 2 raised to the fourth power or something like that. We could say `pow`, and in here I could just pass in a `2` and a `4`, and now this is going to give us 2 raised to the fourth power. Over here we get 16.

```php
echo pow(2, 4);
```

We could also do kind of the opposite. Instead of taking a number to a power, I could say square root. `sqrt`, and then in here I could pass a number. If I passed `144`, now we're going to get 12 back.

```php
echo sqrt(144);
```

Another thing we could do is compare numbers. I could actually come over here and I could say `max`. When I say `max`, I can pass two numbers into this parentheses. I could say like `2`, I'll separate it with a comma, and then I could say `10`. Basically, what this function is going to do is it's going to tell us which of these two numbers is bigger. It should just print out 10 because that's the bigger number.

```php
echo max(2, 10);
```

There's another one I can use which is called `min`. This will do the opposite. It'll tell me which number is smaller.

```php
echo min(2, 10);
```

In addition to doing something like that, we could also round our numbers. Let's say I have like a decimal number and I want to round it up or down. I could just say `round`, and in here I could just pass a number. I could say like `2.3`, and this will round it down to 2. If I had like `3.7`, now this will round it up to 4.

```php
echo round(3.7);
```

There's also two other functions. One's called `ceil`, and this is called the ceiling function. No matter what decimal point is over here, it's always going to round it up.

```php
echo ceil(3.3);
```

I can do the same thing in the other direction. I could say `floor`, and now no matter what, this will round it down. Even if I have like a 3.9 over here, it's always going to round this number down. We're always going to get 3.

```php
echo floor(3.9);
```

That's just kind of like a couple of these different math functions that you can use. To be honest with you, there are dozens and dozens of these math functions that are available in PHP. There's all sorts of things to do things with like logarithms, and you can do stuff with sine, cosine, tangent, all that stuff. I'm not going to spend time going through every single one. If you'd like to find more of these math functions, you can basically just go online and search "PHP math functions." There's a bunch of pages with full explanations on how to use all of these guys. But I really just wanted to give you guys an introduction into kind of like all these different operations that you can use and sort of like how you can go about using them.

Hopefully, you guys learned something. Obviously, working with numbers is extremely important, and numbers are probably the most common type of data that we're going to be working with in our programs. So, you want to make sure that you have a sort of solid understanding of how numbers work and how you can work with them.

---

## Getting Input from Users in PHP

In this tutorial, I want to show you guys how to get input from users in PHP. A lot of times in our PHP programs, we're going to be dealing with all sorts of information and data, but a lot of times we're going to want to be able to get that information and that data from a user. Any good website is going to allow the user to be interacting with it, filling out forms, doing all sorts of stuff on the website. In PHP, we can actually get input from users that type information into things like text boxes or buttons or really anything like that.

I'm going to show you guys how we can do that in PHP. In order to do this in PHP, we're actually going to need to do a couple things. The first thing we're going to have to do is we're going to have to set up something called a form. If you're familiar with HTML, then hopefully you have like a basic understanding of what a form is. But if not, I'm going to go ahead and explain it to you guys. A form is basically a special HTML element that's going to allow the user to input information, and then it'll be able to pass the information that the user enters over to our PHP programs. The form is kind of like the middleman between HTML and PHP. The form is where HTML and PHP meet, and it's essentially just a way that PHP can get information from a user.

We can set up a form, and then inside of that form, we can put text boxes, radio buttons, submit buttons — really anything that we want. The user is going to be able to interact with it, and PHP will be able to get what the user enters. This is going to be kind of cool.

Down here, I'm going to show you guys how we can set up a basic HTML form. I'm just going to come over here, and we're just going to type out `<form>`. We need to give this some HTML attributes. The first thing that I want to put in here is just the keyword `action`. I'm going to say `action=` and open and close quotation marks. Inside here, we're basically going to put the name of the PHP page that we want to be able to handle this form. In our case, I'm over here on my `site.php` file, and this is just the file that we've been using throughout this course. This is a file where I want to handle what happens with the form. Down here, I'm just going to put the name of this page. So, it's just `site.php`. We'll basically just put the name of the PHP page that we want to work with.

```html
<form action="site.php" method="get">
```

Then, over here we're going to make another one which is going to be called `method`. This is essentially going to tell this form what we're trying to do with it. With this form, we're trying to get information from the user. The whole purpose of having this form here is that we want to be able to get information from the user and use it in our PHP code. I'm just going to put `get` right here. `get` is basically just going to mean that we're trying to get information.

Now, I have the first part of this form. We want to come down here and we're just going to make a closing tag. So, I'm just going to close this form off: `</form>`. Now, inside of this form, I can actually put some text boxes. Basically, I can put HTML elements that will allow the user to interact with the page — something where they can type in or a button that they can press.

Over here, I'm going to make an input. I'm just going to say `<input>`. `input` is actually a special tag that can be used with these forms. The `input` tag will allow the user to input information, and since it's special, it'll work with the form in order to pass that information back to PHP. Over here, I can just say `input`, and I want to give this a `type`. I'm going to say `input type="text"`, and this is just going to give us a basic text box.

Then, over here, I want to give this one more thing. We're going to give this a `name`. You want to make sure that this is a name that's going to describe what type of content you're getting, and also this name needs to be unique. Let's say for the purposes of this tutorial and for the purposes of this program, why don't we ask the user to enter in their name? I'll basically just prompt the user and tell them that they should enter in their name. I'm actually just going to call this `name`.

```html
<input type="text" name="name">
```

Finally, we can just end off this `input` tag. Over here, I'm just going to type in a prompt. I'm basically just going to type in `Name:`, and this will kind of tell us what this text box is for.

```html
Name: <input type="text" name="name">
```

Now, if I was to come over here and refresh my page, you guys will see that we have this text box and it's basically asking us for our name. I could actually type into here, and it'll allow me to input information. But we're not done. There's one more thing that we have to do, and we have to put a submit button. Once the user types in the information that they want, I want them to be able to click a button, and then that information will basically get submitted.

What I'm going to do down here is I'm going to create a button. I'm just going to say `<input type="submit">`. This submit button is special. It's basically just going to submit all the information in the text boxes up here. When I click this submit button, it's basically going to submit the information to PHP, and we'll be able to access all the information that got submitted in our PHP program.

```html
<input type="submit">
```

Now, we have our HTML form set up. We actually have everything set up on the HTML side. Now, we need to go over into PHP, and I'll show you guys how we can actually get access to all of the information that was entered in this form.

Over here, I have my little PHP tags, and I'm actually just going to take these and I'm going to move them down here below the form. I'm going to make like a break tag, and I'm going to put the PHP down here. So, what we can actually do now is inside of these PHP tags, we can access the information that got submitted when we click that submit button. When I go over and I click that submit button, essentially what happens is that form gets submitted, and we can access the information that got submitted inside of our PHP program.

What I can actually do is I can just say `echo`, and remember the `echo` command is just going to sort of echo something out into the HTML document. What I want to do is I want to echo out the name that the user input. Remember, we gave this a name; it was just called `name`. Down here, I want to echo out that information that got submitted.

What I can actually do is I can say `echo $_GET["name"]`. This stands for get, so this is basically going to get the information that got submitted. I'm going to make an open and closed square bracket, and inside of here I'm going to make quotation marks, and I'm going to type out the name of the input that I want to grab. You'll notice over here, this `input` tag for the name, I gave it a name called `name`. This was its name. Down here, I can just type that in.

```php
echo $_GET["name"];
```

Basically, what this is going to do now is it's going to print out the value that got submitted inside of that text box. If I was to come over here to my program and I could come over here and just type in my name — I'm just going to type in Mike — now when I click submit, what's going to happen is the name that I submitted is going to get echoed out onto the page. Let's click submit, and you'll see over here it echoes out that value. It echoes out Mike.

That was actually pretty easy. All we had to do was set up this form, and then down here we said `$_GET` and we passed in the name of the `input` tag. I could make this whatever I wanted. I could change this to like `username` if I wanted, and then down here I could change this to `username`, and it's going to do the same thing. That name is pretty arbitrary. It can be whatever you want it to be; it just has to match. The name over here has to match the name up there.

That's basically how we can get input from the user. We set up our form, we allow the user to enter in that text box, and then when they click that submit button, essentially what happens is this field over here is going to get populated with the user's name, and we'll be able to print it out. That's basically how this works.

If I wanted, I could actually come over here and I could print out like `"Your name is "` and then it'll print out their name. Now, it'll be like a little bit more of an explanation.

```php
echo "Your name is " . $_GET["name"];
```

Essentially, we're taking the information that we got from the form and we're sort of interweaving it into our HTML document just like that. You can really do this for as much information as you want. Obviously, over here we're just getting their name, but if I wanted, I could get another piece of information. I could say, let's ask them to enter in their age.

Over here, we're going to put a break tag. I could say `Enter your age:`, and then again we can just make another `input`, and we can make this a number input because it's an age. I could call this `age`, and we can sort of like close this off. Then, down here, I can print out their age.

```html
<br>
Age: <input type="number" name="age">
```

I'm actually just going to copy this line up here, and we can paste this down here. I'm also going to put a break tag here. Now, instead of saying "Your name is," I could say like `"Your age is "`, and then over here we can just print out their age.

```php
echo "Your age is " . $_GET["age"];
```

Now, I can actually enter in two pieces of information: the name and the age. Over here, we could say like someone's name is John and they're 30, and now it'll populate both of these fields with that information. You can see we're getting John and 30.

That's one of the basics of getting input from users. Really, this is just scratching the surface. Obviously, you can get more complex with the types of information that you're getting and the amount of information that you're getting, but this basic concept is going to apply in every aspect of PHP. We set up our form, we use this `action` which is just going to point to the current page, and we're using this `get` method. Then, down here, when we want to access that information that gets submitted, we can just say `$_GET` and then the name of the input form that was submitted.

---

## Building a Basic Calculator in PHP

In this tutorial, I'm going to show you guys how to build a basic calculator in PHP. We're basically going to design a little program where the user can enter in two numbers, and then our program will add those two numbers together and print out the results. It's going to be a pretty simple calculator, but this should show you guys how we can get numbers from the user in PHP.

Down here, I have a basic little program set up. Essentially, in my HTML, I just have a form, and the `action` is set to `site.php` — that's the name of the file that I'm currently on — and then over here we have the `method` as `get`. In the last tutorial, I kind of explained what all this was doing. Finally, down here, we have this submit button which is basically going to submit the form so that we can access whatever the user entered in our PHP, which I've placed down here.

```html
<form action="site.php" method="get">
```

The first thing we need to do if we want to build this calculator is we're going to need to get information from the user. Essentially, we're going to need to get two numbers from the user. We're going to need to get those two numbers, and then we can add them together and print out the results.

What we should do is we should actually create two inputs. We're basically going to create like two little input boxes where the user can enter in those numbers, and then we can grab that information. I'm going to create two of these little inputs. I'm just going to say `<input>` and I'm going to say `type="number"`. In HTML, there's actually a special type we can use for numbers. So, `type="number"` is basically going to make it so the user can only enter in a number. They're not going to be able to enter in text.

Then, over here, we can just give this a `name`. I'm going to say `name="num1"`. This is going to be the first number that they're going to enter. Then, we can just make like a break tag. I'm going to do this same exact thing. I'm going to copy this, and we're going to go ahead and paste this down here. Again, the input type is going to be a number, but I'm going to call this one `num2`.

```html
Num1: <input type="number" name="num1">
<br>
Num2: <input type="number" name="num2">
<br>
<input type="submit">
```

Now, we have input boxes for the first number and for the second number, and we have our submit button. Basically, what's going to happen is when I click that submit button, the information inside of both of these boxes is going to get submitted and will be able to access it from within our PHP.

Down here in the PHP, what I want to actually do is I want to get access to those pieces of information — to `num1` and `num2` — and essentially all I want to do is add them together. What I could do is I could actually just say `echo`, and I'm basically just going to echo out the result of adding those two numbers together.

What we want to do is we want to get the first number, and I can just say `$_GET["num1"]`. Essentially, what this is going to do is it's going to get whatever the user typed into that first number box, and it's going to put it over here. Then, what I want to do is I want to add `num2` onto it. I'm going to put a plus sign here, and I'm going to essentially do the same exact thing. I'm going to say `$_GET["num2"]`.

Essentially, what we're saying here is "I want to echo out into the HTML `num1` plus `num2`." Because both of these were entered in as numbers — in other words, because I said the type of input was going to be a number — PHP will actually add these numbers together as if they were actual numbers. So, if I put like 2 and 3 in there, we should get 5.

```php
echo $_GET["num1"] + $_GET["num2"];
```

Now, let's go over to my browser. I'll refresh the page, and you'll see over here we have our two text boxes, we have our submit button, and then over here it says the answer 0. That's basically just because we haven't entered in any numbers yet. If I came over here and I said like 10, and then down here we said like 21, now this will give us the result of adding those. I'm going to click submit, and down here it says 31.

That is essentially how we can go about adding two numbers together. Now, I want to show you guys one cool thing. If I was to make this browser window a little bit bigger, you'll notice up here inside of the URL, we have these little lines over here. It says `num1=10&num2=21`. Essentially, what this is doing is it's telling us what the values of those variables were. With PHP, this can actually get added onto the URL. If I was to change this up here in the URL — like if I change `num2` to like 50 and then I click enter — this is actually going to change the information that gets entered in. Without having to type numbers inside of here, without having to do anything, I was actually able to change what the answer was down here. This is sort of a key concept in PHP, and I wanted to introduce it in this tutorial. Anytime that we're entering in information with that form, when the form gets submitted, the information that got submitted is going to appear up here in the URL. Essentially, what's happening is when I load up this page, I can give these different pieces of information. I say like `num1=100`, and now since I said `num1` is equal to 100 up here in the URL, it's going to take the value of `num1` as 100. When I click enter, now `num1` becomes 100, and it adds those two numbers together.

Like I said, whenever we submit that form, that information shows up up here. If I was to get rid of this and I just hit enter, you'll notice that this whole form gets reset. But now, if I put in like 40 and I put in 30 and click submit, it's essentially just adding these things on to the end of the URL, and this information is basically telling us what this answer is going to be. That's sort of like how that works up there in the URL. That's not like too important; later in the course, we can actually leverage those URLs to do different things. But like I said, I'm going to talk more about that later. I just wanted to kind of mention it so you guys aren't confused if you see that stuff up there in the URL.

So, this program works pretty well, and we're able to add different numbers together. This kind of shows you, instead of getting text, how we can get numbers and we can actually do math on those numbers in our PHP program.

---

## Building a Mad Libs Game in PHP

In this tutorial, I'm going to show you guys how to build a Mad Libs game in PHP. If you're not familiar with Mad Libs, it's basically a game where you can enter in a bunch of random words, and then you'll take all those random words and kind of sprinkle them in through a story. Usually, because you entered in a bunch of random stuff, the story ends up being pretty funny.

I actually have a picture over here in my browser. See, this is kind of just like a basic Mad Lib. Essentially, you're entering in different parts of speech or different things like nouns or a person or a place, and then all those things that you enter in will get sprinkled in throughout a story. We're going to build something like this — just like a Mad Lib. Essentially, we're going to allow the user to enter in a bunch of different words, and then we'll take those words and put them into our story.

Down here, I have a little basic story set up, and it's basically just saying:

> Roses are red, violets are blue, I love you.

So, this is kind of like a classic poem, but I think it would be a lot better if we Mad Libbed it up and we allowed the user to enter in some random stuff. How about instead of saying "roses are red," we let the user enter in a custom color? So, this will just be like a color. Instead of saying "violets are blue," why don't we let them enter in their own plural noun? Finally, instead of saying "I love you," why don't we let them say "I love [celebrity]"? So, I love celebrity.

Now, instead of saying "Roses are red, violets are blue, I love you," it's going to say "Roses are [the color that they enter], [the plural noun that they enter] are blue, I love [the celebrity that they enter]." This should be kind of cool.

You can see just over here in my program, I'm printing it out. In order to do this, we're actually going to have to get information from the user. We're going to have to let the user enter in some words that they want to use in the story. Up here, I have this form already set up, and it's just `action="site.php"` — this is the name of the PHP file that we're currently on — and it says `method="get"`. Then, down here, I have a submit button. This is a very basic form outline.

```html
<form action="site.php" method="get">
```

Inside of this form, we want to basically prompt the user to enter in some information. So, we're going to have them enter in a color, a plural noun, and a celebrity. I'm just going to say `Color:`, and then over here we'll make an `input` tag, and `type` is going to be equal to `text`. We're going to give this a `name`, so why don't we just call this `color`?

```html
Color: <input type="text" name="color">
<br>
```

I'm just going to say, I'm going to make a break over here, and I'm basically just going to copy this and we'll use this same thing for the plural noun and for the celebrity. Over here, we'll make this `Plural Noun:`, and we're just going to call this `pluralNoun`.

```html
Plural Noun: <input type="text" name="pluralNoun">
<br>
```

Finally, over here, we'll do the same thing for the celebrity. We'll just call this `celebrity` instead of `color`.

```html
Celebrity: <input type="text" name="celebrity">
<br>
<input type="submit">
```

So, essentially, I have three input boxes, three text boxes: one's asking for a color, the other is asking for a plural noun, and the other one is asking for a celebrity. You can see I gave them all names to match: this one's name is `color`, `pluralNoun`, and `celebrity`. We have our form set up. In other words, we have the prompts set up for the user to enter in that information.

The last thing that we need to do now is we need to be able to get that information when they submit the form and put it into our story. Let's go down here to our story, and I'm going to show you guys how we can do that. What I want to do is I want to create three variables, and each one of these variables is actually going to store the color, the plural noun, and the celebrity. Inside of these variables, we're going to store the result of getting that information from the user.

I'm just going to say `$color = $_GET["color"]`. Basically, what's going to happen is when the user submits the form, this variable is going to get populated with whatever they entered in for the color. We can do the same thing for the plural noun. I'm just going to call this `$pluralNoun = $_GET["pluralNoun"]`. Finally, we're going to do the same thing for the celebrity. `$celebrity = $_GET["celebrity"]`.

```php
$color = $_GET["color"];
$pluralNoun = $_GET["pluralNoun"];
$celebrity = $_GET["celebrity"];
```

Now that we have these variables, we can just print them out inside of our story. Down here, instead of saying `color`, I can just say the `$color` variable. This will print out the value that's stored inside of the `$color` variable. Same thing is going to be for the plural noun. Then, down here, we'll just say `$pluralNoun`. Finally, we'll do the same for the celebrity.

```php
echo "Roses are $color, $pluralNoun are blue, I love $celebrity";
```

Essentially, I stored all of the things that the user input inside of these variables, and then down here I'm actually going to print them out inside of the story.

All right, let's go ahead and test this out. I'm going to go over to my webpage. You can see over here we have all of this information set up now. You'll see down here this story is basically just printing out "Roses are ____, ____ are blue, I love ____." Over here, we can actually start submitting some information.

In `Color`, I'm just going to type in `magenta`. `Plural Noun`, why don't we do like `microwaves`. `Celebrity`, let's do `Tom Hanks`. Now, when I click submit, all of this information should get submitted, and it's going to get stored inside of each one of these variables. Then, those variables are going to get printed out inside of our story.

Let's do that. I'm going to click submit, and you'll see down here that our story updates. It says "Roses are magenta, microwaves are blue, I love Tom Hanks." We were actually able to make this Mad Libs game.

Now, obviously, the one problem with this Mad Libs is that if I was to like reset this form, this is showing up here before we actually submitted the form. Ideally, we would want this text to show up after we submit the form — after the users entered in all the stuff — and not before. Actually, later in the course, we're going to learn a technique that we can use to do something like that. But for now, this kind of works, and you can see how we could essentially enter in whatever color, whatever plural noun, or whatever celebrity we wanted, and it would show up inside of our story just like that.

Hopefully, that makes sense. What you should do is just build your own Mad Libs game, and you can model your own little Mad Lib story and sort of play around with it.

---

## URL Parameters in PHP

In this tutorial, I want to talk to you guys about URL parameters in PHP. A URL parameter is basically just a value that we can tack on to the end of one of our URLs which will essentially pass a value into our PHP program, and then we can access it. I want to show you guys basically how this works and what it's doing.

Over here, I have a very simple program set up. I have this form over here, the `action` is `site.php` — that's the page that I'm currently working on — and then the `method` is `get`. Whenever we're using these URL parameters, you always want to make sure that this says `get` right there. Actually, in the next video, I'm going to talk to you guys some more about what `get` is actually doing, and there's actually another method we can use called `post`. So, if you're interested in exactly what's going on here, check out the next tutorial. But for now, I just want to talk to you guys about these URL parameters. Make sure that `get` is put over here.

Then, I basically am just asking the user to enter in their name. I'm using this text box over here telling them to enter in their name, and then we have a submit button. Then, down here in my PHP, I'm basically just printing out the name onto the browser.

```php
echo $_GET["name"];
```

So, if I come over here, I can use this program. I could just like type in my name, Mike, and when I click submit, my name prints out down there on the page. Very simple. But one thing I want to show you guys is when I expand my browser window over here, you'll notice that up here it says `site.php?name=Mike`. Essentially, what happened was when I submitted that form, the value for `name` actually got placed inside of our URL. This is what we would call a URL parameter or a URL variable or a URL value. Basically, what this means is this is just the piece of information that we're giving to PHP.

I could come over here and I could change this to like `Dave`, and now you'll see that the value updates down here. Without having to type in anything — like if I typed in a name up here, Steve, and I click submit — you'll notice that it updates down here and it also updates up here. But if I wanted, I could just bypass this text box altogether and I could pass a value in here like `John`, and now that's going to be the value that this page is getting.

Up until this point in the course, we've always been getting our information through these text boxes, and that's a very common way to do it. A lot of times, you're going to want your user to interact with the website using things like text boxes or buttons. But other times in our PHP programs, you might want to give information to your PHP page without having to make the user do it. In other words, in certain circumstances, there might just be certain values that I want to give in a specific URL, and I don't necessarily want the user to have to enter them. We can use these URL parameters in order to do that.

If I want to add another URL parameter over here, you'll notice that we say essentially the name of the site, then we use this question mark (`?`), and that sort of delineates these two things. Then, over here, I'm basically saying the name of the parameter or the name of the variable and the value that we're giving to it. If I want to add another one, I can just say ampersand (`&`), and now I can do the same thing. Let's say we wanted to pass in like an age. I could say like `age=70`. So, now, in addition to giving this page this `name` value, I'm also giving it this `age` value over here with a value of 70.

```php
echo $_GET["age"];
```

If I was to come over here and I just entered this in, you'll notice that nothing's changing. Even though I added that new parameter up here in the URL, it doesn't really change anything on the page. But inside of our PHP, it's going to change a lot. I could actually access this value that got passed in in the URL. I could come down here and, instead of echoing the name, I could actually echo the age now. So, because we passed in this variable `age`, I'm able to print out what it was. Instead of printing out the name, now when I enter this, it's going to print out the age.

This is a really awesome way for us to build these URLs. One of the reasons that this is so useful is because you could have a web page that has a bunch of values associated with it, and then you could store all of those values in the URL. A user could actually bookmark that page, and they could go back to that page with all of that same information set for the page. This doesn't have to be like someone's name or someone's age; I mean, this could be any information that you want to store on a particular web page. Like I said, because all of it's stored in the URL, users can bookmark that page and they can have all of that information stored.

A lot of websites will do something like this. For example, if I came over here and I did a Google search — so if I just searched for like "dogs" for example — when I hit enter, you'll notice that Google has something similar. I don't know exactly what technology Google's using, but you'll see over here Google has something similar to what we did over there. They have like this ampersand, they have this little value here `aqs=chrome...`, so Google is doing similar things inside the Google URL. There's also information stored just like we had on our URL. This can be kind of useful. Obviously, Google's using this for some complex use case; obviously, we're just passing a name, but the concept is the same. We can store information inside of these URLs.

Now, here's one of the problems with something like this: it's not very secure. All of the information that we pass into this website is basically visible. So, if I was to type in like my name over here and I click submit, the name that got passed in is basically visible and available up here in the URL. In a lot of circumstances, you're going to want it to be visible — like I said, for bookmarking or something else. But in other circumstances, you're not going to want the user to be able to see this information or even be able to modify it. I could just modify this piece of information, and it's going to change what happens on my website.

For a situation like that, we can actually use another form method. You'll notice up here inside of my form, I have this little `method` attribute that says `get`. There's another method called `post` which we can use which will basically do the same thing but in a more secure fashion. In the next tutorial, I'm going to talk to you guys about what that `post` method can do, and we'll just talk about the differences between `get` and `post`. But for now, that's been an explanation of those URL parameters, and those are extremely useful for any information that you just kind of want to be publicly available.

---

## GET vs POST in PHP

In this tutorial, I'm going to talk to you guys about two different ways that we can get information from users. Basically, these are two form methods called `get` and `post`. I'm just going to talk about the difference between the two of them, and we'll kind of look at what they're doing and when you should use `get` and when you should use `post`. Let's go ahead and get started.

Down here, I have a basic program set up. Basically, I have this form, and all it's doing is asking the user for a password. Here, I have this `input`, and it's a `type="password"`, and the `name` is called `password`. Whenever we put `type="password"` over here, this is actually going to give us a text box which is like a password. You'll see over here in this text box, like when I type in it, it sort of blocks it out. That's basically just so nobody can see what you're typing in when you're typing in your password.

```html
<form action="site.php" method="get">
    Password: <input type="password" name="password">
    <input type="submit">
</form>
```

Obviously, we have the submit button, and then down here in the PHP, I'm just echoing out the password so that way we can just see what I enter in.

```php
echo $_GET["password"];
```

If I came over here, I could like enter in a password, and then when I click submit, the password will show up down here. So, I just typed in "wordpass."

I want to talk to you guys now about the different ways that we could get something like a password from the user. Up to this point in this course, whenever we've been building these forms, we've always set this `method` equal to `get`. Basically, when we set this `method` equal to `get`, what's going to happen is the information that the user enters is obviously going to get submitted into PHP and we're going to be able to use it, but that information is also going to get put up in the URL as a URL parameter. A URL parameter is basically just a way that we can pass information into PHP.

When I use this `get` method, you'll see over here when I entered in my password, the password actually showed up up here inside of the URL. If I was to enter in another password — I'll enter another password, click submit — I entered in "banana," and now because I use that `get` method, the password is actually showing up inside of the URL.

Now, I'm sure you can imagine like this is not a good scenario for a password. Certain information that we're passing into our PHP pages is going to be fine to show up there in the URL; it's not going to be a problem. It doesn't really matter with certain pieces of information. But with a password, if your password is actually showing up inside the URL, that is extremely insecure. Also, I could come up here and I could change it. I could change the password to like "orange," and now the password is like updated throughout the entire page.

A piece of information like a password is not something that should be stored up there inside the URL, and it's not something that the user should just be able to change willy-nilly whenever they want in the URL. In a situation like that where we have information that we want to pass between the client and the server more securely, we want to use the `post` method.

Down here, instead of saying `get`, I'm actually just going to say `post`. Just with that one change, this is actually going to update. So, down here, if we're using `post`, if I want to actually be able to print this out, instead of saying `$_GET`, I'm just going to say `$_POST` all in caps.

```html
<form action="site.php" method="post">
```

```php
echo $_POST["password"];
```

`post` is basically just going to do exactly what `get` did except it's going to do it without placing it up in the URL parameter. There's also like a couple other small differences, like when you use `post`, you can actually get potentially more information from the user than when you use `get`. But the main difference is that when we use `post`, it's going to be more secure. That information isn't going to show up inside of the URL.

Over here, if I was just to refresh my page, you'll see when I refresh my page, even though I have `password=orange` up here in the URL, it's not showing up down here anymore. That information, when I put the information up here, it wasn't able to show up. But if I was to enter in a password into this text field, because it's using this `post` method, if I entered in my password and I click submit, now we're going to be able to grab that information securely. You'll notice up here in the URL, there's no information. That information did not show up in the URL; it got passed between the client and the server in a more secure fashion.

That's basically the difference between `get` and `post`. `get` is just kind of like anything goes; anyone can see the information. It's up there in the URL, and in a lot of cases, that's going to be useful. But in a lot of other cases — like in the case of a password, or even like a username, or a credit card number — any type of secure information, you don't want it to show up inside that URL. You want it to be passed more securely back to PHP, and we can use `post` in order to do that.

Like I said, in certain circumstances, `get`'s going to be appropriate. In certain circumstances, `post` is going to be appropriate. But now that you kind of know the difference, you can make that decision for yourself.

This is just a quick note about PHP in general: most of the time, developers are going to prefer to use `post` as opposed to `get` whenever they're getting information from a form just like this. A lot of times, you'll see people using `post` more so than using `get`. `get` is going to be used more with URL parameters. But here's the thing: it's really up to you. It's up to you, the developer, to make the decision as far as what you want to be able to happen when that form gets submitted. But like I said, I think for the most part, people prefer to use `post` over `get` when they're getting information from a form.

---

## Arrays in PHP

In this tutorial, I'm going to talk to you guys about arrays in PHP. An array is basically a container or it's a structure where we can store multiple pieces of information. A lot of times in PHP, we're going to be dealing with all types of data, and one way that we can manage and maintain and keep track of that data is by using something called a variable. Throughout this course, we've been using variables. I've kind of showed you guys how they work, and a variable is great because it can store one single value. So, it's a container where I can store a single data value.

But a lot of times in PHP, we're not just going to want to be able to store one value; we're going to want to be able to store large groups of values. A lot of times, an array is all that we need. A lot of times, we only need to be able to store one value. But if you have like a large list of information, or you need a container where you can store large amounts of information, that's where an array comes in. An array is actually very similar to a variable, but unlike a variable, an array can store more than one piece of information inside of it. An array could have 10 or 20 or 100 or a thousand or even a million values — a million pieces of information inside of it. That's why arrays are really useful. There's a lot of situations where you're going to want to be able to store and keep track of large amounts of information, and you can use arrays to do that.

I'm going to show you guys how we can create an array, how we can use it, and we'll sort of look at the basics. Down here in my PHP tags, I want to create an array. We actually create an array very similar to the way that we create a normal variable. I'm just going to make a dollar sign (`$`), and we're going to give this a name. We want to give it a descriptive name, and the name will basically tell us what type of information is stored inside of this array. I'm going to make an array that's going to store a bunch of names. So, we'll just call it `$friends`. Maybe this could store like a list of a bunch of my friends.

```php
$friends = array("Kevin", "Karen", "Oscar", "Jim");
```

I can say `$friends = array()`; and now inside of these open and close parentheses, I can actually store multiple pieces of information inside of this array. In our case, we're going to store a list of friends' names. I could put like `"Kevin"`, `"Karen"`, `"Oscar"`, and then one more, `"Jim"`. Inside of this array, I've basically typed out all of these different values, and you'll notice that I separated each one of these values with a comma. Over here, I basically am just listing out all these different names, and these are all now elements inside of the `$friends` array. I would say that this over here is an element inside the `$friends` array, this is an element, this is an element — these are all elements inside of this one structure, inside of this one container.

Unlike a variable where I can only store one string, in this array, I can store multiple strings side by side just like that. That's why these arrays are useful. In addition to just storing a string inside of here, I mean, I could store any type of data that I want. Maybe in here I also wanted to throw in like a number; I could throw in like a boolean value. Really, you can put any type of information that you want inside of these arrays; it's not going to matter.

Now that we've actually created this array and we're storing all of this information, the question becomes: how do we access that information? The information is no good if we can't access it. This container is actually storing all these pieces of information, and I'm going to show you guys how we can access them.

Over here, I'm actually just going to `echo` out something. I'm going to show you guys how we can access individual elements inside of this array. One thing I could do is I could just `echo $friends` just like this, and you'll see over here on my browser when I refresh the page, it's just printing out `Array`. It's basically just telling us, "Hey, this is an array; there's a bunch of stuff in here."

But if I wanted to access an individual element — for example, let's say I wanted to access the first element inside of the array, this `Kevin` value — after I type out the name of the variable, I can make an open and closed square bracket, and inside of this open and close square bracket, I want to put in the index of the element that I want to access. All of the elements inside of this array are assigned index positions, and so all I have to do in order to access the specific element is put its index inside of these square brackets.

If I want to access this first element here, I'm going to put a `0` inside of here because the first element in the array is at index position zero. Now, when I run my program over here, you'll see that we're printing out `Kevin`. We're printing out that first name inside of the array.

```php
echo $friends[0];
```

If I wanted to print out the second element, I could just put a `1` here, and this will print out the second one. We should print out `Karen`.

```php
echo $friends[1];
```

If I wanted to print out Oscar over here, I could put a `2` in here, and this will print out `Oscar`.

```php
echo $friends[2];
```

If you haven't caught on, when we're giving index positions to these array elements, we start at zero. We would say that the first element in the array — this `Kevin` — is actually at index position zero. Then, over here, we would say that the second element in the array — `Karen` — is at index position one, and so forth. We're going to start zero, one, this is going to be two, this is going to be three. This is very important. This is how we're going to index these arrays, and if you're familiar with strings in PHP, this is actually the same way that we index strings. We start with zero. That's why I have to use these numbers down here, and that's really how we can access and work with a specific element in the array.

Another thing I could do is I could modify one of the elements in the array. For example, over here, let's say we wanted to modify this element right here where it says `Karen`. All I have to do is just say `$friends[1] = "Dwight"`. Now, when I go down here and I print out `$friends[1]`, the value will have updated. This should give us `Dwight` instead of giving us `Karen`.

```php
$friends[1] = "Dwight";
echo $friends[1];
```

It's also important to note that we can store different data types in these arrays alongside each other. I could put like a `400` here, and this is a number; it's not a string. You'll see that this is still going to work. I'm able to print out 400.

This is really the basics of using arrays in PHP. It's essentially just a structure where we can store multiple pieces of information. Another thing that I can do is I could also add information onto this array. You'll notice over here we have four elements in this array, and it's at index position zero, one, two, three. There's no array element at index position four, but I could actually add an array element if I wanted to. I could come over here and I could say like `$friends[4] = "Angela"`. Now, down here, I could print out `$friends[4]`, and this is going to give us `Angela`.

```php
$friends[4] = "Angela";
echo $friends[4];
```

Essentially, what I did was I added an extra friend onto the end of that list. You can do stuff like that. I mean, I could also make this like a 10, and it would be the same thing. I could add an element at index position 10 in this array, and it's going to be no problem. It's going to be able to handle that just fine.

Now, I want to show you guys one more thing we can do which is actually pretty useful with these arrays. You can figure out how many elements are inside of the array. I'm actually just going to get rid of this, and I'm going to come down here and I'm just going to print out `count($friends)`. This is going to tell me how many elements are inside of this array.

```php
echo count($friends);
```

You'll see over here we're getting `4`. If I wanted, like I said, I could add another element. I could say like `$friends[4] = "Mike"`, and now we should get `5` here instead of `4` because I added another element.

That's kind of the basics of working with arrays. Arrays are extremely useful, and there's going to be tons of situations where you want to use them. You want to make sure that you have a pretty solid understanding of these going forward.

---

## Getting Input from Checkboxes in PHP

In this tutorial, I'm going to show you guys how we can get input from checkboxes in PHP. This is going to be a pretty cool tutorial because not only are we going to learn how to get input from text boxes, but we're also going to see how we can use arrays out in the real world. This is going to be an example where we actually get information from the user, we'll store that information inside of an array, and then we can kind of work with it. This is going to be pretty cool.

Over here in my program, I have just sort of a basic program set up already. Down here, I have a form, and you can see the `action` is `site.php` — that's this file that I'm currently working on — and then over here, the `method` is `post`. Then, down here, we have our submit button. This is a pretty standard form.

```html
<form action="site.php" method="post">
```

Down here in our PHP, I haven't actually written anything yet. What I want to do is I want to show you guys how we can work with checkboxes. A checkbox is basically just a little box where you can check. What we'll actually do is we'll have like a list of checkboxes. We'll have like four or five, and what we're going to do is we're going to allow the user to select their favorite fruits. I'm going to have like a little list of a bunch of fruits, and the user will be able to check which fruits they like, and they'll be able to submit that information to us. It's going to be pretty cool, and it'll just kind of demonstrate how we can use checkboxes and how we can also use arrays.

Over here, right on top of this submit, I'm going to make another `input`. I'm just going to say `<input type="checkbox">`. This is basically going to tell HTML that we want to create a checkbox. Then, over here, I want to give this a `name`. I'm going to say `name="fruits[]"`. Whenever we're trying to get input from multiple checkboxes, we always want to put these square brackets here. Basically, that's going to signify that we're going to store all of these fruits inside of an array. Once they're in the array, it'll be a lot easier for us to work with them and do different things with them.

Finally, I want to put one more attribute down here which is going to be `value`. `value` is essentially going to be the value that this checkbox is going to have associated to it. We're going to have this checkbox be a checkbox for "apples." So, that's going to be our first fruit. If the user checks this checkbox, that means that they like apples because that's the value over here.

```html
Apples: <input type="checkbox" name="fruits[]" value="apples">
<br>
```

I'm just going to put a break over here, and actually I'm going to do one more thing. I'm going to come over here to the left of this input, and I'm just going to type out what it is for. I'll just say "Apples." Now, what I'm going to do is I'm basically going to do this for a bunch of different fruits. I'm going to go ahead and copy this line of code, and I'm basically just going to paste it down here a few times. Why don't we do like three different fruits? We'll do apples, let's do oranges, and let's do pears.

```html
Oranges: <input type="checkbox" name="fruits[]" value="oranges">
<br>
Pears: <input type="checkbox" name="fruits[]" value="pears">
<br>
<input type="submit">
```

Making the checkbox is pretty simple. Again, we just have to specify the type, we have to give it a `name`, and remember, if we want all of these checkboxes to sort of be stored inside of the same array — in other words, if we want the values that the user checks to be stored in the same container in the same array — we have to name it just like this. Finally, we give each of these a `value`.

If I was to refresh my page, you'll see over here that we get all these different checkboxes. What's cool about checkboxes is I can check multiple boxes. I can basically just check and uncheck as many as I want.

Here's the question, though: what I want to do is I want to be able to get the values that the user checks. If the user checks apples and oranges when they click submit, I want to be able to get that information. If they select all three, I want to be able to get that information. Because the user is able to select multiple pieces of information here, we're storing it inside of an array. An array is just a container that can hold multiple pieces of information. That's basically what I was saying down here in this name: I'm saying I want to store all of these values — in other words, I want to store the values that the user checks — inside of this fruits array.

Inside of our PHP now, we can actually get that information. What I can do is I can come down here, and I'm going to create a variable called `$fruits`. I'm going to set this equal to `$_POST["fruits"]`. Remember, I use `post` up here, so I want to use `post` down here. I'm going to make an open and close square bracket, and inside of here, we're just going to type out `fruits`. I'm basically typing out the name that I specified up here, although we're going to leave off the square brackets; we don't need that.

```php
$fruits = $_POST["fruits"];
```

Down here, I now am storing all the fruits that the user checked and submitted inside of this variable. This is an array that's holding all the fruits that the user checked from the checkboxes. I could come down here and why don't we just like echo this out just so we can kind of see what's going on. I'll `echo $fruits[0]`. This is basically going to tell us what the first fruit that was checked is.

```php
echo $fruits[0];
```

Back on our web browser, I'm just going to refresh the page, and now I'm going to go ahead and do this. I'm going to check apples and oranges — I'm checking two of these different boxes. When I click submit, we should be printing out apples because that was the first checkbox that I checked.

Now, when I click submit, you see we're getting apples down here. If I was to come over here and print out `$fruits[1]`, this is going to be the second fruit in the list. Now, if I do the same thing — if I do apples and oranges — we should be printing out oranges because that was the second element that was stored inside of that array.

```php
echo $fruits[1];
```

If I only checked one of these though, since I'm trying to print out the second element in the array, it should be blank. Now, you can see it's blank. If I did like oranges and pears, now we'll be printing out pears.

That's basically how these checkboxes work. I can set up all these different checkboxes, and because I gave them all the same name over here, they're all going to be stored inside of the same array. When I click that submit button, all that information is getting passed back to PHP on the server, and it's basically storing that information inside of an array. Then, I can work with that information and do different things with it. This is a pretty useful thing to do on your websites, and as you can see, it's very simple. We can use that array structure in order to store all of that information.

---

## Associative Arrays in PHP

In this tutorial, I'm going to show you guys how to use associative arrays in PHP. An associative array is a special type of array where not only we can store data values, but we can actually store what are called key-value pairs. Unlike a normal array where I could just store numbers or text or a combination of both, in an associative array, I could store a series of key-value pairs which would allow me to access that information differently.

I'm going to go ahead and show you guys how these work. The easiest way to wrap your mind around it is just to see an example. Let's create an example, and then we're actually going to create a little web application where we can use these associative arrays.

Down here, I'm going to show you guys how we can use these. Let's say that I was writing a website for a school, and for this website, I wanted to be able to keep track of the different students in my class and the grades that they got on a particular test. This is actually a scenario where we could use something called an associative array. In other words, inside of this array, I'm going to be storing two pieces of information: I'm going to be storing the student's name and I'm going to be storing the grade that they got on the test. Those two data values are sort of like linked together, and in an associative array, we could actually represent data like that.

I'm going to create this just like I'd create a normal array. I'm going to make a dollar sign (`$`), and why don't we just call this like `$grades`. I'm going to set this equal to `array()` with an open and close parenthesis. So far, this is exactly like a normal array. The difference is, though, now when I put elements inside of this array, instead of just storing single pieces of information, I'm going to store key-value pairs.

The first thing I want to do is store the student's name. Let's say the student's name is `"Jim"`, and then I want to say `=>` (equal sign, greater than sign), and I'm going to store the grade that Jim got on the test. Let's say that Jim got an `"A+"` on the test. Let's say Jim's really smart.

```php
$grades = array("Jim" => "A+", "Pam" => "B-", "Oscar" => "C+");
```

Unlike a normal element in an array, I'm storing a key — which is the student's name — and then I'm storing a value. In other words, I'm mapping a value to a specific student's name. Over here, I can do the same thing for another student. Let's say we have another student, Pam, and let's say that Pam got a `"B-"` on the test. Now, I'm storing the student and I'm also storing the grade that they got on the test. Why don't we do one more? Let's make another student. You'll notice I'm separating these different students with this comma just like I would normal array elements. Over here, we're just going to say `"Oscar"`, and let's say that Oscar got a `"C+"` on the test.

We have our three students: Jim who got an A+, Pam who got a B-, and Oscar who got a C+. You'll notice I'm storing a key and then I'm mapping it to a particular value. I'm storing the student's name and I'm mapping that name to a particular grade.

What's cool about these associative arrays is when I want to access one of these elements, I could just come down here and I could say `$grades["Jim"]`. This is actually going to tell me what grade Jim got on the test.

```php
echo $grades["Jim"];
```

When I refresh the page over here, we can see over here Jim got an A+. I could do the same thing for Oscar.

```php
echo $grades["Oscar"];
```

Unlike a normal array where we access elements using their index position, in an associative array, we access elements using what's called a key. The key is basically this value over here. We would say that `"Jim"` is a key, `"Pam"` is a key, and `"Oscar"` is a key. Then, over here, we have the values. We have a key and it's mapped to a particular value. When I want to access that value inside the associative array, I just pass in the key.

One thing you do want to keep in mind is that you want all of the keys inside of your associative array to be unique. If I came over here and I made this student also named Jim, well then when I tried to access Jim, it's unclear which one we're referring to. You always want to make sure that these are unique. I have different names for all these keys. The values can be the same, however. I could come over here and have Pam also get an A+ just like Jim, and that's going to be no problem. But you always want to make sure that those keys are unique.

Just like with a normal array, I could also come over here and modify this. I could say like `$grades["Jim"] = "F"`. Let's say now Jim fails the test. Over here, when we print this out, Jim's going to have a new value of F.

```php
$grades["Jim"] = "F";
echo $grades["Jim"];
```

You can essentially do everything you do with a normal array. You could also get how many elements are inside of it. I could say `count($grades)`, and over here, this will tell us how many key mappings we have. We have three.

I want to show you guys how we could use this to build a little website. What I'm going to do is I actually have a form set up over here, and I'm just going to uncomment this. You'll see it's a simple form: it's just `action="site.php"` — that's this file — we're using the `post` method, and then down here we have an input button.

```html
<form action="site.php" method="post">
    <input type="text" name="student">
    <input type="submit">
</form>
```

What I want to do is I want to write a website where the user can enter in a name, and then we will basically print out what grade that user got on the test. I can come over here and I'm just going to make another `input`. I'm going to say `type="text"`. This is just going to be a text box, and I'm going to give this a `name`. Why don't we call this `student`? Essentially, inside of this text box, we're going to be typing in the student's name whose grade we want to figure out.

What I can do is when the user submits — when they click this submit button — I could actually come down here and access that information. What I could do is I could say `echo $grades[$_POST["student"]]`.

```php
echo $grades[$_POST["student"]];
```

Essentially, what I'm doing here is I'm grabbing the value that the user entered inside of that text box, and I'm accessing that element inside of the associative array.

Let's go over here and refresh our page, and you'll see we have our text box. If I typed in like `Jim` for example, when I click submit, this should tell me what grade Jim got on the test. You'll see we get back A+. I could do the same for Pam, and looks like Pam also got an A+ because I changed it. Then, we could do it for Oscar, and Oscar got that C+.

This is basically a way that we could wire up getting user input with an associative array. This is actually really useful. You can see how storing the information like this in an associative array where we have key-value pairs makes it really, really easy for us to access that information in the future.

---

## Functions in PHP

In this tutorial, I'm going to show you guys how to use functions in PHP. A function is basically just a special container where we can put a bunch of code that's designed to perform a specific task. A lot of times when you're writing your PHP code, you're going to have certain code which is going to be naturally grouped together. You're going to have certain code which is naturally just performing some common task. A lot of times in PHP, what we can do is we can take code like that and we can put it inside of its own special container called a function. The cool thing about functions is it allows you to organize all the code on your website, but a function is also going to be able to be reusable. I can basically take some code that performs a specific task, put it inside of a function, and then I can use it in multiple places throughout my program. That is extremely powerful.

In this tutorial, I'm just going to give you guys a basic introduction into functions. We're going to create a function, and we're going to kind of talk about how they work. Down here in my PHP tags, I'm going to go ahead and create a function. Like I said, a function is basically just a container where we can put a bunch of code that's designed to perform a specific task. In this tutorial, I'm actually going to create a function which is going to say hi to the user. The whole purpose of this function is going to be to say hi to the user, and I'll show you guys how we can use this and how we can leverage its power.

When we create a function, the first thing we want to do is just type out the word `function`. This is going to tell PHP that we want to create a function. The next thing we want to do is give this function a name. You basically want to give it a name which is going to describe what it's doing. In our case, we're building a function which is going to say hi to the user, so I'm just going to call this `sayHi`.

```php
function sayHi() {
    echo "Hello User";
}
```

I'm going to make an open and close parentheses, and I'm going to make an open and close curly bracket. What I want to do is I want to go inside of these open and close curly brackets. You'll see in here I'm typing inside of these curly brackets, and any code that you put in between those curly brackets is going to be considered part of the function. Whatever code I want to put in there is technically going to be part of this function.

I'm going to make a very simple function. I'm just going to type out one line of code, and it's just going to say `"Hello User"`. Now, I have one line of code here in my function, but you can have as many lines of code as you want. Functions can hold dozens or hundreds of lines of code; it doesn't really matter.

Now that I created this function, I'm going to go ahead and run my little program here. I'm going to go ahead and refresh my browser, but you'll see when I refresh my browser, nothing happens. Nothing is actually getting printed out. Here's the problem: anytime we put code inside of a function like this, that code is only going to execute when we do something called "calling" the function. For this code to execute, I have to call this function.

I'm going to come down here below the function, and I'm going to call it. The way that we can call a function is just by typing out its name. I can just type out `sayHi()`. Basically, what I'm doing here is I'm telling PHP that I want to execute all of the code inside of this function. When PHP is looking through this file and it comes down here and it sees `sayHi`, it's going to know that it has to jump up over here and execute this code.

```php
sayHi();
```

Now, when I refresh my browser, you'll see that we're printing out "Hello User." The code inside of that function is actually getting executed.

This is obviously a very simple function, and like I said, the whole point is that whenever you have code that's performing a specific task, you can put it inside of a function just like that. But we can take this a step further. Another cool thing we can do with these functions is we can actually give them information. I can give this function information which are called parameters, and then the function can use those parameters — or the information that gets passed in — in order to do different things.

What I could do is I could come over here and let's say that instead of just saying hi to the user, we wanted this to say hi to someone specific. What I can do is I can essentially create a variable up here in these parentheses. I'm just going to say `$name`, and now I can come down here and instead of printing out "User," I'm just going to print out `$name`.

```php
function sayHi($name) {
    echo "Hello $name";
}
```

Essentially, what I did up here is I specified that this function — this `sayHi` function — is going to take in a parameter. It's going to take one value. That means whenever I call this function — for example, if I call it down here — I have to pass it a name. I have to pass it a value. I could go ahead and I could pass it like a name like my name. I can pass it the value `"Mike"`, and now this value is going to get stored inside of this `$name` variable, and it's going to print out "Hello Mike" down here.

```php
sayHi("Mike");
```

Now, when I run my program, you'll see it's printing out "Hello Mike" instead of printing out "Hello User." I could change that depending on what I put in here. If I put like `"Tom"` in here, now it's going to print out "Hello Tom." This function is using the piece of information that I gave it in order to perform its task a little bit differently. That's sort of like what functions are.

Another cool thing we can do with functions is we can actually reuse this code. I can write this code up here one time, and I can execute it as many times as I want inside of my program. For example, I could come down here and I could just copy this and I could paste it a few times, and I can say hi to Tom, I can say hi to Dave, we could also say hi to Oscar. I'm basically saying that I want to call this function three times; I'm passing it three different pieces of information.

```php
sayHi("Tom");
sayHi("Dave");
sayHi("Oscar");
```

I'm just going to put a break tag so we can kind of see this a little bit easier. Now, it's going to print out "Hello Tom," "Hello Dave," and "Hello Oscar." I wrote this code one time — I wrote the code to say hi to the user one single time — and I was able to use it three times throughout my program. That's kind of one of the core concepts with functions: you can write them once and you can use them a bunch of different times. We can actually reuse this code throughout our program.

In addition to just passing in one parameter, I can pass in as many as I want. I can put a comma over here, and let's say I want the user to pass in an age as well. Now, I could say `"Hello $name, you are $age"`.

```php
function sayHi($name, $age) {
    echo "Hello $name, you are $age";
}
```

Down here, I can pass in two parameters now. I could say `"Tom"` is 40, let's say Dave is 13, and Oscar is 80. Now, our program is going to be able to respond to that. You'll see it's saying "Hello Tom, you are 40," "Dave's 13," "Oscar's 80."

```php
sayHi("Tom", 40);
sayHi("Dave", 13);
sayHi("Oscar", 80);
```

We can pass in two or three. I mean, you can pass in as many parameters basically as you want, and then whenever you call the function, you need to pass them in just like that.

That's why functions are useful. Functions are actually extremely useful, and there's a lot of situations in PHP where we're going to want to use them.

---

## Return Statements in PHP Functions

In this tutorial, I'm going to talk to you guys about return statements in PHP functions. One of the cool things about functions in PHP is that they allow us to group similar code together that performs specific tasks. A function is essentially just a container where we can put different lines of code, and then we can reuse that code throughout our programs.

If you've been following along with the course, we kind of looked at the basics of functions in the last tutorial, and one of the things we talked about was how we can give functions information in the form of parameters. I could actually give a function a couple of different pieces of information, and then the function can use that information to perform its task.

In this tutorial, I want to talk to you guys about another cool thing with functions, which is that in addition to us giving functions information in the form of parameters, a function can also give us information back. If I call a function in my program, not only can I give that function information, but that function can also give information back to me. It could tell me how the function went, it could give me a particular piece of information back, it could pass me back an array or a variable — it could do all sorts of stuff.

I'm going to show you guys how we can use returns in PHP functions. What I want to do in this tutorial is I'm actually going to create a function which is going to cube a number. Whenever we cube a number, you're basically taking it to the power of 3. If I was to say like 2 raised to the power of 3, that's the same as `2 * 2 * 2`. This is me cubing a number. What we want to do is we're going to write a function which will cube a number. I could pass a number into it, and it'll go ahead and cube that number for me. It's going to be a pretty simple function, but this will kind of illustrate the point that I'm trying to get across in this tutorial.

Whenever we create a function, we always just want to say `function` like that, and then we're going to give this a name. I'm actually going to go ahead and name this function `cube` because that's what it's doing — it's going to cube a number. I'm going to make an open and close parenthesis and an open and close curly bracket. Inside of these open and close parentheses, what I want to do is I want to specify that this function is going to take one parameter. We're going to allow the user to pass one value into this function, and I'm just going to call it `$num`. This is going to be the number that we want to cube.

```php
function cube($num) {
    return $num * $num * $num;
}
```

The goal of this function is going to be to take this number, cube it, and then return that value back to the user. Not only are we going to cube the number, but we're also going to return the result of cubing that number back to the user. This should be pretty cool.

Now that we have our function set up, I'm going to go ahead and write the code. This is actually going to be a pretty simple function. All we really have to do is just cube `$num`. I can basically just say `$num * $num * $num`. I mean, essentially, by doing this, I'm cubing the number. But here's the problem: I don't just want to cube the number; I want to return the result of cubing the number back to the caller. Whoever calls this function, I want to give this value back to them. In order to do that, we can use a special word in PHP which is called `return`. I can come over here and just type `return`. Basically, what this is going to do is it's going to return the value that's over here back to the caller — back to whoever called this function.

If I was to come down here, I could actually call this function, and it's going to give me a value back. I'm going to go ahead and demonstrate that. I'm actually going to create a variable, and I'm just going to call it `$cubeResult`. I'm going to set it equal to `cube(4)`. I'm calling this `cube` function and I'm going to pass it a number. Why don't we pass it in a 4? We're going to cube 4, and I'm storing the value that gets returned from this `cube` function inside of this variable.

```php
$cubeResult = cube(4);
echo $cubeResult;
```

Essentially, what happens is when I call this `cube` function, it goes off, it executes all this code, and when it sees this `return` keyword, it's basically going to pass this value back down here. When I say `$cubeResult = cube(4)`, the value of cubing 4 is going to get stored inside of this variable.

Let me show you guys that. I'm just going to `echo` out `$cubeResult`. Now, when I run my program, you guys will see I should get 64 back because 64 is 4 cubed — `4 * 4 = 16`, `16 * 4 = 64`.

Essentially, what happened was by using this `return` keyword, I was actually able to get this value. If I got rid of this `return` keyword, you'll see that we don't get anything, and that's because nothing was returned from this function. But when I put the `return` keyword here, then everything works and we're golden.

Actually, what I could do is I could just cut off the middleman and I could just print this out. I'm just going to go ahead and put this in here, and now we're just printing out `cube(4)`. It's going to do the same thing because this is getting a value back when we call that function.

```php
echo cube(4);
```

Essentially, what happens is whenever we put this `return` keyword in there, it's always going to be the last line of the function. Whenever PHP is going through and executing this function, whenever it sees this `return` keyword, it's going to break out of the function.

Let me show you guys. If I was to come down here and say like `echo "Hello"`, you'd think when I call this `cube` function, it'll go over here, it'll return this value, and then it'll print out "Hello." But when I run this program, you'll see that we're not printing out "Hello." This line of code never gets executed. PHP never sees it; it never touches it. That's because whenever I put this `return` keyword in here, this is going to break us out of the function and we're going to go back down here. Whenever I say `return`, that's basically me saying, "Hey, I'm done with this function."

If I was to take this and put this up here above the `return` keyword, now we're going to be fine. Over here, it's still printing out "Hello" because I printed this out before that `return` keyword.

```php
function cube($num) {
    echo "Hello";
    return $num * $num * $num;
}
```

You can return any type of value that you want. You could return numbers like I did over here, you could return a string, you could return an array, you could return an associative array. Basically, you can return any type of information that you want to return using that `return` statement. You could also just return nothing. I could just come over here and just say `return`, and this will still break me out of the function, but it won't return a value. Sometimes people will do that if they just want to kind of break out of a function, but I'd say for the most part, you're going to be returning information back to the caller.

---

## If Statements in PHP

In this tutorial, I'm going to show you guys how to use `if` statements in PHP. An `if` statement is basically a special programming structure which allows our programs to make decisions. By using `if` statements, I can actually allow my program to respond to the different pieces of information in the program and do different things in different situations. `if` statements are extremely useful, and basically, they just make our programs a lot smarter.

I'm going to give you guys a total introduction into `if` statements. We'll look at a basic example, and then later on in the course, we're going to use `if` statements to do a bunch of different stuff.

Over here, I have this little text file open, and one of the cool things about `if` statements is that we actually encounter tons of `if` statements in our everyday lives. I've kind of highlighted a couple that you might see every day. Over here, it says:

> I wake up. If I'm hungry, I eat breakfast.

This is actually an `if` statement, believe it or not. This is the type of thing that we're going to be able to code into our programs. It says "I wake up. If I'm hungry, I eat breakfast." Basically, this is saying that if a certain condition is true, then I'm going to do something. It says "if I'm hungry," and "if I'm hungry" is either true or false — you're either hungry or you're not. So, if I'm hungry, I'm going to eat breakfast. If this condition up here is true, then I'm going to perform this action down here — I'm going to eat breakfast. But if this condition up here is false — in other words, if I'm not hungry — then I'm just going to move on. I'm not going to eat breakfast; I'm just going to kind of move on with my life.

Here's another one down here:

> I look at my phone. If it's about to die, I charge it.

This is another `if` statement. It says "if my phone's about to die," and this is a condition. This is either true or it's false. If it's true — in other words, if my phone is about to die — then I charge it. If it's false, then I just move on.

Finally, there's one more down here:

> I leave my house. If it's cloudy, I bring an umbrella. Otherwise, I bring sunglasses.

Here's a condition. The condition is saying "if it's cloudy." If that's true — if the condition is true — then I'm going to bring an umbrella. Otherwise, though, I'm going to bring sunglasses. You can see this `if` statement is a little bit different than the ones that I showed you up there because we have this little "otherwise." If it's not cloudy — in other words, if this condition up here is false — then we're going to bring sunglasses.

This is essentially as complicated as `if` statements are. It's just we're checking a condition. We're checking to see if something is true like whether or not it's cloudy, or whether or not your phone's about to die, or whether or not you're hungry. We're checking a condition. If that condition's true, we're going to do something, and in some cases, if that condition is false like down here, we could do something else.

I want to show you guys how we can sort of use this type of `if` logic in our programs to help our programs to make decisions. I'm going to go back over here to my `site.php` file, and this is the file that I'm sort of writing all my PHP in. Then, down here in the PHP blocks, I'm actually going to create an `if` statement. I'm going to create a very simple `if` statement just to illustrate how we can do this in PHP.

Down here, the first thing I'm going to do before I create my `if` statement is I'm actually going to create a variable. I'm just going to say `$isMale`, and this variable is going to keep track of whether or not someone is a male. Why don't we just set this equal to `true`? This is a boolean variable; it's storing a boolean value, which means it's storing a `true` or a `false` value.

```php
$isMale = true;
```

Now that I have this boolean variable, what I want to do is I want to write a program that will respond to this. Let's say that inside of my program, if the person's male — in other words, if this variable is true — I want to do something. In order to do that, I can use an `if` statement. I could come down here and I could just say `if(){}`. This is sort of like the general template, the general skeleton of an `if` statement.

Over here in these parentheses, I want to write a condition. If you remember when we were looking at those `if` statements — those real-life `if` statements — I had a bunch of different conditions like "if my phone is charged," "if I'm hungry," or "if it's cloudy outside." I had all those conditions that were either true or false, and that's exactly what I want to put inside of these parentheses. Essentially, I want to put a condition that's going to be either true or false.

In our case, we have this variable up here `$isMale`, and this is a boolean variable, so it's either `true` or `false`. We can actually use this variable as the condition for our `if` statement. I could say `if($isMale)`. Basically, what I'm doing here is I'm checking to see if the person is male. If the person's male, then inside of these curly brackets, I can specify what we want to do. I could just basically `echo "You are male"`.

```php
if ($isMale) {
    echo "You are male";
}
```

This `if` statement is actually going to be able to respond to this variable. If this variable `$isMale` is `true`, then we're going to print out "You are male." But if it's not true, then we're just going to move on, and we're not going to print out "You are male."

Let's go ahead and run this program, and you'll see over here it says "You are male." The value of `$isMale` was true. But if I change this to `false`, now when I run my program, we're not going to be printing out "You are male." We're just going to print out nothing. That's because this line of code — in other words, the line of code that's in between these curly brackets — is only going to get executed when this condition up here inside the parentheses is true.

Down here, I can specify whatever code I want. I mean, I could have 20 or 30 lines of code if I wanted to; I just have one here for simplicity's sake.

Let's say that we want to make this a little bit more complex. Over here, when the person's male, we're able to tell them that. So, if this variable over here is `true`, then we'll execute this line of code. But what about when the variable is `false`? What about when the condition up here is `false`? Let's say that instead of just moving on and printing out nothing, we wanted to tell them that they weren't male. We wanted to print out like "Hey, you're not male."

What I could do is I could come down here and I can use another keyword in PHP which is called `else`. I can say `else{}`. Now, down here, inside of this open and close curly bracket, I can specify code that's going to get executed when this condition up here is `false`. I could actually come down here and I could print out `echo "You are not male"`.

```php
if ($isMale) {
    echo "You are male";
} else {
    echo "You are not male";
}
```

Now, if this variable up here is set to `false` — in other words, if the condition inside of these parentheses is `false` — then we're going to execute this line of code. Let me show you guys that. Since `$isMale` is `false`, now when I refresh my page, our program will respond to that. My program is saying "You are not male." In other words, my program is now smart enough to be able to respond to this variable. If that variable is `true`, my program can respond to it. If it's `false`, my program can also respond to it. That's because I put this variable here in this `if` condition.

That's really the basics of what an `if` statement is. It allows us to respond to different situations. In the situation that the person's male, we're able to respond to that and tell them that they're male. In the situation that they're not male, we can also respond to that. At a core level, that's what an `if` statement is. It's just a way for us to respond to the different information — to the different data — that is inside of our programs.

But really, this is just scratching the surface. I want to show you guys how we can make this even more powerful. What I'm going to do is I'm actually going to create another variable up here. In addition to a variable called `$isMale`, I'm also going to create a variable called `$isTall`. I'm going to go ahead and set this equal to `true`. This is also going to be a boolean variable.

```php
$isMale = true;
$isTall = true;
```

Now, not only am I dealing with one piece of information, but I'm dealing with two pieces of information. Let's see if we can make our `if` statement powerful enough to be able to handle both of these pieces of data. Let's say that when the person was male and when the person was tall, we wanted to do something. If the person was like a tall male, then we wanted to be able to tell them that.

I can actually come down here and I could modify this condition. Instead of just checking to see if they're male, I'm also going to check to see if they're tall. Over here inside of this condition, I can say `if ($isMale && $isTall)`. I'm using what's called the "and" operator, and it's just two ampersands (`&&`). Basically, what this is going to allow me to do is check another condition. In addition to just checking the `$isMale` condition, I could also come over here and I could check to see if they're also tall.

```php
if ($isMale && $isTall) {
    echo "You are a tall male";
} else {
    echo "You are not male";
}
```

Basically, what this is saying is if the person is male and they're tall, then we're going to execute this code down here. But if they're not male or they're not tall, then we're going to go ahead and execute this down here. In order for this condition to be true, they have to be both male and they also have to be tall. Down here, I could say like `"You are a tall male"`. Because if this code gets executed, that means they're both male and tall.

Now, when I run my program, you guys will see because both of these are true, now it's going to tell me that. It's going to say "You are a tall male." But here's the problem: if I came over here and set one of these guys equal to `false` — so if I set `$isTall` equal to `false` — now because both of these guys aren't true — in other words, because one of them is `false` — now this whole thing is going to be `false`, and we're going to come down here and print this out. It's going to say "You are not male."

Obviously, we could change the text for that, but you guys will see what happens. I'm going to refresh the page, and now it says "You are not male." Basically, it executed the code that was down here in this `else` block because one of these guys was `false`. That would do the same thing if both of them were `false`. When I use that `&&` operator, both of these guys have to be `true`.

I also want to show you guys another operator which is called the "or" operator. The `or` operator is just two vertical bars (`||`). It's actually very similar to the `&&` operator; it allows us to check two conditions. But the difference is with the `||` operator, only one of these conditions needs to be true in order for the whole thing to be true. Unlike `&&` where `$isMale` had to be true and `$isTall` had to be true, now only one of these guys has to be true, and we'll still execute this code.

```php
if ($isMale || $isTall) {
    echo "You are a tall male";
} else {
    echo "You are not male";
}
```

You'll see here because `$isMale` is `true`, we're still going to be able to say that "You are a tall male," and you can see it works out just like that. That's sort of the difference between `&&` and `||`. Essentially, it just allows us to check multiple conditions.

I'm actually going to turn this back to `&&`, and let's sort of talk about this `if` statement some more. You'll notice here I'm checking to see if they're male and I'm also checking to see if they're tall. In a situation like that, we can tell them that. We can tell them, "Hey, you're a tall male." But what about the situation where they're male but they're not tall? Let's say that in that situation — in the situation where this condition is `true` and this condition is `false` — I wanted to do something else. Maybe I wanted to print out like "Hey, you are a short male" because they're not tall.

I can actually account for that, and I can use something called an `else if`. An `else if` is basically a way for me to check another condition if this condition up here is `false`. What I could do is I can come down here and I'm just going to type out `else if(){}`.

```php
if ($isMale && $isTall) {
    echo "You are a tall male";
} else if ($isMale && !$isTall) {
    echo "You are a short male";
} else {
    echo "You are not male";
}
```

Basically, what this means is if this condition up here is `false`, then instead of just jumping down here to the `else`, we're going to come back down here to the `else if` and we're going to check another condition. Over here in these parentheses, I can actually specify another condition. Let's say that we want to check to see if the person is male and they're not tall. Instead of checking to see if they're tall, I want to check to see if they're not tall. I can actually come down here and say `$isMale && !$isTall`.

In order to check to see if they're not tall, I can use something called the negation operator. The negation operator will basically take the opposite of the condition that we specify. I could say exclamation point (`!`) just like that, and then I can type out `$isTall`. Because I included this exclamation point here, it's basically going to negate whatever this value is. If that value is `true`, then this exclamation point is going to make it `false`. If that value is `false`, the exclamation point is going to make it `true`. Essentially, we can use this exclamation point to check to see if they're not tall. I would read this `else if` as "is male and not is tall" — so is not tall.

Down here, what we could do is we could actually print out `"You are a short male"`. Now, if I set `$isTall` equal to `false` like I did up here, this `if` statement is actually going to be able to catch that. Now, when I refresh my page, it's telling me "You are a short male." It checked this condition up here, and this condition was `false` because one of these guys was `false`. Then, since this was `false`, it came down here and checked this `else if`, and it checked to see if they were male and if they were not tall. That ended up being `true` because `$isMale` is `true` and `$isTall` is `false`, and so we printed out "You are a short male."

I could do the same exact thing for the other scenario where they're tall but they're not male. I could actually come down here and I'm going to make another `else if`. I'm just going to say `else if(){}`. Now, I have another `else if` here, and I'm going to check another condition. Now, I want to check to see if they're not male and they're tall. I can say `!$isMale && $isTall`. This is going to be `true` when they're not male — in other words, when `$isMale` is equal to `false` — and when `$isTall` is equal to `true`.

```php
if ($isMale && $isTall) {
    echo "You are a tall male";
} else if ($isMale && !$isTall) {
    echo "You are a short male";
} else if (!$isMale && $isTall) {
    echo "You are not male but are tall";
} else {
    echo "You are not male and not tall";
}
```

I'm going to say "You are not male but are tall." I'm basically saying that they're not a male but nonetheless they are tall.

Basically, now we're covering every possible situation. We're covering the situation where they're male and tall, we're covering the situation where they're male and short, we're covering the situation where they're tall but not male, and then finally, down here, this `else` is going to cover the condition where they're not male and not tall. I could say "You are not male and not tall." This `else` is going to get executed when none of these conditions up here is `true`. When none of that is `true`, we'll come down here and we'll execute this `else`.

We actually have an `if` statement that will cover every possible scenario for these two variables. If they're both equal to `true`, it's going to tell us "You're a tall male." If `$isMale` is equal to `false`, our program is going to be able to respond to that, so our program will tell us "You're not male but are tall." If I set `$isTall` equal to `false` and I said `$isMale` equal to `true`, our program once again is going to be smart enough to respond to that. It's going to say "You are a short male." Finally, if I set both of these guys equal to `false`, then our program once again will respond to that, and it's going to say "You are not male and not tall."

Using these `if` statements, my program was able to respond to the different pieces of information that it was given. In this tutorial, I covered a lot of the basics. I covered how to use `if`, how to use `else if`, how to use `else`. We talked about this `&&` operator, we talked about the `||` operator, we talked about the negation operator (`!`). But there's actually a lot more to talk about. In the next tutorial, I'm going to talk about another subject with `if` statements which is called comparisons. Inside of these `if` statements, instead of just using boolean variables like I did over here, I could actually compare different pieces of information. I could compare numbers or strings or different types of information, and I could use those comparisons as the basis for my `if` statement conditions. Stick around for that, and we're going to talk about how we can use comparisons with `if` statements.

---

## Comparisons in If Statements

In this tutorial, I'm going to show you guys how we can use comparisons in `if` statements in PHP. A lot of times when we use `if` statements, one of the things we can do is we can actually compare different information. For example, if I had two pieces of information in my program, I could compare those pieces of information, and depending on the result of that comparison, I could do different things. One of the coolest things about `if` statements is that it allows us to compare and sort of work with all the different pieces of information in our programs.

Down here in my PHP tags, I'm actually going to create a function. What I want to do is I want to create a function which I can pass two numbers, and it'll tell me the maximum of those two numbers. There's actually a function like this already in PHP; it's called the `max` function. I could say `echo max(3, 6)`, and basically what this is going to do is it's going to tell me which number is bigger.

```php
echo max(3, 6);
```

When I refresh my browser over here, it gives me a 6. No matter what numbers I pass in here, this function will always be able to tell me which one is bigger. I want to show you guys how we could actually make a function just like this on our own in PHP. Instead of using this, I could actually write my own.

What I'm going to do is I'm going to create a function. I'm just going to say `function`, and I'm just going to call this `getMax` — I'm not going to use the name `max` just because that other function is already using it, so I don't want to confuse myself. I'm going to say `function getMax($num1, $num2){}`.

That `max` function that we looked at before took two parameters — so two numbers. We're going to take in two parameters. What we want to do is we want to figure out which of these numbers is bigger. I want to figure out if `$num1` is bigger or if `$num2` is bigger, and then I want to return that back to the caller. I want to actually return that piece of information back.

```php
function getMax($num1, $num2) {
    if ($num1 > $num2) {
        return $num1;
    } else {
        return $num2;
    }
}
```

Here's the question: how can we figure out which of these two numbers is bigger? In other words, how can we figure out which one we should return back to the caller? We could actually use an `if` statement. I'm going to go ahead and set up an `if` statement. I'm just going to say `if(){}`. Inside of this parentheses, we need to specify a condition.

If you've been following along with the course, you'll know that in the last tutorial I gave like a full overview of `if` statements, and we were using boolean variables inside of these parentheses. Essentially, what we need to put inside of here is a `true` or a `false` value — we need to put a condition. One of the things I can do with these `if` statements is I can actually compare different values. I could say like `if ($num1 > $num2)`. You might not think that this is a `true` or `false` value, but it actually is. I'm comparing these two values together, and `$num1` is either greater than `$num2` or it's not. It's either `true` or it's `false`. This comparison — `$num1 > $num2` — is either `true` or `false`. `$num1` is either bigger or it's not. This actually gets resolved down to a `true` or a `false` value, and therefore, we can put it inside of these parentheses and use it as a condition.

I can say `if ($num1 > $num2)`. Then, down here, I can do something. I'm actually just going to `return $num1`. Remember, whenever I use this `return` keyword, it breaks me out of the function. Whenever I use this `return` keyword, then we're basically done with the function; we kind of leave the function and we go back to wherever the function was called from. I'm basically just going to return `$num1` back, and that'll be the end of this function.

Otherwise, though, I'm going to say `else`. If this condition isn't `true` — in other words, if `$num1` isn't greater than `$num2` — then I'm just going to `return $num2`.

Believe it or not, this is actually all the code that we need for this `getMax` function. We're getting these two numbers. I'm saying if `$num1` is greater than `$num2`, then I'll return `$num1`, because if this condition's `true`, I know for a fact `$num1` is the biggest. Otherwise, though, we're going to return `$num2`.

Down here below this function, I'm just going to call it. I'm actually just going to go ahead and `echo` out the answer. I'm just going to say `echo getMax(3, 90)`. This one's pretty obvious; we should get 90 back, assuming we wrote that `if` statement correctly.

```php
echo getMax(3, 90);
```

I'm going to refresh the page, and you'll see we're getting 90. Looks like this function worked. Now, I'm going to say let's try `$num1` as the biggest. Let's say the first number we pass in is going to be the biggest. We'll see if we can handle it, and we can. So, we get 300.

```php
echo getMax(300, 90);
```

Looks like our `getMax` function is working, and that's all thanks to this comparison. I compared these two different numbers, and I was able to return the correct answer.

But let's say now that instead of just passing in two numbers, we wanted to make this function a little bit more complex. Let's say we wanted to be able to figure out the maximum of three numbers. In addition to passing in `$num1` and `$num2`, I also wanted to pass in a `$num3`. This actually makes our function a little bit more complex, but nevertheless, we should still be able to figure it out.

Why don't we start over and we'll start fresh with a new `if` statement. I'm going to create a new `if` statement, and now we need to figure out what types of comparisons we need to make in order to figure out which of these numbers is the biggest. What we can do is we can basically check to see if `$num1` is the biggest first. I could check to see if `$num1` is greater than or equal to `$num2` and `$num1` is greater than or equal to `$num3`.

```php
function getMax($num1, $num2, $num3) {
    if ($num1 >= $num2 && $num1 >= $num3) {
        return $num1;
    } else if ($num2 >= $num1 && $num2 >= $num3) {
        return $num2;
    } else {
        return $num3;
    }
}
```

Unlike before when I was just checking to see if it was greater than, now I'm checking to see if it's greater than or equal to. Honestly, we could use either of them here, but I'm going to use greater than or equal to. If this is `true` — in other words, if this whole condition up here is `true` — that means that `$num1` is the biggest, so I can just `return $num1` just like that.

Basically, I'm checking to see if `$num1` is greater than or equal to `$num2` and if it's greater than or equal to `$num3`. But let's say that this isn't `true`. Let's say that `$num1` isn't the biggest. I can actually come down here and I can say `else if`. I basically want to check another condition. If `$num1` is not the biggest, let's check to see if `$num2` is the biggest. I can just say `$num2 >= $num1 && $num2 >= $num3`. Basically, if this condition is `true`, that means that `$num2` is the biggest, because it's bigger than `$num1` and it's bigger than `$num3` — or greater than or equal to. Over here, I can just `return $num2` because that means `$num2` is the biggest.

Finally, we can just make an `else`, and I can say `else { return $num3; }`. This one's a lot easier because if `$num1` is not the biggest and `$num2` is not the biggest, then we're only left with one option, which is `$num3` being the biggest. By process of elimination, we figured out that `$num3` is the biggest.

Now, we have our updated `getMax` function. Let's come down here and we'll test it out. `echo getMax(3, 90, 400)`. Now, this should give us back a 400, hopefully.

```php
echo getMax(3, 90, 400);
```

I'm going to refresh the page, and you'll see we're getting back 400. Even with three inputs, our function was still able to run. Why don't we try to make this one the biggest — the middle one? We should get 900. Let's make the first one the biggest now, and we'll get 3000. Then, we can check to see if it's still going to work if two of them are equal. We'll make this one 3000 as well, and we're still getting 3000.

Looks like our function is working. We tested out all the different possibilities, and we were able to be successful.

Down here, you'll notice that I used these comparison operators, and that's what they're called: comparison operators. Things like greater than or equal to (`>=`), greater than (`>`), less than (`<`), less than or equal to (`<=`). In addition to those, we also have a double equals (`==`) which is going to mean they're equal. This is basically saying if `$num1` is equal to `$num2`. We can also use an exclamation point equals (`!=`) which is going to check "not equals." This is going to be `true` if `$num1` is not equal to `$num2`.

Those are all the different comparison operators that we have. In addition to doing this with numbers, we could also check to see if two strings are equal. I could check to see if one string is equal to another string. You can use basically all the data types inside of these comparisons. But hopefully, that gives you a sort of an idea of how we can use comparisons inside of our programs. Honestly, you're going to be using comparisons all the time with `if` statements, so you want to make sure that you have a firm grasp on how to use them.

---

## Building a Four-Function Calculator in PHP

In this tutorial, I'm going to show you guys how to build a four-function calculator in PHP. If you've been following along with this course, you'll know that in the beginning of the course, we actually created a very basic calculator. The calculator basically just allowed the user to enter in two numbers, we took those numbers, and then we added them together and printed the answer out onto the screen.

In this tutorial, though, I'm going to show you guys how we can build a fully functional calculator which can do not only addition but subtraction, multiplication, and division. We're going to allow the user to decide which operation they want to perform. This is going to be pretty cool, and we'll get to use `if` statements in order to do this.

Down here inside of this program, I have this form that I set up in my HTML, and the `action` is just `site.php` — that's this file — and then the `method` is `post`. Then, I have this submit button.

```html
<form action="site.php" method="post">
```

The first thing that I'm going to want to do if I'm going to build this calculator is I'm going to want to be able to get information from the user. Actually, for this particular calculator, we're looking for three pieces of information: we're looking for the first number, we're looking for the second number, and we're also looking for the operation that they want to perform. Not only do I want to know what two numbers they want to use, but I also want to know if they want to add, subtract, multiply, or divide.

We're going to create input boxes for all of those different things. I'm just going to say `<input type="number" name="num1">`. We're going to use this to get the first number. Then, I'm just going to put a break over here. This is going to allow us to get `num1`. I'll basically just say "First Num:".

```html
First Num: <input type="number" name="num1">
<br>
```

What I'm basically just going to do is copy this and we can use this same template to get the second number. Over here, I'll just make a new line, and we'll paste this down here for the second number. Now, we're able to get the first number and we're able to get the second number. I'm going to change this to `num2`.

```html
Second Num: <input type="number" name="num2">
<br>
```

The last thing we want to do is we want to get the operator. I'm just going to say `op`, and that's going to stand for operator. I'm actually going to create another `input`, and I'm just going to say `type="text"`. We're going to allow the user to type in like a plus sign (`+`), a minus sign (`-`), a multiplication sign (`*`), or a division sign (`/`). Then, over here, I'm just going to say `name="op"` once again for operator.

```html
Operator: <input type="text" name="op">
<br>
<input type="submit">
```

Now, we're able to get information from the user. If you see over here on my web page, that should all work out. We have boxes for each of these different inputs, and then we have our submit button.

Our job now is to get that information. I'm actually going to store it inside of different variables, and then we need to figure out what operation they wanted us to perform. Down here, let's just create a few different variables. I'm going to create a variable, we'll just call it `$num1`, and I'm going to set this equal to whatever the user entered. So, it's going to be `$_POST["num1"]`. I'm going to do the same thing for `$num2`. `$num2 = $_POST["num2"]`. Finally, I'm going to do the same thing for the operator. I'm just going to say `$op = $_POST["op"]`.

```php
$num1 = $_POST["num1"];
$num2 = $_POST["num2"];
$op = $_POST["op"];
```

These two are going to be numbers, and this one is going to be a string of text. What we want to do now is we want to figure out what operation the user wanted to perform. In other words, we have these two numbers, and it doesn't really matter what those are, but we also have this operator. In order to figure out if we need to add the numbers, subtract them, multiply them, etc., we need to figure out what's inside of there — in other words, we need to figure out if it's a plus sign or if it's a minus sign. In order to do that, we can use an `if` statement.

By using an `if` statement, we'll allow our program to respond to this value. Down here, I can just say `if(){}`. The first thing I want to do is check to see if this is a plus sign. I can basically just say `if ($op == "+")`. If the operator is equal to a plus sign, then we can basically just `echo $num1 + $num2`. If it's a plus sign, then we'll just write out the answer.

```php
if ($op == "+") {
    echo $num1 + $num2;
}
```

Then, we can keep checking different things. If that's not the case, then I can say `else if ($op == "-")`. If the operator is equal to a minus sign, then we can just `echo $num1 - $num2`. Because if this condition over here is `true`, that means we want to subtract the numbers.

```php
else if ($op == "-") {
    echo $num1 - $num2;
}
```

I can actually do the same thing for division and multiplication. I'm going to copy this and I'm going to paste it down here because we're basically doing the same thing. I'm just going to say division sign — I'm going to do that forward slash (`/`). Then, I'll paste this one more time for multiplication. Here, it's going to be an asterisk (`*`). Then, down here, we will multiply them.

```php
else if ($op == "/") {
    echo $num1 / $num2;
} else if ($op == "*") {
    echo $num1 * $num2;
}
```

This `if` statement is basically checking if it's a plus sign. If it's not, it's checking if it's a minus sign. Then, it's checking if it's a division sign or a multiplication sign. But there's also one more situation that could occur, and that's when the user entered in an invalid operator. They didn't enter in one of these four up here. We can just say `else`, and then down here, I can just `echo "Invalid Operator"`.

```php
else {
    echo "Invalid Operator";
}
```

That'll cover the case where the user entered in an invalid operator. Basically, this `if` statement is going to allow me to figure out what's inside of the operator variable — in other words, it'll allow me to figure out what the user entered as an operator — and depending on what they entered, I can perform that operation down here.

This should be fully functional. Why don't we refresh the page and we'll go ahead and run this program? You can see down here it's saying "Invalid Operator" — that's basically just because I haven't entered anything yet. If I come up here, I can say First Num, why don't we say this is going to be 10, and why don't we do addition, and then the second number is going to be like 35. Now, when I click submit, it should add those numbers together. It's going to look through that `if` statement, figure out which operator we submitted, and it's going to do the operation for us.

When I click submit, you see we get 35. Why don't we do 30 and we'll multiply 30 by 2? Now, we should get 60, and you can see down here that we do. That's actually working pretty well. Let's do one more. I'm going to say like 45, and let's make the operator like some nonsense like "draft," and then we'll just say 35. This is actually going to be an invalid operator, so our program will recognize that and it will show us.

Down here, we were able to use this `if` statement in order to figure out what the operator was that the user entered, and that is actually pretty awesome. Hopefully, you can see how that works and you can kind of see how something like this could be useful.

I also want to show you guys one more thing, and this isn't directly related to this calculator, but it's a little thing that I think some people might be confused about. Actually, if I came over here into my calculator program and I entered in like a decimal number — so if I entered in something like 4.6 and I click submit — you'll see that we're actually getting this error here, and it says "Please enter a valid value." Actually, let me do it again so we get that. The nearest values are four and five. It didn't actually let me put in here a decimal number. That actually has to do with how HTML works, and it basically just has to do with how this `input` tag works over here. By default, when we say `number`, this is only going to take whole numbers. But we could actually modify that. We could make it so we could use decimal numbers. I could just say over here `step="0.1"`, for example, and now this is going to specify that we can take numbers to this decimal point. We can basically say numbers to the tens place.

```html
<input type="number" step="0.1" name="num1">
```

Now, over here, I should be able to enter in a 4.6 with no problem. I could say like 4.6 + 5.0, and it'll be able to do that math for us. But you'll notice if I tried to do like 4.567, this is going to throw an error again because the step is not that significant. If I said `step="0.001"`, now I'm going to be able to enter in a number just like this. I could say like 4.567 + 9, and now it'll be able to add these numbers together.

That's not necessarily like a PHP limitation; that's more of an HTML limitation. But if you were a little bit confused about that, hopefully that clears it up a little bit. The main point of this tutorial was to kind of show you guys how we could use an `if` statement to figure out what a user inputted into our program.

---

## Switch Statements in PHP

In this tutorial, I'm going to talk to you guys about `switch` statements in PHP. A `switch` statement is basically just a special type of `if` statement which we can use to compare one value to a bunch of different values. There are certain circumstances when we want to use the functionality of an `if` statement, but we want to check a bunch of different cases. In a situation like that, we can use a `switch` statement in order to make it a lot easier.

I'm going to show you guys how to use `switch` statements, and we'll look at an example in this tutorial that will hopefully illustrate it. Over here in my program, I have a basic little program set up. Basically, I have this form over here, and I'm asking the user what their grade was. This is a program where the user can enter in their grade, and it'll basically tell them what they got. The user could enter in a grade that they got on a test, for example, and then down here, I'm storing the grade that they enter inside of this `$grade` variable, and I'm just printing it out onto the screen.

```php
$grade = $_POST["grade"];
echo $grade;
```

It's very simple. Over here, I'll show you guys how it works. Let's say I got an A+ on my test. I could put A+ in here, and then I could click submit, and it'll just print it out down there.

This is a pretty simple program, but we're actually going to make it a little bit more interesting with `switch` statements. Let's say that instead of just printing out the grade that they got, instead, we wanted to tell them how they did. If the user got like an A, then we could basically be like, "Hey, you did really well on this test." Or if the user got a B, we could be like, "Hey, you did all right." Or if they got a C, we could be like, "You could do better next time." And if they got an F, we could tell them that they failed.

In other words, what if we can make our program be able to respond to the grade that the user got? I'm going to show you guys how we can do that really easily with something called a `switch` statement. Like I said, a `switch` statement is very similar to an `if` statement. It's basically another way that we can allow our program to respond to different information. A `switch` statement, though, is used in a situation like this where we want to compare the grade to a bunch of different possible values.

I'm going to show you guys how to do this. I'm just going to come down here and we'll set up the `switch` statement. You're just going to type out `switch(){}`. Now, inside of these parentheses, I want to put a value. What we could actually do is we could put this `$grade` right here. I'm just going to pass in `$grade`. Basically, what this means is that we're going to compare the grade to a bunch of different things, and depending on whether or not it's equal to those things, then we'll do something here or there.

Inside of this `switch` statement, I can create something called a `case`. I just want to type out `case "A":`. Basically, what this means is that in the case that the grade is equal to A, I can come down here and I can actually type out some code. I could just type out like `echo "You did amazing!";`. Then, I'm going to say `break;` right here. I'll explain to you guys what `break` does in a second.

```php
switch ($grade) {
    case "A":
        echo "You did amazing!";
        break;
    case "B":
        echo "You did pretty good.";
        break;
    case "C":
        echo "You did poorly.";
        break;
    case "D":
        echo "You did very bad.";
        break;
    case "F":
        echo "You fail.";
        break;
    default:
        echo "Invalid grade.";
        break;
}
```

Basically, what this is saying is that in the case that `$grade` is equal to an uppercase A, then we're going to type out "You did amazing!" Actually, let's go ahead and try this out. Over here, I'm going to go ahead and type in an A. I'm actually going to refresh the page and I'll put a capital A in here. Now, when I click submit, instead of just printing out capital A, it's going to print out "You did amazing!" It's actually able to respond to the value that I put in there.

If I put like a B in here, for example, and I click submit, it's not printing out anything. That's because I didn't tell it to do anything. But what I could do is I could create another `case` for B. I could come down here and say `case "B":`, and now I can type out `echo "You did pretty good.";`. Once again, I'm going to say `break;` down here.

Now, if I go over to my program and I refresh the page and I was typing in a B, now it's going to tell me "You did pretty good." If I type in capital A, it says "You did amazing!" If I type in a capital B, it says "You did pretty good." It's actually able to respond to the different grade that I got.

What I could do is I could basically create one of these cases for all of the possible grades. Now, I want to explain one more thing, which is this `break` statement. The `break` statement is basically a statement that will break us out of a programming structure. `switch` over here is a programming structure. We're in here in between these open and close curly brackets, and when we put `break` here, it basically will break us out of the `switch` statement.

For example, let's say that the grade was equal to A. This case was `true`, and we came down here and we printed out "You are amazing!" If I didn't put a `break` statement here, then this `switch` statement would keep executing. Even though I figured out that the grade was an A, I would keep looking through all of the other cases. The reason we put a `break` here is because once we figured out that the grade was equal to A, I don't want to check any more cases. So, I'm just going to put a `break` there, and it'll break us out.

Now, you don't need to put the `break` there, but a lot of times people will just because it's more useful. I can create a case for all the possible grades. I could create one for C, D, and F. I went ahead and I created cases for most of the common grades. I have one for A, B, C, D, and F. For each one of these grades, it's basically giving you a different message. If you get a D, it says "You did very bad." If you get a C, it says "You did poorly." If you get an F, it says "You fail." We have cases for all of these possible grades.

Now, if I actually came over here into my program, this thing will be able to respond to a lot of different grades. I'm going to refresh the page, and we'll just click continue. Now, if I typed in like an F, for example, and I click submit, it's going to tell me that "You fail." If I type in a C, it'll say "You did poorly." If I type in an A, it'll say "You did amazing." If I typed in a B, it's going to say "You did pretty good."

There's one problem with this program, though. If I type in a grade like an invalid grade — for example, if I typed in a G right here and I click submit — you'll notice that nothing's getting printed out. No errors are getting thrown; the program is still running, but nothing is actually getting printed out. The problem is that we're not handling that situation.

Over here in this case statement, we don't have a case for every possible input. But if the input isn't one of these valid grades, maybe we could tell the user, "Hey, you entered in an invalid grade." To do that, I could actually come down here and use what's called a `default` statement. I could just type out `default:`, and then down here, I can basically just type out something I want to do. I can just say like `"Invalid grade."`. Essentially, what this is going to do is when none of these cases up here are `true` — in other words, when it's not A, B, C, D, or F — then we're going to go ahead and execute this code, and it's just going to say "Invalid grade."

Now, when I come over here to my program and I type in like an A, it's still going to tell me that I did amazing. But if I typed in a G, now it's going to tell me that I had an invalid grade. That `default` case is actually going to get executed for us.

That's kind of how we can use these `switch` statements. Like I said, a `switch` statement is very similar to an `if` statement. In fact, everything that you can do with a `switch` statement, you could do with an `if` statement. It's just that `switch` statements make it a lot easier for us to do that. `switch` statements are used in a situation where you have one value — like the grade — and you want to compare it to a bunch of different values. `switch` statements are very useful, and there's tons of situations where these will come in handy.

---

## While Loops in PHP

In this tutorial, I'm going to show you guys how to use `while` loops in PHP. A `while` loop is basically just a programming structure which allows us to loop over a specified block of code while a certain condition is true. Basically, loops allow us to just keep repeating something as long as a certain condition is true.

I'm going to show you guys in this tutorial the basics of working with `while` loops. We'll kind of look at what they're doing, how they work, the ins and outs of what they are, and then we'll also look at a couple variations on the `while` loop — specifically something called the `do while` loop. This is going to be a pretty fun tutorial.

Down here in my little PHP tags, I'm going to actually show you guys a `while` loop. Before I do that, though, I'm going to create a variable, and I'm just going to call this `$index` and I'm going to set it equal to 1. This is a very simple variable; I'm just storing a number inside of it. Then, down here, I'm actually going to create a `while` loop. You guys will see how that `$index` variable comes into play in a second.

If I want to create a `while` loop, I can just type out `while(){}`. Like I said, a `while` loop is basically a structure which we can use to loop over a certain block of code while a certain condition is true. There's going to be certain things in PHP that we want to just continuously do, and a `while` loop can allow us to do that.

There's two parts to the `while` loop. The first is called the loop condition, and the second part is called the loop body. The loop condition is a lot like a condition in an `if` statement. If you're familiar with an `if` statement, basically the first thing we need to put in an `if` statement is a condition, and that condition will tell the `if` statement whether or not we should execute the code in between the curly brackets. It's the same for a `while` loop. In a `while` loop, we're going to specify a condition inside of these parentheses, and that condition is going to determine whether or not we should keep executing the code in between the curly brackets.

I'm going to create a very simple condition. I'm just going to say `while ($index <= 5)`. This is basically saying that I'm going to keep looping through this `while` loop as long as the value stored inside of the `$index` variable is less than or equal to 5.

```php
$index = 1;
while ($index <= 5) {
    echo $index;
    echo "<br>";
    $index++;
}
```

Then, down here inside of these curly brackets, I can specify some code that I want to be continually executed over as long as this condition is `true`. I'm basically just going to print out the value of `$index`. I'm just going to print out `$index`, and then I'm also going to print a break statement just so this is a little bit easier to see.

One more thing: underneath this `echo` statement, I also want to increment the `$index` variable. I can just say `$index++`. If you remember, when we say `$index++`, this is the same as saying `$index = $index + 1`. I'm essentially just incrementing this variable by one. Every time we go through this `while` loop, this `$index` variable is going to get incremented. The first time we go through the loop, it'll be equal to 1. The second time, it'll be equal to 2, etc.

I'm going to show you guys exactly how this works. I'm going to come over here and refresh my page, and you'll see we're actually printing out 1, 2, 3, 4, 5. Maybe this is what you expected; maybe it's not what you expected. But let me go ahead and explain why this is happening.

Over here, I create this variable called `$index`, and it's basically just a simple variable storing the value 1. Now, I create my `while` loop. Remember, there's two parts to the `while` loop: we have the loop condition up here, and this basically determines whether or not we should keep looping through the loop, and then down here, we have the loop body.

Whenever we're using a `while` loop, the first thing that PHP is going to do is it's going to check this condition. Before PHP does anything else — before it executes any of this code — it's going to check this condition. It's going to check to see if `$index` is less than or equal to 5. If `$index` is less than or equal to 5, then we're going to go through and we're going to execute all of the code in this loop body.

Over here, we start with `$index` equal to 1. The first time we go through the loop, `$index` is equal to 1, so we're going to be able to pass this condition. This condition is going to be `true`, and then we're going to print out 1. You can see over here we're printing out 1. Then, we're going to increment the `$index` variable. Now, the `$index` variable is going to be equal to 2.

Once we've executed all the code inside of this loop body, we're going to jump all the way back up and we're going to check this condition again. Before we can execute the code inside of the loop body, we have to check the condition. On every single iteration of the loop, we're going to check that condition first. If the condition is `true`, we're going to execute the loop body. Otherwise, we're going to break out of the loop and we'll be done.

The second time, we're going to print out 2. The third time through the loop, we're going to print out 3, 4, and then 5. Every time I go through the loop, I'm continuously incrementing the `$index` variable. Eventually, we're going to get to a point where `$index` is equal to 5. We're going to come down here, we're going to print 5 out, and then 5 is going to get incremented up to 6. Then, we're going to come up here and check the condition, and 6 is not less than or equal to 5. Then, we're going to break out of the `while` loop and we'll be done.

That's the basics of how this `while` loop works. We define a looping condition. As long as that condition's `true`, we're going to go through and execute the code inside of here. It's actually very simple when you think about it, and `while` loops are extremely powerful. There's a lot of stuff that we can do with them.

I do want to point one thing out, and this is kind of like a warning. Sometimes you'll run into a situation which is referred to as an infinite loop. An infinite loop is a situation where the condition up here inside of these parentheses is never going to be `false`. Sometimes you'll run into a situation where you forget to increment something, or you forget to change a specific value, or a value just never changes, and this condition up here just stays `true` forever. Basically, what that means is your loop is just going to keep looping infinitely, and we call that an infinite loop.

Let me demonstrate. If I was to get rid of this line of code right here where it says `$index++` — I'm actually incrementing the `$index` variable there — if I got rid of that, then `$index` is always going to be 1. It's never getting modified. This condition up here is always going to be `true` because `$index` is always going to be equal to 1. Now, if I came over here in my browser and I click the refresh button, you'll notice that it's just a bunch of ones down here. You can see over here I could scroll down infinitely, and it's just going to keep being ones. Basically, what happened is my program is running, and it's just continually printing out ones onto the HTML document. I'm just going to go ahead and terminate this. I clicked that little X up here. You don't want to let a loop like this run because it could slow down your computer significantly. But I just kind of wanted to demonstrate how something like that could mess up your program.

I'm going to add this back in, and now we'll go back to the normal program. Infinite loops happen to everybody, and as you start learning more about `while` loops, I'm sure they'll happen to you. But it's just something to be aware of: if something's not working correctly, it might be because an infinite loop is occurring.

A `while` loop is very simple, and we kind of looked at how they work. I want to talk to you guys about one other type of loop though, and it's actually similar to a `while` loop, and it's called a `do while` loop. In order to illustrate what the `do while` loop does, I'm actually going to show you guys a little example. We're going to do a little experiment.

I'm going to set `$index` up here equal to 6. So, `$index` initially has a value of 6. Now, remember, whenever we're using this `while` loop, the first thing that we do is check the loop condition. Before I go through and I execute all of this code, I always check this condition first, and that is extremely important that we do that. If I set `$index` equal to 6, well, we're never going to be able to execute the code down here because it's not going to pass this condition. The first thing it's going to do is check to see if `$index` is less than or equal to 5, which it's not. We're not going to end up executing any of this code. If I was to run my program now, you'll see that we're not printing anything out. That's because we never ran this `echo` command, so we never printed out the value of `$index`.

There's actually another type of loop, though, which I want to show you called a `do while` loop. I'm actually just going to take this line right here, and I'm going to paste it down here below. I'm pasting it right after this closing curly bracket, and I always want to make sure that I put a semicolon there on the end. Up here in front of this opening curly bracket, I'm going to say `do`.

```php
$index = 6;
do {
    echo $index;
    echo "<br>";
    $index++;
} while ($index <= 5);
```

Essentially, what we have here is a `do while` loop. A `do while` loop is exactly the same as a `while` loop except the order is reversed. Instead of checking the condition first and then executing the loop body, we're going to execute the loop body first and then check the condition. There are certain circumstances where you're not going to want to check the condition first; you're going to want to do something first and then check the condition. That's where `do while` loops can come in handy.

Even though I have `$index` equal to 6 up here and it's technically not going to pass this condition, what you'll see is we're still going to be able to print it out down here. That's because in a `do while` loop, we're executing the code inside of the loop body before we check the condition. Now, when I run my program, you'll see I'm able to print out 6. All this code gets executed, then we check the condition to see if we can execute it again, and since 6 is greater than 5, we just break out of the loop.

That's sort of the difference between `while` loops and `do while` loops. With a `while` loop, we always check that condition first and then execute the loop body. In a `do while` loop, we execute the loop body first and then check the condition. I think probably for the most part, you're going to be encountering `while` loops a lot more than you will `do while` loops. `do while` loops are more in a specific circumstance, but you will find `do while` loops out there in the world. So, if you see them, now you'll know the difference.

---

## For Loops in PHP

In this tutorial, I'm going to talk to you guys about `for` loops in PHP. A `for` loop is a special type of loop which is used in conjunction with an indexing variable. Basically, what's special about `for` loops is that they allow you to keep track of a specific variable as you go through your loop.

If you've been following along with this course in the last tutorial, I showed you guys how you could use `while` loops and `do while` loops. `while` loops and `do while` loops are awesome, but a `while` loop is just a very general type of looping structure. A `while` loop can basically handle any situation where you want to loop over a specific block of code a number of times, and `while` loops are really powerful in that sense. But they're also really general, and there's actually another type of loop in PHP which is called a `for` loop. A `for` loop serves more of a specific purpose.

In a `for` loop, not only can we loop while a certain condition is true, but as we go through our loop, we can keep track of something called an iterating variable. I'm going to kind of show you guys how this works. We'll talk about the difference between a `for` loop and a `while` loop, and we can kind of look at how we can use `for` loops in PHP.

Down here in my program, I basically just have this `while` loop that I was using in the last tutorial. Essentially, what this is doing is it's just looping five times. I have this variable `$index`, I set it equal to 1, and I'm saying `while ($index <= 5)`. We're going to basically print out the value of `$index` and then increment `$index`. Over here, you'll see that when I print this out, we get like 1, 2, 3, 4, 5. I'm basically just printing out numbers one through five.

Actually, this is a very common situation, so I kind of want to point out what's happening here. This variable `$index` is actually keeping track of how many times we've gone through the loop. On the first iteration of this `while` loop, `$index` has a value of 1. On the second iteration of this `while` loop, `$index` has a value of 2. On the third iteration of the loop, `$index` has a value of 3. `$index` is actually keeping track of how many times we've gone through the loop, and `$index` is actually what we would consider an indexing variable or an iterating variable. Basically, this is a variable that's changing every time we go through this loop. Every time I execute the code inside this `while` loop, you'll see that this `$index` variable is actually changing. It's incrementing. We could also decrement it if we want; we could add 5 to it. It's basically just a variable that's changing every time we go through the loop, and these indexing variables can be extremely useful when we're working with loops.

Because this is such a common and sought-after situation, there's actually a special type of loop called a `for` loop which is designed specifically for using an iterating variable like `$index`. I'm going to show you guys how we can use a `for` loop, and we can essentially use a `for` loop to do exactly what this `while` loop is doing.

Down here below this `while` loop, I'm actually going to create a `for` loop. I'm just going to come down here and say `for(){}`. So far, the `while` loop and the `for` loop look pretty similar. The `for` loop has a similar structure: we have this open and close parenthesis and these open and close curly brackets. But there's actually some key differences. The biggest difference is that inside of this `while` loop's parentheses, we're specifying one thing: we're specifying the looping condition. But inside of this `for` loop's parentheses, we're actually going to specify three separate things. The `for` loop's parentheses is going to be a little bit more complex than the `while` loop's parentheses.

The first thing that we want to put inside of this `for` loop's parentheses is going to be a variable initialization. One thing I want you guys to notice up here with this `while` loop is I actually had to create this indexing variable up here. Outside of the `while` loop, I had to create a variable, give it a value, and then I was able to use it inside the loop. In a `for` loop, instead of having to place this outside of the loop, we can actually do it right here in the parentheses. The first thing that we're going to do for this `for` loop is I'm basically going to create a variable. I can just say `$i = 1`. This is going to do the same thing as this `$index` variable up here. I'm just going to call it `$i`, and I'm going to give it a value. I'm going to set it equal to 1. I'm going to put a semicolon right there.

```php
for ($i = 1; $i <= 5; $i++) {
    echo $i;
    echo "<br>";
}
```

The first thing I'm doing inside these parentheses is I'm creating a variable called `$i` and I'm giving it a value of 1, just like I did up here for my `while` loop. The second thing I want to put inside of this parentheses is going to be the looping condition. Over here in the `while` loop, my loop condition is actually right here in these parentheses. That's the second thing that I want to put in the `for` loop's parentheses. I'm putting this semicolon here to separate, and now I'm going to specify the looping condition. I could just say I want to loop while the variable `$i` is less than or equal to 5. This is the same exact condition as I had up here; it's just now we're using this `$i` variable instead of the `$index` variable.

Once again, just like I did over here, I also want to put a semicolon here, and now I want to do one more thing. I'm going to put one more thing over here in this parentheses, and this is going to be essentially just a line of code that I want to execute after every iteration of the loop. You'll notice over here in this `while` loop, every time I go through the loop, I'm incrementing the `$index` variable. Every single time we go through the loop, we add one to that `$index` variable. That's essentially what I want to put over here. This is going to be a line of code that will get executed after every iteration of the loop, and generally, what we're going to be doing is we're going to be modifying this indexing variable in some way. Over here, I'm just going to say `$i++`. Basically, this is going to do the same thing as it does over here. This is going to tell PHP that every time I go through the `for` loop, I want to increment it; I want to add one to it. That's going to be extremely useful.

Now, this `for` loop is actually set up identically to this `while` loop, and all I have to do is I could actually just do this same line of code. I could say `echo $i;` and then a break. These loops, right now, for all intents and purposes, are exactly the same. They're doing exactly the same thing. The `while` loop up here and the `for` loop are equivalent. The difference is, though, this `while` loop takes up one, two, three, four lines of code. This `for` loop really only takes up two lines of code. This `for` loop is essentially doing the same thing as this `while` loop, but it's just way more compact, it's way more streamlined, and it's a lot easier for us to do this.

Once again, over here we have this variable. We're creating our indexing variable just like we did up there. We're specifying our looping condition just like we did up here, and then we're specifying a line of code that we want to execute after every iteration of the loop just like we did over here. I could actually get rid of this `while` loop altogether, and I'm actually just going to run my program, and you'll see we're going to get the same exact output because it's doing the same exact thing. It's just that this `for` loop is way cleaner, way more streamlined, and way more optimized. The benefit and the advantage of using the `for` loop is that we can keep track of this variable. I have now this indexing or this iterating variable that I can modify and do whatever I want with.

Using this `for` loop, I want to actually show you guys how we can loop through the contents of an array. This is actually a very, very common use case for a `for` loop. It'll kind of give you guys an idea of how these `for` loops can be used. I'm actually going to create an array, and I'm just going to call it `$luckyNumbers`. I'm just going to set it equal to `array(4, 8, 15, 16, 23, 42)`. I have a bunch of numbers in here — just six numbers — and I want to show you guys how we can use this `for` loop in order to print out all the numbers in the `$luckyNumbers` array.

```php
$luckyNumbers = array(4, 8, 15, 16, 23, 42);
for ($i = 0; $i < count($luckyNumbers); $i++) {
    echo $luckyNumbers[$i];
    echo "<br>";
}
```

Just to kind of refresh your memory, whenever we have an array, if I wanted to access like a specific element, I could just say `$luckyNumbers[0]`, and that would give me access to this first element. I'm going to show you guys how we can use this `for` loop to print out all the elements in here.

The first thing I want to do is instead of starting `$i` off at 1, I actually want to start `$i` off at 0. That's because array indexes start at 0. The first element in the array is actually at index position 0. The next thing I want to do is modify my looping condition. Right now, it says I want to keep looping as long as `$i` is less than or equal to 5. But really, if I'm going to loop through all the elements in this array and print them out, I want to keep looping as long as `$i` is less than `count($luckyNumbers)`. Basically, this is going to tell me how many elements are inside this `$luckyNumbers` array. This should actually give us a 6 because there's six elements inside of here. Then, just like before, we're going to increment by one.

Now, down here, instead of just printing out `$i`, I actually want to print out `$luckyNumbers[$i]`. I'm printing out `$luckyNumbers` at index position `$i`. I'm going to go ahead and run this, and you guys will see essentially what's happening. I'm going to refresh the program, and you can see we're printing out all of the numbers that were inside of that array.

Essentially, what's happening is the first time that we go through this array, `$i` is equal to 0. The first time, we're actually printing out `$luckyNumbers[0]`. The second time we go through the array, `$i` gets incremented, so `$i` is now equal to 1, so we're printing out `$luckyNumbers[1]`. We're going to keep doing that until we get to the end. Remember, even though there's technically six elements inside of this array, the index position of the last element is actually 5. `$luckyNumbers[5]` is actually this 42. Actually, what we can do is we can get rid of this less than or equals and we could actually just say less than because we don't need to go all the way up to 6; we only need to stop at 5. Now, this is going to do exactly the same thing.

One more time, I'm just going to walk you guys through what we have here. We started `$i` off at 0 because array indexes start at 0. We said `$i < count($luckyNumbers)` because we wanted to loop through all the numbers in the `$luckyNumbers` array. Then, we said `$i++`.

---

## Comments in PHP

In this tutorial, I'm going to talk to you guys about using comments in PHP. A comment is basically just a line of code inside of our PHP file which isn't going to get rendered by PHP. Generally, when we're writing lines of code inside of our PHP files, there are instructions that are meant for the computer to carry out. I can have an instruction down here like `echo`, and that's meant for the computer. I'm telling the computer — I'm telling PHP — to do something. But a lot of times in our programs, there's going to be situations where we want to write out little notes or little reminders for ourselves or for other developers. To do that, we can use something called a comment.

A comment is basically any text inside of our PHP file that's not meant for the computer; it's meant for us humans. We can create a comment pretty simply. All you have to do is just type two forward slashes (`//`) just like this. I can come over here and I'm typing a comment, and you'll notice just in my text editor that this comment is actually colored a little bit different than some of the code that's down here. That's really because this is now a comment. The text that I put after these two forward slashes is no longer an instruction that's meant for the computer. Now, it's basically just plain text that I, as the developer or the programmer, can use and sort of look at.

```php
// This is a comment
```

You can use comments to leave little notes. You could leave like a little "to do" stub here. You could also do other stuff. A lot of times, people will use comments to describe a line of code. I could describe this line of code down here. I could say like `// This line prints out a string`. I'm basically describing what it's doing.

You can also use these comments after a line of code. After here, I could say `// This is another comment`. Anything that comes after these two forward slashes is going to be considered a comment. The thing is, though, these are only going to work on a single line. If I was to come down here and start typing, you'll see now this isn't no longer considered a comment. Only the stuff that's on the same line as these two forward slashes is going to be a comment.

In a lot of situations, you're going to want to have comments that span multiple lines. One thing you can do is just have multiple lines with forward slashes on them. Another thing you can do, though, is use starting and ending comment tags. These are what we would call comment blocks. It's basically just going to be a block where you can put as many comments and as many lines of comments as you want.

```php
/*
This is a comment block.
It can span multiple lines.
*/
```

To make a comment block, you can just type a forward slash and asterisk (`/*`). Now, you'll see after I typed this in, everything down here changed color. Everything basically became a comment. That is, until I make another asterisk and another forward slash (`*/`). Only things that are in between this starting and this ending tag are going to be considered comments. You can see I can write on as many multiple lines as I want like this. Now, this whole thing in between these comment blocks is going to be considered a comment.

That's kind of the basics of working with comments. A comment is extremely open-ended. I mean, it's just anything that's not going to get rendered by the computer. Any text that you want to put in there, any notes, you can write logs in there — you can do whatever you want with a comment. It is completely open-ended.

But I do want to show you guys one thing that a lot of developers will use comments for, and it's actually to do what's called "commenting out" a line of code. A lot of times when you're writing your PHP programs, you might have a line of code which you think is kind of causing trouble. Maybe you have a line and you think that line is breaking your program or something. A lot of times, you're going to want to try to test your programs without those specific lines of code.

Let's say that this line of code down here, I think maybe it's causing problems in my program. One thing I could do is I could just delete it, and then I could come over here and run my program, and that line is no longer getting executed. But here's the problem with that: I have to actually physically delete the line of code. Another thing you can do instead of having to delete the line of code is just comment this out. I could actually just put a comment in front of this, and now this whole thing is a comment. Instead of having to delete the line of code, we're going to get the same result where this line of code doesn't get executed, but without having to delete it. This line of code is no longer going to get rendered by PHP because it's technically a comment, but I don't have to actually physically delete it from the file. That's what we would call "commenting out" a line of code, and that can be really useful.

But like I said, comments are very open-ended. You can do whatever you want with a comment, and you can really just use them to help yourself out.

---

## The Include Statement in PHP

In this tutorial, I want to talk to you guys about using the `include` statement in PHP. The `include` statement basically allows us to include another file inside of our PHP file. I could set up like another PHP file or an HTML file, and then I could use this `include` keyword in order to essentially just use all the code from that other file in my current file. This is a huge topic, and it's extremely useful in PHP. In this tutorial, I'm going to show you guys just a very basic use case. Essentially, we're going to define a header and a footer for our website, and then we're actually going to be able to include that header and footer inside of our PHP file. I'm going to show you guys how we can do this.

Down here, I just have a very simple file set up. It's just my HTML file. Let's say that when I'm creating my website, I want all the pages on my website to have the same header and have the same footer. Imagine that I had like 100 pages on my website, and I wanted all of them to have, like I said, the same header and the same footer. If I wanted to be able to change that header and footer, I wouldn't want to have to go and change it on a hundred different places. What we can actually do in PHP is we could write an HTML file for the header of our website, we could write an HTML file for the footer of our website, and then using PHP, we could include the contents of those files into each one of our web pages.

I'm going to show you guys how we can do this, and it's actually pretty useful. Over here in my little file explorer, I actually created two files. I created this `footer.html` file and this `header.html` file. Now, these are like the world's simplest HTML files. The header is basically just a header one and then we have a horizontal rule. It says "Mike's Website." The footer is again just a horizontal rule and then it says "Thanks for visiting."

```html
<!-- header.html -->
<h1>Mike's Website</h1>
<hr>
```

```html
<!-- footer.html -->
<hr>
<p>Thanks for visiting</p>
```

Obviously, in your own website, you can make the header and the footer as complex as your heart desires. For the purposes of this tutorial, though, I just created some simple headers and footers.

Let's say that those were going to be the headers and the footers for every page in my website. Every single content page that I created on my website, I wanted that to be the header and the footer. What I could do is I could actually come down here in my PHP and I could do something called "including" those files. Essentially, what this will do is it'll go out, grab all the code from those files, and place it here into this PHP file.

Inside these PHP tags, I can just say `include "header.html"`. All I had to do was just say `include "header.html"`. Now, all of a sudden, when I refresh my browser over here, you guys will see that that header is actually going to show up in my website. Now, without having to type out any of the code for the header, without having to do anything, all I had to do was just say `include "header.html"`, and now I have all of the code for the header of my website right here.

```php
include "header.html";
```

Another thing I could do is include the footer. Again, I can just kind of copy this guy, and we'll come down here and now I'm going to `include "footer.html"`. You'll see over here we should get that footer on the website.

```php
include "footer.html";
```

Now, we have the header, the horizontal rule, and then the horizontal rule for the footer, and it says "Thanks for visiting." What I could do now is I could come in here and I could basically create my HTML file. I could write out some text, whatever, maybe I'm writing like an article or something, and that's going to go ahead and show up in between the header and the footer.

This is really useful because what you could do is you could basically just include the header and include the footer on every single PHP file that you make. All the different pages on your website, you can include the header and you can include the footer, and then your header and your footer will automatically show up on all of those files. But what's cool about this is if I wanted to modify the header or the footer, all I have to do is come over here into this file and modify it. Instead of saying "Mike's Website," we could say like "Mike's Cool Website." I updated the header; I made a simple change, and I actually don't have to change any of the code inside of this `site.php` file. I don't have to touch it, and the header is automatically going to update when I refresh my page. You see over here now it says "Mike's Cool Website," but I didn't have to modify any of the code in here.

The point is that if you are including the header on like 100 or 200 pages in your website and you wanted to change it, you only have to change it in one spot, and it will automatically update on all of those other pages in your website. That's why this is so powerful.

What a lot of people will do is they'll break up their website into little reusable components. They'll place the header of their website in its own file, the footer of their website in its own file. Maybe you have like a navigation list or breadcrumbs or something. Essentially, you can place any of those things inside of their own files, and then you'll be able to use all of those different HTML components inside of your websites.

These `include` statements are extremely useful, and there's a lot of circumstances where you guys are going to want to do this. Really, what this does is it makes your website more modular, so you can break your website up into these little components, and then you can just insert them into your different pages using those `include` statements.

But really, this is just scratching the surface of what these `include` statements can do. In the following tutorial, I'm going to talk to you guys some more about what these `include` statements can do, and more specifically, we're going to talk about not just including HTML files but also including PHP files.

---

## Including PHP Files with the Include Statement

In this tutorial, I'm going to show you guys some more things we can do using that `include` statement in PHP. The `include` statement is really awesome because it basically allows us to go out to another file and grab all the information in that file and include it in our own file. In the last tutorial, I showed you guys how we could use `include` in order to go out and grab HTML from all these separate files and we can bring it all together and sort of scaffold out our website. In this tutorial, I'm going to show you guys how we can take that a step further and actually include other PHP files inside of our PHP file. What you'll see is when we include other PHP files, things start to get really awesome.

The first thing I'm going to do is show you guys how we can create a PHP file, and then I'm going to show you how we can actually include it here in our PHP, and I'll show you some cool stuff that we can do with it. Over here, I'm actually going to create a new PHP file. I just have this `site.php` file, and I'm going to come up here and we'll just make a new file, and I'm going to go ahead and call this `article-header.php`. Basically, this is going to be a file which is going to act as like the header for an article. Let's say that we were writing a blog or something, and every blog post was going to have like a specific header. Let's say that we want all of the headers on our website to look the same. I want all the blog headers on the website to sort of have the same look and feel. This is the file where we can kind of define that look and feel.

What I want to do is I'm basically going to design this article header. Let's say that every article on our blog website has like a title, an author, and a word count. I'm actually going to show you guys how we can use variables inside of this PHP file, and then we can actually give those variables values in another PHP file. Just stick with me for a second, and this is going to make sense.

This is going to be our article header. I'm actually just going to make a header two (`<h2>`). What I'm going to do in here is I'm going to make some PHP tags. I'm just going to say `<?php echo $title; ?>`. I'm printing out the value of this `$title` variable, but you'll notice that I didn't actually give this a value. That's actually important, and you'll see later where we can actually give this a value.

```php
<!-- article-header.php -->
<h2><?php echo $title; ?></h2>
<h4><?php echo $author; ?></h4>
<p>Word Count: <?php echo $wordCount; ?></p>
```

In addition to the header two, I'm also going to create a header four (`<h4>`) for the author. In here, again, we're going to put some PHP tags, and this time instead of printing out the `$title`, we're going to print out the `$author`. Finally, down here, we're going to print out the word count. I'm just going to say `"Word Count: "` and again I'm going to put these PHP tags in here, and we're going to `echo $wordCount`.

You'll notice that this is all this file is. I have a header two, I have a header four, and then I just have this word count thing down here. I'm not actually putting any information in here; I'm just printing out the values of variables, but I didn't give any of these variables values yet. I'll show you what we can do. We can actually include this article header file into another PHP file, and inside of that other PHP file, we can give these variables values.

Down in this `site.php` file, I'm going to come down here into my PHP tags, I'm just going to say `include "article-header.php"`.

```php
$title = "This is my first post";
$author = "Mike";
$wordCount = 400;
include "article-header.php";
```

When I include this file, you'll see over here when I refresh my page that we get this little skeleton here. If I actually viewed the page source, you'll see over here in the page source we have this header two, we have this header four, and we have word count. We actually got all of that information from that other file, but these things are all empty, so they don't have any values.

What we can do is inside of this `site.php` file, where we included this article header, we can actually give these variables some values. Up here, above the `include` statement, I'm going to give the `$title` variable a value, I'm going to give the `$author` variable a value, and I'm going to give the `$wordCount` variable a value. I could say `$title = "This is my first post"`. Then, down here, the author is going to be me — it's going to be "Mike". Then, we can also do word count. Over here, we'll say `$wordCount = 400`.

I'm actually assigning these variables values in this PHP file. Then, I'm including this article header. Now, when I refresh my page, you'll see that all of that information gets populated. I basically created like a little template over here in this `article-header.php` file. I was basically like, "Okay, we're going to put the title in here, we're going to put the author in here, and the word count in here." But I didn't give those values. I'm actually letting the pages that include the article header assign those values.

On this `site.php` file, I could give this one title, one author, and another word count. But if I was to create a separate PHP file — if I created like two or three or four more PHP files — when I created different blog posts, I could give those different titles, different authors, and different word counts. Even though I'm including the same file (`article-header.php`), depending on the file that I'm including it from, I can give it different information. That is extremely powerful because we can basically define these little templates over here, and then these templates will get populated with the data that, for example, like this `site.php` file assigns. We can assign a value for title, a value for author, and a value for word count.

One of the other cool things is if I ever wanted to change the way that article header looked and felt, all I have to do is change it over here. I could change this to like an `h1` instead of an `h2`, and I don't have to change anything over here in `site.php`. Everything is still going to work correctly, but the styling will be updated. This is essentially how you can take these `include` statements to the next level. Not only can you include static HTML, but you can also include dynamic PHP, and you can populate the values in that PHP inside of the PHP file that's including it. That's one really useful way that we can use these.

Now, I want to show you guys one more thing we can do. We can actually include PHP files that have variables and functions inside of them. I'm actually just going to get rid of this stuff, and you guys will see over here I have this file called `useful-tools.php`. If I open this up, it's a very simple file. I have a variable over here called `$feetInMile`, and this is basically like how many feet there are in a mile. This might be like some value that I want to keep track of. Then, I also have this function over here called `sayHi`. It takes a `$name` parameter, and it just prints out `"Hello $name"`.

```php
<!-- useful-tools.php -->
$feetInMile = 5280;
function sayHi($name) {
    echo "Hello $name";
}
```

This is a very simple file, but let's say that I wanted to use all the functionality that was in this file. I wanted to use that `sayHi` function, and I wanted to use that `$feetInMile` attribute, but I wanted to use it inside of my `site.php` file. I could actually come down here and I could just say `include "useful-tools.php"`. Now that I included this file, I can use all of that functionality, and I can use that variable.

I could come over here and I could say like `sayHi("Mike")`, and now I'm actually going to be able to use that `sayHi` function. When I refresh the page, it says "Hello Mike." I could also use that variable. I could print out `$feetInMile`, and this is going to go ahead and print that out for me. Over here, we're printing out 5280.

```php
include "useful-tools.php";
sayHi("Mike");
echo $feetInMile;
```

Even though I didn't write this function and I didn't create this variable inside of my `site.php` file — inside of this file over here — I was still able to use that function and that variable because I included this PHP file. A lot of times, what people will do is they'll create a file just like this `useful-tools.php`, and they'll have a bunch of functions in it, or they'll have variables in there, they'll have a bunch of PHP code in there, and this is sort of like its own PHP file. Then, when they want to use all that functionality, they'll just include the file inside of their PHP file, and then they can use those functions or those variables to do whatever they want.

Those are two really powerful ways that you can use this `include` command. Over here with the article header, we basically created this little template, and then we let whoever was including it decide what the title, author, and the word count would be. Then, over here, we defined a function and a variable, and we were able to use that function and that variable just by including this file.

---

## Classes and Objects in PHP

In this tutorial, I'm going to talk to you guys about classes and objects in PHP. A lot of times in PHP, we're going to be dealing with different types of data. In PHP, we have a certain set of data types that we can work with. We can represent things like strings, which are just plain text. We can represent whole numbers like integers and decimal numbers. We can also represent true/false values like booleans. But here's the problem: a lot of times when we're writing our PHP programs, we're not going to be able to represent everything just using like a single string or a single boolean or a single number. There's a lot of real-world entities that can't just be broken down into a single string or a single number.

For example, we could represent something simple like someone's age. I could create an `$age` variable over here and I could set it equal to like 90. Maybe someone's 90 years old. For something simple like someone's age, we can easily represent it with a number. But there's a lot of things in the real world that can't be represented with just a number or a string or a boolean. Essentially, the problem is that we only have these three or four different data types, and so the types of information that we can represent and model in our programs is very limited.

PHP recognizes this problem — the problem that we can't represent everything in the real world just with a single string or number. So, in PHP, we can actually create our own custom data types, and we can do that by creating things called classes. A class is essentially just a specification for a custom data type. Just like we have the string data type, an integer data type, a boolean data type, I could create my own custom data type that would allow me to model something in the real world. A string represents plain text, a number represents a number, but I could create a custom data type to represent something like a phone, or I could represent like a keyboard, or I could represent a water bottle. I could represent anything I could think of in the real world using a class because I'm able to create my own custom data type.

In this tutorial, we are going to create our own class, which like I said is a custom data type, and then we're gonna use that inside of our program. Let's say for the purposes of this tutorial that we're writing a piece of software for a library. Let's say that we want to write some software that will help a library manage all of its books. What we're actually going to do is we're going to create a `Book` class. This `Book` class will basically allow us to represent and model books inside of our PHP program.

I'm going to show you guys how we can create a class. I'm just going to come down here in my PHP tags, and I'm just going to type `class Book {}`.

```php
class Book {
    var $title;
    var $author;
    var $pages;
}
```

A lot of times when we're creating classes, people will use a capital letter. It's not necessary, but that's just kind of like a pretty common convention. Inside of this open and close curly bracket, we can start writing our custom data type. We can start creating our class.

Whenever we create classes in PHP, what we're actually going to do is we're going to take this `Book` and we're going to break it up into a series of attributes. Remember, by default in PHP, we have strings, numbers, and booleans. We can represent all of that information by default. But when we create a new data type, generally what we're going to do is create the new data type based off of those other data types. For example, with this `Book` class, what I want to do is define a series of attributes that represent a book.

What I can do is I can actually start thinking of what different attributes are going to make up a book. Let's try to think of some. I think a good set of attributes would be a title, an author, and a number of pages. Every book has a title, every book has an author, and every book has a number of pages. Inside of this `Book` class, I can basically say that every book should have a title, an author, and a number of pages, and I can do that by defining attributes.

The way I can create attributes is I can just come in here and I can say `var $title;`. A book is also going to have an `$author`, and a book is also going to have a number of pages, so I'm just going to type `$pages`.

Essentially, what I'm doing here is I'm telling PHP that I want to create a new `Book` data type, and this `Book` data type is going to be composed of a title, an author, and pages. Every book inside of our program will have a title, an author, and pages. This class is a specification. It's like a blueprint for creating a book inside of my program.

What I can do now is I can come down here below this class declaration and I can actually create a book inside of my program. I could model a real book in my PHP program. We can create a book in our program much like we would create a variable in our program. I can make this dollar sign (`$`) and I could just call this like `$book1` for example. I'm going to set this equal to `new Book()`. Essentially, what this is doing is it's creating a new `Book` data type and it's storing it inside of this `$book1` variable.

```php
$book1 = new Book();
$book1->title = "Harry Potter";
$book1->author = "J.K. Rowling";
$book1->pages = 400;
```

Up here, we created this `Book` class, and this is basically just a blueprint — it's a template for what a book is inside of our program. Down here, I created an actual book, and this is what we call an object. An object is an instance of a class. Like I said, a class is a blueprint for our book. The `Book` class is basically just defining what a book is, and down here I'm creating an actual book. Because this is an actual book, I can give it its own title, its own author, and its own number of pages.

I could come down here and I could say `$book1->title = "Harry Potter"`. Let's say that this is a Harry Potter book. I could do this for each of the attributes. I could also say `$book1->author = "J.K. Rowling"`. Finally, we can say `$book1->pages = 400`.

Essentially, what I did is I created a book in my program and I gave that book a title, I gave that book an author, and I gave that book a number of pages. What I could do is I could actually come down here and I could print some of this information out. I could `echo $book1->title`, and now this is going to print out the title of `$book1`. We should get "Harry Potter."

```php
echo $book1->title;
```

I could do the same thing for the other attributes. For the author, now we're going to be printing out the author of `$book1`, which is "J.K. Rowling."

Before in my program, before I created that `Book` class, I had no way of representing a book. I had no way of storing or representing or modeling a book inside of my program. But now, since I created this `Book` class, I basically created a template for what a book is. I created a `Book` data type, and now I can use that `Book` data type to create variables. Now, this `$book1` variable is actually storing a `Book` object. An object is just an instance of a book. We created this Harry Potter book.

Actually, why don't we come down here and we'll create another book. I'm actually just going to copy this whole thing and we'll paste this down here. In addition to creating a Harry Potter book, let's say we wanted to create a Lord of the Rings book. I'm actually going to change this to `$book2`. Instead of being called `$book1`, I'm changing this to `$book2`. I can do the same thing: I can say `new Book()`. Now, over here, we're going to change this. This is going to be a Lord of the Rings book, and the author is Tolkien. Let's say the Lord of the Rings has like 700 pages.

```php
$book2 = new Book();
$book2->title = "Lord of the Rings";
$book2->author = "Tolkien";
$book2->pages = 700;
```

Essentially, what I'm doing now is I'm creating a new book, and this time it's a Lord of the Rings book. The author is Tolkien, and it has 700 pages. Here, I have `$book1` — this is a Harry Potter book, the author's J.K. Rowling. Down here, I have `$book2` — this is the Lord of the Rings book. I could do the same thing for `$book2`. I could print out `$book2->author`, and the author of `$book2` is going to be Tolkien.

Just like I can create two strings — I could come down here in my program and I could create like `$string1` and this would be like whatever, and I could create another string like `$string2` and this is going to be whatever — just like I can create two strings in my program, I can also create two books. We basically created a new data type.

It's important to know the difference. Up here, we have a class. A class is basically just a blueprint; it's a specification for what a book is in our program. We're basically defining the new data type. Down here, we're creating what are called objects. An object is an instance of a class. An object is an actual book. We have a book object and it has the title "Harry Potter," the author "J.K. Rowling," and 400 pages. Down here, we have another book object with the title "Lord of the Rings," "Tolkien," and 700 pages. These are both books, but they have different titles, they have different authors, and they have different pages. That is the beauty of classes and objects: we can take something complex like a book and we can represent it inside of our programs.

---

## Constructors in PHP

In this tutorial, I'm going to talk to you guys about constructors in PHP. A constructor is basically just a special function that we can put inside of a class which is going to get called when we create an object of that class. We can actually use these constructors to do a bunch of cool stuff. In this tutorial, I'm going to just give you an introduction into constructors, and then we're actually going to be able to use constructors to give our objects some default information, so it'll make it a lot easier for us to create objects in PHP.

If you're following along with this course in the last tutorial, I talked to you guys about classes and objects, and we created this `Book` class over here. We basically said that the book is going to have a title, an author, and a number of pages. Then, down here, we created two book objects. We have `$book1`, and the title was "Harry Potter," and this was like J.K. Rowling, 400 pages. Then, we created another book object down here, and it was the Lord of the Rings book, and the author was Tolkien, and it had 700 pages.

We created our two book objects and we created our `Book` class, and everything went pretty well. I want to show you guys another thing we can do inside of this class which is use something called a constructor. A constructor, like I said, it's basically a function that's going to get called whenever we create an object of the class. Down here, I'm going to create a constructor, and we'll kind of see what they do.

Basically, all we want to do is just say `function __construct(){}`. It needs to be named `__construct`; if you don't name it exactly like that, then this isn't going to work. So far, this is just a normal function. It looks exactly like any other functions that we've used throughout this course. What I want to show you guys is that whenever we create a new `Book` object like we did down here, this function gets executed.

```php
class Book {
    var $title;
    var $author;
    var $pages;

    function __construct() {
        echo "New book created<br>";
    }
}
```

I'm going to go ahead and just type out `echo "New book created<br>"`. Now, when I go over here and I run this program on the browser, you'll see we're printing out "New book created" two times. Actually, what's happening is we create these two books. Down here, I say `new Book()` and I also say `new Book()` down here. Whenever we say this, like I said, this constructor function gets executed. Over here, the first time we create the book, it says this, and then we create another book and it prints this out.

I want to illustrate this a little bit further just to really kind of instill what's going on. This works just like any normal function. Just like any other function, I could pass it some information. I could say like this function is going to take a parameter called `$name`, and then let's say down here I just want to print out the name that gets passed in. What I could do now down here when I create these new books, I can pass in a name. I can pass in like "Mike" and I could pass in "Tom." I'll show you guys when we run this program now, it's going to print out "Mike" and then it's going to print out "Tom" because those are the two values that are getting passed into the constructor.

```php
class Book {
    var $title;
    var $author;
    var $pages;

    function __construct($name) {
        echo $name . "<br>";
    }
}

$book1 = new Book("Mike");
$book2 = new Book("Tom");
```

Hopefully, you guys see the relationship now. Whenever I say `new Book()` down here, when I say this, it's actually calling that constructor function. That is extremely important, and this is actually really useful. We can use this to do all sorts of stuff in our classes.

I just want to point one thing out. Down here, when we created these books, I created `$book1` and I created `$book2`, but you'll notice how many lines of code it took us to do this. Just to create one book up here, it took me four full lines of code. I had to actually create the object, and then I gave a value to the title, gave a value to the author, and gave a value to the pages. I had to individually say like `$book1->title = "Harry Potter"`, `$book1->author = "J.K. Rowling"`. It was a lot of work for me to create this book object, and I had to do it twice. This was only creating two books. Imagine if we had to create like 20 or 30 of these different books in our program. The amount of lines of code it would take would be ridiculous. This alone has taken up eight lines of code.

I want to show you guys how we can use that constructor function that we just looked at in order to make it a lot easier for us to create these objects. Remember, we can pass information into this constructor. I specified that this would take some parameters, and then we passed parameters in it down here, and everything worked. What we can actually do is we can pass in the book's title, the book's author, and the number of pages of the book into this constructor function. Then, inside this constructor function, we can give those values to the title, the author, and the pages. Essentially, we can do everything we did down here but inside of this constructor.

Let me show you guys how that works. Over here in the constructor, I'm going to specify that I want to take in three parameters. I'm going to take in the first parameter — I'm just going to call it `$aTitle` — and the second parameter I'm going to call it `$aAuthor`, and the third parameter I'm going to call it `$aPages`. You'll notice I'm putting this little lowercase "a" in front of title, author, and pages. You don't have to do that; I'm just doing that because it's going to be easier for us to see what's going on if these have these names like this. But you'll see in a second we can name those whatever we want.

```php
class Book {
    var $title;
    var $author;
    var $pages;

    function __construct($aTitle, $aAuthor, $aPages) {
        $this->title = $aTitle;
        $this->author = $aAuthor;
        $this->pages = $aPages;
    }
}
```

Now that we specify that this needs to take some parameters, what we can actually do is we can take the values that the user passes in and we can assign them to the values for the object. I can basically do exactly what I did down here but just up here in this constructor.

What I want to do is I want to say `$this->title = $aTitle`. `$this` is actually a keyword in PHP, and it's going to refer to the current object. I'll kind of explain this a little bit more in a second. I'm setting the title of the current object equal to the value that got passed in. I'm going to do this for all of these. I'll just say `$this->author = $aAuthor`, and then finally, we'll say `$this->pages = $aPages`.

We basically said `$this->title` is equal to the title that got passed in, `$this->author` is equal to the author that got passed in, and `$this->pages` is equal to the pages that got passed in. I want you guys to notice some similarities. I'm saying `$this->title`, and then down here, I'm saying `$book1->title`. Actually, these are doing the same thing. When I use `$this` keyword, it's basically just referring to the current object that's getting created. Down here, I create the object and then I manually give it a title, an author, and a number of pages. Over here, when the object gets created and this construct function gets called, I'm doing the same thing, but I'm just doing it over here. I can use `$this` keyword in order to do the same thing that I did down here. Instead of saying `$book1`, I just say `$this`. Like I said, `$this` keyword is just a keyword that we can use inside of this constructor function which essentially just means that it's the title of the object that's getting created. Hopefully, that makes sense.

What I can do now is whenever I create a new book, I can pass in all of this information. I can pass in like "Harry Potter," and I can pass in the author "Rowling," and I could pass in the pages like 400. Now, I can get rid of all of this because we're doing all that stuff inside of the constructor.

```php
$book1 = new Book("Harry Potter", "J.K. Rowling", 400);
$book2 = new Book("Lord of the Rings", "Tolkien", 700);
```

Then, I'm going to do the same thing for Lord of the Rings. I put all this stuff in there for Lord of the Rings, and again, I'm going to get rid of this. Now, instead of it taking eight lines of code for us to create these objects, it only takes two lines of code. I'm calling this constructor and I'm passing in the title that I want to give to the object, the author that I want to give to the object, and the number of pages I want to give to the object. Then, up here in the constructor, we're assigning the value of title to the title that got passed in, the value of author to the author they got passed in, etc.

Basically, now we did exactly what we did before, but we just saved ourselves a bunch of time and a bunch of code. I'm going to prove this to you guys. I'm going to come down here and why don't we just `echo $book1->title`. We're going to echo out the title of `$book1`, and we should get "Harry Potter." So, we do. This is working exactly like it worked before; it's just way easier for us to create these objects.

The thing that's cool about this is I could still modify these values. If I wanted to come over here, I could still say like `$book1->title = "Hunger Games"`. I could give this a different value. Now, the `$book1`'s title is going to be updated. Instead of being "Harry Potter," it's going to be "Hunger Games." The whole point of using this constructor is that we can give this information right up front. I don't have to manually set it; I can just do it right away, and the object has some initial information.

That is how constructors can be used. Constructors are extremely useful. A lot of times when people create classes, they'll create constructors for those classes.

---

## Object Functions in PHP

In this tutorial, I'm going to talk to you guys about object functions in PHP. An object function is basically just a function that we can define inside of a class, and then the different objects of that class can use that function. These are super useful, and a lot of times we're going to want to create a bunch of these little object functions that will either tell us information about the current object or modify the current object or do something like that.

I'm going to explain exactly what these are, exactly what they do, and how we can use them. Over here, I created a `Student` class. This is basically just a class that I created, and it's essentially just modeling a student in my program. I'm basically saying that every student has a name, a major, and a GPA. It's pretty simple. Then, down here, I have my constructor function, so I'm able to pass in the name, the major, and the GPA. Then, down here, I assign the name that gets passed in equal to the name of the actual object.

```php
class Student {
    var $name;
    var $major;
    var $gpa;

    function __construct($name, $major, $gpa) {
        $this->name = $name;
        $this->major = $major;
        $this->gpa = $gpa;
    }
}

$student1 = new Student("Jim", "Business", 2.8);
$student2 = new Student("Pam", "Art", 3.6);
```

Then, here down below this class, I created a couple students. I have a variable called `$student1`, and it's storing a `Student` object whose name is Jim, he's a Business major, and he has a 2.8 GPA. Then, down here, we have `$student2`. Her name is Pam, she's an Art major, and she has a GPA of 3.6. These are the two students that we can work with in our program.

So far, hopefully this stuff makes sense. This is essentially what we talked about in the last couple lessons. But in this tutorial, I want to show you guys how we can make object functions. Like I said, an object function is basically just a function that each of these objects could use in order to do specific tasks or find out different information.

What I want to do is I want to write a function which is going to tell me whether or not the current student is on the honor roll. Let's say that we're writing a program for like a college or a university, and we want to be able to easily figure out whether or not a particular student is on the honor roll. Let's say that the rules for the honor roll is like you need a 3.5 or above. What I could do is I could actually create an object function up here inside of this class, and that function will be able to tell me whether or not the particular student has honors.

Let's go ahead and do that, and hopefully as we go through, you'll kind of see what we're doing. Down here below this constructor, I'm going to create a function. I can create this just like I would create any other function. I'm just going to say `function`, and then I'm going to give it a name. I'm basically going to call this `hasHonors()`. This function is going to return a `true` or a `false` value. If the student has honors, then it's going to return `true`. If the student doesn't have honors, then it's going to return `false`.

```php
function hasHonors() {
    if ($this->gpa >= 3.5) {
        return true;
    } else {
        return false;
    }
}
```

I'm going to go ahead and start writing this function. Like I said, the rules for honors is going to be if you have a GPA of 3.5 or above, then we're going to say you have honors. But if you have a GPA lower than 3.5, then you're not going to have honors. You're not going to be on the honor roll.

What I could do is I could just create like a simple `if` statement. I could say `if ($this->gpa >= 3.5)`. I want to check to see if the student's GPA is greater than or equal to 3.5. The way that I can access the current student's GPA is just by saying `$this->gpa`. If it is greater than or equal to 3.5, then down here we can just `return true`. If it's not, though, down here will just `return false`.

Now, here's the thing: whenever we're printing out `true` or `false` values, PHP isn't actually going to be able to print out `false`, and it's not going to be able to print out `true` either. So, instead of passing booleans back here, I'm actually just going to pass a string `"true"` back and a string `"false"` back. But just know that you most likely you'd want to be passing back booleans. For the purposes of this tutorial, though, I'm just going to pass back these strings so it's a little bit easier for us to see what's going on.

Now, what I'm going to do is I'm going to come down here and you'll see I can actually use this new function that we created on both of these objects. I could for example `echo $student1->hasHonors()`. What this is going to do is it's going to go ahead and it's going to call that `hasHonors` function for `$student1`.

```php
echo $student1->hasHonors();
```

When I come over here and I refresh my page, this should say `false`. The reason it says `false` is because `$student1` has a GPA of 2.8. Jim's GPA is a 2.8, so it's not 3.5 or greater, and therefore Jim is going to not have honors. If I came down here, then I changed this to `$student2`, so now this is going to be Pam. Pam is going to have honors, so this should give us back `true`. You can see over here we're getting `true`, and that's because Pam's GPA is 3.6, which means it's above 3.5.

```php
echo $student2->hasHonors();
```

Let's go back over to this function and I want to explain it a little bit more. You'll notice that I wrote this function one time, and I was able to use it on the Pam object and I was also able to use it on the Jim object. That's one of the cool things about these object functions: I can write the function one time, and then all of the instances of the `Student` class can use it. Every student object can use this `hasHonors` function in order to figure out whether or not they have honors.

Here's the thing: you'll notice that when Jim called this `hasHonors` function, we used Jim's GPA in order to figure out whether or not he had honors. When Pam called the `hasHonors` function, we used Pam's GPA 3.6 in order to figure out whether or not Pam had honors. This is actually really significant. When I call this function on the Pam object, when I say `$this->gpa`, that means that we're going to use Pam's GPA. When I call the `hasHonors` function on the Jim object, again, this is going to go ahead and use Jim's GPA. By saying `$this->gpa`, this is always going to refer to the GPA of the object that's calling the function, and that's why these are so powerful.

A lot of times, what people will do is they'll create like a bunch of these little functions inside of their class. You can see like this `hasHonors` function comes in handy a lot because this is essentially specifying the qualifications for honors. If I wanted, I could make the qualifications for honors be a 2.5, and now technically Jim's going to qualify for honors. Or I could make it a 4.5 or a 4.0 or something like that. In addition to a `hasHonors` function, I'm sure we could think of a bunch of other functions that we might want to use on a particular student.

Hopefully, that makes sense. Really, what you want to do is whenever you create a class in PHP, you always want to think about what are the different functions — the different object functions — that you can include inside of that class.

---

## Getters and Setters in PHP

In this tutorial, I'm going to talk to you guys about getters and setters in PHP. Getters and setters are basically special functions that we can create inside of our PHP classes which allow us to control the access that people have to the attributes of those classes. I understand that that definition might not make any sense, but in this video, I'm going to show you exactly why getters and setters are useful and how we can use them in our classes.

First, let me just show you guys what I have down here. I created a class called `Movie`, and this class has a title and it has a rating. So, it has two attributes: `$title` and `$rating`. Then, down here, I just created a constructor, so we can pass in a title and a rating, and then those values get assigned to the object attributes. Then, down here, right below the class, I created a movie object. It's just called `$avengers`, and it's just the Avengers movie, and it's rated PG-13. Pretty simple. Basically, we're just creating a movie inside of our program.

```php
class Movie {
    var $title;
    var $rating;

    function __construct($title, $rating) {
        $this->title = $title;
        $this->rating = $rating;
    }
}

$avengers = new Movie("Avengers", "PG-13");
echo $avengers->rating;
```

This is pretty cool, and then down here I was printing out the Avengers rating just to kind of prove that everything works.

I want to talk to you guys about one potential problem that we might run into with this `Movie` class. Let's say that we're designing a program that is going to be able to work with and store a bunch of different movies. One of the things about a movie is that every movie has a rating. This movie is PG-13. Some other movies are like G, R, PG, NR. There's a bunch of these different ratings that we can give to these movies.

Now, here's the thing: there's really only like a certain number of valid ratings for a movie. We have like G, PG, PG-13, R, and NR. NR would be like not rated. I mean, for the most part, these are all of the valid ratings that we can give to a movie. Maybe there's some other ones, but let's just say that these are the only valid ratings that we could give to a movie.

Well, here's the problem with this `Movie` class: over here, I could actually give this an invalid rating. I could come over here and I could give this a rating of like "dog" — some random word — and now when we print out the rating, you'll see we're printing out "dog." I was able to give this movie a rating that wasn't one of the valid ratings.

If you're just creating like a simple `Movie` class, you might not care about that. But if you're designing like a real application that's going to be able to store and work with movies, you might want to limit the ratings that these movies can have. You might not want this movie to be able to have a rating of "dog." You might want it to only be able to be one of these valid ratings over here.

Often to this point, we haven't really talked about how we can control what values can be stored inside of these object attributes, but we're going to talk about that right now. I'm basically going to show you guys how we can make it so the user can't give the rating a value other than G, PG, PG-13, R, or NR. We're basically going to tighten down this class and make it so the rating can only have a certain number of values.

In order to do this, we're actually going to have to do a couple different things. I'm going to change this back to PG-13. The first thing that we're going to have to do is we're going to have to modify this rating attribute. Up here in my program, you'll notice I'm creating my rating attribute. I'm just saying `var $rating`. So, right now, down here in my program, I'm able to access the rating. I can print it out, I can modify it if I wanted to. I could basically do whatever I wanted to it.

But the first step in controlling what ratings can get put in here is going to be to cut off access to this rating attribute. I basically want to make it so I can't print out the rating attribute, so I can't modify the rating attribute, so I can't do anything to it. For example, like right now, I could come over here and say `$avengers->rating = "dog"`. There's nothing stopping me from doing this, and over here it's the same thing — it's "dog."

What I want to do is make it so I can no longer do that. What we can do is we can come up here and we can make this a `private` attribute. This brings me to the first point that I want to talk to you guys about in this tutorial, which are called visibility modifiers. A visibility modifier is basically a keyword that's going to tell PHP what code is able to access and use different attributes in our programs.

You'll notice over here that I have this `public` keyword right here. What this `public` keyword means is that this attribute is visible to any other code in my PHP program. When I say `public` over here, it means I can come down here, I can give this rating a value, and I can print out that value onto the screen. `public` is essentially just like it's open to everybody. Everybody can access it, everybody can modify it, everybody can do whatever they want to it.

Previously in this course, we were using this keyword `var`, and I intentionally use this keyword there just because I didn't want to talk about these visibility modifiers until this tutorial. `var` basically does the same thing. `var` and `public` for the most part are kind of interchangeable. Generally, though, in modern-day PHP, you're going to be seeing people use this `public` keyword. Again, I wanted to introduce that in this tutorial, so that's why we were using `var` in the previous tutorials.

But whenever I say `public` and then specify the attribute inside of a class, it basically means that this attribute is open to the world — it's open to everybody. But what we want to do with this `$rating` attribute is we want to tighten it up. We want to make it so that nobody can access it outside of this `Movie` class.

What I could do is I could come over here and I could give this a different visibility modifier called `private`. I could say `private $rating`. Basically, what this means is that any code outside of this `Movie` class — in other words, any code outside of these open and closed curly brackets — isn't going to be able to access the rating directly. Down here, we're not going to be able to set the rating like this, and we're not going to be able to print it out.

```php
class Movie {
    var $title;
    private $rating;

    function __construct($title, $rating) {
        $this->title = $title;
        $this->rating = $rating;
    }
}
```

If I came over here and I refreshed my program, you'll see we're getting this fatal error. It says "Cannot access private property Movie::$rating." Basically, it's telling us like, "Hey, that movie's rating is private, so you can't access it anymore." Like I said, when we set something as `private`, it means that only code inside of the class that it's declared is able to use it. For example, down here, we're able to set the rating just fine. We have no problems doing that, and it's because this code is inside the `Movie` class. But any code that's outside the `Movie` class isn't going to be able to mess with this `$rating` attribute.

That's the first step in order to make it so we can only set specific ratings on this movie. The second step is going to be creating something called a getter and a setter. Getters and setters are special functions that we can write inside of our classes which will allow the user to set the attribute — so it'll allow the user to essentially do something like this — and it'll allow the user to get the attribute — essentially do something like this.

Because `$rating` is `private`, I can't set it directly anymore, and I can't get it directly anymore down here to print it out. What we can do is we can actually come up here and we can create some functions. I'm going to come up here and create a function, and I'm just going to call this `getRating()`. What this is going to do is it's basically just going to `return $this->rating`. Whenever somebody calls this `getRating` function, it's basically going to give them the rating.

```php
function getRating() {
    return $this->rating;
}
```

Down here, I'm actually just going to get rid of this line of code. If I wanted to get the rating and print it out, instead of saying `$avengers->rating` — remember, this is throwing an error; we can't do this — what I can do, though, is I can say `$avengers->getRating()`, and now I should be able to get the rating even though the rating is `private`. You can see now we're able to get PG-13. I can get the rating using this `getRating` function.

I can also create a `setRating` function. I can come down here say `function setRating($rating)`. This `setRating` function is actually going to take one parameter — one argument — up here I'm just going to call this `$rating`. We're going to allow the user to pass in a rating into here. Then, down here, what I can do is I can say `$this->rating = $rating`. I'm setting the rating for this object equal to the rating that got passed in. Basically, this will allow me to update the rating.

```php
function setRating($rating) {
    $this->rating = $rating;
}
```

With this `setRating` function, I could come down here and I could say like `$avengers->setRating("dog")`. I could technically give this any rating that I wanted. Basically, what this is doing is it's allowing us to set the rating and get the rating even though the rating itself is `private`. Up here, `$rating` is `private`; we're not able to access it outside the class. But by using this `getRating` function and this `setRating` function, I can both get it and set it.

Now that we have these set up, we can actually start enforcing some rules. Like I said, the goal is to make it so we can't do this — so we can't set the rating equal to something that's not G, PG, PG-13, R, or NR. That is the overall goal of this tutorial.

What I can do is inside of this `setRating` function, I can actually enforce that rule. Over here, instead of just saying `$this->rating = $rating`, I'm going to get rid of this, and instead, I'm going to put an `if` statement in here. I'm going to check to see if the rating that they passed in is one of the valid ratings that we specified down here. If it is, then I'll let them set the rating. But if it's not, then we can do something else.

I'm basically going to create an `if` statement, and inside of this `if` statement parentheses, I basically want to check to see if the rating that they passed in is one of the valid ratings. There's a couple of different ways that we could check this. I'm just going to go ahead and use a bunch of `or` statements. I'm basically going to say `if ($rating == "G" || $rating == "PG" || $rating == "PG-13" || $rating == "R" || $rating == "NR")`. If it's equal to one of these ratings — in other words, if it's a valid rating — then down here, we can basically just say `$this->rating = $rating`. The reason I'm doing this is because if it passes this `if` statement condition, that means it's one of the valid ratings. We can just go ahead and set it. That means that they passed in a valid rating and we're good to go.

```php
function setRating($rating) {
    if ($rating == "G" || $rating == "PG" || $rating == "PG-13" || $rating == "R" || $rating == "NR") {
        $this->rating = $rating;
    } else {
        $this->rating = "NR";
    }
}
```

Otherwise, though, I'm going to create an `else` block over here. If they didn't enter in a valid rating, why don't we just say `$this->rating = "NR"`? Why don't we just pass it in `NR`? Let's say if they try to enter in a rating of like "dog" or some other nonsense, then we're basically just going to say the movie's not rated because they didn't give us a valid rating.

The whole point is that now if I want to set the rating to something like "dog," it has to go through this `setRating` function. When it goes through that `setRating` function, we have this `if` statement which is going to filter out all of the invalid ratings and set them equal to `NR`. Now, essentially, what's happening is when I run this program, even though I passed in "dog" over here, now when I print out the rating, it's going to be `NR`. That's because I passed in an invalid rating; it didn't make it through that `if` statement, and it just got set to `NR`. But if I set a valid rating — like if I set this equal to `R` — now it's going to be fine with that. It's basically just going to be able to print out `R` because that's a valid rating.

That's basically how that setter is going to work. There's actually one more thing that we have to do. There's one problem with this program the way it is, and it's this constructor. The way that we have the program written, I could come over here and I could still set this equal to "dog" by passing it into the constructor. You'll see over here it's still able to be set to "dog." The last thing that we can do is just come up here to this constructor and, instead of saying `$this->rating = $rating`, we can just say `$this->setRating($rating)`.

```php
function __construct($title, $rating) {
    $this->title = $title;
    $this->setRating($rating);
}
```

Now, every place where this `$rating` gets set is going through this `setRating` function. Now, we're not going to be able to get away with putting "dog" inside of the constructor. Now, it's going to be set to not rated like that.

This attribute is officially locked down. We officially cannot give a movie an invalid rating. It's impossible for me to do that. I cannot give a movie a rating other than NR, R, PG-13, PG, or G. Even if I try to — even if I come over here and pass it into the constructor, or I come down here and I say like `$avengers->setRating()` and I pass in some nonsense string — that's not going to work.

The way that I was able to do that was I made this attribute `private`. I set `$rating` equal to `private`. I created a getter function and I created a setter function. The getter function basically just returns the rating. The setter function has this `if` statement which is going to filter out any bad ratings for us and just set them equal to `NR`. Finally, up here in the constructor, I called that `setRating` function.

That is basically how we can use getters and setters. One important takeaway from this tutorial was `public` and `private`. Again, before in the tutorial, I was just using this `var` keyword, and again, I was just using that because I wanted to explain `public` and `private` in this tutorial and I didn't want you guys to get confused. But for the most part, people are only going to be using `public` and `private`; you won't see people using `var` too much, although you can use it. Remember, `public` means that the attribute is open to anybody — any program anywhere. `private`, though, means that only code inside the `Movie` class is going to be able to access this attribute.

---

## Inheritance in PHP

In this tutorial, I'm going to talk to you guys about inheritance in PHP. Inheritance is basically where a class can inherit all of the functionality — all the attributes — from another class in PHP. This is actually a really useful situation, and the best way to kind of wrap your head around inheritance is just to see an example. I'm going to show you guys an example of what this is, how it works, and then hopefully you can understand basically what's going on.

Down here in my program, I've created a class called `Chef`. This is basically just like modeling a chef in my program, and this is a very simple class. The chef can do three things: the chef can make chicken, so we have this `makeChicken()` function; the chef can make salad, we have this `makeSalad()` function; and the chef can also make a special dish. Basically, all these functions do is like when the chef makes chicken, it just prints out "The chef makes chicken," or when the chef makes a salad, it prints out "The chef makes salad." For the special dish, it's "barbecue ribs."

```php
class Chef {
    function makeChicken() {
        echo "The chef makes chicken<br>";
    }
    function makeSalad() {
        echo "The chef makes salad<br>";
    }
    function makeSpecialDish() {
        echo "The chef makes barbecue ribs<br>";
    }
}
```

Down here, outside of the class, I created a chef, and I told the chef to make some chicken. Now, over here in my web browser, you see when I refresh the page, it just says "The chef makes chicken."

This is a pretty basic program. We have our class, it has a bunch of functions in it, we created an object, and we told the object to make chicken. But let's say that I'm looking at my program and I'm thinking to myself, "Hmm, I want another chef in my program." In addition to having this `Chef` class over here, let's say that I wanted to create another chef alongside of it. Let's say in addition to just having like a generic chef up here, I also wanted to have an Italian chef — like a more specialized type of chef.

Well, I could just create another class. I can just come over here and say `class ItalianChef {}`. Again, I'm going to do the same thing: I'm going to make an open and closed curly bracket. Down here, in the `ItalianChef` class, I could write some functions or some attributes or whatever. But let's say that in our program, we wanted the Italian chef to be able to do everything that the normal chef could do, plus a bunch of other stuff. Just like this normal chef, the Italian chef can also make chicken, make salad, and make a special dish. The Italian chef can do everything that the normal chef can do, and let's say the Italian chef can also do some other stuff as well.

This is a situation where we can use something called inheritance. Inheritance is basically where I could have my `ItalianChef` inherit all of the functionality from the normal `Chef`. I could just come over here and say `class ItalianChef extends Chef`. Basically, what this means now is the `ItalianChef` is going to be able to use all the same functions as the normal `Chef`.

```php
class ItalianChef extends Chef {
    function makePasta() {
        echo "The Italian chef makes pasta<br>";
    }
}
```

I could actually come down here, and in addition to just creating a normal chef, I'm also going to create an Italian chef. I'm just going to paste this, and I'm going to change this to `$italianChef = new ItalianChef();`. In addition to this normal chef up here, I also created an Italian chef. It's a new Italian chef, and I'm telling this Italian chef to make chicken.

Here's the thing: up here in my `ItalianChef` class, I didn't actually define a `makeChicken` method. Like, nowhere in here does it say `makeChicken`. It's just not in here. But what I did was I extended all the functionality from the `Chef` class, and the `Chef` class over here has a `makeChicken` function. So, because the chef has a `makeChicken` function and I'm inheriting all the functionality from the `Chef` class, my Italian chef is going to be able to make chicken no problem.

```php
$chef = new Chef();
$chef->makeChicken();

$italianChef = new ItalianChef();
$italianChef->makeChicken();
```

Now, when I run my program, you'll see it says "The chef makes chicken" — this is that normal chef — and down here the Italian chef is also making chicken. Without having to write out the `makeChicken` function down here, I was still able to use it because of inheritance. That's why inheritance is so cool.

But here's the thing: this Italian chef, if it only has the functionality of the `Chef` class, there's no purpose for it. Over here, we could actually create another function. I'm going to call this `makePasta()`. Let's say in addition to making chicken, salad, and special dish, the Italian chef can also make a mean bowl of pasta.

```php
$italianChef->makePasta();
```

Down here, we could just do basically what we did before. I'm just going to `echo "The Italian chef makes pasta<br>"`. Now, down here, the Italian chef could make pasta. But here's the thing: this normal chef isn't going to be able to make pasta. I couldn't come over here and say `$chef->makePasta()` — this is actually going to throw an error. That's because the `Chef` doesn't have a `makePasta` method. Only the `ItalianChef` is capable of making pasta, because only the `ItalianChef` has that function.

Over here, now, when I refresh the page, you can see the Italian chef is making pasta. Anytime we have two classes like the `Chef` and the `ItalianChef` where the `ItalianChef` can do everything the `Chef` can do plus some other stuff, we want to use inheritance, and this can be extremely powerful.

I want to show you guys one more thing that we can do with this, though, and it's called overriding a function. Down here, I'm going to have both of these guys print out "make a special dish." So, both chefs are going to go ahead and make a special dish, and you'll see that both of them are going to make "barbecue ribs." The special dish is "barbecue ribs," and then the Italian chef also makes "barbecue ribs."

```php
$chef->makeSpecialDish();
$italianChef->makeSpecialDish();
```

But let's say that the Italian chef doesn't want to make "barbecue ribs." The normal chef's special dish is "barbecue ribs," and that's awesome, but let's say that we want the Italian chef to have a different special dish. I can actually do something called overriding a function. Basically, down here, I could override the `makeSpecialDish` function that I inherited from the `Chef` class. It's actually really easy. All I have to do is just come down here and I can just say `function makeSpecialDish()`. You'll notice I'm using the same name as the function that was up here in the `Chef` class, and then over here, I can basically just put my own thing. I could just say like `echo "The Italian chef makes chicken parm"`. Maybe that's the chef's special dish.

```php
class ItalianChef extends Chef {
    function makePasta() {
        echo "The Italian chef makes pasta<br>";
    }
    function makeSpecialDish() {
        echo "The Italian chef makes chicken parm<br>";
    }
}
```

Now, when I come down here and I say `$chef->makeSpecialDish()` and `$italianChef->makeSpecialDish()`, they're both going to be making different special dishes. Now, the Italian chef makes "chicken parm," and the normal chef makes "barbecue ribs." That's what we would call overriding a function. Basically, we're overriding the `makeSpecialDish` function that we got from the `Chef` when we used inheritance, and that can come in handy all the time.

That's sort of the basics of inheritance and really the basics of using this `extends` keyword. As your PHP programs get more complex and as you start using more and more complex classes, using something like inheritance can become very useful. Hopefully, all that makes sense, and hopefully, now you guys have a solid understanding of what inheritance is.
