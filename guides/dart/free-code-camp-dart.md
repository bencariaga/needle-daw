# By freeCodeCamp.org

Hey there, this is Mahmoud Asan and welcome to my Dart programming language tutorial. Dart is the main programming language to develop cross platform mobile application using Flutter framework. In this video tutorial, I will discuss the fundamental features of Dart programming language. If you know any other programming language, then you will find that it is really easy to understand. So no more talking, let's begin.

To install Dart SDK in your system, please visit <https://dart.dev/>. And here you will see that there is a "Get Dart" link, just click that link. Pay now. And here you will see there are three versions: Windows, Linux, and Mac. So if you are using Windows, just follow the instructions to install that SDK in your system. As I use Mac, so I follow this Mac instruction, and I already installed Dart in my system. Currently, there is version 2.3, which I'm also using for this lesson as well.

To write Dart code, you can use any editor but I personally prefer Visual Studio Code editor. So if you want to use Visual Studio Code editor you can install it from this website. And there is also Mac, Windows, and Linux version. As I'm using Mac, so I installed the Mac version. Also, if you do not want to install the Dart SDK or the Visual Studio Code editor in your system, you just want to check out Dart by just typing the code in a web editor, you can just use that Dart Pad. So the address is `dartpad.dartlang.org`. Here, you will see this interface. And for example, here is a `main` function. And suppose here, I write `print("Hello World");` and I just click Run, and it will show, compile the program and show the output in the right side window. So if you want, you can also use this Dart Pad but I personally prefer to use Visual Studio Code editor and run Dart code in the system.

So currently, I opened my Visual Studio Code editor and here you will see the Visual Studio Code editor. And to highlight the syntax, you should install a Dart extension. To install that extension in the Visual Studio Code editor, you have to click View then here you will see Extension, just click on it. And here, if you search Dart, you will see 3.1.0 there is an extension which I already installed. So if you are using Visual Studio Code editor, you just find out this Dart extension and click Install and it will be installed in your Visual Studio Code editor. And then if you click View Explorer, then you will see this interface as well.

So currently, I created this `playground.dart` file. So Dart code extension is `.dart`. So I created this `playground.dart` file in my desktop demo directory, where I will write some code and execute in the terminal. So if you do not see any terminal window in Visual Studio Code editor, just click Terminal, and then click New Terminal. So here, we will get the current directory location automatically. So if I want to run this `playground.dart`, so what I have to type is `dart playground.dart` In my case, and if I click Run, I can see the output of the program here. So I don't need to open this terminal window separately, I just can use this built-in terminal feature in Visual Studio Code editor.

Dart is a statically typed programming language, it is also a compiled programming language. So statically typed means if you define a variable as a `String`, you cannot assign other values like `int` or `double` on that distinct type variable. Though there is an exception like there is a type called `dynamic` which you can use to store any kind of values. I will discuss that later. Another thing is that Dart supports two types of compilation, one is called AOT (Ahead of Time) and other is called JIT (Just in Time) compilation. So when we want to run a Dart program, we have to compile it and then run but it happens automatically. So when we write a Dart program and we just run it, it automatically compiles on the fly and this is called Just in Time compilation and when we deploy our final product, then it will be compiled as AOT or Ahead of Time compilation with some optimization.

Let's write a Dart program. So every Dart program starts with the `main` function. So let's write a `main` function:

```dart
void main() {
  // Your code here
}
```

So `main` is a function. And `void` means this function returns nothing. If you want, we can avoid this `void`. So it is optional. So that means if there is no return type that means this function does not return anything. So let's define a variable. I type `var firstName`, and here I assign my name `"Muhammad"`. And then suppose I want to define another variable `lastName`. So in this case, I will type `String lastName = "Asan";`. And now I want to print this so `firstName` then `lastName`. So if I run here, I have to put a plus sign for string concatenation. And if I want to run this program, I have to type `dart playground.dart` in the terminal. Here you will see the output `Muhammad Asan`.

So what happens here? On line number two, here I define a variable using the `var` keyword. So `var` means a variable, and the variable name is `firstName`, where I have assigned `"Muhammad"` as the value. So when you define a variable like this way, Dart compiler automatically guesses that this is a `String` type variable, because it is a string, and this is called type inference. And on the second line, the third line, we define the variable as a `String` type and we mentioned it in the before. So if you define a variable like this `String lastName`, you cannot assign other values, like if I type `2`, it will show an error. But in the first case if I type `2` here, it will not show an error in here, because in that case, it will understand that this is an integer value. So you have to remember this thing in Dart programming language that it supports both type inference and is statically typed. So when we type `dart playground.dart`, Just in Time compilation happens. So this code will compile on the fly, and then it will run and we can see the output in that time. You know, if there will be an error, we can see that error also in here.

Another thing is that all the built-in Dart libraries, like built-in types, collection, and other core functionality for every Dart program, basically, is defined in a package that is called `dart:core` package. So if you want to import it you have to type `import 'dart:core';`. But the thing is that if I run this program again, nothing will be changed, it will run as usual. But the thing is that this `dart:core` package is automatically imported. So for normal cases, we do not need to import this `dart:core` package, it will be imported in every Dart program automatically.

So let's write another program. In this program, we want to take input from the user. So for this input-output operation, we have to import a library that is called `dart:io`. So I have to write `import 'dart:io';`. And now let's write a `main` function. And here I want to first show the user that you have to type your name. So I have to write code like `stdout.write("What is your name? ");`. And then I will take the input from the user. So for this reason, I will type `String name = stdin.readLineSync();`. And then I will print that `print("My name is $name");`.

So let's run this program. So, you see in the screen, `What is your name?` if I type `Mahmoud Asan` you will see that it is showing `My name is Mahmoud Asan`. So basically this `stdout` and `stdin` library is defined in this `dart:io` package. So the first line we are showing by writing `stdout.write` that means this line is shown in the terminal. Then in this line `stdin.readLineSync()` when the program found this line, it will wait for the user to give input. So, when we get the input from user, we assign that variable which is a `String` in this `name` variable and finally, we use the built-in `print` method or `print` function to output the name in that terminal. And here you will see within the string we are using `$` sign and the variable name. So, this is called string interpolation. So, within the string, we can place a variable with the relative value.

We can write comments in three separate ways in a Dart program. So, if you want to write a comment in a single line then you have to use two forward slashes `//` that is called inline comment. If you want to write block comment, then you have to use `/*` and you have to end the comment using another `*/`. So here we can write multiple lines of comment. Another comment is three forward slashes `///` that is called documentation comment. So that will be used as a documentation for your program.

There are two types of programming languages: one is called strongly typed and other is called dynamically typed. So in a strongly typed programming language like C++, Java, or Swift, the type of a variable is known at compile time. And another type of programming language that is called dynamically typed like Python, Ruby, or JavaScript. In these programming languages, the type of a variable is known at runtime. So in Dart programming language, there are five basic types like `int`, `double`, `String`, `bool`, and `dynamic`. These four types are fundamental types and `dynamic` is a dynamic type, that means we can change the value at runtime with different type of values.

```dart
void main() {
  int amount1 = 100;
  var amount2 = 200;
  print(amount1 + amount2);

  double d1 = 10.5;
  var d2 = 20.5;
  print(d1 + d2);

  String name1 = "Mahmoud";
  var name2 = "Asan";
  print("My name is $name1 $name2");

  bool isItTrue1 = true;
  var isItTrue2 = false;
  print(isItTrue1);
  print(isItTrue2);

  dynamic weakVariable = 100;
  print(weakVariable);
  weakVariable = "Dart Programming";
  print(weakVariable);
}
```

