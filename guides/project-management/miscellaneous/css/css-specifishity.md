# CSS Specifishity

With Plankton, Fish and Sharks

(Note: Specificity is represented as ID - Class/Attribute/Pseudo-class - Element)

## Row 1: Element Selectors (Plankton)

* **`*`**: Universal selector – (0-0-0)
* **`div`**: 1 element – (0-0-1)
* **`li > ul`**: 2 elements – (0-0-2)
* **`body div ... ul li p a`**: 12 elements – (0-0-12)

## Row 2: Class & Attribute Selectors (Fish)

* **`.myClass`**: 1 class – (0-1-0)
* **`* .myClass`**: 1 universal selector, 1 class – (0-1-0)
* **`[type=checkbox]`**: 1 attribute selector – (0-1-0)
* **`:only-of-type`**: 1 pseudo-class – (0-1-0)

## Row 3: Combinations of Elements & Classes (Fish with Plankton)

* **`li.myClass`**: 1 element, 1 class – (0-1-1)
* **`li[attr]`**: 1 element, 1 attribute – (0-1-1)
* **`li:nth-of-type(3n) ~ li`**: 2 elements, 1 pseudo-class – (0-1-2)
* **`form input[type=email]`**: 2 elements, 1 attribute – (0-1-2)

## Row 4: Advanced Combinations & IDs

* **`li.class:nth-of-type(3n)`**: 1 element, 1 class, 1 pseudo-class – (0-2-1)
* **`input[type]:not(.class)`**: 1 element, 1 attribute, 1 pseudo-class – (0-2-1)
* **`div:nth-child(2n+1) .child[type]...`**: 10 class/attribute, pseudo-classes – (0-10-0)
* **`#myDiv`**: 1 ID Selector – (1-0-0)

## Row 5: The Overrides (Sharks, Battleship, Nuke)

* **`#myDiv li.class a[href]`**: 2 elements, 2 class/attribute, 1 ID – (1-2-2)
* **`#divitis #myDiv a`**: 2 ID Selectors, 1 type selector – (2-0-1)
* **`style=""`**: Inline style – (1-0-0-0)
* **`!important`**: Important flag (Nuke) – (1-0-0-0)

---

## Legend and Rules

* **X-O-O**: The number of **ID selectors**
* **O-Y-O**: The number of **class selectors, attribute selectors, and pseudo-classes**
* **O-O-Z**: The number of **element (a.k.a. type) selectors and pseudo-elements**
* **`*`**, **`+`**, **`>`**, **`~`**: Universal selector and combinators **do not** increase specificity.
* **`:not(X)`**: Negation selector has no value. The argument (**`X`**) increases specificity.

---

Created by Estelle Weyl *@estellevw* <www.standardista.com> * 2104
