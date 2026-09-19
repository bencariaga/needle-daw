# CSS Grid

CSS Grid Layout is a powerful two‑dimensional layout system for the web, allowing you to design complex responsive layouts with rows and columns.

---

## Table of Contents

- [Grid Terminology](#grid-terminology)
- [Gap / Gutter Properties](#gap--gutter-properties)
- [Grid Placement Properties](#grid-placement-properties)
- [Shorthand & Shortcuts](#shorthand--shortcuts)
- [Keyword Values](#keyword-values)

---

## Grid Terminology

| Term           | Description                                                                               |
| -------------- | ----------------------------------------------------------------------------------------- |
| **Grid Line**  | The dividing lines that make up the structure of the grid (both horizontal and vertical). |
| **Grid Track** | The space between two adjacent grid lines (a row or column).                              |
| **Grid Cell**  | A single unit of the grid, defined by the intersection of a row and a column.             |
| **Grid Area**  | A rectangular area of the grid defined by four grid lines (can contain multiple cells).   |

---

## Gap / Gutter Properties

These properties define the spacing between grid tracks.

### `row-gap`

Sets the gap between grid rows.

```css
.parent {
  row-gap: 50px;
}
```

### `column-gap`

Sets the gap between grid columns.

```css
.parent {
  column-gap: 50px;
}
```

### `gap` (shorthand)

Sets both row and column gaps in one declaration.

```css
.parent {
  gap: 50px 10px;  /* row-gap: 50px, column-gap: 10px */
}
```

---

## Grid Placement Properties

These properties are used on **grid items** (children) to define where they sit within the grid.

### `grid-row-start`

Specifies where the item starts vertically (row line).

```css
.item {
  grid-row-start: 1;  /* starts at row grid line 1 */
}
```

### `grid-row-end`

Specifies where the item ends vertically (row line).

```css
.item {
  grid-row-end: 3;  /* ends at row grid line 3 */
}
```

### `grid-column-start`

Specifies where the item starts horizontally (column line).

```css
.item {
  grid-column-start: 2;  /* starts at column grid line 2 */
}
```

### `grid-column-end`

Specifies where the item ends horizontally (column line).

```css
.item {
  grid-column-end: 4;  /* ends at column grid line 4 */
}
```

---

## Shorthand & Shortcuts

### `grid-row` (shorthand)

Combines `grid-row-start` and `grid-row-end`.

```css
.item {
  grid-row: 1 / 3;  /* start at line 1, end at line 3 */
}
```

### `grid-column` (shorthand)

Combines `grid-column-start` and `grid-column-end`.

```css
.item {
  grid-column: 2 / 4;  /* start at line 2, end at line 4 */
}
```

### `grid-area` (shorthand)

Can combine all four placement values: `row-start / column-start / row-end / column-end`.

```css
.item {
  grid-area: 1 / 2 / 3 / 4;
}
```

---

## Keyword Values

These can be used with `grid-row-start/end` and `grid-column-start/end`:

| Value           | Description                                                  |
| --------------- | ------------------------------------------------------------ |
| `auto`          | Automatic placement (default).                               |
| `<line-name>`   | Refer to a named grid line using the line's custom name.     |
| `<line-number>` | Refer to a grid line by its numeric index (starting from 1). |
| `span N`        | The item will span across **N** tracks.                      |

### Example with `span`

```css
.item {
  grid-row: span 2;     /* spans 2 rows */
  grid-column: span 3;  /* spans 3 columns */
}
```

---

> **Note**: CSS Grid is a flexible and powerful tool. Experiment with combining these properties to create complex, responsive layouts with ease!
