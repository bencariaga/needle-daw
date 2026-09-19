# JavaScript Cheat Sheet

---

## Version 1

A concise reference for core JavaScript objects, methods, and properties.

---

## Table of Contents

- [Number](#number)
- [RegExp](#regexp)
- [String](#string)
- [Date](#date)
- [Array](#array)
- [Function](#function)
- [Math](#math)
- [JSON](#json)
- [Error](#error)
- [Object](#object)
- [Promise](#promise)
- [Proxy / Reflect](#proxy--reflect)
- [Globals](#globals)
- [Set](#set)
- [Map](#map)
- [Symbol](#symbol)
- [Generator](#generator)
- [Fast Tips](#fast-tips)

---

## Number

### Properties

| Property            | Description                          |
| ------------------- | ------------------------------------ |
| `POSITIVE_INFINITY` | +∞ equivalent                        |
| `NEGATIVE_INFINITY` | -∞ equivalent                        |
| `MAX_VALUE`         | Largest positive value               |
| `MIN_VALUE`         | Smallest positive value              |
| `EPSILON`           | Difference between 1 and smallest >1 |
| `NaN`               | Not‑a‑number value                   |

### Methods

| Method               | Description                |
| -------------------- | -------------------------- |
| `toExponential(de)`  | Exponential notation       |
| `toFixed(de)`        | Fixed‑point notation       |
| `toPrecision(p)`     | Change precision           |
| `isFinite(n)`        | Check if number is finite  |
| `isInteger(n)`       | Check if number is integer |
| `isNaN(n)`           | Check if number is NaN     |
| `parseInt(s, radix)` | String to integer          |
| `parseFloat(s)`      | String to float            |

---

## RegExp

### Properties of RegExp

| Property     | Description                        |
| ------------ | ---------------------------------- |
| `lastIndex`  | Index to start global search       |
| `flags`      | Active flags of current regexp     |
| `global`     | Flag `g` (search all matches)      |
| `ignoreCase` | Flag `i` (match lower/upper case)  |
| `multiline`  | Flag `m` (match multiple lines)    |
| `sticky`     | Flag `y` (search from lastIndex)   |
| `unicode`    | Flag `u` (enable Unicode features) |
| `source`     | Current regexp (without slashes)   |

### Methods of RegExp

| Method      | Description                    |
| ----------- | ------------------------------ |
| `exec(str)` | Execute search for a match     |
| `test(str)` | Check if regexp matches string |

### Special Characters & Classes

| Character | Meaning                              |
| --------- | ------------------------------------ |
| `.`       | Any character                        |
| `\t`      | Tabulator                            |
| `\d`      | Digit `[0‑9]`                        |
| `\D`      | No digit `[^0‑9]`                    |
| `\r`      | Carriage return                      |
| `\n`      | Line feed                            |
| `\w`      | Any alphanumeric char `[A‑Za‑z0‑9_]` |
| `\W`      | No alphanumeric char                 |
| `\s`      | Any space char (space, tab, enter…)  |
| `\S`      | No space char                        |
| `\xN`     | Char with code N                     |
| `[\b]`    | Backspace                            |
| `\uNNNN`  | Char with Unicode N                  |

### Character Sets / Alternation

| Syntax   | Description                    |
| -------- | ------------------------------ |
| `[abc]`  | Match any character in set     |
| `[^abc]` | Match any character not in set |
| `a\|b`   | Match a **or** b               |

### Boundaries

| Syntax | Description                  |
| ------ | ---------------------------- |
| `^`    | Beginning of input           |
| `$`    | End of input                 |
| `\b`   | Zero‑width word boundary     |
| `\B`   | Zero‑width non‑word boundary |

### Grouping

| Syntax  | Description                     |
| ------- | ------------------------------- |
| `(x)`   | Capture group                   |
| `(?:x)` | No‑capture group                |
| `\n`    | Reference to group `n` captured |

### Quantifiers

| Syntax   | Description                 |
| -------- | --------------------------- |
| `x*`     | 0 or more times             |
| `x+`     | 1 or more times             |
| `x?`     | 0 or 1 time                 |
| `x{n}`   | Exactly n occurrences       |
| `x{n,}`  | At least n occurrences      |
| `x{n,m}` | Between n and m occurrences |

### Assertions

| Syntax   | Description                 |
| -------- | --------------------------- |
| `x(?=y)` | x only if followed by y     |
| `x(?!y)` | x only if not followed by y |

---

## String

### Property

| Property | Description |
| -------- | ----------- |
| `length` | String size |

### Methods of String

| Method                                | Description                              |
| ------------------------------------- | ---------------------------------------- |
| `charAt(index)`                       | Character at position                    |
| `charCodeAt(index)`                   | Unicode at position                      |
| `fromCharCode(n1, n2, …)`             | Code to char (static)                    |
| `concat(str1, str2, …)`               | Combine text                             |
| `startsWith(str, size)`               | Check beginning                          |
| `endsWith(str, size)`                 | Check ending                             |
| `includes(str, from)`                 | Include substring?                       |
| `indexOf(str, from)`                  | Find substring index                     |
| `lastIndexOf(str, from)`              | Find from end                            |
| `search(regex)`                       | Search and return index                  |
| `localeCompare(str, locale, options)` | Compare strings                          |
| `match(regex)`                        | Match against string                     |
| `repeat(n)`                           | Repeat string n times                    |
| `replace(str/regex, newStr/func)`     | Replace                                  |
| `slice(inl, end)`                     | Substring between inl and end            |
| `substr(inl, len)`                    | Substring of length len                  |
| `substring(inl, end)`                 | Substring fragment                       |
| `split(sep/regex, limit)`             | Divide string into array                 |
| `toLowerCase()`                       | Convert to lowercase                     |
| `toUpperCase()`                       | Convert to uppercase                     |
| `trim()`                              | Remove whitespace from begin/end         |
| `raw`                                 | Template strings with variables (static) |

---

## Date

### Static Methods

| Method                      | Description                 |
| --------------------------- | --------------------------- |
| `UTC(y, m, d, h, i, s, ms)` | Timestamp                   |
| `now()`                     | Timestamp of current time   |
| `parse(str)`                | Convert string to timestamp |

### Instance Methods

| Method                  | Description              |
| ----------------------- | ------------------------ |
| `setTime(ts)`           | Set UNIX timestamp       |
| `getTime()`             | Return UNIX timestamp    |
| `setFullYear(y, m, d)`  | Set year (yyyy)          |
| `setMonth(m, d)`        | Set month (0‑11)         |
| `setDate(d)`            | Set day (1‑31)           |
| `setHours(h, m, s, ms)` | Set hour (0‑23)          |
| `setMinutes(m, s, ms)`  | Set minutes (0‑59)       |
| `setSeconds(s, ms)`     | Set seconds (0‑59)       |
| `setMilliseconds(ms)`   | Set milliseconds (0‑999) |
| `getDate()`             | Return day (1‑31)        |
| `getDay()`              | Return day of week (0‑6) |
| `getMonth()`            | Return month (0‑11)      |
| `getFullYear()`         | Return year (yyyy)       |
| `getHours()`            | Return hour (0‑23)       |
| `getMinutes()`          | Return minutes (0‑59)    |
| `getSeconds()`          | Return seconds (0‑59)    |
| `getMilliseconds()`     | Return ms (0‑999)        |

### Locale & Timezone

| Method                                | Description                |
| ------------------------------------- | -------------------------- |
| `getTimezoneOffset()`                 | Offset in minutes          |
| `toLocaleDateTime(locale, options)`   | Localized date/time        |
| `toLocaleTimeString(locale, options)` | Localized time             |
| `toLocaleString(locale, options)`     | Localized string           |
| `toUTCString()`                       | Return UTC date            |
| `toDateTime()`                        | Return American date       |
| `toTimeString()`                      | Return American time       |
| `toISOString()`                       | Return ISO8601 date        |
| `toJSON()`                            | Return date ready for JSON |

---

## Array

### Property of Array

| Property | Description        |
| -------- | ------------------ |
| `length` | Number of elements |

### Methods of Array

| Method                   | Description                    |
| ------------------------ | ------------------------------ |
| `isArray(obj)`           | Check if obj is array (static) |
| `includes(obj, from)`    | Include element?               |
| `indexOf(obj, from)`     | Find element index             |
| `lastIndexOf(obj, from)` | Find from end                  |
| `join(sep)`              | Join elements with separator   |
| `slice(inl, end)`        | Return array portion           |
| `concat(obj1, obj2, …)`  | Return joined array            |

### Modify Source Array

| Method                        | Description                 |
| ----------------------------- | --------------------------- |
| `copyWithin(pos, inl, end)`   | Copy elements               |
| `fill(obj, inl, end)`         | Fill array with obj         |
| `reverse()`                   | Reverse array and return it |
| `sort(cf(a,b))`               | Sort array (Unicode sort)   |
| `splice(inl, del, o1, o2, …)` | Delete & add elements       |

### Callback Methods (each: cb(e, i, a), arg)

| Method                             | Description                   |
| ---------------------------------- | ----------------------------- |
| `every(cb, arg)`                   | Test until false              |
| `some(cb, arg)`                    | Test until true               |
| `map(cb, arg)`                     | Create new array              |
| `filter(cb, arg)`                  | Create array with true values |
| `find(cb, arg)`                    | Return element with true      |
| `findIndex(cb, arg)`               | Return index with true        |
| `forEach(cb, arg)`                 | Execute for each              |
| `reduce(cb(p, e, i, a), arg)`      | Accumulate                    |
| `reduceRight(cb(p, e, i, a), arg)` | Accumulate from end           |

### Add / Remove Elements

| Method               | Description                   |
| -------------------- | ----------------------------- |
| `pop()`              | Remove & return last element  |
| `push(o1, o2, …)`    | Add elements & return length  |
| `shift()`            | Remove & return first element |
| `unshift(o1, o2, …)` | Add elements & return length  |

---

## Function

### Properties of Function

| Property    | Description         |
| ----------- | ------------------- |
| `length`    | Number of arguments |
| `name`      | Name of function    |
| `prototype` | Prototype object    |

### Methods of Function

| Method                         | Description                      |
| ------------------------------ | -------------------------------- |
| `call(newThis, arg1, arg2, …)` | Change `this`                    |
| `apply(newThis, [args])`       | Change `this` with array of args |
| `bind(newThis, arg1, arg2, …)` | Bound function                   |

---

## Math

### Properties of Math

| Property  | Description                  |
| --------- | ---------------------------- |
| `E`       | Euler's constant             |
| `LN2`     | Natural logarithm of 2       |
| `LN10`    | Natural logarithm of 10      |
| `LOG2E`   | Base 2 logarithm of E        |
| `LOG10E`  | Base 10 logarithm of E       |
| `PI`      | Ratio circumference/diameter |
| `SQRT1_2` | Square root of 1/2           |
| `SQRT2`   | Square root of 2             |

### Methods of Math

| Method             | Description                |
| ------------------ | -------------------------- |
| `abs(x)`           | Absolute value             |
| `cbrt(x)`          | Cube root                  |
| `clz32(x)`         | Leading zero bits (32)     |
| `exp(x)`           | Returns eˣ                 |
| `hypot(x1, x2, …)` | Length of hypotenuse       |
| `imul(a, b)`       | Signed multiply            |
| `log(x)`           | Natural logarithm (base e) |
| `log1p(x)`         | Natural logarithm (1+x)    |
| `log10(x)`         | Base 10 logarithm          |
| `log2(x)`          | Base 2 logarithm           |
| `max(x1, x2, …)`   | Max number                 |
| `min(x1, x2, …)`   | Min number                 |
| `pow(base, exp)`   | base^exp                   |
| `random()`         | Float random [0,1)         |
| `sign(x)`          | Sign of number             |
| `sqrt(x)`          | Square root                |

### Rounding Methods

| Method     | Description                     |
| ---------- | ------------------------------- |
| `ceil(x)`  | Rounds up (smallest integer ≥)  |
| `floor(x)` | Rounds down (largest integer ≤) |
| `round(x)` | Rounds to nearest integer       |
| `trunc(x)` | Removes fractional part         |

### Trigonometric Methods

| Method        | Description                |
| ------------- | -------------------------- |
| `acos(x)`     | Arccosine                  |
| `acosh(x)`    | Hyperbolic arccosine       |
| `asin(x)`     | Arcsine                    |
| `asinh(x)`    | Hyperbolic arcsine         |
| `atan(x)`     | Arctangent                 |
| `atan2(x, y)` | Arctangent of quotient x/y |
| `atanh(x)`    | Hyperbolic arctangent      |
| `cos(x)`      | Cosine                     |
| `cosh(x)`     | Hyperbolic cosine          |
| `sin(x)`      | Sine                       |
| `sinh(x)`     | Hyperbolic sine            |
| `tan(x)`      | Tangent                    |
| `tanh(x)`     | Hyperbolic tangent         |

---

## JSON

| Method                            | Description            |
| --------------------------------- | ---------------------- |
| `parse(str, reviver)`             | Parse string to object |
| `stringify(obj, replacer, space)` | Convert to string      |

---

## Error

### Properties of Error

| Property  | Description          |
| --------- | -------------------- |
| `name`    | Name of error        |
| `message` | Description of error |

### Error Types

- `EvalError`
- `InternalError`
- `RangeError`
- `URIError`
- `ReferenceError`
- `SyntaxError`
- `TypeError`

---

## Object

### Property of Object

| Property      | Description                  |
| ------------- | ---------------------------- |
| `constructor` | Reference to object function |

### Static Methods of Object

| Method                                | Description                      |
| ------------------------------------- | -------------------------------- |
| `assign(dst, src1, src2, …)`          | Copy values                      |
| `create(proto, props)`                | Create object with prototype     |
| `defineProperties(obj, props)`        | Define multiple properties       |
| `defineProperty(obj, prop, desc)`     | Define single property           |
| `freeze(obj)`                         | Prevent property changes         |
| `getOwnPropertyDescriptor(obj, prop)` | Get descriptor                   |
| `getOwnPropertyNames(obj)`            | Get own property names           |
| `getOwnPropertySymbols(obj)`          | Get own symbol properties        |
| `getPrototypeOf(obj)`                 | Return prototype                 |
| `is(val1, val2)`                      | Check if same value              |
| `isExtensible(obj)`                   | Check if can add props           |
| `isFrozen(obj)`                       | Check if frozen                  |
| `isSealed(obj)`                       | Check if sealed                  |
| `keys(obj)`                           | Return own enumerable keys       |
| `preventExtensions(obj)`              | Prevent extensions               |
| `seal(obj)`                           | Make properties non‑configurable |
| `setPrototypeOf(obj, proto)`          | Change prototype                 |

### Instance Methods of Object

| Method                       | Description                  |
| ---------------------------- | ---------------------------- |
| `hasOwnProperty(prop)`       | Check if own property exists |
| `isPrototypeOf(obj)`         | Test in another object       |
| `propertyIsEnumerable(prop)` | Check enumerability          |
| `toString()`                 | Equivalent string            |
| `toLocaleString()`           | Locale version               |
| `valueOf()`                  | Primitive value              |

---

## Promise

### Methods of Promise

| Method                          | Description                         |
| ------------------------------- | ----------------------------------- |
| `all(iterable)`                 | Return promise when all resolved    |
| `catch(onRejected)`             | Shorthand for `.then(undefined, s)` |
| `then(onFulfilled, onRejected)` | Chain reactions                     |
| `race(iterable)`                | Return first settled promise        |
| `resolve(value)`                | Return resolved promise             |
| `reject(reason)`                | Return rejected promise             |

---

## Proxy / Reflect

### Proxy Traps (same as Reflect methods)

| Trap / Method                         | Description             |
| ------------------------------------- | ----------------------- |
| `apply(obj, arg, argList)`            | Trap function call      |
| `construct(obj, argList)`             | Trap `new` operator     |
| `defineProperty(obj, prop, desc)`     | Trap define property    |
| `deleteProperty(obj, prop)`           | Trap delete             |
| `enumerate(obj)`                      | Trap `for…in`           |
| `get(obj, prop, receiver)`            | Trap property get       |
| `getOwnPropertyDescriptor(obj, prop)` | Trap descriptor         |
| `getPrototypeOf(obj)`                 | Trap prototype          |
| `has(obj, prop)`                      | Trap `in` operator      |
| `ownKeys(obj)`                        | Trap own keys           |
| `preventExtensions(obj)`              | Trap prevent extensions |
| `set(obj, prop, value)`               | Trap property set       |
| `setPrototypeOf(obj, proto)`          | Trap prototype set      |

---

## Globals

| Method                    | Description              |
| ------------------------- | ------------------------ |
| `eval(str)`               | Evaluate JavaScript code |
| `isFinite(obj)`           | Check if finite number   |
| `isNaN(obj)`              | Check if not‑a‑number    |
| `parseInt(s, radix)`      | String to integer        |
| `parseFloat(s)`           | String to float          |
| `encodeURIComponent(URI)` | Encode URI component     |
| `decodeURIComponent(URI)` | Decode URI component     |

---

## Set

### Property of Set

| Property | Description     |
| -------- | --------------- |
| `size`   | Number of items |

### Methods of Set

| Method         | Description                  |
| -------------- | ---------------------------- |
| `add(item)`    | Add item to set              |
| `has(item)`    | Check if item exists         |
| `delete(item)` | Delete item, returns success |
| `clear()`      | Remove all items             |

### Iteration Methods

| Method      | Description                |
| ----------- | -------------------------- |
| `entries()` | Iterate items (key, value) |
| `values()`  | Iterate only values        |

### Callback Method

| Method                      | Description      |
| --------------------------- | ---------------- |
| `forEach(cb(e, i, a), arg)` | Execute for each |

---

## Map

### Property of Map

| Property | Description        |
| -------- | ------------------ |
| `size`   | Number of elements |

### Methods of Map

| Method            | Description                     |
| ----------------- | ------------------------------- |
| `set(key, value)` | Add key–value pair              |
| `get(key)`        | Return value of key             |
| `has(key)`        | Check if key exists             |
| `delete(key)`     | Delete element, returns success |
| `clear()`         | Remove all elements             |

### Iteration Methods of Map

| Method      | Description                   |
| ----------- | ----------------------------- |
| `entries()` | Iterate elements (key, value) |
| `keys()`    | Iterate only keys             |
| `values()`  | Iterate only values           |

### Callback Method of Map

| Method                      | Description      |
| --------------------------- | ---------------- |
| `forEach(cb(e, i, a), arg)` | Execute for each |

---

## Symbol

### Properties of Symbol

| Property   | Description          |
| ---------- | -------------------- |
| `iterator` | Default iterator     |
| `match`    | Match for regexp     |
| `species`  | Constructor function |

### Methods of Symbol

| Method        | Description                     |
| ------------- | ------------------------------- |
| `for(key)`    | Search existing symbol          |
| `keyFor(sym)` | Return key from global registry |

---

## Generator

### Methods of Generator

| Method             | Description                |
| ------------------ | -------------------------- |
| `next(value)`      | Return { value, done }     |
| `return(value)`    | Return value and done true |
| `throw(exception)` | Throw an error             |

---

## Fast Tips

| Syntax / Keyword          | Description                             |
| ------------------------- | --------------------------------------- |
| `var`                     | Declare variable (function scope)       |
| `let`                     | Declare block‑scoped local variable     |
| `const`                   | Declare constant (read‑only)            |
| `func(a=1)`               | Default parameter value                 |
| `func(...a)`              | Rest argument (spread operator)         |
| `(a) => { … }`            | Arrow function (fat arrow)              |
| ``string `${a}` ``        | Template with variables                 |
| `0b…`                     | Binary (base 2) number to decimal       |
| `0o…`                     | Octal (base 8) number to decimal        |
| `0x…`                     | Hexadecimal (base 16) number to decimal |
| `for (i in array) { … }`  | Iterate array, i = index                |
| `for (e of array) { … }`  | Iterate array, e = value                |
| `class B extends A { … }` | Class sugar syntax                      |

---

> **Note:** This cheat sheet covers the most commonly used features of JavaScript.  
> *Created by @Manz (<http://twitter.com/Manz>) – <http://www.emezeta.com/>*

---

## Version 2

---

### Table of Contents of the Cheat Sheet

- [Object Methods](#object-methods)
- [String Methods](#string-methods)
- [RegExp Methods](#regexp-methods)
- [Array Methods](#array-methods)
- [Number Methods](#number-methods)
- [Date Methods](#date-methods)
- [XMLHttpRequest](#xmlhttprequest)
- [JavaScript in HTML](#javascript-in-html)
- [Built‑in Window Functions](#builtin-window-functions)
- [Regular Expressions](#regular-expressions)
- [Event Handlers](#event-handlers)
- [Functions vs Methods](#functions-vs-methods)
- [DOM APIs](#dom-apis)

---

## Object Methods

| Method                       | Description                                      |
| ---------------------------- | ------------------------------------------------ |
| `toString()`                 | Returns a string representation                  |
| `toLocaleString()`           | Locale‑specific string                           |
| `valueOf()`                  | Returns primitive value                          |
| `hasOwnProperty(prop)`       | Checks own property existence                    |
| `isPrototypeOf(obj)`         | Checks if object is in another’s prototype chain |
| `propertyIsEnumerable(prop)` | Checks if property is enumerable                 |

---

## String Methods

| Method                            | Description                                |
| --------------------------------- | ------------------------------------------ |
| `charAt(index)`                   | Character at position                      |
| `charCodeAt(index)`               | Unicode value at position                  |
| `fromCharCode(n1, n2, …)`         | Create string from Unicode values (static) |
| `concat(str1, str2, …)`           | Concatenate strings                        |
| `indexOf(substr, from)`           | Find first occurrence                      |
| `lastIndexOf(substr, from)`       | Find last occurrence                       |
| `localeCompare(str)`              | Compare with locale                        |
| `match(regex)`                    | Match against regex                        |
| `replace(regex/str, newStr/func)` | Replace matches                            |
| `search(regex)`                   | Search and return index                    |
| `slice(start, end)`               | Extract substring                          |
| `split(sep, limit)`               | Split into array                           |
| `substr(start, length)`           | Extract substring of given length          |
| `substring(start, end)`           | Extract between indices                    |
| `toLowerCase()` / `toUpperCase()` | Change case                                |
| `toLocaleUpperCase()`             | Locale‑specific uppercase                  |

---

## RegExp Methods

| Method       | Description                       |
| ------------ | --------------------------------- |
| `test(str)`  | Check if regex matches            |
| `match(str)` | Retrieve matches (used on string) |
| `exec(str)`  | Execute search and return details |

---

## Array Methods

| Method                               | Description                  |
| ------------------------------------ | ---------------------------- |
| `concat(arr1, arr2, …)`              | Merge arrays                 |
| `join(sep)`                          | Join elements with separator |
| `push(elem1, elem2, …)`              | Add elements to end          |
| `pop()`                              | Remove last element          |
| `reverse()`                          | Reverse order                |
| `shift()`                            | Remove first element         |
| `slice(start, end)`                  | Extract portion              |
| `sort(compareFn)`                    | Sort elements                |
| `splice(start, deleteCount, items…)` | Add/remove elements          |
| `unshift(elem1, elem2, …)`           | Add elements to beginning    |

---

## Number Methods

| Method                   | Description          |
| ------------------------ | -------------------- |
| `toFixed(digits)`        | Fixed‑point notation |
| `toExponential(digits)`  | Exponential notation |
| `toPrecision(precision)` | Precision notation   |

---

## Date Methods

### Getters

| Method                | Description                        |
| --------------------- | ---------------------------------- |
| `getDate()`           | Day of month (1‑31)                |
| `getDay()`            | Day of week (0‑6)                  |
| `getFullYear()`       | Year (4 digits)                    |
| `getHours()`          | Hours (0‑23)                       |
| `getMilliseconds()`   | Milliseconds (0‑999)               |
| `getMinutes()`        | Minutes (0‑59)                     |
| `getMonth()`          | Month (0‑11)                       |
| `getSeconds()`        | Seconds (0‑59)                     |
| `getTime()`           | Milliseconds since epoch           |
| `getTimezoneOffset()` | Offset in minutes                  |
| `getYear()`           | Year (deprecated, use getFullYear) |

### Setters

| Method                          | Description           |
| ------------------------------- | --------------------- |
| `setDate(day)`                  | Set day of month      |
| `setHours(hours, min, sec, ms)` | Set hours             |
| `setMilliseconds(ms)`           | Set milliseconds      |
| `setMinutes(min, sec, ms)`      | Set minutes           |
| `setMonth(month, day)`          | Set month             |
| `setSeconds(sec, ms)`           | Set seconds           |
| `setYear(year)`                 | Set year (deprecated) |

### Conversion / Parsing

| Method                 | Description                        |
| ---------------------- | ---------------------------------- |
| `parse(dateStr)`       | Parse string to timestamp (static) |
| `toDateString()`       | Human‑readable date                |
| `toTimeString()`       | Human‑readable time                |
| `toLocaleTimeString()` | Locale‑specific time               |
| `toUTCString()`        | UTC string representation          |

---

## XMLHttpRequest

### Creating the Object

```javascript
// Safari, Mozilla, Opera:
var req = new XMLHttpRequest();

// Internet Explorer:
var req = new ActiveXObject("Microsoft.XMLHTTP");
```

### Methods of the Request

| Method                            | Description                  |
| --------------------------------- | ---------------------------- |
| `abort()`                         | Abort the request            |
| `getAllResponseHeaders()`         | Get all response headers     |
| `getResponseHeader(header)`       | Get specific response header |
| `open(method, URL)`               | Initialize request           |
| `send(body)`                      | Send the request             |
| `setRequestHeader(header, value)` | Set a request header         |

### Properties of the Request

| Property             | Description                     |
| -------------------- | ------------------------------- |
| `onreadystatechange` | Event handler for state changes |
| `readyState`         | Current state (0‑4)             |
| `responseText`       | Response as string              |
| `responseXML`        | Response as XML document        |
| `status`             | HTTP status code                |
| `statusText`         | HTTP status text                |

### readyState Values

| Value | State         | Description                       |
| ----- | ------------- | --------------------------------- |
| 0     | Uninitialized | Object created, not opened        |
| 1     | Loading       | `open()` called, not sent         |
| 2     | Loaded        | `send()` called, headers received |
| 3     | Interactive   | Downloading response body         |
| 4     | Complete      | Operation finished                |

---

## JavaScript in HTML

### External JavaScript File

```html
<script type="text/javascript" src="javascript.js"></script>
```

### Inline JavaScript

```html
<script type="text/javascript">
  <!--
    // JavaScript here
  //-->
</script>
```

---

## Built‑in Window Functions

| Function                    | Description                  |
| --------------------------- | ---------------------------- |
| `alert(message)`            | Display alert dialog         |
| `blur()`                    | Remove focus from window     |
| `clearTimeout(id)`          | Clear timeout                |
| `close()`                   | Close window                 |
| `decodeURI(uri)`            | Decode URI                   |
| `decodeURIComponent(uri)`   | Decode URI component         |
| `encodeURI(uri)`            | Encode URI                   |
| `encodeURIComponent(uri)`   | Encode URI component         |
| `escape(string)`            | Escape string (deprecated)   |
| `eval(code)`                | Evaluate JavaScript code     |
| `focus()`                   | Focus window                 |
| `isFinite(value)`           | Check if finite number       |
| `isNaN(value)`              | Check if Not‑a‑Number        |
| `open(url, name, features)` | Open new window              |
| `parseFloat(string)`        | Parse to float               |
| `parseInt(string, radix)`   | Parse to integer             |
| `print()`                   | Print window contents        |
| `setTimeout(func, delay)`   | Execute after delay          |
| `unescape(string)`          | Unescape string (deprecated) |

---

## Regular Expressions

### Syntax

```javascript
var regex = /pattern/modifiers;
```

### Modifiers

| Modifier | Description                            |
| -------- | -------------------------------------- |
| `g`      | Global matching (all matches)          |
| `i`      | Case‑insensitive matching              |
| `s`      | Single line mode (dot matches newline) |
| `m`      | Multi‑line mode                        |

### Pattern Metacharacters

| Pattern      | Description                                                   |
| ------------ | ------------------------------------------------------------- |
| `^`          | Start of string                                               |
| `$`          | End of string                                                 |
| `.`          | Any single character (except newline)                         |
| `(a\|b)`     | Alternation (a or b)                                          |
| `(...)`      | Grouping                                                      |
| `[abc]`      | Any character in the set (a, b, or c)                         |
| `[^abc]`     | Any character not in the set                                  |
| `a?`         | Zero or one of `a`                                            |
| `a*`         | Zero or more of `a`                                           |
| `a+`         | One or more of `a`                                            |
| `a{3}`       | Exactly 3 of `a`                                              |
| `a{3,}`      | 3 or more of `a`                                              |
| `a{3,6}`     | Between 3 and 6 of `a`                                        |
| `!(pattern)` | "Not" prefix – apply rule when URL does **not** match pattern |

---

## Event Handlers

| Event         | Description              |
| ------------- | ------------------------ |
| `onAbort`     | Loading of image aborted |
| `onBlur`      | Element loses focus      |
| `onChange`    | Value of element changes |
| `onClick`     | Mouse click              |
| `onDblClick`  | Double‑click             |
| `onDragDrop`  | Drag and drop (Netscape) |
| `onError`     | Error occurs             |
| `onFocus`     | Element gains focus      |
| `onKeyDown`   | Key pressed down         |
| `onKeyPress`  | Key pressed and released |
| `onKeyUp`     | Key released             |
| `onLoad`      | Document/image loaded    |
| `onMouseDown` | Mouse button pressed     |
| `onMouseMove` | Mouse moved              |
| `onMouseOut`  | Mouse leaves element     |
| `onMouseOver` | Mouse enters element     |
| `onMouseUp`   | Mouse button released    |
| `onMove`      | Window moved (Netscape)  |
| `onReset`     | Form reset               |
| `onResize`    | Window resized           |
| `onSelect`    | Text selected            |
| `onSubmit`    | Form submitted           |
| `onUnload`    | Document unloaded        |

---

## Functions vs Methods

- **Function**: A standalone block of code, not associated with any object.
- **Method**: A function that belongs to an object (e.g., `obj.methodName()`).

---

## DOM APIs

### Document

| Method                          | Description                  |
| ------------------------------- | ---------------------------- |
| `clear()`                       | Clears document (deprecated) |
| `createDocument()`              | Create an empty document     |
| `createDocumentFragment()`      | Create a document fragment   |
| `createElement(tagName)`        | Create a new element         |
| `createEvent(type)`             | Create an event object       |
| `createRange()`                 | Create a range object        |
| `createTextNode(text)`          | Create a text node           |
| `getElementsByTagName(tagName)` | Get elements by tag name     |
| `getElementById(id)`            | Get element by ID            |
| `write(text)`                   | Write HTML to document       |

### Node

| Method                                         | Description                  |
| ---------------------------------------------- | ---------------------------- |
| `addEventListener(type, listener, useCapture)` | Add event listener           |
| `appendChild(node)`                            | Append child node            |
| `attachEvent(type, listener)`                  | IE‑specific attach           |
| `cloneNode(deep)`                              | Clone node                   |
| `createTextRange()`                            | Create a text range (IE)     |
| `detachEvent(type, listener)`                  | IE‑specific detach           |
| `dispatchEvent(event)`                         | Dispatch event               |
| `fireEvent(type)`                              | Fire event (IE)              |
| `getAttributeNS(namespace, name)`              | Get namespaced attribute     |
| `getAttributeNode(name)`                       | Get attribute node           |
| `hasChildNodes()`                              | Check for child nodes        |
| `hasAttribute(name)`                           | Check attribute existence    |
| `hasAttributes()`                              | Check any attributes         |
| `insertBefore(newNode, refNode)`               | Insert before reference node |
| `removeChild(node)`                            | Remove child node            |
| `removeEventListener(type, listener)`          | Remove event listener        |
| `replaceChild(newNode, oldNode)`               | Replace child node           |
| `scrollIntoView()`                             | Scroll element into view     |

### Form

| Method     | Description     |
| ---------- | --------------- |
| `submit()` | Submit the form |

### DOM Collections

| Method        | Description                        |
| ------------- | ---------------------------------- |
| `item(index)` | Return item at index in collection |

### Range

| Method                           | Description                     |
| -------------------------------- | ------------------------------- |
| `collapse(toStart)`              | Collapse range                  |
| `createContextualFragment(html)` | Create fragment from HTML       |
| `moveEnd(unit, count)`           | Move end point (IE)             |
| `moveStart(unit, count)`         | Move start point (IE)           |
| `parentElement()`                | Get parent element (IE)         |
| `select()`                       | Select range                    |
| `setStartBefore(refNode)`        | Set start before reference node |

### Style

| Method                                   | Description                 |
| ---------------------------------------- | --------------------------- |
| `getPropertyValue(property)`             | Get computed style property |
| `setProperty(property, value, priority)` | Set style property          |

### Event

| Method                                 | Description            |
| -------------------------------------- | ---------------------- |
| `initEvent(type, bubbles, cancelable)` | Initialize event       |
| `preventDefault()`                     | Prevent default action |
| `stopPropagation()`                    | Stop event bubbling    |

### XMLSerializer

| Method                    | Description                  |
| ------------------------- | ---------------------------- |
| `serializeToString(node)` | Serialize node to XML string |

### XMLHTTP (XMLHttpRequest)

| Method              | Description       |
| ------------------- | ----------------- |
| `open(method, url)` | (Already covered) |
| `send(body)`        | (Already covered) |

### XMLDOM

| Method               | Description          |
| -------------------- | -------------------- |
| `loadXML(xmlString)` | Load XML from string |

### DOMParser

| Method                              | Description                    |
| ----------------------------------- | ------------------------------ |
| `parseFromString(string, mimeType)` | Parse string into DOM document |

---

> *Cheat sheet adapted from AddedBytes.com and other sources.*

---
