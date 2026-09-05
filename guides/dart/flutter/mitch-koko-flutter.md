# By Mitch Koko

Hey, what's up! Welcome to the Flutter beginner course. My name is Mitch, and I'm going to be teaching complete beginners with no coding experience at all on how to create beautiful apps with Flutter.

The reason I made this course is because this is something I wish I had when I first started getting into Flutter app development. And this ain't a joke, but this can pretty much replace a computer science degree because I'm going to teach you assuming you have no coding experience at all. I put myself in lots of student debts so you don't have to.

Now, you don't need any programming experience, but one thing you do need is that I ask you to have Flutter installed on your computer and you know how to open up a new Flutter project. If you can do that, then I'll take care of the rest.

So we're going to start from the very beginning with the basics of programming fundamentals, and then everything in Flutter is a `widget`, so I'll teach you the essential widgets every developer needs to know. Then we're going to look at navigation and how to navigate around to different screens. Then we're going to look at the difference between `StatelessWidget` and `StatefulWidget`. And then a really important concept is user input, and then I'll show you how to put this all together and create a functional to-do app. And I'll also show you how you can save the data in the phone's local storage. And then we're going to finish off with an e-commerce type app that has a very beautiful UI and the necessary functionality like adding items to the cart and things like that. So that's the plan for this course.

Now, some general tips before we start. The first thing is, remember you have the entire internet at your fingertips. So if you come across something you don't understand, the act of formulating the question and searching for the answer is how we learn. And the second thing is, what's more important than taking this course is for you to actually just sit down in front of a computer and code. There are many little nuances that are difficult to learn just by reading or just by watching someone else do it. So make sure that you put in some time and some hours into learning this.

Cool, so that's all the housekeeping stuff out of the way. I'm ready if you are, so let's start from the very beginning.

So I've opened up a brand new Flutter project and you should just get this demo counter up. Now I'm just going to delete everything below the `main` function so I can teach you how to do this from scratch.

So with any code base, everything always starts off from this `main` function:

```dart
void main() {
  runApp(MyApp());
}
```

And you can see we're just running our app. So let's just create our app real quick.

Now in Flutter, there's two types of widgets we can create: a `StatelessWidget` and a `StatefulWidget`. I'm going to just go with the `StatelessWidget` for now. I'll explain more about the difference between the two later on.

So the first thing you always need to do is just to return a `MaterialApp`:

```dart
class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: Scaffold(),
    );
  }
}
```

This will just be the basis for everything. So if you save this, it'll just be a dark screen because it's got nothing in it. And in the `home` we're going to just specify a `Scaffold`. So this will just be a blank app and it would be the basis for everything else that we create.

One thing is you can see that debug banner which is there just to show that we're still developing the app. Now I don't like to see that banner, so I'm just going to set it to be `false`:

```dart
return MaterialApp(
  debugShowCheckedModeBanner: false,
  home: Scaffold(),
);
```

Yep, so we just have a nice clean app. And the other thing is you see these blue squiggles is because they want us to put a `const` tag, but don't worry too much about that. I'll explain that a bit later on.

Now before we look at any app development, the first thing that we should do is to look at the programming fundamentals. So I'm going to teach this as if it's for people that have no coding experience at all, and I'm just going to get you up to speed on all of the basic concepts that we need to code.

So the very first idea is a variable. We can store different types of information into variables. Now the sort of main variables I'm going to show you here:

The first one is a `String`. Now a `String` is just a string of characters, which in other words just means text. So we can say like:

```dart
String myName = "Mitch Koko";
```

And the next important variable is an `int`, which is a whole number, say like an age:

```dart
int age = 27;
```

And then you've got `double`, which is for numbers that have a decimal point. Right, so for example like:

```dart
double pi = 3.14159;
```

And then the last essential variable we need to know is a `bool`, and `bool` just means if it's a `true` or `false` value, so it's just one or the other. So for example:

```dart
bool isBeginner = true;
```

So these are the main variables that you'll need to know. There are other variables that you will pick up along the way, but I think these four are the most important ones.

And so now that we have information stored in different variables, we can now look at some basic operators. The first thing is just the basic math operators. Now if you know any level of math, this should be sort of familiar for you. So I'm just going to run through them anyway.

We've got the `+` (plus), the `-` (minus), we've got the `*` (multiply), `/` (divide), and also `%` (remainder).

So if I just go through these, let's say for example:

- `1 + 1` we know is `2`
- `4 - 1` we know is `3`
- `2 * 3` is `6`
- `9 / 4` gives us `2.25`
- `9 % 4` gives us a remainder of `1`

So these five basic math operators are pretty much all you need to know. So we've got the add, subtract, multiply, divide, and the remainder.

Cool, so by the way, if you want to test any of this out, so I told you everything starts off at the `main` function, we could just go and do a quick `print` here. Say for example:

```dart
void main() {
  print("hi there");
  print(1 + 5); // 6
  print(9 % 4); // 1
}
```

And if you bring up your console and you restart this, you can see it'll just print in our console "hi there". So we can always use some little `print` statements just to see what's going on.

But now we have the basic math operators down, the next thing we need to know is the comparison operators. For these ones we have:

- `==` (equals) - checks if the two values are the same or not. So `5 == 5` is definitely `true`.
- `!=` (not equal to) - represented by the exclamation mark. So `2 != 3` is `true`.
- `>` (greater than) - `3 > 2` is `true`.
- `<` (less than) - `2 < 3` is `true`.
- `>=` (greater than or equal to)
- `<=` (less than or equal to)

So hopefully you're following on so far. So if I just come back to my `main` function and just play around with it a little bit:

```dart
void main() {
  print(9 == 9); // true
  print(9 != 9); // false
}
```

Which brings us to the last type of operators, which is the logical operators. For this one, the first one is just the `&&` (and) operator. So `&&` returns `true` if both sides are `true`. So for example, we could say:

```dart
bool isBeginner = true;
int age = 27;

print(isBeginner && age < 18); // false
```

We had some variables at the top that we created from the beginning. So we can see that `isBeginner` we are `true` and the age I'm 27 years old. So `isBeginner` is `true` but `age < 18` is `false`. So this one should be returning `false` because for this to be `true` we need both sides to be `true`.

Now there are situations where you might want to use an `||` (or) operator. And for this one, it's only `true` if at least one of the sides are `true`:

```dart
print(isBeginner || age < 18); // true
```

We know that the left-hand side here is `true` but the right-hand side is `false`, but since one of them at least is `true`, then this will return `true` overall.

And then the last thing which we kind of talked about before is the `!` (not) operator. So this one just returns the opposite value:

```dart
print(!isBeginner); // false
```

Cool, so if I try this again now, since we have our variables in this `StatelessWidget`, let's go down to this `build` method and we can just try to print some things here. So we looked at some variables, we looked at the basic operators that we need to manipulate this information, and so just to sum up just to make sure we're on the same page: every code base starts off in the `main` function, we're running our app, and this will build the widget down here.

So let's continue this on. Now let me teach you about some control flow. So that's for right now at the top, let's call this "Programming Fundamentals" and now we're looking at the control flow. So control flow is how we're going to tell the computer how to get things done.

So for example, the very first one that anyone needs to learn about is the `if` statement. The way it works is if a certain condition is `true`, then let's do something. So for example:

```dart
if (age >= 18) {
  print("You are an adult");
}
```

Let's try this out. You can see yep, if I restart this, our age is definitely above 18, so yeah we are an adult.

Now the next thing is we can have an `if-else` statement. So just check for a standing condition and then we can have all of the other cases:

```dart
if (age >= 18) {
  print("You are an adult");
} else {
  print("You are not an adult");
}
```

So this will just account for all the other situations. Just to show you here, if I say like I'm five years old, then it'll just go through the control flow and tell me that I'm not an adult. Cool, let's change that back to 27.

So we looked at `if`, we looked at `if-else`, and one more thing is an `else-if`. So what this does is it just checks for another condition. Right, so the example I can give for this one is:

```dart
if (age < 13) {
  print("You can only watch G-rated movies");
} else if (age < 18) {
  print("You can watch G-rated and also PG-13 rated movies");
} else {
  print("You can watch G, PG-13, and also R-rated movies");
}
```

So this will just go in order and check the first condition. Okay, so if I don't qualify for that first section, then it'll go on to the next condition and so on. And then at the very end of all of this, you can have another `else` just to get the remaining cases. Right, so if none of those conditions are `true`, then at the very end you can watch G, PG-13, and also R-rated movies.

So `if`, `else`, and `else-if` - these are the fundamental control flows for any programming language. So you're going to be using this a lot.

Now sometimes you might be using it too much. So for example, let's say we have a grade like a school grade of `'B'` and I just want to know by checking the grade how well the student is doing. Right, so we could definitely use an `if` statement here:

```dart
String grade = 'B';

if (grade == 'A') {
  print("Excellent");
} else if (grade == 'B') {
  print("Good");
} else if (grade == 'C') {
  print("Fair");
}
```

Now if you find yourself using too many `if` statements like this, it might be a better idea to use a `switch` statement. Just to show you, if I was to do the exact same thing but with a `switch` statement:

```dart
switch (grade) {
  case 'A':
    print("Excellent");
    break;
  case 'B':
    print("Good");
    break;
  case 'C':
    print("Fair");
    break;
  default:
    print("Invalid grade");
}
```

So these two blocks of code do the exact same thing, but if you have a lot of cases, then it might be better just to use a `switch` statement instead of an `if` statement. Right, so yep, this is the general structure for a `switch` statement.

Awesome, which brings us to loops. Now just to sort of illustrate the need for loops, I like to think of an example. So I want you to imagine you have a box of 10 colored crayons and you want to draw a circle with each one. One way we could do it is we can say "draw a circle with the first crayon, then draw a circle with the second crayon, and then the third, and so on." Right, but instead of giving the instruction like this, it's much easier for us to just say "for each crayon in the box, draw a circle." So this is what a loop is going to be used for.

The very first type of loop is called a `for` loop. And so if I was to just show you here, the requirements for a `for` loop is we have to have an initialization, we need to have a condition, and also an iteration. Which sounds complicated, but if I just show you as a quick example here:

```dart
for (int i = 0; i <= 5; i++) {
  print(i);
}
```

For my initialization, I'm going to start with `i` being `0`. So most of the time we just use an `int` for this and you can pick any letter, but I'm just going to pick `i`. And let's say okay, starting at zero and as long as `i` is less than or equal to `5`, then keep incrementing and going through the `i`. So `int i = 0` is our initialization, `i <= 5` is our condition, and then `i++` is our iteration.

Which I guess I haven't really explained that `++` what that is. So coming back to our basic operators, let's add it on here. So `++` just means incrementing by one. It just means I'm going to add one to myself. And similarly, `--` means we're going to decrease by one. So these are kind of nice short-hand ways to do it. So for example, `5++` is just `6`, `5--` is just `4`. So that's what that's doing.

Right, so that's our iteration, we're just going to keep increasing `i` by one. So if I just show you like what this is actually doing, if I print out the `i`, right, let's see what happens. So I'm just gonna restart this and you can see starting from zero it'll keep incrementing by one until we get to our condition which is being less than or equal to five. Right, so it would just go through the loop and print `i` equals `0`, `1`, `2`, `3`, `4`, `5`. So if I make the condition say `8`, then it's going to print it eight times.

Cool, so that's how you use a `for` loop on a very basic level. Now one couple keywords that's going to be helpful is you can actually say something like this:

```dart
for (int i = 0; i <= 8; i++) {
  if (i == 6) {
    break;
  }
  print(i);
}
```

We can say if `i` is equal to say `6`, then let's `break` out of this loop. And so if I just run this again, what happens is it's going to start at zero and it's going to go through until 8, but let's see what actually happened. So we went `0`, `1`, `2`, `3`, `4`, `5` and then it just stopped. And the reason why it stopped is because we have this little check here saying if `i` is equal to `6` then `break` out of the loop, and so it'll just stop the loop entirely.

Now similar to `break` which just breaks out of the loop, we can also have a `continue` keyword. And what `continue` does is:

```dart
for (int i = 0; i <= 8; i++) {
  if (i == 6) {
    continue;
  }
  print(i);
}
```

If I just show you the behavior, first of all starting from our zero going to eight, it'll print everything but it just skips six. Right, so that's our condition here, so if `i` is equal to `6`, then just `continue` and skip this current iteration. And that's what `continue` is saying.

Cool, so using these you can actually do a lot of things. Now I'm going to teach you one more type of loop which is a `while` loop, which actually looks simpler. So in a `for` loop you have to specify the number of times to loop, so that condition. But sometimes if you don't know how many times to loop, then you can use a `while` loop which basically just keeps looping until that condition is met.

Okay, so for example, right, let's say I've got an `int` saying `countdown` being `5`:

```dart
int countdown = 5;

while (countdown > 0) {
  print(countdown);
  countdown--;
}
```

So this will keep going down until we reach basically zero. Right, so if I print this out, starting from `5`, `4`, `3`, `2`, `1` and then it just stops. Right, so you can also do loops in this way as well.

Maybe I should make this look a little nicer, let's put some lines here just so that our notes look pretty good.

But yeah, let me teach you about functions. So we just looked at some cool blocks of code that gets stuff done. Now we can organize these blocks of code into functions so that we can reuse them easily later on.

So I'm going to create a method here. By the way, functions and methods they are the same thing. And just to remind everyone, this `main` function is a function, it's a method. So the whole app starts off by running that `main` method.

And so let's create a very basic one. So I'm just going to say `void greet()` and let's just say a message here saying "Hello Mitch":

```dart
void greet() {
  print("Hello Mitch");
}
```

So when this widget gets built, let's call that `greet` method:

```dart
@override
Widget build(BuildContext context) {
  greet();
  return MaterialApp(...);
}
```

And then you can see it will just print it out. And by the way, the word `void`, what that means is `void` means that the function returns nothing. Shortly I'm gonna show you some functions that do return something, but this one for now, when it says `void`, all it does is it just executes whatever's in that function. So I'll show you in just a second a function that actually has a return type. But for now, let's keep it simple and just do `void`.

So we have this very basic function saying `greet`. Now I'm going to show you how we can have functions that have some parameters. And so what that means is, okay, let's say we have another `greet` function here and in this bracket we can accept a parameter. And so the parameter I want to accept is a `String` called a `name`. Right, and by the way we should make sure the function is called something else like `greetPerson`.

