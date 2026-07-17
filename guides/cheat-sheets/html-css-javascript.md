# Hypertext Markup Language, Cascading Style Sheets, and JavaScript

## Version 1

### HTML Basics

- **Elements:**
  - `<button>Hello</button>`: Creates a button with the text "Hello" inside.
  - `<p>paragraph of text</p>`: Creates a paragraph of text.

#### HTML Syntax (Rules for writing HTML code, like grammar in English)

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

#### Attributes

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

### CSS Basics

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

#### CSS Syntax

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

#### CSS Properties (Common properties we can use)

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

#### How To Google CSS Properties

- **Search Strategy:** We regularly use Google to search for CSS properties that we don't know or don't remember. When using Google, search what you're trying to accomplish. Examples:
  - `"css rounded corners"`
  - `"css text italic"`
  - `"css adjust space between lines"`

#### CSS Values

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

#### Class Attribute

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

#### CSS Pseudo-Classes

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

#### Intermediate CSS Properties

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

#### Chrome DevTools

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

#### CSS Box Model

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

#### Text Styles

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

#### The HTML Structure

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

#### Images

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

#### Inputs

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

#### CSS Display Property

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

#### `<div>` Element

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

#### Nested Layouts Technique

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

#### Inline CSS Styles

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

#### CSS Grid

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

#### Flexbox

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

#### CSS Position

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

#### z-index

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

#### Responsive Design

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

#### Advanced CSS Selectors

- **With Comma (`,`):**
  - `.class1, .class2 { ... }` Target multiple classes at the same time.
  - `.class1, p { ... }` Target a class and all `<p>`s at the same time.
- **With Space (` `):**
  - `.class1 img { ... }` Target `<img>`s that are inside elements with `class="class1"`.
  - `.class1 img, .class2 .tooltip { ... }` Target `<img>`s that are inside elements with `class="class1"` AND `.tooltip` inside elements with `class="class2"`.
  - `.class2:hover .tooltip { ... }` Target `.tooltip` only when hovering over elements with `class="class2"`.

#### Inheritance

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

#### CSS Specificity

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

#### Semantic Elements

- **Definition:** Elements that work the same way as `<div>`. However, they also give the HTML meaning when screen readers, search engines, or other devices read the website.
- **Common semantic elements include:** `<header>`, `<nav>`, `<main>`, `<section>`, etc.

#### Comments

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

#### Other CSS Properties

- Here are some other CSS properties that were covered in the course.

  ```css
  .tooltip {
      pointer-events: none;
      white-space: nowrap;
  }
  ```

  - `pointer-events: none;` Disables all interactions with the mouse (clicks, hovers, etc.).
  - `white-space: nowrap;` Prevents the text inside the element from wrapping to multiple lines.

---

## Version 2

### Basics of HTML

- **HTML (Hypertext Markup Language)** - HTML adds structure to a web page.

- **Elements Structure** - Elements should have an opening tag and a matching closing tag.

- `<button>Hello</button>`.

- The opening tag signifies the start of the element, and the closing tag signifies the end using a forward slash.

- **Whitespace Handling** - In HTML, extra spaces and newlines are combined into a single space.

- **Attributes** - Attributes modify how an HTML element behaves.

- They are traditionally name-value pairs placed directly within the opening tag.

#### Document Structure

- **Basic Structure** - Modern HTML documents rely on a standard foundational structure.

- `<!DOCTYPE html>` tells the browser to use a modern version of HTML.

- The `<html>` tags serve as the root element of an HTML page.

- The `<head>` tag contains everything that is not visible on the page, like metadata, titles, and links to stylesheets or fonts.

- The `<body>` tag encapsulates everything that is visible to the user, like buttons, text, and media.

- **Head Elements** - Tags placed within the `<head>` section govern page properties and external resources.

- `<title>` defines the text displayed inside the active browser tab.

- `<link>` loads external CSS files or applies a favicon to the site by setting the `rel` attribute to `icon`.

#### Text Formatting

- **Headings** - `<h1>` through `<h6>` define page headings, with `<h1>` rendering the largest heading and `<h6>` rendering the smallest.

- **Paragraphs** - `<p>` tags group raw paragraphs of text and inherently separate them with an invisible line break.

- `<pre>` tags define pre-formatted text and rigidly retain any line breaks or raw spaces typed within the tags.

- `<br>` forces a direct line break without requiring a matching closing tag.

