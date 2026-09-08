# By NPC Codes

It's your favorite NPC. And over the next hours, I'll teach you everything you need to understand Firebase in React. We'll learn how to create data, read it, update it, and delete it. We'll also look at register, login, log out, and authentication in general, all with real examples so you can really understand it on a deeper level. So, let's get started, guys.

Firebase is Google's backend platform that lets you build the backend for your applications without managing your own servers. It gives you ready-to-use backend tools so you can focus on building your app instead of configuring infrastructure. What services does Firebase offer? It offers a lot of different services, but the most important ones are authentication, Firestore database, storage, and hosting.

Authentication handles user accounts. It lets you register, log in, log out, reset passwords, or sign in with Google, Apple, GitHub, and more. No backend code needed. Firebase manages everything securely for you. Firestore database is a real-time NoSQL database where you store data like user-generated posts or messages. It syncs instantly across different devices. Storage, on the other hand, can be used for uploading files like profile images, videos, documents, or thumbnails. Firebase's hosting service allows you to deploy websites or static apps globally with a single command. A fast and secure way to share your website with others.

So why should you use Firebase? Because it removes the hardest part of backend development: authentication, databases, security, scaling, and deployment. Firebase handles millions of user accounts automatically so you can build prototypes fast. And in addition, it's really cheap for what it offers. In short, Firebase gives you authentication, databases, storage, hosting, and backend logic. All managed by Google and ready to use in minutes.

In this short section, I will explain CRUD and authentication to you. So, I will explain how you can create, read, update, and delete data inside of Firebase. And I will also show you how to authenticate a user. So, how to register, log in, and log out and track the authentication status within your entire app. All by using Google's backend Firebase.

To take a look at Firebase, we can go to Google, for example, and just enter Google Firebase. Then you can access the first link right here. We first have to sign in. So, now we just have to sign in using our data right here. After signing in, you should land on this page right here. And now we can create a new Firebase project. Here we need a name for our project. This name can be anything. But I'm going to say "showing this is easy". For example, we're going to continue. You can keep this activated, but it's not really necessary. Let's continue. We can disable Google Analytics because we do not need them for this project. Create project. This is going to take a short time. Now, once your project is set up, you can press continue. And now this is the page that you will probably see. And you pretty much don't need anything of this. The only really important tabs are this build tab right here and this add app tab right here.

Let's start by using the build tab. And right here you can see a lot of services that Firebase provides. One of the services that we need later on is authentication to authenticate the user. So register, login, log out and so on. And another one that is pretty important for us is Firestore database. So this here is just a normal database essentially where you can store your data. So create data, read data, update data and delete data. And this is responsible for authentication. So let's start by using Firestore database. So we want to store data in a database. We land on this page. Right here we can press create database to create a new database. Standard edition should be enough. So let's press next. Right here you can choose a database location. And this location should ideally be pretty close to your users because the closer the database, the faster the connection. And in my case, I'm going to be the only user. So, I'm going to choose Europe right here. Let's press next. Let's start in test mode. So, we can really test this and let's create. If you want to switch to production later on, you can always do that. But for now, let's start in test mode and let's create our database.

And as you can see right here, we now have our database. We can already start a collection. So we could for example say let's start a collection. The collection ID is going to be `users`. And now we need a document ID. And maybe this is the user that has a random ID. Maybe we have one field. This field is going to be our `email` and `hello@gmail.com`. So let's save this one. And I just want to show you how this works. There's nothing that you really have to do yourself, but it's important that you have this database right here. So you have one database. Inside of this database you can have a couple of collections. So you can have a `users` collection, you can have an `orders` collection, you can have a `millionaires` collection, you can have a `broke` collection and so on. So it can have a lot of different collections for a lot of different purposes. And as the names already imply, a `users` collection is for example responsible for storing all of the users whereas a `broke` collection for all of the people who are completely broke. So that is the purpose of a collection and inside of this collection you have different documents and every single document is responsible for one entity. So if you have a `users` collection every document is responsible for storing one single user. This here could be user one. Then we might also have user two, three, and so on. And every single document then has a couple of key-value pairs. So right here the `email` is the key and this right here is the value. And now we could of course also add a `username`, a `password` and so on. So we could store a lot of data for every single user. And this is essentially how this works. We have a DB. The DB stores collections. Collection stores documents. Documents store key-value pairs for example. So let's just keep that in mind.

Now we need to incorporate this Firestore database into our app. Let's go back to project overview. And as I already mentioned, this add app is pretty important. So let's press that one. And this allows us to add an app or to add Firebase to our app. And we can choose from a lot of different things. So if you're developing for Apple, Android, and so on, you can choose that one here as well or Unity or Flutter. But we are developing for the web. So we need to choose web. Now we need to define an app name. So "Firebase is easy". For example, I'm going to register the app. And right here, we are seeing what we have to do to add Firebase to our project. So, first of all, we need to install Firebase. So, let's copy this to the clipboard. Let's paste this in here. `npm install firebase`. Let's enter or let's execute this command. We're going to wait for this to finish. And once installed, we should also include this code within our app. So, let's copy this code. Let's go to our source folder and create a new file. That one can have the name `firebase.js`. And inside of this file, we can just copy and paste this code. A lot of people will tell you that you should always secure those keys right here. So, store them in an environment variable, for example. But actually, Google itself states that those keys do not need to be private and that they are meant to be public. So, everyone can access them anyways because this right here just allows you to connect to the database and inside of Firebase. So, let's go to the console. So let's go to our database right here. And right here you can see this rules tab. If you want to get your app to production, those rules are really important because they for example define who can write, who can read, who has permissions and so on. So those keys here are not meant to secure your database. The thing that really secures your database is going to be this rules file right here. So if you want to get this to production, you really need to make sure that those rules are valid and safe. This right here is not where your security starts. And it's totally fine if this right here is going to be public because as I said, this is not what should secure your app. But for now, let's just go on with that.

So now we created our database. So let's for example use Firebase to store something in the database. And to store something inside of the database, we first of all need to get access to our database. And we can do so by saying:

```javascript
import { getFirestore } from "firebase/firestore";
```

Now we need to initialize a database object.

```javascript
const db = getFirestore(app);
```

And `getFirestore` will take our `app` object that we created right here. And we also want to export this database because we will need this database in different files.

So to explain what is going on right here, we are first of all defining the configurations right here. So we have this `apiKey`, `authDomain`, `projectId` and so on that allows us to connect our project to Firebase. And now we're initializing this `app` object with those configurations. And now whenever we want to get access to Firestore for example or to authentication and so on we want to pass this `app` object to the function when initializing Firestore for example or authentication and so on. So that is how this usually works and this `db` object now allows us to get access to Firestore so to one of Firebase services.

Let's go into our `App.jsx` for example and let's say we want to create a new post. So we can have an input field of type `text`.

```jsx
<input type="text" name="post" id="post" placeholder="Post" />
```

And let's keep this super minimalistic. We're just going to have this post right here. And now we're also going to have a submit button.

```jsx
<button type="submit">Add Post</button>
```

And whenever we click this button, so `onClick`, we want to execute a function. And this function has the name `handleAddPost` for example. So this function will add a post inside of the database. Let me delete that one. And let's say:

```jsx
const handleAddPost = () => {};
```