```dart
void greetPerson(String name) {
  print("Hello $name");
}
```

Cool, so then we can say:

```dart
greetPerson("Steve");
```

And if I just restart this, then there we go, it's just saying "Hello Steve". Cool, now just by looking at this, we can see maybe we might need to add like a comma and a space. Yeah, that looks a bit better.

But yeah, this is the idea of having some parameters. It's also called arguments. And so you can have many of these parameters as necessary. So maybe you can also ask for an `age`. Right, then if you're asking for another parameter:

```dart
void greetPerson(String name, int age) {
  print("Hello $name, you are $age years old");
}
```

You can see there's going to be a red squiggle that says "two positional arguments are expected but only one found." Okay, so we can just say:

```dart
greetPerson("Steve", 27);
```

So that's how we work with parameters.

And now let's look at a function with a return type. So I showed you and explained earlier that the word `void` means that the function is not returning anything. So now I'll show you a function that does return something. So instead of using the word `void`, I'm going to call this method as a type `int`. And a very basic function here that we can illustrate as an example is an `add` function:

```dart
int add(int a, int b) {
  int sum = a + b;
  return sum;
}
```

So I'm going to say I want two `int`s as the parameters, `int a`, `int b`, and I want to return the sum of these two integers. So let's store `a + b` into another variable called `sum`. And you can see that the function has a red squiggle here, right, because the `void` function from earlier all it's doing is just executing the code inside, whereas our `add` function currently it's got an `int` as a return type. Right, so what that means is we have to `return` something. Right, that's what it's saying here, we have to return an `int`. So you have to say `return` and then just return the `sum`.

Okay, so how do we actually use this in practice?

```dart
int mySum = add(3, 5);
print(mySum); // 8
```

The way we kind of write this right now is doing nothing because it's calling the function but we're not storing this sum anywhere. So because it's returning a certain value, right, we can just print this value straight away like `8`, but it might be a better idea in these sort of situations to store that sum somewhere. So I could say `int mySum` and call that `add` function `3` and `5`, and then we can just `print(mySum)`.

So the main point I want to illustrate here is that this function `add` actually returns a value, right, and we can store it in our `int` called `mySum`. Right, this is different from the `void` where the `void` just executes the code inside but it doesn't return anything.

Awesome, so now that we've gone through most of the basic programming fundamentals, I want to just show you some of the important data structures to be able to store our variables in a nice way.

The very first type of data structure is a `List`. So we can have like a list of numbers:

```dart
List<int> numbers = [1, 2, 3];
```

And just to sort of connect this back to some of the earlier concepts that we learned, I'm going to create a quick method here called `printNumbers` and I'm going to show you how we can use a `for` loop to go through these numbers:

```dart
void printNumbers() {
  for (int i = 0; i < numbers.length; i++) {
    print(numbers[i]);
  }
}
```

Remember before in a `for` loop, starting at the initialization of `i` being zero, we next need a condition. Right, and so instead of specifying an actual number, I'm just going to say `numbers.length`. So just however long that list is, we're going to go through it and let's just print the numbers for each of them.

So if I come to my method down here and I just print numbers and I restart this, you can see it's going to print `1`, `2`, `3`, right, everything in that list.

And just some notes here: the way you can access the information in a list like this is through the index. So in order it starts off as zero. So for example like `numbers[0]` will return that first number, `numbers[1]` will give you `2`, `numbers[2]` will give you `3`. And so that's what I'm doing here in my `for` loop. We're just going through each of the numbers and then the letter `i` is becoming `0`, `1`, `2` and kind of iterating through until we print them all out. That's useful.

Now that's pretty smart at sort of knowing what type we give it, like we just said `List` and we didn't specify what type of variables this list should hold. But you can manually specify it if you want, which is a good idea in a lot of situations. So we can say like `List<int>` and this list can only hold integers. For example, you can also have like a list that only holds `String`s. Right, so for example we can say a list of strings that contains names:

```dart
List<String> names = ["Mitch", "Sharon", "Vince"];
```

And we can do the same thing here. So we can say `printNumbers`, we can have another method say `printNames` and just go through the length of names and print me out all the names. So yep, this is useful for all types of information.

Cool, so that was just a list. And just to make this a little bit clearer just so that you know the idea very clearly, I'm just going to change these to names so that you can see where the numbers are going.

Cool, so that's how a list works. The next one I want to show you is called a `Set`, which is very similar to a list. By the way, a `List` is an ordered collection of elements and you can have duplicates, whereas a `Set` is an unordered collection of unique elements. So it has no duplicates. So we can have a `Set` of strings and have some unique names:

```dart
Set<String> uniqueNames = {"Mitch", "Sharon", "Vince"};
```

And this will make sure that there's no duplicates and it's just a set of unique values.

And then the last important data structure I want to show you is called a `Map`. So this one stores key-value pairs. And so what that means is, let's say I'm going to create a map called a `user`:

```dart
Map<String, dynamic> user = {
  "name": "Mitch Koko",
  "age": 27,
  "height": 180
};
```

We can create a user and say like okay, the `name` is "Mitch Koko", `age` is `27`, you can even have like more fields here like `height` is `180`. And so you can have like a list of information kind of as a key-value pair. You're going to see this a lot throughout your app development career.

And by the way, the way to sort of access the information in a map is similar to how you access it in a list. So we could say like:

```dart
print(user["name"]); // Mitch Koko
print(user["age"]); // 27
```

So I'm just going to write some notes here just on how we can retrieve the data.

Cool, now if you can understand everything I just showed you just then, that's the programming basics that you'll need to know. So the fundamental concepts. Now if you know the basics and the fundamentals really well, just the things I showed you just then, it can take you very far. And to be honest, if you can understand what I just showed you, then you've pretty much saved yourself a lot of time and money because this is pretty much what I learned in my computer science degree. So if you didn't go to a university or something and you didn't get a computer science degree, don't worry, this is basically what we learned. And these ideas and concepts are not just exclusive for Flutter and Dart, this is carried over to other languages as well. So it's quite universal, these concepts. So you have to make sure you understand these programming fundamentals before we move on.

Awesome, so now that you know all the programming fundamentals, let's just delete all of these notes and now I'm going to show you about widgets in Flutter.

So everything in Flutter is a widget. And so just to show you again, I just want to delete everything below the `main` function and let's just start this from scratch. So our `main` function is going to run `MyApp` which we're going to create here:

```dart
void main() {
  runApp(MyApp());
}

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: Scaffold(),
    );
  }
}
```

This is the `StatelessWidget` called `MyApp`. And just like before, we're always going to need to have a `MaterialApp` in here. And if you look in the `MaterialApp`, for the `home` this is where it's going to go to as soon as the app starts up. And the very first widget I want to show you is called a `Scaffold`. Now if you save this and you run it, a `Scaffold` is, as you can see, it's just a white blank app.

And by the way, just before we move further, you can see these blue squiggles is because they want us to put the `const` tag on. But I don't want you to worry too much about what `const` and `final` means because it's not a huge deal for us right now. So if you hover over the blue squiggles, just go to the Quick Fix and let's say "ignore prefer const constructors for this file." So I'll explain a little bit later on about what `const` and `final` means, but again just to keep everyone on the same page.

So in our `MaterialApp`, we're going to display a `Scaffold`. And the `Scaffold` is a sort of skeleton widget that holds the different parts of your app. So if I was to show you here, the first thing you can control is the background color:

```dart
Scaffold(
  backgroundColor: Colors.blue,
)
```

And by the way, I don't like to see that debug banner, so I'm just gonna set that to be `false`:

```dart
Scaffold(
  backgroundColor: Colors.blue,
  appBar: AppBar(),
)
```

Yeah, so we can choose a background color. And again, if you hover over this, you can see that there's a lot of different shades of that particular color. So you can choose the strength. Cool, so just pick whatever color you want.

Now the other component in the `Scaffold` is you can see here the `body`. So in the `body`, I want to show you one of the most fundamental widgets in Flutter, which is called a `Container`. And a `Container` is a really flexible widget that you're going to use for many, many different purposes.

So just to illustrate what it does, here we can specify the `height` and `width`, let's say like `300`, and let's also give it a `color`:

```dart
Scaffold(
  body: Container(
    height: 300,
    width: 300,
    color: Colors.green,
  ),
)
```

If you save that, you can see there's our container. Now you can wrap this container in another widget called `Center`, which does exactly what it says, it just centers it:

```dart
Scaffold(
  body: Center(
    child: Container(
      height: 300,
      width: 300,
      color: Colors.green,
    ),
  ),
)
```

And like I said before, everything in Flutter is a widget. So this `Container` widget you can give it another `child` and put in another widget. So here let's introduce the `Text` widget:

```dart
Container(
  height: 300,
  width: 300,
  color: Colors.green,
  child: Text("Mitch Koko"),
)
```

And you can see there is our text. Now let's just change the color of this container to green so that we can actually see the text. And one thing you're going to use a lot in containers is this `padding`:

```dart
Container(
  height: 300,
  width: 300,
  color: Colors.green,
  padding: EdgeInsets.all(25),
  child: Text("Mitch Koko"),
)
```

So if I just say `padding: EdgeInsets.all(25)`, you can see it's got some spacing around that text widget now. And there's a lot of different versions of padding you can use. So for example, a lot of the times `symmetric` is useful, so you can specify it just for the horizontal or just for the vertical. And then the other one you will need to use is the `only`, so you can specify padding for only a particular direction like left or top, bottom, right, etc.

But for our purpose, let's just say we're going to put a padding of `25` all around.

And if you want to decorate this even further, you can go to the `decoration` and in this `BoxDecoration`:

```dart
Container(
  height: 300,
  width: 300,
  decoration: BoxDecoration(
    color: Colors.green,
  ),
  padding: EdgeInsets.all(25),
  child: Text("Mitch Koko"),
)
```

If I just show you here and I save it, this is a very common error you'll face. And what it's saying is you cannot provide a `color` and a `decoration`. So if you want to specify some further decoration, then you have to put the `color` inside the `decoration`. So everything should be working fine.

Now what can you decorate further? Well, one thing that I do all the time is curving the corners:

```dart
Container(
  height: 300,
  width: 300,
  decoration: BoxDecoration(
    color: Colors.green,
    borderRadius: BorderRadius.circular(20),
  ),
  padding: EdgeInsets.all(25),
  child: Text("Mitch Koko"),
)
```

So you can see this `borderRadius` we can make it say `20`, and you can see the corners are much more rounder. So this is a very common use.

And coming back to our `Text` widget, we can of course switch up the style:

```dart
Text(
  "Mitch Koko",
  style: TextStyle(
    color: Colors.white,
    fontSize: 28,
    fontWeight: FontWeight.bold,
  ),
)
```

So in the `TextStyle`, we can of course change the color, we can also change the `fontSize` which by the way with any of this stuff, if you hover over it you can see the information. So it says it defaults to `14`. So let's say like `28`. And you can also change the `fontWeight`, make it `bold`. So you can change pretty much anything about it.

So that's a `Text` widget.

Now the next widget I want to show you here is an `Icon`. Now by default, Flutter has a lot of icons, so you can just pick whichever ones you want. Now let's say I'm just going to go for the favorite icon which is a love heart:

```dart
Icon(
  Icons.favorite,
  color: Colors.red,
  size: 50,
)
```

And inside this widget, you can change everything you want to, again like `color`, you can change the `size`, and so on. So this big collection of default icons are going to be pretty useful just out of the box. You can use any of these easily.

Cool, so we've just been working on the `body` of the `Scaffold`, which by the way if you look at the side here, you can also minimize certain widgets. But let's go to our `appBar` now and you can give it the widget called `AppBar`:

```dart
Scaffold(
  appBar: AppBar(
    title: Text("My App"),
    backgroundColor: Colors.blue,
    elevation: 0,
  ),
  body: Center(...),
)
```

And again just to save it, you can see there it is. And then inside this `AppBar`, we can specify the `title` and you can also change the `backgroundColor` of course to whatever you like. And if you look carefully, there's a little shadow because it has some `elevation`. So if you want, you can set the `elevation` to be zero and that makes it much more flat with no shadows.

Cool, and then if you specify this `leading`, you can give it an icon for the left-hand side. If you want to put an icon on the right-hand side, that's going to be in the `actions`:

```dart
Scaffold(
  appBar: AppBar(
    title: Text("My App"),
    leading: Icon(Icons.menu),
    actions: [
      IconButton(
        icon: Icon(Icons.search),
        onPressed: () {},
      ),
    ],
  ),
)
```

And you can see with the `actions`, it requires a `List`, so you can put more than one if you want. But let's say I want to put an `IconButton` here, then yep, you can see there it is.

Sweet, so that's the basics of the `AppBar`. Now just coming back to the `body`, I'm going to show you the next widget that is really important and it's called a `Column`. So I'll show you `Column`s and `Row`s, but just starting with a `Column`:

```dart
Scaffold(
  body: Column(
    children: [
      Container(
        height: 200,
        width: 200,
        color: Colors.deepPurple,
      ),
      Container(
        height: 200,
        width: 200,
        color: Colors.purple,
      ),
      Container(
        height: 200,
        width: 200,
        color: Colors.purpleAccent,
      ),
    ],
  ),
)
```

It requires a `children` of widgets. So let's just put in say three boxes here. And I'm going to make the first box just a container, let's just have a height and width of `200` and make it `deepPurple`. And then I'm just going to copy this exact same container but maybe let's just make the colors a bit lighter.

If I save it, then there it is. Now let's actually go back to the `Scaffold` and delete the `backgroundColor` so that we can see these better. Awesome, and let's also delete that `AppBar` as well since we're done looking at that for now, and let's just focus on this `Column`.

So `Column`s are good widgets to display in a vertical fashion, and `Row`s are going to do the same thing but for the horizontal. And this current column that we have here, we have our three boxes. So a couple things about a `Column` is you can control this `mainAxisAlignment`:

```dart
Column(
  mainAxisAlignment: MainAxisAlignment.center,
  children: [...],
)
```

And just to show you the differences, right, if I show you the `center`, this is going to be aligned to the middle. You can also go for the `end`. And a lot of the times `spaceEvenly` comes in really handy as well as `spaceBetween`. So a lot of different ways we can space out the UI. So that's `mainAxisAlignment`.

