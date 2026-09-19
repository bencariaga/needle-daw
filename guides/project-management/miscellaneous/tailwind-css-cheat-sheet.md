# Tailwind CSS Cheat Sheet

---

## Version 1

### Spacing

Utility classes from `0` to `96` (in steps of 4 up to 12, then larger steps):

```text
0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 72, 80, 96
```

*(These correspond to `w-`, `h-`, `m-`, `p-`, `gap-`, etc.)*

### Breakpoints

| Screen | Min-width |
| :----- | :-------- |
| `sm`   | `640px`   |
| `md`   | `768px`   |
| `lg`   | `1024px`  |
| `xl`   | `1280px`  |
| `2xl`  | `1536px`  |

### Pseudo Class

| State             | Class (prefix)       |
| :---------------- | :------------------- |
| Hover             | `hover:`             |
| Focus             | `focus:`             |
| Active            | `active:`            |
| Visited           | `visited:`           |
| Target            | `target:`            |
| First Child       | `first:`             |
| Last Child        | `last:`              |
| Odd Child         | `odd:`               |
| Even Child        | `even:`              |
| Disabled          | `disabled:`          |
| Enabled           | `enabled:`           |
| Checked           | `checked:`           |
| Indeterminate     | `indeterminate:`     |
| Default           | `default:`           |
| Required          | `required:`          |
| Valid             | `valid:`             |
| Invalid           | `invalid:`           |
| In Range          | `in-range:`          |
| Out of Range      | `out-of-range:`      |
| Placeholder Shown | `placeholder-shown:` |
| Autofill          | `autofill:`          |
| Read Only         | `read-only:`         |

#### Pseudo Class: Modes

- **Dark Mode:** `dark:`, `light:` (Depends on config), `system:`

#### Functions & Directives

- **Responsive:** `sm:`, `md:`, `lg:`, `xl:`, `2xl:`
- **Import:** `@import`
- **Layer:** `@layer base`, `@layer components`, `@layer utilities`
- **Apply:** `@apply`
- **Variants:** `@variants`, `@responsive`, `@screen`

#### Opacity

`opacity-{0-100}` (Example: `opacity-50`, `opacity-100`)

#### Colors

Available color families and shades:

```text
Slate, Gray, Zinc, Neutral, Stone, Red, Orange, Amber, Yellow, Lime, Green, Emerald, Teal, Cyan, Sky, Blue, Indigo, Violet, Purple, Fuchsia, Pink, Rose
```

*Shades range from `50` to `950`.* (Example: `bg-blue-500`, `text-red-600`)

---

### Flexbox & Grid Utilities

#### Flex

- **Direction:** `flex-row`, `flex-row-reverse`, `flex-col`, `flex-col-reverse`
- **Wrap:** `flex-wrap`, `flex-wrap-reverse`, `flex-nowrap`
- **Flex Grow/Shrink:** `flex-1`, `flex-auto`, `flex-initial`, `flex-none`, `grow`, `grow-0`, `shrink`, `shrink-0`
- **Justify Content:** `justify-start`, `justify-end`, `justify-center`, `justify-between`, `justify-around`, `justify-evenly`
- **Align Items:** `items-start`, `items-end`, `items-center`, `items-baseline`, `items-stretch`
- **Align Self:** `self-auto`, `self-start`, `self-end`, `self-center`, `self-stretch`, `self-baseline`
- **Align Content:** `content-start`, `content-end`, `content-center`, `content-between`, `content-around`, `content-evenly`

#### Grid

- **Grid Columns:** `grid-cols-{1-12}`, `grid-cols-none`, `grid-cols-subgrid`
- **Grid Rows:** `grid-rows-{1-6}`, `grid-rows-none`, `grid-rows-subgrid`
- **Col Span:** `col-span-{1-12}`, `col-span-full`, `col-start-{1-13}`, `col-end-{1-13}`, `col-auto`
- **Row Span:** `row-span-{1-6}`, `row-span-full`, `row-start-{1-7}`, `row-end-{1-7}`, `row-auto`
- **Gaps:** `gap-{0-96}`, `gap-x-{0-96}`, `gap-y-{0-96}`

#### Spacing (Margins & Paddings)