And now to add a new post to the database, we first need to get a reference to this database or to be precise to this collection right here to which we want to add the new document. Let's store the reference in a variable.

```javascript
const postsRef = collection(db, "posts");
```

And this here is a method that Firebase Firestore provides. So as you can see we are importing `collection` from `firebase/firestore`. And every time you want to define a reference to a certain collection you use this `collection` keyword followed by opening and closing brackets. And as you can see this method expects to get the reference to Firestore which is going to be the reference to our database. Essentially since we exported that one we can also import it right here from `../src/firebase`. So now we imported our database. The second argument that we need to enter right here is going to be the path. So to what collection do we want to add our document later on? In our case, it's going to be the `posts` collection. Why `posts`? That's just a name I can choose. Pretty similar to `users` for example. But in our case I don't want to store into the `users` collection. I want to create a new collection. And if the collection does not exist it's going to create this collection. If it exists, it's going to write into the collection. Since we do not have the `posts` collection right here, for the first document, it's going to create the `posts` collection and then write into the `posts` collection. So, let's save that one. But at the moment, we're just getting the reference to this collection that we will create later on.

But now we also need to write into that collection. So, we need to say `await`. And now we can use `addDoc` which is also a Firebase Firestore method. So, a method that Firestore provides for us that we can now call. And as you can see as the first argument this expects a reference to the collection we want to write to. So this can be our `postsRef`. And as the second argument this expects data and obviously this data can just be a `post` for example or a `message` that can be equal to `"hey first post"` like so.

```javascript
await addDoc(postsRef, { message: "hey first post" });
```

So that is completely valid. But since we're using `await` right here this function of course also needs to be `async`. So asynchronous.

```javascript
const handleAddPost = async () => {
    const postsRef = collection(db, "posts");
    await addDoc(postsRef, { message: "hey first post" });
};
```

Now let's go to our React page. And now let's just press the add post button. So I press this button. Let's go to our collection right here. Let me reload the page. And you can see we created the `posts` collection. Instead of this `posts` collection, we created this document. And we have the `message`, `"hey first post"`.

So what is this document name right here? By default, if you use the `addDoc` method right here, it's going to create a random ID for this document right here and just use this random ID as the document name. If you want to also set the ID, you have to use `setDoc` right here.

```javascript
const postRef = doc(db, "posts", "123");
await setDoc(postRef, { message: "hey first post" });
```

But now our `postRef` also needs to include an ID. So now this `postRef` should have the database `posts` and it should also include the ID which is again a string. And now it could be `"123"` for example. So right now we are hard coding this value. This is something that will not happen in reality and we'll see later on how this is going to be used in real life. But for now let me just show you how `setDoc` works. And since we're now not really accessing our collection to be precise but rather accessing a document instead of a collection because we're going into collections but then we're also going to documents because we're specifically adding a specific document. We need to use `doc` right here from `firebase/firestore` instead of `collection` again because up to this point we were only accessing collections but once we add this ID we are now accessing collections and documents. So if you want to add a specific document always use `doc`. If you want to access a specific collection and just autogenerate the ID then you use `collection`.

And now let me show you that this right here works as well by going to React app. We're pressing add post once again and we now added this post that now has the ID `123`. So you can see that I can also choose the document name by using `setDoc` combined with this document syntax. But in our case we obviously want to use `addDoc` because we want Firebase to automatically generate our ID. So our document name and I'm saying that this here is going to be the ID because usually this here is going to be unique within Firebase. So every document will have a unique name and you can use this as an individual ID later on. For example, uniquely identify every single user, every single post and so on.

But now instead of having this hardcoded message, let's also use a state to get our input message. So I'm going to say:

```jsx
const [message, setMessage] = useState("");
```

This is going to be initialized with an empty string. Our input will have a `value` of `message` and `onChange` I'm going to get this `event` object and I'm going to set our message to `e.target.value`.

```jsx
<input
    type="text"
    name="post"
    id="post"
    placeholder="Post"
    value={message}
    onChange={(e) => setMessage(e.target.value)}
/>
```

So just normally use `useState` function to set our message. And now we can use this `message` right here to set the message inside of this object like so.

```javascript
await addDoc(postsRef, { message });
```

And since this and this here is the exact same and we're using modern JavaScript syntax, we can just leave the second message away. Okay. And this is going to mean the exact same.

Now, let me go to this page once again. Let me enter "Hey, this is the first post". We're going to add this post. And "Hey, this is the first post" is going to be our second document right now. And "Whoopy add post" - you can see we added a new post. And this here is going to have the message "Whoopy". So, it's as simple as that to add data.

Now, let's also start to read the data. So, imagine right below I'm going to have an `h1` and that says "All Posts" for example. Let me save that one. So, now we have "All Posts" right here. And right below I want to display all of the posts. When do I want to get all of the posts? I want to get all of the posts when first loading this component. So, I should use `useEffect` as a hook that we want to call when first loading this component because then we want to fetch all of the posts. And I'm going to use an empty dependencies array for now.

```jsx
useEffect(() => {
    // fetch posts
}, []);
```

How can I now get all of the documents? That is again pretty simple. We have `addDoc`. So we also have `getDoc` to get one single document or `getDocs` to get a lot of different documents. In our case, we want to get a lot of different documents. So I want to use `getDocs` for example. And `getDocs` as you can imagine expects a collection for example where we want to get the documents from. So we should again define a reference. What is going to be the reference? In our case, we want to access every single post within our `posts` collection. So we need access to our `posts` collection. So we can again say:

```javascript
const postsRef = collection(db, "posts");
```

Where do we have it? In our database, so `db`, what is the path? Again, we're going to access `posts`. And now if you wanted to get a single document, you would again have to use `doc` because you're accessing a single document followed by the document name right here for example. So this would be `"123"` for example for this document right here. But in our case we want to get all of the documents. So we have to access the collection and we do not need to get the ID right here or the document name to be precise. So let's save this one.

And now to our `getDocs` method, we need to pass this `postsRef` right here. So the reference to our collection where we stored all of our posts. And again, since this right here is a call to our database, this obviously is going to be asynchronous. So we need to `await` this here. Why is this going to be asynchronous? Because we're calling the database. Calling the database always includes a request that takes some time and a response that takes some time. And every time something takes some time, we need to use `await`. But if we want to use `await`, this needs to be inside of an asynchronous function. So we need to define this function. So this could have the name `const getPosts` which is going to be equal to an `async` function like so.

```javascript
const getPosts = async () => {
    const postsRef = collection(db, "posts");
    const postsSnapshot = await getDocs(postsRef);
    // ...
};
```

Let's save this one right here. We can also place this inside of a `try...catch` block because of course when calling a database that can also occur an error. So we need to catch this error and we're going to try to do this.

```javascript
try {
    const postsRef = collection(db, "posts");
    const postsSnapshot = await getDocs(postsRef);
    // process data
} catch (error) {
    console.error(error);
}
```

Now we need to call this `getPosts` function right here to really execute that one. And again since we're inside of the `useEffect` hook something like this is not possible because `useEffect` or the callback function within `useEffect` can never be asynchronous. So if you want to use asynchronous call within `useEffect` you always have to define a separate function and then call this function later on. So that is why I'm going to do this like this.