So in this example, we define a variable `int amount1 = 100;`. Then in the second line, we have defined `var amount2 = 200;`. So in this case, by using the `var` keyword we define a variable `amount2`; so as it is `200`, that is an integer value, the Dart compiler automatically knows that this is an integer variable. So Dart compiler makes this `amount2` an integer. So next time, if we assign another value like `double` or `String` in this `amount2`, it will show an error. And in the third line, we have just printed `amount1` and `amount2`. Then we define another variable using `double` and put a double value `10.5`. And in the second case, we have defined the double variable using the `var` keyword, so the variable value type will be determined at the compile time, then we also print that value as well. Then we define another variable `name1`, which is a `String` type we define by mentioning `String`. And in the second case we define `name2` as a `String` variable using `var` keyword, but here the type inference occurred. Here we define `isItTrue1` using the `bool` keyword. This is a boolean type variable where we have assigned `true`, this is a boolean value. And then using the `var` keyword, we define another variable `isItTrue2` where we define `false` value, which is also a boolean value. So both of these variables are boolean type. And finally, we define a variable `weakVariable` and we have used the keyword `dynamic`. So this `weakVariable` is a dynamic type variable. So the value type can be defined at runtime. So at the first time, we have assigned `100`. And the second time, we have assigned `"Dart Programming"`, which is a string, and the first time it was an integer. So let's run this program. We see that this program runs perfectly well.

So, here we see that `amount1: 100` and `amount2: 200`, this line is printed in here. Then we printed the floating-point values using this line. So we are seeing that this value is also printed correctly. Here we are using `My name is $name1 $name2` this thing is also printed in here and we can see `true` and `false`. These two boolean type variable values are also printed in here perfectly well. And finally this dynamic type `weakVariable` which we have assigned `100` it is printed in here. And the next time we change the value of this `weakVariable` as a string type, we have seen that this is also printing correctly. That means this `weakVariable` which is dynamic type, we can assign any type of value at any time. So this is the fundamental data type in Dart programming language.

One thing you have to remember that Dart is an object-oriented programming language and everything is an object in here, even the `null` type. So `null` type means if we assign here `weakVariable = null;` and just print `weakVariable`. In this case, and let's try to run this program. And you see it is showing `null`. So even this `null` value is also an object. So everything is object in Dart programming language, this integer value, this variable, everything is an object, this function is also an object, which is a subtype of the `Function` class.

We can define a `String` variable using single quotes or double quotes. So if we start defining a string using a single quote, you have to end that string using a single quote as well, the same rule is applied for double quotes as well.

```dart
void main() {
  String s1 = 'Single';
  String s2 = "Double";
  String s3 = 'It\'s easy';
  String s4 = "It's easy";
  String s5 = r'This is a raw string \n';
  print(s1);
  print(s2);
  print(s3);
  print(s4);
  print(s5);
}
```

So here `s1` is define a string variable using single quote and `s2` is defined using double quotes. In the `s3` variable, we using a single quote and we also want to use an apostrophe within the string. So in this case, we have to use a backward slash to escape this single quote within the string. But if we use double quotes to define a string, we can just write this special character by just single quote. And finally, if you want to define a raw string, meaning if there is a special character that is newline character suppose, it will not be evaluated. So, to define a raw string, you have to just put an `r` in front of the string. So, let's run this program. You see that `Single` is printed, `Double` is also printed. And here as you see that this apostrophe is showing here nicely also for the `s4` variable as well and in the final case, the raw string, you see this newline character is not evaluated because it is defined as raw string by using the `r` in front of the string.

String interpolation means to replace a variable's actual value within a string. So here we have defined a variable `age` where we have assigned `35` an integer value, and in the second string variable we replace this `age` variable's value within the string by using the `$` sign. So that means when you want to interpolate in a string, just use the dollar sign in front of the variable name within a string. So if we run this program, we see the output is showing correctly that `My age is 35`.

We can define multi-line string in Dart programming language using either three single quotes `'''` and ending with three single quotes or starting with three double quotes `"""` and ending with three double quotes. If I run this program, you'll see it is showing the multi-line string in the terminal.

Type conversion is a very important topic in any programming language. Sometimes we need to convert a string to an integer and sometimes we need to convert an integer to a string. To convert a string to an integer value, you can use the `parse` method of `int` object. So here we are passing a string `"1"` and this `parse` method will convert this string `"1"` to an integer `1` and assign that value in this `one` variable. In the next line, we are using the built-in `assert` function to verify. So here we are verifying that if `one` equals to `1`, if it is not true, then it will show an error in the terminal. Similarly, we want to convert a string to a `double` value, we can use the `parse` method defined in that `double` object.

```dart
void main() {
  var one = int.parse('1');
  assert(one == 1);

  var onePointOne = double.parse('1.1');
  assert(onePointOne == 1.1);

  String oneAsString = 1.toString();
  assert(oneAsString == '1');

  String piAsString = 3.14159.toStringAsFixed(2);
  assert(piAsString == '3.14');
}
```

So let's run this program. You will see there is no problem, no error is showing, meaning this parsing occurred correctly. But if we want to change the string like `"1.1"` which is not an integer value within this string then what happens? Let's write this program, you see it is showing an error that this program has tried to convert this string to an integer number, but it found that there are these `str` characters. So that means it cannot convert this string to an integer value. So it will throw an error and this exception is called `FormatException`. So you have to make sure that if you want to convert an integer or double value string value to an integer or double primitive value then you have that string with that integer or double value.

Similarly, if we want to convert from an integer to a string, we can use the `toString()` method. So, as I said before that everything in Dart programming language is an object. So that means here the numeral `1` is also an object. So, we can use this `toString()` method of that object. So, here we are typing `1.toString()`, and we are converting this integer value to a string value and assigning this in `oneAsString` as a string variable. And later we also using `pi` value that is a double value to convert to a string, so here we have to use `toStringAsFixed(2)`. So here basically we want to convert this floating point number to two fixed-point floating point numbers. So let's run this program. And you see there is no error. So that means this integer `1` is converted to a string, which we are verifying in here, by putting single quotes outside of `1` that means it's a string, and it is inserted correctly. Similarly, here, we converted this double value to two fixed-point double string. So, we are verifying here that if this is a string with two fixed-point numbers, and we found that yes, it is also inserted correctly in here. So that means `3.14` now is a string value. So this is how we can convert any type to any type in Dart programming language.

When we define a variable, we can define that variable as a constant type that means during the runtime, we cannot change the value of that variable. So to define a variable as constant in Dart programming language, we have to use the keyword `const`.

```dart
void main() {
  const aConstNum = 0;
  const aConstBool = true;
  const aConstString = 'a constant string';

  print(aConstNum);
  print(aConstBool);
  print(aConstString);

  print(aConstNum.runtimeType);
  print(aConstBool.runtimeType);
  print(aConstString.runtimeType);
}
```

So here we have defined a variable `aConstNum` and this is an integer constant, because I have put `0` which is an integer, so by type inference the compiler will make this variable as integer constant. Similarly, `aConstBool` is a boolean constant, and `aConstString` is a string constant, then we are printing these three variables here and also the next three lines we are checking the runtime type, that means what type the compiler created during the runtime. So let's run this program, you see we are seeing `0`, `true`, `a constant string`, and the types are `int`, `bool`, and `String`. So, this is how we can define constant type in our programming language.

Suppose we define a variable like `int num;` and did not assign any value within this variable. If we just use the `print` function, and try to print the value of this `num` variable. Let's run this program and see what is shown in the terminal. It is showing `null`, that means there is no value assigned in this variable. So you have to keep in mind that if you define a variable or object, but did not assign any value to it, that means that they're empty. So, it contains the `null` object. We can also explicitly use `null` in this case. So if I run this program again, you will see there is no change. So that means if we did not explicitly assign `null` value within a variable, it automatically gets assigned if there is no real value assigned to this variable.

