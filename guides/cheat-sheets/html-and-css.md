# Hypertext Markup Language and Cascading Style Sheets

Here is the complete transcription of the reference guide, structured into detailed bulleted lists. All HTML and CSS code snippets are provided using code markdowns with 4-space indentations, and code comments are preserved exactly as they appear in the source materials.

## HTML Basics

- **Elements:**
  - `<button>Hello</button>`: Creates a button with the text "Hello" inside.
  - `<p>paragraph of text</p>`: Creates a paragraph of text.

### HTML Syntax (Rules for writing HTML code, like grammar in English)

- **Elements Structure:**
  - Elements should have an opening tag and a matching closing tag.
    - `<button>Hello</button>`
      - **Opening Tag** (start of the button): `<button>`
      - **Closing Tag** (end of the button): `</button>`
- **Whitespace Handling:**
  - In HTML, extra spaces and newlines are combined into 1 space.

    ```html
    <p>paragraph of text</p>
    <p>paragraph     of    text</p>
    <p>
        paragraph of text
    </p>
    ```

    - *Note:* All 3 examples above will show the same result on the web page.

### Attributes

- **Definition:** Attributes modify how an HTML element behaves.
- **Example:**

  ```html
  <a href="https://youtube.com">
      Link to YouTube
  </a>
  ```

  - `<a>` = link to another website.
  - `href` = modifies which website is opened when clicking this link.
- **Extended Example (Target Attribute):**

  ```html
  <a href="https://youtube.com" target="_blank">
      Link to YouTube
  </a>
  ```

  - `target="_blank"` causes the link to be opened in a new tab.

## CSS Basics

- **Usage:** One way of writing CSS code is using the `<style>` HTML element.
- **Example:**

  ```html
  <style>
      button {
          background-color: red;
          color: white;
      }
  </style>
  ```

  - Modifies all `<button>`s on the page.
  - `background-color: red;` changes background color to red.
  - `color: white;` changes text color to white.

### CSS Syntax