```jsx
useEffect(() => {
    const getPosts = async () => {
        try {
            const postsRef = collection(db, "posts");
            const postsSnapshot = await getDocs(postsRef);
            // process data
        } catch (error) {
            console.error(error);
        }
    };
    getPosts();
}, []);
```

And right here to be precise I should also use a `try...catch` block because of course I'm calling the database and there can always happen something unexpected. So I should `console.log` the error like so and add that one into the `try` block right here. Again now we are getting the documents right here. So we should also store the documents in a variable for example. So this can be our `postsSnapshot` for example which is going to be equal to `await getDocs(postsRef)`. So we're getting the docs and once we're getting the documents, let's also `console.log(postsSnapshot)` like so. So we really can see what is going on right here.

Let me open the console so you understand it. Let me reload. And as you can see, we're getting this `QuerySnapshot`. So that is what we're getting from the database. And as you can see, this one includes `docs`, `empty`, and `size`. And `docs` and `empty` might be kind of important for a lot of you. So you could for example check if `postsSnapshot.empty` for example and let's just `console.log` that and we're getting `false`. So this does not seem to be empty. And now of course you could use this to check whether this is going to be empty. If this is going to be empty you're going to do something. If this is not going to be empty you're going to do something else. And in our case let's just check whether it is not going to be empty. If this is not going to be empty, let's first of all `console.log(postsSnapshot.docs)` so you really understand what is going on right here again. Let's go to the console. Let me reload. And you can see now we're getting this `QueryDocumentSnapshot` which includes all of the individual documents. So we have an array that includes the first document that has the index ID 0, `"123"` and so on. So this will get us all of the documents.

So we can now access the first document for example by saying index we want to get the document that has index number zero. So we getting this snapshot right here. And to get the data from this individual document we now have to use `.data()` like so. So this will get us all of the data from this individual object. So from this individual document. And as you can see we're getting this `message` right here. So now of course we want to store all of the documents inside of a posts variable for example. So how can we do that? Let's just keep this right here as a memory of how a document looks. And let's say `const postsList = postsSnapshot.docs`. If you remember this is going to include all of the individual documents. But now we want to get every single document. So we need to map over those documents and extract the data for every single document and then store it inside of this `posts` array in the end. So you will see how this goes.

```javascript
const posts = postsSnapshot.docs.map((doc) => {
    return { id: doc.id, ...doc.data() };
});
```

`.map()` we're going to loop over every single document. For every single iteration we're going to have one value. One value is going to be one single post document. So this `doc` variable will hold one document for every iteration. And now we just want to return the data from this document within an object. So we could just for example say let's return `doc.data()`. Like so. And now let's just `console.log(posts)` instead. And you will see how this looks. So let me save. Let me reload. And you can see we're now getting this array that includes the first, the second, the third, and the fourth message. But now this is something that usually is not perfect because now obviously we have the `message`, but we do not really have a unique identifier for every single object. In order to fix that, we can also say that we want to return an object. And now we can access `doc.` and as you can see we are getting `data`, `exists`, `get` and also the `id`. What is the document ID? The document ID let me first select this one is going to be the name that we have right here. And as I said Firebase is going to make sure that this name is going to be unique. So every single document name should be unique and can be used as a unique ID to uniquely identify every single object. And we can access that one by saying `doc.id`. So we can on one hand access `doc.data()` to get all of the data stored within the document and we can use `doc.id` to get the document name. So the ID of the document and now we want to store `doc.id` instead of the `id` for example inside of this object. And now we can just spread `doc.data()` like so. And since this is going to be an arrow function we need to pass this object inside of parentheses instead of normal brackets like so. So this really detects that this here is going to be an object and not just the function body.

```javascript
const posts = postsSnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data()
}));
```

Now let's save this one. And now we are going to `console.log(posts)` again. Let's take a look. Let's reload the page. And as you can see we're getting this object that now includes the `id`. And as you can see this `id` right here for example is in fact the ID that we stored inside of Firebase. And this ID is also the ID that we stored right here. So this `posts` array now includes all of our documents.

And now we can just create a new state that should store all of our posts.

```jsx
const [posts, setPosts] = useState([]);
```

And we're going to initialize with an empty array right here because in the end before loading or fetching all of the posts, this in fact is an empty array. And now we are going to say that we want to `setPosts` to our `posts` variable that we defined right here.

```jsx
setPosts(posts);
```

And now if we `console.log(posts)` right here. So those posts that we now stored inside of the state we can now access the posts as you can see right here. So this is just an array that includes a lot of objects. Now we can of course render or access this array right here for example instead of a div by just switching to JavaScript syntax.

```jsx
{
    posts.map((post) => (
        <div key={post.id}>
            <p>{post.message}</p>
        </div>
    ));
}
```

And now we can for example say `posts.map()`. For every single iteration, we're getting one `post` object. And let's say we're just going to return a `div` right here, like so. And inside of this `div`, we now want to render `post.message`. What kind of keys does this `post` object have? It has the `id` and it has the `message`. So, we can, for example, access `post.message` like so. Let me save that one. And as you can see, we're getting "Hey, first post", "Whoopy", "Hey, this the first post", "Hey, first post". But we're getting this error: "Each child in a list should have a unique key prop." So, we need to create a `key`. What could be a unique key? In our case, this could be our `id`. So, `post.id`. And of course, this needs to be `key={post.id}`. And now you can see that this error is gone because every single post has this unique ID. So, this ID right here. And every post has this `message` which we display inside of the `div`.

But now let's imagine this here is going to be a button.

```jsx
<button>Delete</button>
```

And now we want to delete one of those posts. So if I'm going to click on this button, I want to delete this post. And I know that this post is going to be the corresponding post within the database because we have this key that has the `post.id` right here. And of course, we can use this `post.id` right here also on a button click to identify the button. So if I'm going to click this button for example, I know this is going to be the corresponding post ID. And now I can look in the database whether this ID right here for example corresponds to the ID of the clicked button. And if that is the case then I can delete this post.

So we're going to create a new function in order to delete that has the name `const handleDelete` for example which is going to be equal to an arrow function.

```javascript
const handleDelete = async (id) => {
    // delete logic
};
```

Now, I need to identify the object or the document in this case that I want to delete inside of the database. And I can do so by expecting an `id` right here inside of this `handleDelete` function which will uniquely identify the document that we want to delete. So let me show you within this button. I'm going to add the `onClick` property.

```jsx
<button onClick={() => handleDelete(post.id)}>Delete</button>
```

This is going to be an arrow function that is going to call `handleDelete` on click and it's going to pass the `id` right here. This `id` is equal to `post.id` which uniquely identifies every single post. So if we click the first post for example, it's going to pass the ID of the first post right here to `handleDelete`. Now that we have this `id` right here within `handleDelete`, we can say that:

```javascript
const docRef = doc(db, "posts", id);
```

Why do we need to add a document? Because we want to have access to a document. So we need to use `doc` as a function right here. We have to access our database. We have to access our `posts` collection and we specifically have to access the document that has the given ID. So this `id` right here. And now we can just say `await deleteDoc(docRef)` by using the `deleteDoc` function that is provided by `firebase/firestore`.

```javascript
import { deleteDoc } from "firebase/firestore";
```