If you know other programming languages like JavaScript, C++, Swift, or Python, all the standard operators will work in Dart programming language. So for example, if you want to add two values, you can just use the plus sign `+`, for negative or minus you can use minus sign `-`. If you want to see if there is any remainder or not you can use the modulus operator `%` that is also called percentage operator in some programming languages. And if you want to take relational data like if two values are equal or not, for example, here using the `if` logic we are checking if `num == 0` or not, then print `Zero`, for not equal to you can use not equal to `!=` operator, and for greater than or equal to you can use `>=` and less than or equal to operator `<=`. If you want to use any shortcut value like for example, here we are using `num *= 2`, it means that I want to assign `num = num * 2`. Similarly, you can use the plus or minus like that. Dart programming language also supports unary operator, that means if you use C++, Java, or JavaScript you can use this unary operator like `++num`. This means that increment `num` value by one, you can use `num++`; this is called pre-increment and post-increment, both are unary operators and you can also use another shortcut value `+= 1` similar to this unary operator. And for logical operator you can use this double ampersand sign `&&` so that means logical AND and for logical OR you can use this double bar sign `||`. So in Python we use the English keyword like `and` and `or`, but in Java, JavaScript, Dart we can use this logical AND and logical OR operator to make two condition based in an `if` statement. So here we are writing code like `if (num > 200 && num < 300)` then print `200 to 300`. So here we can use the logical AND operator `&&` in this case, both of this part and this part should be true to make this thing happen. For not equal to operator, we can just use this sign `!=`. So if I run this program, you will see everything is showing correctly in the terminal.

Null-aware operator is one of the important operators in Dart programming language. Basically, this kind of operator is existed in many modern programming languages like Swift, Kotlin. In Dart, there are three variations of this operator. So let's discuss.

```dart
class Num {
  int num = 10;
}

void main() {
  var n = Num();
  int number;

  if (n != null) {
    number = n.num;
  }
  print(number);

  number = n?.num;
  print(number);

  number = n?.num ?? 0;
  print(number);

  int number2;
  number2 ??= 100;
  print(number2);
}
```

So suppose we want to define a class. So in this class, there is a property we declared that is `int num` and we have assigned `10`. And let's define the `main` function. So here, I want to create an object of this class `Num`. So `var n = Num();`. So to create an object of a class in Dart programming language, you just have to use the class name and the parentheses, then the object will be automatically created. So an instance of this `Num` class is created and assigned in this variable `n`. So `n` is an object of `Num` class. Let's define another variable. So what we actually want, we want to assign this value in this `number` variable. Suppose this kind of value comes from another area, suppose we are using an API from this API, we get a JSON object and in the JSON object, maybe there exists a variable and we want to get that number. So we have to make sure that this `n` object is not null. So how we do that, normally what we write `if (n != null) { number = n.num; }` and just print the `number`. So normally, it's a common programming practice that we check if the object is not `null` then access the object properties like it here. So, if I run this program, you see it is working perfectly. Suppose this `n` object is `null`, we remove this `Num` instantiation, and if I run this program again, you see it is showing that this `number` has a `null` object. So there is nothing basically. When this `n` object is `null`, this thing will not execute. But if I just remove this `if` block, and if I run this program again, you see now there is an error thrown that is `NoSuchMethodError`. So basically, we are accessing `n.num`, but `n` is `null` that's why it will throw an error and the program will terminate here.

So there is a shortcut in Dart programming language using that we can avoid this `if` statement. So what we have to write, instead of `n.num`, we have to write `n?.num`. So if I run this program again, you'll see in this case it is showing nothing because there is no object, the object is `null` that's why this thing is not working and `number` equals `null` that is shown here. And if there is an object, suppose we create an object here, the instance of `Num`, and if I run this program again, you see now it is showing `10`. So the number is `10`. So basically, this null-aware operator means that if there is an object, so if `n` is an object, and if the object property `num` is accessible, then just do it. So that means if `n` is an object, and if `n` is a valid object, then access the property named `num` and assign the value from `num` to here. But if `n` is not an object, if `n` is a `null` object, then just escape this.

There is another variation of this null-aware operator. So in case if this is not a valid object, there is nothing happened in here, right, the `number` will remain `null`, as it is defined. But what if we want if the `n` object is `null` we want a default value to be assigned to `number`. So how we can do that? There is a shortcut way to do that; you use a double question mark `??` and assign a default value. For example, we want to default value `0`. So let's save this program and run again. So now, you'll see that when we run this program, that number is printing as `0`; that means when this part is `null`, then this part will be executed. But if we just put this number here, and if I run this program again, then you see that `10` is printed. So that means `n` is a valid object that has a property `num`, so that value is assigned in here. But in case `n` is not a valid object, then in that case, the default value `0` will be assigned in `number`.

The third variation of this null-aware operator is like this. Suppose we define a variable `number2`; it is `null`. If I just print this `number2`, and save this program and run, you see it is showing `null`. But what we want is we want to make a condition like if the variable or object is `null`, we want to assign a default value. So what we can do that we just use double question mark then equals sign `??=` all together and put a default value `100`. If I run this program again, you'll see now it is showing `100`. So here it is happening that when the `number2` is not a valid value, that means the `number2` is `null`, then this `100` will be assigned in this variable and that is permanent. So, you have to keep in mind these three variations of the null-aware operator because if you do not check `null`, sometimes your program may crash. So, if you know this null-aware operator and you can use it wisely, then it can save you in many cases in your program.

There is another operator called ternary operator in Java, C, C++, JavaScript. So that operator is also existed in Dart programming language.

```dart
void main() {
  int x = 100;
  var result = x % 2 == 0 ? 'Even' : 'Odd';
  print(result);
}
```

So for example, here we define a program `int x = 100;` and `var result = x % 2 == 0 ? 'Even' : 'Odd';`. So, that means if we want to define this `100`, I mean the value of `x` is divided by `2`, if there is a remainder and if the remainder is zero, then print `Even`, but if the remainder is not zero, then print `Odd`. In the next line we are printing the `result`. So, if I run this program, you see in this case, it is printing `Even` because `x = 100`, which is divided by `2` and there is no remainder. So that means this condition met and the first part of this ternary operator is executed. But if I just make it `101` and run this program again, you see now this condition is not met, that's why `Odd` is printed.

There is a type test operator in Dart programming language. For example, let's define a variable `int x = 100;` or maybe `var x = 100;`. So we want to know that if `x` is an integer type, then just print something. So how we can write that program. So we have to type `if (x is int) { print('integer'); }`. So let's save this program and run. You'll see, as this condition is true, that means we want to check whether the variable `x` is integer type. That's why we have written `if (x is int)` that means if `x` is an integer, then print `integer` and it is true. But if we change the value to suppose a double value, and if I run this program again, then this condition is not true. That's why we did not see any `integer` printed in that terminal.

Sometimes we want to write a program with some condition that means if a certain condition is true, then do something and if certain condition is false, then do something else. So in our Dart programming language, we can write conditional code using `if`, `else if`, and `else` operators.

```dart
void main() {
  int number = 100;
  if (number % 2 == 0) {
    print('Even');
  } else if (number % 3 == 0) {
    print('Odd');
  } else {
    print('Confused');
  }
}
```

So that means, here we define a variable `int number = 100;`. So then, we are using the remainder operator we are checking that if this condition is true, that means if this number is divided by two with no remainder that means equal to zero, then print `Even`, if not, then if it is divided by three, then print `Odd`, and in other cases, that means if first condition is not true, second condition is not true, in that default case then print `Confused`. So let's run this program first. So, here it is showing `Even`. Then if I put `90` here it is showing `Even` again. So if I put `91` here, it is showing `Confused`. So, in this scenario, the first condition when met then the second and third condition that means `else if` and `else` block will not be executed. But if this block is not true, then the program will check this block. If it is not true, then it will check the default block. So this is how we can write `if`, `else if`, and `else` condition in Dart program.

There is another way we can write conditional statements in Dart programming language and in this case, we have to use the `switch` statement. So basically `switch` works similar like `if` condition.

```dart
void main() {
  int number = 0;
  switch (number) {
    case 0:
      print('Even');
      break;
    case 1:
      print('Odd');
      break;
    default:
      print('Confused');
  }
}
```