- `<hr>` draws a horizontal line straight across the width of the page.

- **Inline Emphasis** - Text formatting elements give text special visual emphasis.

- **`<b>`** - Renders bold text.

- **`<i>`** - Renders italic text.

- **`<u>`** - Renders underlined text.

- **`<del>`** - Renders deleted or struck-through text.

- **`<mark>`** - Renders a highlight effect behind the text.

#### Media and Links

- **Hyperlinks (`<a>`)** - An anchor tag establishes a digital reference to data that a user can follow.

- The `href` attribute dictates the destination URL or file location.

- `target="_blank"` forces the specific link to be opened safely in a new tab or window.

- You can initiate an email draft process by setting the `href` attribute explicitly to `mailto:email@address.com`.

- **Images (`<img>`)** - Employs a self-closing tag featuring a `src` attribute mapped to the image file path.

- The `alt` attribute generates alternative text that gets read aloud by screen readers if the image breaks.

- The `height` and `width` attributes artificially compress or expand the dimensions of the image on the screen.

- The `object-fit` property manages how an image scales to fit inside its fixed container without stretching or distorting.

- **Audio (`<audio>`)** - Uses an opening and closing tag to wrap internal `<source>` elements pointing directly to audio files.

- The `controls` attribute reveals standard playback tools to the user.

- You can supply robust fallbacks for different formats by linking `audio/mpeg` and `audio/wav` files sequentially.

- **Video (`<video>`)** - Functionally identical to audio, it relies on a `src` attribute or internal `<source>` elements to fetch video files.

- The `autoplay`, `muted`, and `loop` attributes modify playback loop behavior.

- *Note:* It is heavily considered best practice to mute a video if you have it forcefully set to autoplay.

#### Lists and Tables

- **Lists** - There are three primary types of lists in HTML used for grouping data.

- **Unordered (`<ul>`)** - An unordered bulleted list where the specific sequence does not matter.

- **Ordered (`<ol>`)** - A sequentially numbered list.

- **Description (`<dl>`)** - A formatting list built on key-value pairs utilizing `<dt>` for specific terms and `<dd>` for definitions.

- Both ordered and unordered lists actively use `<li>` tags to designate individual list items.

- **Tables (`<table>`)** - Produces a rigid, structural data table.

- `<tr>` declares a distinct table row.

- `<th>` declares a table header representing a column.

- `<td>` declares standard table data cells living inside rows.

#### Containers and Forms

- **`<div>`** - A structural block-level container element meant entirely to group elements for styling purposes or to arrange complex page layouts.

- **`<span>`** - A generic inline container element built to style a very specific part of an otherwise continuous text line.

- **Forms (`<form>`)** - Collects typed data and subsequently sends it using the `action` and `method` attributes.

- **Inputs (`<input>`)** - Self-closing tags designed to accept user input data.

- You can effectively restrict data formats by assigning `type="text"`, `type="password"`, `type="email"`, or `type="tel"`.

- Attributes including `required`, `minlength`, `maxlength`, and `placeholder` add strict validation and placeholder guidance.

- `<label>` tags give accessible text descriptions and link directly to designated inputs utilizing the `for` attribute alongside the input's matching `id`.

#### Comments in HTML

- **Definition** - Tags that allow us to write code that the browser completely ignores.

- Inherently useful for documenting exactly how the local code works.

```html
<!-- This is a comment -->
<p class="title">
    Paragraph of text.
</p>
```

---

### Basics of CSS

- **CSS (Cascading Style Sheets)** - A declarative language that adds overarching style and visual decoration to a web page.

- **Syntax** - Valid CSS syntax rigidly dictates which HTML elements will be altered.

- **Selector** - Pinpoints the target element being modified.

- **Property** - Determines the precise attribute being modified.

- **Value** - The data forcefully assigned to the target property.

- Bound styles for a specific selector must be cleanly enclosed within curly braces `{ ... }`.

- **Inline Styles** - CSS rules physically written inside a line of HTML via the `style="..."` attribute.

- Inline styles exclusively impact the parent element containing the attribute without requiring a separate selector.

#### Selectors and Specificity

- **Class Attribute** - Empowers you to target specific HTML elements rapidly by assigning a `class="name"` and referencing it with `.name` natively in CSS.

- Elements can safely contain multiple classes simultaneously if separated by a blank space.

- **Advanced Selectors** - Complex combinations that achieve precise DOM targeting.

