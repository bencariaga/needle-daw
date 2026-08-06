# Python Programming Language

* **PYTHON CHEAT SHEET**
version 1.0.0
* **TABLE OF CONTENTS**
* Introduction & The Environment
* Basic Types & Variables
* Type Casting & Conversions
* User Input & Interactive Flows
* Arithmetic Operators & Math Functions
* Control Flow & Conditional Logic
* Practical Application Design

---

## INTRODUCTION & THE ENVIRONMENT

* **Overview** – Python is an interpreted, high-level programming language that converts written source code into machine code via the Python interpreter. It emphasizes readable syntax and developer efficiency, making it a sustainable choice for everything from basic scripts to scalable backend systems.

* **Python Interpreter** – The core runtime engine downloaded from `python.org` that translates Python scripts into executable machine code. On Windows systems, checking the **Add Python exe to PATH** installer option ensures command-line accessibility across the operating system.

* **IDEs (Integrated Development Environments)** – Dedicated workspaces for writing, debugging, and maintaining Python code. Popular beginner and professional environments include **PyCharm** (JetBrains Community Edition is free) and **VS Code** configured with the official Python extension.

* **File Extension** – Standard Python source files are saved with the `.py` file extension.

* **Console Output** – The built-in `print()` function outputs strings, variables, or evaluated expressions directly to the console window.

* **Comments** – Single-line comments begin with the `#` (pound or hashtag) symbol and are ignored entirely by the Python interpreter during execution.

```python
# We use the print() function to verify our environment runtime is correctly configured.
# Why: Printing an explicit string immediately confirms that the interpreter and PATH are working without side effects.
print("I like pizza")
print("It's really good")

```

---

## BASIC TYPES & VARIABLES

* **Variables** – Reusable containers that store values in memory and behave programmatically as if they were the values they contain. Variable names should be unique and descriptive.

* **str** – String. A sequence of text characters enclosed within either double quotes (`"..."`) or single quotes (`'...'`). Numbers formatted inside quotes are treated strictly as textual characters.

* **int** – Integer. Whole numbers without a decimal portion, positive or negative, used primarily for quantities, counts, and ages.

* **float** – Floating-point number. Numeric values that contain a decimal portion, typically representing prices, measurements, or grade point averages.

* **bool** – Boolean. A binary data type representing either `True` or `False` (always capitalized), used internally for conditional branching and state management.

* **F-Strings (Formatted String Literals)** – A modern formatting mechanism prefixed with `f` that evaluates variables or expressions placed inside curly braces `{}` cleanly within text.

*Tip:* Always prefer f-strings over manual string concatenation (`+`) to avoid runtime type errors and improve code readability.

```python
# Why: We declare clear, explicitly named variables to maintain readable domain logic.
first_name = "bro"
age = 25
price = 10.99
is_student = True

# Why: F-strings interpolate variables directly at runtime, avoiding temporary string allocations
# and preventing TypeError crashes when concatenating non-string types like integers or floats.
print(f"Hello {first_name}, you are {age} years old.")
print(f"The price is ${price}.")

# Why: We check boolean state directly without comparing 'is_student == True',
# which is an anti-pattern in Python; clean boolean evaluation is more performant and idiomatic.
if is_student:
    print("You are a student.")
else:
    print("You are not a student.")

```

---

## TYPE CASTING & CONVERSIONS

* **Type Casting** – The process of explicitly converting a variable or value from one built-in data type to another using constructor functions.

* **`type()`** – A built-in diagnostic function that returns the current data type classification of a given value or variable.

* **`int()`** – Converts a floating-point number or valid numeric string into a whole integer. Casting a float to an integer truncates (removes) the decimal portion entirely rather than rounding.

* **`float()`** – Converts an integer or valid numeric string into a floating-point number by appending `.0` or parsing decimal digits.

* **`str()`** – Converts any numeric or boolean value into its textual string representation so it can be manipulated as character data.

* **`bool()`** – Converts a value into a boolean (`True` or `False`). Non-empty strings and non-zero numbers return `True`, while empty strings (`""`) or zeros return `False`.

```python
name = "bro"
age = 25
gpa = 3.2

# Why: Casting a float to an integer strips fractional data; use this when fractional precision
# is mathematically invalid for your domain (e.g., counting whole inventory items).
truncated_gpa = int(gpa)

# Why: Convert numbers to strings when you need to perform character-level operations
# or interface with legacy text-only logging APIs.
age_str = str(age)

# Why: Casting user-provided text to bool is a clean design pattern for validation;
# an empty string evaluates to False, allowing instant detection of skipped input.
has_name = bool(name)
print(f"User provided name: {has_name}")

```

---

## USER INPUT & INTERACTIVE FLOWS

* **`input()`** – A built-in function that displays a prompt in the console window, halts program execution until the user presses Enter, and always returns the entered data as a **string** (`str`).

* **Inline Type Casting** – Enclosing the `input()` call directly inside a type constructor like `int()` or `float()` immediately converts incoming user text into usable numerical data.

*Warning:* Attempting to perform mathematical addition on raw `input()` strings results in string concatenation (e.g., `"10" + "11"` becomes `"1011"`), or throws a `TypeError` if combined with integers.