Now the other one I want to illustrate is the `crossAxisAlignment`. Now to show you this one, let's make our first box bigger and make the following boxes a little smaller:

```dart
Container(
  height: 300,
  width: 300,
  color: Colors.deepPurple,
),
Container(
  height: 150,
  width: 150,
  color: Colors.purple,
),
Container(
  height: 100,
  width: 100,
  color: Colors.purpleAccent,
),
```

If you save this, then we get this kind of three containers like this. And so we looked at the `mainAxisAlignment` and how that changes the column. I also want to show you about the `crossAxisAlignment`:

```dart
Column(
  crossAxisAlignment: CrossAxisAlignment.start,
  children: [...],
)
```

So if you say `start`, then this will align everything to the left like this. And so we're looking at the other axis now. You can say `end` and it'll align to that side, and `center` of course. So using the `crossAxisAlignment` and the `mainAxisAlignment`, you can space these out however you like.

Cool, so let's just bring them all back to the same size now. You can see here in our containers, we very specifically gave them a height and a width, right? They are fixed to be a size of `200`. Now let's say this last box here doesn't have a height, then it just disappears obviously. But you can wrap this widget in another widget called an `Expanded` widget. And this one is also super, super useful. And `Expanded` widgets go well with `Column`s and `Row`s because what it does is it just expands the widget to fill up the rest of the space:

```dart
Column(
  children: [
    Container(
      height: 200,
      width: 200,
      color: Colors.deepPurple,
    ),
    Container(
      height: 200,
      width: 200,
      color: Colors.purple,
    ),
    Expanded(
      child: Container(
        color: Colors.purpleAccent,
      ),
    ),
  ],
)
```

So you can see that third box, if I save this, it just fills it up to fill the rest of the space. And so if I just get rid of these widths as well and then I get rid of the heights for the first two containers and let's just put them all in `Expanded` widgets, let's see what happens now:

```dart
Column(
  children: [
    Expanded(
      child: Container(color: Colors.deepPurple),
    ),
    Expanded(
      child: Container(color: Colors.purple),
    ),
    Expanded(
      child: Container(color: Colors.purpleAccent),
    ),
  ],
)
```

This is why I like `Expanded` widgets a lot. Because instead of manually setting a specific size, if I say like three `Expanded` widgets, then it's going to divide the screen evenly into thirds. So it's going to be very proportioned out. And so one thing you can have a look at is this `flex` property. And if you hover over it, it's initially just a value of `1`. And what the `flex` property tells us about is pretty much the ratio of this current widget in comparison to the other ones.

So for example, right, if I say `flex` is `2`, then that widget is going to be twice as big as the other:

```dart
Expanded(
  flex: 2,
  child: Container(color: Colors.deepPurple),
),
```

And if I say `3`, it'll be three times as big as the other. So you can kind of have good ratios going on.

Cool, so that's an `Expanded` widget. Like I said, it goes hand in hand with `Column`s and `Row`s.

So now let me show you one problem when you're using `Column`s and `Row`s. So let's say our first box has a height of `350`. In fact, let's say all of these boxes have a height of `350` which is quite large. And if you save them, you can see it's not going to fit all on the screen, right? Like the bottom square doesn't fit. So you get this sort of overflow problem. And so now the next widget I want to introduce to you is called a `ListView`:

```dart
Scaffold(
  body: ListView(
    children: [
      Container(height: 350, color: Colors.deepPurple),
      Container(height: 350, color: Colors.purple),
      Container(height: 350, color: Colors.purpleAccent),
    ],
  ),
)
```

So if you just change that `Column` to a `ListView` and you save it, we're no longer going to get this problem because what a `ListView` does is it's pretty much the same as a `Column` but it can scroll. So now we have a scrollable list, which means all of our children should fit.

And you can also control here the `scrollDirection`. So it's going to be `vertical` by default, but let's say I want to make it `horizontal` and let's give these guys some widths, then you can have a horizontal `ListView` as well.

I didn't show you the `Row` explicitly, but it's going to be the same as a `Column` but `Column`s are vertical and `Row`s are horizontal. So `Column`s and `Row`s are for vertical and horizontal UI layouts, and `ListView`s are used for when you want them to scroll.

Now you can see the way we created this `ListView`, we specified the `children` for the `ListView`, right? You can also create them on demand by using a `ListView.builder`:

```dart
ListView.builder(
  itemCount: 10,
  itemBuilder: (context, index) {
    return ListTile(
      title: Text("Item $index"),
    );
  },
)
```

And this one will be really helpful as well. So in the `itemBuilder`, you can create a `ListTile` which is another default widget. And we can specify the `itemCount` - so how many do we want to create? Well, let's say `10`. And just to show you what's happening here, just for the `title` here, let's put in a `Text` widget to display the `index`. So the `index` is going to be starting from zero and we're going to go up until we have 10 items. So that's going to be `0` to `9`. And you can see that index, if I print it, we have a vertical list like this.

And so just to kind of connect this back to some of our previous concepts, let's say we have a list of names:

```dart
List<String> names = ["Mitch", "Sharon", "Vince"];
```

And let's say I just want to print these names in the `ListView`. So if you look at the `itemCount` again, instead of just manually specifying `10`, you can say `names.length`. So this will just get the number of how long that list is. And then in the `Text` we can say `names[index]`:

```dart
ListView.builder(
  itemCount: names.length,
  itemBuilder: (context, index) {
    return ListTile(
      title: Text(names[index]),
    );
  },
)
```

So we looked at lists earlier on in the course, so this is how we can display it now using a `ListView` for the UI.

So similar to `ListView`s, we also have `GridView`s. So if I show you how to do a `GridView`, in the `gridDelegate`, just to keep it simple, the one I always like to use is the `SliverGridDelegateWithFixedCrossAxisCount` which is a mouthful, but all this means is let's say I'm going to put `4`, it's just how many you want in each row for the grid:

```dart
GridView.builder(
  gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
    crossAxisCount: 4,
  ),
  itemCount: 64,
  itemBuilder: (context, index) {
    return Container(
      margin: EdgeInsets.all(4),
      color: Colors.blue,
    );
  },
)
```

Let me show you here, let's say like a chessboard. Right, a chessboard is an eight by eight grid. So let's say for the `itemCount` I want to have `64`. And the `itemBuilder`, let's just create a `Container` here. And it looks like everything's stuck together, so we can't really see it. So let's just put some margin padding on the container. There it is, so there's our grid that's eight by eight. And so like I said before, this `gridDelegate` is just saying how many you want in each row. So right now we have eight in each row. We can say `4` and so that's what that number is controlling.

Awesome, so that's a `GridView`.

Now let's move on to a `Stack`. Now `Stack` also has `children` and what it does is just like the name suggests, it stacks different widgets on top of each other. So let's illustrate this:

```dart
Stack(
  children: [
    Container(
      height: 300,
      width: 300,
      color: Colors.red,
    ),
    Container(
      height: 200,
      width: 200,
      color: Colors.green,
    ),
    Container(
      height: 100,
      width: 100,
      color: Colors.blue,
    ),
  ],
)
```

So I'm going to have three different boxes, let's have a big, medium, and then a small box. And so by default you can see it's just all aligning to the top-left corner. And `Stack` has alignment properties just like `Column`s and `Row`s. So you could say give me the `center` alignment, you can do `bottomRight`, and just anything you want.

Now the very last widget I want to show you for this particular section is a `GestureDetector`. So let's just delete all this and in the `body`, let's just go back to our very basic container:

```dart
Scaffold(
  body: Center(
    child: Container(
      height: 200,
      width: 200,
      color: Colors.blue,
      child: Center(
        child: Text("Tap me"),
      ),
    ),
  ),
)
```

And maybe let's just give it a child and let's just say like "Tap me" and let's put it in the middle. Right, so everything in Flutter is a widget, which is really cool because you can just go to any of these widgets and you can wrap it with something called a `GestureDetector`:

```dart
GestureDetector(
  onTap: () {
    print("User tapped");
  },
  child: Container(
    height: 200,
    width: 200,
    color: Colors.blue,
    child: Center(
      child: Text("Tap me"),
    ),
  ),
)
```

And what that does is it just detects gestures from the user. And a very common gesture is the `onTap`, but you can see here there's all sorts of other ones like `onLongPress`, `onDoubleTap`, things like that. And so if you specify this `onTap` method, this will do something when the user taps on this particular widget. Which means anything on this screen, you can wrap it in a `GestureDetector` and so the user can tap on whatever you would like to be tapped. So I really love this widget.

And so just to show you with our sort of console, just to show you that this actually works, you can see if I tap on this box, it'll just print it out "user tapped". And so now we can just start creating different methods and functions for this `GestureDetector`.

So just to show you in a bit more practical way, you can fill out the `onTap` method just right there in the widget tree, but you can also separate out the function which is probably a good idea:

```dart
void handleTap() {
  print("User tapped");
}

// In the widget tree:
GestureDetector(
  onTap: handleTap,
  child: Container(...),
)
```

And so when we call this `onTap`, then just go straight to this method.

Awesome, so I hope some gears are turning and some dots are getting connected in your brain. But comment below and let me know if you have any issues with anything, I'll try to comment and help around. But those are the most fundamental basic widgets that you need to know in Flutter. So now in the next section, let's look at some more practical ways to create some real functioning apps.

Sweet, so now that we went over some of the fundamental widgets, now I'm going to show you a couple of widgets that have to do with navigation.

So let's delete all this and I'm going to create a folder called `pages`. Oh, what's going on with this testing? Oh, let's just add this little `const` tag.

Now in these pages, let's create `first_page.dart` and let's just have it as a `StatelessWidget` with a blank `Scaffold`:

```dart
class FirstPage extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold();
  }
}
```

And let's create another page called the `second_page.dart`:

```dart
class SecondPage extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold();
  }
}
```

Now when you come back to our `main.dart` file, in the `home` this is where we created our `Scaffold`s before. Right, so now what we can do is just go directly to our `FirstPage`:

```dart
class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: FirstPage(),
    );
  }
}
```

And it says "Auto Import", so I hit enter. And so now if you just restart the app, it'll just go straight to this `FirstPage`.

So just so that we know which page we're on, let's just create an `AppBar` real quick and just say it in the `title`:

```dart
class FirstPage extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text("First Page"),
      ),
      body: Center(
        child: ElevatedButton(
          onPressed: () {},
          child: Text("Go to Second Page"),
        ),
      ),
    );
  }
}
```

And what we're going to do is in the `body`, in the middle we're going to use a button and when we click this button, let's try to navigate to the `SecondPage`. So we have to specify the `onPressed`:

```dart
onPressed: () {
  Navigator.push(
    context,
    MaterialPageRoute(builder: (context) => SecondPage()),
  );
},
```

And so when the user presses this button, let's try to navigate to this `SecondPage`. So let me show you how to do that. We're going to use something called a `Navigator` and we're going to `push` to the `SecondPage`. So if I just save this and I rerun it and I click on the button, then yep, it brings us to the `SecondPage` which also is a blank `Scaffold`. So just so we know what we're looking at, let's create an `AppBar` real quick:

```dart
class SecondPage extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text("Second Page"),
      ),
    );
  }
}
```

Sweet, and you can see automatically in the `AppBar` it's already got that back button. So this is why Flutter is really useful and easy to work with. And this is the basics of navigation.

Now a couple things I want to show you is another way to sort of handle navigation especially when you have a lot of different pages is to use some `routes`. So in the `MaterialApp` you can specify a few different routes:

```dart
MaterialApp(
  initialRoute: '/',
  routes: {
    '/': (context) => FirstPage(),
    '/second': (context) => SecondPage(),
  },
)
```

So for example, the first one let's just call a `SecondPage` and give it the `SecondPage`. And so once we have a route, what we can do is instead of this bit of code, we can just say `Navigator.pushNamed`:

```dart
onPressed: () {
  Navigator.pushNamed(context, '/second');
},
```

And then we can just give the route name here. And so this one just makes it look a little nicer and easier to deal with. And of course you can just add as many routes here as necessary.

So that's the basics of how to navigate to a different page. Now what I want to show you is a very common way to handle navigation is to have a `Drawer`.

So if I just delete everything and if you have an `AppBar` and you also have a `Drawer`:

```dart
Scaffold(
  appBar: AppBar(
    title: Text("My App"),
  ),
  drawer: Drawer(
    child: Column(
      children: [
        DrawerHeader(
          child: Icon(Icons.person, size: 50),
        ),
        ListTile(
          leading: Icon(Icons.home),
          title: Text("Home"),
        ),
        ListTile(
          leading: Icon(Icons.settings),
          title: Text("Settings"),
        ),
      ],
    ),
  ),
)
```

Without even specifying anything here, you can see that there's already that menu icon on the top left. And if you click on it, it'll open up a blank drawer. So what we can do now is inside this `Drawer`, we can start decorating things. So for example, like the `backgroundColor` and the `child`, it's common to use just a big `Column` here. And also for the very top, there's already a default widget that's really useful for this situation which is called a `DrawerHeader`. And all this does is, like if I give it an `icon`, it just takes up a good chunk of space at the top. So this is where you would usually have your logo.

And kind of similar to what we did before, let's just ignore these `const` tags for this for now. Yeah, we don't need to worry about that. Cool, so below this logo, we can now have a few `ListTile`s. So say one for home page, one for like a settings page.

And so what we can put in here now, we can create a `Container` with `Row`s and `Column`s and `Text` widgets to create a nice looking tile. But because it's such a common use case, Flutter already has some nice tiles to use. So for example, we can use a `ListTile` and then give it an `icon` and give it a `text`. And let's just copy this and do one for the settings as well.

```dart
drawer: Drawer(
  child: Column(
    children: [
      DrawerHeader(
        child: Icon(Icons.person, size: 50),
      ),
      ListTile(
        leading: Icon(Icons.home),
        title: Text("Home"),
        onTap: () {
          Navigator.pushNamed(context, '/home');
        },
      ),
      ListTile(
        leading: Icon(Icons.settings),
        title: Text("Settings"),
        onTap: () {
          Navigator.pushNamed(context, '/settings');
        },
      ),
    ],
  ),
),
```