We need to pass a reference which is going to be our `docRef`. And since we use `await` right here, this here should be `async` as well.

```javascript
const handleDelete = async (id) => {
    try {
        const docRef = doc(db, "posts", id);
        await deleteDoc(docRef);
        // update UI
    } catch (error) {
        console.error(error);
    }
};
```

And we can put all of this inside of a `try...catch` block. And we're going to `console.log` our error in case we get an error. And obviously this right here looks absolutely terrible, but I think you get the idea. So we are going to delete "Whoopy" for now. And as you can see, "Whoopy" is essentially gone. So let's also delete "Hey, first post". And you can see first post is gone. And now let's also make sure that we automatically update our UI because up to this point, we only update the user interface once we reloaded the page and once we have a new fetch of our posts. But fetching the post every time to just update the UI is obviously not too good because obviously we could just fetch the post afterwards once again and then update within the UI. But that is something that is not really necessary because in fact we have our `posts` right here. So we can just filter posts and essentially remove the post with the given ID. And that is pretty simple. Again we're just going to say:

```javascript
const newPosts = posts.filter((post) => post.id !== id);
setPosts(newPosts);
```

For every single post we're getting we're getting this `post` object and now we can check whether `post.id` is not equal to the `id` that we're getting right here. So if the `post` of the current iteration, so for iteration one for example, has not the ID, so the `post.id` of the clicked post, then we're just going to return it and store it within a new array that has the name `newPosts`. Otherwise, we're just not going to return this post at all. So the post that has the ID of the clicked post will not be returned. Every other post will be returned and be stored within this `newPosts` array. And now we can just `setPosts` to our `newPosts` array. And this should be `newPosts` like so.

```javascript
const newPosts = posts.filter((post) => post.id !== id);
setPosts(newPosts);
```

And now I'm going to click "Hey first post". You can see we removed this one from the user interface. And we also remove this one from our document right here or from our collection right here. And now I can also delete this one. It's gone. And it's gone right here as well.

Now let's also imagine we want to update a given post. And that is something that we can do as well. So we could also just put this inside of a div again. So we have this repetitive right here. Instead of this repetitive, we're going to have this button that displays the post text. For example, obviously this is a bad example. You could also display the text within a paragraph. So let's just do that. For example, let's say we have this paragraph. We display `post.message` within this paragraph. We need to move the `key` to our `div` because that is the parent element right now. And the `key` should always be added to the parent element.

```jsx
<div key={post.id}>
    <p>{post.message}</p>
    <button onClick={() => handleDelete(post.id)}>Delete</button>
</div>
```

And now let's also add an update button.

```jsx
<button>Update</button>
```

And right before we are going to have an input of type `text` for example and the placeholder is going to be "Update value" like so.

```jsx
<input type="text" placeholder="Update value" />
```

And now this is pretty similar to `handleDelete`. We're just going to create a new function that we will call `onClick`. So we'll say `onClick`. We are passing this function right here that is going to call `handleUpdate`. We're going to pass `post.id` to this `handleUpdate` function. We don't have this `handleUpdate` function yet. So we need to create that one. So again we're going to say:

```javascript
const handleUpdate = async (id) => {
    // update logic
};
```

We're expecting to get an `id` right here. We again `try` and `catch`. So, we're trying to do something. If this does not work, we're catching this error right here. What kind of document do we want to update? We of course need to get the post ref, which is going to be equal to an individual document that is inside of our database in `posts` and has the ID that we accept right here.

```javascript
const postRef = doc(db, "posts", id);
```

And now we're going to `await updateDoc(postRef, { message: "updated message" })` which we can again import from `firebase/firestore`. So you see all of this exactly works the same. You just have to remember a couple of different methods that Firebase provides, but the method names are actually pretty similar as well. So that is pretty simple as well, I would say, once you get used to this. And now this one just expects a reference again. We created this reference right here. So we have to pass this in here as an argument to our `updateDoc` function. And we also need to provide data right here. And now it's possible to just define the field that we want to override. Since we only have one field, it's not really too hard. We're going to say `message: "updated message"` for now. So let's hardcode this text. And since we're using `await` right here, this needs to be an `async` function. We're going to save this one.

And now once I press `handleUpdate`, so let me first add a post. And as you can see, we're not seeing the result. And the reason for this is that right here when updating, we are only writing into the database. But since we're not immediately fetching again, we're not seeing the post. But obviously, it would be not really efficient to fetch the database every time we add a document. So we can also just update the UI for now and only fetch when the user reloads the page. How can we add a document? We can just say that we want to `setPosts`. We're getting the previous posts. We're going to return an array. We're going to spread the previous posts. So we're going to add all of the previous posts right here. But we're going to append a new post which is going to be equal to an object. This object should have the same structure as all of the other posts. So we should have an `id` which can be equal to `Math.random()` for example. So we're just creating a random number for the ID and the `message` is going to be equal to the `message` that we've entered right here. So `message` and again we can just use this short form syntax like so.

```jsx
const handleAddPost = async () => {
    try {
        const postsRef = collection(db, "posts");
        await addDoc(postsRef, { message });
        setPosts((prevPosts) => [
            ...prevPosts,
            { id: Math.random().toString(), message },
        ]);
    } catch (error) {
        console.error(error);
    }
};
```

So now if I'm going to add you can see that we're getting this new post right here. Let me reload. So, this here's the message. This is the delete button. This is the update value button. And this is the update field. And obviously, this looks absolutely terrible, but this is a new post. And I think you get the idea. We can now add a post. This only updates the user interface. We're not fetching again, but we're also updating within the database. So, as you can see, we're adding all of those posts that have a message, and they all have this document name, which is going to be equal to the document ID. Once adding this post, we're also updating the user interface right here.

And now let's test to update a value. So let's say "updated value" for this field. I'm going to update. We're having "updated message" right here. So at the moment we are hard coding this "updated message" right here. And now of course I could use a state to get the value for this input field right here and store it inside of a state. So let's do this one. But there's also going to be a problem with that. But let me first show you what the problem is. So you really understand we're having:

```jsx
const [updatedMessage, setUpdatedMessage] = useState("");
```

We're going to initialize with an empty string like so. And now for this input field we say that our `value` is going to be equal to `updatedMessage` and `onChange` is going to get this `event`:

```jsx
<input
    type="text"
    placeholder="Update value"
    value={updatedMessage}
    onChange={(e) => setUpdatedMessage(e.target.value)}
/>
```

But this is just normal state handling at this point. But if I'm now going to write something into this field, you can see that every single field right here changed. And why is that? We're just rendering this input inside of this `map` function over and over again. But every single input, so every single update field will be bound to the exact same state right here. So to this `updatedMessage` state. And of course, we now only have one single state for three input fields. And this is going to be a problem.

So how could we solve this? We could solve this problem by creating a component right here that creates one state for every single post. So let's create a new component. Let's make this pretty simple and just create it right here. We're going to say `Input.jsx`:

```jsx
const Input = ({ postId }) => {
    const [updatedMessage, setUpdatedMessage] = useState("");
    const handleUpdate = async (id) => {
        try {
            const postRef = doc(db, "posts", id);
            await updateDoc(postRef, { message: updatedMessage });
        } catch (error) {
            console.error(error);
        }
    };
    return (
        <div>
            <input
                type="text"
                placeholder="Update value"
                value={updatedMessage}
                onChange={(e) => setUpdatedMessage(e.target.value)}
            />
            <button onClick={() => handleUpdate(postId)}>Update</button>
        </div>
    );
};

export default Input;
```