So here we are defining a variable `number` where we have assigned value `0`, and then in the `switch` statement within the parenthesis, we are checking this `number` variable. And within the curly braces, this is the body of this `switch` statement, we are checking that if the value of this variable is zero, then print `Even` and `break`, then break from this switch statement. In case this condition is not true, then check this condition if `case 1:` then do this thing and break from this switch statement. If none of the cases are true, then just do the default condition. So here, let's run this program. It is showing `Even` because this condition met. So if I put `1` here and save this program and run, you see now it is showing `Odd` because this condition is not met, that's why this condition met, that's why it is showing `Odd`. But in case if I put different value and run this program, it is showing `Confused` because zero and one is not met, this condition is not met, that's why the default condition is executed.

Looping means we want to execute a task for a finite number of times repeatedly. So there are basically five kinds of loops in Dart programming language.

The first loop is the standard `for` loop. It's similar like in JavaScript. So for example, we want to print one to ten. So how we can do that, let's write a standard `for` loop.

```dart
void main() {
  for (var i = 1; i <= 10; i++) {
    print(i);
  }
}
```

So you have to pass `for` then within parenthesis, declare a variable `var i = 1;` then semicolon. This is the first part that is initialization part. Then we write the condition `i <= 10;` so, as long as `i` less than or equal to `10`, then run this loop and then the increment or decrement part. So, here I have written pre-increment `++i`. So these are the increment or decrement parts. So that means, when this program is run, this part will be executed first, then it will check the condition in here and after that the body will be executed, then the program goes to here and increment the value of `i` and then check the condition again. If the condition is true, then it will break from the loop otherwise it will continue the loop. So, if I just put `print(i)` and run this program you see it prints one to ten. So this is the standard `for` loop.

There is another `for` loop that is called `for-in` loop.

```dart
void main() {
  var numbers = [1, 2, 3];
  for (var n in numbers) {
    print(n);
  }
}
```

Suppose, we have an array of numbers we define a variable `numbers` and using the square bracket it's a shortcut that means it's an array, we define some values within this array `[1, 2, 3]` and we want to print all of these values. So using `for-in` loop we can do it easily. So, here we are writing `for (var n in numbers)` and within the body `print(n);`. So, here it is meaning that for each `n` in `numbers`, the value of `n` will be first time `1`, second time `2`, third time `3`, it will be executed as long as the array contains some values. So, if I run this program you see printing `1`, `2`, `3`. So this is the standard `for-in` loop.

If we want to use this array using the standard `for` loop we can do that also.

```dart
void main() {
  var numbers = [1, 2, 3];
  for (var i = 0; i < numbers.length; i++) {
    print(numbers[i]);
  }
}
```

So if I run this program you see in this case `1`, `2`, `3` are printed again because we are using the standard `for` loop.

There is another loop that is called `forEach` loop. So basically `forEach` is a higher-order function.

```dart
void main() {
  var numbers = [1, 2, 3];
  numbers.forEach((n) => print(n));
}
```

So for example, we have defined an array with some integer values. So we want to print each of these values, right. So we can do that using `numbers.forEach` and then here we have to define a function. So for example, we want to access each of these values right. So we can do that like `(n) => print(n)` and we can use an arrow function. What is the arrow function I will discuss later, we can also use a normal function here as well, but in this case, it looks elegant to use arrow function, and we just write code like this way. If I run this program again you see it is printing `1`, `2`, `3`. So basically this `forEach` is a higher-order function because it takes another function as a parameter. This full thing is actually a function but we have written in the short form that is called arrow function. I will discuss this thing in later in the function part but just keep in mind that there is another way for looping especially in an array or object using the `forEach` loop. If you think this arrow function looks a bit complicated for you, you can do another thing. You can define another function like `void printNum(n) { print(n); }` and instead of this arrow function just pass this function reference. And if I run this program again you'll see the same output `1`, `2`, `3`. Basically we are passing this function as a parameter of this `forEach` higher-order function.

There is another rule or four types of loops called `while` loop.

```dart
void main() {
  int num = 5;
  while (num > 0) {
    print(num);
    num--;
  }
}
```

Suppose we have defined a variable `num = 5` and we want to print the value of `num` unless it is zero. So we have to write `while` then the condition within parenthesis `num > 0`, so as long as `num` greater than zero, execute the body. And then we first print the value of `num` and then we decrease the value of `num` by one. If I run this program, you see it is showing `5`, `4`, `3`, `2`, `1`.

There is another variation of this `while` loop.

```dart
void main() {
  int num = 5;
  do {
    print(num);
    num--;
  } while (num > 0);
}
```

So, instead of using the condition before, we have to write `do` here and after the body, you can write the condition, the `while` condition after this curly braces. So, if I run this program again you'll see the same output `5`, `4`, `3`, `2`, `1`.

If within a loop for a certain condition, we want to terminate the loop we can do that by using `break` statement.

```dart
void main() {
  for (var i = 0; i < 10; i++) {
    if (i > 5) break;
    print(i);
  }
}
```

So, here in this loop, this loop will run 10 times but here we have written a condition `if (i > 5) break;` otherwise print `i`. If I run this program, you see `0` to `5` is printed and then when the value of `i` become `6`, it is greater than five then this `break` statement is executed and the loop is terminated. So this is how we can use `break` statement in any loop to terminate the loop.

Suppose we want to write a program to print the odd numbers or even numbers. So in our case, we want to print the odd numbers.

```dart
void main() {
  for (var i = 0; i < 10; i++) {
    if (i % 2 == 0) continue;
    print(i);
  }
}
```

So we have written a standard `for` loop, this loop will run from `0` to `10` and here we have written a condition `if (i % 2 == 0) continue;`. Here `continue` statement means that don't go to the remaining statement just continue from the loop from here. If I run this program, you'll see it is showing the odd numbers from the range `0` to `10`. So here you will have seen that `1`, `3`, `5`, `7`, `9`. So the first time `i = 0` and `0 < 10`. So `0 % 2 == 0` is true, so this condition met true, so the `continue` statement is executed and the loop goes to here. So `i` becomes `1`. And then the condition is again checking if `1` is less than `10`. And within the body `1 % 2 == 0`, it is not true. That's why this condition did not meet for the second time. That's why we have seen this `1` is printed here. So this is how this `continue` statement works within a `for` loop.

There are three built-in collection types in Dart programming language: `List`, `Set`, and `Map`. So `List` basically is an ordered collection of values. So it is in some programming languages called array, but in Dart programming language, it is called `List`.

```dart
void main() {
  List names = ["Jack", "Jill"];
  print(names[0]);
  print(names[1]);
  print(names.length);

  for (var n in names) {
    print(n);
  }

  List<dynamic> mixed = [10, 100.1, "Hello"];
  for (var m in mixed) {
    print(m);
  }

  List<String> stringNames = ["Jack", "Jill"];
  // stringNames.add(10); // This will show an error

  names[1] = "Mark";
  for (var n in names) {
    print(n);
  }

  const List<String> constNames = ["Jack", "Jill"];
  // constNames[1] = "Mark"; // This will show an error

  var names2 = [...names];
  for (var n in names2) {
    print(n);
  }
}
```

So suppose we want to define a list. And we can do that using `List` class. So when we define `List names`, so that means this `names` is an object of `List` class. And here using the shortcut way that means using the square bracket, we can define some values like `"Jack"` and `"Jill"`. So these two are string items within this list. So if we want to access each of these values, we can do that. So basically in list, the first item is indexed at `0`, the second item is `1` and this is how it goes. So if I want to access the first item from this list, we have to write `print(names[0]);`. If I run this program, you'll see it is printing `Jack` because `Jack` is situated at the position or index at `0`. If I print `names[1]` and run the program again, in this case it is showing `Jill`. If we want to know the number of elements existed in the list, we can use the `length` property of the list object. So here we are printing `names.length`, so let's run the program. You'll see it is showing `2` that means this list object `names` contains two items. Instead of `List` if I just put `var` here and if I run this program, you'll see in this case, the compiler by type inference will know that this `names` list is a string type list item. So if I put my cursor here you see it is showing `List<String>`. That means this is a list and it is known by type inference.

If we want to access each of these items, we can do that by using any `for` loop. But normally in this case, you can use the `for-in` loop.