Cool, now if you look in the `ListTile`, it's got that `onTap`. And so if we press this, then let's go to the home page. And so currently we've got `FirstPage` and `SecondPage`, so let's just delete that `SecondPage` and I'm just going to start creating some new pages here. So I'm just going to call it `HomePage` and then a `SettingsPage`. So it's just going to be very similar to what we had before.

Cool, and coming back to our `main.dart` file, let's get rid of this route and call it `home` and maybe another one for `settings`:

```dart
routes: {
  '/': (context) => FirstPage(),
  '/home': (context) => HomePage(),
  '/settings': (context) => SettingsPage(),
},
```

Awesome, so coming back to our drawer here, if I click on this home, I want to go to the home page, right? So now I can just use that `Navigator.pushNamed` that we looked at before. And same thing for the settings page.

Sweet, and again, just to come back to our other pages, let's just create a quick `AppBar` so that we know what we're looking at.

So if I just restart this, so I'm in my first page, go to our drawer, and then we can click on the home page and navigate around.

Cool, now one thing I don't know if you noticed, but when I open up this drawer and I go to the home page, when I click back, it still shows the drawer. And if you look at most of the apps that we use today, that drawer should be closed when I go back. So what you're going to do is first of all, we're going to pop the drawer:

```dart
onTap: () {
  Navigator.pop(context);
  Navigator.pushNamed(context, '/home');
},
```

`Navigator.pop` will just exit whatever we're looking at currently. So we're going to pop the drawer first and then we'll go to the home page. So if you just save this and restart it, what's going to happen is let's open up the drawer, go to the home page, but then if I go back, the drawer is closed. And that's kind of the behavior that we want for most of our apps.

Cool, so that's how you use a `Drawer`, which is going to be very helpful to navigate around to different pages in your app.

Now another common way to do it is to use a `BottomNavigationBar`. So this is also something that you see a lot in many apps, right? It's that bar on the bottom:

```dart
Scaffold(
  bottomNavigationBar: BottomNavigationBar(
    items: [
      BottomNavigationBarItem(
        icon: Icon(Icons.home),
        label: "Home",
      ),
      BottomNavigationBarItem(
        icon: Icon(Icons.person),
        label: "Profile",
      ),
      BottomNavigationBarItem(
        icon: Icon(Icons.settings),
        label: "Settings",
      ),
    ],
  ),
)
```

So if you look at the `BottomNavigationBar`, we can specify some `items` and I'm going to have just say three things here: the home, the profile, and the settings. And then so you can look at this and say `BottomNavigationBarItem` and just give it the `icon` and the `label`. Sweet, and if you save this, you can see there it is on the bottom. Now decoration of course we can make this look prettier by changing up the colors and things like that, but the main thing I want to show you here is how to navigate around. So if you currently click on it, nothing's going to happen. Okay, cool.

Now if you come back to our home page, I actually want to get rid of this `AppBar` now and I just want to show that it's our home page through the `body`. Because on our original page, we're already going to have an `AppBar`. So I'll show you what I mean. Let's do the same thing for the settings page and we're going to need one more page for the profile.

Okay, awesome, so just coming back to our very first page, right, let's create a `List` of pages:

```dart
final List<Widget> pages = [
  HomePage(),
  ProfilePage(),
  SettingsPage(),
];
```

So we've got that `HomePage`, we've got the `ProfilePage`, and the `SettingsPage`. And then in the `Scaffold`, if you go to the `body`, let's display the page of whatever we're looking at right now:

```dart
body: pages[selectedIndex],
```

So at the beginning of the course, we looked at how lists work. So if I say like give me the zeroth index for the page, that's going to be the `HomePage` as you can see. If you go `1`, that would be the `ProfilePage` as you can see. And then finally number `2` is going to be the `SettingsPage`.

So we're going to need an `int` to sort of track which page we're looking at, right? So I'm going to create an `int` called `selectedIndex` and let's just start off at zero which is the `HomePage`. And then we've got this `List` of pages. And so now if you come back to the `body`, we can just say show me the page of whatever the current selected index is. So it's going to start at zero.

And then now finally, we just need a method to update the `selectedIndex`:

```dart
void navigateBottomBar(int index) {
  setState(() {
    selectedIndex = index;
  });
}
```

So `navigateBottomBar`, what we need as a parameter is an `int` for the `index`, the new index that we're going to. So when this method is called, let's just `setState` and just update our `selectedIndex` to that new index here.

Awesome, now I just realized we need `setState`, we need this to be a `StatefulWidget`, right? Because we need the screen to update. But we actually made this as a `StatelessWidget` from the beginning. So if you're ever in this situation where you need to switch between `StatelessWidget`s and `StatefulWidget`s, you can just click and hover over the word `StatelessWidget` and on Mac if you press `command + .` you can see there's a "Convert to StatefulWidget". And so there's going to be a similar command for Windows as well. But you can convert this to a `StatefulWidget`. And the reason why I need to do this is because I just wanted to `setState` and update the `index`.

So now that we've got this nice method, if you go back to that `BottomNavigationBar`, it says `currentIndex`:

```dart
bottomNavigationBar: BottomNavigationBar(
  currentIndex: selectedIndex,
  onTap: navigateBottomBar,
  items: [...],
),
```

Yep, we can give it our `selectedIndex` and also there's going to be an `onTap`. And so if we tap anything on the bottom, then let's navigate the bottom bar. So we're going to call that method.

Awesome, and so if you just save this and you click around, then we can navigate between the three different pages. Cool, so then you can just go to these individual pages and decorate whatever you need to do.

Sweet, so that's how we handle navigation in Flutter.

Now we've opened up another brand new Flutter project. And every time you open up a new project, you always get this demo counter app. And it's worth having a look at individual bits and pieces of this code. But just to show you, I think it's a good idea to show you how to do this from scratch. So I'm just going to delete everything below the `main` function and let's try to code up this demo counter app ourselves.

So first of all, we're going to need to create `MyApp`:

```dart
void main() {
  runApp(MyApp());
}

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: CounterPage(),
    );
  }
}
```

And as we discussed earlier, everything's going to start off from this `MaterialApp`. And for the `home`, let's just create a `CounterPage`. Now when we create pages, it's a good idea to create them in a separate folder just so that everything is organized. And so this `CounterPage` is going to be a `StatefulWidget`. So so far we've been looking at `StatelessWidget`s, but now it's time to look at `StatefulWidget`s.

So for now, let's just put in a blank `Scaffold`:

```dart
class CounterPage extends StatefulWidget {
  @override
  _CounterPageState createState() => _CounterPageState();
}

class _CounterPageState extends State<CounterPage> {
  @override
  Widget build(BuildContext context) {
    return Scaffold();
  }
}
```

And let's come back to our `main.dart` file because we can now import what we just created.

Cool, now when we create an app on a very kind of high level, we need three things: we need a variable, we need a method, and we also need the UI, which is the kind of visual user interface that the user is going to interact with.

So for our counter app, our variable is going to be an `int` and let's start it at zero:

```dart
int counter = 0;
```

And we're going to create a method to increment the counter:

```dart
void incrementCounter() {
  setState(() {
    counter++;
  });
}
```

So anytime that we call this method, then we want to get the counter and just `++` which means to increase by one. Now anytime that we change the value of something and we want it to be reflected in the app, we have to make sure to put it inside a `setState`. So `setState` is used for `StatefulWidget`s and essentially what it does is it just rebuilds the widget. And so if you don't do this `setState`, then even though the counter value has incremented, it's not going to be reflected on the screen if we don't `setState` and rebuild the widget.

So that's the difference between `StatelessWidget`s and `StatefulWidget`s. `StatelessWidget`s are widgets that don't change ever, whereas `StatefulWidget`s change depending on the state. Right, so if any kind of new value has been updated and you want to change and you want to show the change on the screen, then that's for `StatefulWidget`s and we can use `setState` to rebuild it.

So let's see this in action. Now I'm going to create a very basic counter app here:

```dart
@override
Widget build(BuildContext context) {
  return Scaffold(
    body: Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Text("You have pushed the button this many times:"),
          Text(
            counter.toString(),
            style: TextStyle(fontSize: 40),
          ),
          ElevatedButton(
            onPressed: incrementCounter,
            child: Text("Increment"),
          ),
        ],
      ),
    ),
  );
}
```

So let's have a `Column` and let's just have some text saying "You have pushed the button this many times". Now it looks like it's at the very top, so I'm just going to access `mainAxisAlignment` to the `middle` and let's just center everything.

So we've got our message and now let's show the actual counter value. So in a `Text` widget, if you just show the `counter`, you can see it's a red squiggle because it's an `int` and to show it as a `Text` we have to convert it to a `String`:

```dart
Text(counter.toString()),
```

Cool, so there it is, just zero. Now it looks like it's quite tiny, so let's just change up the `style` for this `Text` and make it much bigger:

```dart
Text(
  counter.toString(),
  style: TextStyle(fontSize: 40),
),
```

Awesome, and then the final thing we need is a button of some sorts. So one of the default widgets that Flutter has is called an `ElevatedButton`. So when the user presses the button, let's just call that `incrementCounter` method:

```dart
ElevatedButton(
  onPressed: incrementCounter,
  child: Text("Increment"),
),
```

And let's see what this button looks like. Cool, there it is. Now if you click on the increment button, you can see it'll increase. And so if I just show you real quick, if I was to say let's increment the counter but you don't include the `setState` part of it, then it's not going to change. Now the actual value of the counter in the code is increasing, but it's just not rebuilding the widget, so we can't see the fact that it changed. So that's what `setState` does. Okay, it rebuilds the widget to reflect the change.

Awesome, now if you're a complete beginner, learning and understanding how a very basic app like this counter app works, it actually goes through some really important ideas. So I really recommend playing around with this and seeing what you can do. You can create calculators, I think that's a really good app to try to make as a challenge for yourself. Because if you think about what we made for this counter app, we looked at variables, we have a method to change the value of the variable, and then now we know some basic widgets to create the UI for it. And now you understand the difference between `StatelessWidget`s and `StatefulWidget`s to create a counter app like this.

Now let's continue on with our learning.

So I've created another Flutter project. So again, I'm just going to delete everything below the `main` function to start from scratch. And let's create `MyApp` and our `MaterialApp`:

```dart
void main() {
  runApp(MyApp());
}

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: TodoPage(),
    );
  }
}
```

And what we're going to do here is we're going to create a to-do app. So let's create that in a separate page folder. And so the main idea I want to show you with this to-do app first of all is getting the user's input. So in our counter app, all we get from the user's input is just the user pressing a button. So now let's collect some more information from the user.

So in the `body`, in the middle, I want to introduce you to another very important widget which is called a `TextField`:

```dart
class TodoPage extends StatefulWidget {
  @override
  _TodoPageState createState() => _TodoPageState();
}

class _TodoPageState extends State<TodoPage> {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: TextField(),
      ),
    );
  }
}
```

So without any further customization, if you just save this, you can see that `TextField` at the middle there. And so if you click on it, you can actually start typing in the `TextField` right away.

And now it begs the question: well, how do we actually access what the user typed? So to do that, we need a `TextEditingController`:

```dart
TextEditingController myController = TextEditingController();

@override
Widget build(BuildContext context) {
  return Scaffold(
    body: Center(
      child: TextField(
        controller: myController,
      ),
    ),
  );
}
```

So I'm just going to call it `myController`. And if you look at this `TextField`, one of the options here you can see is `controller`. So we can give it our `controller`. And so this controller just stores and gives us access to whatever the user typed in there.

Cool, now let's wrap this in a `Column` so that we can have some other widgets here as well. Below the `TextField`, I want to create another button:

```dart
Column(
  mainAxisAlignment: MainAxisAlignment.center,
  children: [
    TextField(
      controller: myController,
      decoration: InputDecoration(
        hintText: "Type your name",
        border: OutlineInputBorder(),
      ),
    ),
    ElevatedButton(
      onPressed: greetUser,
      child: Text("Greet"),
    ),
  ],
)
```

And let's say if the user presses this button, let's have a method to greet the user:

```dart
void greetUser() {
  print("Hello ${myController.text}");
}
```

And we haven't created this method, so let's just do that real quick. So now let's just make sure to send this to alignment so that we can bring it back to the middle.

And now if I type in say "Mitch" and I hit tap, you can see without controller we have access to the text that the user typed. Sweet.

Now if you look at the `TextField`, there's a lot of things you can customize about it. So if you look at the `decoration` and you have an `InputDecoration`, we can specify a `border`. Now there's a lot of styles you can go for, but one that I usually go for is an `OutlineInputBorder`:

```dart
TextField(
  controller: myController,
  decoration: InputDecoration(
    hintText: "Type your name",
    border: OutlineInputBorder(),
  ),
)
```

And it looks like everything's stuck to the sides, so I'm just going to wrap everything in a `Padding`:

```dart
Padding(
  padding: EdgeInsets.all(20),
  child: Column(
    mainAxisAlignment: MainAxisAlignment.center,
    children: [
      TextField(
        controller: myController,
        decoration: InputDecoration(
          hintText: "Type your name",
          border: OutlineInputBorder(),
        ),
      ),
      ElevatedButton(
        onPressed: greetUser,
        child: Text("Greet"),
      ),
    ],
  ),
)
```

There we go. And one important thing that you should be using is a `hintText`. So you can see here that this is just a `String`. So the `hintText` is sort of the grayed out text for what you want the user to type in, like give them a hint about what should be typed in here. So for example, let's say "Type your name".

Sweet, so now that we can actually get the user's input and we can have access to it, let's actually spit back some information as well. So let's output something. So I want to have a greeting message. So let's just create that at the top:

```dart
String greetingMessage = "";
```

So I'm just going to have a `String` called `greetingMessage` and let's just have a blank string at the beginning. And what we're going to do is when we greet the user, instead of just printing it to the console, let's try to print it on the app:

```dart
void greetUser() {
  setState(() {
    greetingMessage = "Hello ${myController.text}";
  });
}
```

So to do that, we're going to say `greetingMessage` is "Hello" and then let's just add on whatever the user typed in the controller. Right, and since we want this to actually be reflected in the app when the change happens, we have to `setState`, which again just means to rebuild this widget.

Okay, sweet, so at the top, you can see:

```dart
Text(greetingMessage),
```