And now we want to use this `Input` right here. So let's import `Input` from `./Input`. We're going to end the statement like so. And now you can see that we're getting a lot of stuff that we do not have at this point. So for example, the `updatedMessage` is missing. So we want to move the state over there to this `Input` component like so. We also need to import `useState`. So now this here seems to work again. And as you can see now every input works separately. But we have a new problem. And a new problem now is that if we take a look at this `App.jsx` that there is no way that we can get our message within this `handleUpdate` function. So what we can just do is we can just take this function, copy it, delete it from the `App.jsx` and move it over to our `Input.jsx` because right here we have access to our `updatedMessage` and we need our `updatedMessage` right here to set the message. So we need to say `message: updatedMessage`. Of course we need to `import { updateDoc, doc } from "firebase/firestore"` as well as `db`. So we need to re-import all of those things within this file.

So now we have this `handleUpdate` method that now also has access to our `updatedMessage` because it's in the same file. But now we're having the next problem. And the problem is that this `onClick` method right here. So this button that will call this method is one level higher. It's essentially in the parent component to this input field. And we defined this `handleUpdate` function within this `Input` field. And obviously we cannot get access to `handleUpdate` right here. So, one thing that you could do is you could just take this button right here and pass it over to this `Input` right here. So, now let's just render this within a `div` for example. And now we paste the button right below.

```jsx
<div key={post.id}>
    <p>{post.message}</p>
    <button onClick={() => handleDelete(post.id)}>Delete</button>
    <Input postId={post.id} />
</div>
```

And as you can see, this right here seems to work. The only problem is that we now do not have `post.id`. But we can fix that by just saying that this `Input` is going to accept a `postId` that is going to be equal to `post.id` like so. Let's save that one. And now we need to accept this `id`. We can destructure our `postId` that we passed via props right here within this `Input` component. And now we're going to pass this `postId` right here as an `id`. And now we can use the same `postId`. So let me show you that this works. Let's change the text of "but this is a new post" to "whoopy wppee update". Let's take a look at Firebase and we're getting "whoopy wy". So this now seems to work. And I also want to make sure that you understand that this here is probably not the cleanest way. So now I just passed everything to this `Input` field. But a probably better way would be to create a subcomponent that for example includes our input and our button. And inside of this subcomponent, which now has the name `Input`, which is obviously also a suboptimal name because it's not really descriptive, you could then render the input component and you could render the button component. So you could create two more components if you wanted to do that and then just define everything right here. So define `handleUpdate` right here and define the state right here and then just keep passing the function for example as well as `updatedMessage` and `setUpdatedMessage` via props to the individual components. So by doing so you could keep splitting your code into separate components which would make everything a little more clean. But I really hope you get the idea.

Let's understand how register, login, and logout works within Firebase. Right now we're having this `App.jsx`. And let's imagine this right here is going to be our homepage. But we only want to allow a user to enter this homepage if the user is logged in. So we also need a page where the user can register and a page where the user can log in. So let's create a `Register.jsx` file. And right here we are just going to export a basic register component that will return a normal `div` for now.

```jsx
export default function Register() {
    return <div>Register</div>;
}
```

Now we can just copy that code and do the same for the `Login.jsx` file. Let's paste that in. And this is going to have the name `Login` and we're going to export `Login` like so. So this is going to be `Login` and this is going to be `Register` like so. Now of course we need to give the user the opportunity to get to the register, login, and homepage by using routes. So instead of our `main.jsx` let's create a router. In order to use the router again we have to use `npm i react-router-dom` if we have not done that yet. To install React Router DOM and implement routing. If you've done this already, then of course you don't have to do this. So now that we've installed React Router DOM, we can create the router which is going to be equal to `createBrowserRouter` from React Router DOM. So we need to import that one right here. This is going to be a function provided by the React Router DOM team. This accepts an array and inside of this array, we can now define all of the routes that we want to provide.

```jsx
const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
    },
    {
        path: "/register",
        element: <Register />,
    },
    {
        path: "/login",
        element: <Login />,
    },
]);
```

So let's say we have a homepage that we can access by using our normal URL. So that's what the `/` essentially says as an `element`. We want to use our `App` like so. Now the second route is going to have the path `/register` which is going to display our `Register` page that we have to import from `./Register.jsx`. And now we should also add the login page by saying `/login`. So this is going to be the path and the `element` is going to be `Login` like so.

So now of course we also need to provide this router. So we need to use the `RouterProvider` like so. This can be a self-closing tag and for the `router` we are going to pass our `router` that we defined right here.

```jsx
ReactDOM.createRoot(document.getElementById("root")).render(
    <RouterProvider router={router} />
);
```

So now if we just load the URL we are displaying the homepage. If we go to `/register` we will get to the register page. And if we go to `/login` we will display the login page.

Now let's create the register page first of all and let's keep this pretty minimalistic because we just want to understand how Firebase works and not how CSS works. So we're going to have an input of type `email`. `name` can be `email`. `id` can be `email`. `placeholder` can be `email`. And now if we want to register within Firebase, we need to use an email and a password at least. But a username would be pretty good if we want to display the username later on. So we can say:

```jsx
<input type="text" name="username" id="username" placeholder="Username" />
<input type="password" name="password" id="password" placeholder="Password" />
```

So let's save that one. And the last thing that is missing is essentially a button to submit this form. So we're going to create a button that says `Register` for example.

```jsx
<button>Register</button>
```

So if we're going to go to `/register` right now, you can see that we are having this minimalistic register form right here. But we also need to give the user the opportunity to enter those values and to keep track of them. So in order to do that, we need a state for every single input field.

```jsx
const [email, setEmail] = useState("");
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");
```

So now we need to connect all of our inputs to those values. So we can say `value={email}`. `value={username}` and for password `value={password}`. Now we need to have this `onChange` function that is going to get the `event` and we're going to set the `password` to `e.target.value` like so.

```jsx
<input
    type="email"
    name="email"
    id="email"
    placeholder="Email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
/>
<input
    type="text"
    name="username"
    id="username"
    placeholder="Username"
    value={username}
    onChange={(e) => setUsername(e.target.value)}
/>
<input
    type="password"
    name="password"
    id="password"
    placeholder="Password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
/>
```

So now we're storing all of those values within our state. Now we also need to handle register. So let's create a function that says `const handleRegister` and that one is going to be equal to this empty function for now. And once we click we want to register the user. So once we click we want to execute this function right here. So within our button we say `onClick={handleRegister}`.

And now to register a user when using Firebase, we want to use authentication. At the moment, we only have Firestore database, but we also want to get Firebase authentication. So, we want to go to this tab right here. Now, we want to get started. And right here, you can add a sign-in method. And we are going to try to sign in our users with an email and a password. You can also sign in with Google, Facebook, play games and so on. So you can use all kind of things and they work very similarly in a way. So let's click email and password and right here we just have to enable this one right here. We can also enable passwordless sign-in but I don't want to do that. So I'm just going to save this one. And it's as easy as that to really activate that one. If you want to add a new provider, you can also do that. So now you could also get another provider. But for me this is fine.