- **Margins:** `m-`, `mx-`, `my-`, `mt-`, `mr-`, `mb-`, `ml-` (`{0-96}` or `auto`)
- **Paddings:** `p-`, `px-`, `py-`, `pt-`, `pr-`, `pb-`, `pl-` (`{0-96}`)

#### Flex/Grid Alias

- **Order:** `order-{1-12}`, `order-first`, `order-last`, `order-none`
- **Items:** `items-start`, `items-end`, `items-center`, `items-baseline`, `items-stretch`
- **Self:** `self-auto`, `self-start`, `self-end`, `self-center`, `self-stretch`
- **Content:** `content-start`, `content-end`, `content-center`, `content-between`, `content-around`, `content-evenly`

---

### Borders

- **Width:** `border`, `border-0`, `border-2`, `border-4`, `border-8`
- **Directional Width:** `border-t`, `border-r`, `border-b`, `border-l`, `border-x`, `border-y`
- **Style:** `border-solid`, `border-dashed`, `border-dotted`, `border-double`, `border-hidden`, `border-none`
- **Color:** `border-{color}-{shade}`, `border-inherit`, `border-current`, `border-transparent`
- **Radius:** `rounded-{sm|md|lg|xl|2xl|3xl|full|none}`, `rounded-t`, `rounded-r`, `rounded-b`, `rounded-l`, `rounded-tl`, `rounded-tr`, `rounded-bl`, `rounded-br`
- **Divide:** `divide-{x|y}-{0-8}`, `divide-{color}-{shade}`, `divide-{solid|dashed|dotted|double|none}`, `divide-reverse`
- **Ring Width:** `ring`, `ring-0`, `ring-1`, `ring-2`, `ring-4`, `ring-8`, `ring-inset`
- **Ring Color:** `ring-{color}-{shade}`, `ring-opacity-{0-100}`, `ring-offset-{0-8}`, `ring-offset-{color}`

---

### Layout

- **Container:** `container`
- **Box Decoration:** `box-decoration-slice`, `box-decoration-clone`
- **Box Sizing:** `box-border`, `box-content`
- **Display:** `block`, `inline-block`, `inline`, `flex`, `inline-flex`, `grid`, `inline-grid`, `table`, `inline-table`, `table-caption`, `table-cell`, `table-column`, `table-column-group`, `table-footer-group`, `table-header-group`, `table-row-group`, `table-row`, `flow-root`, `hidden`, `list-item`, `contents`
- **Floats:** `float-right`, `float-left`, `float-none`
- **Clear:** `clear-left`, `clear-right`, `clear-both`, `clear-none`
- **Object Fit:** `object-contain`, `object-cover`, `object-fill`, `object-none`, `object-scale-down`
- **Object Position:** `object-bottom`, `object-center`, `object-left`, `object-left-bottom`, `object-left-top`, `object-right`, `object-right-bottom`, `object-right-top`, `object-top`
- **Overflow:** `overflow-auto`, `overflow-hidden`, `overflow-clip`, `overflow-visible`, `overflow-scroll`, `overflow-x-auto`, `overflow-y-auto`, `overflow-x-hidden`, `overflow-y-hidden`, `overflow-x-visible`, `overflow-y-visible`, `overflow-x-scroll`, `overflow-y-scroll`
- **Position:** `static`, `fixed`, `absolute`, `relative`, `sticky`
- **Top/Right/Bottom/Left:** `inset`, `inset-x`, `inset-y`, `top`, `right`, `bottom`, `left` (`{0-96}` or `auto`), `inset-{size}`
- **Visibility:** `visible`, `invisible`, `collapse`
- **Z-Index:** `z-0`, `z-10`, `z-20`, `z-30`, `z-40`, `z-50`, `z-auto`

---

### Typography

