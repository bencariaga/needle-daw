# React.js Library

## React.js + TypeScript

* **Purpose** – A guide for developers familiar with React who want to begin transitioning to TypeScript.

* **Core Topics** – The core concepts cover integrating and checking component props, utilizing TypeScript with React hooks, and creating type-safe render prop components.

### Project Initialization

* **Prerequisites** – Before writing any code, you must deliberately set up a project capable of handling and compiling TypeScript.

* You can manually configure Webpack and a `tsconfig` file, but utilizing a boilerplate is heavily recommended for beginners.

* **Create React App** – A highly popular boilerplate tool that successfully configures TypeScript out of the box.

* To generate the boilerplate project, strictly run the following command in your terminal using the `--typescript` flag:

```bash
create-react-app my-project --typescript
```

> **NOTE:** Utilizing this flag automatically generates and fills out the `tsconfig` for you, so you do not have to worry about manually configuring Webpack and background build systems.

---

## Components & Props

### Component Declaration

* **React.FC** – A specific type provided natively by React that stands for "function component".

* By intentionally assigning this precise type to a variable, you officially declare it as a functional React component.

* **Props Definition** – You can specify the exact props a component strictly accepts by passing them directly inside angle brackets immediately after the component type declaration.

* **Inline Objects** – You can blindly pass an object directly into the angle brackets to explicitly specify prop types (e.g., declaring `text` as a `string`).

* **Interfaces** – A much more common practice is to formally declare an `interface`, typically simply named `Props`, to structurally hold all property information.

* Passing the interface name into the angle brackets cleanly ensures the target component inherently requires those exact properties.

```tsx
interface Props {
    text: string;
}

const TextField: React.FC<Props> = () => {
    return <input type="text" />;
}
```

### Prop Validation & Tooling

* **Compilation Errors** – When you attempt to blindly render a component like `TextField` without explicitly providing its required props, the editor will display visual squiggly lines.

* Hovering directly over the active error will explicitly warn you that a specifically required property (like `text`) is completely missing.

* **Editor Features** – Using `Control + Space` directly inside a component tag in editors like VS Code forces an autocomplete window to open.

* This helper window conveniently displays all the possible properties you can effectively pass to the component based strictly on its formally defined types.

### Standard Data Types

* **Primitive Types** – TypeScript natively allows you to safely enforce standard primitive data types on your incoming React props.

* **string** – Used for enforcing standard text data inputs.

* **boolean** – Used for enforcing strict true or false logical values.

* **number** – Represents both standard integer and double numerical values interchangeably.

* **Functions** – You can actively define function props utilizing a standard arrow syntax to dictate required parameters and exact return types.

* Functions that intrinsically do not return anything should be explicitly typed as returning `void`.

* You can also rigidly specify functions to strictly return a `number` or a `string`.

### Complex Data Types

* **Objects** – You can forcefully pass complex, multi-layered object structures as props.

* Objects can be quickly defined inline utilizing standard curly braces (e.g., specifying `fieldOne` as a `string`).

* **Custom Interfaces** – You can effectively create distinct, dedicated interfaces, such as a `Person` interface purposefully containing `firstName` and `lastName` strings, and safely assign that entire interface as the target data type.

```tsx
interface Person {
    firstName: string;
    lastName: string;
}

interface Props {
    text: string;
    isActive: boolean;
    age: number;
    onClick: () => void;
    user: Person;
    config: { fieldOne: string };
}
```

* *Note:* Adding all of these as props directly to your component interface makes them strictly required, fundamentally forcing you to pass them in during UI rendering to successfully avoid compilation errors.

---