So now if we want to use authentication within Firebase, we of course have to go to our `firebase.js` and we have to create an `auth` object. So again:

```javascript
import { getAuth } from "firebase/auth";

export const auth = getAuth(app);
```

And now we can use `getAuth` right here. We have to pass the `app` object and this will initialize this `auth` object that we always have to use later on when we want to connect to our authentication service. So we're going to export this one so we can use it inside of another file. That's actually all we have to do to really set up `auth` right here. So authentication.

And now creating a user again is something where we call our database. So there can of course always occur an error. So we need to do `try...catch`. If we get an error, we are just going to `console.log` this error. But if we do not get an error, then we want to create a user. And Firebase provides a method right here for us that we can just use. And that one is going to be `createUserWithEmailAndPassword`. And as you can see, we can import that one from `firebase/auth`. So from that package, we need to use opening and closing brackets. And we need to `await` this one because we're calling a database. This of course is asynchronous. So we need to say this is going to be an `async` function.

```javascript
const handleRegister = async () => {
    try {
        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );
        console.log(userCredential);
    } catch (error) {
        console.error(error);
    }
};
```

But as you can see, we did not import that one. So I'm going to import that one:

```javascript
import { createUserWithEmailAndPassword } from "firebase/auth";
```

And now you can see that we need to pass a couple of arguments in there. The first one is our `auth` object. So it can connect to our authentication service. So `auth` is going to be added right here. I also need to import that one. So `import { auth } from "./firebase";`. And now I want to pass my `email` as a second argument and the `password` as you can see as the third argument. So `password` right here. And this function is going to return something. So:

```javascript
const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
);
```

And let me just `console.log(userCredential)` so you really understand what is going on right here. So `console.log(userCredential)`. And once we now click register, we are calling this register function. Creating a user with an email and a password by using email and password. So let's test that one. Let's go to inspect. So we are going to see what is going on. So we're going to enter `easy@gmail.com` for example as an email. Username does not matter at this point. And for the password, let's use `easy` for example. Let's register. So this is the status code 400. So this was a bad request. So probably the password was a little bit too easy. Let's use `Easy123!` instead. I'm going to register. And as you can see, now we have those user credentials. So this time it worked, which we can also see because now we have this user right here within Firebase. So this is going to be the user ID. This is going to be the email and we cannot see the password obviously because Firebase handles all of that for us under the hood. So now we get this response right here that includes our user. So we can also access the user now by going to our register page and saying that we want to log our `userCredential.user` for example. So let's `console.log(userCredential.user)`. Let's try to generate another user. So we're going to press register. And as you can see now we're getting this `user` object which now also includes this user ID. So we can get the ID. So the user ID that we created right here by saying `userCredential.user.uid` for example. And that is something that is really important because we will need that one in a second. And actually all that we really need right now is this user ID.

So right now you can see that we registered all of the users. So we have those users inside of our authentication service. And this is important for logging in and registering. But of course right now we only stored the email and we do not have access to the username for example. And maybe we want to link a lot of data to our user. So maybe a created date, a username, maybe an address, maybe a bicep size and so on. So it doesn't really matter. We can store all of this, but we cannot store all of this inside of our authentication service. So this here is only for authentication. This is for registering the user, logging the user in, logging the user out and always having track of the user. So which user is currently logged in. Is it the user with this ID, with this ID or with this ID for example. So that is the purpose of authentication. If we want to store additional data to our user, we should store it within our database. So right here, maybe inside of a `users` collection, for example. Obviously, the name is up to us, but `users` is pretty common.

So how can we do that? And how can we link our authentication service to our database? If you think about it, I told you about the `setDoc` function previously that allows you to set a specific ID for a document. And now we have this user ID right here. So now we could for example say that we are going to create a user within our database that is for example going to have this exact same user ID. So this document ID could now have the ID of our user for example for the individual user. And by doing so, we would now link the user that we're getting when authenticating because we are getting the user ID. And now we can link our authentication service to our database by linking this user ID that we're getting right here to the document ID that we're storing within our database. And this sounds a little more complicated than it is in reality. So let me show you. All we are really going to do is again we're going to create a `userRef` that is going to be a reference to the place where we are going to store our user. So this is going to be a `doc` because we want to define a specific document where we want to store our user. So a specific location where we want to store our user. We have to import that one from `firebase/firestore` this time because we want to store inside of the database. We also need to import our `db` reference that we previously defined like so. In which collection do we want to store? We want to store inside of our `users` collection. So `users` is going to be the collection name. And now we need to define an ID. An ID that we want to use for our document. So the document name right here. What is the ID? The ID can for example be `userCredential.user.uid` which is going to be this ID that we're getting right here within our authentication service.

```javascript
const userRef = doc(db, "users", userCredential.user.uid);
```

So let's save that one. And now we are going to add a document to this collection by saying `await setDoc(userRef, { email, username })` because this time we want to set the ID because we are defining the specific ID of the document right here. And as I already mentioned previously, you use `addDoc` if you want Firebase to set the ID automatically. So automatically generate the ID and you want to use `setDoc` if you want to define the ID yourself. And in this case we want to define the ID ourselves because we want to link authentication to our database. And all we really have to do right now is use the `userRef` right here to reference the location where we want to store the data. And we need to add the data right here. What kind of data do we probably want to store? Maybe our `email`. So `email` is going to be to this `email` state that we have right here. And again, if key and value are the same, we can only use the key. And we also want to store the `username`. And now we could for example also store `createdAt` which is up to us of course. And Firebase gives us the `serverTimestamp()` method right here from `firebase/firestore` that we can import to just automatically generate a timestamp for the time of creation.

```javascript
import { serverTimestamp } from "firebase/firestore";

await setDoc(userRef, {
    email,
    username,
    createdAt: serverTimestamp(),
});
```

And let's see whether this right here works. So I'm again going to use `easy3@gmail.com`. Username is going to be `easy3` and password. Now let's register. So now we have `easy3@gmail.com` right here. So this worked. And inside of our Firestore database, let's go to `users`. We also have the second user right here. And you can see we have the `creationDate`, we have our `email`, and we have our `username`. And if you think about the document name that we have right here, just remember the first letters. Let's go to authentication. And as you can see, this here is the exact same document name that we have right here for our user UID.

And now, of course, after registration, you could say that you want to navigate to a different page. So I could use the `useNavigate` hook right here.

```jsx
const navigate = useNavigate();
```

And now we can just use this function right here after we set our document and we can say we want to navigate to `/` for example so to our homepage.

```javascript
navigate("/");
```

So let's try that again let's create a new user with a random password and a random username let's press register and as you can see we're getting redirected to our homepage so this seems to work.

Now if we're on the homepage, of course, we also always want to track the authentication status. So, we want to check whether a user is currently logged in or not. And we have a pretty simple function for that inside of Firebase. So, let me show you that one as well.