- **Structure:** CSS Selector = which element(s) will be modified.

  ```css
  button {
      background-color: red;
  }
  ```

  - **Selector:** `button` (targeting all button elements).
  - **Property (what we're modifying):** `background-color`
  - **Value (what we're modifying the property to):** `red`
  - *Note:* all the styles for this selector must be placed inside `{ ... }`.

### CSS Properties (Common properties we can use)

- **Background & Text:**
  - `background-color: red;`
    - Sets the background color. Common values:
      - Color name: `red`, `white`, `black`
      - RGB value: `rgb(0, 150, 255);`
      - Hex value: `#0096FF`
  - `color: white;`
    - Sets the text color. Takes the same values as background-color (color name, rgb, hex).
- **Dimensions:**
  - `height: 36px;`
    - Sets the height. Common values: Pixel value (`36px`), Percentage (`50%`).
  - `width: 105px;`
    - Sets the width. Takes the same values as height.
- **Borders & Cursor:**
  - `border: none;` Removes the border.
  - `border-radius: 2px;` Creates rounded corners.
  - `cursor: pointer;` Changes the mouse/cursor when hovering over the element.
  - `border-color: red;` Sets the border color.
  - `border-style: solid;` Sets the border style. Common values: `solid`, `dotted`, `dashed`.
  - `border-width: 1px;` Sets the border width.

### How To Google CSS Properties

- **Search Strategy:** We regularly use Google to search for CSS properties that we don't know or don't remember. When using Google, search what you're trying to accomplish. Examples:
  - `"css rounded corners"`
  - `"css text italic"`
  - `"css adjust space between lines"`

### CSS Values

- **General:** Each CSS property has a set of values that are allowed (`background-color` allows color values, `cursor` allows `solid`, `dotted`, `dashed`, etc.).
- **Color Values:**
  1. **A color name:** `red`, `white`, `black`
  2. **RGB value:** `rgb(0, 150, 255);`
      - RGB is a more precise way of measuring color. Every color can be created using a combination of red, green, and blue (RGB). In CSS, this is represented by `rgb(...)`.
      - `rgb(0, 150, 255);` represents:
        - **red:** `0`
        - **green:** `150`
        - **blue:** `255`
      - Each color has a min value = `0` and a max value = `255`.
      - `rgb(0, 0, 0) ; = black`
      - `rgb(255, 255, 255) ; = white`
  3. **Hex value:** Hex is another way to write RGB.
      - `#0096FF`
        - **red:** `00`
        - **green:** `96`
        - **blue:** `FF`
      - Each character in Hex is base 16, which means it can have a value of `0, 1, 2, ... 8, 9, A, B, C, D, E, F` (16 possible values).
      - Using the first 2 characters, we can have `16 * 16 = 256` possible values from `0 - 255`:
        - `00 = 0`
        - `01 = 1`
        - `...`
        - `0F = 15`
        - `10 = 16`
        - `11 = (1 * 16) + 1 = 17`
        - `...`
        - `FF = (15 * 16) + 15 = 255`
      - This is the same range as RGB (0 to 255), so the first 2 characters in Hex are used to represent red, the second 2 characters represent green, and the third 2 characters represent blue. Usually, it's easier to use a Hex to RGB calculator to convert.
  4. **RGBA value:** `rgba(0, 150, 255, 0.5);`
      - Same as RGB, except with an additional a-value (alpha value). The a-value determines how see-through the color is.
      - `0` = complete see-through,
      - `1` = solid color and not see-through,
      - `0.5` = 50% see-through.
- **Measurement Values:**
  1. **Pixels (`50px`, `100px`):**
      - Pixels (px) are a common unit of measurement in the digital world. For example: a 4K screen is `3840px` by `2160px`.
  2. **Percent (`50%`, `100%`):**
      - A relative measurement. For example, `width: 50%;` means 50% of the width of the page (or if the element is inside another element, 50% of the width of the container element).
  3. **em / rem (`1em`, `1rem`):**
      - Relative measurements that are useful for accessibility.
      - `em` = relative to the font-size of the element (`2em` means 2 times the font size).
      - `rem` = relative to the font-size of the page, which is `16px` by default (`2rem` means 2 times the font size of the page = `2 * 16px = 32px` by default).

### Class Attribute

- **Definition:** Class attribute = lets us target specific elements with CSS.
- **Usage:**

  ```html
  <button class="subscribe-button">
      SUBSCRIBE
  </button>
  ```

  - Add a class to an element. The class name (the text between the `"..."`) can be anything you want, but no spaces.
  - `.subscribe-button { ... }`
  - Target all elements on the page with `class="subscribe-button"`
- **Multiple Elements:**

  ```html
  <button class="youtube-button">
      SUBSCRIBE
  </button>
  <button class="youtube-button">
      JOIN
  </button>
  ```

  - Multiple elements can have the same class.
- **Multiple Classes:**

  ```html
  <button class="youtube-button subscribe-button">
      SUBSCRIBE
  </button>
  ```

  - An element can have multiple classes, separated by space.
- **Targeting Elements with Multiple Selectors:**
  - Elements can be targeted by multiple CSS selectors. Here, all 3 CSS selectors will target the button above:
    - `button { ... }`
    - `.youtube-button { ... }`
    - `.subscribe-button { ... }`

### CSS Pseudo-Classes

- **`:hover`:**

  ```css
  .subscribe-button:hover {
      ...
  }
  ```

  - These styles only apply when hovering over an element with `class="subscribe-button"`
- **`:active`:**

  ```css
  .subscribe-button:active {
      ...
  }
  ```

  - These styles only apply when clicking on an element with `class="subscribe-button"`

### Intermediate CSS Properties

- **`opacity`:**

  ```css
  .subscribe-button {
      opacity: 0.5;
      opacity: 0;
      opacity: 1;
  }
  ```

  - Sets how see-through an element is: `0.5` = 50% see-through.
  - `0` = complete see-through (invisible).
  - `1` = not see-through (this is the default value).
- **`transition`:**
  - **General:**

    ```css
    transition: <property> <duration>;
    ```

    - Transition smoothly when changing styles (often used when hovering).
  - **Examples:**

    ```css
    transition: background-color 1s; /* Transition background color over 1 second. */
    transition: color 0.15s;         /* Transition text color over 0.15 seconds. */
    transition: <property1> <duration1>, <property2> <duration2>, ...; /* Transition multiple properties by separating them with a comma. */
    transition: background-color 0.15s, color 0.15s; /* Transition both background color and text color over 0.15 seconds. */
    ```

- **`box-shadow`:**
  - **General:**

    ```css
    box-shadow: <h-position> <v-position> <blur> <color>;
    ```

  - **Example:**

    ```css
    box-shadow: 3px 4px 5px black;
    ```

    - Creates a shadow that's 3px to the right of the element, 4px to the bottom, with 5px of blur, and color of black.
  - **RGBA Example:**

    ```css
    box-shadow: 3px 4px 0 rgba(0, 0, 0, 0.15);
    ```

    - Creates a shadow that's 3px to the right, 4px to the bottom, with no blur, and a very faint black color.

### Chrome DevTools

- **Function:** Lets us view (and modify) the HTML and CSS of a website directly in the browser. To open the DevTools: `right-click > Inspect`.
- **Diagram Instructions:**
  - **Find an element by hovering on it:** Use the cursor icon in DevTools.
  - **View the HTML:** The "Elements" tab displays the DOM tree.
  - **View and modify the CSS:** The "Styles" pane allows you to edit CSS rules and view active properties.
  - **View the final, computed CSS values:** The "Computed" tab shows the final styles applied.
    - *Example inspection of `<button class="subscribe-button">SUBSCRIBE</button>`:*

      ```css
      .subscribe-button {
          background-color: rgb(200, 0, 0);
          color: white;
          border: none;
          height: 36px;
      }
      ```

### CSS Box Model

- **Definition:**
  - Determines how much space an element takes up.
  - Determines how far away elements are from each other.
- **Components:**
  1. **Margin = space on the outside.**
  2. **Padding = space on the inside.**
  3. **Border.**
- **`margin` Properties:**

  ```css
  .join-button {
      margin-right: 10px;
      margin-left: 10px;
      margin-top: 10px;
      margin-bottom: 10px;
      margin-right: -20px;
  }
  ```

  - `margin-right: 10px;`, `margin-left: 10px;`, `margin-top: 10px;`, `margin-bottom: 10px;` add 10px of space on the outside of the element.
  - `margin-right: -20px;` pulls things towards an element (e.g., a JOIN button next to a Tweet button).
- **`margin` Shorthands:**
  - `margin: 10px;` Shorthand for adding 10px of margin on all sides.
  - `margin: 10px 20px;` Add 10px of margin top & bottom and 20px left & right.
  - `margin: <top> <left & right> <bottom>;`
  - `margin: <top> <right> <bottom> <left>;`
- **`padding` Properties:**

  ```css
  .join-button {
      padding-right: 10px;
      padding-left: 10px;
      padding-top: 10px;
      padding-bottom: 10px;
      padding-right: -20px;
  }
  ```

  - `padding-right: 10px;`, `padding-left: 10px;`, `padding-top: 10px;`, `padding-bottom: 10px;` add 10px of space on the inside of the element.
  - `padding-right: -20px;` Negative padding has no effect.
- **`padding` Shorthands:**
  - `padding: 10px;` Shorthand for adding 10px of padding on all sides.
  - `padding: 10px 20px;` Add 10px of padding top & bottom and 20px left & right.
  - `padding: <top> <left & right> <bottom>;`
  - `padding: <top> <right> <bottom> <left>;`
- **`border` Properties:**

  ```css
  .join-button {
      border-width: 1px;   /* Sets the border width. */
      border-style: solid; /* Sets the border style (to a solid color). */
      border-color: red;   /* Sets the border color. */
      border: 1px solid red; /* Shorthand for the 3 properties above. */
  }
  ```

### Text Styles

- **Font Family:**

  ```css
  .title {
      font-family: Arial;
      font-family: Roboto, Verdana, Arial;
  }
  ```

  - `font-family: Arial;` Change the font.
  - `font-family: Roboto, Verdana, Arial;` A font-stack: If Roboto is not available, it will fall back to Verdana. If Verdana is not available it will fall back to Arial.
- **Font Size & Weight:**

  ```css
  .title {
      font-size: 30px;       /* Change text size. */
      font-weight: bold;     /* Change text thickness. */
      font-weight: 700;      /* Another way to specify font-weight. We can use: 100, 200, 300, ..., 900. bold = 700, regular = 400, semibold = 500 */
  }
  ```

- **Style, Alignment, Line-height, Decoration:**

  ```css
  .title {
      font-style: italic;      /* Makes text italic. */
      text-align: center;      /* Other values we can use: left, right, justified */
      line-height: 24px;       /* Adjust space between lines of text. */
      text-decoration: underline; /* Underlines the text. */
      text-decoration: none;   /* Removes underline. */
  }
  ```

- **Paragraph Margin Reset:**
  - `<p>` by default have margin-top and margin-bottom. A common practice is to:
    1. Reset the default margins:

        ```css
        p {
            margin-top: 0;
            margin-bottom: 0;
        }
        ```

    2. Then apply more precise margins:

        ```css
        .title {
            margin-bottom: 16px;
        }
        ```

- **Text Elements (also called Inline Elements):**
  - Text elements (`<strong>`, `<u>`, `<span>`, `<a>`) appear within a line of text.

    ```html
    <p>
        This is a <strong>text element</strong>
    </p>
    ```

    - Useful if we want to style only a part of the text.
  - `<span>` is the most generic text element (it doesn't have any default styles).

    ```html
    <p>
        This is a <span class="shop-link">text element</span>
    </p>
    ```

    ```css
    .shop-link {
        text-decoration: underline;
    }
    ```

### The HTML Structure

- **Basic Structure:**

  ```html
  <!DOCTYPE html>
  <html>
      <head>
          ...
      </head>
      <body>
          ...
      </body>
  </html>
  ```

  - `<!DOCTYPE html>` Tells the browser to use a modern version of HTML.
  - `<head>` contains everything that's not visible like the title and description (a.k.a. metadata) as well as links to fonts and CSS stylesheets.
  - `<body>` contains everything that's visible like buttons, text, images, etc.

- **Elements in the Head Section:**

  ```html
  <head>
      <title>Title in the tab</title>
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500&display=swap">
      <link rel="stylesheet" href="styles.css">
  </head>
  ```

  - `<title>Title in the tab</title>` Sets the title in the tabs.
  - **Loading a Font:**
    - 1) Search "google fonts" in Google.
    - 1) Pick the fonts and styles that you like.
    - 1) Copy the code that Google provides into `<head>`.
  - `<link rel="stylesheet" href="styles.css">` Loads a CSS file to the page.

