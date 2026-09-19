# CSS Flexbox

> **Flexbox** (short for "Flexible Box") is a layout model in CSS designed for building dynamic and responsive user interfaces.

---

## Table of Contents

- [CSS Flexbox](#css-flexbox)
  - [Table of Contents](#table-of-contents)
  - [flex-direction](#flex-direction)
  - [align-items](#align-items)
  - [justify-content](#justify-content)
  - [flex-wrap](#flex-wrap)
  - [align-self / justify-self](#align-self--justify-self)
  - [order](#order)
  - [flex-grow](#flex-grow)
  - [flex-shrink](#flex-shrink)
  - [flex-basis](#flex-basis)
  - [Need More?](#need-more)

---

## flex-direction

Determines the direction in which flex items are placed along the **main axis**.

```css
flex-direction: row;    /* default, left to right */
flex-direction: column; /* top to bottom */
```

> **Visual example**: In `row`, items flow horizontally; in `column`, they flow vertically.

---

## align-items

Defines how flex items are aligned along the **cross axis** (perpendicular to the main axis).

```css
align-items: start;   /* items packed at the start of the cross axis */
align-items: center;  /* items centered along the cross axis */
align-items: end;     /* items packed at the end of the cross axis */
align-items: stretch; /* items stretch to fill the cross axis (default) */
```

> **Note**: The diagrams in the original showed align‑items affecting both X and Y, but in Flexbox it always affects the **cross axis**.  
>
> - For `flex-direction: row` → cross axis is vertical (Y).  
> - For `flex-direction: column` → cross axis is horizontal (X).

---

## justify-content

Defines how flex items are aligned along the **main axis** (the direction of `flex-direction`).

```css
justify-content: start;    /* items packed at the start of the main axis */
justify-content: center;   /* items centered along the main axis */
justify-content: end;      /* items packed at the end of the main axis */
justify-content: space-between; /* even spacing between items */
justify-content: space-around;  /* even spacing around each item */
justify-content: space-evenly;  /* even spacing between and around items */
```

> **Visual**: Space is distributed evenly along the main axis.

---

## flex-wrap

Controls whether the flex container should wrap its items onto multiple lines.

```css
flex-wrap: nowrap;   /* default, all items on one line */
flex-wrap: wrap;     /* items wrap onto multiple lines if needed */
```

---

## align-self / justify-self

These properties allow you to override the alignment of a **single flex item**.

- `align-self` overrides `align-items` for that item.
- `justify-self` is **not** supported in Flexbox (use `margin: auto` instead).

```css
.container {
  justify-content: center;
  align-items: center;
}

.container p {
  align-self: end;    /* this item will align to the end of the cross axis */
}
```

---

## order

Specifies the order in which flex items are displayed within the container.

```css
.red-box {
  order: 1;   /* default is 0, lower numbers appear first */
}

.blue-box {
  order: 3;   /* will appear after items with order 0,1,2 */
}
```

---

## flex-grow

Determines how a flex item grows relative to the other items when there is extra space.

```css
.box-1 {
  flex-grow: 1;   /* each item gets equal share */
}

.box-2 {
  flex-grow: 2;   /* this item gets twice as much extra space as others */
}
```

> Default value is `0` (no growth).

---

## flex-shrink

Defines how a flex item should shrink when there is not enough space.

```css
.first-box {
  flex-shrink: 1;   /* default, items shrink equally */
}

.second-box {
  flex-shrink: 2;   /* this item shrinks twice as much as others */
}
```

> Default value is `1`.

---

## flex-basis

Sets the initial size of a flex item along the main axis before any remaining space is distributed.

```css
.item {
  flex-basis: 250px;   /* the item starts at 250px */
}
```

> You can also use `flex: grow shrink basis` shorthand.

---

## Need More?

- Practice your Flexbox skills on our YouTube channel: **NOVA DESIGNS**
- For custom website needs, contact: **<novadesigns.creative@gmail.com>**

---