- Applying a comma (`,`) forces targeting of multiple completely different selectors at the exact same time.

- Applying a space (` `) forces targeting of nested child elements residing inside another designated selector.

- **Pseudo-Classes** - Temporarily overrides an element's styles based purely on its current interaction state.

- `:hover` applies enclosed styles solely when actively hovering over an element.

- `:active` applies enclosed styles solely when aggressively clicking on an element.

- **CSS Specificity** - A strict priority system that automatically dictates which selector wins if multiple rules attempt to modify the exact same element property.

- Hardcoded inline CSS inherently claims a higher overriding priority than `.class` selectors.

- `.class` selectors naturally outrank general element name selectors.

- If two competing selectors possess functionally identical priority, the one physically written later in the code always wins.

- *Note:* As a universal rule of thumb, a more specific CSS selector automatically receives a higher computational priority.

#### Visual Properties

- **Values and Measurements** - CSS engine properties rely heavily on multiple different units of digital measurement.

- **Colors** - Typically determined using base color names (`red`), RGB formatting (`rgb(0, 150, 255)`), or Hexadecimal formatting (`#0096FF`).

- **RGBA** - Precisely determines how see-through the assigned color is by using an alpha value (`rgba(0, 150, 255, 0.5)`).

- **Pixels (`px`)** - Extremely common static digital layout measurements.

- **Percent (`%`)** - Dynamic relative measurements scaling mathematically to the parent container width or overall page.

- **`em` / `rem**` - Important relative measurements calculated based on the host element's font size and the root page font size.

- **Text Styles** - Granular properties entirely dedicated to font presentation and typography.

- `font-family` swaps the display font or provides robust fallback font-stacks.

- `font-size` adjusts the relative text size.

- `font-weight` explicitly determines visual text thickness.

- `text-align` handles structural horizontal text alignment, while `line-height` efficiently manages breathing spacing between consecutive text lines.

- **Advanced Transitions** - Used to smoothly animate and shift styling properties over a concrete set time duration.

```css
.subscribe-button {
    transition: background-color 1s; /* Transition background color over 1 second. */
    transition: color 0.15s;         /* Transition text color over 0.15 seconds. */
}
```

#### Box Model in CSS

- **Box Model Definition** - A core mechanism that controls the absolute space an element takes up and dictates the mandatory distance between adjoining elements.

- **Margin** - The completely invisible physical space applied on the outside of the targeted element.

- **Padding** - The internal physical space applied directly on the inside of the targeted element.

- **Border** - The structural boundary strictly separating margin and padding.

```css
.join-button {
    border-width: 1px;   /* Sets the border width. */
    border-style: solid; /* Sets the border style (to a solid color). */
    border-color: red;   /* Sets the border color. */
    border: 1px solid red; /* Shorthand for the 3 properties above. */
}
```

#### Layout and Positioning

- **Display Property** - Dictates document rendering flow and spatial occupation.

- `display: block;` explicitly commands the designated element to physically occupy the entire horizontal line.

- `display: inline-block;` implicitly commands the designated element to occupy exclusively its fundamentally required space.

- **Flexbox** - A modern container explicitly engineered to build responsive 1-dimensional web layouts.

- Always initiated successfully with `display: flex;`.

- `flex-direction` arranges interior elements continuously horizontally via `row` or stacked vertically via `column`.

- `justify-content` and `align-items` handle element spreading and centering distribution natively across main horizontal and vertical axes.

- **CSS Grid** - A complex layout container strictly used to construct advanced 2-dimensional layouts.

- Always initiated successfully with `display: grid;`.

- `grid-template-columns` universally defines column numerical counts and exact sizes using pixels or fractional units (`fr`).

- `row-gap` and `column-gap` apply spacing rigidly between the respective matrix lines.

- **CSS Position** - Forcefully overrides the spatial rendering flow behavior of elements.

- **static** - The normal default value that strictly obeys page flow.

- **fixed** - Stubbornly positions the element relative directly to the browser window, permanently sticking to the screen view while scrolling.

- **absolute** - Positions the element entirely dynamically relative to the broader page or the absolute nearest non-static parent node.

- **relative** - Renders the native element normally, but permits positional pushing offsets without visually disrupting or breaking the surrounding document flow.

- **z-index** - Numerically controls element layer depth directly on the screen.

- Elements intentionally assigned a higher `z-index` visibly render in front of intersecting elements assigned a strictly lower `z-index`.