- **Filepaths:**
  - `href="styles.css"` Looks for a file called `styles.css` beside the HTML file.
  - `href="fold1/styles.css"` Looks for a folder called `fold1` beside the HTML file, then goes into the folder and looks for `styles.css`.
  - `href="fold1/fold2/styles.css"` Go into `fold1`, go into `fold2`, look for `styles.css`.

### Images

- **Loading Images:**

  ```html
  <img src="image.png">
  <img src="pics/image.png">
  <img class="image" src="pics/image.png">
  ```

  - `<img src="image.png">` Loads an image `image.png` beside the HTML file.
  - `<img src="pics/image.png">` Loads `image.png` in the `pics` folder.
  - `<img class="image" src="pics/image.png">` Adds a class to the image.
- **Image CSS Properties:**

  ```css
  .image {
      width: 300px;
      height: 300px;
      object-fit: cover;
      object-fit: contain;
      object-position: left;
      object-position: right;
      object-position: top;
      object-position: bottom;
  }
  ```

  - `width: 300px;` Resizes the image to a width of 300px. Height will also resize to keep the image's dimensions.
  - `height: 300px;` If both width and height are set, the image may stretch.
  - `object-fit: cover;` Enlarges the image to cover the entire width * height area without stretching or distorting.
  - `object-fit: contain;` Shrinks the image so that it's contained in the width * height area.
  - `object-position: left/right/top/bottom;` Determines where the image is positioned in the width * height area.