- **Font Family:** `font-sans`, `font-serif`, `font-mono`
- **Font Size:** `text-xs`, `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl`, `text-3xl`, `text-4xl`, `text-5xl`, `text-6xl`, `text-7xl`, `text-8xl`, `text-9xl`
- **Font Smoothing:** `antialiased`, `subpixel-antialiased`
- **Font Style:** `italic`, `not-italic`
- **Font Weight:** `font-thin`, `font-extralight`, `font-light`, `font-normal`, `font-medium`, `font-semibold`, `font-bold`, `font-extrabold`, `font-black`
- **Font Variant Numeric:** `normal-nums`, `ordinal`, `slashed-zero`, `lining-nums`, `oldstyle-nums`, `proportional-nums`, `tabular-nums`, `diagonal-fractions`, `stacked-fractions`
- **Letter Spacing:** `tracking-tighter`, `tracking-tight`, `tracking-normal`, `tracking-wide`, `tracking-wider`, `tracking-widest`
- **Line Height:** `leading-3`, `leading-4`, `leading-5`, `leading-6`, `leading-7`, `leading-8`, `leading-9`, `leading-10`, `leading-none`, `leading-tight`, `leading-snug`, `leading-normal`, `leading-relaxed`, `leading-loose`
- **List Style:** `list-none`, `list-disc`, `list-decimal`, `list-inside`, `list-outside`
- **Text Align:** `text-left`, `text-center`, `text-right`, `text-justify`, `text-start`, `text-end`
- **Text Color:** `text-{color}-{shade}`, `text-inherit`, `text-current`, `text-transparent`, `text-opacity-{0-100}`
- **Text Decoration:** `underline`, `overline`, `line-through`, `no-underline`, `decoration-{color}`, `decoration-{solid|double|dotted|dashed|wavy}`, `decoration-{0|1|2|4|8}`, `underline-offset-{0-8}`
- **Text Transform:** `uppercase`, `lowercase`, `capitalize`, `normal-case`
- **Vertical Align:** `align-baseline`, `align-top`, `align-middle`, `align-bottom`, `align-text-top`, `align-text-bottom`, `align-sub`, `align-super`
- **Whitespace:** `whitespace-normal`, `whitespace-nowrap`, `whitespace-pre`, `whitespace-pre-line`, `whitespace-pre-wrap`, `whitespace-break-spaces`
- **Word Break:** `break-normal`, `break-words`, `break-all`, `break-keep`
- **Content:** `content-none` (and custom content via `content-['...']`)

---

### Backgrounds

- **Background Attachment:** `bg-fixed`, `bg-local`, `bg-scroll`
- **Background Clip:** `bg-clip-border`, `bg-clip-padding`, `bg-clip-content`, `bg-clip-text`
- **Background Color:** `bg-{color}-{shade}`, `bg-inherit`, `bg-current`, `bg-transparent`, `bg-opacity-{0-100}`
- **Background Image:** `bg-none`, `bg-gradient-to-t`, `bg-gradient-to-tr`, `bg-gradient-to-r`, `bg-gradient-to-br`, `bg-gradient-to-b`, `bg-gradient-to-bl`, `bg-gradient-to-l`, `bg-gradient-to-tl`
- **Gradient Color Stops:** `from-{color}`, `via-{color}`, `to-{color}`, `from-{0-100}%`, `via-{0-100}%`, `to-{0-100}%`
- **Background Origin:** `bg-origin-border`, `bg-origin-padding`, `bg-origin-content`
- **Background Position:** `bg-bottom`, `bg-center`, `bg-left`, `bg-left-bottom`, `bg-left-top`, `bg-right`, `bg-right-bottom`, `bg-right-top`, `bg-top`, `bg-{position}`
- **Background Repeat:** `bg-repeat`, `bg-no-repeat`, `bg-repeat-x`, `bg-repeat-y`, `bg-repeat-round`, `bg-repeat-space`
- **Background Size:** `bg-auto`, `bg-cover`, `bg-contain`

---

### Interactivity

- **Appearance:** `appearance-none`
- **Cursor:** `cursor-auto`, `cursor-default`, `cursor-pointer`, `cursor-wait`, `cursor-text`, `cursor-move`, `cursor-help`, `cursor-not-allowed`, `cursor-none`, `cursor-context-menu`, `cursor-progress`, `cursor-cell`, `cursor-crosshair`, `cursor-vertical-text`, `cursor-alias`, `cursor-copy`, `cursor-no-drop`, `cursor-grab`, `cursor-grabbing`, `cursor-ew-resize`, `cursor-ns-resize`, `cursor-nesw-resize`, `cursor-nwse-resize`, `cursor-col-resize`, `cursor-row-resize`
- **Outline:** `outline-none`, `outline`, `outline-0`, `outline-1`, `outline-2`, `outline-4`, `outline-8`, `outline-offset-{0-8}`, `outline-{color}` (or `outline-style-{solid|dashed|dotted|double}`)
- **Pointer Events:** `pointer-events-none`, `pointer-events-auto`
- **Resize:** `resize-none`, `resize`, `resize-x`, `resize-y`
- **User Select:** `select-none`, `select-text`, `select-all`, `select-auto`