```dart
for (var n in names) {
  print(n);
}
```

If I run this program, you'll see `Jack` and `Jill` are printed. If I want to use mixed items, that means some values will be string, some double, maybe some integer, we can do that as well.

```dart
var mixed = [10, 100.1, "Hello"];
```

So if I run this program, you'll see each of these values is printed. And if I put my cursor in here, you see now it is showing `List<dynamic>`. But if we want that this list should be a string type, we can do that by defining the instance, represent this var by `List<String>`.

```dart
List<String> stringNames = ["Jack", "Jill"];
// stringNames.add(10); // This will show an error
```

In that case, if you put any value other than a string, it will show an error. So this is a statically typed list. That means you cannot put other type instead of a string. If I run this program, you'll see it is showing `Jack` and `Jill`. So for a statically typed list, you can just put an angle bracket after the keyword `List` and put that type in here. This list is a mutable type. So that means if we want to change the value of the index `1` we can do that.

```dart
names[1] = "Mark";
```

So names one, instead of `Jill`, we type `Mark` and if I run this program, you will see now it is showing `Jack` and `Mark`, so the value is replaced with a new value. But if we want to define each of these values constant that when we do not want to change it at runtime, we can do that easily just by putting the `const` keyword before the square bracket.

```dart
const List<String> constNames = ["Jack", "Jill"];
// constNames[1] = "Mark"; // This will show an error
```

If I use this program now and run it you see it is showing an error that unsupported operation because you cannot change a constant value at runtime. If I remove this part, clear the screen and run the program again, you see there is no error in that case.

Suppose we want to copy a list to another list. We can how we can do that. For example, let's define another list, `var names2 = names;`. And if we access this `names2` and run this program, you'll see we can still access the values `Jack` and `Jill`. But basically when you assign an object like list within another object, it's actually not copied instead this `names2` is accessing the `names` values. So suppose if I change the value of `names` after assigning, suppose I change the value of `names[1] = "Mark";` and if I run this program again, you see we get that updated value. We are changing the value of `Jill` by `Mark` in the `names` variable and we are looping the `names2` variable but we can still see this updated value like `Jack` and `Mark`. This is not a copy. This is not actually copying rather, both `names2` and `names` pointing the same list of items. So instead of doing that, if we want to really clone the list, what we can do that is using the spread operator in Dart 2.3 we can do that easily.

```dart
var names2 = [...names];
```

So here we just put a square bracket and then three dots and then the first variable name so `names`. So if I just run this program again, you'll see in this case when we loop `names2`, we are actually getting the old value `Jack` and `Jill` basically in this case `names2` and `names` does not point to the same list of items. Both `names` and `names2` are totally different list items. So this spread operator is similar like JavaScript. I first saw this three dots spread operator in JavaScript and this three dots spread operator is introduced in Dart 2.3.

`Set` in Dart programming language is an unordered collection of unique items. And Dart support for set is provided by set literals and the `Set` type.

```dart
void main() {
  var halogens = {'fluorine', 'chlorine', 'bromine', 'iodine', 'astatine'};
  for (var x in halogens) {
    print(x);
  }

  var emptySet = <String>{};
  print(emptySet.runtimeType);

  Set<String> names = {};
  print(names.runtimeType);
}
```

So suppose we are defining a set by `var` keyword, `var halogens = {'fluorine', 'chlorine', 'bromine', 'iodine', 'astatine'};`. So within curly braces, we want to put some string values. So we can type `fluorine`, `chlorine`, then etc. So these are basically unique. If I copied this `fluorine` again after the comma, and if I loop this program, so `for (var x in halogens) { print(x); }`, and if I run this program, you see it is only showing `fluorine`, `chlorine`, `bromine`, `iodine`, `astatine`. So this `fluorine` if we put it two times, but it is actually stored one time, because by definition set is a unique collection of items.

There is another way to define set. If you want to define an empty set, you cannot just put like this, so you want to put an empty set, just remove this `for` loop and remove these values inside the curly braces. If I just type `print(halogens.runtimeType);`, and if I run this program, you'll see in this case, we thought that it should be a set but instead it becomes a `LinkedHashMap` type. So if you want to define an empty set, you must have to define the type name in here like you have to put if I just put `<String>` here. Now you'll see it is showing `_Set`. So just empty curly braces means `Map`, but when you are defining a type before the curly brace, then it becomes a `HashSet`. And another way to define `HashSet` is like this, that `Set` using the `Set` keyword, that means `Set` class is the same class, then you can also put this string thing in here, `Set<String> names = {};`, and if I check the names runtime type, you'll see it is also `_Set`. So either way you can define an empty `HashSet` in Dart programming language.

In Dart programming language `Map` basically, is a collection of key-value pairs of items. In some programming language, like in Python, it is called dictionary.

```dart
void main() {
  var gifts = {
    'first': 'partridge',
    'second': 'turtledoves',
    'fifth': 'golden rings'
  };
  print(gifts['fifth']);

  var gifts2 = {1: 'one', 2: 'two'};
  print(gifts2[1]);

  var gifts3 = Map();
  gifts3['first'] = 'mango';
  print(gifts3['first']);

  var gifts4 = {'first': 'mango', 'second': 'jackfruit'};
  print(gifts4['second']);
}
```

So here I have defined a map `gifts` and the key of each of the identity is string. So here I have defined within single quote `first` as a key, we are putting value `partridge`, then `second`, `turtledoves`, and `fifth`, `golden rings`. If I want to access each of this item, we can do that easily like `print(gifts['fifth']);`. And if I run this program, you see it is showing `golden rings`. So this is how we can create map in Dart programming language. Another thing is that you can also use integer value as key. For example `{1: 'one', 2: 'two'}`; and in this case, we also remove this `fifth` and instead we just put `1` and run this program. You see, it works without any issue.

If you want to define an empty map you can do that using the `Map` class.

```dart
var gifts3 = Map();
gifts3['first'] = 'mango';
print(gifts3['first']);
```

So here we are defining `gifts3` as a map and we want to create an instance of map in here and assigning that `gifts3`. And now we want to add key-value pairs by ourselves. We can do that easily like `gifts3['first'] = 'mango';`. And if I run this program `print(gifts3['first']);` you see it works. So this is how we can create map in Dart programming language.

Another way we can do that using curly braces, and there we have to put the key and the value together.

```dart
var gifts4 = {'first': 'mango', 'second': 'jackfruit'};
```

So this basically key and this is the value, so this two items become a key-value pair as one item within the map. And now if we want to access any of these values, like `gifts4['second']`, and if I run this program, you see it is showing `jackfruit`. So this is how we can create map in Dart programming language.

In Dart programming language, each function is an object of class `Function` where `F` is the capital letter. So let's define a function.

```dart
dynamic square(var num) {
  return num * num;
}

void showOutput(var message) {
  print(message);
}

void main() {
  showOutput(square(2));
  showOutput(square(2.5));

  print(square.runtimeType);
}
```

For example, we want to define a function as a `square` which we can use to square any integer or `num` type, any integer or double value. So, for this reason, we want the return type should be dynamic. So, when you define a function at the first part, you have to define the type which it will return. If this function does not return anything you can use `void` or you can escape the `void` which means it does not return anything. So in this case, we are putting `dynamic` then the function name is `square`. We also take any value. So this function can take parameters. So if we want the function to take parameter we have to define that. So here we are defining `var num`. So this function will take a parameter as `num`, and this function will return the `num` into `num`. So whatever we pass any valid integer or double value in this `square` function, it will multiply that by the same value and return that value. So let's define another function, for example, `void showOutput(var message) { print(message); }`. So this function takes message as parameter. And using the built-in `print` function, it will print the message in the terminal. So now let's call this function first `showOutput(square(2));`. If I run this program, you'll see it is showing `4`. Then we use the same statement, but in this case, we are putting `2.5` and let's run this program, you see now it is showing `4` and `6.25`. As we define this function, this `square` function is dynamic. So that means this function can return any type of value like any type of integer or double value. And another thing if I just type `print(square.runtimeType);`, and let's run this program, you'll see this is showing that this function is `(dynamic) => dynamic` type.