### Inputs

- **Common Input Elements:**

  ```html
  <input type="text">
  <input type="text" placeholder="Search">
  <input type="checkbox">
  <input class="search-bar" type="text">
  ```

  - `<input type="text">` Creates a text box.
  - `<input type="text" placeholder="Search">` Add a placeholder (a label) to the text box.
  - `<input type="checkbox">` Creates a checkbox.
  - `<input class="search-bar" type="text">` Assigns a class to the input.
- **Input CSS:**

  ```css
  .search-bar {
      font-size: 30px;
  }
  .search-bar::placeholder {
      font-size: 30px;
  }
  ```

  - `.search-bar { font-size: 30px; }` Changes the font-size when typing into the text box.
  - `.search-bar::placeholder { font-size: 30px; }` Changes the font-size of the placeholder.

### CSS Display Property

- **Types:**

  ```css
  .element {
      display: block;
      display: inline-block;
      vertical-align: middle;
      display: inline;
  }
  ```

  - `display: block;` Element will take up the entire line in its container.
  - `display: inline-block;` Element will only take up as much space as needed.
  - `vertical-align: middle;` Determines vertical alignment of inline-block elements.
  - `display: inline;` Element will appear within a line of text (a text element).

### `<div>` Element

- **Definition:** A `<div>` is a container. We generally put other elements (including other `<div>`s) inside (nesting).
- **Usage:** `<div>`s allow us to group elements together and create more complex layouts.
- **Example Layout:**

  ```html
  <div class="container">
      <p>Name</p>
      <input type="text">
  </div>
  <div class="container">
      <p>Quantity</p>
      <div>
          <button>1</button>
          <button>2</button>
      </div>
      <button>Submit</button>
  </div>
  ```

  - CSS:

    ```css
    .container {
        display: inline-block;
        width: 200px;
    }
    ```