And I think now if I say type in your name and I hit tap, then it says "Hello Mitch".

Cool, so I hope that made sense. Now the main important thing that we learned just then is about the `TextField` and using the `controller` to access what the user typed in the `TextField`.

Now there are some coding practices that will help your code be more clean and easy to read. And so for example, one thing we can optimize here is it's probably a good idea to just create another `String` here called `username` and then just store what the controller has in this `String`:

```dart
String username = myController.text;
```

And then so now we can just say instead of directly going to the controller, we can just say add the `username`. So this will just make it easier for us to read the code later on.

Yo, what's up? Welcome back to another quick Flutter tutorial. In this one, I'm going to show you how we can create a functional to-do app using Flutter. So I'll show you how we can check off each task and also create new tasks, as well as using a little slidable widget to delete the task as well. And then finally, I'll show you using Hive how we can store the data in your local device. And it's actually really simple to do.

So let me show you by jumping into the code. So I've opened up a brand new Flutter project and just to keep everyone on the same page, in my `main` function I'm running `MyApp` which brings us to this `HomePage`. And in this `HomePage`, I've just got a blank `Scaffold`. So if you run this, you should just have a blank white app. And so this is where we'll begin.

Now the first thing I'm going to do is for the `backgroundColor`, let's make it a bit of a yellow theme:

```dart
Scaffold(
  backgroundColor: Colors.yellow[200],
  appBar: AppBar(
    title: Text("To Do"),
    elevation: 0,
  ),
)
```

So let's go with `yellow[200]` and then let's create an `AppBar` which if we save is going to be blue. And so instead of specifying the color individually in the `AppBar`, let's actually just go back to the `main.dart` file and use this `theme`:

```dart
MaterialApp(
  theme: ThemeData(
    primarySwatch: Colors.yellow,
  ),
  home: HomePage(),
)
```

So this will probably be a good idea especially if you have multiple pages. So the `primarySwatch` color, you can pick whatever theme you want to go for, but I'm just going to go with a yellow color. Okay, so that will automatically change the `AppBar` as well as the `FloatingActionButton` which we'll use later. The default colors are going to be whatever we specified here. So that's good.

And let's give the `AppBar` a `title` and I'm just going to say "To Do". And one other thing I like to do in the `AppBar` is you can see there's a bit of a shadow there, which personally I'm not a big fan of, so the `elevation` let's make it zero. I kind of like this flat aesthetic to it.

Cool, now the next thing is in the `body`, we want to have a `ListView` of tiles. So we want to have a few to-do tasks in a list. And so let's say just for now, just to keep it simple, in the `children` I'm going to have something called a `TodoTile` which we haven't created yet.

So with this one, let's create it in a separate folder. So in my library, you can see I've got the `main` function and I've got a `pages` folder which currently we just have one page. And I want to create a new folder called `utilities`. So I'm just going to call it `util`, sometimes I call it `components`, but essentially in here, let's create our `todo_tile.dart`:

```dart
import 'package:flutter/material.dart';

class TodoTile extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Container(
      padding: EdgeInsets.all(24),
      color: Colors.yellow,
      child: Text("Make tutorial"),
    );
  }
}
```

Okay, then we can import `material.dart` and create a `StatelessWidget` called `TodoTile`. So before we create this tile, let's just go back to the `HomePage` and you should be able to import what we just created. There it is.

And if we come back to our `TodoTile`, we can encapsulate the code inside this folder. Okay, so this will keep our code nice and clean in the `HomePage`.

So let's start with a `child` just saying some tasks. So let's say "Make tutorial" which is what I'm doing right now. Here it is, but let's give it some decoration and let's give it a color. And let's just go for a yellow color.

Cool, so there it is. Now I'm just gonna put some `padding` around this container. Okay, so you can see now there's a bit of padding there, but maybe we could go for like `24`. And then let's put some padding not outside the container but within the container for the `child`. So let's say um maybe `12`. That's looking pretty good so far. Maybe `24`. Yeah, I actually like that better.

Cool, and you can see that the corners are very sharp, and you'll know I don't like sharp corners. So let's go to the `borderRadius` here and let's make this `12`. Okay, looking pretty good so far.

Now how about we include a `Checkbox` next to this so that we can tick off a task? Which means in the `child` of this container, we're gonna have to wrap this in a `Row`:

```dart
return Container(
  padding: EdgeInsets.all(24),
  decoration: BoxDecoration(
    color: Colors.yellow,
    borderRadius: BorderRadius.circular(12),
  ),
  child: Row(
    children: [
      Text("Make tutorial"),
      Checkbox(
        value: false,
        onChanged: (value) {},
      ),
    ],
  ),
);
```

Okay, so I'm just going to say put some comment here, I'm going to say task name, and then let's put in a `Checkbox`. So if you just start typing `Checkbox`, you should see this default widget in Flutter.

So you can see when we create a `Checkbox`, we need to give it two properties: the `value` and the `onChanged`. So the `value` being a `bool` - so it's going to be a `true` or `false` value, like I did this task or I didn't do it. And then the `onChanged` allows us to switch between the two.

So if we think about the `TodoTile`, right, and if I just kind of comment this checkbox out for a second, coming back to our `HomePage`, what I really want to do is I want to create multiple to-do tiles. Right, and if you think about what changes between each tile, like what varies between each tile, is going to be the task name and the `value` of each task, like if I've done it or not. And also we needed to create a method for when the user taps on a particular checkbox. So there's essentially three things that's going to vary from tile to tile.

Okay, so that's what I'm going to create here up here:

```dart
class TodoTile extends StatelessWidget {
  final String taskName;
  final bool taskCompleted;
  final Function(bool?)? onChanged;

  const TodoTile({
    Key? key,
    required this.taskName,
    required this.taskCompleted,
    required this.onChanged,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: EdgeInsets.all(24),
      decoration: BoxDecoration(
        color: Colors.yellow,
        borderRadius: BorderRadius.circular(12),
      ),
      child: Row(
        children: [
          Text(taskName),
          Checkbox(
            value: taskCompleted,
            onChanged: onChanged,
          ),
        ],
      ),
    );
  }
}
```

So I'm going to say `final String` the first thing is the `taskName`, and then we also need to know the `bool`, so `taskCompleted`, right? This would be a `true/false`. And then the last thing is I need to have a method. So I'm going to have a `Function` and this is going to be a `bool` and we're going to call it `onChanged` because that's what this is called. So if you're not sure about what this stuff is, if you just hover over the `onChanged`, I'm just copying the type of method that they require.

Okay, so these three things, let's create the constructor for these. So the first thing is the `taskName`, and then we need to know if the `task` is completed, and then also we need to know what's the `onChanged` function. Let's get rid of this `const` tag.

And now we can say, instead of just fixing it to be "Make tutorial", you can see it's going to replicate for each tile, let's just say whatever the `taskName` is. Same thing for the `value`, we now should be able to know what the `taskCompleted` is. And the `onChanged` method, we're going to give to the `onChanged` method.

Cool, so what did we just do? If you come back to the `HomePage`, you can see that our `TodoTile` is a red squiggle because we have to fill these things out, right? So let's say the first `taskName`, let's call it "Make tutorial". And then `taskCompleted`, let's say `true`. And then `onChanged` - now `onChanged` we're going to create this method in just a second, so I'm just going to say do nothing right now.

Okay, so if I save this, you can see here it is. So we have "Make tutorial". Now if I copy this and I create another one, I could say "Do exercise" and let's say this is `false`. Okay, so this is how we create different to-do tiles.

Now one thing is this checkbox isn't clickable because well, we've fixed these values to be `true` and `false` and we didn't specify the `onChanged` method. So let's do that now.

Now let's create this `onChanged` method in just a second. And just before you do, instead of using a `ListView` that has `children` and we have to specify like what the widgets are inside, let's make this a little bit more dynamic. And so what I mean is later I want to be able to have a plus button here so I can create new tiles and also delete new tiles. So it's not ever going to be whatever's inside the `children`. So I'm gonna just get rid of this and we're going to use a `ListView.builder`.

Okay, I've made a separate tutorial on focusing on `ListView.builder`, so check that out if you need. But I can show you real quick how to use it.

First of all, let's come up to the top here and let's create a list of to-do tasks:

```dart
List todoList = [
  ["Make tutorial", false],
  ["Do exercise", false],
];
```

Okay, so I'm going to say `List todoList`. And let's put in some default to-do lists. And the way I want to structure this data is first of all, let's have the `taskName`, so I'm going to say "Make tutorial". And then the second part of this list is going to be a `bool` to denote if it's been done or not. So let's say at the beginning it should be `false` because we haven't done it. And maybe let's create another one here and say "Do exercise" and this is also `false`.

So the reason why we created this separate list is because now we can just use this `ListView.builder` and we can do some cool things:

```dart
ListView.builder(
  itemCount: todoList.length,
  itemBuilder: (context, index) {
    return TodoTile(
      taskName: todoList[index][0],
      taskCompleted: todoList[index][1],
      onChanged: (value) {
        setState(() {
          todoList[index][1] = value!;
        });
      },
    );
  },
)
```

So say `itemCount`, we have to specify how many we want to build. So this one is going to be just the `todoList.length`. So however many we have inside. And now we can create the `itemBuilder`. Let's grab this and we're going to return a `TodoTile` which is what we created earlier. Right, and so now we can specify here, so the `taskName` - this is going to be `todoList[index][0]` and for the `taskCompleted` it will be the same thing but `[1]`.

And for the `onChanged`, we haven't specified this yet. So let's say let's create that now actually. And I don't know why it's called `value`, this `bool`. I'm just going to change this to be `value`. Okay, and let's call this checkbox changed.

Okay, so let's create our method here. So this is just for when the checkbox was tapped:

```dart
void checkBoxChanged(bool value, int index) {
  setState(() {
    todoList[index][1] = value;
  });
}
```

So let's create a `void checkBoxChanged` and so if the user taps on the tile, then the `value` we can give to the checkbox changed. So let's actually accept this `value`. So I'm going to say `bool value` and also let's get the `index` - so which to-do task are we talking about? Right, so that's controlled by this `index`.

So now I can give it a `value` and I can give it the `index`:

```dart
onChanged: (value) {
  checkBoxChanged(value!, index);
},
```

I should put a question mark here for null safety. Cool, so if I tap on this, I want to be able to check this on and off, right? So let's `setState` and what we're going to change is this value here or these values. So `todoList[index][1]` - which index are we looking at, are we looking at this one or are we looking at this one? Let's set it to be just the opposite of what we currently have.

So I think this should work. So let's just refresh this. So if I check this off and on, you can see now we can take this on and off. Cool, if you have any questions about what we just did, just ask below and I'll try to help out.

Now one thing about this, let's just go back to the `TodoTile` and just kind of clean up this decoration. I think that having a padding all the way around the `24` all the way around is not bad, but you can see it creates this kind of double `24`, there's like 48 here. So I am a bit of an aesthetic creep, so I want to change this from `all` to `only` and just put it on every side except for the bottom side:

```dart
padding: EdgeInsets.only(
  left: 24,
  right: 24,
  top: 24,
),
```

So what that does is it just creates a nice uniform padding around all of these widgets. So that's good.

Now the other thing is I want to change this checkbox `activeColor`, it's yellow which is in theme with what we want to do, but let's make this a bit darker. So let's go to this checkbox and let's say in the checkbox, we should be able to see the `activeColor` and let's say let's actually go for black to be honest. Yeah, that looks much better.

And one touch I want to do is, you know this text widget, right? I want to have a strikethrough. Like if I did do the task, we can show it with this checkbox, but let's also cross off this text:

```dart
Text(
  taskName,
  style: TextStyle(
    decoration: taskCompleted ? TextDecoration.lineThrough : TextDecoration.none,
  ),
),
```

So if you look at the `style` in the `TextStyle`, the `decoration` we can go for `TextDecoration.lineThrough`. There you are. Cool, so right now I actually made it to be always lined through, but we want to kind of follow whatever this checkbox is doing, right? Which is good because we have this `taskCompleted` boolean. So we can say all right in the `decoration`, depending on if the `task` is completed, if it's completed let's put a line through it, if not let's just copy this and we should just be able to see a `none` option.

Okay, so this `bool` will control this for us. So let's check this out. Cool, if I check this, then it's lined through it, and if we uncheck it, then it's back to normal. Cool, so we want to kind of put a line through it to get that dopamine hit as we do these tasks, you know?

Okay, cool. So in terms of our to-do app, it's looking pretty good so far, except for the fact that we can't add or delete a new task, right? So that's going to be the crucial bit of functionality we need. So let's focus on that one.

So first of all, let's create a `FloatingActionButton`. So if I go below the `AppBar`, you can start typing `FloatingActionButton` and the widget is also called `FloatingActionButton`:

```dart
floatingActionButton: FloatingActionButton(
  onPressed: createNewTask,
  child: Icon(Icons.add),
),
```

And we have to specify `onPressed`. If I save it, there it is. Let's give it a `child`. Sir, I want to have a plus button, maybe an add button. Yep, here it is.

And so if I click on this, if I press it, what do you want to do? I want to create a new task. So this method, let's come up here, create a new task:

```dart
void createNewTask() {
  showDialog(
    context: context,
    builder: (context) {
      return AlertDialog(
        content: Column(
          children: [
            TextField(
              controller: taskController,
              decoration: InputDecoration(
                hintText: "Add a new task",
                border: OutlineInputBorder(),
              ),
            ),
            Row(
              mainAxisAlignment: MainAxisAlignment.end,
              children: [
                TextButton(
                  onPressed: () {
                    Navigator.pop(context);
                  },
                  child: Text("Cancel"),
                ),
                TextButton(
                  onPressed: () {
                    setState(() {
                      todoList.add([taskController.text, false]);
                    });
                    Navigator.pop(context);
                    taskController.clear();
                  },
                  child: Text("Save"),
                ),
              ],
            ),
          ],
        ),
      );
    },
  );
}
```

So `void createNewTask`. Now what I want to happen when I create a new task is I want to show a dialog box so that the user can input the name of the task. Okay, so we can say `showDialog` and this is where we return an `AlertDialog`. And if I just save this, yep, there's nothing there because we didn't create it.

Now usually we can create it inside here, but again just to keep our code nice and clean, let's create this in a separate folder. So this is where the `util` comes in handy. So in the utilities, let's say `dialog_box.dart`:

```dart
import 'package:flutter/material.dart';

class DialogBox extends StatelessWidget {
  final TextEditingController controller;
  final VoidCallback onSave;
  final VoidCallback onCancel;

  const DialogBox({
    Key? key,
    required this.controller,
    required this.onSave,
    required this.onCancel,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return AlertDialog(
      backgroundColor: Colors.yellow[200],
      content: Container(
        height: 200,
        child: Column(
          children: [
            TextField(
              controller: controller,
              decoration: InputDecoration(
                hintText: "Add a new task",
                border: OutlineInputBorder(),
              ),
            ),
            SizedBox(height: 20),
            Row(
              mainAxisAlignment: MainAxisAlignment.end,
              children: [
                MyButton(
                  text: "Save",
                  onPressed: onSave,
                ),
                SizedBox(width: 8),
                MyButton(
                  text: "Cancel",
                  onPressed: onCancel,
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
```

And we're going to return an `AlertDialog` and now we can come back here and we can say `DialogBox` and press tab to Auto Import it. Okay, so this dialog box we're going to create in this file here.

So let's have a look at what we're going to do. So in the `content`, let's create a `Container`, maybe height of `200`. And the `AlertDialog` let's give it a `backgroundColor` of yellow. So let's just restart this and if I click this, cool, here it is. This is our little box that we want to have a `TextField` now.

So let's create a `Column` and I'm going to create a `TextField` to get user input. And then also below that, I want to have some buttons like a save button and also a cancel button.

Okay, so if I just save this right now, we just have a `TextField` in there, so we can just type stuff in. Cool, so the `TextField` it's fine the way it is, but I like to have a border around it. So let's say in the `decoration`, `InputDecoration`, and you can see in the `border`, I want to have an `OutlineInputBorder` which if you save, yep, I kind of want this style just having a border around it as opposed to just a line. Cool, and we can give it a `hintText`. Or maybe that's inside the `decoration` and this should be a `String`. Yep, so let's say "Add a new task". Here it is, and then if you click on it you can start typing.

And this yellow actually let's make this a little lighter. Cool, okay, looking good.

Now below that, we're going to have a `Row` of buttons. Okay, so I want two buttons: a save button and then a cancel button. So these buttons, let's actually create another separate file so that we can reuse this button widget. I'm just going to call it `my_button.dart`:

```dart
import 'package:flutter/material.dart';

class MyButton extends StatelessWidget {
  final String text;
  final VoidCallback onPressed;

  const MyButton({
    Key? key,
    required this.text,
    required this.onPressed,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialButton(
      onPressed: onPressed,
      color: Theme.of(context).primaryColor,
      child: Text(text),
    );
  }
}
```

Cool, and when we think about creating this button, what are the two things that we need? We need to know the button's name, right? And we also want to know that `onPressed`. And so for this one, I'm going to use a `VoidCallback` which is a suggested detector, like it's a method but it's going to return nothing. Okay, so remember in the other one we returned a `bool`, this one is just going to be a `void`.

And let's call it `onPressed` and let's create these constructors. And the button itself, we can actually use a `MaterialButton` here. And so the `onPressed` is going to be whatever we create in the other page, and the `child` is going to be a `Text` widget because this is just a widget and let's just give it the `text`. Cool, and the color of it, let's use the `theme` so `Theme.of(context).primaryColor`.

Okay, so now that we created a little button, let's come back to our `DialogBox`, let's say `MyButton`. And so here it is, let's press tab to Auto Import it. And the `text`, the first one I want it to be a "Save" button and on the `onPressed`, let's just execute nothing for now. And let's create another one down here saying "Cancel".

So here's our two buttons. Now I actually want to have it more on the right-hand side. I want to have it like on the end. And also this column, but `spaceEvenly`. Cool, and actually we want to have a bit of a gap here, so I'm gonna put in a `SizedBox` with a width of just `8`. I guess, yeah, I just want a bit of a gap there, maybe like `8`.

Now when the user types some stuff in here, how do we access this bit of text? Well, let's go to our `TextField` and you can see that there is a `controller`. So we can give it a `controller`. Now I want to be able to access this `controller` in my `HomePage`, so I'm just going to create the `controller` as a constructor. So when you create this `TextField`, you need to give it a `controller` and we can give this `controller` to this guy.

And so what we did is if you come back to the `HomePage`, you can see that the `DialogBox` has a red squiggle because we have to give it a `controller`. So I'm going to create my `TextEditingController`:

```dart
TextEditingController taskController = TextEditingController();
```

And give this `controller` to this guy. Cool, so this would give us access to whatever we type in here.

Now we now need to create the method for save and cancel. Okay, so coming back to our `DialogBox`, right now if I press save and I press cancel, it executes nothing. So let's create the methods here:

```dart
class DialogBox extends StatelessWidget {
  final TextEditingController controller;
  final VoidCallback onSave;
  final VoidCallback onCancel;

  const DialogBox({
    Key? key,
    required this.controller,
    required this.onSave,
    required this.onCancel,
  }) : super(key: key);

  // ...
}
```

All right, so let's say `void` callback `onSave`, `void` callback `onCancel`. We require this `onSave`, we require this `onCancel`. Let's get rid of this `const` tag. And this method, let's pass through to this guy, cancel method give to this button.

So again, what did we just do? We now come back to the `HomePage`, our `DialogBox` has a red squiggle because we need to create these two methods:

```dart
void saveNewTask() {
  setState(() {
    todoList.add([taskController.text, false]);
  });
  Navigator.pop(context);
  taskController.clear();
}

void cancelTask() {
  Navigator.pop(context);
  taskController.clear();
}
```

So `onSave`, let's say just save new tasks which we haven't created. And on the cancel, we could create a new method but this one is just going to execute one line of code. So I'm just going to say `Navigator.pop(context)`. And what that does is it just dismisses this dialog box.

For this one, we'll create a new method though. Now when we click save, so let's say I want to do a couple things. If I just `setState`, I want to add whatever's in here into this list. Okay, so let's say `todoList.add` and we're going to add a `List` because the first thing is going to be the `controller.text`. So remember the `controller` is what we can use to access this bit of text. Cool, and if you're going to add a new task, then obviously you haven't completed the task, right? So let's just say it's `false` for the `bool`.

Cool, and let's see how this looks. So if I say "Add a new task", let's say "Code a new app" and I hit save, you can see actually behind it, if you look carefully, it created the new task. But I want to dismiss this dialog box. So let's say `Navigator.of(context).pop()`. Okay, so let's just restart this again. "Code new app", hit save, dismisses the dialog, and we just added a new task to this list.

Cool, and actually one last thing is if I click this button again, it still says "Code new app" which we want to clear. So go to the `controller` and just `clear()` it. Okay, sweet.

So now we can add new tasks, right? Like let's just add this and let's say "Code app" and we can keep adding this stuff. Now let's actually have a way to remove a task. So obviously we can check off the checkbox and say we did it, but maybe we want to be able to just delete it entirely.

So this one, what we're going to do is if I go back to my `TodoTile`, I know a perfect widget for this. If you go to your `pubspec.yaml`, let's just include one dependency because this will make your app feel nice and good. Under the `cupertino_icons`, it's called `flutter_slidable`:

```yaml
dependencies:
  flutter:
    sdk: flutter
  flutter_slidable: ^1.2.0
```

And we're going to go with version number, let's go with `1.2.0`. So again, I made a separate tutorial covering just this slidable widget, so check that out if you need, I'll link it below. But I can show you here real quick what we need to do.

So save this `pubspec.yaml` and close it. And now go to the `Container` of our `TodoTile`. So that's just this tile here. I'm going to wrap this `Container` in a widget called `Slidable`:

```dart
return Slidable(
  endActionPane: ActionPane(
    motion: StretchMotion(),
    children: [
      SlidableAction(
        onPressed: (context) {
          // Delete function
        },
        icon: Icons.delete,
        backgroundColor: Colors.red,
        borderRadius: BorderRadius.circular(12),
      ),
    ],
  ),
  child: Container(...),
);
```

There it is. So what this does is you can actually specify this `endActionPane`, there's a `startActionPane` and an `endActionPane`. So that just means dragging from the left or are you dragging from the right. So I want to drag from the right, the `end`. And here we're going to give it an `ActionPane`. And if you have a curiosity, just hover over this to see what it requires. You can see `motion` and I need to give it `children`, right? For the `motion`, if you look at the actual package, there's a few different animations I guess you could go for, and the one I want to go for is just a `StretchMotion`. And then the `children` - so in the `children`, if you slide, you can have multiple options, but I just want to have one option. So `SlidableAction` and then the point of this `SlidableAction` is to delete this task. So I'm going to say a delete function is what we need to do and we need to give it an `icon`, let's go with `Icons.delete`, and also maybe a `backgroundColor`, let's go with like a red.

Cool, so if I come up here, every time we create a `TodoTile`, we need to give it a `taskName`, a `bool` of if the task is completed or not, and this `onChanged` just to check this on and off. Right, now let's create one more function which if you hover over the `onPressed`, it wants this type of function - `Function(BuildContext context)` - and I called it a `deleteFunction`.

Okay, so let's make sure to require that as well:

```dart
final Function(BuildContext)? deleteFunction;
```

And so if I come back to my `HomePage` now, we should have a red squiggle somewhere on this `TodoTile`. So the `deleteFunction`, what should happen if we delete it? I don't know why it's called `context`, but I'm just going to change the name of it to be `context`.

And let's create a new task called `deleteTask` which we haven't created:

```dart
void deleteTask(int index) {
  setState(() {
    todoList.removeAt(index);
  });
}
```

So `void deleteTask` and we actually want to know which task we're looking at, so let's require an `index`. Right, so is it zero, one, two, or three? Let's give it the `index`. And the way to delete a task is basically to just remove it from this list, right? So let's say `setState` and `todoList.removeAt` because this is going to require an `index` which we already gave it.

So let's check this out. Let's restart this. Okay, so we've got these two things. And actually let's check this. Hey, there it is. So you can see this is what the `Slidable` widget does. Again, it's super sharp and I hate sharpness. Let's come back to the `SlidableAction` and it's already got a `borderRadius` property. My man! All right, that's what I'm talking about.

Cool, so these were the default tasks that we always going to have when we open up the app, right? But now we can just delete it and we can have no tasks at all, which is good. This will be a nice functional standalone app.

Cool, so our app looks like it's working pretty well, but one thing you'll realize is let's say I add a new task here and so I've got three tasks, but if I close this app completely and open it again, it's just going to come to the default. So it doesn't have any memory. So that's why we're going to use the Hive local database so that we can store some of this information on the phone.

So I've made a separate tutorial on Hive itself, so check that out, I'll link it below. But I can show you real quick how we can use this in our to-do app.

So the first thing is to go to your `pubspec.yaml` and let's add the dependencies in:

```yaml
dependencies:
  flutter:
    sdk: flutter
  hive: ^2.2.3
  hive_flutter: ^1.1.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  hive_generator: ^2.0.0
  build_runner: ^2.3.3
```

So you've got to add these two dependencies: there's this `hive` and also the `hive_flutter`. And we actually also need to add it under these `dev_dependencies`. So again, check out my Hive tutorial for more detail. This is just straight from the documentation.

And we have to do a little bit of setting up. So if you go to your `main` function, let's initialize Hive:

```dart
void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Hive.initFlutter();
  await Hive.openBox('mybox');
  runApp(MyApp());
}
```

So let's start typing `Hive` and if you click, let's import the library we just put in the `pubspec.yaml` and you should be able to see this `initFlutter`. Cool, and we actually also need to make this function `async` and we can `await` this. So that's how we initialize Flutter.

And we also need to open the box, or I guess open a box. So we can say like `var box = await Hive.openBox('mybox')`. And here we can create a new box, so we can call it whatever you want. Let's just say `'mybox'`.

And so if you come to our `HomePage`, if you ever need to reference this box, we can store it in a variable:

```dart
final myBox = Hive.box('mybox');
```

So let's make sure to import `Hive` here as well.

Cool, now while we're doing some database work, let's actually create a new file, create a new folder here called `data`, and let's create a new file called `database.dart`. And in this, I'm going to create a new class:

```dart
import 'package:hive/hive.dart';

class TodoDatabase {
  List todoList = [];

  // Reference our box
  final myBox = Hive.box('mybox');

  // Run this method if this is the first time ever opening this app
  void createInitialData() {
    todoList = [
      ["Make tutorial", false],
      ["Do exercise", false],
    ];
  }

  // Load data from the database
  void loadData() {
    todoList = myBox.get("todoList");
  }

  // Update the database
  void updateDatabase() {
    myBox.put("todoList", todoList);
  }
}
```

So let's separate our `HomePage` UI from the database-related stuff. Okay, so let's reference the box as we did earlier and we're going to need to import Hive here as well.

Let's open the box which we created `myBox`. When it comes to this `todoList`, so "Make tutorial" and "Do exercise" is the default tasks that we can have when the user first opens the app. In the history of the app, like the very first time, so this is going to be the default information, right?

So I'm actually going to say let's say like `List todoList` and let's just start with an empty list here. And without doing any more customization, I actually want to now delete this list, but all of our other code requires us to work with our list, right? So what I'm going to do is I'm going to say `TodoDatabase` and I'm going to create an instantiation of our database:

```dart
TodoDatabase db = TodoDatabase();
```

So `TodoDatabase` I'm just going to call it `db` for database. And we can create an instance of this class. Okay, so we're going to have this `todoList` that we can access. So all of these red squiggles of the `todoList` we had before, you can just put `db.` in front of it. Okay, so this is the sort of overall to-do list we can use.

Okay, now we need three methods here. So the first one is `createInitialData` - so this is going to be used if we run this method, if this is the first time opening this app, first time ever opening this up. And if this is the first time opening this app, let's just say `todoList` is and let's put our default tasks: "Make tutorial" and it's `false`, "Do exercise" and it's also `false`. So if this is the first time the user has ever opened up the app, then let's just show these default tasks just to give the user idea on what this app is actually doing.

Now the other method is we need to `loadData` from the database, right? So `void loadData` and just before you fill this out, we also need to `updateDatabase`. Okay, so if the user makes any changes, we also want to update it in our Hive database.