---

### Filters & Effects

- **Backdrop Filters:** `backdrop-blur-{0-100}`, `backdrop-brightness-{0-200}`, `backdrop-contrast-{0-200}`, `backdrop-grayscale`, `backdrop-hue-rotate-{0-360}`, `backdrop-invert`, `backdrop-opacity-{0-100}`, `backdrop-saturate-{0-200}`, `backdrop-sepia`, `backdrop-filter`
- **Filters:** `filter`, `filter-none`, `blur-{0-100}`, `brightness-{0-200}`, `contrast-{0-200}`, `drop-shadow-{0-100}`, `grayscale-{0-100}`, `hue-rotate-{0-360}`, `invert-{0-100}`, `opacity-{0-100}`, `saturate-{0-200}`, `sepia-{0-100}`
- **Effects:** `shadow`, `shadow-{sm|md|lg|xl|2xl|inner|none}`, `shadow-{color}`, `opacity-{0-100}`, `mix-blend-{multiply|screen|overlay|darken|lighten|color-dodge|color-burn|hard-light|soft-light|difference|exclusion|hue|saturation|color|luminosity|normal}`, `bg-blend-{multiply|screen|overlay|darken|lighten|color-dodge|color-burn|hard-light|soft-light|difference|exclusion|hue|saturation|color|luminosity|normal}`

---

### Tables

- **Border Collapse:** `border-collapse`, `border-separate`
- **Border Spacing:** `border-spacing-{0-96}`, `border-spacing-x-{0-96}`, `border-spacing-y-{0-96}`
- **Caption Side:** `caption-top`, `caption-bottom`
- **Table Layout:** `table-auto`, `table-fixed`

---

### Sizing

- **Width:** `w-{0-96}`, `w-auto`, `w-1/2`, `w-1/3`, `w-2/3`, `w-1/4`, `w-2/4`, `w-3/4`, `w-1/5`, `w-2/5`, `w-3/5`, `w-4/5`, `w-1/6`, `w-2/6`, `w-3/6`, `w-4/6`, `w-5/6`, `w-1/12`, `w-2/12`, `w-3/12`, `w-4/12`, `w-5/12`, `w-6/12`, `w-7/12`, `w-8/12`, `w-9/12`, `w-10/12`, `w-11/12`, `w-full`, `w-screen`, `w-svw`, `w-min`, `w-max`, `w-fit`
- **Min-Width:** `min-w-{0-96}`, `min-w-full`, `min-w-min`, `min-w-max`, `min-w-fit`
- **Max-Width:** `max-w-{0-96}`, `max-w-none`, `max-w-xs`, `max-w-sm`, `max-w-md`, `max-w-lg`, `max-w-xl`, `max-w-2xl`, `max-w-3xl`, `max-w-4xl`, `max-w-5xl`, `max-w-6xl`, `max-w-7xl`, `max-w-full`, `max-w-min`, `max-w-max`, `max-w-fit`, `max-w-prose`, `max-w-screen-{sm|md|lg|xl|2xl}`
- **Height:** `h-{0-96}`, `h-auto`, `h-1/2`, `h-1/3`, `h-2/3`, `h-1/4`, `h-2/4`, `h-3/4`, `h-1/5`, `h-2/5`, `h-3/5`, `h-4/5`, `h-1/6`, `h-2/6`, `h-3/6`, `h-4/6`, `h-5/6`, `h-full`, `h-screen`, `h-svh`, `h-lvh`, `h-dvh`, `h-min`, `h-max`, `h-fit`
- **Min-Height:** `min-h-{0-96}`, `min-h-full`, `min-h-screen`, `min-h-svh`, `min-h-lvh`, `min-h-dvh`, `min-h-min`, `min-h-max`, `min-h-fit`
- **Max-Height:** `max-h-{0-96}`, `max-h-full`, `max-h-screen`, `max-h-svh`, `max-h-lvh`, `max-h-dvh`, `max-h-none`