In Dart programming language, there is a shortcut way to define a function which is a one-line expression. So for example, here in Dart programming language you have to use the equal sign and greater than sign together to make an arrow. This is called fat arrow and sometimes called fat arrow expression.

```dart
dynamic square(var num) => num * num;
```

So here we define a function `dynamic square(var num) { return num * num; }` we can make it shorter using arrow functions. So instead of this, just remove this arrow part and return part and just put an arrow here. So here what we are defining that `dynamic square(var num) => num * num;`. When you write an arrow function like this way, the result of the value after the comma will automatically return. So if I save this program and run again, you'll see this program works as like before.

A function that has no name or in short you can call nameless function is called anonymous function in Dart programming language. In some other programming language, like in Python, it is called lambda, or in some programming language, it is called closure.

```dart
void main() {
  var list = ['apples', 'bananas', 'oranges'];
  list.forEach((item) {
    print(item);
  });
}
```

So here, let's define a list with some string values of items. And we want to use the `forEach` function of this list. `forEach` is a higher-order function because `forEach` function can take another function as parameters. So within the body, we will define an anonymous function. So before defining an anonymous function in here, let's define a named function.

```dart
void printItem(item) {
  print(item);
}

void main() {
  var list = ['apples', 'bananas', 'oranges'];
  list.forEach(printItem);
}
```

So suppose I'm defining a function `void printItem(item) { print(item); }`, and here, we just want to pass this `printItem` function as reference. So if I run this program, you'll see it is showing `apples`, `bananas`, and `oranges`. But in this case or sometimes when you define a `forEach` function with a shorthand function, then in many cases, computer programmers do not define a named function, instead, they prefer to use anonymous function within those places. So to do that, let's guard this part and remove the named function part and here remove this `printItem` and put that thing in here.

```dart
list.forEach((item) {
  print(item);
});
```

So, if I save this program, clear the screen and run the program again, you see it works. So that means this function is an anonymous function, because this function does not have any name.

There are two types of parameters in function in the programming language like Python programming language. So one type of parameter is called positional parameter or positional argument. And the second type is called named parameter or named argument. So let's see the positional argument or positional parameter first.

```dart
sum(num1, num2) => num1 + num2;

void main() {
  print(sum(2, 2));
}
```

So here we are defining an arrow function which takes two parameters. So in this case, we are using the positional arguments. So here, `num1` is the first position and `num2` is the second position, and we're just returning after combining the values. If I run this program, you will see it works, it is showing `4`. Now, here, if you look carefully, you'll see that when we call this `sum` method, we just passing the value and we expect that this `2` will be assigned in `num1` and this `2` will be assigned in `num2`, because we are using the positional argument. Let's convert this arrow function to named parameter. So in that case, we have to use the curly braces here.

```dart
sum({num1, num2}) => num1 + num2;

void main() {
  print(sum(num2: 4, num1: 2));
}
```

So we want that these two parameters should be named parameter. When I put curly braces in here, you see it is showing red color in here. So if I just remove this thing, and if I call `sum`, now you'll see that it is showing `num1` and `num2`. If I put, for example, in this case, if I want to put `num2` first, so I have to write `num2: 4`, and then I want to put `num1: 2`. If I save this program and run this again, you see it is showing `6`. So when you are using named parameter, you have to use the name of the parameter when you are calling the function. And this basically works for not only arrow function, but also for a general function.

Another interesting thing of named parameter is that by default named parameter is optional. And we can also mix positional parameter and named parameter together.

```dart
sum(num1, {num2 = 0}) => num1 + num2;

void main() {
  print(sum(10, num2: 2));
  print(sum(10));
}
```

For example, in this case, we want to change a bit. We want that the `num2` is only named parameter but the `num1` is positional parameter. And `num2` may be optional, right. So in this case, when we want to call this function `sum`, then we have to put the value as the first parameter. Suppose I am putting `10`. And as this is named parameter, for this named parameter, I use the name `num2`. And suppose I put `2`. And if I run this program, you see it is showing `12`. But I told before that when you define a parameter as named parameter by default that is optional. That means, if you do not provide any value for `num2`, it should work. Right. But it is crashing because we're defining this `num2` parameter as optional by defining this as a named parameter. But when there is no value, but we are still accessing this value. So as this `num2` maybe optional, what we can do, we can write a conditional null-aware operator like `?? 0`. So if I change this modification in here, and if I run this program again, you'll see there is no error. So, in this case, when we do not provide the named parameter value, and in the function body, we are checking that whether `num2` is `null` or not. If it is `null` then just pass the default value as `0`, otherwise, if there is any value just use that. So, if I again use this statement `print(sum(10, num2: 2));`, you see it is showing `12`.

If you want that if no value is provided, we can use any default value. So instead of using this, we can do a shortcut default value parameter.

```dart
sum(num1, {num2 = 0}) => num1 + num2;
```

So here after `num2`, we put an equal sign and put a default value. So if we change this function here, and if I run this program again, you'll see there is no error, because when there is no parameter, no value for `num2` parameter it is using the `0` in here. So `0 + 10` that is `10`. And when we pass any value like `2` then in this case the default value will not be used and `10 + 2` will be `12`. So this is showing in here.

I told that by definition named parameters are optional, right. But if you are using a positional parameter, and you want to make any of them optional, how can you do that? So for example, here we want to make this `num2` as optional, but this is a positional argument or positional parameter. So to make it optional, we just have to put a square bracket outside of the parameter and now this `num2` become optional.

```dart
sum(num1, [num2 = 0]) => num1 + num2;

void main() {
  print(sum(2, 2));
  print(sum(2));
}
```

So, if I run this program, you'll see it is showing `4` and `2`. So the first time we are passing two values and the second time we are passing one value. So in that case that `num2` become `null`. And here as we are using null-aware operators, the default value `0` will be used in the second case.

In object-oriented programming, class is a very important topic. Using class we can define our own custom type, we can encapsulate the related values and related methods together. And when you define a class, you can inherit to make some subclass. Also, you can do some other thing like you can use polymorphism, you can reuse your object-oriented code for other purpose. So in Dart programming language, we can create a custom type using the `class` keyword.

```dart
class Person {
  String name;
  int age;

  Person(this.name, [this.age = 18]);

  void showOutput() {
    print(name);
    print(age);
  }
}

void main() {
  var person1 = Person('Mahmood');
  person1.showOutput();

  var person2 = Person('Jack', 25);
  person2.showOutput();
}
```

So here we are defining a class named `Person`. So to define a class in Dart you have to use the keyword `class` then the class name and within curly braces, we are defining the body. So basically class is a blueprint for an actual object, this is not object. This is we are defining the type that means we are defining a `Person` class or `Person` type. And later in the `main` function, we will use the object of this `Person` class. So in this `Person` class or blueprint, we want that a person should have a `name`, a person should have an `age`, just basic two types, okay. And now, let's define a method in here. So, when you define a function within a class that is called method. So, here we are defining a method `void showOutput()`. This function or this method returns nothing and then `showOutput` the function name, which is called method in the context of class. And this method does not take any parameter and it just print the values of `name` and `age`. And now let's create an object. So here we can create object into two ways. Suppose we want to use this `Person` name in here, so `Person` class name in here and then `person1` and then `Person()`. So when you use the parentheses after the class name, basically it will instantiate an object and assign that object to this `person1` object variable, right. So if I just want to access this `showOutput` method, I can write `person1.showOutput()`. Basically, it will print nothing, I mean `null`. If we want to access this variable `name` and `age`, we can do that like `person1.name = 'Mahmoud';` and `person1.age = 35;`. So if I run this program, again, it is showing `Mahmoud` and `35`.