Okay, so if this is the first time running the app, then the `todoList` is going to be these two tasks. Now anytime after the first time the user opens it, it would mean that we already have some information in our database, right? So let's say `todoList = myBox.get('todoList')`.

And same thing with the updating the database - like if I make any changes, if I check these off, then that means our `todoList` would have changed. And so I want to update the database. So let's say `myBox.put('todoList', todoList)`. Okay, so it goes two ways: we can update the database and then we can also get the data from our database.

Okay, so how does this actually work? So now that we've set up these three basic methods, if we come back to the `HomePage`, what we really need to do is to look at the `initState`. So the initial state, so when the app first runs, we have to do a couple checks:

```dart
@override
void initState() {
  super.initState();

  // If this is the first time ever opening the app, create default data
  if (myBox.get("todoList") == null) {
    db.createInitialData();
  } else {
    // There already exists data, so load it
    db.loadData();
  }
}
```

Okay, so I want to say if this is the first time ever opening the app, create default data. Right, so how do we do this check? Well, let's just reference the box and we're going to check in `myBox` and let's get this key value. Now if this is `null`, right, if there's nothing in there under the `todoList`, then that means we've never stored any information. So this is the first time ever opening the app. So if that's the case, then let's just go to the database and `createInitialData` which will execute this and give us some default data. And then `else`, whoops, else there already exists data, so this is not the first time that the user has opened the app, then I can say `db.loadData()` and this will execute this function and it'll go to the `myBox` and if there's something in the `todoList`, then let's put it in our list here.

Cool, and then finally we have the `updateDatabase`. So this is kind of going from our app session data to giving it to our Hive database. And so I actually want to execute this anytime the user makes a change. So anytime like if the checkbox happens or they add a new task, anytime the user makes an interaction, then let's update the database.

Okay, so the checkbox was changed, then let's update the database. Save a new task, update the database. And create new tasks, where good. If we delete, then update the database.

Awesome, so this should work. So I'm going to let's restart this. Cool, so this is the first time opening the app. So let's just say I'm going to check these off and let's see if it remembers. Hey, and there it is. So it stores the memory. So if I have a new task, "New task", and I create it here and I kill this app and open it again, it's still in the memory. So this is how we use some local database storage to make our app more functional.

Hey, what's up? Welcome back to another quick Flutter tutorial. In this one, I'm going to show you how to code an e-commerce app like this sneaker shop I coded up, where the user can browse through the shoes for sale and add them to the cart. The user can also of course remove items from the cart. So let me show you how to do this by jumping into the code.

So I've opened up a brand new Flutter project and you should just get this demo Flutter app. So what I'm going to do is the first thing is to prepare some images we might need. So I've got that in this folder and I've got four different shoes and also a Nike logo. So I just got this off the internet. So make sure to just prepare some images and go to your project library and let's drag this image folder in.

So let's come back to our project and tell the `pubspec.yaml` if you scroll down, you can see the `assets`. So just comment this out and tell it to import some images in:

```yaml
flutter:
  assets:
    - images/
```

Cool, so now everything below the `main` function I'm just going to delete and let's create this from scratch.

So let's create our `MaterialApp` and for the `home`, the first thing I want to display is actually the `IntroPage`:

```dart
void main() {
  runApp(MyApp());
}

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: IntroPage(),
    );
  }
}
```

So let's create a new folder called `pages` and create `intro_page.dart`. And so this will just be that nice greeting message at the beginning. So let's make sure to import this.

```dart
class IntroPage extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.grey[200],
      body: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Padding(
            padding: EdgeInsets.all(20),
            child: Image.asset(
              "images/nike_logo.png",
              height: 200,
            ),
          ),
          SizedBox(height: 40),
          Text(
            "Just Do It",
            style: TextStyle(
              fontSize: 32,
              fontWeight: FontWeight.bold,
            ),
          ),
          SizedBox(height: 20),
          Text(
            "Brand new sneakers and custom kicks\nmade with premium quality",
            textAlign: TextAlign.center,
            style: TextStyle(
              fontSize: 16,
              color: Colors.grey[600],
            ),
          ),
          SizedBox(height: 40),
          GestureDetector(
            onTap: () {
              Navigator.push(context, MaterialPageRoute(builder: (context) => HomePage()));
            },
            child: Container(
              padding: EdgeInsets.symmetric(horizontal: 40, vertical: 16),
              decoration: BoxDecoration(
                color: Colors.black,
                borderRadius: BorderRadius.circular(12),
              ),
              child: Text(
                "Shop Now",
                style: TextStyle(
                  color: Colors.white,
                  fontWeight: FontWeight.bold,
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}
```

Now for the `backgroundColor`, I'm going to go for a bit of a light gray as opposed to a completely white background. And in the `body` of the `Column`, we're going to have the logo at the top and let's just have a bit of information like some text on the bottom and a button so that the user can enter the app.

So starting with the logo, this is just going to be our image. This one right here. Now we can control the `height` of this image and also let's make sure to center the column. Cool, and maybe we could add some padding around this as well. Sweet.

Now let's use some `SizedBox`es. So this will just be some empty space and below that, let's have a title. So let's say "Just Do It". Now this one I want to make a little bit bolder and bigger and create some more space. And for the `subtitle`, let's say something else like "Brand new sneakers and custom kicks made with premium quality". And this doesn't have to be bold, it can be a bit smaller and maybe let's make it gray.

Cool, and also let's center this alignment and I'm just going to add some padding on the sides here. There we go. Cool, now the last thing is the "Start Now" button. So this one I'm just going to create using containers and let's say like "Shop Now". And let's create a bit of a dark button. Now that means our text should be white. And let's of course curve the corners here.

Cool, now this is looking really good. Now let's just go to this container and wrap it in a `GestureDetector` and if the user taps this button, then let's navigate to a new page. So we're going to go to `HomePage` which we haven't created yet.

Now for this `Column`, I'm going to space this out. Now I'm just going to comment this out for a second and if I save this, you can see it's spaced out nicely.

So now let's create our `HomePage` and import it:

```dart
class HomePage extends StatefulWidget {
  @override
  _HomePageState createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.grey[200],
      body: pages[selectedIndex],
      bottomNavigationBar: MyBottomNavBar(
        onTabChange: (index) {
          setState(() {
            selectedIndex = index;
          });
        },
      ),
    );
  }
}
```

Cool, so now we should have a blank app inside. So far so good.

So now in the `Scaffold`, the first thing I'm going to do is to create the bottom navigation bar. So I'm actually going to import a Google navbar and I've made separate tutorials for this one, so check that out if you need. But I think this one looks pretty modern.

So I'm going to create this in a separate folder called `components`:

```dart
import 'package:flutter/material.dart';

class MyBottomNavBar extends StatelessWidget {
  final Function(int)? onTabChange;

  const MyBottomNavBar({
    Key? key,
    required this.onTabChange,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: EdgeInsets.all(20),
      padding: EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(20),
        boxShadow: [
          BoxShadow(
            color: Colors.grey.withOpacity(0.3),
            spreadRadius: 5,
            blurRadius: 10,
          ),
        ],
      ),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceAround,
        children: [
          IconButton(
            onPressed: () => onTabChange!(0),
            icon: Icon(Icons.shop),
            color: Colors.grey[700],
          ),
          IconButton(
            onPressed: () => onTabChange!(1),
            icon: Icon(Icons.shopping_cart),
            color: Colors.grey[700],
          ),
        ],
      ),
    );
  }
}
```

So let's call it `my_bottom_nav_bar.dart` and it's going to be the G-nav there it is. And so for the `tabs`, I'm going to have pretty much two tabs. So the first G-button is going to be home or shop, let's call it. And the other one is going to be the cart.

Okay, so now we can go to the `bottomNavigationBar` here and import this. Sweet, so you can see there it is at the bottom.

Now let's just decorate this up a little bit. It says gray there for the unselected options and if it's selected, then make the gray bit darker. Also, let's have a bit of a border here and fill in the colors.

Cool, which reminds me, the `backgroundColor` of the `HomePage`, let's make it the same light gray. Cool, now one thing I like doing with this one is the `mainAxisAlignment` to be in the `center`. I actually like this in the middle because we only have two options anyway.

Cool, and let's just add some `padding` and the `borderRadius` seems very round, so you can make this a little sharper if you like. Yeah, I like that kind of squared off look a little bit better.

Sweet, now the main thing here is really the `onTabChanged` value. So this function right, let's just copy it to the top and require it. Right, so if you come back to the `HomePage`, we should have a red squiggle because we have to fill out this `onTabChange`. So for this, I'm just going to change this to `index`. Now this is just basically for navigating the bottom bar.

So let's try to create the stuff up here now. The first thing is I need to have an `int` to keep track of the `selectedIndex`, right? So starting at zero:

```dart
int selectedIndex = 0;
```

Let's have a method to update our `selectedIndex`. Right, so zero for the home and one for the cart. So with a given `index`, let's just update it using a quick `setState`:

```dart
void navigateBottomBar(int index) {
  setState(() {
    selectedIndex = index;
  });
}
```

Cool, so now that we've got that taken care of, we need to have some pages that we can navigate between, right? So the first thing is a `ShopPage` which we haven't created, and the second one is the `CartPage` which we also haven't created. So let's do that now.

So for now, what I'm going to do is I'm just going to create some text in the middle just so I can see this working:

```dart
final List<Widget> pages = [
  ShopPage(),
  CartPage(),
];
```

Okay, so if I save this and it looks like it's not showing and that's because we have to give it to the `body`. So now if you give the `pages` to your `body`:

```dart
body: pages[selectedIndex],
```

You can see now we go from shop to cart. So everything is set up nicely. So now we can just fill out in the `ShopPage` file.

Now just before we do that though, let's fill out one last sort of setting up, which is if I create an `AppBar` here for the `leading`, I want to have a drawer icon, so like a menu icon:

```dart
appBar: AppBar(
  backgroundColor: Colors.transparent,
  elevation: 0,
  leading: Builder(
    builder: (context) => IconButton(
      icon: Icon(Icons.menu),
      onPressed: () {
        Scaffold.of(context).openDrawer();
      },
    ),
  ),
),
```

There it is. If I press this, I want to open up the drawer. So the `backgroundColor` for this, I actually wanted to be transparent, `elevation` also zero. So I basically don't want to see an `AppBar`, but I do want to see that menu icon. So if you want to open up the drawer, you can say `Scaffold.of(context).openDrawer()`.

And just create a blank drawer here:

```dart
drawer: Drawer(
  backgroundColor: Colors.grey[900],
  child: Column(
    mainAxisAlignment: MainAxisAlignment.spaceBetween,
    children: [
      Column(
        children: [
          DrawerHeader(
            child: Image.asset(
              "images/nike_logo.png",
              color: Colors.white,
              height: 100,
            ),
          ),
          Divider(color: Colors.grey[800]),
          ListTile(
            leading: Icon(Icons.home, color: Colors.white),
            title: Text("Home", style: TextStyle(color: Colors.white)),
            onTap: () {
              Navigator.pop(context);
              // Navigate to home
            },
          ),
          ListTile(
            leading: Icon(Icons.info, color: Colors.white),
            title: Text("About", style: TextStyle(color: Colors.white)),
            onTap: () {
              Navigator.pop(context);
              // Navigate to about
            },
          ),
        ],
      ),
      Padding(
        padding: const EdgeInsets.all(20.0),
        child: ListTile(
          leading: Icon(Icons.logout, color: Colors.white),
          title: Text("Logout", style: TextStyle(color: Colors.white)),
          onTap: () {
            Navigator.pop(context);
            // Handle logout
          },
        ),
      ),
    ],
  ),
),
```

So let's try this out. So it looks like we have a bit of an error and that's because we should wrap this button in a `Builder`. Okay, sweet, so there it is, there's our drawer.

So now we can start decorating this drawer. So this one I want to make a bit darker and let's have a `Column` of like the logo and some other pages we can go to. Cool, and if you didn't know, you can actually change the color of an image which I'm gonna do. And let's create a quick `Divider` here. So this one's just a line, that's all it is.

Cool, and believe beneath this, we can now create other pages. So let's just create some `ListTile`s here and so we can have a "Home" tab. Let's create some padding and everything is dark, so let's just make this white. And we can copy this and maybe create just a couple more. So this one is going to be highly dependent on your app, right? Like what pages you want your app to include. So I'll just show you how to sort of set this up and then you can decide on what buttons you want here.

So I'm just gonna have these three buttons: "Home", "About", and "Log Out". Now I want the "Log Out" at the very bottom, so I'm going to wrap everything on the top in another `Column` and then let's space out this entire overall `Column`. Cool, so that way we can push the log out to the bottom.

So let me know or comment below if you have any questions, I'm happy to come and explain this in more detail if you need.

Okay, so now we can come back to the `ShopPage` and start filling this out. So again, let's have a bit of a plan. On the top of my `Column`, I want a search bar and then I want a bit of a nice message and then the "Hot Picks" which is the list of shoes.

So for the search bar, I'm not actually going to incorporate the functionality of a search bar here, but let's just include it anyway because we might need it later on. And building UIs with Flutter is just so fun:

```dart
class ShopPage extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(20.0),
            child: Container(
              padding: EdgeInsets.symmetric(horizontal: 16),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(12),
              ),
              child: TextField(
                decoration: InputDecoration(
                  hintText: "Search for shoes...",
                  border: InputBorder.none,
                  icon: Icon(Icons.search),
                ),
              ),
            ),
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20.0),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  "🔥 Hot Picks",
                  style: TextStyle(
                    fontSize: 24,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                Text(
                  "See all",
                  style: TextStyle(
                    color: Colors.blue,
                  ),
                ),
              ],
            ),
          ),
          Expanded(
            child: ListView.builder(
              scrollDirection: Axis.horizontal,
              itemCount: 4,
              itemBuilder: (context, index) {
                return ShoeTile(shoe: shoeList[index]);
              },
            ),
          ),
        ],
      ),
    );
  }
}
```

Make sure to curve these borders. Okay, so that's the search bar. And then underneath, I just want to have a little message here. I saw this at a Nike shop before, I thought it was pretty cool. I think it's like a Michael Jordan quote but yeah: "Everyone flies, some fly longer than others." Just a nice cute little message.