```python
# Why: We wrap input() directly in float() to sanitize and convert incoming console data
# in a single step, preventing string-concatenation bugs during subsequent geometric calculations.
length = float(input("Enter the length: "))
width = float(input("Enter the width: "))

# Why: We store calculated area in a descriptive variable to make unit testing and debugging easier.
area = length * width

# Why: Formatting numeric output cleanly with units ensures domain accuracy.
print(f"The area is {area} cm^2")

```

---

## ARITHMETIC OPERATORS & MATH FUNCTIONS

* **Basic Arithmetic Operators** – Mathematical symbols used to perform calculations on integer and floating-point operands:

* `+` – Addition operator.

* `-` – Subtraction operator.

* `*` – Multiplication operator.

* `/` – Floating-point division operator (always returns a `float`).

* `**` – Exponentiation operator (raises base to a power).

* `%` – Modulus operator (returns the remainder of a division operation).

* **Augmented Assignment Operators** – Shorthand compound operators (`+=`, `-=`, `*=`, `/=`, `**=`) that perform an arithmetic operation and reassign the result to the same variable in a single step.

* **Modulus Even/Odd Pattern** – Checking if `value % 2 == 0` is the standard mathematical pattern to determine whether an integer is even or odd.

* **Built-in Math Functions** – Core mathematical tools available globally without importing external modules:

* `round(val, digits)` – Rounds a floating-point number to the nearest whole integer, or to a specified number of decimal digits.

* `abs(val)` – Returns the absolute value (the positive distance from zero).

* `pow(base, exp)` – Raises a base number to the specified exponent power.

* `max(a, b, c)` – Returns the largest value among the provided arguments.

* `min(a, b, c)` – Returns the smallest value among the provided arguments.

* **The `math` Module** – A standard library module imported via `import math` that provides advanced mathematical constants and functions:

* `math.pi` – Mathematical constant $\pi$ ($3.14159...$).

* `math.sqrt(val)` – Computes the square root of a number.

* `math.ceil(val)` – Always rounds a floating-point number **up** to the next integer.

* `math.floor(val)` – Always rounds a floating-point number **down** to the previous integer.

```python
import math

friends = 10

# Why: Augmented assignment operators reduce visual clutter and avoid re-evaluating variable references.
friends += 1
remainder = friends % 3

radius = 10.5

# Why: Using the math module's pi constant guarantees high-precision geometry without hardcoding magic numbers.
area = math.pi * pow(radius, 2)

# Why: We round output to 2 decimal places to prevent floating-point representation drift
# from displaying unreadable numbers like '346.36000000000007' to end users.
formatted_area = round(area, 2)
print(f"The area of the circle is {formatted_area} cm^2")

```

---

## CONTROL FLOW & CONDITIONAL LOGIC

* **`if` Statement** – The primary decision-making structure that executes an indented block of code only when an evaluated boolean expression is `True`.

* **`elif` (Else If) Statement** – Checks secondary or subsequent alternative conditions if all preceding `if` and `elif` checks evaluate to `False`.

*Note:* Order matters significantly; Python evaluates conditions from top to bottom and exits the entire branch block as soon as the first `True` condition is met.

* **`else` Statement** – The fallback catch-all branch executed when absolutely no preceding conditions evaluate to `True`.

* **Comparison Operators** – Operators that evaluate relationships between operands and return a boolean (`True` or `False`):
* `==` – Equal to. Do not confuse with the `=` assignment operator.

* `!=` – Not equal to.
* `>` – Greater than.
* `<` – Less than.
* `>=` – Greater than or equal to.

* `<=` – Less than or equal to.

```python
age = 21

# Why: Guard clauses with strict numerical ordering prevent logic bugs. We check the highest threshold
# first (>= 100); otherwise, a 100-year-old user would get trapped in the '>= 18' branch.
if age >= 100:
    print("You are too old to sign up.")
elif age >= 18:
    print("You are now signed up.")
elif age < 0:
    print("You haven't been born yet.")
else:
    print("You must be 18+ to sign up.")

```

---

## PRACTICAL APPLICATION DESIGN

* **Menu & Calculator Pattern** – A foundational control-flow pattern where user input drives operational branching via explicit symbol matching (`+`, `-`, `*`, `/`).

* **Weight Converter Pattern** – A branch pattern using string capitalization standardization to toggle transformations between metric and imperial units.

```python
# Why: We immediately normalize user input using upper() (or strict uppercase checks)
# so that both lowercase 'k' and uppercase 'K' inputs are handled reliably.
weight = float(input("Enter your weight: "))
unit = input("Kilograms or pounds? (K/L): ")

if unit == "K":
    # Why: We multiply by the standard conversion factor to transform metric kilograms to imperial pounds.
    weight *= 2.205
    new_unit = "lbs"
    print(f"Your weight is: {round(weight, 1)} {new_unit}")
elif unit == "L":
    # Why: Dividing transforms imperial pounds back to metric kilograms.
    weight /= 2.205
    new_unit = "kgs"
    print(f"Your weight is: {round(weight, 1)} {new_unit}")
else:
    # Why: Always provide an explicit fallback error branch for unexpected strings
    # to ensure the application fails gracefully rather than producing invalid data.
    print(f"'{unit}' was not a valid unit of measurement.")

```

---