---

### Transitions & Animation

- **Transition Properties:** `transition-none`, `transition-all`, `transition`, `transition-colors`, `transition-opacity`, `transition-shadow`, `transition-transform`
- **Transition Timing:** `ease-linear`, `ease-in`, `ease-out`, `ease-in-out`
- **Transition Duration:** `duration-{0-1000}`, `duration-75`, `duration-100`, `duration-150`, `duration-200`, `duration-300`, `duration-500`, `duration-700`, `duration-1000`
- **Transition Delay:** `delay-{0-1000}`, `delay-75`, `delay-100`, `delay-150`, `delay-200`, `delay-300`, `delay-500`, `delay-700`, `delay-1000`
- **Animation:** `animate-none`, `animate-spin`, `animate-ping`, `animate-pulse`, `animate-bounce`, `animate-[custom-keyframe]`

---

### Transforms

- **Scale:** `scale-{0-150}`, `scale-0`, `scale-50`, `scale-75`, `scale-90`, `scale-95`, `scale-100`, `scale-105`, `scale-110`, `scale-125`, `scale-150`, `scale-x-{0-150}`, `scale-y-{0-150}`
- **Rotate:** `rotate-{0-360}`, `rotate-0`, `rotate-1`, `rotate-2`, `rotate-3`, `rotate-6`, `rotate-12`, `rotate-45`, `rotate-90`, `rotate-180`, `rotate-[-...]` (negative degrees)
- **Translate:** `translate-{x|y}-{0-96}`, `translate-x-1/2`, `translate-y-1/2`, `translate-x-full`, `translate-y-full`, `translate-x-[-...]`
- **Skew:** `skew-x-{0-12}`, `skew-x-0`, `skew-x-1`, `skew-x-2`, `skew-x-3`, `skew-x-6`, `skew-x-12`, `skew-y-{0-12}`, `skew-y-0`, `skew-y-1`, `skew-y-2`, `skew-y-3`, `skew-y-6`, `skew-y-12`
- **Transform Origin:** `origin-center`, `origin-top`, `origin-top-right`, `origin-right`, `origin-bottom-right`, `origin-bottom`, `origin-bottom-left`, `origin-left`, `origin-top-left`

---

### Accessibility

- **Screen Readers:** `sr-only`, `not-sr-only`

---

Made with 💜 by Uncut Kalam

---

## Version 2

## LAYOUT

- **Container:** `container`

- **Display:** `block`, `hidden`, `inline-block`, `inline`, `flex`, `inline-flex`, `grid`, `inline-grid`, `table`, `table-row`, `table-cell`
- **Object Fit:** `object-contain`, `object-cover`, `object-fill`, `object-none`, `object-scale-down`
- **Object Position:** `object-bottom`, `object-center`, `object-left`, `object-left-bottom`, `object-left-top`, `object-right`, `object-right-bottom`, `object-right-top`, `object-top`
- **Overflow:** `overflow-auto`, `overflow-hidden`, `overflow-clip`, `overflow-visible`, `overflow-scroll`, `overflow-x-auto`, `overflow-x-hidden`, `overflow-x-visible`, `overflow-x-scroll`, `overflow-y-auto`, `overflow-y-hidden`, `overflow-y-visible`, `overflow-y-scroll`, `overflow-y-scroll`
- **Position:** `static`, `fixed`, `absolute`, `relative`, `sticky`
- **Top/Right/Bottom/Left:** `inset-{0|1|2|4|8}`, `top-{0|1|2|4|8}`, `right-{0|1|2|4|8}`, `bottom-{0|1|2|4|8}`, `left-{0|1|2|4|8}`, `inset-x-0`, `inset-y-0`
- **Z-Index:** `z-0`, `z-10`, `z-20`, `z-30`, `z-40`, `z-50`, `z-auto`

## TYPOGRAPHY

- **Font Family:** `font-sans`, `font-serif`, `font-mono`