### Nested Layouts Technique

- **Layout Basics:** There are 2 types of layouts:
  1. **Vertical Layout** (stacked blocks)
  2. **Horizontal Layout** (side-by-side blocks)
- **Design Principle:** Most designs can be created using:
  - Vertical layout inside horizontal layout inside vertical layout ... OR
  - Horizontal layout inside vertical layout inside horizontal layout ...
- **Implementation:**
  - To Create the Vertical Layouts:
    - Use `<div>`s with `display: block` (most common)
    - Use flexbox (explained later) with `flex-direction: column`
    - Use CSS grid (explained later) with 1 column
  - To Create the Horizontal Layouts:
    - Use `<div>`s with `display: inline-block` (not recommended)
    - Use flexbox with `flex-direction: row`
    - Use CSS grid with multiple columns

### Inline CSS Styles

- **Definition:** Another way of writing css, using the `style="..."` attribute:

  ```html
  <div style="
      background-color: red;
      color: white;
  ">
      ...
  </div>
  ```

  - Inline style = CSS is written within a line of HTML.
  - Inline styles only affect the element with the `style="..."` attribute (no selectors are needed).

### CSS Grid

- **Example and properties:**

  ```css
  .grid {
      display: grid;
      grid-template-columns: 100px 100px;
      column-gap: 20px;
      row-gap: 40px;
  }
  ```

  - `display: grid;` Turns an element into a grid container.
  - `grid-template-columns: 100px 100px;` Sets how many columns are in the grid and how wide the columns are.
  - `column-gap: 20px;` Sets space between the columns.
  - `row-gap: 40px;` Sets space between the rows.