Okay, finally now for the main part of this entire app is this "Hot Picks". So let's put in some text first. I'm gonna put in a fire emoji and make this have the "See all" option as well on the side. And let's change up the style. Now for the "See all", I think this one could be like blue.

Sweet, now underneath these, we can now have a list of shoes. Cool, so I want to use an `Expanded` list to fill up the rest of the space and we're going to return a `ShoeTile` which I'm going to create now in my components.

So basically a `ShoeTile`, I just want like a kind of card to display the shoe and the price and all that stuff. So let's try that now.

Now with a given shoe, we should be able to fill out the `ShoeTile`. Now this is a good time for us to actually create the models. So let's go to our library and create a folder called `models` and what models is is basically say the first one is going to be `shoe.dart`:

```dart
class Shoe {
  String name;
  double price;
  String imagePath;
  String description;

  Shoe({
    required this.name,
    required this.price,
    required this.imagePath,
    required this.description,
  });
}
```

So that's the main sort of product for our app. And so we can create a class for a `Shoe`. And what do different shoes have? The different shoes have a different `name`, different `price`, they have a different `image`, and also a different `description`. So let's create the constructors for this so that we can create it in other places.

Cool, so now we can import this `ShoeTile`:

```dart
class ShoeTile extends StatelessWidget {
  final Shoe shoe;

  const ShoeTile({
    Key? key,
    required this.shoe,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: EdgeInsets.only(left: 20),
      width: 200,
      decoration: BoxDecoration(
        color: Colors.grey[200],
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        children: [
          ClipRRect(
            borderRadius: BorderRadius.circular(12),
            child: Image.asset(shoe.imagePath, height: 150),
          ),
          Padding(
            padding: const EdgeInsets.all(12.0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  shoe.name,
                  style: TextStyle(
                    fontSize: 18,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                Text(
                  shoe.description,
                  style: TextStyle(color: Colors.grey[600]),
                ),
                SizedBox(height: 8),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      "\$${shoe.price}",
                      style: TextStyle(
                        fontSize: 16,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                    GestureDetector(
                      onTap: () {
                        // Add to cart
                      },
                      child: Container(
                        padding: EdgeInsets.all(8),
                        decoration: BoxDecoration(
                          color: Colors.black,
                          borderRadius: BorderRadius.only(
                            topLeft: Radius.circular(12),
                            bottomRight: Radius.circular(12),
                          ),
                        ),
                        child: Icon(Icons.add, color: Colors.white),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
```

So with a given `shoe`, let's create a `Container` here and let's just add some margin to the left-hand side because I don't want it stuck on the left side of the screen. Cool, and for the `child`, I'm going to create a `Column`.

And for a bit of a plan, let's say I want to have a shoe picture and then the description underneath and then the price below that and also a button to add to the cart. So let's start with the image of the shoe picture. That should just be with a given `shoe` we can get the `imagePath` part of that shoe.

So let's actually come back to the `ShopPage` and pass through this `shoe`. Okay, so what I mean is we can create a new shoe here, right? So in the `ListView.builder`, when we go through the `index` starting from zero to however many shoes we have, we can go through the image file.

So just as an example, we can create a shoe here and give this shoe to our `ShoeTile`. So if I just save this, by the way if it's not loading, forgot to do the `itemCount` here. So just say like `4`. And the `scrollDirection`, I actually want to change it from `vertical` to `horizontal`.

And it looks like something on the top corners look a little weird. I think it might be because of the image. Let's wrap this image in a `ClipRRect` to curve the corners.

Now for the description, this case `shoe.description` and this one can be kind of gray. Okay, now for the bottom part of the `ShoeTile`, I'm gonna create a `Row` and a `Column` at the beginning which contains the `name` and then the `price` below that. So let's just save this as we go along.

Now you see that plus button, I want to go to the `Row` and say `spaceBetween` to push it to the end. And then here, let's see in the `Column`, let's do the same thing.

Now for the plus button, I want to wrap it in a `Container` because I want to kind of give it some color. So in the `decoration`, let's say black which means my plus button should be white. And I want to sort of use a `borderRadius` but only for the top-left and bottom-right. Yeah, that's the kind of look I want to go for.

And now looking at the left-hand side, let's align this to the `start` and space this out a little bit and change up the style. So the `name` of the shoe should be much bigger. And let's add padding just to the left-hand side. Okay, and also let's align the `crossAxisAlignment` to the `start`.

Okay, this is looking pretty good. Now I'm just going to add a quick divider at the bottom just to give us some space.

Cool, so now it's time for us to create a new model called `cart`:

```dart
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

class Cart extends ChangeNotifier {
  // List of shoes for sale
  final List<Shoe> shoeShop = [
    Shoe(
      name: "Zoom Freak",
      price: 236,
      imagePath: "images/zoom_freak.png",
      description: "The perfect shoe for fast breaks and quick cuts.",
    ),
    Shoe(
      name: "Air Jordan",
      price: 350,
      imagePath: "images/air_jordan.png",
      description: "The classic that started it all.",
    ),
    Shoe(
      name: "Kyrie",
      price: 270,
      imagePath: "images/kyrie.png",
      description: "Designed for handles and quick moves.",
    ),
    Shoe(
      name: "KD Trey",
      price: 290,
      imagePath: "images/kd_trey.png",
      description: "Built for versatility and shooting.",
    ),
  ];

  // List of items in the user's cart
  List<Shoe> userCart = [];

  // Get methods
  List<Shoe> get shoeList => shoeShop;
  List<Shoe> get userCartList => userCart;

  // Add item to cart
  void addItemToCart(Shoe shoe) {
    userCart.add(shoe);
    notifyListeners();
  }

  // Remove item from cart
  void removeItemFromCart(Shoe shoe) {
    userCart.remove(shoe);
    notifyListeners();
  }
}
```

So I'm going to create a class here and just a bit of a plan again: we want a list of shoes that are for sale, we want the list of items that the user put in the cart, and then a couple methods, so a couple `get` methods. So getting the list of shoes for sale and getting what's in the cart. And then what the user can manipulate is adding items to the cart as well as removing items from the cart. So this should be the functionality of the app.

So starting with the `shoeShop`, it should be a list of shoes. I'm just going to create the four different shoes that we have. Okay, so the "Zoom Freak", let's say the `price` is `236`. And then for the `description`, I'm just getting this off the Nike website but you can put in any bit of text here. And the `imagePath` is where our shoe is.

Okay, so I'm just going to go ahead and fill this out for the four different shoes that we've got. So we've got the Air Jordans, the Zoom Freak which we started with, then the Kyrie, and KD Trey. So yep, let me just go ahead and fill this out.

Cool, now the list of items in the user's cart. So again, this is also a list of shoes and for the user cart, it'll be just blank at the beginning, nothing in the cart. And then we can also get the shoe list, so let's just return the `shoeShop`. And we can also get the user cart, so let's just return the `userCart`.

And for the two methods that the user can manipulate is adding an item to the cart which we would need to know which shoe that they're adding, and then also same thing for the removing.

So let me know if you have any problem understanding any bit of this code, just comment below, I can help you out.

Now I'm gonna come back to my `pubspec.yaml` and I'm going to import this package called `provider` which is a very simple common state management in Flutter:

```yaml
dependencies:
  flutter:
    sdk: flutter
  provider: ^6.0.3
```

So I'm just going to do the sort of setting up here. So in the `main` function, let's wrap this in the `ChangeNotifierProvider`:

```dart
void main() {
  runApp(
    ChangeNotifierProvider(
      create: (context) => Cart(),
      child: MyApp(),
    ),
  );
}
```

And coming back to the cart model, let's extend the `ChangeNotifier` and also notify the listeners anytime we need to update the state. Cool, so we need this to sort of deal with having a lot of different states in a few different pages like the cart as well as the shop page.

So if you come to our `ShopPage`, we can now wrap everything in a `Consumer` so that we can consume the data:

```dart
class ShopPage extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Consumer<Cart>(
      builder: (context, cart, child) {
        return Column(
          children: [
            // Search bar
            Padding(
              padding: const EdgeInsets.all(20.0),
              child: Container(
                padding: EdgeInsets.symmetric(horizontal: 16),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(12),
                ),
                child: TextField(
                  decoration: InputDecoration(
                    hintText: "Search for shoes...",
                    border: InputBorder.none,
                    icon: Icon(Icons.search),
                  ),
                ),
              ),
            ),
            // Message
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 20.0),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    "🔥 Hot Picks",
                    style: TextStyle(
                      fontSize: 24,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  Text(
                    "See all",
                    style: TextStyle(color: Colors.blue),
                  ),
                ],
              ),
            ),
            // List of shoes
            Expanded(
              child: ListView.builder(
                scrollDirection: Axis.horizontal,
                itemCount: cart.shoeList.length,
                itemBuilder: (context, index) {
                  Shoe shoe = cart.shoeList[index];
                  return ShoeTile(shoe: shoe);
                },
              ),
            ),
          ],
        );
      },
    );
  }
}
```

So if you look at this `value`, we can say okay, coming to the `ListView.builder` here, this one right here we kind of manually input it in, right? So what I'm going to do is instead of this part, let's get `value`, let's get this shoe list, let's look at the `index`. Okay, and the `index` is going from zero to the `itemCount` that was specified. Cool, and there it is.

One thing I can just see in the `ShoeTile`, I should add some padding here. Wait, now this plus button we need to make it clickable. So let's wrap this in a `GestureDetector`. But you know if I come back to my `ShoeTile`, we have an `onTap` function:

```dart
GestureDetector(
  onTap: () {
    // Add to cart functionality
    cart.addItemToCart(shoe);
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: Text("Successfully added!"),
        content: Text("${shoe.name} has been added to your cart."),
        actions: [
          TextButton(
            onPressed: () {
              Navigator.pop(context);
            },
            child: Text("OK"),
          ),
        ],
      ),
    );
  },
  child: Container(...),
)
```

So let's add `shoe` to cart and let's give it an individual `shoe`. So we haven't created this method, so let's come to the top and let's create the adding the shoe to cart method. So we've created it, we just need to access it using our provider. So you can see here the `addItemToCart` and then we can just give it the `shoe`.

Now one thing sort of good user experience is you should let the user know something happened. So if you added it to the cart, let's just create a `showDialog` and say "Successfully added". Okay, so let's check this out. Yay, there it is.

Cool, and then now if I come back to my cart, we should display it here. So let's go to your `CartPage` and let's use a `Consumer`:

```dart
class CartPage extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Consumer<Cart>(
      builder: (context, cart, child) {
        return Column(
          children: [
            Padding(
              padding: const EdgeInsets.all(20.0),
              child: Text(
                "My Cart",
                style: TextStyle(
                  fontSize: 24,
                  fontWeight: FontWeight.bold,
                ),
              ),
            ),
            Expanded(
              child: ListView.builder(
                itemCount: cart.userCartList.length,
                itemBuilder: (context, index) {
                  Shoe shoe = cart.userCartList[index];
                  return CartItem(shoe: shoe);
                },
              ),
            ),
          ],
        );
      },
    );
  }
}
```

And we're going to create a `Column` here. So let's just have a bit of a heading here that says "My Cart". And then below that, after some space, let's have an `Expanded` `ListView`. So `Expanded` will just fill up the rest of the space. And in the `ListView`, let's do something similar, let's get each shoe and return the `CartItem`. So we can get the individual shoe from the user cart.

Okay, and return the `CartItem`. So this one I'm going to actually separate out the code in a different file. I'm just going to create it in my components and so the `CartItem` when given a shoe:

```dart
class CartItem extends StatelessWidget {
  final Shoe shoe;

  const CartItem({
    Key? key,
    required this.shoe,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: EdgeInsets.all(10),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
      ),
      child: ListTile(
        leading: Image.asset(shoe.imagePath, height: 50),
        title: Text(shoe.name),
        subtitle: Text("\$${shoe.price}"),
        trailing: IconButton(
          onPressed: () {
            // Remove item from cart
            Provider.of<Cart>(context, listen: false).removeItemFromCart(shoe);
          },
          icon: Icon(Icons.delete),
        ),
      ),
    );
  }
}
```

Let's create a little tile here to display in the cart page. So I'm just going to use a `ListTile` again and for the `leading`, let's put in a little image of the shoe. Okay, and also let's display the shoe `name` and also the `price` underneath it.

Okay, so if I save this, I can add it and it looks like we have a bit of an error and that's because we didn't do an `itemCount`. So let's get the `userCart` and just the `length` of the `userCart`. Cool, and you can see if I add it like in the cart, we have it. So if I had another shoe, then we have it in the cart as well. So there it is.

Now let's just decorate this out real quick. Add some `margin` and the `borderRadius` - those are the main things that I like to decorate. Cool, now one thing is I need to change this `crossAxisAlignment`, I need to add a deleting button.

So in the `trailing` of this `ListTile`, let's add in an `IconButton` and we need to allow the user to remove this item from the cart, right? So let's create this method. Oh, this one needs to go in an `IconButton`. Cool, so let's use a `Provider` and access our method that we created before and give it the `shoe`. And there it is, there's that delete button.

So now we can delete, so we can add and we've got the shoes here and we can also remove them. Cool, and so that's the basic functionality that's done. So I think the aesthetic also looks pretty good.

So let me know what you guys think. If you made it this far into the course, congratulations. That type of perseverance and work ethic is what will make you a good coder. I hope you learned a lot during this course.

And before I send you off, I just wanted to give a few final ideas and thoughts.

The first thing is with any skill, it takes time to gain expertise. So the most important thing is that you are coding consistently. Make it a daily habit to code a little bit every day.

And the second thing is start small and build. It's good to have ambitious goals, but to get there we have to start collecting small wins under our belt. The most common way for people to lose interest is if it's too difficult. So try to aim for a flow state level of challenge - just hard enough to keep you interested and just easy enough that you can continue making progress.

And thirdly, the internet and AI are your friends. As Naval Ravikant says, "The resources to learn are abundant, but the desire to learn is scarce." There is something to be said about someone who is curious and self-motivated. They have the ability to just figure things out. And that's actually the most important skill in coding and programming - the ability to just figure things out without waiting for someone else to teach them.

And finally, if you like this style of content, you should definitely check out my YouTube channel at Mitch Koko for more Flutter content and tutorials. Good luck with your coding journey. Peace!