First of all, where do we need our user? Where do we want to have access to our user? Do we only need access inside of our login page? Only inside of our register page? Only inside of our homepage? So, `App.jsx`. To be fair, in most apps, you will need access within your entire project because, for example, some routes are protected. So, you only want to have access to the register and login page, for example, if you are not currently logged in because otherwise it would not really make sense. And you only want to have access to the homepage if you are currently logged in. So, depending on your login status, you want to have access to certain pages and prevent access to other pages. So, we want to enable access to our user within the entire app. And we can do that by using the `Context` API again and providing this context within the entire app.

So let's first of all create an `AuthContext.jsx`. We are first going to create this context.

```jsx
import { createContext } from "react";

export const AuthContext = createContext();
```

And now of course we also need to provide this context. So we need to create a component that will act as a provider.

```jsx
export const AuthProvider = ({ children }) => {
    return <AuthContext.Provider value={null}>{children}</AuthContext.Provider>;
};
```

We're going to export this `AuthProvider` as a default export. We're going to return something. What are we going to return? We're going to return the `AuthContext.Provider` like so. Instead of this provider, we are just going to render our `children` which we have to accept when creating this component like so. So let's save that one. And now our provider expects the `value` property where we have to pass a value. So we're first of all switching to JavaScript syntax. And instead of this `value`, we can now pretty much pass anything. But it might make sense to pass an object. So this object right here can for example have things like `username` and then we can just pass the `username` in here. But for now, let's keep this empty because we're not having anything at this point.

So to get something, it might make sense to call our database and check whether the user is currently logged in. And that is something that Firebase makes super super easy for us. We can just use `useEffect` right here. When first loading this `AuthProvider`, we are calling this `useEffect` hook. This `useEffect` hook should check whether or should add a listener to our document to check whether the user is currently logged in or not. And this listener now will always update the user status once the user status changes. And we're just going to pass a callback function right here. We're going to have an empty dependencies array for now.

```jsx
useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        // handle user state
    });
    return unsubscribe;
}, []);
```

And let's say we want to have `const unsubscribe` so this one is going to be our auth listener. So this just going to be a variable that will hold the value. And this one is going to be equal to a Firebase function. And this Firebase function is going to return the listener to us. What is the name of this function? It's `onAuthStateChanged`. And as you can see, we can import that one from `firebase/auth`. So we are importing that one. This one is going to return a listener. And as you can see, this one expects a couple of arguments as well. The first one is again our `auth` object that allows us to connect to our authentication service. And right here as a second argument, you can see that we're getting the `nextOrObserver`. And this right here gives us the current user. So the logged-in user if the user is currently logged in. So we can just say give me the `currentUser`. This name can be anything you like, but it's always going to store the current user. If the current user is there, we're going to pass a callback function right here. And for now, let's just `console.log(currentUser)` like so.

And for now, let's just use this `AuthProvider` and wrap our entire app with the `AuthProvider`. So, instead of our `main.jsx`, we're going to wrap the entire `RouterProvider`, which includes all of our routes, with our `AuthProvider`. Like so.

```jsx
ReactDOM.createRoot(document.getElementById("root")).render(
    <AuthProvider>
        <RouterProvider router={router} />
    </AuthProvider>
);
```

So the entire app gets access to the `AuthProvider`. Let's save that one. Let's inspect. Go to console. And as you can see, we're getting this `user` object. And this one also has this `uid` for example of the current user that is currently logged in.

So now we can for example check if we have a current user. If we have a current user then we want to do something else we want to do something else. So maybe it might make sense to provide the user data for the entire app if the user is currently logged in and otherwise the user is going to be `null`. So we can check whether the user is `null` in every other route. So in every other component of the app if we need to if the user is `null` then the user is obviously not logged in. If there exists a user object then the user is logged in.

```jsx
const [user, setUser] = useState(null);
```

And again by default this is going to be `null`. So if the user is not logged in currently the `user` variable will be `null`. If the user is logged in though:

```jsx
onAuthStateChanged(auth, (currentUser) => {
    setUser(currentUser);
});
```

And now we can use this user ID as you can see that we're getting from our authentication service. So from this service right here to fetch all of the data that we stored inside of our `users` collection for the user. So we can just get all of this data right here. Why is that possible? Because the document name as you can see right here is equal to the user ID that we stored. And that is the benefit of using the UID from our authentication service as a document ID within our database.

So now let's fetch the document and all of the data that corresponds to this user ID of the user who's currently logged in. So we're going to say:

```javascript
const fetchUserData = async (uid) => {
    const userRef = doc(db, "users", uid);
    const userDoc = await getDoc(userRef);
    if (userDoc.exists()) {
        setUser({ id: uid, ...userDoc.data() });
    } else {
        setUser(null);
    }
};
```

What kind of document do we want? We need to define a reference right here. So we're going to say `const userRef` is going to be equal to a `doc`. This `doc` is inside of our database. So we need to say `db` right here. `path` is going to be equal to `users` because this document is inside of our `users` collection and document name as mentioned is equal to our user ID that we're getting from Firebase authentication. So equal to this one now as you can see we're already getting this warning right here. The reason for this is that this is an `async` function because we're awaiting the document fetch. So we need to use `async` right here. And now I need to pass the `userRef` to this `getDoc` call right here.

```javascript
const fetchUserData = async (uid) => {
    const userRef = doc(db, "users", uid);
    const userDoc = await getDoc(userRef);
    if (userDoc.exists()) {
        setUser({ id: uid, ...userDoc.data() });
    } else {
        setUser(null);
    }
};
```

So let's save that one. And now we can just `console.log(userDoc)` for now like so. So let's check that one in here. Let me reload. And you can see that we are getting this document snapshot right here that includes our current user. How can we get the data right now? We can get the data by using `userDoc.data()`. So calling this method right here on the `userDoc` object. And now you can see that we're getting this data for the current user: `email`, `username`, and `createdAt` field right here. Now is there also a way to get the ID somehow and obviously there is we can just pass this one here as an object. We can destructure the properties that we get and we can add the `id` right here by saying `userDoc.id` for example or we can also just access `currentUser.uid` that doesn't really matter because that is the exact same.

So now you can see that we're getting the `id` right here as well as `username`, `email`, and `createdAt` field. And now we can just pass this user data to this `value` property right here after we set our user state. So now instead of `console.log`ging this, we can just set our `user` to this user object right here. And now we can just pass this `user` right here as a value to the rest of our app. And now our entire app should have access to this `user` right here that we pass as a `value` to this provider.

```jsx
return (
    <AuthContext.Provider value={user}>
        {children}
    </AuthContext.Provider>
);
```

Now let me for example try to get within our `App` our user. So now let's say I want to render the username within this div. So I can get access to the user by saying:

```jsx
import { useContext } from "react";
import { AuthContext } from "./AuthContext";

const user = useContext(AuthContext);
```

Which kind of context do I want to access? I want to access the `AuthContext` because that is the context that we exported right here. And now I'm just going to access `user.email` for example. So we're displaying the email.

```jsx
<div>{user?.email}</div>
```

And let me also `console.log(user)` right here. So you really see that this is the exact same object like so. And as you can see, we're getting this right here. So this is the object that we're logging. And right here we are having our email as you can see.

So now it would be pretty easy to just obviously output our email for example, output our username and so on. So all of this is now pretty possible and pretty simple as well.