- **Font Size:** `text-xs`, `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl`, `text-3xl`, `text-4xl`, `text-5xl`, `text-6xl`
- **Font Weight:** `font-thin`, `font-extralight`, `font-light`, `font-normal`, `font-medium`, `font-semibold`, `font-bold`, `font-extrabold`, `font-black`
- **Font Smoothing:** `antialiased`, `subpixel-antialiased`
- **Font Style:** `italic`, `not-italic`
- **Font Variant Numeric:** `ordinal`, `slashed-zero`, `lining-nums`, `oldstyle-nums`, `proportional-nums`, `tabular-nums`, `diagonal-fractions`, `stacked-fractions`
- **Letter Spacing:** `tracking-tighter`, `tracking-tight`, `tracking-normal`, `tracking-wide`, `tracking-wider`, `tracking-widest`
- **Line Height:** `leading-none`, `leading-tight`, `leading-snug`, `leading-normal`, `leading-relaxed`, `leading-loose`
- **List Style Type:** `list-none`, `list-disc`, `list-decimal`
- **List Style Position:** `list-inside`, `list-outside`
- **Text Align:** `text-left`, `text-center`, `text-right`, `text-justify`
- **Text Color:** `text-{color}-{shade}` (e.g., `text-black`, `text-white`)
- **Text Decoration:** `underline`, `overline`, `line-through`, `no-underline`
- **Text Transform:** `uppercase`, `lowercase`, `capitalize`, `normal-case`
- **Vertical Align:** `align-baseline`, `align-top`, `align-middle`, `align-bottom`, `align-text-top`, `align-text-bottom`
- **Whitespace:** `whitespace-normal`, `whitespace-nowrap`, `whitespace-pre`, `whitespace-pre-line`, `whitespace-pre-wrap`
- **Word Break:** `break-normal`, `break-words`, `break-all`, `truncate`

## BACKGROUNDS

- **Background Attachment:** `bg-fixed`, `bg-local`, `bg-scroll`

- **Background Clip:** `bg-clip-border`, `bg-clip-padding`, `bg-clip-content`, `bg-clip-text`
- **Background Color:** `bg-{color}-{shade}` (e.g., `bg-black`, `bg-white`)
- **Background Image:** `bg-none`, `bg-gradient-to-t`, `bg-gradient-to-tr`, `bg-gradient-to-r`, `bg-gradient-to-br`, `bg-gradient-to-b`, `bg-gradient-to-bl`, `bg-gradient-to-l`, `bg-gradient-to-tl`
- **Background Origin:** `bg-origin-border`, `bg-origin-padding`, `bg-origin-content`
- **Background Position:** `bg-bottom`, `bg-center`, `bg-left`, `bg-left-bottom`, `bg-left-top`, `bg-right`, `bg-right-bottom`, `bg-right-top`, `bg-top`
- **Background Repeat:** `bg-repeat`, `bg-no-repeat`, `bg-repeat-x`, `bg-repeat-y`, `bg-repeat-round`, `bg-repeat-space`
- **Background Size:** `bg-auto`, `bg-cover`, `bg-contain`

## BORDERS

- **Border Color:** `border-{color}-{shade}`

