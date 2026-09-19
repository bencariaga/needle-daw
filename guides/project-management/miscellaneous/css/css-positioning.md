# CSS Positioning

CSS positioning is a property used to specify how an element is positioned in a document. There are five main position values: `static`, `relative`, `absolute`, `fixed`, and `sticky`.

---

## Table of Contents

- [CSS Positioning](#css-positioning)
  - [Table of Contents](#table-of-contents)
  - [Static](#static)
  - [Relative](#relative)
  - [Absolute](#absolute)
  - [Fixed](#fixed)
  - [Sticky](#sticky)
  - [Need More?](#need-more)

---

## Static

**Default value.** Elements are positioned according to the normal document flow. The `top`, `right`, `bottom`, and `left` properties have **no effect** on static elements.

```css
.element {
  position: static;
}
```

---

## Relative

The element is positioned **relative to its normal position**.  
Shifting it does **not** affect the layout of other elements – the space originally occupied is preserved.

```css
.element {
  position: relative;
  right: -15px;   /* moves element 15px to the right from its normal spot */
}
```

> Use offsets (`top`, `right`, `bottom`, `left`) to nudge the element from where it would normally be.

---

## Absolute

The element is positioned **relative to its nearest positioned ancestor** (i.e., an ancestor with a position other than `static`).  
If no such ancestor exists, it uses the document `<body>` and moves along with page scrolling.

The element is **removed from the normal document flow** – it does not affect the layout of other elements.

```css
.element {
  position: absolute;
  top: 20px;
  left: 30px;
}
```

---

## Fixed

The element is positioned **relative to the viewport** (the browser window).  
This means it **stays in the same place even when the page is scrolled**.  
It is removed from the normal flow.

```css
.element {
  position: fixed;
  bottom: 10px;
  right: 10px;
}
```

---

## Sticky

The element is treated as `relative` **until it crosses a defined scroll threshold**, at which point it becomes `fixed` (sticks to the viewport).

```css
.element {
  position: sticky;
  top: 0;   /* sticks to the top when scrolling reaches that point */
}
```

> Useful for headers or sidebars that should remain visible while scrolling within their container.

---

## Need More?

- Practice your CSS positioning skills on our YouTube channel: **NOVA DESIGNS**
- For custom website inquiries, contact us at: **<novadesigns.creative@gmail.com>**

---