But as you can see at this point, even though we are currently logged in, we can access our `/register` page, which of course does not really make too much sense because it should not be possible to access the register page if the user is currently logged in. So we could create a protected route. So let's say `PublicRoute.jsx`. Why `PublicRoute`? Because this here is going to be a public route that every user that is not logged in can access. So it's essentially public.

```jsx
export default function PublicRoute({ children }) {
    const user = useContext(AuthContext);
    const navigate = useNavigate();

    if (user) {
        navigate("/");
        return null;
    }

    return children;
}
```

And inside of this `PublicRoute`, we now need access to this authentication status. So whether the user is logged in or not, we can again get access by accessing the context. So our `user` which is equal to `useContext(AuthContext)`. And now we're just going to return a `div` right here for example. Doesn't really matter. And inside of this div we're just going to return the `children`. And you will understand this in a second. Right here we're going to extract `children` as a prop. So right here we're getting `children`. And inside of this `div`, we're just going to render the `children`. So this right now would just act as a wrapper though. So this is not really too useful. In our case, we want to display the `children` if the user is not logged in. So our register or login page for example should be displayed right here if the user is not logged in. If the user is logged in though then we want to redirect to the homepage for example. How can we do that? This is actually pretty simple. We can switch to JavaScript syntax. We can check whether the `user` exists. If we have a `user` then we want to redirect the user immediately and we can use the `useNavigate` hook right here from `react-router-dom` to immediately redirect the user if the `user` exists.

```jsx
const navigate = useNavigate();

if (user) {
    navigate("/");
    return null;
}

return children;
```

And now let's use this `PublicRoute` within our router. So this is how this works. We're just going to wrap this register route within our `PublicRoute` like so.

```jsx
{
    path: "/register",
    element: (
        <PublicRoute>
            <Register />
        </PublicRoute>
    ),
}
```

And as you can see now if we have a `user` then we're going to redirect. If we do not have a `user`, then we're going to render the `children`. The `children` in this case is this register route. And now if we're going to try to access `/register`, you can see that we're immediately getting redirected to this page right here.

Now let's also create a protected route. So `ProtectedRoute.jsx`:

```jsx
export default function ProtectedRoute({ children }) {
    const user = useContext(AuthContext);
    const navigate = useNavigate();

    if (!user) {
        navigate("/register");
        return null;
    }

    return children;
}
```

Again we're getting the `user`. So `const user` is going to be equal to `useContext(AuthContext)`. We're going to return a `div`. Instead of this `div` we again switch to JavaScript syntax. We're checking whether we have a `user`. If in this case we have a `user` then everything is fine. Then we should just render the `children`. So we have to accept `children` as a prop right here. And we have to return `children` right here. If we have a `user` otherwise we again going to use `navigate` to redirect the user once he loads this component like so and we're going to go to `/register` for example.

```jsx
if (!user) {
    navigate("/register");
    return null;
}
```

You can first of all see that we're getting this error so let's fix this error right now within our `App.jsx`. The reason we're getting this error is because the user initially does not exist. So we first need to say that you should only access this email if the user exists. Like so. So now this error should be gone. And as you can see it is.

But now we should also use the `ProtectedRoute` within our `main.jsx` because that is something that I did not do yet. So `App` will be within the `ProtectedRoute` like so.

```jsx
{
    path: "/",
    element: (
        <ProtectedRoute>
            <App />
        </ProtectedRoute>
    ),
}
```

And also our login page should be within our `PublicRoute` like so.

```jsx
{
    path: "/login",
    element: (
        <PublicRoute>
            <Login />
        </PublicRoute>
    ),
}
```

So now everything should work. If we're going to access this page, it works because our user is currently logged in. If we go to our register page, it works because our user is currently logged in. If we go to our login page, it works because our user is currently logged in.

Now let's also create a button to log the user out. So within our `App.jsx`, let's create a button that says "Log Out" and `onClick` we want to execute `handleLogout` for example. And logging out is really really simple within Firebase. We're just going to define a function:

```jsx
const handleLogout = async () => {
    try {
        await signOut(auth);
    } catch (error) {
        console.error(error);
    }
};
```

We have to import that one from `firebase/auth` like so. As you can see, this only needs the `auth` instance. So, we just have to pass `auth` right here. And now, this here needs to be `async`, of course, because we have to `await` the `signOut`.

Let's save that one. Let me log out. And as you can see, we're getting redirected to the register page. If I'm now trying to get access to the homepage, so by using this route, you can see we're immediately getting redirected to the register page because that has been the functionality that we implemented within our `ProtectedRoute` right here. So, we're redirecting to `/register` if the user does not exist.

And of course, you can again have this within the `try...catch` block like so. And we're going to log the error.

Now, let's access our login page. And now, let's also implement login. So, within our login page, we pretty much have to do the same we did within our register page. So, we just need an input of type `email` like so. Name is going to be `email`. `email` placeholder. Now we also need a password. Name is `password`. ID is `password`. Placeholder is `password`. And that's actually enough. We don't need a username. The username is already defined within our database.

Now let's have a button that says `Login` for example. And we need to create a state.

```jsx
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
```

Now the `value` for email is going to be `email` on change `e` goes to `setEmail(e.target.value)`. And for our password, our `value` is equal to our `password`. And on change we're getting this event `setPassword(e.target.value)`. So now those listeners right here should work. We should get those values. And now all we need to do is we need to call a function `onClick`. So when clicking this login button and this function is going to have the name `handleLogin` we need to define this function of course.

```jsx
const handleLogin = async () => {
    try {
        await signInWithEmailAndPassword(auth, email, password);
        navigate("/");
    } catch (error) {
        console.error(error);
    }
};
```

So this should be asynchronous. Let's immediately create the `try...catch` block because I think you saw this pretty often right now. So this should be pretty intuitive. And now we just need to `await signInWithEmailAndPassword`. So we need to import that one from `firebase/auth`. We're going to pass our `auth` object right here that we need to import as well as our `email` and our `password`.

Let me first of all create a user that I can actually remember. So let's go to register. `bestone@gmail.com`. `bestone`. `Bestone123!`. So, I hope I can remember that one. Let's register. We're getting redirected. Let's log out. Works. Let's go to `/login`. Let's use `bestone@gmail.com`. `Bestone123!` as a password. Let's log in. We're getting redirected to this page. So, the login works as well.

One thing that we should do in the end is unmounting this listener. And this right here is just best practice. And you can unmount the listener by saying `return` followed by the name of the listener. In our case, it's `unsubscribe`. But you will see pretty often that this right here has the name `unsubscribe` like so. And then you're just going to `return unsubscribe`.

```javascript
useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        // handle user
    });
    return unsubscribe;
}, []);
```

So what does this line right here say? By default, you only need one single listener because one single listener will be enough to listen to all of the changes. If you don't unsubscribe from this listener, every time this component will get rerendered, we are going to create another listener. So we're going to start with one listener. Then we're going to create a second one, a third one, a fourth one, and so on. Even though we only need a single listener because a single listener again is enough to listen to all of the changes. And in this case, it might not make too much sense because the `AuthProvider` wraps our entire app. So the `AuthProvider` component will only be rendered once when we load the app. But if you think about a profile page, for example, and you for example have the listener on a profile page, then you would create a new listener every time you go to the profiles page. And that of course is suboptimal. So it's always best practice to unmount listener when you use `useEffect`.
