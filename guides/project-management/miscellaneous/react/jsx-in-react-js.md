# JSX In React

A quick reference showing how JSX syntax translates to JavaScript `React.createElement` calls.

---

## JSX Tags → `React.createElement`

Use `<lowercase />` tags for DOM elements:

```jsx
<div />                 // JSX
React.createElement('div')   // JavaScript
```

Use `<capitalized />` tags for custom components:

```jsx
<Modal />               // JSX
React.createElement(Modal)   // JavaScript
```

---

## Attributes → Props

Use **`" "`** quotes when your props are strings:

```jsx
<Modal title="Edit">    // JSX
React.createElement(Modal, { title: "Edit" })  // JavaScript
```

Use **`{ }`** braces when your props are literals or variables:

```jsx
<Modal title={`Edit ${name}`} onClose={this.handleClose} />
// JSX → React.createElement(Modal, {
//   title: `Edit ${name}`,
//   onClose: this.handleClose
// })
```

---

## `{...object}` → `Object.assign`

Use the spread operator in place of `Object.assign`:

```jsx
<div className="default" {...this.props} />
// JSX → React.createElement('div', Object.assign(
//   { className: 'default' },
//   this.props
// ))
```

---

## Children → `props.children`

Children can be **text**:

```jsx
<p>What good is a phone call...</p>
// JSX → React.createElement('p', "What good is a phone call...")
```

Children can be **elements**:

```jsx
<Modal>
  <h1>And then there will be cake</h1>
</Modal>
// JSX → React.createElement(Modal, React.createElement('h1', "And then there will be cake"))
```

Or a **mix of both**:

```jsx
<p>I'm sorry <em>Dave</em></p>
// JSX → React.createElement('p', "I'm sorry ", React.createElement('em', "Dave"))
```

---

## Interpolate Children Using `{}`

Interpolate **text**:

```jsx
<p>I'm sorry {name}</p>
// JSX → React.createElement('p', "I'm sorry ", name)
```

Interpolate **arrays** (e.g., with `.map()`):

```jsx
<ol>
  {steps.map(step => <li key={step.name}>{step.content}</li>)}
</ol>
// JSX → React.createElement('ol',
//   steps.map(step => React.createElement('li', { key: step.name }, step.content))
// )
```

---

> **Note:** Every JSX element is syntactic sugar for `React.createElement`. Understanding this conversion helps debug and optimise React code.
