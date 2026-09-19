# JSON Cheat Sheet

## JSON Syntax

The JSON syntax is largely a subset of JavaScript syntax.  
Its core components are:

- **Key/value pairs** represent data.
- **Data** is separated by commas.
- **Curly brackets `{}`** represent objects.
- **Square brackets `[]`** delineate arrays.

A typical JSON structure looks like:

```json
{
  "key1": "value1",
  "key2": "value2",
  "key3": "value3"
}
```

---

## Types of Values

There are **six** kinds of values in JSON.

### Arrays

An array is an ordered list of values surrounded by square brackets, each value separated by a comma.

**Example:**

```json
[
  { "firstName": "Jack", "lastName": "Smith" },
  { "firstName": "Jane", "lastName": "Perkins" },
  { "firstName": "Richard", "lastName": "Kilmer" }
]
```

### Objects

An object contains a collection of key–value pairs. Keys and values are separated by a colon, and each pair is separated by a comma. All keys are enclosed in double quotation marks.

**Example:**

```json
{
  "spouse": {
    "firstName": "John",
    "lastName": "Smith"
  }
}
```

### Strings

A string is a sequence of zero or more Unicode characters enclosed in double quotation marks.

**Example:**

```json
{ "city": "London" }
```

### ④ Numbers

A number can be an integer or a floating‑point value.

**Example:**

```json
{ "age": 45 }
```

### Boolean

A boolean value is either `true` or `false`.

**Example:**

```json
{ "active": true }
```

### Null

`null` indicates that no information is available for that key.

**Example:**

```json
{ "middleName": null }
```

---

## Coding with JSON

Below is a complete JSON example that illustrates all the value types:

```json
{
  "name": "Jennifer",
  "age": 39,
  "religion": null,
  "married": true,
  "spouse": {
    "firstName": "John",
    "lastName": "Smith"
  },
  "children": [
    { "firstName": "Jackson", "lastName": "Smith" },
    { "firstName": "Jackie", "lastName": "Smith" },
    { "firstName": "Jacob", "lastName": "Smith" },
    { "firstName": "Jacinda", "lastName": "Smith" }
  ]
}
```

### What each part means

| Key          | Value type | Description                                              |
| ------------ | ---------- | -------------------------------------------------------- |
| `"name"`     | String     | `"Jennifer"`                                             |
| `"age"`      | Number     | `39`                                                     |
| `"religion"` | Null       | `null` (no value)                                        |
| `"married"`  | Boolean    | `true`                                                   |
| `"spouse"`   | Object     | Contains `firstName` and `lastName`                      |
| `"children"` | Array      | Contains four object literals, each representing a child |

---

> **Tip:** JSON is a lightweight data‑interchange format that is easy for humans to read and write, and easy for machines to parse and generate. It is language‑independent.

---