- **Fractional Units (`fr`):**

  ```css
  .grid {
      display: grid;
      grid-template-columns: 100px 1fr;
      grid-template-columns: 1fr 1fr;
      grid-template-columns: 1fr 2fr;
  }
  ```

  - `1fr` = the column will take up the remaining amount of space in the grid container.
  - `grid-template-columns: 1fr 1fr;` The columns will take up an equal amount of the remaining space (since they're both 1fr).
  - `grid-template-columns: 1fr 2fr;` The number in front of `fr` = relatively how much space the column gets. Here, the 2nd column gets twice the amount of space as the 1st.
- **Alignment in Grid:**

  ```css
  .grid {
      justify-content: center;
      justify-content: space-between;
      align-items: center;
  }
  ```

  - `justify-content: center;` Aligns the columns horizontally in the center.
  - `justify-content: space-between;` Spread out the columns evenly horizontally.
  - `align-items: center;` Aligns the columns vertically in the center.

### Flexbox

- **Basic Flexbox Container:**

  ```css
  .flexbox {
      display: flex;
      flex-direction: row;
  }
  ```

  - Turns an element into a flexbox container.
  - Lays out elements horizontally inside the flexbox. Usually we don't need to specify `flex-direction: row;` because it is the default value.
- **Flexbox Alignment:**

  ```css
  .flexbox {
      justify-content: center;
      justify-content: space-between;
      align-items: center;
      align-items: space-between;
  }
  ```

  - `justify-content: center;` Centers the elements in the flexbox horizontally.
  - `justify-content: space-between;` Spreads out the elements in the flexbox evenly across the horizontal space.
  - `align-items: center;` Centers the elements in the flexbox vertically.
  - `align-items: space-between;` Spreads out elements evenly in the vertical space.
- **Flexbox Item Properties:**

  ```css
  .element-inside-flexbox {
      width: 100px;
      flex: 1;
      flex-shrink: 0;
      width: 0;
  }
  ```

  - `width: 100px;` Sets the width of the flexbox element to 100px.
  - `flex: 1;` Take up the remaining amount of space. The value 1 determines relatively how much space.
  - `flex-shrink: 0;` Don't shrink the element when resizing.
  - `width: 0;` Allow the element to shrink down when resizing.
- **Inline Example:**

  ```html
  <div style="
      display: flex;
      flex-direction: row;
  ">
      <p style="width: 100px;">
          Flexbox element 1
      </p>
      <p style="flex: 1;">
          Flexbox element 2
      </p>
      <p style="flex: 2;">
          Flexbox element 2
      </p>
  </div>
  ```

  - Creates a flexbox where elements are placed horizontally (`flex-direction: row;` is the default so it's not mandatory to have that in the CSS).
  - First element has a width of 100px.
  - Second element takes up 1/3 of the remaining space.
  - Third element takes up 2/3 of the remaining space.
- **Vertical Flexbox (Column):**

  ```css
  .flexbox {
      display: flex;
      flex-direction: column;
      justify-content: center;
      justify-content: space-between;
      align-items: center;
      align-items: space-between;
  }
  ```

  - `flex-direction: column;` Lays out elements vertically inside the flexbox. Also, `justify-content` and `align-items` are reversed.
    - `justify-content: center;` Centers elements vertically inside the flexbox.
    - `justify-content: space-between;` Spreads out elements evenly in the vertical space.
    - `align-items: center;` Centers elements horizontally.
    - `align-items: space-between;` Spreads out elements evenly horizontally.

### CSS Position

- **Usage:**
  - Create elements that stick to the page while scrolling.
  - Create elements that appear on top of other elements.
- **Default Position:**

  ```css
  .element {
      position: static;
  }
  ```

  - This is the default value that every element starts with. `position: static;` causes the element to display normally.
- **Position Fixed:**

  ```css
  .fixed {
      position: fixed;
      top: 0;
      bottom: 10px;
      left: 50px;
      right: 100px;
      top: -5px;
      width: 100px;
      height: 100px;
  }
  ```

  - `position: fixed;` Positions the element in the browser window (sticks to the page while scrolling).
  - `top: 0;` Places the element 0px from the top of the browser window.
  - `bottom: 10px;` 10px from the bottom of the browser window.
  - `left: 50px;` 50px from the left of the browser window.
  - `right: 100px;` 100px from the right of the browser window.
    - *Note:* If you set opposite directions (top/bottom or left/right), the element will *stretch*.
  - `top: -5px;` Using negative pixels places the element beyond the top edge.
  - `width: 100px; height: 100px;` Sets the element's dimensions.
    - When using `width/height` the element will not resize with the page.
    - When using `top/bottom/left/right` the element will resize with the page.
- **Position Absolute:**

  ```css
  .absolute {
      position: absolute;
      top: 0;
      bottom: 10px;
      left: 50px;
      right: 100px;
      width: 100px;
      height: 100px;
  }
  ```

  - `position: absolute;` Positions the element on the page (it will scroll with the page and will not stick when scrolling).
  - `top, bottom, left, right` positions the element relative to the page.
- **Position Absolute Inside Position Fixed:**
  - When a `position: absolute` element is inside a `position: fixed` element, it will be positioned relative to the fixed element.
  - This rule also applies to any position value that is not `position: static`.
  - This lets us place elements in the corners of other elements. For example, a "Close" button in the top-right corner.

    ```html
    <div style="
        position: fixed;
        width: 100px;
    ">
        <button style="
            position: absolute;
            top: 0;
            right: 0;
        ">
            X
        </button>
    </div>
    ```

    - The `position: absolute` element will be placed in the top-right of the `position: fixed` element.
- **Position Relative:**

  ```css
  .relative {
      position: relative;
      top: 10px;
      bottom: 10px;
      left: 50px;
      right: 100px;
      width: 100px;
      height: 100px;
  }
  ```

  - `position: relative;` The element will appear normally (as if it's `position: static`). We can then push it around with `top/bottom/left/right`.
  - `top: 10px;` Places the element 10px from the top of its original position (pushes it down by 10px). Unlike margin, it won't push the rest of the page down.
  - `bottom: 10px;` Places the element 10px from the bottom of its original position (pushes it up by 10px).
  - `left: 50px;` Places the element 50px from the left of its original position.
  - `right: 100px;` Places the element 100px from the right of its original position.
- **Position Absolute Inside Position Relative:**
  - When a `position: absolute` element is inside a `position: relative` element, it will be positioned relative to the relative element.
  - Useful if we want to display an element normally (using `position: relative`), but still be able to place other elements in the corner (using `position: absolute`).

    ```html
    <div style="
        position: relative;
        width: 100px;
    ">
        <button style="
            position: absolute;
            top: 0;
            right: 0;
        ">
            3
        </button>
    </div>
    ```

    - The `position: absolute` element will be placed in the top-right of the `position: relative` element.

### z-index

- **Definition:** Determines which elements appear in front and behind:
  - Elements with a higher z-index appear in front of elements with a lower z-index. The default z-index is 0.
  - Elements with `position: static;` always appear at the back. `z-index` has no effect.
  - If the z-index is equal or both elements are `position: static`, the element that was written later in the code will appear in front.
- **Example:**

  ```css
  .fixed {
      position: fixed;
      z-index: 2;
  }
  .absolute {
      position: absolute;
      z-index: 1;
  }
  .static {
      position: static;
  }
  ```

  - The `position: fixed` element will appear in front of the `position: absolute` element because it has a higher z-index.
  - The `position: static` element will appear at the back since it's `position: static`.

### Responsive Design

- **Definition:** Responsive design = making the website look good on any screen size.
- **Usage (Media Queries):**

  ```css
  @media (max-width: 750px) {
      .element {
          width: 350px;
      }
  }
  @media (min-width: 750.02px) and (max-width: 1000px) {
      .element {
          width: 450px;
      }
  }
  @media (min-width: 1000.02px) {
      .element {
          width: 600px;
      }
  }
  ```

  - `@media (max-width: 750px)` Only apply the CSS code below when screen width is between 0px - 750px.
  - `@media (min-width: 750.02px) and (max-width: 1000px)` Only apply this CSS code when screen width is between 750px - 1000px.
  - `@media (min-width: 1000.02px)` Only apply this CSS code when the screen width is over 1000px.
  - *Note:* We generally use a gap of `.02px` between the ranges (like above) because the browser can support fractional screen widths like 750.50px.

### Advanced CSS Selectors

- **With Comma (`,`):**
  - `.class1, .class2 { ... }` Target multiple classes at the same time.
  - `.class1, p { ... }` Target a class and all `<p>`s at the same time.
- **With Space (` `):**
  - `.class1 img { ... }` Target `<img>`s that are inside elements with `class="class1"`.
  - `.class1 img, .class2 .tooltip { ... }` Target `<img>`s that are inside elements with `class="class1"` AND `.tooltip` inside elements with `class="class2"`.
  - `.class2:hover .tooltip { ... }` Target `.tooltip` only when hovering over elements with `class="class2"`.

### Inheritance

- **Definition:** A text property set on the outer element will be passed down into inner elements:

  ```html
  <div style="color: red;">
      <p>Paragraph</p>
  </div>
  ```

  - This paragraph will have red text.
- **Global Text Styles:** For global text styles (styles we want on the entire page), we can set them on the `<body>`:

  ```css
  body {
      font-family: Roboto, Arial;
      color: rgb(20, 20, 20);
  }
  ```

  - All elements on the page by default will use `font-family: Roboto, Arial` and `color: rgb(20, 20, 20);`. This can be overridden.

### CSS Specificity

- **Definition:** If multiple CSS selectors change the same property on the same element (see example below), CSS Specificity determines which selector "wins" (which style gets applied).
- **Example:**

  ```css
  body { color: black; }
  p { color: red; }
  .title { color: green; }
  ```

  ```html
  <body>
      <p class="title">
          Paragraph of text.
      </p>
  </body>
  ```

  - In this example, the `.title` selector has the highest priority (according to CSS Specificity) so the text will be green.
- **CSS Specificity Rules:**
  - Here's the full set of CSS Specificity Rules (you don't need to memorise all of these). Usually, you just need to know a few useful rules and search Google for more if needed:
    1. Inline CSS has higher priority than `.class` selectors.
    2. `.class` selectors have higher priority than element name selectors (`p`).
    3. Element name selectors (`p`) have higher priority than inheritance (from `body`).
    4. If 2 selectors have the same priority, the one that is written later wins.
  - **General Rule of Thumb:** A CSS selector that's more specific (targets a more specific set of elements) has higher priority.

### Semantic Elements

- **Definition:** Elements that work the same way as `<div>`. However, they also give the HTML meaning when screen readers, search engines, or other devices read the website.
- **Common semantic elements include:** `<header>`, `<nav>`, `<main>`, `<section>`, etc.

### Comments

- **Definition:** Let us write code that the browser ignores. Useful for documenting how the code works.
  - **HTML Comment:**

    ```html
    <!-- This is a comment -->
    <p class="title">
        Paragraph of text.
    </p>
    ```

    - Syntax for a comment in HTML: `<!-- ... -->`
  - **CSS Comment:**

    ```css
    /* This is a comment */
    .title {
        color: green;
    }
    ```

    - Syntax for a comment in CSS: `/* ... */`

### Other CSS Properties

- Here are some other CSS properties that were covered in the course.

  ```css
  .tooltip {
      pointer-events: none;
      white-space: nowrap;
  }
  ```

  - `pointer-events: none;` Disables all interactions with the mouse (clicks, hovers, etc.).
  - `white-space: nowrap;` Prevents the text inside the element from wrapping to multiple lines.