Now, let's create another person object. But before that, we want to use a constructor, which is called default constructor. So what is that, so let's define a constructor. So basically, constructor is also a method without any return type. And in Dart programming language, you have to use that class name as constructor name. So, here we want to define a constructor and constructor method is automatically called when you instantiate an object. So, here in this case, we want to pass two parameters `String name` and the second parameter is optional `int age` and by default, it should be `18`. If there is no age is provided, and as this parameter `name`, and the class properties `name` are same, to access the object's or instance's field, in this case, we have to use the `this` keyword. This means this object's `name` or this object's `age`, also we can call the method defined within that class. So here we want to use `this.name = name;` and `this.age = age;`. So if any name and age is provided, when we create the instance of a class will pass the values and the values will be assigned to the object or instance fields. So now, when we define the constructor, you see now it is showing an error because it expects that I have to pass at least one name. So here, I just pass `Mahmood`. And after saving the program, if I run this program, it will show `Mahmood` and `18` because I did not pass any age that's why it is taking that default value. But if I pass any age like `35` you see now it is showing `Mahmood` and `35`. So this is called default constructor.

Another shortcut way to write a constructor, basically constructor is used to assign some values when the class instance is created. If the parameter name is same as the properties or field name within the class, we can use the shortcut way. So, instead of using this body, we can just use here `this.name` and here `this.age` with a default value.

```dart
Person(this.name, [this.age = 18]);
```

So if I run this program again, you see it works. And in case if I do not want to provide this `35` and run this program again, you will see it works and shows `Mahmood` and `18`. So if in your constructor other than initializing the values, you want to do something else, if there is no other thing you want to do within the constructor body, you can escape the curly braces part. I only use this way to shortcut the constructor.

Let's define another object. So, in this case I am going to use the `var` keyword and `person2` and I give the person I want to name `Jack` and age is suppose `25`. And let's `person2.showOutput();`. Let's clear the screen and run the program. You see in the first case it is showing `Mahmood` and `18` and the second case it is showing `Jack` and `25`. So basically this `person1` and `person2` are totally different instances of the same class that is `Person` class. And here as we are using `var` keyword, but in the right side after the equal sign we are using the `Person` class, so using the type inference, the compiler will automatically know that this `person2` is also an object of the `Person` class.

Other than default constructor, there is another constructor that is called named constructor.

```dart
class Person {
  String name;
  int age;

  Person(this.name, [this.age = 18]);

  Person.guest() {
    name = 'Guest';
    age = 18;
  }

  void showOutput() {
    print(name);
    print(age);
  }
}

void main() {
  var person3 = Person.guest();
  person3.showOutput();
}
```

So when you define a constructor like this, where the class name is the constructor, then this constructor will automatically be called, that is why it is called default constructor. But sometimes we may need to instantiate an object of a class with some different kinds of values, right, then how we can do that? There is another way. Suppose we want to define a named constructor. If you define other constructor besides the default constructor that is called named constructor. To define a named constructor, you have to use the class name `Person` then you have to put a dot and then the constructor name. So we want to name the constructor as `guest`. And here, we want to assign some values. So `name = 'Guest';` and `age = 18;`. Okay, so let's create another object `var person3 = Person.guest();`. In this case, you see I am not passing any values, that's why it is not calling that default constructor. Instead I am calling the `guest` constructor. And if I run `person3.showOutput();` and run this program, you see in this case it is showing `Guest` and `18` for the `person3` object. So this is how we can create other constructors besides the default constructor.

Normally what happens when we define a variable either explicitly or within a class, we can change the value at any time if we want, right. But if we want that we will define a field or property or variable within a class and that will be unchangeable after initializing, then we can do that by using the `final` keyword.

```dart
class X {
  final String name;
  static const int age = 10;

  X(this.name);
}

void main() {
  var x = X('Jack');
  print(x.name);
  // x.name = 'Jill'; // This will show an error
  print(X.age);
}
```

So here we define a class `class X` and within the class body, we are defining a variable named `name`. So we are using the keyword `final`. And then we are defining another variable named `age` where we have assigned `10`. And before defining the variable we are using the keyword `static` and `const`. I will discuss all of these three things `final`, `static`, and `static const`. And then within the class default constructor, we are just assigning the value passed to the constructor in the named variable. So let's create an object `var x = X('Jack');`. And now if I `print(x.name);`, and run this program, you'll see it is showing `Jack`. So suppose I want to change the value of `name`, `x.name = 'Jill';`. And I want to print the `x.name` again. Basically, it is showing that `name` can be used as a setter because it is final. So the Dart extension in this Visual Studio Code editor can detect that error. But if I just remove this `final` thing and just use `var name`, and run this program, you'll see first time it is showing `Jack` and the second time it is showing `Jill`. So the key point here is that if you want to define any property as a constant, you can use the `final` keyword and using the default constructor when you assign the value, you cannot change the value after assigning. So only the first time you can assign the value using the default constructor or any named constructor. There are two ways to define a value when we defining a variable as constant: one is using `final` keyword and other is using `const` keyword. When you are using `const` keyword that is a compile-time constant, it cannot be changed any time at runtime, but when you are using `final` keyword within a class, you can change it using the constructor. So this is possible at runtime. And if you want to use any `const` constant value in the constructor within a class you must have to put a `static` in front of that `const` variable. So, here we are using a `static const age = 10;` and if I want to access the value of `age` we can write `print(x.age);` and it will not work because this is a compile-time constant and we are using it in the class. And as this is a static variable, we have to use the class name to access the property and this is called class property. This `name` is called object property because this `name` is different for different object but the `static` property is same for all object or all instances. But there is a catch because it's a class property. So here you have to put the `X.age` and if I run this program, you see it is `10`. So, suppose I want to create another object for `X`, `var y = X('Jill');` and `print(y.name);` and you'll see that for `x` object and `y` object the `name` value is different. But the `age` property is based on class. So, we have to access that property using the class name dot property and this is same for all instances. So the `age 10` is same for both `x` object and `y` object.

If we want to use the `const` and `final` outside of the class, we can also do this.

```dart
void main() {
  final name = 'Mahmoud';
  const age = 30;
  print(name);
  print(age);
}
```

So let's remove this class part and remove this thing and suppose we want to define two constant values. `final name = 'Mahmoud';`. And in this case, you do not have to use the `var` because this `name` will be a string by type inference. And there is another value `const age = 30;`. Let's print `name` and print `age`. And if I run this program after clearing that terminal, you see it works. And we cannot change any of this: `name = 'Something else';` is not possible, also `age = 40;` is not possible. It will be showing an error because here you see it is showing that `name` is a final variable and `age` is also a constant variable which cannot be re-assigned. And in this case outside of the class both `final` and `const` actually work like same. There is no difference. So, you can use anything `final` or `const` outside of that class.

When we define a class and later we want to add some extra feature within the class, but that extra feature is not required for all the instance of the original class, then we can use the class inheritance and in Dart programming using the `extends` keyword you can inherit a class.

```dart
class Vehicle {
  String model;
  int year;

  Vehicle(this.model, this.year) {
    print(this.model);
  }

  void showOutput() {
    print(model);
    print(year);
  }
}

class Car extends Vehicle {
  double price;

  Car(String model, int year, this.price) : super(model, year);

  void showOutput() {
    super.showOutput();
    print(this.price);
  }
}

void main() {
  var car1 = Car('Accord', 2014, 150000);
  car1.showOutput();
}
```

