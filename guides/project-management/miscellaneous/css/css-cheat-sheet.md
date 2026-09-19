# CSS Cheat Sheet

## What is CSS?

CSS (Cascading Style Sheets) is a stylesheet language used to describe the presentation of a document written in a markup language like HTML, XML, etc. CSS enhances the look and feel of the webpage by describing how elements should be rendered on screen or in other media.

## What is a CSS Cheat Sheet?

A CSS Cheat Sheet provides you with the most common style snippets, including:

- Gradient
- Background
- Button
- Font family
- Order
- Radius
- Box
- Text-shadow
- Color picker
- More tools to add visual weight to your document

All these and other useful web design tools can be found on a single page.

---

## Table of Contents

- CSS Basics
- Selectors
- Font Properties
- Text Properties
- Background Properties
- Box Properties
- Shadow Properties
- Gradient
- Border Properties
- Classification Properties
- CSS Functions
- Media Queries

---

## CSS Basics

Cascading Style Sheet (CSS) is used to set the style in web pages that contain HTML elements. Here, we'll see three different ways to add CSS for your HTML:

### External CSS

An external CSS file with a `.css` extension contains only style properties.

```css
selector {
  property1: value1;
  property2: value2;
}
```

Include the external CSS file in the HTML document using a `<link>` tag:

```html
<link rel="stylesheet" type="text/css" href="/style.css" />
```

### Internal CSS (Embedded)

CSS is embedded within the HTML file using a `<style>` tag.

```html
<style type="text/css">
  div { color: #444; }
</style>
```

### Inline CSS

CSS properties are applied directly within the body section using the `style` attribute on HTML tags.

```html
<tag style="property: value"> </tag>
```

### Clearfix

Clears floats and helps control margins and padding.

```css
.clearfix::after {
  content: "";
  clear: both;
  display: block;
}
```

---

## Selectors

Selectors are used to find or select the HTML elements you want to style.

### Basic Selectors

| Selector  | Description                                            | Syntax                                    |
| --------- | ------------------------------------------------------ | ----------------------------------------- |
| Universal | Selects all elements on the page.                      | `* { property: value; }`                  |
| Type      | Selects all HTML elements of a given type.             | `p { property: value; }`                  |
| ID        | Selects an element based on its unique `id` attribute. | `#id { property: value; }`                |
| Class     | Selects all elements with a given `class` attribute.   | `.class { property: value; }`             |
| Attribute | Selects all elements that have a specified attribute.  | `a[attribute=value] { property: value; }` |

### Combinators

Complex selectors consisting of more than one selector with a relationship between them.

```css
selector1 selector2 { property: value; }      /* Descendant */
selector1 > selector2 { property: value; }    /* Child */
selector1 + selector2 { property: value; }    /* Adjacent sibling */
```

### Pseudo-classes

Define the special state of an element to add an effect based on its states.

```css
selector:pseudo-class {
  property: value;
}
```

---

## Font Properties

Used to style the font content of HTML elements.

| Property       | Description                                               | Syntax                                                                  |
| -------------- | --------------------------------------------------------- | ----------------------------------------------------------------------- |
| `font-family`  | Specifies the font family for the element's text content. | `font-family: family-name \| generic-family \| initial \| inherit;`     |
| `font-style`   | Styles the text as normal, italic, or oblique.            | `font-style: normal \| italic \| oblique \| initial \| inherit;`        |
| `font-variant` | Converts all lowercase letters to uppercase (small caps). | `font-variant: normal \| small-caps \| initial;`                        |
| `font-weight`  | Specifies the thickness or weight of the font.            | `font-weight: normal \| bold \| number \| initial \| inherit \| unset;` |
| `font-size`    | Specifies the size of the text.                           | `font-size: small \| medium \| large \| initial \| inherit;`            |

---

## Text Properties

CSS text formatting properties are used to format and style text by setting their color, alignment, and more.

---