- Elements naturally possessing `position: static;` are always rendered entirely in the back.

#### Responsive Design in CSS

- **Media Queries** - The foundational mechanic of responsive design, systematically ensuring websites gracefully format and look proper across various mobile screen sizes.

- Leverages `@media` dimension ranges built with `max-width` or `min-width` breakpoints to conditionally apply entirely distinct CSS code blocks dynamically.

---

### JavaScript Basics

- **JavaScript Integration (`<script>`)** - Live JavaScript application code can be injected and executed straight inside a local HTML document by meticulously nesting it completely between a designated pair of `<script>` tags.

- **Functions** - Callable blocks of dynamic code expressly created to encapsulate and execute highly specific, repeatable tasks.

- Establishing a functioning script natively requires the `function` declaration keyword, a custom variable name, execution parentheses, and structural curly braces.

- **Event Handling** - Dynamically triggers and processes predefined logic functions the moment users actively physically interact with the graphical interface.

- The `onclick` attribute can be directly attached natively to HTML elements such as standard buttons to immediately forcefully execute assigned target JavaScript functions upon clicking.

- **DOM Manipulation** - Natively overrides, intercepts, or drastically mutates visual node data presented directly on the page layout.

- Utilize standard `document.getElementById("id")` strictly to successfully locate and firmly target an element intentionally holding a highly specific string ID.

- Utilize the standard `.innerHTML` object property functionally to swap, mutate, or blindly override the static text firmly trapped completely inside the retrieved target element.

### Event Handling and DOM Manipulation Example

```html
<script>
    function doSomething() {
        document.getElementById("greeting").innerHTML = "Goodbye";
    }
</script>
```

---

## Version 3

---

## Version 4

---

## Version 5

*Note: This guide is meticulously structured to cover JavaScript fundamentals and advanced quirks.*

---

## Basic Data Types

- **boolean** – Represents `true` or `false` values.

- **string** – A sequence of characters, letters, numbers, or symbols.

- **number** – Represents both integer (whole) and fractional (decimal) numbers, as all numbers fall under this single type in JavaScript.

- **undefined** – Indicates a variable has been declared but has not been assigned a value.

- **null** – Represents an explicitly assigned value of nothing or empty.

- *Warning: Setting a value to `null` notoriously returns an object type due to a historical quirk.*

---

## Variables & Scope Levels

- **var** – The legacy syntax for declaring variables.

- It is function-scoped, making it accessible even outside of specific code blocks, which can lead to unexpected overwrites.

- **let** – Used for declaring variables that will require reassignment.

- It is block-scoped, meaning it is strictly contained within the curly braces it is defined in.

- **const** – Used for declaring constant variables that will never be reassigned.

- Attempting to reassign a `const` throws an error.

- It is also block-scoped.

- **Scope Hierarchy** – Data availability is broken down into specific hierarchical levels.

- **Global scope** – Variables are accessible everywhere, such as the `window` object in browsers or the global object in Node.

- **Module scope** – Variables declared at the top of a module are safely isolated to that specific module.

- **Function scope** – Applies to `var` variables, making them accessible within their defining function and any nested functions.

- **Block scope** – Applies to `let` and `const` variables, restricting access strictly to the curly brace block they are enclosed in.

```javascript
var isTall = true;
let mySkillIssues = 42;
const smsSendingLimit = 20;
```

---

## Typing Behaviors & Quirks

- JavaScript is a dynamically typed language, meaning variable types are exclusively determined at runtime.

- It is also weakly typed, meaning a defined type can actively mutate depending on its usage.

- For example, mathematically adding a number to a string forces the number to become a string type, resulting in string concatenation instead of addition.

- **undefined vs undeclared** – A variable is `undefined` if created without a value, but is strictly undeclared if it was never created at all, which directly throws a reference error.

---

## Arithmetic & Math

- **Basic Operators** – Addition (`+`), subtraction (`-`), multiplication (`*`), and division (`/`).

- **Increment & Decrement** – Values can be altered using `++` to increase by one, `--` to decrease by one, or `+=` and `-=` to adjust by any specific custom number.

- **Runtime Characteristics** – JavaScript runs on a single thread and is generally just-in-time compiled.

- *Note: This compilation method makes it faster than interpreted languages like Python or Ruby, but not as fast as ahead-of-time compiled, non-garbage collected languages like C, Zig, or Rust.*

---