- **Border Style:** `border-solid`, `border-dashed`, `border-dotted`, `border-double`, `border-none`
- **Border Width:** `border-{0|1|2|4|8}`, `border-t-{0|1|2|4|8}`, `border-b-{0|1|2|4|8}`, `border-l-{0|1|2|4|8}`, `border-r-{0|1|2|4|8}`, `border-x-{0|1|2|4|8}`, `border-y-{0|1|2|4|8}`
- **Border Radius:** `rounded-none`, `rounded-sm`, `rounded`, `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `rounded-full`, `rounded-t-{...}`, `rounded-r-{...}`, `rounded-b-{...}`, `rounded-l-{...}`

## FLEXBOX

- **Flex Direction:** `flex-row`, `flex-row-reverse`, `flex-col`, `flex-col-reverse`

- **Flex Wrap:** `flex-wrap`, `flex-wrap-reverse`, `flex-nowrap`
- **Flex Grow/Shrink:** `flex-grow`, `flex-grow-0`, `flex-shrink`, `flex-shrink-0`
- **Align Items:** `items-stretch`, `items-start`, `items-end`, `items-center`, `items-baseline`
- **Align Content:** `content-start`, `content-end`, `content-center`, `content-between`, `content-around`
- **Align Self:** `self-auto`, `self-start`, `self-end`, `self-center`, `self-stretch`
- **Justify Content:** `justify-start`, `justify-end`, `justify-center`, `justify-between`, `justify-around`

## SPACING

- **Padding:** `p-{size}`, `px-{size}`, `py-{size}`, `pt-{size}`, `pr-{size}`, `pb-{size}`, `pl-{size}`

- **Margin:** `m-{size}`, `mx-{size}`, `my-{size}`, `mt-{size}`, `mr-{size}`, `mb-{size}`, `ml-{size}`

## EFFECTS

- **Box Shadow:** `shadow-sm`, `shadow`, `shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`, `shadow-inner`, `shadow-none`

- **Opacity:** `opacity-100`, `opacity-75`, `opacity-50`, `opacity-25`, `opacity-0`
- **Blur:** `blur-{0|sm|md|lg|xl|2xl|3xl}` (Note: Represented as generic labels in image)

## INTERACTIVITY

- **Appearance:** `appearance-none`

- **Cursor:** `cursor-auto`, `cursor-default`, `cursor-pointer`, `cursor-wait`, `cursor-text`, `cursor-move`, `cursor-not-allowed`
- **Pointer Events:** `pointer-events-none`, `pointer-events-auto`
- **Resize:** `resize-none`, `resize`, `resize-x`, `resize-y`
- **User Select:** `select-none`, `select-text`, `select-all`, `select-auto`

## SIZING

- **Width:** `w-{size}`, `w-{fraction}`, `w-{screen}`, `w-full`, `w-auto`

- **Min-Width:** `min-w-0`, `min-w-full`
- **Max-Width:** `max-w-{xs|sm|md|lg|xl|2xl|3xl|4xl|5xl|6xl|full|screen}`
- **Height:** `h-{size}`, `h-screen`, `h-full`, `h-auto`
- **Min-Height:** `min-h-0`, `min-h-full`, `min-h-screen`
- **Max-Height:** `max-h-full`, `max-h-screen`

## TABLES

- **Border Collapse:** `border-collapse`, `border-separate`

- **Table Layout:** `table-auto`, `table-fixed`

## SVG

- **Fill:** `fill-current`

- **Stroke:** `stroke-current`

## ACCESSIBILITY

- **Screen Readers:** `sr-only`, `not-sr-only`

---

## Cheatsheet Legend

### *Spacing

`0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 56, 64, px, auto`

### *Fractions

`1/2, 1/3, 2/3, 1/4, 2/4, 3/4, 1/5, 2/5, 3/5, 4/5, 1/6, 2/6, 3/6, 4/6, 5/6, 1/12, 2/12, 3/12, 4/12, 5/12, 6/12, 7/12, 8/12, 9/12, 10/12, 11/12`

### Variants

`responsive, group-hover, focus-within, first, last, odd, even, hover, focus, active, visited, disabled`

### Media Query Breakpoints

`sm: 640px | md: 768px | lg: 1024px | xl: 1280px`

---

## Version 3

## Breakpoints in Tailwind CSS

| Breakpoint | Value  |
| ---------- | ------ |
| `sm`       | 640px  |
| `md`       | 768px  |
| `lg`       | 1024px |
| `xl`       | 1280px |

---

## Colors in Tailwind CSS

`transparent`, `current`, `black`, `white`, and all shades of:

- **Grays**
- **Reds**
- **Oranges**
- **Yellows**
- **Greens**
- **Teals**
- **Blues**
- **Indigos**
- **Purples**
- **Pinks**

---

## Supported Variants

The following variants are available for most utilities:

- `responsive` – changes at different breakpoints
- `group-hover` – when parent group is hovered
- `focus-within` – when element or any child has focus
- `first` – first child
- `last` – last child
- `odd` – odd‑numbered child
- `even` – even‑numbered child
- `hover` – on mouse hover
- `focus` – when element has focus
- `active` – when element is active (e.g., pressed)
- `visited` – for visited links
- `disabled` – when element is disabled
- `motion-safe` – when user prefers reduced motion (safe)
- `motion-reduce` – when user prefers reduced motion

---