So here we are defining a class `Vehicle` where there are two properties `model` and `year`. And in the default constructor when we pass a `model` and `year`, in this default constructor we are assigning that `model` value using `this.model = model;` and the `year` passed in here will be assigned in here. And within the default constructor body we are just printing the `model` and nothing new. And there is another method `showOutput` it just prints the `model` and `year`. If we want to use `this` here that's also okay. Basically `this` means the instance which it is called. Now, we are defining another class `class Car` and that inherits this `Vehicle` class right by using the `extends` keyword. And here we are defining a new property that is called `double price`. And in this default constructor in the `Car` constructor, what we are doing we are taking three parameters right: `String model`, `int year`, and `this.price`. Here there is an interesting thing. So, the interesting thing is that this `price` is the new thing of this `Car`, but this `Car` as it inherits the `Vehicle`, so this `model` and `year` also existed within the `Car` class. So what we are doing, when we create an instance of this `Car` class, we are assigning the `price` value directly in this variable using the `this.price`. But for the `model` and `year`, we want to pass that variable values using the `Vehicle` constructor. And to do that in Dart, you have to use a colon operator after the parenthesis of the sub-class default constructor and you have to use the `super` keyword and using `super` keyword you have to pass the values. So here when we are calling this after colon we're calling this `super(model, year);`. So this `model` and `year` will be passed to this `Vehicle` constructor right. And in this `Car` class, we are also defining a method `showOutput` and under `showOutput`, we want to call the superclass method. So here we are calling this `super.showOutput();`. Basically, `super` keyword then dot then the method name. So basically `super.showOutput()` means we are calling this method the superclass method and then we are printing the `this.price`. Now here we are creating an object `car1 = Car('Accord', 2014, 150000);`, we are passing `Accord` as a model, `2014` as the year, and `150000` as the price and then we are calling `car1.showOutput()`. So, if I run this program, you see it is showing `Accord` and `2014` because when the instance of this `Car` is created, then we are calling basically this `Car` constructor and here we are passing values right: `Accord`, `2014`, and `150000`. So, `Accord` will be in here, `2014` will be here as positional argument and `150000` will be here and as we are using `this.price` and there is a property name `price` as the same name, so this `150000` will be assigned as the `price` of this `Car`. And after all, in the default constructor as we are calling `super(model, year)`, this `Accord` and `2014` will be passed to this `Vehicle` and will be assigned as `this.model` and `this.year`. And then when we call this `car1.showOutput()` it will say this method is called. Here we are calling the superclass method `showOutput` where it will be printed `model` and `year`. So, you see here `model` and `year` is printed and then this `price` is printed in here. So this is how we can inherit or extend a superclass to add to a subclass.

Method overriding: Suppose in a class there is a method and in the subclass, if we extend this class, we want the same method to redefine, that is called method overriding. If you want that other programmers know that this method is overriding, you can use an `@override` annotation. So when you use `@override` in front of a method signature, that means the compiler will know that this method is overriding and in any case, if there is no method of the original name, it will show an error that method does not override an inherited method. This is basically a safety feature in Dart programming language. When you are overriding a method, if you do not use the `@override` keyword, it will not show an error. There is no issue for this. You should use `@override` when you don't have control of superclass method implementation. Basically, the intent of the `@override` notation is to care situation when a superclass renames a member and an independent subclass which used to override the member could silently continue working with the superclass implementation. So the good practice is if you override a superclass method, you just use the `@override` annotation.

Getters and setters are special methods that provide read and write access to an object's properties. Normally each instance variable has an implicit getter and setter if appropriate. But if you want, you can create additional properties by implementing getters and setters using the `get` and `set` keyword.

```dart
class Rectangle {
  num left, top, width, height;

  Rectangle(this.left, this.top, this.width, this.height);

  num get right => left + width;
  set right(num value) => left = value - width;

  num get bottom => top + height;
  set bottom(num value) => top = value - height;
}

void main() {
  var rect = Rectangle(3, 4, 20, 15);
  print(rect.left);
  rect.right = 12;
  print(rect.left);
}
```

So here we define a class `Rectangle` where we are using `num` object. So basically `num` means it's a type and that is inherited by the `int` and `double` type. So, here we are defining `num left`, `top`, `width` and `height` so the value of `left`, `width`, and `height` can be integer or double. And in the default constructor we are just assigning the values passed and assigned in the properties. Now we are defining two getters that is `right` and `bottom` and two setters for each of them. So, to defining a getter, we are defining a `right` getter name `right` and use the `get` keyword before the name and then we are providing the return type and here we are using an arrow function and it will what it will do, if we call this `right` getter will get `left + width`, these two variables data and we will get this value. And if we want to make a setter we have to use the `set` keyword and setter name. So here it is `right` and we are passing any value `num value` and we are putting the `left` value. So, using the arrow function what we are doing we are assigning `left = value - width;`. So we are passing a value `right` and what we are doing we are doing a customization. So we are subtracting that `width` value from the value and assigning that value in the `left` variable within that class. Similarly, we are doing the same thing for `bottom`. And now we are creating an object `rect` using the `Rectangle` class name and passing some values and then we're printing the `rect.left` value. Let's run this program. We are seeing that the `left` value is `3` and then we are calling the setter method `rect.right = 12;`. When we defining a method we have to use the parentheses. But when we are using the getter or setter, we do not need to use any parentheses, like when we want to access any getter, we just have to use the dot operator. And when we want to use a setter, we just call the setter name and the equal sign and in that case the value will be assigned as a setter. So here when we are calling `rect.right = 12`, so that `12` comes in here and `value - width` is `12 - 20 = -8`. So that's why when we are printing `rect.left`, we are getting this `-8` output. So this is how we can define getter and setter in Dart programming language.

Exception handling is a feature in a programming language by which we can know that if there is any runtime problem occurred or not. So in Dart, if we want to use exception handling, we can use the `try`, `catch`, `finally` keyword.

```dart
int mustGreaterThanZero(int val) {
  if (val <= 0) {
    throw Exception('Value must be greater than zero');
  }
  return val;
}

void verifyValue(var val) {
  var valueVerification;

  try {
    valueVerification = mustGreaterThanZero(val);
  } catch (e) {
    print(e);
  } finally {
    if (valueVerification == null) {
      print('Value is not accepted');
    } else {
      print('Value verified: $valueVerification');
    }
  }
}

void main() {
  verifyValue(10);
  verifyValue(0);
}
```

So suppose here we are defining a function `mustGreaterThanZero`. So this function, if it gets a value greater than zero, then there is no problem it will return the value but if it gets a value equal to zero or less than zero, then it will throw an exception. And to throw an exception you have to use the `throw` keyword and the `Exception` class name. And within the `Exception` class, you can provide a message. You'll see that the method definition is showing above the cursor. If a function throws an exception, you have to catch that otherwise the program will terminate. So we define another function `verifyValue` where we can pass any value. And within the function we are defining a `valueVerification` variable where we'll assign the value of value. So, as this `mustGreaterThanZero` function can throw an exception, we have to define this function within the `try` block. So, here in the `try` block we are using `valueVerification = mustGreaterThanZero(val);` and we are passing the value. So, if there is an error occurred, then we are just printing the error by catching the error in here `catch (e)`. We can catch any type of exception here and then in the `finally` block which is basically an optional block we are checking something like if this `valueVerification` is `null` because in any case, if this `mustGreaterThanZero` function returns an error, then in that case this `valueVerification` will be `null` by definition. And if it succeeds, then this variable will get the value. So in the `finally` block we are checking that if it is `null` then we are printing `Value is not accepted`. Otherwise we are printing `Value verified` and we're using the string interpolation we are passing the value. So let's run this program. You see in the first case it is showing `Value verified: 10`. But in the second case when we are passing the value `0`, the first case it is printing `Value verified: 10`, but in the second case the `catch` block basically captured this exception `Value must be greater than zero`, you see this message is printed in here, but after the exception and then in the `finally` block we also captured the value, I mean the message, and here it is printed `Value is not accepted`. Basically when you use the `catch` keyword and within the parenthesis you use any parameter like `e`, it handles all kinds of error. But if your program has a specific type of error you can use the `on` keyword. So after the `try` block you have to use `on` then the exception name, then if you have another type of error then you can use `on` and that exception name and sometimes anything else that is an exception you can use like this `on Exception catch (e)`. So this is another pattern but normally I prefer or in most cases I use that `try-catch` block or `try-catch-finally` block. I normally do not use the `on Exception` thing unless it is very important for the particular program.

So I hope that this tutorial will help you to understand the Dart programming language and you can able to dive deep in Flutter framework. If you liked this video, please give it a thumbs up and if you have any questions please ask in the comment section. I also welcome you to visit my personal YouTube channel where I regularly publish programming related video tutorials. So thank you for watching and have a nice day.