## Strings & Naming Conventions

- **String Formatting** – Strings can be written with either single or double quotes, provided your usage remains completely consistent.

- **String Indexing** – Characters are zero-indexed, meaning the very first letter begins at position `0`.

- **String Length** – The `.length` property returns the total character count; thus, the final character is consistently found at `length - 1`.

- **Template Literals** – A syntax used to seamlessly inject dynamic variable data directly into strings.

- They must begin and end exclusively with backticks (```).

- Variables are enclosed inside a dollar sign and curly brackets, such as `${variableName}`.

- **String Encoding** – Characters are usually represented by one 16-bit number, but emojis demand two 16-bit numbers, changing the string's internal unit length.

- **camelCase** – The standard, preferred variable naming convention across the JavaScript community.

---

## Conditionals & Logical Operators

- **if Statements** – Standard conditional blocks evaluating to `true` or `false`.

- **Strict Equality (`===` and `!==`)** – Verifies both the variable value and the strict data type.

- *Note: This is the heavily recommended equality check approach to avoid unexpected bugs.*

- **Loose Equality (`==` and `!=`)** – Checks values while actively ignoring data types, which causes quirky behavior like the number `5` logically equaling the string `"5"`.

- **Logical Operators** – Includes the `&&` (AND), `||` (OR), and `!` (NOT) operators for evaluating complex combinations.

- **Switch Statements** – An efficient structural alternative to long, nested `if`/`else` chains.

- JavaScript will execute the next case continuously until it hits a mandatory `break` or `return` statement.

- **Ternary Operator (`? :`)** – A highly compact method for writing basic, single-line `if`/`else` evaluations.

- **Truthy & Falsy Values** – Variables that implicitly evaluate to boolean equivalents during conditional checks.

- **Truthy** – Includes explicitly `true`, standard numbers, strings, empty arrays, empty objects, and functions.

- **Falsy** – Includes explicitly `false`, `0`, empty strings, `null`, `undefined`, and `NaN`.

- **Nullish Coalescing (`??`)** – An operator designed to return a sensible default fallback value only if the evaluated variable is strictly `null` or `undefined`.

---

## Functions

- **Function Declaration** – Functions are formally created utilizing the `function` keyword, a distinct name, optional parameters, and executing curly brackets.

- **Return Limits** – JavaScript can only ever return one single value from a function; attempting to return multiple comma-separated values quietly returns only the absolute last item.

- **Function Hoisting** – A specific JavaScript behavior where function declarations are hoisted to the top of the file before execution, permitting functions to be called before they are structurally defined in the code.

- **Functions as Values** – JavaScript treats functions exactly like variables, meaning they can be passed seamlessly as parameters into other higher-order functions.

- **Anonymous Functions** – Functions inherently lacking a name, often utilized for quick closures or single-use executions.

- **Default Parameters** – Optional function parameters can be explicitly assigned default fallback values to trigger when they are not passed during the call.

- **Pass By Value** – A mechanism where passing a variable into a function only provides a copy; the function absolutely cannot mutate the original external data variable.

- **IIFE** – Immediately Invoked Function Expressions are executed instantly upon definition by wrapping the anonymous function in outer parentheses and appending invoking parentheses.

```javascript
(function() {
    let executionStatus = true;
})();
```

---

## Arrow Functions

- **Syntax Details** – A newer iteration of function writing that wholly removes the `function` keyword in favor of a clean fat arrow `=>`.

- **Variable Declaration** – They are strictly declared as standard variables, typically relying on `const`.

- **Constructor Limitations** – They absolutely do not work as object constructors.

- **Contextual Execution** – Arrow functions inherit the exact value of the `this` keyword from their outer parent scope, rather than forcefully binding it to themselves.

```javascript
const getMonthlyPrice = (tier) => {
    return tier;
};
```

---

## Objects & Methods

- **Object Literal** – Data structures utilized to store data efficiently in explicit key-value pairs separated by commas inside curly brackets.

- **Property Access** – Internal data is retrieved structurally using dot notation (`object.property`) or bracket notation (`object["property"]`).

- *Note: Bracket notation is strictly mandatory when looking up a dynamically generated string key.*

- **Mutable Structure** – Existing objects can be actively mutated to redefine existing property values or inject entirely new properties into the structure.

- *Warning: Even if an object is firmly defined as a `const`, its internal properties can still be freely modified; only the root object reassignment is forbidden.*

- **Nested Objects** – Objects can physically contain secondary objects within their properties to easily manage highly complex data structures.

- **Optional Chaining (`?.`)** – A protective operator that safely checks if an object or nested property actually exists before evaluating, returning `undefined` rather than crashing with a runtime type error.

- **Object Methods** – Full functions structurally defined directly on an object that carry the capability to access and thoroughly mutate the object's distinct properties.

---

## The `this` Keyword Contexts

- **Object Context** – Inside a standard object method, it safely refers exclusively to the specific object the method is actively called on.

- **Arrow Function Context** – It strictly inherits the `undefined` or defined value directly from its overarching parent scope.

- **Global Browser Context** – In a standard browser environment, it references the core `window` object.

- **Global Node Context** – In a Node script environment, it references an empty object tying back to `module.exports`.

- **ES Modules Context** – At the absolute top level of an ES module, it explicitly evaluates to `undefined`.

---

## Version 6

### Basic Types and Variables

JavaScript is a dynamically and weakly typed language, meaning variable types are determined at runtime and can implicitly change type during operations.

#### Primitive Data Types

- **Boolean** – Represents logical values of `true` or `false`.

- **String** – A sequence of characters wrapped in single quotes, double quotes, or backticks.

- **Number** – Encompasses all numbers, including integers, negatives, and floating-point decimals, as JS does not have separate types for them.

- **Undefined** – The default state of a declared variable that has not been assigned a specific value.

- **Null** – A deliberate, explicitly assigned empty value. *Note:* Due to a historical quirk, checking the type of null returns an object.

#### Declaration Keywords

- **var** – The legacy declaration method, which is function-scoped and can lead to unexpected overwrites globally.

- **let** – The modern standard for variables that need to be reassigned, safely scoped to the specific block they reside in.

- **const** – Used for variables that should never be reassigned, keeping data immutable at the reference level.

```javascript
// We use const by default for configuration or fixed values to prevent 
// accidental reassignments later in the code, acting as a safeguard 
// similar to immutable variables in safer systems languages.
const apiEndpoint = "https://api.example.com/v1";

// Let is utilized here because the retry counter inherently requires 
// mutation during loop execution or error handling state changes.
let retryCount = 0;

// Explicitly assigning null clears the value safely across systems 
// that strictly check for null (often required by legacy databases) 
// instead of letting it default to undefined.
let activeUserSession = null;
```

---

### Strings and Conditionals

Working with text and logic flows is the backbone of UI rendering and data parsing.

#### String Manipulation

- **Template Literals** – Allow dynamic variable insertion inside strings using backticks and `${}` syntax, which is much more performant and readable than concatenating with plus signs.

- **Indexing** – Characters are zero-indexed, meaning the first character is at position `0`.

- **Length Property** – The `.length` property calculates the total number of characters, allowing you to easily find the last character using `length - 1`.

#### Logical and Conditional Operators

- **Strict Equality (`===`)** – Checks both the value and the type, which is highly recommended to avoid bugs.

- **Loose Equality (`==`)** – Attempts type coercion before comparing (e.g., number `5` equals string `"5"`), causing unpredictable architectural quirks.

- **Logical Operators** – Includes `&&` (AND), `||` (OR), and `!` (NOT) to chain conditions.

- **Ternary Operator** – A single-line shorthand for `if/else` statements formatted as `condition ? true : false`.

```javascript
const userName = "Bogdan";
const userScore = 42;

// Template literals prevent messy string concatenation and reduce allocation 
// overhead, keeping UI rendering strings clean and maintainable.
const welcomeMessage = `Welcome back, ${userName}! Your score is ${userScore}.`;

// We enforce strict equality (===) to prevent JavaScript's runtime engine 
// from aggressively coercing types behind the scenes. This eliminates a 
// massive class of edge-case bugs in production environments.
if (userScore === 42) {
    console.log("Perfect score!");
}

// The ternary operator is utilized here for a quick, inline assignment 
// based on a simple boolean check, reducing the lines of code and keeping 
// the initialization localized.
const userStatus = userScore > 0 ? "Active" : "Inactive";
```

---

### Functions and Execution

JavaScript handles functions dynamically, allowing them to be hoisted, passed as values, and executed immediately.

#### Function Types and Features

- **Standard Functions** – Declared with the `function` keyword, these are hoisted to the top of the file before code execution, allowing them to be called before they are defined.

- **Arrow Functions** – A modern, concise syntax (`() => {}`) that inherently binds the `this` keyword to the parent scope, heavily used in UI frameworks.

- **Anonymous Functions** – Functions without names, used for quick, single-use closures or passed as arguments into higher-order functions.

- **IIFE (Immediately Invoked Function Expression)** – Functions encapsulated in parentheses that run immediately upon creation, useful for computing single expressions in their own isolated scope.

#### Parameters and Returns

- **Default Parameters** – Fallback values assigned within the function signature in case the caller omits them.

- **Return Limitations** – JavaScript can only return a single value from a function; returning multiple values requires passing them back inside an object.

```javascript
// Default parameters safeguard our function against missing arguments 
// when interacting with loosely validated data or third-party APIs.
function calculateTotal(price, taxRate = 0.05) {
    return price + (price * taxRate);
}

// We use an arrow function here to pass behavior seamlessly into a map array. 
// Arrow functions prevent the 'this' context from being overridden, a 
// frequent design pattern in React and asynchronous callbacks.
const prices = [10, 20, 30];
const totals = prices.map((price) => price * 1.2);

// The IIFE pattern is deployed here to establish an isolated block scope. 
// This prevents our temporary calculation variables from leaking into the 
// global execution context and causing namespace collisions.
const initialSetup = (function(multiplier) {
    const base = 100;
    return base * multiplier;
})(5);
```

---

### Objects and Context

Objects are foundational to JavaScript, storing associative arrays of data similar to structs or maps.

#### Object Management

- **Key-Value Pairs** – Data stored dynamically using curly braces `{}`.

- **Property Access** – Can be accessed via standard dot notation (`object.property`) or bracket notation (`object["property"]`) if the key is stored as a string variable.

- **Optional Chaining (`?.`)** – Prevents runtime errors by safely checking if a nested object exists before attempting to access its properties.

- **Nullish Coalescing (`??`)** – Provides a fallback value exclusively if the checked variable is `null` or `undefined`, preventing `0` or `false` from triggering defaults.

#### Methods and Context

- **Methods** – Functions defined directly on an object, which can mutate the object's own properties.

- **The `this` Keyword** – A highly contextual variable; inside a standard method, it refers to the object calling it, while arrow functions inherit `this` from their parent scope.

```javascript
const serverConfig = {
    host: "localhost",
    port: 8080,
    // Methods bundle functionality closely with the data they mutate. 
    // This encapsulation pattern keeps the state predictable and centralized.
    updatePort(newPort) {
        this.port = newPort;
    }
};

// We use bracket notation here because the exact key is dynamic and provided 
// via a string variable at runtime. Dot notation would literally look for a 
// property named 'dynamicKey' instead of evaluating the variable's value.
const dynamicKey = "host";
console.log(serverConfig[dynamicKey]);

const incomingPayload = { data: null };

// Optional chaining (?.) coupled with nullish coalescing (??) guarantees 
// that we never hit a "Cannot read properties of undefined" fatal exception 
// when parsing unpredictable JSON payloads from an external source.
const targetRegion = incomingPayload?.data?.region ?? "us-east-1";
```

---

## Bonus 1

---

## Bonus 2

```javascript
// Array Methods in JavaScript

// Helper: create fruit / vegetable objects with a custom toString for join()
function fruit(name, qty) {
    return { name, type: 'fruit', qty, toString() { return this.name; } };
}

function vegetable(name, qty) {
    return { name, type: 'vegetable', qty, toString() { return this.name; } };
}

// 1. concat() – merges two arrays into a new one
const fruits1 = [fruit('apple', 5), fruit('grape', 8), fruit('banana', 3)];
const vegetables1 = [vegetable('cabbage', 2), vegetable('carrot', 4), vegetable('carrot', 6)];
const food = fruits1.concat(vegetables1);
// food => [apple, grape, banana, cabbage, carrot, carrot] (each is an object)

// 2. copyWithin() – copies part of the array to another location in the same array (mutates)
const arr2 = [fruit('apple', 5), fruit('grape', 8), fruit('banana', 3)];
arr2.copyWithin(0, 2); // target=0, start=2
// arr2 now: [banana, grape, banana]  (the element at index 2 is copied to index 0)

// 3. every() – tests if all elements pass a condition
const fruits3 = [fruit('apple', 5), fruit('grape', 8), fruit('banana', 3)];
const allFruits = fruits3.every(f => f.type === 'fruit'); // true
const allApples = fruits3.every(f => f.name === 'apple'); // false

// 4. fill() – fills all elements with a static value (mutates)
const fruits4 = [fruit('apple', 5), fruit('grape', 8), fruit('banana', 3)];
const lemon = fruit('lemon', 0);
fruits4.fill(lemon);
// fruits4 is now [lemon, lemon, lemon]  (all references to the same object)

// 5. filter() – creates a new array with elements that pass a test
const fruits5 = [fruit('apple', 5), fruit('grape', 8), fruit('banana', 3)];
const onlyBananas = fruits5.filter(f => f.name === 'banana');
// onlyBananas => [banana object]

// 6. find() – returns the first element that satisfies the condition (or undefined)
const fruits6 = [fruit('apple', 5), fruit('grape', 8), fruit('banana', 3)];
const found = fruits6.find(f => f.name === 'grape');
// found => grape object
const notFound = fruits6.find(f => f.name === 'lemon');
// notFound => undefined

// 7. findIndex() – returns the index of the first match, or -1
const fruits7 = [fruit('apple', 5), fruit('grape', 8), fruit('banana', 3)];
const idx = fruits7.findIndex(f => f.name === 'grape'); // 1
const idxMissing = fruits7.findIndex(f => f.name === 'lemon'); // -1

// 8. forEach() – executes a function for each element (returns undefined)
const vegetables8 = [vegetable('cabbage', 2), vegetable('carrot', 4), vegetable('carrot', 6)];
vegetables8.forEach(v => console.log(v.name));
// logs: cabbage, carrot, carrot

// 9. includes() – checks if an exact object reference exists in the array
const appleRef = fruit('apple', 5);
const fruits9 = [appleRef, fruit('grape', 8), fruit('banana', 3)];
const hasApple = fruits9.includes(appleRef); // true
const hasLemon = fruits9.includes(fruit('lemon', 0)); // false (new object, different reference)

// 10. join() – joins all elements into a string (uses toString() of each element)
const vegetables10 = [vegetable('cabbage', 2), vegetable('carrot', 4), vegetable('carrot', 6)];
const joined = vegetables10.join(' apple '); 
// "cabbage apple carrot apple carrot"

// 11. map() – creates a new array by applying a function to each element
const vegetables11 = [vegetable('cabbage', 2), vegetable('carrot', 4), vegetable('carrot', 6)];
const doubledQty = vegetables11.map(v => ({ ...v, qty: v.qty * 2 }));
// doubledQty => [{name:'cabbage', qty:4}, {name:'carrot', qty:8}, {name:'carrot', qty:12}]

// 12. push() – adds one or more elements to the end, returns the new length (mutates)
const fruits12 = [fruit('apple', 5), fruit('grape', 8), fruit('banana', 3)];
const newLength = fruits12.push(fruit('lemon', 0));
// newLength => 4
// fruits12 now includes the lemon object at the end

// 13. reverse() – reverses the array in place, returns the reversed array (mutates)
const fruits13 = [fruit('apple', 5), fruit('grape', 8), fruit('banana', 3)];
const reversed = fruits13.reverse();
// reversed and fruits13 now: [banana, grape, apple]

// 14. slice() – returns a shallow copy of a portion of the array (does not mutate)
const fruits14 = [fruit('apple', 5), fruit('grape', 8), fruit('banana', 3)];
const sliced = fruits14.slice(2); // from index 2 to the end
// sliced => [banana object]

// 15. some() – tests if at least one element passes the condition
const fruits15 = [fruit('apple', 5), fruit('grape', 8), fruit('banana', 3)];
const hasBanana = fruits15.some(f => f.name === 'banana'); // true
const hasLemon = fruits15.some(f => f.name === 'lemon'); // false

// 16. sort() – sorts the array in place (mutates), returns the sorted array
const fruits16 = [fruit('apple', 5), fruit('grape', 8), fruit('banana', 3)];
fruits16.sort((a, b) => a.name.localeCompare(b.name)); // sort by name
// fruits16 => [apple, banana, grape]

// 17. splice() – removes/replaces elements, returns the removed elements (mutates)
const fruits17 = [fruit('apple', 5), fruit('grape', 8), fruit('banana', 3)];
const removed = fruits17.splice(2, 1); // start at index 2, remove 1 element
// removed => [banana object]
// fruits17 now => [apple, grape]
```

---
