# By Fireship

## Firebase in 100 Seconds

Firebase is a suite of tools for building apps and managing infrastructure on top of Google Cloud Platform. It was founded by James Tamplin and Andrew Lee in 2011 after they discovered that developers were using their chat software to manage non-chat application data. This inspired them to create a real-time database, a JSON database that automatically stays in sync with your front-end application. It was later expanded to support user authentication and website hosting to act as a complete backend as a service.

In 2014, it was acquired by Google, where it was further expanded with serverless computing via Cloud Functions, push notifications via Cloud Messaging, and other Google services like Analytics and AdMob. In 2017, Google acquired Fabric from Twitter and also launched a new document database called Firestore to support a wider range of applications.

Most importantly, though, Firebase provides software development kits for virtually every platform to manage and scale this infrastructure with little to no back-end code.

To build a full-stack application right now, create a free Firebase project, then open up some code for your favorite front-end platform. Install the Firebase SDK, then connect it to the cloud with your project credentials. Once initialized, you can start interacting with your backend resources.

First, we might want to know if the user is logged in or not. We can listen to the current user with the `onAuthStateChanged` function. The user will be `null` at first, but we can log them in with their Google account using the `signInWithPopup` function.

```javascript
import { getAuth, onAuthStateChanged, signInWithPopup, GoogleAuthProvider } from "firebase/auth";

const auth = getAuth();

onAuthStateChanged(auth, (user) => {
    if (user) {
        console.log('User is logged in:', user.displayName);
    } else {
        console.log('User is logged out');
    }
});

const provider = new GoogleAuthProvider();
signInWithPopup(auth, provider).then((result) => {
    console.log('Signed in:', result.user.displayName);
});
```

Now that we have a user logged in, we might want to store something in a database. We can make a reference to a document in Firestore, then write JSON data to it while making a reference to the current user's user ID.

```javascript
import { getFirestore, doc, setDoc } from "firebase/firestore";

const db = getFirestore();
const user = auth.currentUser;

if (user) {
    await setDoc(doc(db, "users", user.uid), {
        name: user.displayName,
        email: user.email,
        createdAt: new Date()
    });
}
```

But the amazing thing is that we can listen to updates to that data in real time by simply referencing the document using the `onSnapshot` function. Anytime the data changes on the server, it'll be reflected in the UI with zero latency thanks to optimistic updates out of the box.

```javascript
import { doc, onSnapshot } from "firebase/firestore";

const docRef = doc(db, "users", user.uid);
onSnapshot(docRef, (docSnap) => {
    if (docSnap.exists()) {
        console.log('Data updated in real-time:', docSnap.data());
    }
});
```

But that doesn't seem very secure. How do we control who has access to the database? Firestore security rules allow you to define access control logic in a simple, readable format with Common Expression Language. You can do almost everything from the front end, but when you do need to run server-side code, Firebase Cloud Functions provides a tightly integrated serverless backend. Not only does it allow you to create HTTP endpoints, but functions can also be triggered in the background based on events that happen in your project, like writes to the database, user authentication events, file uploads, and many others.

When developing locally, Firebase has an emulator suite to run and test your code in a mock environment. When it's time to deploy, run the `firebase deploy` command to push your code to the cloud and allocate infrastructure to run it at any scale.

This has been Firebase in 100 Seconds. If you're ready to build a serious app with Firebase, I can think of no better place to learn than Fireship.io, the web app I built with Firebase to teach Firebase. Thanks for watching, and I will see you in the next one.

---

## Firebase Security in 100 Seconds

Firebase security: when you build a Firebase app, you can perform user authentication and work with your database entirely from your front-end code. But how is this possible? If our database is exposed on the client, wouldn't that mean that any hacker could then read or write private user data?

The answer is no because your infrastructure is protected by a mechanism known as Firebase Security Rules, which can be applied to real-time database, Cloud Storage, and Firestore.

In a traditional web application, you have a server. On that server, you implement security logic that uses either tokens or cookies to verify that a user making a request is authorized to do so. Firebase rules achieve the same thing but without the need to write, maintain, and deploy server-side code. Instead, you create a policy to define who has access to what in your database using a very easy-to-learn language called Common Expression Language.

Whenever a user makes a request to read or write to your database, that request is routed through this policy. Every operation is denied by default. When a request comes in, it will look for the first rule to allow it. Once allowed, Firebase can then securely read or write to your database.

You can write rules from the Firebase console or your IDE. In the console, you can time travel back to any previous rules you've used in the past, or use the playground to send a mock request to your database. In production, you can analyze exactly how your rules are being executed.

To enforce a rule, we start by matching a path in the database, which can be as broad as the entire database or as granular as a single document. A single document can be matched with a collection followed by a document ID. If we want anybody to read and write to this document, we can say `allow read, write;`. But that's not very secure.

Let's make sure a user is logged into our app to view the document, which we can do by writing conditional logic. We allow the operation if the `request.auth` object does not equal `null`.

```txt
allow read: if request.auth != null;
```

When it comes to writes, we can make sure only the user that owns the document can write to it by checking the `request.auth.uid`.

```txt
match /users/{userId} {
    allow read, write: if request.auth != null && request.auth.uid == userId;
}
```

In most cases, though, you'll want your rules to apply to an entire collection. If we wrap the document ID in braces, the rule now applies to any document in that collection, and we can use the document ID as a variable in our logic.

```javascript
rules_version = '2';
service cloud.firestore {
    match /databases/{database}/documents {
        match /users/{userId} {
            allow read: if request.auth != null;
            allow write: if request.auth.uid == userId;
        }
        
        match /posts/{postId} {
            allow read: if request.auth != null;
            allow create: if request.auth != null;
            allow update, delete: if request.auth.uid == resource.data.authorId;
        }
        
        match /public/{document} {
            allow read: if true;
        }
    }
}
```

And now we have a Firebase app that's 100% secure without any vulnerabilities whatsoever. But there's a lot more to learn. Consider becoming a pro member at Fireship.io to get access to the new Firebase Security Master Course, where you'll learn all kinds of advanced techniques for real-world applications. Thanks for watching, and I will see you in the next one.

---

## Firebase - Ultimate Beginner's Guide

Today I want to do something I've never done on the channel and that's a basic level video for Firebase. Over the past year, I've created close to a hundred videos covering intermediate to advanced level concepts, but I've never really talked about why I use Firebase and why I think it's an excellent platform for building apps. I'm going to take you through all the main features using nothing but JavaScript, and you don't really need to have any coding experience to follow along with this video.

If you're new here, make sure to LIKE and subscribe and follow along with the code on AngularFirebase.com.

I originally started in web development when Ruby on Rails was powering things like Twitter and Airbnb. At the time, it seemed like magic because it made the backend so much easier to develop. But Firebase takes this to a whole new level by completely abstracting away the backend.

Firebase doesn't pay me to say these things. I use it for my clients for three main reasons:

1. **The developer experience**: It's well documented, easy to use, and the team has a really good culture of listening to developer feedback.
2. **Minimization of cost**: Firebase is free for all of your small experimental projects and then scales up in a linear way based on your user growth and design choices. I really dislike platforms that get you in on a free tier and then start charging you $500 a month once you reach a certain threshold.
3. **Maximization of time**: I want to create the most amount of value in the least amount of time, and I think Firebase facilitates that really well.

To follow along, you just need an editor like VS Code and Node.js installed on your local system. After that, you can go to Firebase and create a new project. A project is just a container for resources on Google Cloud Platform, such as your database, file storage, web hosting, and things like that. You can manage all of your app resources from the Firebase admin console, and your project can span across multiple platforms. Firebase provides software developer kits for the web, iOS, Android, Unity, and several others.

Your project is identified by the credentials that you see here, and they can integrate seamlessly with other APIs on Google Cloud Platform. So if you want to implement something like Cloud Vision or Google Maps, you can do that with the click of a button.

Now that we have our project created, we're going to install the Firebase command-line tools by running `npm install -g firebase-tools` to install it globally.

```bash
npm install -g firebase-tools
firebase --version
```

Now I want to show you how quick and easy it is to create and deploy a project from the command line. I've opened up an empty folder in VS Code and then I'm pulling up the terminal window and running `firebase init hosting`.

```bash
firebase init hosting
```

That's going to create a few files for us. The first one is `firebase.json`, which holds all of our hosting rules, and then that `.firebaserc` file is just a script to identify our project. The `public` folder with `index.html` is our actual app. What it's doing is importing the Firebase web SDK in the head of the document, and you can import these one by one. So if you only need the database, you don't have to import all the other modules as well. That can be a big help with your page load performance. Then you'll notice all these script tags have `defer` on them. That just tells a web browser not to execute the script until the page is finished loading.

From there, if we go down to the body of the document, we have another script tag which is going to have all the actual Firebase SDK resources initialized and available to us. We're going to replace the script with our own basic JavaScript app, but for now let's go ahead and serve our app locally by running `firebase serve`.

```bash
firebase serve
```

This is going to spin up a web server locally on port 5000. We can just paste that into a browser and start testing our app locally. You should see this default app which is just the content directly in that `index.html` file. We can take this a step further and deploy our app to a live hosted URL that's accessible on the Internet. All we have to do is run `firebase deploy`.

```bash
firebase deploy
```

That will give us back a URL and now we can view our app live on the Internet. This is actually a lot more powerful than it seems on the surface because the app is deployed with an SSL certificate, so we immediately have support for HTTPS in the URL. In addition, it uses Google's content delivery network, which will cache and serve all of your static resources in a highly performant way.

Now that we know how to deploy our app, let's go back into the `index.html` and delete all the boilerplate code except for the main imports in the head of the document. Then down in the body, I'm going to point our script tag to a new file called `app.js`, that's where we're going to write all actual code. Then we can create that file from the command line by running `touch public/app.js`.

```bash
touch public/app.js
```

The next thing I'm going to do is bring up the browser window side by side and run `firebase serve` so we can check out the changes that we make.

Now I want to show you how you can use Firebase to manage your user authentication. In the past, user authorization was difficult, but with Firebase we can do it in a few lines of code. I just have a simple HTML button here that will fire this `googleLogin` function when clicked.

```html
<button onclick="googleLogin()">Login with Google</button>
```

Then inside of `app.js`, we want to make sure to run our code after the document content has loaded because Firebase won't be available until after that point. Once the content has loaded, we can access the Firebase resources under this `firebase` namespace. For example, if we call `firebase.app()` and then `console.log` it, it should give us an object with all of our Firebase credentials and other things attached to that object. You don't have to do that, but if you want to make sure that Firebase is available, that's one way to find out.

Before we can actually log in, we need to go into the Firebase console under Authentication and enable the methods that we want to use. So in this case, we want to use Google as the OAuth provider, but we could also do things like email/password, anonymous, Twitter, Facebook, GitHub, etc.

From there, let's write a function that will log the user in. The first thing we need to do is to find that provider that we want to use, which in this case would be the `firebase.auth.GoogleAuthProvider`. From there, we can reference the Firebase auth library and call `signInWithPopup`, passing that provider as an argument. That's literally all the code that it takes to login the user with Google.

```javascript
function googleLogin() {
    const provider = new firebase.auth.GoogleAuthProvider();
    firebase.auth().signInWithPopup(provider)
        .then((result) => {
            const user = result.user;
            document.getElementById('user-name').textContent = user.displayName;
            console.log('User object:', user);
        })
        .catch((error) => {
            console.error('Login error:', error);
        });
}
```

This operation happens asynchronously, which means it returns a promise. Whenever we have a promise, we can attach `.then()` to it, which will give us the user once that promise resolves. So we're saying sign in with popup, then when we have a user, let's set that user as a variable, then we can write their display name to the DOM, and we'll also `console.log` the user object. All of the user information will come from the actual Google account.

If we go ahead and click on the Login with Google button, it's going to bring up a pop-up window where the user will log in to their actual Google account, then it's going to execute any code inside of that `.then()` block.

Firebase uses JSON Web Tokens for authentication, which means there's an encrypted token on the browser now that identifies this user. If you want to see that token, you can just go into the browser and type in `localStorage` and you can see the current user session there. JSON Web Tokens are much easier to work with compared to cookies, especially for JavaScript applications like Angular and React.

If we go back into the Firebase console now, you'll see that our user is created in the Firebase Authentication tab. We can use this to disable accounts, update email templates if you're using email/password auth, perform text message verification, and abuse some basic analytics. So that wraps up user auth.

Now let's move into the cornerstone of Firebase, which is its database. As of October 2017, we have two different database options, both of them being NoSQL databases: Real-time Database and Cloud Firestore. You can use both of them together, but more often than not you're going to choose between one or the other.

The best way to do that in my opinion is to analyze the pricing. For the Real-time Database, you're charged $5 per gigabyte stored and $1 per gigabyte downloaded. For Firestore, on the other hand, you're charged 18 cents per gigabyte stored, but you're also charged for each individual document read and write operation. What that boils down to is that if you have a really simple data set that is read frequently, you would use the Real-time Database. But for a larger, more complex relational data set, you'd want to use Cloud Firestore. In the majority of cases, I find that Cloud Firestore ends up being the better choice, so that's where we're going to start.

Enable the database and start it in test mode, which is going to disable any security rules. Then the actual database itself is structured as collections of documents. It follows a pattern similar to MongoDB, which is the most widely adopted NoSQL database in the world.

The first thing we'll do is create a collection, which is just a container for documents, and then we'll add our first document to it. Every document has a unique ID, which you can create yourself or you can have it automatically generated. In this case, I'm going to create myself and call it "first_post". Then the actual data that we consume from our app will be set as fields on this document. The structure is similar to a JavaScript object.

We can then use these fields to pull a subset of documents from a collection based on whatever condition we want to pass to it. One of the coolest things about Firebase is that your user authentication system is directly tied to your database. Under the Rules tab, you can write expressive statements that define the backend security logic for your app. For example, if you had a certain set of documents that only a logged-in user should see, you'd be able to do that here with a single line of code. It's beyond the scope of this video, but needless to say it's a very important part of building a fully secured app.

The last thing Firestore can do is build indices. By default, you'll have an index for every field on a given document, but if you want to query by multiple fields, you may need to create your own custom index.

Now getting back to our front-end app, I'm going to replace the Firebase database import with Firestore, and the first thing I want to do is just retrieve and read that document that we created in the database console. So first, we make a reference to Firestore as a variable named `db`. Then we make a reference to the collection by calling `db.collection('posts')`, and then we reference the specific document ID which I gave a custom ID of "first_post". At this point, we have a reference to the document and we could use that reference to retrieve it, listen to it in real time, or update and delete it.

What we want to do right now is just retrieve it and be done with it. So to retrieve it, we just call `get()`, which is an asynchronous operation that returns a promise that resolves with the actual document data that we saved in Firestore. So I'll set the data as a variable and I'll write the title and timestamp to the browser window.

```javascript
const db = firebase.firestore();
const docRef = db.collection('posts').doc('first_post');

docRef.get().then((doc) => {
    if (doc.exists) {
        const data = doc.data();
        document.getElementById('post-title').textContent = data.title;
        document.getElementById('post-time').textContent = data.timestamp;
    }
});
```

Now if we refresh the page, we should see that document information printed to the screen. So that's pretty cool, but one of the major benefits of Firebase is that we can listen to data changes in real time. If you have some data that's shared between multiple users and that data changes somewhere, all of your users are going to be notified at that exact moment of the change. That would be an extremely difficult feature to build from scratch, but we can do it with a few modifications to the code we just wrote.

So instead of calling `get()`, we're going to replace that with `onSnapshot()`. Instead of returning a promise, this is going to return a real-time stream that we can listen to with a callback function. So we can get rid of `.then()` and we'll just copy and paste all of our previous code inside of this callback function. Every time the document changes, it's going to emit a new document to this function and we can handle it accordingly.

```javascript
docRef.onSnapshot((doc) => {
    if (doc.exists) {
        const data = doc.data();
        document.getElementById('post-title').textContent = data.title;
        document.getElementById('post-time').textContent = data.timestamp;
    }
});
```

If your app does anything that's real-time in nature, this is going to be one of the most powerful aspects of Firebase for you.

In addition to reading documents, we can also update documents from our client-side code. What I'm going to do here is set up a form input and every time this input changes, it's going to run an update to Firestore. So we'll set up a function called `updatePost` and then we'll make a reference to the document just like we did before, but this time we'll call `update()` and pass it the information that the user had typed into the form.

```javascript
function updatePost(newTitle) {
    docRef.update({
        title: newTitle,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
}
```

When data is updated from your app, Firestore does something really cool called optimistic updates or latency compensation. If you have a real-time listener on the data like we set up before, it will update the view immediately so your user doesn't have to wait for a server to respond, which might take a second or two and potentially hurt the user experience.

In most cases, though, we're probably not going to be reading a single document but trying to query a collection of documents. To show you that, I'm creating a collection of products where every product has a price and a name. One of the major benefits of Firestore is that you can query multiple documents in a very expressive way.

Back in the code, we'll first make a reference to the products collection, and then if we want to get a subset of the documents in that collection, we can call `where()`. `where()` takes three different arguments: first, it's the field that we want to sort by, which in this case is the price; then it takes an operator, which could be equal to, greater than, greater than or equal to, and so on; then the third and final argument is the actual value. So in this case, we want all the products whose price is greater than $10.

Then just like we did with the document read, we can call `get()`, and instead of returning a single document, it's going to return an array of documents. So really the only difference is that we need to loop over these documents to get the data for each one.

```javascript
db.collection('products')
    .where('price', '>', 10)
    .get()
    .then((querySnapshot) => {
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            console.log(`${data.name}: $${data.price}`);
        });
    });
```

For each document in the array, I'm writing that name and price to the screen. So we have our wrench and our chainsaw, which are both over $10. If we change the operator to greater than or equal to $10, then the query will also include products that are equal to $10. If we want to check for just equality, we can change the operator to equals and then it's only going to return the hammer.

In addition to the `where()` method, we can also use `orderBy()` to return documents in a specific order. If we want to retrieve all of our products ordered from highest price to lowest price, then we can say `orderBy('price', 'desc')` and we'll get our products back in that order. And we can also limit the number of documents that are returned, which is really important when you're working with a large collection. Simply chain the `limit()` method to any query and that will cap the number of documents that come back in the array.

```javascript
db.collection('products')
    .where('price', '>', 10)
    .orderBy('price', 'desc')
    .limit(5)
    .get()
    .then((querySnapshot) => {
        // handle results
    });
```

That wraps up the database section. Now we're ready to get started with Firebase Storage. Storage is just a cloud storage bucket that is also tied to your Firebase project. This is where you might put user-generated content like uploaded images, videos, and things like that.

The first thing we want to do is go into the Rules section and currently it's set up to only allow authenticated users to upload files, but we want to change that. For now, we're just going to let anybody upload files to our storage bucket.

Back in the `index.html` in our front-end app, I'm setting up a form input that is set to type `file`, then on the change event we're going to run a function called `uploadFile` and pass it `this.files` as the argument. I am also going to display an image tag that currently doesn't have a source, but we'll set its source asynchronously after the upload is complete.

```html
<input type="file" onchange="uploadFile(this.files)" />
<img id="uploaded-image" />
```

And the JavaScript will make a reference to the storage library in a similar way that we did with the database. We will reference a path in that storage bucket, but in the storage bucket we do that by calling `child()`. In this case, we'll just pass it a static image name of "horse.jpeg". With this reference, we can either upload a file or download an existing file URL.

Our form input is going to return a file list, so we'll just take the first item of that list with `item(0)`, and then to upload the file, all we have to do is call `ref.put(file)`. We can run code when the upload is complete by chaining `.then()` to it. It's going to return some data about the upload itself, including the snapshot download URL. What we want to do in this case is take that URL and then apply it to the source of that image tag that we set in the HTML.

```javascript
function uploadFile(files) {
    const file = files.item(0);
    const storageRef = firebase.storage().ref();
    const fileRef = storageRef.child('images/horse.jpeg');
    
    fileRef.put(file).then((snapshot) => {
        return snapshot.ref.getDownloadURL();
    }).then((downloadURL) => {
        document.getElementById('uploaded-image').src = downloadURL;
    });
}
```

If we go ahead and choose a file, it's going to start the upload and then you'll see it updated in the document after a couple seconds. If we jump back to the Firebase console, we can also see the image in the storage bucket there as well.

That was super easy and now we can get on to my favorite part of Firebase, which is Cloud Functions. Cloud Functions can be thought of as your own Node.js server that runs on demand. So instead of having one giant monolithic framework that handles all of your back-end code, you write microservices that perform a specific function. Anything that you can do in Node.js, you can do in a function. You can install any NPM packages you want into your functions environment, and the Node.js ecosystem is huge, so that opens the door for a lot of creativity.

We can initialize functions in our project by running `firebase init functions`.

```bash
firebase init functions
```

That's going to create a new directory called `functions` which isolates all of our back-end code. You can trigger functions in a variety of ways, but the way we're going to do it is with a Firestore database trigger. What that means is we're going to listen to a specific document, and when a new document is created there, it's going to trigger that function code to run on the back end. What we're going to do in this case is just send a message from the function back to the database. The idea here is to show you how information can be shared between your back-end code and your database.

Inside the `functions` directory, we have a `package.json` which defines all of our third-party NPM dependencies. Then we can define our functions in the `index.js` file. Another unique thing we can do here is use the Firebase Admin SDK. The Admin SDK can only be used in a back-end environment like Cloud Functions, and it will bypass any security rules that you've defined in your Firebase app.

```javascript
const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();

exports.sendMessage = functions.firestore
    .document('products/{productId}')
    .onCreate((snap, context) => {
        const newValue = snap.data();
        const productId = context.params.productId;
        const name = newValue.name;
        
        return admin.firestore()
            .collection('products')
            .doc(productId)
            .update({
                message: `Product "${name}" was created!`
            });
    });
```

The first thing we want to do is say `exports` followed by the name of our function, which in this case is `sendMessage`. Then we'll point this function to Firestore `on` documents in the products collection. The brackets make the product ID a wildcard, so it's going to run this function every time a new document is created. Inside this `onCreate` trigger, we need to return a promise, and it's going to give us access to this event object that has some information about the incoming request. In Firestore, we can get the document ID from the event params, and then we can get the data inside that document from the event data.

In this demo, we're only interested in that name of the actual product. So now the Cloud Function receives some data and it wants to send that data back as an update to the same document. So to do that, we say `admin.firestore()` and then reference that document path. The last thing we'll do is return the actual update operation, which is a promise. In other words, we're returning the update operation from this function and the function will terminate as soon as that promise resolves.

The last thing we need to do is run `firebase deploy --only functions` and that will send our code up to Firebase.

```bash
firebase deploy --only functions
```

You can verify that it was deployed by going to the Functions tab and you should now see that function in there with some basic analytics. Then if you switch over to Firestore and add a document to the products collection, you should see the update run after a second or so of latency.

So that wraps up the main development resources in a Firebase project: authentication, database, storage, hosting, and functions. But when it comes to native mobile apps, there's still a huge number of features that we haven't even looked at. So let's quickly go over some of the highlights there.

The first area is testing and stability. If you're like most developers, you probably don't enjoy writing a lot of tests, but thankfully Firebase has a robo testing tool where you can just upload your app build and it will run a suite of tests that look for issues that commonly cause mobile apps to crash, and you can review the screenshot results of every test.

The next thing is analytics, and there's a ton of analytic tools in Firebase, but the one that really stands out to me is Stream View. It gives you a global geographic representation of your entire user base in real time. Then you might want to use trending data there to send push notifications to your users. Firebase makes it easy to send out push notifications based on user segments, specific topics, or just to a single device. You can also set up A/B testing for your notifications and track the conversion rates of each one that you send.

I'm going to go ahead and wrap up my tour of Firebase there. If this video helped you, please like and subscribe, and if you're serious about building apps with Firebase, check out AngularFirebasePro where you get access to a whole bunch of exclusive resources designed to help you build and ship your app faster. Thanks for watching and I'll see you soon.

---

## 100 Firebase Tips, Tricks, and Screw-ups

Welcome to my top 10 Firebase tips. Welcome to my top 25 Firebase tips. Nope. Welcome to my top 100 Firebase tips! I've been working with Firebase for several years now. I've made plenty of mistakes along the way, but I've also uncovered some secrets that you may not know about, so hopefully this video makes your experience with Firebase 100 times easier.

If you're new here, like and subscribe. And if you're serious about building an app with Firebase, consider becoming a pro member at Fireship.io. You'll get access to full project courses and a free t-shirt if you sign up for life. Or you can get a free t-shirt by leaving the best Firebase tip in the comments below.

The first thing you'll need is a Firebase project. If you're building a serious app, create two Firebase projects: one for development and one for production. This gives you a sandbox for testing and experimenting, and you can keep your customer data pristine in the production project.

In your production project, link Google Analytics. Firebase can automatically set up analytics for iOS, Android, and the web. If you're working with a team, head over to the Settings tab and then go to Users and Permissions. Assign rules based on the principle of least privilege, so team members only have access to the resources that they actually need. From there, head over to the Data Privacy tab and update your contact information to ensure you're in compliance with GDPR.

Now click the button to add a new app to your Firebase project. When you do that, it will give you an object with a bunch of credentials. Don't worry, these are perfectly safe in your front-end code as long as you set up security rules, which we'll look at later.

Upgrade your Firebase plan to Blaze. It's pay-as-you-go, but you still get all the free stuff that you would on the Spark tier. But you still want to stay on top of costs, so head over to the GCP console and set up a budget alert for your project, and monitor your monthly usage from the reports panel. This will tell you exactly which services are costing you the most money.

Make sure to install the Firebase command-line tools globally on your system, and also the Google Cloud SDK.

```bash
npm install -g firebase-tools
gcloud init
```

A Firebase project is actually just a layer on top of a Google Cloud Platform project. Once you've done this, you should have access to the `firebase` command and the `gcloud` command on your local system.

So now that we have a project set up, let's look at how we can actually deploy our code to this project. If you're building an iOS or Android app, use Firebase App Distribution to distribute your app to testers. This will bypass TestFlight and the Google Play Store, making your life much easier.

Now if you're building a web application, you're likely using a package manager like NPM. Install `firebase-tools` into the development environment for that project, and now you can write NPM scripts that use the Firebase CLI tools.

```json
{
    "scripts": {
        "deploy:dev": "firebase deploy --project development",
        "deploy:prod": "firebase deploy --project production"
    }
}
```

Now if you followed my earlier advice to set up different projects for development and production, you can use the `--project` flag to set up different commands that specify the project. So here we have a command to deploy to our development project and another for our production project.

Now after you deployed your site, head over to the Firebase console and you can see it's deployed at a cool domain called `your-project.web.app`, or you can just connect your own custom domain. And you're not limited to a single domain. For example, you might have an admin site and a customer-facing site. They can both share the same Firebase project with multi-site hosting. Then go into your `firebase.json` file, change the hosting value to an array, and set up different targets that represent the different sites you want to deploy.

Now you're not just limited to static files when deploying to hosting. You can actually rewrite traffic to a Cloud Function or to a Cloud Run instance, and that means you can do SSR with something like Angular Universal or Next.js. You can also set up Firebase Hosting rewrites for dynamic links. This allows you to dynamically send the user to the app with the best possible experience. So if the user goes to a link on their iPhone, it will take them to a specific screen in the iPhone app.

You can also specify headers on these static files in your hosting account. For example, if we wanted to change the CORS settings for all the font files, we could do it like this:

```json
{
    "hosting": {
        "headers": [{
            "source": "**/*.@(eot|otf|ttf|ttc|woff|woff2)",
            "headers": [{
                "key": "Access-Control-Allow-Origin",
                "value": "*"
            }]
        }]
    }
}
```

And Firebase Hosting will also cache our static files for better performance, but we can change the caching behavior by setting different cache headers here as well. One cool thing you might do to extend Firebase Hosting is to set it up with Google Cloud Build. So every Git commit you make to your project, it will deploy a new version of your site to your hosting account. That's exactly what I do for Fireship.io.

Firebase provides two different fully managed NoSQL databases. So how do you know which one to choose? I default to Cloud Firestore because it has more powerful query capabilities. It also costs less per gigabyte stored. However, Real-time Database does not charge for writes, so it can be a great option if you have data that's updated frequently, like an IoT sensor or something along those lines.

But when it comes to pricing, you really shouldn't worry about it too much. Don't even trip, dog. Firebase overall is very inexpensive, and it will take a decent number of monthly active users before you even break out of the free tier, unless you make a silly mistake. You'll be paying much less than you would be with other cloud solutions.

A more important thing to worry about is that you back up your data on a regular basis. Set up a dedicated Cloud Storage bucket for backups, and then you can back up your entire database with a single command.

```bash
gcloud firestore export gs://your-backup-bucket
```

When you create your database for the first time, set it in locked mode. It's safer to start with a locked-down database, then incrementally allow operations as they become necessary.

After you've created a Firestore, go ahead and click the filter icon and you'll see that you can make queries directly from the Firebase console, and it even provides some code for your query that you can copy and paste to use in your app source code.

In fact, let's go ahead and switch gears and jump into the source code for a JavaScript application. Now the way you import Firebase depends on the flavor of JavaScript that you're using. You can see the import syntax here for CommonJS, ES6, and TypeScript. But all of these are actually wrong because they're importing from Firebase directly. Your code will work, but it will create a huge JavaScript bundle that will slow down your app.

The correct way to use Firebase is to import from the `firebase/app` namespace and then import these services that you plan on using (aka progressive enhancement).

```javascript
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
```

In any case, Firebase is a pretty big dependency, so if you're loading it with a script tag, you'll want to use the `defer` keyword on that script to ensure it loads after the actual DOM or HTML has been parsed. But if you're using a framework, then you shouldn't have to worry about this. Angular apps should use AngularFire, which integrates with change detection and the Angular router. If you use React on the front-end, the `react-fire` library was just deprecated, and it provides support for hooks and suspense. You have `rxfire` to integrate with RxJS, which works great in frameworks like Svelte. Then outside of the web, you have support for all kinds of different other frameworks in Firebase Extended, like Flutter, Arduino, and many others.

When you first add Firebase to a project, there's a couple of no-brainer services that you'll definitely want to use, such as Performance Monitoring. With a single line of code, we can see how well our app performs out in the wild, giving us metrics like first contentful paint across all devices using our app.

```javascript
import { getPerformance } from 'firebase/performance';
const perf = getPerformance();
```

The next one is Crashlytics, which is only relevant to native mobile apps. It's very easy to set up and it will give you error reporting and crash reporting throughout your entire application, and automatically open issues so you can address those problems.

And lastly, we have Firebase Analytics. With a single line of code, we'll get the default reporting from Google Analytics, giving us insight about the behavior of our users.

```javascript
import { getAnalytics } from 'firebase/analytics';
const analytics = getAnalytics(app);
```

Now in your source code, one of the first things you'll likely want to do is determine if a user is logged in or not. There are two main ways to do this. You can pull the current user at any time by calling `auth.currentUser`. This is usually best for handling events like when the user clicks a button, and then you want to grab their auth record and do something afterwards. The other way to get the current user is to always be listening to the current auth state. In this case, you provide a callback function to listen to changes to the auth state, like when the user signs in or signs out.

```javascript
import { getAuth, onAuthStateChanged } from 'firebase/auth';

const auth = getAuth();
const user = auth.currentUser;

onAuthStateChanged(auth, (user) => {
    if (user) {
        console.log('User is signed in');
    } else {
        console.log('User is signed out');
    }
});
```

In either case, I recommend getting good at asynchronous JavaScript to be successful with Firebase. Understanding `async/await` is very useful for the first approach, and understanding callbacks and functional programming is very useful for the second approach.

When a user attempts to login, something might go wrong. It might be your fault as the developer or the user's fault. In any case, you want to make sure that you catch these errors and then create a default handler that routes them to a visual UI element like a dialog.

```javascript
signInWithPopup(auth, provider)
    .then((result) => {
        // handle success
    })
    .catch((error) => {
        console.error('Login error:', error.code, error.message);
        // Show error to user
    });
```

A cool trick you can do with Firebase Auth is to register a user lazily. For example, you might first have a user sign in anonymously, which will give you a user ID that you can tie to the database. Then later in the onboarding process, you can collect their email or link social accounts like Twitter, Facebook, Google, etc.

```javascript
import { signInAnonymously } from 'firebase/auth';

signInAnonymously(auth)
    .then((result) => {
        // User is anonymous, but has a UID
        const uid = result.user.uid;
        // Save data with this UID
    });
```

Now certain authentication methods like email/password may need to send emails to your users for things like email verification and resetting passwords. Sometimes you might want to control this process on your own, which you can do with custom email action handlers, and you can even bring your own custom SMTP email server.

Now one of the most important aspects of any application is managing relational data. Let's check out a few common techniques for connecting our users to the Firestore database.

We can create a one-to-one relationship where the user has one document in Firestore by first retrieving their user ID. Then we'll make a reference to a collection and set the document ID as the user ID. Every user ID is unique, so it guarantees that that user can only have one document in that collection.

```javascript
import { doc, setDoc } from 'firebase/firestore';

const user = auth.currentUser;
if (user) {
    await setDoc(doc(db, 'users', user.uid), {
        displayName: user.displayName,
        email: user.email
    });
}
```

Now if it's possible that data already exists there, you might want to use the `merge: true` option. This will ensure that any data that already exists there won't be overwritten. The `merge: true` option just makes it a non-destructive update.

```javascript
await setDoc(doc(db, 'users', user.uid), {
    lastLogin: new Date()
}, { merge: true });
```

Another common relationship is one-to-many. A user might have many orders, but an order belongs to one user. The best way to handle this type of relationship is to use a subcollection. In the last example, we created a document with a user, and we know that every subcollection under that document is owned by that user.

```javascript
// Create an order subcollection under a user
const ordersRef = collection(db, 'users', user.uid, 'orders');
await addDoc(ordersRef, {
    productId: 'abc123',
    quantity: 2,
    total: 19.99
});
```

But sometimes you might run into a situation where you want to query orders across all the users in your database. Firebase provides a special method that allows you to group subcollections and query them together. `collectionGroup` will find all of the collections that share the name "orders", group them together, allowing you to make a single query against all of them.

```javascript
import { collectionGroup, query, where, getDocs } from 'firebase/firestore';

const ordersQuery = query(
    collectionGroup(db, 'orders'),
    where('total', '>', 100)
);
const querySnapshot = await getDocs(ordersQuery);
```

Another very common relationship is many-to-many. In this case, we have a single collection called "chats" and each chat document can be associated with multiple users. We can associate multiple users to multiple chats by embedding their user IDs on the chat document using a map of key-value pairs. The key is the user ID, and then I'm going to duplicate the display name in case we want to show that in the UI. Data duplication is perfectly OK in NoSQL. It can optimize for performance and costs, but it works best with values that are immutable or that don't need to be updated very often.

```javascript
await setDoc(doc(db, 'chats', chatId), {
    members: {
        [user1Id]: { displayName: 'User One' },
        [user2Id]: { displayName: 'User Two' }
    },
    messages: []
});
```

And now that we have a map object on this document where each key in that map is a user ID, we can query it by using dot notation in our queries like `orderBy('members.userId')`.

```javascript
const chatQuery = query(
    collection(db, 'chats'),
    where('members.user1Id', '==', true)
);
```

Now that we've modeled some data and made some queries, we need to decide if we want our data in real-time format or not. If you're trying to optimize pricing and don't think you'll need real-time updates for your data, you can just call `query.get()` to retrieve the data once and then not listen to any future updates.

```javascript
const querySnapshot = await getDocs(collection(db, 'posts'));
```

But if you are building a feature where the UI should react to changes in real time, you'll want to use `query.onSnapshot()`, then run a callback function anytime the underlying data changes on a collection query.

```javascript
onSnapshot(collection(db, 'posts'), (querySnapshot) => {
    querySnapshot.forEach((doc) => {
        console.log('Post updated:', doc.data());
    });
});
```

When you listen to docs, you'll get a new array anytime there's a change to the underlying data. But you might want to know exactly which documents were added, modified, or removed. `docChanges()` provides an array of all the documents that changed, their old index, new index, and the change type.

```javascript
onSnapshot(collection(db, 'posts'), (querySnapshot) => {
    querySnapshot.docChanges().forEach((change) => {
        if (change.type === 'added') {
            console.log('New post:', change.doc.data());
        }
        if (change.type === 'modified') {
            console.log('Modified post:', change.doc.data());
        }
        if (change.type === 'removed') {
            console.log('Removed post:', change.doc.data());
        }
    });
});
```

Another awesome thing about Firestore is that it's able to work offline. If the internet goes out and the user is still trying to send writes to the database, Firestore will still update the UI and then send those writes to the actual database and commit them after the internet comes back online. And you can even make this work across multiple browser tabs by setting the `synchronizeTabs` option to `true`.

```javascript
import { initializeFirestore, persistentLocalCache } from 'firebase/firestore';

const db = initializeFirestore(app, {
    localCache: persistentLocalCache({
        synchronizeTabs: true
    })
});
```

Now one question I get a lot is: how do I use emoji characters in my code? Well, they're actually just UTF-8 characters, which means you can use them in a regular string, and that also means that you can use them in your Firestore documents and make queries against them.

Another trick you might want to use is to match a wildcard string. For example, if we wanted to query all of the "Fast and the Furious" movie titles, create a starting point and then make your ending point a tilde character (`~`). This will match all the documents that start with "Fast and the Furious".

```javascript
const queryRef = query(
    collection(db, 'movies'),
    where('title', '>=', 'Fast and Furious'),
    where('title', '<=', 'Fast and Furious~')
);
```

Sometimes you might have a compound query where you chain together multiple query conditions. This query won't work by default because it requires an index. But don't create the index manually. Let your app throw an error, then click the link to the Firestore console to create the index automatically.

One of the most powerful data types in Firestore is a list. We can add a list to a document by simply setting it with a JavaScript array. But we might decide later that any good Firebase recipe needs to include a pineapple. We can use the `arrayUnion()` method to ensure that the array includes exactly one pineapple. Or we might decide later on that maybe squid wasn't such a good idea in this recipe, so we can remove it by using the `arrayRemove()` method without having to know the actual index.

```javascript
import { arrayUnion, arrayRemove, updateDoc } from 'firebase/firestore';

// Add pineapple to ingredients
await updateDoc(doc(db, 'recipes', 'pizza'), {
    ingredients: arrayUnion('pineapple')
});

// Remove squid from ingredients
await updateDoc(doc(db, 'recipes', 'pizza'), {
    ingredients: arrayRemove('squid')
});
```

And now that we have an array on the document, we can query it by using the `arrayContains` operator inside of `where()`, and that will give us all of the recipes that contain avocado.

```javascript
const avocadoQuery = query(
    collection(db, 'recipes'),
    where('ingredients', 'array-contains', 'avocado')
);
```

Now sometimes you might have an array that contains IDs of other documents in the database. But how do you actually fetch the full documents in this array? Do it in JavaScript by mapping all of the ID strings to an array of promises that get the document, then run them together with `Promise.all()`.

```javascript
const postIds = ['post1', 'post2', 'post3'];
const promises = postIds.map((id) => getDoc(doc(db, 'posts', id)));
const postSnapshots = await Promise.all(promises);
const posts = postSnapshots.map((snap) => snap.data());
```

One thing you should generally avoid doing is setting a timestamp from your front-end code because the user's clock might not be synchronized properly. If you need to set a timestamp on a document, use the Firestore server timestamp. That ensures that all users are sharing the same clock.

```javascript
import { serverTimestamp } from 'firebase/firestore';

await updateDoc(doc(db, 'posts', 'postId'), {
    updatedAt: serverTimestamp()
});
```

Another thing you might want to do is increment a counter like the score of a game. You can change the value of the counter atomically without knowing its current value by using the `increment()` field value.

```javascript
import { increment } from 'firebase/firestore';

await updateDoc(doc(db, 'games', 'gameId'), {
    score: increment(1)
});
```

Now Firestore only supports one write per document per second, although you can burst above that value. So if you have a ton of writes happening on a single document, you can set up a distributed counter, which is now very easy to do because there is a Firebase Extension for that.

And speaking of atomic, sometimes you might have writes that need to succeed or fail together. Maybe the user completes the game, you write the score, and then you want to update the user's lifetime score. You can ensure that these operations happen together by setting up a batch write. This will commit them together but roll back to the previous state if any of the writes fail.

```javascript
import { writeBatch, doc } from 'firebase/firestore';

const batch = writeBatch(db);
batch.update(doc(db, 'games', 'gameId'), { score: increment(10) });
batch.update(doc(db, 'users', userId), { totalScore: increment(10) });
await batch.commit();
```

Now Firestore is a great solution for the vast majority of use cases, but sometimes you might need a full relational database. If you need a full relational database, check out my video on integrating MySQL into a Firebase project, or if you need full-text search, check out my Algolia integration video.

Now one of the most important things to do as a Firebase developer is set rules before you deploy to production. If you deploy an app without good security rules in place, your customers' data could be compromised and someone could make destructive writes to your database. Currently, our database is in locked mode, which means we're safe, but now let's go ahead and open up some operations for our users.

The first thing you should do is get used to using the simulator. It allows you to pass mock requests to the database to see how the rules will be evaluated. But serious production apps should use the Firestore emulator. This allows you to simulate the Firestore database in your local development environment, so you can throw a whole bunch of different test cases at your rules to ensure that they're robust.

Note that there are five different types of operations a user can make on a document: they can `get` a single document, a `list` of documents from a query, and they can `create`, `update`, and `delete` documents. You can provide fine-grained rules for each operation, or you can combine them by using the `read` or `write` keywords if they share the same logic—just separate them with a comma.

When a rule is evaluated, there are two things that you look at: the request and the resource. The request contains the user's authentication state as well as the incoming data that they're trying to write to the database. The resource, on the other hand, is the data that already exists at this path in the database.

But in some cases, you might need to look elsewhere in the database to determine if a rule should be allowed. Use the `get()` keyword and then point to a path in the database, and you can use `$( )` to interpolate values like the `request.auth.uid`. This gives you the value from this document, but keep in mind that you're charged a read every time this rule is evaluated.

Now you might notice that this is a very long line of code, and if we were using this frequently throughout the rules, we wouldn't want to have to repeat it all the time. We can extract this logic into its own function called `isAdmin`, and now we have a much cleaner way to check for admin users.

```javascript
rules_version = '2';
service cloud.firestore {
    match /databases/{database}/documents {
        function isAdmin() {
            return get(/databases/$(database)/documents/users/$(request.auth.uid)).data.roles.admin == true;
        }
        
        match /adminOnly/{document} {
            allow read, write: if isAdmin();
        }
    }
}
```

Now let's switch gears to Cloud Storage. A storage bucket is where you would put things like images, videos, and raw files. You have a default bucket, which is where you would normally save your user-generated content, but you can create additional buckets as well. You might want an additional bucket for Firestore backups, which you can set to coldline, which will save you some money.

Now when you upload a file to a storage bucket, there is a storage location and a download URL. If the user needs to access this file again in the future, I recommend saving both values to the Firestore database. You can use these storage locations to replace or delete the file in the future, or the download URL to access the file in your app.

But don't worry too much if you forgot to save the file path in the database, because you can use the `storage.refFromURL()` and point to either the full path in the storage bucket or to the download URL to access that file.

```javascript
const storage = getStorage();
const fileRef = ref(storage, 'images/photo.jpg');
const downloadURL = await getDownloadURL(fileRef);
```

Sometimes you might want to list out all the files in a directory in the bucket. Simply make a reference to the path to the directory and then use the `listAll()` method to get all the files at that location.

```javascript
const listRef = ref(storage, 'images');
const { items } = await listAll(listRef);
for (const item of items) {
    console.log(item.name);
}
```

You can upload a file by simply making a reference to a file path and then putting the raw file that you want to upload. You can calculate the progress of an upload by listening to the `state_changed` event, then divide the bytes transferred by the total bytes in the file.

```javascript
const uploadTask = uploadBytesResumable(ref(storage, 'images/photo.jpg'), file);
uploadTask.on('state_changed', (snapshot) => {
    const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
    console.log('Upload is ' + progress + '% done');
});
```

If you have multiple files to upload, feel free to upload them all at the same time. Firebase will automatically handle concurrency and upload them as efficiently as possible. When you upload files, you might also want to save your own custom metadata about that file. You might want to know what kind of device the user uploaded the file from, their user ID, and stuff like that.

If your users can upload image files, there's a good chance that you'll want to resize them to different resolutions for different devices. You can now do that with a click of a button by using the Firebase Image Resizer extension.

At this point, we've been mostly looking at front-end code, so now I want to switch gears to the backend. You can create your own command-line utility for Firebase with three easy steps:

1. Go to your project settings and download the service account for your project.
2. In a Node project, install `firebase-admin` as a development dependency.
3. Create a `.js` file that imports it and calls `initializeApp()`.

Firebase Admin needs your service account, but it contains sensitive information. The safest way to use it locally is to keep it somewhere private on your system and then use an environment variable called `GOOGLE_APPLICATION_CREDENTIALS`. But if you include the service account directly in your source code, make sure it's in your `.gitignore` so it doesn't end up in a public repo somewhere.

```javascript
const admin = require('firebase-admin');
admin.initializeApp({
    credential: admin.credential.applicationDefault()
});
```

One of my favorite things to do with an admin script is to seed the database with some dummy data. Install `faker.js` and then import it into your JavaScript file. Then create a loop and for each iteration, add a new document to the collection using faker to automatically generate the dummy data.

```javascript
const { faker } = require('@faker-js/faker');

for (let i = 0; i < 100; i++) {
    await admin.firestore().collection('users').add({
        name: faker.person.fullName(),
        email: faker.internet.email(),
        createdAt: admin.firestore.FieldValue.serverTimestamp()
    });
}
```

Now run the script from the command line with `node`, and you should now see a bunch of dummy documents seeded in your database.

```bash
node seed.js
```

Now you can do a lot with the Firebase Admin SDK, but you can do even more with the REST APIs. Check out the REST API documentation to find secret techniques that you didn't know about. Earlier I showed you how to back up Firestore from the command line, but you can also do it with the REST API. This would allow you to set up a cron job to back up your database on a daily basis.

If you do use the REST API, you'll want to use the `googleapis` NPM package. This allows you to discover and interact with hundreds of different Google APIs like AdWords, YouTube, and of course Firebase.

Creating an admin script can be useful, but in most cases you'll be working with Firebase Admin in a Cloud Function. You can add Cloud Functions to your project by running `firebase init functions`. When you do this, I highly recommend using TypeScript because it does all the setup for you and will help you catch silly errors before they end up in production.

```bash
firebase init functions
```

There's a few things we can do to improve the performance of a cold start on a Cloud Function and also reduce the CPU time that we're actually billed for. Try to minimize the number of dependencies that you use in your functions. More code to load and parse means a slower cold start time.

If you have values that can be shared between multiple function invocations, you can set them up as global variables. When a function instance spins up in the cloud, it might be used multiple times, so global variables can be used across multiple calls, improving performance.

When you design your Cloud Functions, they should always be idempotent. Cloud Functions are guaranteed to be invoked at least once, but they can be retried multiple times, so you want to make sure that multiple calls to the same function produce the same result. You can use the `context.eventId` to help you achieve that.

If you need to add more horsepower to a function, you can use `runWith()` to max out the memory at 2 gigabytes and the timeout seconds to 540.

```javascript
export const heavyFunction = functions
    .runWith({
        memory: '2GB',
        timeoutSeconds: 540
    })
    .https.onCall((data, context) => {
        // heavy computation
    });
```

Now one thing you want to be really careful not to do is to create an infinite loop. You might accidentally do this in Firestore by updating the same document that triggered the event. In this example, we have an `onWrite` function that updates the same document that triggered the write, so this will cause an infinite loop that will charge up your Firebase bill until you hit the quota limits. It's not a good thing to do.

However, there are use cases when you might want the triggering function to update the same document. You can avoid the infinite loop by checking if the `after` document is equal to the `before` document. This will check for equality on the document path and its data, and that will stop the loop assuming your function is idempotent.

Background Cloud Functions must always return a promise. You can ensure that always happens by using the `async` keyword in the function callback, then you can use the `await` keyword for a much cleaner synchronous-looking code.

Sometimes you might need a Cloud Function that communicates with other Cloud Functions or other GCP services. You could use an HTTP function to handle that, but you would also need to implement some code to validate the request. A better alternative would be to set up a Pub/Sub function. It allows you to pass messages between your internal services, and that's easier and more secure than exposing an HTTP endpoint.

You might also have endpoints that should only be accessed by authenticated users. In a regular HTTP function, you would need to extract the authorization header that you set in your front-end code and then verify the ID token. As an alternative, you can simplify both your back-end and front-end code by using callable functions. It includes the auth context for the user, so you don't have to implement your own middleware to authenticate your functions.

```javascript
export const deleteCollection = functions.https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'Must be logged in');
    }
    // Delete collection logic
});
```

A great use case is to delete an entire Firestore collection, which should always be done on the backend because there might be tons of documents in a collection. We can first authorize the operation by looking at the user ID, then we'll create a recursive function called `batchDelete`. It retrieves documents in batches of 100 and then deletes them. This will ensure that we don't hit memory issues if we try to query millions of documents in a single go.

Now when implementing the actual logic for your back-end code, consider breaking it down into small JavaScript functions. This allows you to reuse code across multiple deployed Cloud Functions, and it's also just easier to test.

Keep in mind that Cloud Functions provide a gateway to interact with other third-party APIs. Almost every good API also has a good Node.js library to go with it, so basically anything you can build in Node.js, you can build in a Cloud Function.

When you're ready to go live, you can deploy all of your functions from the command line with a single command:

```bash
firebase deploy --only functions
```

But on larger projects with dozens of functions, you may not want to deploy everything all at once. You can append the name of the function to the end of this command to deploy a single function:

```bash
firebase deploy --only functions:yourFunctionName
```

Despite your best efforts, your functions will very likely have some bugs. The best way to prevent bugs is to run the Cloud Functions shell locally. You can invoke your functions with mock data to test their behavior, and Firebase even provides a unit testing library.

```bash
firebase functions:shell
```

Now your functions still might break in production, so you can always look at the Firebase logs to see what's going wrong, or better yet, head over to Stackdriver where you can create your own custom dashboards and alerts for the things that you care about.

Earlier in the video, we set up analytics in our front-end code, but to get the most out of it, we'll want to track custom events and user properties. Try to pinpoint the events or user behaviors that you think are most important to turning that user into a paying customer, then use Firebase Analytics to record those events.

Firebase will aggregate some of the data automatically, but you can create your own audiences based on the type of user that you want to target. Your marketing team will love audiences because you can target messaging to a specific type of user and also do things like A/B testing and funnels.

And as a developer, you can actually use audiences to customize the UI based on your underlying analytics data. The service will send key-value pairs down to your front-end application, which you can use to conditionally show UI based on where that user is located, what audience they belong to, and so on.

You can also use the same data to send push notifications to your users using Firebase Cloud Messaging. Instead of sending a bulk notification out to all of your users, segment it to the users who actually want it and will benefit from it.

And with that, we have finally reached Firebase tip number 100: leverage machine learning within your app. You can do this in multiple ways with Firebase. Use Predictions to guess when a user is going to buy your product. Use ML Kit to implement AI-driven features out of the box, things like object detection and smart reply. Or build your own image classification models with AutoML. And you can even export all of your analytics and Firestore data to BigQuery and use that raw data to train your own TensorFlow models from scratch.

That is all of the Firebase tips that exists in the world. If you have your own additional tips, leave them in the comments below and I'll pick a couple of the best ones to win a t-shirt later this week. I'm going to go ahead and wrap things up there. Hopefully you found something useful here. Thanks for watching and I will talk to you soon.

---

## The Decline of Firebase (bundle sizes) // New JavaScript SDK First Look

Firebase is on the decline, and by that I mean its JavaScript bundle size. One of the biggest criticisms developers have about Firebase is that it requires a lot of kilobytes of JavaScript to get the job done. A large bundle size can lead to poor performance and a bad user experience. But I have some good news: Firebase is releasing a brand new JavaScript SDK that can dramatically reduce the size of your web application.

In today's video, you'll learn how to upgrade your existing Firebase app to reduce the bundle size by more than 50%, and I'll also give you my first impressions about what I like and dislike about this new SDK because it's filled with breaking changes.

As developers, we always want to use the latest and greatest technology. "Gentlemen, we can rebuild him. We have the technology." But at the same time, we hate dealing with breaking changes. The new Firebase SDK makes it possible to build apps with a much smaller JavaScript footprint, but it comes at the cost of a lot of breaking changes that you'll have to refactor in your code.

The problem is that Firebase has been around for a long time and it uses what are known as side-effect imports. You import and initialize your Firebase app, which creates a global `firebase` object, then extend it with additional functionality by importing other modules like auth, Firestore, storage, and so on. This creates a lot of bloat because these imports add a bunch of functionality that you're probably not going to use in your application. For example, your app might use email/password login, but importing the auth module adds the code for every other sign-in method on the platform, which is nothing but dead code that your end user has to download from the network.

Instead of accessing methods on one giant object with dot notation, the new SDK takes a functional approach, allowing you to import the exact functionality that you need, and that means everything else can be excluded from the JavaScript bundle. In other words, it's a tree-shakeable library.

Now another cool thing in the new SDK is that there's a Firestore Lite package. Firestore is the biggest module in Firebase, but if you want to use the database and don't need things like real-time listeners or offline mode, you can use the Lite package, which is 84% smaller than the normal package. That's pretty awesome.

But now let's jump into the code and see what these breaking changes actually look like. I'm using Vite as my build tool, and the first thing I'll do is install the Firebase SDK using the beta tag. That'll install version 9 of the SDK, but the beta tag may not be required depending on when you're watching this video. The only important thing is that version 9 is installed.

```bash
npm install firebase@beta
```

Now if I go into the JavaScript file, it's currently empty, giving us a bundle size of 0. The first thing I'll do is import Firebase the old way. The nice thing about this SDK is that it gives you a `compat` library, allowing you to upgrade your code base with minimal modifications to your existing code. As you can see here, I'm performing a side-effect import for auth, Firestore, and storage. This should look familiar—minus the `compat` part—if you've ever used Firebase before.

```javascript
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';
import 'firebase/compat/storage';

const app = firebase.initializeApp({ /* config */ });
const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();
```

If we go ahead and build the app, you can see that our bundle size is now 630 kilobytes, which triggers a warning, and broadly that compressor won't even touch it. That's kind of demoralizing if you care about performance.

Let's go ahead and remove this code and look at how tree-shakeable imports work in the new SDK. Instead of a side-effect import, we import the functionality that we actually need from each individual module—like if we want to sign up a user with Google, we can bring in `signInWithPopup` and `signOut` from the auth module, or `uploadBytes` from storage to upload a file.

Now one thing that's kind of weird is that you'll notice we import a function called `getAuth`, `getStorage`, and `getFirestore` for each one of these modules. Then after initializing the app, we need to call that function to work with the actual module itself. This is like an initialization step that is required because it's possible to have multiple Firebase projects used in a single front-end application. If you are using multiple Firebase projects, you can pass the Firebase app as an argument to give that module the proper context. In the old SDK, you would have used dot notation on the Firebase app to access the feature that you're working with.

```javascript
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore, collection, getDocs } from 'firebase/firestore';
import { getStorage, ref, uploadBytes } from 'firebase/storage';

const app = initializeApp({ /* config */ });
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Use the imported functions directly
const provider = new GoogleAuthProvider();
await signInWithPopup(auth, provider);
```

Now if we go ahead and build the app at this point, you can see our bundle size has been reduced all the way down to 206 kilobytes. That's a third of the size it was previously, or 42 kilobytes compressed, which is a much more reasonable starting point considering we have all kinds of functionality ready to go in this app.

Now let's go ahead and put one of these functions to use, like `signInWithPopup`. Now in order to use it, we pass the auth object as the first argument, then the provider—which might be something like Facebook or GitHub—as the second argument. One thing I don't really love here is that for every function we need to pass `auth` as the first argument. It's not really any more code than dot notation, but it just feels kind of awkward in my opinion. I find myself wanting to create my own custom abstraction, like a class or maybe just a helper function, to get rid of that `auth` object altogether. Maybe that's just me, but I'm curious what you guys think about the ergonomics of this SDK, so let me know in the comments.

If you have an existing project, your breaking changes can be overcome by simply refactoring your dot notation to this more functional approach. That's not very difficult, but it will require a lot of tedious code changes.

Overall, I think this new SDK is a great direction for Firebase and will allow them to add new functionality to the SDK without increasing your bundle size every time. And most importantly, it puts an end to the criticism that Firebase is just too big.

I'm going to go ahead and wrap things up there. Become a pro member to see Firebase in action. Thanks for watching, and I will see you in the next one.

---

## Google Calendar + Firebase Auth

There are literally hundreds of different APIs available under the Google umbrella: things like Drive, Calendar, Google Cloud Platform, Maps, and YouTube, just to name a few. But when you log in a user on Firebase, you only get access to a limited set of read-only data like their Google+ profile. In today's video, you'll learn how to work with the Google Calendar API on behalf of a user, but more importantly, you'll learn how to expand the scope of Firebase Auth to work with virtually any other Google API.

If you're new here, like and subscribe, and there will be a one-of-a-kind shirt giveaway with this video. All you have to do is leave a comment below letting me know which Google API you want to see covered next, and I'll randomly pick a winner via livestream tomorrow.

Let's start things off by taking a look at what we're actually building today. It's currently Saturday night and I don't have anything additional on my calendar for today, but if we skip ahead to Monday, you'll see that I have a handful of appointments. The goal of this lesson is for you to be able to log in a user with Firebase and then programmatically update or read items in the calendar.

The inspiration for this video comes from a real-life tour operator based in New York City. After they sign up, they need to build out a complex itinerary for their trip. Now there's actually a couple different ways you can go about this, but I'm going to show you the approach that I think is most developer-friendly and flexible.

As you can see here, when we log in, it looks exactly like we're logging in with Firebase and the Google Auth provider, but that's actually not what happened. Instead, we use the Google Services JavaScript library to sign in. That gave us a JSON Web Token that we could then pass off to Firebase to login as a Firebase user. The reason we do this is because we're going to use the Google Services library to make API requests to the Calendar API, and it will automatically manage our access tokens, so we can do everything from the front-end.

Then once we're logged in, we can retrieve this user's Google Calendar by simply making a call to that API. So the data we're looking at here in the UI are actual events from my Google Calendar. In addition to reading the data, we can also create, update, and delete data. For example, if I click this "Add Event" button, it's sending an insert request to the API and adds a new item to my calendar.

First, we need to write some code. I'm working from an Angular app and assuming that you have AngularFire installed, but even if you're working with a different framework, the process is still very similar. The only thing we need is Firebase Auth. We don't need to save anything in our back-end database or do anything with Cloud Functions.

The next thing we'll need to do is set up a script to initialize the Google API client. Instead of using the Angular HTTP client, we'll use the Google API client, which will automatically handle all the access token stuff for us. The script is pretty lightweight if you're worried about performance.

```html
<script src="https://apis.google.com/js/api.js"></script>
```

The next thing we'll do is set up an authentication service that will log in the user and make requests to the API. Inside the service, we'll import AngularFireAuth and also `auth` from the main Firebase SDK. Then we'll need to declare a global variable for `gapi` or Google API. It is possible to strong type this, and I'll show you how in the main article, but their community-maintained types are screwed up for Google Calendar, so I'm going to just leave them out all together for this video. You'll want to use the Google Calendar API reference as the main source of truth for your documentation.

The next thing we'll do in our service is set up a user property, which is an observable of the Firebase user, and we'll also declare the calendar items that we want to use in the UI here, which is an array of objects. From there, we can inject AngularFireAuth in the constructor. This is where we will initialize `gapi`, and then we'll define our user as the AngularFire auth state.

```typescript
import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { auth } from 'firebase/app';
import { BehaviorSubject } from 'rxjs';

declare var gapi: any;

@Injectable({ providedIn: 'root' })
export class CalendarService {
    private userSubject = new BehaviorSubject<firebase.User | null>(null);
    public user$ = this.userSubject.asObservable();
    public events: any[] = [];

    constructor(private afAuth: AngularFireAuth) {
        this.initClient();
        this.afAuth.authState.subscribe(user => {
            this.userSubject.next(user);
        });
    }
}
```

I'm going to write `initClient` as its own method, and the first thing that you do is initialize or load the main client library. Then you'll initialize the client libraries that you want to use, which in our case will be authentication version 2 and Google Calendar version 3. This is the point where we'll set up our credentials and our scopes for the APIs that we want to use.

The first value is the API key, which we can find directly in the Firebase console if you go to project settings. The second value is your OAuth client ID, which you can find in a variety of places, but you'll want to go to the Google Cloud Platform console for this one. You can go to the console and then find it under the APIs and Services tab. It's going to be your web OAuth client ID. When you see that, you'll want to go ahead and click on it, which will take you to this page, and you'll want to update the authorized JavaScript origins to `localhost:4200` or whatever local port you're working on.

The third argument is an array of discovery docs. There are so many different APIs at Google that they can't all be described in a single package, so you pass in the discovery docs for the APIs that you want to use. In our case, we're using version 3 of Google Calendar. And lastly, you pass in the scopes that you want the user to grant permission to. Every API has different levels of permission that the user can grant access to. In our case here, we want to fully manage the calendar, so we're gonna ask for the full calendar scope. But you should only request permission for the things that you actually need. So if you only needed to read the items, you should just request read-only access.

```typescript
private initClient() {
    gapi.load('client:auth2', () => {
        gapi.client.init({
            apiKey: 'YOUR_API_KEY',
            clientId: 'YOUR_CLIENT_ID',
            discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest'],
            scope: 'https://www.googleapis.com/auth/calendar'
        }).then(() => {
            console.log('GAPI initialized');
        });
    });
}
```

That will initialize `gapi` in our project and manage the access tokens for us, so we can easily make requests to this API when the user is authenticated. The last thing we'll need to do with the initialization is load in Calendar version 3, and then we can `console.log` when it's ready.

If you've worked with Google OAuth and Firebase, you're probably used to writing your OAuth code with just one or two lines of code. Unfortunately, we're going to need to increase that code to about five lines. Instead of using Firebase to login initially, we'll call `gapi.auth2.getAuthInstance()` and then we'll say `await googleAuth.signIn()`. This is pretty much identical to doing sign-in with popup with the Firebase SDK. It creates a JSON Web Token that logs the user into the client app, which we can then access by saying `getAuthResponse().id_token`.

```typescript
async loginWithGoogle() {
    const googleAuth = gapi.auth2.getAuthInstance();
    const user = await googleAuth.signIn();
    const idToken = user.getAuthResponse().id_token;

    // Sign in to Firebase with the token
    const credential = auth.GoogleAuthProvider.credential(idToken);
    await this.afAuth.signInWithCredential(credential);
}
```

At this point, the user is logged into Google, but they're not logged in to Firebase. Firebase has a way to sign in manually when you already have a JSON Web Token, which we can do by calling `GoogleAuthProvider.credential()` and pass in that token. Then we can use that to sign the user in to Firebase by calling `afAuth.signInWithCredential()`.

From here, we'll go ahead and add a logout method really quick, and now we're ready to start making API calls to Google Calendar. `gapi` is promise-based, so we can set this up as an `async` function, and we'll call `gapi.client.calendar.events.list()`. Because we don't have the strong type, we'll have to look at the API docs manually, but we're really just looking at a handful of arguments here to get the items from the calendar that we want. So here we're requesting the primary calendar, all events that start in the future, and we'll order them by start time.

```typescript
async getEvents() {
    const response = await gapi.client.calendar.events.list({
        calendarId: 'primary',
        timeMin: new Date().toISOString(),
        showDeleted: false,
        singleEvents: true,
        maxResults: 10,
        orderBy: 'startTime'
    });
    this.events = response.result.items || [];
    return this.events;
}
```

I'd recommend `console.log`ging the response so you can see what the actual data payload looks like. In this case, the actual calendar items we want to show in the UI are found on `events.result.items`.

Because we requested the full calendar scope, we have full CRUD access. Before I write this method, I'm first going to set up a helper function called `hoursFromNow` that takes a number as its argument and then returns the number of hours in the future as an ISO string.

```typescript
private hoursFromNow(hours: number): string {
    const date = new Date();
    date.setHours(date.getHours() + hours);
    return date.toISOString();
}
```

To add a new event, we'll call `gapi.client.calendar.events.insert()`, and then we have a whole bunch of different options that we can use here to format the actual calendar event. It will go on the primary calendar, and then we'll have a `start` object that has a `dateTime` and also a `timeZone`, and then of course an `end` time. Lastly, we'll add a `summary` and a `description` to give it some interesting content.

```typescript
async addEvent(summary: string, description: string) {
    const event = {
        summary: summary,
        description: description,
        start: {
            dateTime: this.hoursFromNow(1),
            timeZone: 'America/New_York'
        },
        end: {
            dateTime: this.hoursFromNow(2),
            timeZone: 'America/New_York'
        }
    };
    await gapi.client.calendar.events.insert({
        calendarId: 'primary',
        resource: event
    });
    await this.getEvents(); // refresh
}
```

Then as a final touch, whenever we insert an event, we'll then retrieve our calendar events again, which resets them on the service, so it'll look like the event updates in real time on our UI.

So that takes care of all the hard work. Now let's go into our app component and put this service to use. The first thing I want to do is inject the auth service in that component constructor. From there, it's just a matter of adding a little bit of markup to show our user and the calendar items. We can unwrap the user observable by doing `*ngIf="auth.user$ | async as user"`, which provides their Google+ information like the photo URL and their display name. All the other methods can be treated as event handlers, so we'll just let the user click buttons to log in and make calls to their Google Calendar API. And lastly, our calendar items are an array on the service, so we can loop over those with `*ngFor` and they're already unwrapped.

```html
<div *ngIf="auth.user$ | async as user">
    <img [src]="user.photoURL" />
    <span>{{ user.displayName }}</span>
    <button (click)="logout()">Logout</button>
</div>

<button (click)="addEvent('Fun Time', 'Stop working!')">Add Event</button>

<div *ngFor="let event of auth.events">
    <h3>{{ event.summary }}</h3>
    <p>{{ event.start.dateTime | date }}</p>
</div>
```

If you follow along with the code, you should see a response object in the console with all the data that's returned from the Google Calendar API, including the items upon that user's calendar.

So now you know how to get ahold of a Google Calendar that's owned by a Firebase user, but more importantly, you know how to use the Google API client library to access all of the hundreds of different APIs offered by Google.

I'm gonna go ahead and wrap things up there. If this video helped you, please like and subscribe, and if you're serious about building a product, consider becoming a pro member at AngularFirebase.com. You'll get unlimited access to all premium content, which includes multiple full courses and a full-length book, as well as one-on-one project support to help you get your app built and shipped faster. Thanks for watching and I'll talk to you soon.

---

## Host Multiple Apps or Websites on Firebase

One of the most frustrating limitations of Firebase is that you can only host one website per project. Well, at least that was the case until they announced multi-site hosting on August 21st, which also happens to be my birthday. This is an awesome birthday present because it solves many of the problems that I've run into in the past. For example, I've had situations where I need an admin site and a public-facing site that both share the same database and Cloud Functions. And I've also run into the same problem with internationalization, where I have different versions of my app for the languages that I support.

In today's video, you'll learn how to solve these problems by deploying multiple progressive web apps to a single Firebase project. If you're new here, like and subscribe and grab the full source code from AngularFirebase.com.

In this video, I'm using Angular's internationalization library to create different builds for my app based on the languages that I support. I will cover this in a future video, but the end result is that in your `dist` folder, you'll have multiple builds for the different languages. For example, here we have the default English plus Spanish and French. At this point, we don't have Firebase set up, so let's go ahead and do that and see if we can get these three different apps deployed to the same Firebase project, each on their own unique URL.

The first step is to make sure that we're updated on Firebase tools to version 4.2 or greater. So run:

```bash
npm install -g firebase-tools@latest
firebase --version
```

From there, we'll run `firebase init hosting` just to set up hosting in this project.

```bash
firebase init hosting
```

Then instead of the `public` folder, we'll want to point to the `dist` folder with our default app, which is just our English app in this case. We can say yes to single-page app, and then we don't want to overwrite any of our existing code.

Running this command gives us a `firebase.json` config file that we can use to set up our multi-site hosting. You'll notice that the `hosting` property is currently an object. Let's highlight it and add brackets to switch it to an array. Then we'll need to add an additional property to each hosting object called `target`. The target just needs to be a unique name that we can choose, and it's used by Firebase to determine which code to deploy where. For example, the English target will get deployed from the code that lives in the `dist` folder for the default.

Now in this example, we have three different Angular apps, so we can just copy and paste each object and change out the target and the public directory.

```json
{
    "hosting": [{
        "target": "en",
        "public": "dist/en",
        "rewrites": [{ "source": "**", "destination": "/index.html" }]
    }, {
        "target": "es",
        "public": "dist/es",
        "rewrites": [{ "source": "**", "destination": "/index.html" }]
    }, {
        "target": "fr",
        "public": "dist/fr",
        "rewrites": [{ "source": "**", "destination": "/index.html" }]
    }]
}
```

And that's all we need to do to configure it on this end. But the cool thing about this is that we can configure our own rules and rewrites for each hosted URL. So you might have a multi-page application with static content for your blog and then a highly interactive Angular app for your actual user dashboard. It just adds a ton of flexibility to your Firebase projects.

So now that we have our hosting configuration done, we need to associate the targets with an actual URL on Firebase Hosting. So I'm going to type out the command:

```bash
firebase target:apply hosting en your-project-en
```

This command takes the target name we defined in the config and applies it to a hosting resource that we've already set up on the Firebase console. As you can see here, I've already configured multiple hosting resources for my project, but adding an additional site is as easy as going to the Hosting tab and clicking "Add another site" and choosing a unique URL for it. For each site you set up, you can also apply a custom domain and you can manage the versions of the deployed site one by one.

Now that we have that set up, we can go back into the command line and the final argument to our command is just the URL that we set up on the console. In other words, you're connecting your local code and file system to the remote Firebase URL, so the CLI tools know where to deploy your code. We'll need to do that for each target in the config.

```bash
firebase target:apply hosting en your-project-en
firebase target:apply hosting es your-project-es
firebase target:apply hosting fr your-project-fr
```

And then we can just run:

```bash
firebase deploy --only hosting
```

And it will deploy all three of these apps together. Just as a side note, version 4.2 of Firebase tools will also only deploy files that have changed on your local file system, which will give you much faster deployment on larger projects.

Now that that's done, you can see we have three different unique hosting URLs, each one with its own Angular app deployed to it. And you can also deploy your apps individually if only one of these builds actually changed.

Multi-site hosting just adds a lot more flexibility to a Firebase project, especially when you have shared resources among multiple front-end applications, which I find to be a very, very common thing in the real world.

I'm gonna wrap things up there. If this video helped you, please like and subscribe, and if you want to get really good at building cross-platform apps with Firebase, consider becoming a pro member at AngularFirebase.com. You'll get free access to all courses plus a whole bunch of exclusive content. Thanks for watching and I'll talk to you soon.

---

## Firestore Data Modeling - Five Cool Techniques

One of the most challenging aspects of building any app is determining the optimal data structure. Ideally, you want to maximize performance while minimizing costs, but that's easier said than done—and especially so with a NoSQL database like Firestore, because you really have to plan ahead on how you model your data.

Last week, I asked everybody on our Slack channel to send me the biggest challenges that they faced modeling data in Firestore, and this conversation snowballed into an entire new course on Fireship dedicated completely to NoSQL data modeling and queries. So if this is a topic you're interested in, consider becoming a Pro member to get access to that course.

In today's video, we'll look at five different ways you can structure and query your data that you may not know about, and each technique that we'll look at is based on a real submission from the community.

A minute ago, I said that you have to plan ahead when structuring your data. So what do I mean by that exactly? Well, the basic idea is that you want to pre-render your data so that it fits the view or the screen in your app as closely as possible. Ideally, you only need to make one document read or one query to a collection to fill the entire view with data. This differs from a relational SQL database, where the idea is to break your data into a lot of small pieces and then join it all together server-side.

People say that Firestore or NoSQL databases in general are not good for relational data modeling, but that's actually not true. It's really just a matter of rethinking the way that you model data in general, and what you'll find is that you can solve all the same problems that you can with SQL, but you can do it in a way that's faster, less expensive, and more flexible.

---

### Technique 1: Querying Based on Mentioned Users (Array Contains)

This suggestion comes from Samrat, and he wants to query a collection based on whether or not a user was mentioned in a post in that collection. This is similar to something like Twitter, where if you mention a username with the `@` symbol, it will notify that user that they've been mentioned, and they also might want to see a list of all the tweets that they've been mentioned in.

In this case, we have a many-to-many relationship where a tweet can have many mentioned users, and a user can be mentioned in many tweets. But the thing to keep in mind here is that a tweet or a post can maybe only have one to ten mentioned users, but a user can be mentioned in potentially billions of tweets. In situations like this, it's usually best to have the document with the smaller side of the relational data manage the relationships.

In this example, we have an array of usernames embedded on the tweet or post doc. You'd implement this logic somewhere in your front-end code using regex to extract the usernames out of the post text and then duplicate them on the same document as an array.

```javascript
// When creating a post
const postData = {
    text: "Hey @john and @jane, check this out!",
    mentions: ["john", "jane"],
    createdAt: serverTimestamp()
};
await addDoc(collection(db, "posts"), postData);
```

Now it becomes very easy to query all the tweets that a user is mentioned in:

```javascript
const postsQuery = query(
    collection(db, "posts"),
    where("mentions", "array-contains", "john")
);
const querySnapshot = await getDocs(postsQuery);
```

We could then use a Cloud Function to listen for a new post to be created and send a push notification or an email to a user when they're mentioned. The main limitation with `array-contains` is that you can only query for one item at a time.

---

### Technique 2: Multi-Category Filtering (Logical AND, OR, NOT)

This challenge involves a category system that allows you to filter by multiple categories at the same time, while also being able to see if a post contains a given category out of potentially multiple passed values, and also the ability to filter by not containing a certain value. These requirements roughly translate into an AND, OR, or NOT statement in a SQL database.

I'm going to call these "tags" instead of categories, but the general idea here is the same. We have a tags collection, which is really just there to hold any extra data about a tag like a description or a URL. I'd recommend giving your tags a unique ID that's something descriptive that you can actually show in the UI, and then you'll take that ID and associate it to a post by using a map.

So we have a map called `tags`, and then each key in that map is the ID from the tags collection. The cool thing about Firestore is that it automatically indexes the keys in the map, which means we can query them without any additional configuration.

```javascript
// Post document with tags as a map
const postData = {
    title: "My Awesome Post",
    tags: {
        "javascript": true,
        "firebase": true,
        "tutorial": false
    }
};
```

**Logical AND**: Get all items that have both tags present:

```javascript
const andQuery = query(
    collection(db, "posts"),
    where("tags.javascript", "==", true),
    where("tags.firebase", "==", true)
);
```

As long as they're using the `==` operator, we can chain as many `where()` statements as we want. If you throw in a range operator, you'll need a composite index, and keep in mind you can only use one range operator per query.

**Logical OR**: Make multiple queries for separate tags:

```javascript
const queries = [
    query(collection(db, "posts"), where("tags.javascript", "==", true)),
    query(collection(db, "posts"), where("tags.firebase", "==", true))
];
const results = await Promise.all(queries.map(q => getDocs(q)));
// Combine and deduplicate results client-side
```

**Logical NOT**: The most difficult part. The values on the map are set up as booleans, so the most straightforward approach would be to add all of the tags to every document and set them to false by default. This would be perfectly fine if you have a finite set of tag values known upfront, but it would be much more challenging if tags are generated by users and there could be potentially billions of tags.

If you have a numeric value or a string value with some sort of ordering embedded in it, you can simulate a NOT query by using range operators. For example, to get all items that were not $20:

```javascript
const notQuery = query(
    collection(db, "products"),
    or(
        where("price", "<", 20),
        where("price", ">", 20)
    )
);
```

If you're doing a lot of stuff like this, it might be time to look into something like Algolia to index some of your data in a full-text search engine.

---

### Technique 3: Composite Strings (Tree Traversal & Geo Hashing)

This technique comes from Lenny Cunningham and his FlightNow.net app. Geolocation queries bring up a really interesting data modeling technique called composite strings. Not only do composite strings allow us to do things like geo hashing, but they also allow us to do things like tree traversals and threaded comments.

Take a look at this tree structure where each letter represents a document in the database. What I'm going to show you next is how to write a query that will traverse down one node of the tree. This is especially useful if you're building something like Reddit comments that can be threaded multiple levels deep, or if you have a hierarchy of categories and only want to query a specific node in that tree.

We can do this with all of the documents in the same collection. At the top of the tree, we have document A with a `parent` value set to false (top-level comment). A user responds to this comment, creating document B with a `parent` value set to `A`. Then a response to B creates documents C and D, both referencing the same parents of `A_B`.

What we've done here is create a composite key where the items at the third level of the tree reference the IDs of the parent documents at the first and second levels. These don't need to be in alphabetical order—you can just use Firestore's automatically generated IDs. The only important thing is that the composite string is created in the same order that the parent elements appear in the tree.

```javascript
// Document structure for threaded comments
const commentA = {
    parent: false,
    level: 0,
    text: "Top-level comment"
};

const commentB = {
    parent: "A",
    compositeParent: "A",
    level: 1,
    text: "Reply to A"
};

const commentC = {
    parent: "A_B",
    compositeParent: "A_B",
    level: 2,
    text: "Reply to B"
};
```

**Traversing the tree**: To get top-level comments:

```javascript
const topLevelQuery = query(
    collection(db, "comments"),
    where("parent", "==", false)
);
```

To get all children of a specific node (using the composite key):

```javascript
const childrenOfB = query(
    collection(db, "comments"),
    where("compositeParent", ">=", "A_B"),
    where("compositeParent", "<=", "A_B~")
);
```

This is actually the same way that geo hashing works, and it's a very powerful feature, but it's a little more advanced.

---

### Technique 4: Joining Arrays of Document IDs

This technique comes from Stefan. We'll look at how we can query a collection starting with an array of document IDs. His data model was a lot more complex, but I just wanted to pick out one little thing that I think is helpful to a lot of people when working with Firestore.

It's ideal to denormalize your data or embed it on a single document, but there are a lot of cases when it's just not practical or possible to do that. One thing you can do is create a more normalized model, like we see here with a `sizes` array. Each element in that array is a string referencing a document in a different collection. But because there are no server-side joins in Firestore, how do we actually join this data so we can use it in our UI?

We can actually do this very efficiently in Firestore because we can send multiple read requests to the database, and Firestore will handle all of those requests concurrently.

```javascript
async function joinDocumentIds(collectionRef, ids) {
    const promises = ids.map(id => getDoc(doc(collectionRef, id)));
    const snapshots = await Promise.all(promises);
    return snapshots.map(snap => snap.data());
}

// Usage
const product = await getDoc(doc(db, "products", "productId"));
const sizes = await joinDocumentIds(collection(db, "sizes"), product.sizes);
```

If you want to model your data in a more normalized SQL style, you can do it using something like this.

---

### Technique 5: Social Media Follower Feed

This final model comes from Troy, and he's building something like a social media-style follower feed. In other words, you follow a bunch of users and you want to see the most recent posts from those users that you follow. This is actually a very challenging requirement, so I built a full demo to show that it's possible in Firestore.

The only way to make a system like this scale to a large amount of users is to duplicate some data in our database. We have three collections at play: one for users, one for posts that can be posted by a user, and another one for followers. All the relational data will be handled by the followers collection, and in fact, all of the data that you see in the UI is coming from a query from the followers document.

The followers document belongs to the user who is being followed and keeps track of all of the followers in an array. But in addition to keeping track of the followers, it also duplicates some of the user's recent posts. It doesn't duplicate everything—it only duplicates the data that we need to show in the feed, like the title and maybe a preview of some of the text. The last thing we need to do is keep a timestamp of the user's last post.

```javascript
// Followers collection document structure
{
    userId: "followed_user_id",
    followers: ["follower1", "follower2"],
    recentPosts: [
        { id: "post1", title: "Post 1", preview: "..." },
        { id: "post2", title: "Post 2", preview: "..." }
    ],
    lastPostTimestamp: serverTimestamp()
}
```

We'll make a query on this `lastPostTimestamp` property along with the user array. The result will be all these duplicated posts from the users that the user is following.

```javascript
async function getFeed(userId) {
    const followersQuery = query(
        collection(db, "followers"),
        where("followers", "array-contains", userId),
        orderBy("lastPostTimestamp", "desc"),
        limit(10)
    );
    
    const querySnapshot = await getDocs(followersQuery);
    const allPosts = [];
    
    querySnapshot.forEach((doc) => {
        const data = doc.data();
        if (data.recentPosts) {
            allPosts.push(...data.recentPosts);
        }
    });
    
    // Sort by published date
    allPosts.sort((a, b) => b.publishedAt - a.publishedAt);
    return allPosts;
}
```

An important thing to point out here is that we're keeping track of the followers on a single document, so that means we can only scale up to one megabyte of data, and that means you may need to break this up into multiple documents as your app grows.

I'm gonna go ahead and wrap things up there. If you want to learn more about data modeling and how these particular data models work, consider becoming a pro member at Fireship.io to get access to the course. Thanks for watching and I will talk to you soon.

---

## Firestore Array Query

Version 5.3 of the Firebase web SDK came out a couple weeks ago and it includes a cool new feature to query documents based on an array value. This means you can get all of the documents that have an array field that contains a certain value.

I'm here in an empty directory and I have Firebase Tools installed. I'll initialize a new project by running `firebase init` and then we'll set up Firestore as well as hosting.

```bash
firebase init
firebase serve
```

At this point I can just run `firebase serve` in my project and we should get this initial splash page. The next thing I'll do is take out the default JavaScript that's provided by Firebase and we'll just replace this with our own `app.js` file.

Now that we have our web app set up, we can start writing the actual code. The first thing we want to do is make a reference to Firestore. Then we also need to update our Firestore settings to avoid an error in the console, which is just setting the timestamps and snapshots to true.

```javascript
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, query, where, getDocs } from 'firebase/firestore';

const app = initializeApp({ /* config */ });
const db = getFirestore(app);

// Set up Firestore settings
const settings = { timestampsInSnapshots: true };
// In older SDKs: firebase.firestore().settings(settings);
```

Then I have some existing data in my database, which is in the `carts` collection. You can imagine this as a shopping cart in an e-commerce application. Let's jump to the Firebase console to see what it looks like. Each cart has an `items` field, which is an array of different string values. So right now you can see that carts A and B both have bananas in them. Let's go ahead and add a third cart that also contains bananas but some additional values as well.

Our goal is to be able to query these documents based on the shared values in this `items` array. To handle this, we can actually just use the `where` clause, but it now has an additional operator that we can use specifically for arrays. So we'll say collection, `where` the items array, `array-contains` whatever value we want to search.

```javascript
async function queryByItem(item) {
    const q = query(
        collection(db, "carts"),
        where("items", "array-contains", item)
    );
    const querySnapshot = await getDocs(q);
    const results = [];
    querySnapshot.forEach((doc) => {
        results.push({
            id: doc.id,
            ...doc.data()
        });
    });
    return results;
}
```

This is different than the normal conditional operators that you might use, such as `==` or `>=`. A caveat with this method is that you can only use it once—it's not currently possible to chain together multiple `array-contains` clauses in a single query.

The final step is to get the data from this query, and then we'll go ahead and map that promise down to the actual raw data as well as the document ID for each document that's returned in the query. We'll go ahead and just `console.log` it to the browser.

```javascript
const results = await queryByItem("avocado");
console.log("Items with avocado:", results);
```

With that done, let's go into the browser and make sure that this actually works. The "avocado" value is currently only contained in cart A and cart C, so we should only get those two documents back when we run the query. You can see that that's exactly what we get back in the browser console. If we change the value to "bananas", we should get all three documents back, and as expected that's exactly what happens.

Overall, this is a really nice feature to have, because in the past what I found myself doing is mapping arrays to an object just so I could query them in Firestore. But this `array-contains` operator should eliminate the need to do that in most cases.

I'm gonna go ahead and wrap things up there. If this video helped you, please like and subscribe, and if you want to see more short videos like this, don't forget to leave me a comment. Thanks for watching and I'll talk to you soon.

---

## Firestore Pagination - It Just Got Easier

Firebase recently released a new query method called `limitToLast()`. It's available in version 7.3 or greater of the JavaScript SDK, and in today's video I'll show you exactly why it's so useful by implementing a pagination feature with Firestore.

If you're new here, like and subscribe and check out the discount code in the description below for Black Friday. It's active now, so feel free to use that if you want to become a Pro member. You'll get access to the Firestore Data Modeling course along with a bunch of other advanced Firebase content.

For today's video, let's start by talking about the problem that we're trying to solve. You may have a large collection of data that you want to show to the user in batches, or in other words, you want to split your data into a discrete set of pages and allow the user to click through those pages. If you've ever tried to implement pagination in Firestore in the past, you might know that it's pretty easy to go in a forward direction, but going backwards to a previous page was not so easy. You'd have to follow these four steps, which just isn't very intuitive or something that you would think would be relatively easy.

Well, I have some good news for you: the `limitToLast()` method makes this process much easier. It's similar to the existing `limit()` method, but instead of limiting to the first `n` results, it limits to the last `n` results.

Over the next few minutes, we'll look at the implementation details from scratch, but I first want to show you the query functions that make this possible. Make sure to stay tuned until the end of the video because I'm going to discuss some of the limitations of pagination in Firestore in general.

For this demo, we'll be using Svelte along with a new library that I wrote called `sveltefire`. The pagination queries and principles apply to all frameworks across all programming languages, but as you'll see in a few minutes, `sveltefire` provides some special magic to make pagination even easier.

Let's start by just focusing on the queries that we need to make for pagination to work. The first thing you'll need to do is make an initial query on your collection. It needs to be ordered by a certain field and should be limited to a specific page size.

```javascript
const pageSize = 10;
const initialQuery = query(
    collection(db, "customers"),
    orderBy("username"),
    limit(pageSize)
);
const initialSnapshot = await getDocs(initialQuery);
```

But when you want to navigate to the next page, you need to offset by the last result in that first page. This is pretty straightforward and uses query methods that have been available in Firestore from day one.

```javascript
function nextPage(lastDoc) {
    const q = query(
        collection(db, "customers"),
        orderBy("username"),
        startAfter(lastDoc),
        limit(pageSize)
    );
    return getDocs(q);
}
```

Now let's say the user hits the next button a few times, but now they want to navigate back to the previous page. In that case, we want to grab the first document on the most recent query. In this case, we'll offset using the `endBefore()` method, and finally that's where `limitToLast()` comes in. That will give us the results that were seen on the previous page, giving us a full forward and backward pagination system.

```javascript
function previousPage(firstDoc) {
    const q = query(
        collection(db, "customers"),
        orderBy("username"),
        endBefore(firstDoc),
        limitToLast(pageSize)
    );
    return getDocs(q);
}
```

Now let's take a minute to look at the full implementation details in Svelte. The first thing we'll do is install `sveltefire`, and again this is a library that I wrote and I'm very excited about it because it unlocks some UI patterns in Firebase that are really awesome.

```bash
npm install sveltefire
```

The first thing we'll do is initialize our Firebase app in the app component and use the Firebase App component from `sveltefire` to set up the context. From there, I'll set up a couple of properties on the component: the page size will be 3, and the field that we want to order by is the username.

```svelte
<script>
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { FirebaseApp, Collection } from 'sveltefire';

const app = initializeApp({ /* config */ });
const db = getFirestore(app);

let pageSize = 3;
let orderField = 'username';
let firstDoc = null;
let lastDoc = null;
let currentQuery = null;

function getQuery() {
    let q = collection(db, "customers");
    q = query(q, orderBy(orderField));
    
    if (firstDoc) {
        q = query(q, startAfter(lastDoc));
    } else {
        q = query(q, limit(pageSize));
    }
    
    return q;
}
</script>
```

The only difference is that the query is now a function. The reason we do this is because Svelte is reactive, so anytime we change this function, it will update the query that we send to Firestore and update the data in the UI. So now we'll go back into the UI and we'll set up a collection by using the Collection component from `sveltefire`, and we'll give it a path of "customers", which will read the customers collection, and we'll pass in our query function as a property.

```svelte
<Collection {db} path="customers" query={getQuery} let:data let:first let:last>
    <div slot="loading">Loading...</div>
    {#each data as customer}
        <div>
            <h3>{customer.username}</h3>
            <p>ID: {customer.id}</p>
        </div>
    {/each}
    
    <button on:click={() => {
        firstDoc = first;
        lastDoc = last;
        // Update query
    }}>Previous</button>
    
    <button on:click={() => {
        firstDoc = null;
        lastDoc = last;
        // Update query
    }}>Next</button>
</Collection>
```

One of the awesome things about SvelteFire is that it provides slot props for the first and last documents in the collection, so we can easily navigate backwards and forwards.

Before we wrap up the video, I do want to talk about some of the limitations with pagination in Firestore. The biggest one in my opinion is splitting your data into a discrete number of pages. If you want to show a number of pages and have the user navigate to a specific page, it's really just not possible in Firestore, at least not out of the box. If you really need a feature like this, it is possible using a Cloud Function to aggregate your data on the back end when it's created. I have a snippet on Fireship.io that shows you how to do this, so check that out if you really need it. Also, you can use an `offset` operator, but it's only available on the Admin SDK for Node.js, so that could be very useful as well—but again, only works on the server.

Now the next thing I want to point out is not really a limitation but more of a caveat that you should be aware of: if your data changes frequently, you might get unexpected results in your paginated queries. For example, if the user is on a given page and then you add a new document to the collection, it could change the results on that page, so the data would jump around instantly, which would be a weird behavior. Then if they click back to the previous page, they'll get a different set of results than they saw originally.

The bottom line here is that pagination is most well-suited for collections that don't change frequently and that are not real-time. This is especially true if you do something like infinite scroll, which is just a fancy way to do pagination, because you generally don't want the position of results to change after they were loaded in initially.

I'm gonna go ahead and wrap things up there. If this video helped you, please like and subscribe, and make sure to use the discount code before it expires on Friday. Thanks for watching and I will talk to you soon.

---

## Advanced Firebase Data Filtering (Multi-Property)

Filtering data is one of the more difficult aspects of working with Firebase. In this episode, I'm going to cover four different techniques that you can use to filter data by multiple values at the same time. The goal is to achieve similar results to what you would expect by using the `WHERE` clause in a SQL database.

In this app, we have a collection of animals and we want to be able to filter these animals by three different attributes at the same time: we want to filter by an exact string match for the family, a weight range for the animal's weight, and a boolean value for whether or not the animal is endangered. In the database, we just have a collection of animals and each animal has the properties that we want to filter by.

If you've worked with AngularFire2, you're probably used to making queries like this where you return a Firebase list observable and pass a query to sort by a certain value. This works great when you want to filter by just one single value, but if you have multiple values, you have to take a different approach.

---

### Technique 1: Client-Side Filtering

The best option is to filter the list client-side, that is, after you've received the data from Firebase. The main drawback is that you have to load the entire collection into memory, which may not work for larger data sets.

```javascript
import { AngularFireDatabase } from '@angular/fire/database';
import * as _ from 'lodash';

export class AnimalsComponent {
    animals: any[] = [];
    filteredAnimals: any[] = [];
    filters: any = {};
    
    constructor(private db: AngularFireDatabase) {}
    
    ngOnInit() {
        this.db.list('animals').valueChanges().subscribe((data) => {
            this.animals = data;
            this.applyFilters();
        });
    }
    
    applyFilters() {
        this.filteredAnimals = _.filter(this.animals, _.conforms(this.filters));
    }
    
    addFilter(property: string, rule: any) {
        this.filters[property] = rule;
        this.applyFilters();
    }
    
    removeFilter(property: string) {
        delete this.filters[property];
        this.applyFilters();
    }
}
```

We set a variable for animals, which will always be the full data set pulled from Firebase, and `filteredAnimals` will be a copy of it with the filter rules applied to it. This allows us to add and remove filters on the fly. Next, we set some variables for the attributes that we want to filter, then we create another object that will keep track of the active filters applied to the data set.

During `ngOnInit`, we return the Firebase list observable and subscribe to it, and the value that it emits will be the animals variable, and then we apply any active filters to it. This allows us to keep the database in sync in real time.

The next step is to actually filter the data. We do this using the Lodash `filter` function. First, we pass it the full data set, and then we use another Lodash function called `conforms`. `conforms` takes an entire object of functions that return either `true` or `false`. This allows us to filter multiple attributes at the same time.

```javascript
// Example: filter by exact match
addExactFilter(property: string, value: any) {
    this.filters[property] = (item) => item[property] === value;
    this.applyFilters();
}

// Example: filter by greater than
addGreaterThanFilter(property: string, value: number) {
    this.filters[property] = (item) => item[property] > value;
    this.applyFilters();
}

// Example: boolean filter
addBooleanFilter(property: string) {
    this.filters[property] = (item) => item[property] === true;
    this.applyFilters();
}
```

```html
<div>
    <select [(ngModel)]="family">
        <option value="bird">Bird</option>
        <option value="mammal">Mammal</option>
        <option value="reptile">Reptile</option>
    </select>
    <button (click)="addExactFilter('family', family)">Filter</button>
    <button (click)="removeFilter('family')">Clear</button>
</div>

<div *ngFor="let animal of filteredAnimals">
    {{ animal.name }} - {{ animal.family }} - {{ animal.weight }}lbs
</div>
```

In this app, we're using it to filter the `weight` property on animals greater than a certain threshold. The last filter we're going to set up is a boolean filter. This one operates a little bit different because if it's false, we want to remove the filter altogether, and if it's true, we can just return true.

The main drawback of client-side filtering is that you have to load the entire collection into memory, which may not work for larger data sets.

---

### Technique 2: Composite Keys

What if your data set is too large for client-side filtering? The next option would be to create composite keys. The idea behind this is to combine multiple key-value pairs into a single key-value pair. The main drawback is that it's only really practical for up to three properties. After that, you'll have way too many key-value combinations to keep track of.

```javascript
// In your data model
{
    name: "Lion",
    family: "mammal",
    weight: 400,
    endangered: true,
    // Composite key for filtering
    compositeKey: "mammal_400_true"
}
```

If we were to implement this in our app, this is how the composite keys would look in the database. We would combine the keys and then combine their values, allowing us in an indirect way to query for multiple properties at once. Then we could use these keys to query the database with AngularFire2 just like normal.

```javascript
const query = db.list('animals', ref => 
    ref.orderByChild('compositeKey').equalTo('mammal_400_true')
);
```

If you think this is the right approach for your app, there's also a library called QueryBase that does this for you automatically. It's experimental at this point but might be something to look into.

---

### Technique 3: Tag Filtering Strategy

Another way to filter by multiple attributes in Firebase is to use a tag filtering strategy. In this case, you would denormalize your data to keep track of each item under a tag that it's associated with. This would allow you to pull all the items associated with a specific tag and then combine them together. You could either take the intersection or the union of those keys and then make a query for each item individually.

```javascript
// Tags collection
{
    "mammal": { animals: ["lion", "elephant"] },
    "endangered": { animals: ["lion"] }
}

// Query animals that are both mammals and endangered (intersection)
const mammalIds = await getTag('mammal');
const endangeredIds = await getTag('endangered');
const resultIds = _.intersection(mammalIds, endangeredIds);
const animals = await Promise.all(resultIds.map(id => getAnimal(id)));
```

You could use the intersection helper from Lodash and then make requests for Firebase object observables based on the keys that are returned.

---

### Technique 4: Third-Party Services

The last option I'm going to talk about is using a third-party service such as Algolia or Elasticsearch. I made a couple videos recently about using Algolia with Angular and Firebase, and if you're doing a lot of advanced filtering of your data, it's usually a good idea to outsource this to a third-party service. Data indexing is a rather high-maintenance and error-prone process, so mess around with third-party providers before trying to do the entire thing from scratch.

That's it for advanced filtering with Firebase. If this video helped you, please like and subscribe, and consider joining our Slack team if you want to discuss this in more detail. And if you want to support the channel, become a pro member at AngularFirebase.com for a free copy of my book as well as one-on-one project consulting. Thanks for watching and I'll see you soon.

---

## Collection Group Queries in Firestore

One of the most frustrating things about Firestore is modeling your data as a hierarchy of subcollections, because even though this is a very intuitive data model that represents relationships very well, it's not very practical because you can't join these collections together to query them at the same time. Well, at least that was the case until now. Firebase just recently released a new feature called collection group queries.

In today's video, you'll learn how this new feature makes working with subcollections a lot more intuitive, and we'll put this new feature to use to make a deeply nested threaded comments feature with Angular. If you're new here, like and subscribe, and you can grab the full source code from Fireship.io. If you're building a product with Firestore, consider becoming a Pro member to get access to the Data Modeling course.

Let's first take a look at the problem that we can now solve with a collection group query. Let's consider the very typical data model of blog post comments. Users can have many comments, posts can have many comments, and a comment belongs to a post and a user. You'll have at least two screens in the app that we want to fill with data. Most commonly, we'll want to show all of the comments associated to a given post, but we might also have something like a user activity feed that queries all the most recent comments from that user. Reddit would be a perfect example of this, and Reddit also allows users to respond to comments, so you can get these deeply nested threads of comments—another problem that is much easier to solve with collection group queries.

Now if you've been using Firestore for a while, the most likely way that you modeled a relationship like this was to create a root collection of comments and then save a `postId` as well as a `userId` on each individual comment. The reason you wouldn't make comments a subcollection of a post is because you then wouldn't be able to query all of the comments created by an individual user. And that's the exact problem that collection group solves, because it allows you to group all the collections in the database based on a shared name or ID. It doesn't matter how deeply nested these collections are—they can be nested up to a hundred levels deep and still be included in a collection group query.

That's extremely useful when you have a complex hierarchy of data like you would with Reddit comments. In this example, we have a collection of posts, and then you can see an individual demo post has a subcollection of comments. The comment document itself has a `userId` and the comment text. Now in order to create a Reddit-style hierarchy, we can also give each individual comment its own subcollection of comments. The only important part for the query is that the subcollection shares the same name, and we can just continue to follow this pattern until we hit Firestore's limit of 100 nested subcollections.

So this data model preserves the hierarchy of comments and replies, but now let's take a look at how we can group these collections together to query them based on the user ID, and also some of the caveats that you'll run into along the way.

First, let's take a look at some vanilla JavaScript using the Firebase SDK version 6.0 or greater. To join all of these subcollections together, we just call `db.collectionGroup()` with the name of the collections, which in this case is "comments". That's going to find all of the comments collections throughout the entire database and join them together, and then we can make queries across them just like we would with a normal collection.

```javascript
import { getFirestore, collectionGroup, query, where, getDocs } from 'firebase/firestore';

const db = getFirestore();
const commentsQuery = query(
    collectionGroup(db, "comments"),
    where("userId", "==", "some-user-id"),
    orderBy("createdAt", "desc")
);
const querySnapshot = await getDocs(commentsQuery);
```

But if you try to actually run this query in your own code, the first thing you'll see is this Firebase error: "Missing or insufficient permissions." That's because there are some special rules in place for collection group queries. First of all, at the very top of my rules, you'll notice that I'm enabling the rules version 2. In this example, we just want to go ahead and make all the comments readable and writable, so we'll say `path = **/comments` and that will allow access to any document in a comment subcollection.

```txt
rules_version = '2';
service cloud.firestore {
    match /databases/{database}/documents {
        match /{path=**}/comments/{comment} {
            allow read: if request.auth != null;
            allow write: if request.auth.uid == resource.data.userId;
        }
    }
}
```

That's going to take care of the permission error, but now we're going to see an error that says that we need an index for this query. That will also give you a link directly to the Firebase console to create the index. Unlike a regular collection query, you'll need an index for every collection group that is filtered by a certain property. That'll take a minute or two to set up, but once it's done, you should be able to make this query successfully.

Now that you know how collection group queries work, I want to show you how you can actually make use of these deeply nested data structures in a real-world JavaScript application. We'll be using Angular, and at the time of this video, you'll need to install AngularFire using the `next` tag. What we're building is just the front-end application that can query the data that I showed you earlier in the data model.

First, we query the top-level subcollection associated with the post. Then from there, the user can lazily load additional comments or replies to an individual comment by clicking a "More" button. Another nice thing about this data model is that we can query the data very efficiently, and as we'll see, we can do so in a way that doesn't require any complex query code. We'll also create a second view that uses the collection group query to flatten all of this data out for a single user.

The first thing we'll do is go into this post component, which is responsible for displaying the post itself as well as the subcollection of comments nested under it. Now to get the first level of comments that are nested under a post, all we have to do is make a reference to that subcollection in the database, and then we'll make sure to call `snapshotChanges()` here as opposed to `valueChanges()`. The reason we call `snapshotChanges()` here is because it contains additional data about the document itself, like the ID, but more importantly, the full path to the document in the database.

```typescript
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Observable } from 'rxjs';

@Component({...})
export class PostComponent {
    comments$: Observable<any[]>;
    
    constructor(private afs: AngularFirestore) {}
    
    ngOnInit() {
        const postId = this.route.snapshot.paramMap.get('id');
        this.comments$ = this.afs
            .collection(`posts/${postId}/comments`)
            .snapshotChanges()
            .pipe(
                map(actions => actions.map(a => {
                    const data = a.payload.doc.data();
                    const id = a.payload.doc.id;
                    const path = a.payload.doc.ref.path;
                    return { id, path, ...data };
                }))
            );
    }
}
```

Now in the component HTML, we can go ahead and loop over that observable of snapshots, and then we'll pass each individual snapshot into this `app-comment` component, which we'll create in the next step.

```html
<div *ngFor="let comment of comments$ | async">
    <app-comment [comment]="comment"></app-comment>
</div>
```

In the comment component, the first thing we'll do is set up the input property so we can pass the document snapshot from the parent to the child. The query document snapshot contains all the data from that document in the database, but it also contains the document ID and the full path to that document in the database. Each individual comment might also contain its own subcollection of comments, which we'll go ahead and call "replies" here as the property on this component.

```typescript
@Component({
    selector: 'app-comment',
    template: `
        <div>
            <span>{{ comment.data.text }}</span>
            <span>Path: {{ comment.path }}</span>
            <button (click)="showReplies = !showReplies">
                {{ showReplies ? 'Hide' : 'Show' }} Replies
            </button>
            <div *ngIf="showReplies">
                <app-comment *ngFor="let reply of replies$ | async"
                    [comment]="reply">
                </app-comment>
            </div>
        </div>
    `
})
export class CommentComponent {
    @Input() comment: any;
    showReplies: boolean = false;
    replies$: Observable<any[]>;
    
    constructor(private afs: AngularFirestore) {}
    
    ngOnInit() {
        const path = this.comment.path;
        this.replies$ = this.afs
            .collection(`${path}/comments`)
            .snapshotChanges()
            .pipe(
                map(actions => actions.map(a => {
                    const data = a.payload.doc.data();
                    const id = a.payload.doc.id;
                    const path = a.payload.doc.ref.path;
                    return { id, path, ...data };
                }))
            );
    }
}
```

Now I'll go ahead and show the full path to the document in the database as well as the actual text of the comment. Then I'm going to set up a div with `*ngIf`, so this will not be rendered unless that `showReplies` property is true. And inside that div, I'm going to add the `app-comment` template, which is the same template that we're defining right now, so we're calling it recursively. This works really well because the observable won't be created or subscribed to until the `showReplies` property equals true, so that gives us a very easy way to lazy-load data on a deeply nested thread.

If you wanted to traverse the entire tree of comments by default, all you'd have to do is set the `showReplies` property to true, and it would fetch every single comment nested under the starting point. And that's all it takes to access deeply nested data like this.

The great thing about a collection group query is that it's now practical to do this because we can also make additional queries across this data without having to worry about it being deeply nested. And that actually becomes the easiest part of all, because all we have to do now is go into our user comments component and call `db.collectionGroup()` pointing to the comments collection name, and then just call `snapshotChanges()` with whatever query logic that we want to apply there.

```typescript
@Component({...})
export class UserCommentsComponent {
    comments$: Observable<any[]>;
    
    constructor(private afs: AngularFirestore) {}
    
    ngOnInit() {
        const userId = this.auth.userId;
        this.comments$ = this.afs
            .collectionGroup('comments', ref => 
                ref.where('userId', '==', userId)
                    .orderBy('createdAt', 'desc')
            )
            .snapshotChanges()
            .pipe(
                map(actions => actions.map(a => a.payload.doc.data()))
            );
    }
}
```

And that will give us all the comments for that user, but without the hierarchy structure, so we get them flattened out in just a regular array that we can loop over.

Overall, the collection group query is a very simple feature, but one that adds a ton of flexibility to data modeling in Firestore. I wouldn't recommend going and restructuring your existing database, but it is definitely a feature you should consider going forward.

I'm gonna go ahead and wrap things up there. If this video helped you, please like and subscribe, and consider becoming a Pro member at Fireship.io. You'll get access to the full Firestore Data Modeling course as well as a bunch of other exclusive content. Thanks for watching and I will talk to you soon.

---

## How to NOT get a 30K Firebase Bill

Imagine if you woke up one day and your Firebase bill went from zero to thirty thousand US dollars. Well, that's exactly what happened to a startup in Colombia that scaled up to about two million daily active users. They really just made one seemingly minor mistake, and with this video I want to show you how we can take their thirty thousand dollar bill and reduce it down to about twenty-five bucks.

If you're new to the channel, make sure to LIKE and subscribe, and you can grab the source code for this project at AngularFirebase.com.

So you may have already seen this article because it kind of went viral last week on HackerNoon. The source of this high bill was because they managed to make over 40 billion requests to Firestore in less than 48 hours. So how is that even possible when you only have two million users? That means every user would have to make about twenty thousand document reads.

The mistake they made is that they needed to calculate the total for every crowdfunding campaign, but they were doing this by reading every single document in a collection for every user on the site. So as they got more users and more payments, the problem just compounded to result in a massive number of document reads. Not only is that super expensive, but it also results in a lot of latency on the client, and that's actually how they discovered the problem in the first place.

I should also point out that this type of mistake is very common, and you really won't notice it until you start scaling up in users and you run into these problems with billing and performance. I'm gonna show you how to avoid this with strategies both client-side and server-side, but the number one thing you should do right off the bat is set up a billing alert on Google Cloud Platform. Every Firebase project is tied to a GCP project, so you just have to go into the billing panel and then set up the billing thresholds that you want to be alerted on. That way, you can find out early if you have some kind of issue that's resulting in billing spikes.

But that doesn't really solve the problem at hand because the problem is in the code. I set up a demo here that does something similar—basically it calculates the total amount of donations, the average amount of each donation, and this is all based on a Firestore collection. But I have this app super poorly optimized where I'm reading every document in the collection three separate times: one for the total, one for the average, and then one to show the list of donations. So if this collection has 100 documents in it, it will take 300 document reads to present the UI that you see on the left. Believe it or not, this is pretty easy to do, and it still performs great at this level, so you really wouldn't notice an issue at this point.

The startup in the article was using Angular, so we'll be doing the same here. We'll be using Firestore with AngularFire2, and then I'm importing Faker so I can generate some fake data for the UI.

```typescript
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Observable, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';

export class DonationsComponent {
    donations$: Observable<any[]>;
    total$: Observable<number>;
    average$: Observable<number>;
    
    constructor(private afs: AngularFirestore) {
        this.donations$ = this.afs.collection('donations').valueChanges();
        
        this.total$ = this.donations$.pipe(
            map(donations => donations.reduce((sum, d) => sum + d.amount, 0))
        );
        
        this.average$ = this.donations$.pipe(
            map(donations => donations.reduce((sum, d) => sum + d.amount, 0) / donations.length)
        );
    }
}
```

The first thing I want to show you is how we can optimize things client-side, and I think that's really where you should focus first. So we have three different observables here: one for the donations, one for the total amount, and one for the average amount. The mistake that I'm making here first is that I'm creating a separate observable for the same collection to show all three of these different amounts. That means that we're going to subscribe to three different observables, firing off three separate read operations to Firestore, even though they all depend on the same source data.

The main problem here is that we have three different data sources that are being created, even though we could really get this all done with a single data source. So let's take a look at how we might use RxJS to reduce our document reads down from about 300 to 100. What we want to do is have one observable that can be shared with the other observables that make the calculation for the total and the average.

```typescript
// Use shareReplay to share the subscription
this.donations$ = this.afs.collection('donations').valueChanges()
    .pipe(shareReplay(1));
```

Now instead of having the total and the average create their own observables, we'll just go ahead and use the donations observable that we created above. So now we can be 100% confident that our code is only sending off one document read to the backend. That can be a super useful technique, and you can also use an Angular service to inject the same data source into multiple components.

But the actual problem that was faced by the startup is that we need all of the information from every document in that collection, and to do that client-side means that we would have to read every single document every time, which is just not feasible. So we can implement a server-side solution to make this way more efficient, and we can do it with Firebase Cloud Functions.

An app like this is very heavy on document reads but very light on document writes. For example, we might have a hundred people visit the page but only one of those people actually make a donation and write something to the database. One of the main reasons that NoSQL databases like Firestore are so popular is that we have the flexibility to optimize for read performance.

What we're going to do next is set up a Cloud Function that listens to the donation collection, and every time a new document is written there, it will update an aggregated document that contains the total count, the total amount, and also the last five donations that were left. This means we could have a million documents in our donations collection and have all the information needed for the front-end UI with a single document read. The actual data payload will now be much smaller, so our front-end UI is going to be way more performant for 99% of users.

Basically what we're doing is trading 20,000 client-side document reads for an extra write and an extra Cloud Function invocation. In this case, that's an excellent trade-off, and it'll make the pricing go from 30K down to pretty close to the free tier. One of the drawbacks is that it makes writes to the UI a little bit slower because we have to wait for that Cloud Function to finish before the document is updated, but in this case it makes a ton of sense because the vast majority of users are reading data and not changing it.

```javascript
const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();

exports.aggregateDonations = functions.firestore
    .document('donations/{donationId}')
    .onCreate(async (snap, context) => {
        const newDonation = snap.data();
        const donationAmount = newDonation.amount;
        
        const aggRef = admin.firestore()
            .collection('aggregation')
            .doc('donations');
        
        await aggRef.set({
            totalAmount: admin.firestore.FieldValue.increment(donationAmount),
            totalCount: admin.firestore.FieldValue.increment(1),
            lastDonations: admin.firestore.FieldValue.arrayUnion({
                amount: donationAmount,
                name: newDonation.name,
                timestamp: admin.firestore.FieldValue.serverTimestamp()
            })
        }, { merge: true });
    });
```

I'll go ahead and initialize Firebase Cloud Functions in this project, and I'm also using the new Node 8 runtime, which allows me to use `async/await` in just a plain JavaScript function. We'll bring in the admin database and then we'll want to listen to every new donation document that is created in that Firestore collection.

When a new document is created, we'll just want to update the aggregated data for that collection. So we're no longer displaying the actual donation documents, but instead we're displaying the aggregated document based on that collection. There is no best practice for this, but generally what I do is I save a document in a collection called "aggregation" and the ID for that document matches the collection that we're making calculations on. You really just want to save the bare minimum amount of information you need to make calculations in the UI.

In our case, we just need to show the average and the total, so we can calculate these by taking the current aggregated total and then add it to the amount of the new donation, and then we can take the total count and just add one to it. We'll also save the last five donations so we can show those in the view as well, and we'll only have to execute one document read instead of five, which can make a pretty big difference if you have two million users.

The nice thing about Firestore is that it's easy to anticipate your pricing. Let's imagine that every user reads about ten documents per visit. That would be about 20 million document reads per 2 million users, or about $25 per 2 million sessions—a savings of about 99.9% from the startup's initial query setup.

I'm gonna go ahead and wrap things up there. If this video helped you, please like and subscribe, and if you want to learn how to get a quality app shipped to production, consider becoming a Pro member at AngularFirebase.com. You'll get a free copy of my book, access to my courses, and a whole bunch of other free stuff. Thanks for watching and I'll talk to you soon.

---

## Firebase Database Rules Tutorial

Security is a critical concern for any web application. A secure app must prevent unauthorized database operations as well as validate the integrity of incoming data. Firebase allows you to define database security logic in a JSON file that corresponds to the structure of your database. The NoSQL database is essentially just a series of nodes, and each node can have its own validation and security rules.

For example, you might have some data that's accessible to everybody that visits the site, or you might have some data that should only be accessed by authenticated users, or other data that's only accessible to the user that created it. In this lesson, I'm going to go through all these different scenarios and show you how to implement these security-based database rules.

You can define Firebase rules directly from your Angular project or from the Firebase console. Personally, I prefer using the Firebase console because you can send test requests to make sure that your rules are working properly.

There are three types of rules you can set:

1. **Read**: Controls access to data
2. **Write**: Controls the ability to create, edit, or delete data
3. **Validate**: Controls the format of data

You can use any combination of these rules together or none of them at all.

There's also a series of variables that give you access to Firebase resources:

- `auth`: Gives you access to the user authentication state
- `root`: Gives you access to the root node of the database
- `data`: Gives you access to the data as it appears before the operation takes place
- `newData`: Shows you how the data will appear after an operation takes place
- `now`: Gives you the UNIX timestamp for the current time

There is also a wildcard variable that you can use to reference any child key throughout the database.

Now let's run through some of the most common security scenarios you might run into.

**1. Disable all security (nobody can read or write):**

```txt
{
    "rules": {
        ".read": false,
        ".write": false
    }
}
```

**2. Allow anybody to read or write:**

```txt
{
    "rules": {
        ".read": true,
        ".write": true
    }
}
```

**3. Limit access to only authenticated users:**

```txt
{
    "rules": {
        ".read": "auth != null",
        ".write": "auth != null"
    }
}
```

**4. Limit users to content that they created:**

```txt
{
    "rules": {
        "users": {
            "$uid": {
                ".read": "auth != null && auth.uid == $uid",
                ".write": "auth != null && auth.uid == $uid"
            }
        }
    }
}
```

**5. Only allow users flagged as moderators to write:**

```txt
{
    "rules": {
        ".write": "root.child('users/' + auth.uid + '/moderator').val() === true"
    }
}
```

**6. Validate the integrity or format of incoming data:**

```txt
{
    "rules": {
        "posts": {
            "$postId": {
                ".validate": "newData.child('title').isString() && newData.child('title').val().length > 0 && newData.child('title').val().length <= 140"
            }
        }
    }
}
```

**7. Use `now` to validate time constraints:**

```txt
{
    "rules": {
        "posts": {
            "$postId": {
                ".validate": "newData.child('timestamp').val() <= now"
            }
        }
    }
}
```

**8. Validate that new data has certain child attributes:**

```txt
{
    "rules": {
        "posts": {
            "$postId": {
                ".validate": "newData.hasChildren(['title', 'body', 'timestamp'])"
            }
        }
    }
}
```

**9. Validate the existence or non-existence of data:**

```txt
{
    "rules": {
        "posts": {
            "$postId": {
                ".write": "data.exists() === false", // Only allow create, not update
                ".validate": "newData.hasChildren(['title', 'body', 'timestamp'])"
            }
        }
    }
}
```

A common pitfall with Firebase rules is that once you grant access to a resource, it can't be revoked somewhere further down the tree. So you always want to err on the side of caution and only grant access when specific conditions have been met.

In this example, you can see that we granted access initially but then try to deny access later in the tree to only authenticated users. When we run a test to this rule, we see that it fails and grants access to the user that should not have access. So when we reverse this around and deny access initially, we can see that the rule then does work.

```txt
// Wrong - access granted at root, can't be revoked
{
    "rules": {
        ".read": true,
        "private": {
            ".read": false
        }
    }
}

// Correct - access denied at root, granted only where needed
{
    "rules": {
        ".read": false,
        "public": {
            ".read": true
        }
    }
}
```

That's it for database rules. Thanks for watching.

---

## Firestore Security Rules - How to Hack a Firebase App

I can hack into your Firebase app in about 10 seconds, then steal and delete all your data—assuming you fail to set up back-end security rules. Allow me to show you: all I have to do is pull up an app and go into the Chrome developer tools. Under the network tab, find a request coming from Firebase, open up the headers, and find the corresponding project ID. From there, I can just go to the command line and run a `curl` delete request to the Firebase REST API and start wiping out this app's database.

If you deploy a Firebase app without backend rules, anybody can do this to your app as well. Today I'm going to show you how to keep your Firestore database secure by writing expressive, easy-to-understand back-end security rules.

To get started, you'll want to go to the Firestore database and then open up the Rules tab. Rules are defined in their own special language that somewhat resembles JavaScript. Currently, the arrows are pointing to the root of our database, and all of our rules logic will be defined inside this block.

Then we use the `match` keyword to point to paths in our database where we want to apply rules. In this case, we're using `{document=**}` to match every single document in the database. Then we use the `allow` keyword followed by the operation that we want to set a rule for—in this case, `read, write`. If we leave it blank, it's going to allow those operations, or we can write an expression that returns `true` or `false` to apply some actual rule logic to this route. For example, if we wanted to completely lock down all documents, we could say `if false`, and then nobody could read or write from the client-side.

```txt
rules_version = '2';
service cloud.firestore {
    match /databases/{database}/documents {
        match /{document=**} {
            allow read, write: if false;
        }
    }
}
```

Now our app is 100% secure, but that's a little too secure. Now we're going to write some rules that perform logic based on user authentication, the underlying data, the incoming request, time, etc.

First, let's look at the various types of requests that we can lock down:

- `get`: Applies to reading a specific document
- `list`: Applies to a collection query

Those are our read rules. Then our write rules:

- `create`: Applies to creating new data
- `update`: Applies to modifying existing data
- `delete`: Applies to removing data

In addition, we could say `allow read`, which would just combine get and list, or we could also say `allow write`, which would combine create, update, and delete into a single rule.

The first thing to make note of is the `{document=**}` special syntax. That is going to tell your rules to cascade down to all subcollections and anything nested under that path. That's useful when you have a rule that's applied to many different collections, such as verifying a user is authenticated.

You can also make your rules very specific. For example, we can point to a specific document using that document ID. All you have to do is hard-code it directly into the path and then write the corresponding rules. That can be useful sometimes, but the single most useful matcher is the wildcard ID. Instead of hard-coding the ID, we just add brackets with a variable name that we can evaluate as the ID at runtime. By setting `{productId}` right here, we can use that as a variable that represents the document ID, then we can evaluate that ID in the actual allow statement.

```javascript
rules_version = '2';
service cloud.firestore {
    match /databases/{database}/documents {
        match /products/{productId} {
            allow read: if true;
            allow update, delete: if request.auth != null;
        }
    }
}
```

I'd also like to point out that your rules are secure by default. So unless you explicitly allow an operation, it's going to be blocked by Firestore. In my demo here, I'm allowing the user to read the documents, but only delete a document if they are logged in. We can figure that out by looking at the `request` object that is built into the rules environment. The `request` object is very important, and for one, it gives us information about the current user. To simply see if the user is logged in, we can see if `request.auth != null`.

That's pretty cool, but the thing I don't like about it is that it doesn't read very well. That brings me to my favorite part of Firestore rules: the ability to write your own custom functions. Functions allow us to repurpose our rules in a way that's DRY and readable. So instead of writing `if request.auth != null` a whole bunch of times, I'm going to write a function called `isSignedIn()`. The function will just return the `request.auth != null` statement, then we can replace it on the `allow` line and now it just reads like a plain English sentence that anybody can understand.

```javascript
rules_version = '2';
service cloud.firestore {
    match /databases/{database}/documents {
        function isSignedIn() {
            return request.auth != null;
        }
        
        match /products/{productId} {
            allow read: if true;
            allow delete: if isSignedIn();
        }
    }
}
```

My goal from here on out is to give you a bunch of helper functions that you can easily reuse in your own project.

The next thing we might want to do is determine whether or not a user is the owner of a certain document. A good example might be a user profile where all users can read other users' profiles but only the owner can write to it.

```javascript
rules_version = '2';
service cloud.firestore {
    match /databases/{database}/documents {
        function isSignedIn() {
            return request.auth != null;
        }
        
        function isOwner(userId) {
            return request.auth.uid == userId;
        }
        
        match /users/{userId} {
            allow read: if isSignedIn();
            allow write: if isOwner(userId);
        }
    }
}
```

For this to work, it's important that the document ID matches the user ID. If you've seen my authentication tutorials, you'll know how to do that. Then when defining this function, all we have to do is look at the `auth.uid` on the request and compare it to the user ID on that document that we passed as the argument. If the IDs are the same, then we know that the current user is the owner of this document.

We can actually get a lot more sophisticated. Let's say we want to determine whether or not a user has a verified email. I'm going to use an `&&` statement to chain another function to our rule. With an `&&` statement, both functions will need to return `true` for this rule to pass. You can also chain things together with an `||` statement to check if only one of the conditions is true. But in this case, we want to make sure that the user is the owner and that they have a verified email.

```javascript
function isVerified() {
    return request.auth.token.email_verified == true;
}

match /users/{userId} {
    allow write: if isOwner(userId) && isVerified();
}
```

Like I mentioned before, the `request` object has all kinds of useful information. In this case, we're going to look at the `token` on the auth object that contains an `email_verified` property of true or false. We can also see when a user signed up, if they're anonymous, if they have a phone number, to compose all kinds of other useful rules.

Another common thing you'll need in your rules is to know what the existing data looks like as compared to the incoming data. To get the existing data, you can use the `resource` keyword followed by `data`. But try not to confuse that with `request.resource.data`. I recommend writing functions as `existingData()` and `incomingData()` just to make this very explicit and clear, because these are easy to mix up, and it's really important that you don't mess up your back-end rules.

```javascript
function existingData() {
    return resource.data;
}

function incomingData() {
    return request.resource.data;
}
```

When might you need existing data? A common use case would be if you have a certain document that maybe gets locked after it's published. If we jump up to the products path, we can look at the existing product document and we'll make sure that it's not locked before running the update. Checking existing data is usually most important when your users can control whether or not a document should be modified at some point.

```javascript
match /products/{productId} {
    allow update: if !existingData().locked;
}
```

When it comes to incoming data, there's all kinds of validation rules that we can apply to our underlying data structure. Let's imagine that our product document has a price that must be greater than $10. So if the user tries to send an update where the price is less than $10, we're going to cause this update to fail.

```javascript
match /products/{productId} {
    allow create: if incomingData().price > 10;
    allow update: if incomingData().price > 10;
}
```

Now switching gears, I want to revisit some concepts about rule-based user authorization. In that lesson, we saved information about the user's role on their user document, and we need to read that document when applying a rule to various parts of the database. This document is not going to be available on the user object, so we're going to need a different mechanism to read the document whenever needed. The rules environment has a `get()` keyword that will read a document by pointing to a specific path.

```javascript
function getUserData() {
    return get(/databases/$(database)/documents/users/$(request.auth.uid)).data;
}

function isAdmin() {
    return getUserData().roles.admin == true;
}

function isEditor() {
    return getUserData().roles.editor == true;
}

match /products/{productId} {
    allow write: if isAdmin() || isEditor();
}
```

We need to use the absolute path, so this gets pretty verbose, but if you put it into a function, then it's not too bad. We write out the path like normal and then use `$( )` and interpolate the `request.auth.uid`. This gives us the current user's document in Firestore, which contains information about their authorized roles.

Now let's use this function to authorize a user to update a product. We can read the document and then we have an object of roles, so we can get all of the keys from that object by calling `keys()` on it, then `hasAny()` will check if the user has any of these authorized roles, such as editor or admin. You can also use `hasAll()` to make sure that the user has all of these roles. At the end of the day, that gives you a very simple solution for implementing rule-based user authorization.

Another interesting thing to think about is how time impacts your database security. A common scenario is to throttle the amount of data that a user can create during a certain duration of time. We can get the current time of any request by just calling `request.time`. Then there's a `duration` helper that we can use to operate on the timestamp.

```javascript
function canCreate() {
    return request.time > existingData().createdAt + duration.value(60, 'seconds');
}

match /products/{productId} {
    allow create: if request.time > resource.data.createdAt + duration.value(60, 'seconds');
}
```

For example, we want to make sure the request time comes after the created at timestamp plus a duration of 60 seconds. In other words, the user can only write to a product document every 60 seconds. Duration just allows you to add a number of seconds, minutes, or hours and compare them to a Firestore timestamp.

I'm going to go ahead and wrap up there. Hopefully this helps you avoid becoming the next major data breach victim. If this video helped you, please like and subscribe, and if you're ready to take things to the next level, consider becoming a Pro subscriber at AngularFirebase.com. You'll get a whole bunch of exclusive content and direct access to chat with me on Slack. Thanks for watching and I'll see you soon.

---

## Firestore Rules Testing with the Emulator - New Feature

Firebase Summit wrapped up a few days ago, and although I wasn't able to make it in person, they did announce a bunch of cool new features. The feature that is most exciting to me is the local emulator for Firestore and the real-time database. The emulators allow you to run an instance of your database locally, meaning you can build up a test suite around your security rules. This not only speeds up development time but it also increases the integrity of your back-end security.

In today's video, you'll learn how to set up the emulator and build out a full test suite using Jest. If you're new here, like and subscribe and make sure to grab the full source code from AngularFirebase.com.

Now before we get going with the emulator, I'd also like to point out that Firebase announced a new project management API. This API makes it possible for apps to manage Firebase projects of other users. For example, you can now deploy your Firebase projects directly from StackBlitz or Glitch. But the more exciting thing going on there is that you can use this project management API to build your own apps that do the exact same thing. So let me know in the comments if you want to see that covered in a future video.

So now let's get started talking about the emulator. The emulator just runs Firestore or the real-time database locally on your machine. This means you can now simulate interaction with the database without actually having to run it in the cloud. This makes it so much easier to be confident that a complex set of security rules are working the way that they should.

I'm gonna go ahead and set this project up with just vanilla JavaScript and Jest as the testing library. The reason I choose Jest is because it's very developer-friendly and also really good at testing asynchronous code.

To start testing your rules in isolation, I'd recommend starting from a brand new directory and then install the latest version of Firebase Tools.

```bash
npm install -g firebase-tools
firebase init firestore
```

That will pull in your existing security rules from whichever project you select. From there, you can run `npm init` to set up a `package.json` in this folder. Then after that, we can install our testing utilities, which include `@firebase/testing` and `jest`.

```bash
npm install --save-dev @firebase/testing jest
```

Then we'll give us a directory structure that looks something like this. I've also created a `spec` folder that includes our testing files. All of our testing code will be written there, and the thing we're actually testing is this `firestore.rules` file.

If you're not already familiar with Firestore security rules, I recommend checking out episode 92 where I teach you all about rules and how to hack a Firebase app. And one additional pro tip I have for you here is to install the Firebase Security Rules plugin for VS Code to get syntax highlighting and autocomplete while you write out your rules.

Now there are a few additional steps to install the emulator. You can do it directly from the command line with the instructions here, or you can install the Java JAR file directly. You'll probably wanna go with the command-line option, but in either case, you need to have Java installed on your system.

```bash
firebase emulators:start
```

Now I want to show you what a basic test run will look like. We have two terminal windows set up here. On the left side, we'll go ahead and run the emulator, which we can do with `firebase emulators:start --only firestore`. That will run the local emulator in the background—you really just need to keep this in mind for debugging if it's not behaving the way you expect. Then on the right side, we can run the Jest command to run our actual specs.

```bash
npm test
```

I've been working with the emulator for a couple days now, and I want to start this video off by giving you some helpers that will just make your test easier to write. We're going to be writing a lot of async functions, so if you haven't seen the `async/await` video, make sure to check that out as well.

The first helper function is called `setup()`, and this will create an instance of the emulated Firestore database. It also has the option to take an auth object, which will create a fake user, and also mock data that will be written to the database when it's initialized. Every time you initialize a test database, you'll want to give it a unique project ID. You can do this easily by just making your project ID a random number or a date/time stamp.

```javascript
const firebase = require('@firebase/testing');

function setup(auth, data) {
    const projectId = `rules-test-${Date.now()}`;
    const app = firebase.initializeTestApp({ projectId, auth });
    const db = app.firestore();
    
    // Write mock data before applying rules
    if (data) {
        for (const key in data) {
            const docRef = db.doc(key);
            await docRef.set(data[key]);
        }
    }
    
    // Apply security rules
    await firebase.loadFirestoreRules({
        projectId,
        rules: fs.readFileSync('firestore.rules', 'utf8')
    });
    
    return db;
}
```

From this point, you'll want to go ahead and call `firebase.initializeTestApp()`. It's important to note that when you initialize the app for the first time, it will not have any security rules applied to it. This is actually very useful because we can seed the database with some mock data before the rules are applied to it. You can also provide a user context, which would just be an object with a user ID that you could then use to test your rules.

The way I seed the database is I provide a data object where every key in that object is the path to the document, and then the value is the data that we want to write to the database. This makes it really easy to seed the database because we can just loop over the keys in that object and then write the data to their corresponding paths.

Now that we have the mock data seeded in the database, we'll go ahead and apply the security rules. That can be done by calling `loadFirestoreRules()` and then we'll want to use the file system to point to the actual raw rules file. Finally, we'll return the actual database instance from this method so we can use it throughout our specs.

Now that we have our setup done, I'm also going to export a function called `teardown()` which will just look for all the Firebase apps that were created on this test run and then delete them once the tests are finished.

```javascript
async function teardown() {
    await firebase.clearFirestoreData({ projectId: 'rules-test' });
    // Delete all apps
}
```

Now let's look at how we can use them in an actual test. You typically want your database to be secure by default, which means that you'll have `allow read, write: if false` at the very top level of the database. This means that all paths are locked down by default unless you specifically allow access to them.

Let's go ahead and test that this actually works by first importing our `setup()` and `teardown()` methods. Then Firebase provides us with two test utilities that we can use to determine whether or not an operation was successful or failed.

```javascript
const { setup, teardown } = require('./helpers');

describe('Firestore security rules', () => {
    let db;
    
    beforeAll(async () => {
        db = await setup();
    });
    
    afterAll(async () => {
        await teardown();
    });
    
    test('should deny read and write to unauthorized collection', async () => {
        const docRef = db.collection('private').doc('test');
        await expect(docRef.get()).toDeny();
        await expect(docRef.set({ data: 'test' })).toDeny();
    });
});
```

The first thing we'll do is `describe` our test suite, which is just our database rules. Then we'll declare the database as a global variable that we can reuse throughout the tests. Then we can use the `beforeAll` hook to define the database with our `setup()` method that we defined in the helpers file. The thing we actually want to test here is that our database is secure by default, so if we try to read or write to any random collection, it should give us a permission denied error. And after all the tests run, we'll also want to run our `teardown()` method to delete those app instances.

In Jest, you can write a test by using the `test()` method and then describing what you're testing. In this case, "the operation should fail when reading or writing to an unauthorized collection." There are a few different ways to write your actual tests, and this really just boils down to the developer's preference. I would definitely recommend making this an `async` function if you like readable code.

Then the Firebase assertion helpers will take a promise as their argument, such as a document read. If the read is blocked by security rules in this case, then this promise will resolve, but if the read is successful, then the promise will be rejected. All we have to do is add the result to an expectation, and our first test is completed.

If you want to make your code even more concise, you can actually just inline the `await` statement directly in the expectation. That'll give you a nice and concise single-line test, but these get very hard to read as your tests get more complex.

To give you one more option here, which is slightly more advanced, that's creating your own custom matcher. With Jest, we can do `expect.extend()` and then we can pass our read directly into `expect` and then we can resolve it as a custom matcher that will either be `toDeny()` or `toAllow()`. Basically, every test that you write will be checking whether or not a document operation was denied or allowed, so having a custom matcher here is super useful because it not only keeps your code concise but also readable.

```javascript
expect.extend({
    async toAllow(promise) {
        try {
            await promise;
            return { pass: true, message: () => 'Expected operation to be allowed' };
        } catch (error) {
            return { pass: false, message: () => 'Expected operation to be allowed, but got: ' + error.message };
        }
    },
    async toDeny(promise) {
        try {
            await promise;
            return { pass: false, message: () => 'Expected operation to be denied, but it was allowed' };
        } catch (error) {
            return { pass: true, message: () => 'Expected operation to be denied' };
        }
    }
});
```

Now I'm going to open up our comment spec, which defines the rules for our comments collection. In this particular app, a user needs to be authenticated to view comments, and when writing a comment, it must have a user ID that matches the auth user ID.

If we look at the actual rules logic, you can see we're allowing reads if `request.auth.uid != null`, and then we're allowing writes if the `uid` is equal to the `request.resource.data.userId`. In other words, the document that the user is trying to write to the database has the same user ID as the actual authentication object user ID.

Ensuring that these writes fail is pretty easy. All we have to do is set up the database with an authenticated user, and then we can make a reference to our collection and expect that that read or write is denied. But it's even more important that we verify that the operations are allowed when the user has the proper credentials.

```javascript
describe('Comments collection', () => {
    test('should deny read when not authenticated', async () => {
        const db = await setup(null);
        await expect(db.collection('comments').get()).toDeny();
    });
    
    test('should allow read when authenticated', async () => {
        const db = await setup({ uid: 'user1', email: 'user1@test.com' });
        await expect(db.collection('comments').get()).toAllow();
    });
    
    test('should allow write with matching userId', async () => {
        const db = await setup({ uid: 'user1' });
        await expect(
            db.collection('comments').add({ text: 'Hello', userId: 'user1' })
        ).toAllow();
    });
    
    test('should deny write with non-matching userId', async () => {
        const db = await setup({ uid: 'user1' });
        await expect(
            db.collection('comments').add({ text: 'Hello', userId: 'user2' })
        ).toDeny();
    });
});
```

So that's how you test basic user authentication logic. In the next step, we'll look at how we can seed the database with mock data and handle things like role-based access control.

Now going back to our rules, I have a function here called `getUserData()` which will read a document in the users collection in the database. So in order to test this function, we'll need to first seed our database with some mock data for the user. Then in that document, we'll have an object that has different roles that the user can have, such as an admin role.

Now in our projects collection, we can see if the user has this admin role, and if they do, we'll allow access. And then we could also do the inverse of this and have the actual document itself define who has access. In that case, we would be building an access control list, and we would check if the `resource.data` has any members with the current `auth.uid`.

```javascript
describe('Projects collection', () => {
    test('should allow admin to read', async () => {
        const data = {
            'users/user1': { roles: { admin: true } }
        };
        const db = await setup({ uid: 'user1' }, data);
        await expect(db.collection('projects').get()).toAllow();
    });
    
    test('should allow members to read project', async () => {
        const data = {
            'projects/project1': { members: ['user1'] }
        };
        const db = await setup({ uid: 'user1' }, data);
        await expect(db.doc('projects/project1').get()).toAllow();
    });
});
```

The last thing I want to show you is how to set up the mock data. We defined this earlier in the `setup()` function, and we're going to create an object where each key in that object is the path to the document, then its value is the object that we want to write to the database. For example, we might have a user that has an admin role, or you might have a project that has an access control list with a certain user in it.

Now when we set up the database, we can add the first argument as the authenticated user, and in the second argument will be the mock data object that will automatically seed our database with the required data, and then we can test it in relation to the authenticated user.

Writing solid security rules is essential to securing your Firebase app. I am super excited about the emulator because it makes testing rules much easier and reliable, especially when you're dealing with a big complex app.

I'm gonna go ahead and wrap the video up there. If it helped you, like and subscribe, and if you want to take your development to the next level, consider becoming a Pro member at AngularFirebase.com. You'll get access to all kinds of exclusive resources designed to help you build and ship your app faster. Thanks for watching and I'll talk to you soon.

---

## Firebase Extensions Quickstart

Today at Firebase Summit, a big new feature was announced: Firebase Extensions. Imagine if the cloud had something like a WordPress plugin system where you can install or opt in to specific features based on the needs of your application. With this initial release, we have nine plugins that handle things like image resizing, distributed counters, transactional email, and more. And once again, Firebase has made a bunch of my past videos obsolete. I'm not too upset about that, so today I want to show you how to not write code by using Firebase Extensions.

If you're new here, like and subscribe, and consider becoming a Pro member at Fireship.io if you're serious about building apps on the Firebase platform.

To get started, you'll need to have a Firebase project, and if you go down here to the bottom, you'll see a new option for Extensions. Let's go ahead and install the first one we see: Resize Images. Now unfortunately for me, about a year ago I created a video about resizing images with a Cloud Function, but this extension provides the exact same functionality with no effort on my part, and it's tested and maintained by these smart people at Google.

Let's go ahead and click Install, and you'll see it takes us to a page to configure the extension. The first thing it'll have you do is review the architecture or APIs enabled by this extension. When it comes to image resizing, you'll need to have a Cloud Storage bucket and then a Cloud Function to handle the resizing after a file is uploaded to that bucket. Go ahead and click Next, and then it will have you review the access granted to the extension. Firebase will automatically create the appropriate service account that has IAM roles assigned for whatever resources this extension needs.

In the third step is where we configure and customize the behavior of the extension. In this case, we'll go ahead and have it generate thumbnails for 200, 500, and 1000 pixel sizes, and we'll go ahead and specify a directory in the bucket named "thumbs" which is where the thumbnails will be saved.

It will take a few minutes to install because what it's doing under the hood is deploying a Cloud Function to your project. After it's complete, you'll be able to review the configuration details, and then if you go to the Functions tab, you'll see that Cloud Function deployed in your functions list. If you're really interested in how the function works under the hood, you can go to the GCP console → Cloud Functions, click the Source tab, and then you can see the full source code for the function. All of the extensions are open sourced, so you can see them on GitHub as well.

And hopefully in the near future, they'll open the system to third-party developers, meaning you could extend and potentially monetize the Firebase platform as a developer. But I'm really just speculating there—I have no idea if or when that'll happen.

So now that we have this extension installed, let's go into our storage bucket and upload a file there and see what happens. You can see our storage bucket is completely empty, and I'll go ahead and upload the cover image for this video. After the upload is complete, we'll go ahead and refresh the page, and you'll now see we have a "thumbs" directory here that has magically resized this image to the sizes that we specified. So if you have an app that handles high-resolution file uploads, this extension gives you an incredibly simple pipeline for resizing and optimizing those images.

Now let's go ahead and take a look at a second extension that makes another one of my videos obsolete, and that is the Translate Text extension. This particular extension works with Google's Cloud Translation API, and that is a paid API, although it does have a free tier, so you need to at least have a billing account set up and be on the Blaze plan for this Firebase project.

We can go ahead and follow these same steps as before, but I'm also going to add Japanese and Arabic language codes to the translations (there are over 800 different language codes for you to choose from). Now this extension will be looking for a collection in Firestore—we'll go ahead and call that "comments"—and then when that document is created, it will look at the `text` field on the document and then translate the text into an object called `translated`.

Let's go ahead and give that a couple minutes to install and then head over to the Firestore database. We'll create the comments collection, add a document to it that has a `text` property on the document, and after it's created, it should automatically translate that text.

Now this should happen in a matter of seconds, but nothing actually happened here. So what went wrong? Is our Firebase extension broken, or did I do something wrong? We can find out by going to the Cloud Function logs. What you'll notice is that most of the translations ran properly except for the Japanese language code, and so this was actually my fault—"JP" is not the proper language code, it's actually "JA". And I wanted to show you this because extensions aren't failsafe. If you don't add the right configuration options, they won't work properly.

We can fix the issue by going back to the Extensions tab and reconfiguring the extension's parameters. I'll just go ahead and change the language code from "JP" to "JA", and then we just have to wait a couple minutes for those changes to propagate, or for the underlying Cloud Function to be redeployed.

Now if we go back to Firestore and add a new comment to the comments collection, you'll see it translates the text in no more than two seconds. So it is incredibly awesome to just enable that kind of feature with a click of a button.

Now I have to admit that building a translation feature from scratch really isn't that big of a deal—it's just a simple API call that you can make from your back-end code. So the translation extension is really just a minor convenience in my opinion. However, something that's not so trivial is setting up a distributed counter when you have an extremely high volume of writes going to a single document.

Normally, Firestore limits you to about one write per second, which you can burst above. But what if you have a social media app and you have an extremely viral post that's generating 10,000 likes per second? Handling a massive volume of writes like that would require you to shard the database and also carefully aggregate the count across those shards. Needless to say, it's not exactly an easy process.

But now there is an extension for that. Let's go ahead and install the Distributed Counter extension, and it's going to install three different Cloud Functions in this project. Then after the installation is finished, there will be a few additional steps to take on your part. In this particular case, you'll need to update your Firestore security rules so that write access is granted to that shards collection, and then it will also give you a command to run to set up a cron job in your Google Cloud Platform project. Its job is to ping the controller function to make sure that these shards are scaled properly. And last but not least, it gives you a script that you can use in your front-end code, so it's also extending the Firebase JavaScript SDK.

Now this is a feature that's not required by a lot of apps, but if your app is seeing a huge volume of writes, you'll probably want to get this implemented very quickly because it means your app is scaling up quickly—and having something packaged up and ready to go like this is extremely valuable.

I'm gonna go ahead and wrap things up there. I feel like I don't have much else to talk about because extensions are just so easy. But in the future, we'll look at some more complex examples with actual front-end framework integrations. Make sure to let me know what you think about Firebase Extensions in the comments. Thanks for watching and I will talk to you soon.

---

## Image Resize Cloud Function

Today we're going to build a Cloud Function that's capable of resizing an image into multiple thumbnails after it's initially uploaded. This is one of the most commonly needed features for a Cloud Storage bucket, but doing it requires some pretty advanced Node.js code. In today's video, we'll build this Cloud Function from scratch and do everything we can to optimize performance for the fastest possible execution.

If you're new to the channel, like and subscribe, and if you want to get really good at Cloud Functions, consider enrolling in my Cloud Functions Master Course which was just released yesterday. The course is free if you're already a Pro member, but if not, I'll go ahead and leave a discount code in the video description as well.

To get started, I am assuming that you have the Firebase command-line tools installed. Then we can run `firebase init functions` in any existing project. I'm going to select TypeScript here, but you could also select JavaScript. I would recommend that you use the new Node.js 8 runtime because we'll be using a lot of `async/await` syntax here, and that's not available in the default Node 6 runtime.

```bash
firebase init functions
```

Once that's done, we can see the `functions` directory, and then we have a couple of dependencies to install here. The Cloud Functions environment by default doesn't have tools set up for you to download files from a storage bucket, but we can install the Google Cloud Storage Node.js client to take care of that for us.

When a storage Cloud Function is triggered, it doesn't give you access directly to the file, but instead it just gives you some information about the file that was uploaded. So we'll need the Google Cloud Storage library to actually download it, resize the image, and then re-upload those back to the bucket.

We're also going to install a library called `sharp` because it's four to five times faster than the ImageMagick library that's installed in the Cloud Functions environment. If you've ever used ImageMagick in a Cloud Function before, you'll know that it's pretty cumbersome. Sharp is just way more developer-friendly—it's promise-based and we'll be able to do all of our resizing with a single line of code.

The last dependency I'll install is `fs-extra`, which is a promise-based version of the Node file system that tends to be much more easy to work with in a Cloud Functions environment.

```bash
npm install @google-cloud/storage sharp fs-extra
```

Let's go ahead and install that with NPM, then we'll have everything in place we need to work with files in a developer-friendly way.

The goal of this function is to listen for a file upload to be finalized. When that happens, it will take the source file, resize it into multiple different sizes that you can specify, and then re-upload them into that same directory in the bucket.

One thing that's really important to keep in mind here is that when you have a storage Cloud Function that gets triggered on `finalize`, that will get triggered for every single file that gets uploaded to this bucket, including the thumbnails that we upload from the function itself. That's really important because we need to give our code a certain exit point to know when to not upload a file, because otherwise we'll end up in an infinite loop. If you create an infinite loop, your bucket will end up with thousands of new files uploaded to it, and it won't stop uploading until it reaches the quota limits. If you don't catch it early, you might rack up some unnecessary charges on your Firebase bill.

Now we'll go ahead and jump into the code. Just to warn you, the most complicated thing about this function is keeping track of the different file paths between the local function's file system and the storage bucket.

```typescript
import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import * as path from 'path';
import * as os from 'os';
import * as fs from 'fs-extra';
import * as sharp from 'sharp';
import { Storage } from '@google-cloud/storage';

admin.initializeApp();
const storage = new Storage();

export const generateThumbs = functions.storage
    .object()
    .onFinalize(async (object) => {
        // Get file information
        const bucket = storage.bucket(object.bucket);
        const filePath = object.name;
        const fileName = path.basename(filePath);
        const fileDir = path.dirname(filePath);
        const workingDir = path.join(os.tmpdir(), 'thumbs');
        const sourceFile = path.join(workingDir, 'source.png');
        
        // Exit early if already a thumbnail
        if (fileName.startsWith('thumb_')) {
            return false;
        }
        
        // Exit early if not an image
        if (!object.contentType || !object.contentType.startsWith('image/')) {
            return false;
        }
        
        // Create working directory
        await fs.ensureDir(workingDir);
        
        // Download source file
        await bucket.file(filePath).download({ destination: sourceFile });
        
        // Generate thumbnails
        const sizes = [200, 400, 800];
        const uploadPromises = sizes.map(async (size) => {
            const thumbName = `thumb_${size}_${fileName}`;
            const thumbPath = path.join(workingDir, thumbName);
            
            // Resize image
            await sharp(sourceFile)
                .resize(size, size, { fit: 'cover' })
                .toFile(thumbPath);
            
            // Upload thumbnail
            const destination = path.join(fileDir, thumbName);
            return bucket.upload(thumbPath, {
                destination: destination,
                metadata: {
                    contentType: object.contentType,
                    metadata: {
                        original: filePath
                    }
                }
            });
        });
        
        // Wait for all uploads to complete
        await Promise.all(uploadPromises);
        
        // Clean up temporary files
        await fs.remove(workingDir);
        
        return true;
    });
```

First, we'll instantiate the storage client, which we'll use to download and upload files. Then every Cloud Function has a temporary directory that you can write files to. The way you access it is with the `os.tmpdir()` method from Node. We'll also import a couple of helpers from Node: `path.join` allows us to join paths together, and `path.dirname` allows us to get the directory from a file name. And lastly, we'll bring in `sharp` and `fs-extra` that we installed earlier.

We can give the Cloud Function a name of `generateThumbs` and we'll have it run on the `onFinalize` event on the storage bucket, which just means that a file was fully uploaded somewhere in the bucket. We'll be awaiting a whole bunch of different promises in this function, so we'll make the callback on the function itself an `async` function.

We need to tell the Cloud Storage client which bucket to use to upload and download files, which we can just get from the object that triggered this function. Then we have a handful of different variables that we need to define here just to keep track of the paths in the storage bucket and in the local system. We can get the full path to the file in the bucket by calling `object.name`, then we'll make a reference to that file name as well, and we'll also want to make reference to the directory that this file came from because that's eventually where we're going to upload our thumbnails to.

Now we need to download the source file to a working directory, and then we'll also need to save our thumbnails in a working directory temporarily as well. So what I'm going to do is create a new directory in a temporary directory called "thumbs" because we'll eventually want to delete this once we exit the function just to clean everything up. And lastly, I'll define a path for where we're going to download the source image, which I'll just call `source.png`.

At this point, we need to set up our break point to avoid causing an infinite loop. The concept is exactly the same as a recursive function in programming fundamentals. We want to exit from this function early if it's been triggered by an image that's already been resized, and we'll figure that out by using a "thumb_" prefix—if that string is present in the file name, then we just want to exit because we know that it's already been resized. At this point, we can also check if the content type is not an image—in that case, we'll also want to exit early. You can exit from a function by just returning `false`, and that will prevent the execution of any code that comes after it.

Now that we have the initial setup done, we just have a series of steps to go through that are pretty straightforward if you look at them step by step:

1. Make sure that our working directory exists (otherwise we'll get an error if we try to use it). We can do that with `fs.ensureDir()`.

2. Download the source file to that working directory, which we'll do with the GCS library. We can `await` the `bucket.file().download()` to the path that we defined in that working directory.

3. Resize it to the thumbnail sizes that we want. We'll set up an array of different thumbnail sizes, then we'll map that array to an array of promises where each promise is an upload operation back to the bucket. We can run those promises concurrently, which should improve performance especially if you have a lot of different thumbnail sizes.

Each thumbnail will have that "thumb_" prefix followed by its size in the original file name, then we'll define the full path to the working directory where we'll save that file. When you call `map()` on an array, it's just looping over its values, so what we'll do here is `await` the Sharp library to resize the image and save it to the local file system.

We do that by just passing it the original source image, calling `resize()` with the size we want it to be, and you can also call a whole bunch of different other methods here in Sharp (resizing like this will crop the image from the center and size it to these dimensions). Then we say `toFile()` with the thumbnail path.

1. The last thing we'll do in this `map` operation is return the `bucket.upload()` with this newly saved file, then we'll set the destination to the original file's destination with this new file name. So that gives us an array of promises.

The only thing we have to do is run them, which we can do by saying `await Promise.all()` with these upload promises. That will run the uploads concurrently.

1. Once that's complete, the last step is to just delete these files from the file system since they're no longer needed. We'll go ahead and return from the function with `fs.remove()` on the working directory.

Now let's go ahead and deploy the function so we can test it out.

```bash
firebase deploy --only functions
```

Now any files that get uploaded to storage will automatically get a series of thumbnails generated for them, and the performance should be pretty solid in most cases. I've seen latency of about one or two seconds, but performance really depends on the size of the file that was uploaded and also the number of thumbnails that you're generating.

I'm gonna go ahead and wrap things up there. If this video helped you, please like and subscribe, and don't forget to check out the Cloud Functions Master Course. I'd love to get your feedback and hear additional Cloud Functions topics that you'd like to see covered in the future. Thanks for watching and I'll talk to you soon.

---

## Fullstack Autocomplete Search with Algolia

Today we'll turn your Firestore database into a full-text search engine using Algolia. It's something that's one of my all-time favorite APIs, and I use it on Fireship.io to power content discovery features like instant search. What you'll build today is a pipeline with Firebase Cloud Functions that automatically indexes your Firestore data in Algolia, and then we'll look at multiple implementations to consume that data from a customer-facing app.

If you're new here, like and subscribe, and check out the full source code at Fireship.io.

So let's start by answering the question of when would you want to use a service like Algolia. And keep in mind, this video is not sponsored, so these are my own personal opinions. NoSQL databases like Firestore are designed primarily for fast reads and to scale seamlessly, but they can be relatively limited on the types of queries you can make, especially if you need to search across the entire text of a document or if you need to filter by multiple properties simultaneously and keep track of counts of different properties.

Algolia solves all of these problems for you and more. It's really an ideal solution if you have something like Amazon where you have millions of products and you need to sort these products and filter and search them in many complex ways. Now Algolia starts off with a free tier, but one of the biggest complaints you might hear is that it's expensive, and I do think that's a very valid complaint—especially if you have millions of records, it jumps from free to $29 per month up to $500 per month. But as you'll see in this video, this is kind of a situation where you get what you pay for.

The first thing you want to do is sign up for an Algolia account, and then it will walk you through the process of creating an index. I'll go ahead and create a new index called "customers" and this will basically be a mirror of our Firestore data—minus any personally identifiable information. Things like email addresses and phone numbers are not something that you want to keep in the index. You should keep in mind that all this data will be exposed client-side, so you want to leave out any information that would be considered sensitive.

So now that we have this index set up, we have a whole bunch of different ways to customize it. I'll leave the customization part up to you, but just know that there's a whole bunch of cool things you can do like set searchable attributes, tweak the ranking and sorting algorithms, set up typo tolerance, stop word proximity, and a whole bunch of other stuff. You could even generate your own UI demo based on your own underlying data, and that means you can get a solid mock-up of your search UI before you write any front-end code.

So now that we have this index created, we need a way to dynamically add data to it, and we want to add data to the index every time a new Firestore document is created. As you can see here, I have Algolia on the left and Firestore on the right. When new documents are added to the database, they will automatically be updated in the index. Indexing operations will always happen on the backend, which we'll do with Node.js and Firebase Cloud Functions.

We'll start from an empty working directory and then run `firebase init functions`.

```bash
firebase init functions
```

I'll be using JavaScript for this demo, but feel free to use TypeScript if you prefer. That command will give us a `functions` directory, and you can ignore all of the other directories that you see on my screen for now (but you can see all of these framework-specific front-end integrations in the full source code).

From there, we'll CD into the functions directory and install the Algolia Search client. This is an API client for Node, and it's going to require our API keys, which we can retrieve from the Algolia dashboard. You'll need your Application ID as well as your Admin API Key.

```bash
cd functions
npm install algoliasearch
```

Then we have this big long command to save the API keys in the functions environment:

```bash
firebase functions:config:set algolia.app_id="YOUR_APP_ID" algolia.admin_key="YOUR_ADMIN_KEY"
```

The reason you want to have these as environment variables is that if you ever have to change the API key, you can simply reset it in the environment without having to redeploy your Cloud Functions.

At this point, we can open up the `index.js` file and we'll start writing some code. We'll go ahead and import the Algolia Search client, and then we'll make a reference to the app ID and the admin key that we have in the functions environment. We'll pass those values to `algoliasearch()`, and then we'll initialize the index by calling `initIndex()` with the name of our index, which in this case is "customers". Now we can reference this index in any one of our Cloud Functions.

```javascript
const functions = require('firebase-functions');
const admin = require('firebase-admin');
const algoliasearch = require('algoliasearch');

admin.initializeApp();

const algoliaClient = algoliasearch(
    functions.config().algolia.app_id,
    functions.config().algolia.admin_key
);
const algoliaIndex = algoliaClient.initIndex('customers');
```

We'll go ahead and start by creating a new Firestore function called `addToIndex` which makes a reference to a Firestore document. Whenever a new document is created in the customers collection, it will run the code inside of this callback. The snapshot contains the newly created data from the Firestore document—that's the data that we want to duplicate in Algolia, minus any personally identifiable information.

Now we can identify a record in Algolia with its `objectID`, so the `objectID` will be equal to the Firestore document ID, and that's how we link the two objects together on both platforms. The final step is to return a promise from the function, which we'll do with `index.addObject()` with a JavaScript object containing the data and `objectID`.

```javascript
exports.addToIndex = functions.firestore
    .document('customers/{customerId}')
    .onCreate(async (snap) => {
        const data = snap.data();
        const objectID = snap.id;
        
        // Remove sensitive data
        delete data.email;
        delete data.phone;
        
        return algoliaIndex.addObject({
            objectID,
            ...data
        });
    });
```

And that's all there is to it. Now every new customer document in Firestore will be duplicated in the Algolia index. But this function will only run on `create`, and it's possible that the data might change or might be removed in the future, so we'll set up a couple of additional Cloud Functions here to handle those requirements.

We'll create a second Cloud Function called `updateIndex` that runs whenever the Firestore document is updated. This function is almost identical to the last one with just some minor differences. Instead of having the document snapshot, we have a `change` object which has the Firestore document before the change and after the change. We're only concerned about the changes afterwards because that's what we want to update in Algolia, and we'll do that by calling `index.saveObject()` to update a single object with this new data.

```javascript
exports.updateIndex = functions.firestore
    .document('customers/{customerId}')
    .onUpdate(async (change) => {
        const data = change.after.data();
        const objectID = change.after.id;
        
        delete data.email;
        delete data.phone;
        
        return algoliaIndex.saveObject({
            objectID,
            ...data
        });
    });
```

And lastly, we'll create one additional function called `deleteFromIndex` that will run when a document is deleted from Firestore. This one is the easiest of all—we simply call `index.deleteObject()` and pass it the Firestore document ID. Again, that's why it's important that your Algolia object ID matches the Firestore document ID.

```javascript
exports.deleteFromIndex = functions.firestore
    .document('customers/{customerId}')
    .onDelete(async (snap) => {
        const objectID = snap.id;
        return algoliaIndex.deleteObject(objectID);
    });
```

Now we can deploy our three functions by running:

```bash
firebase deploy --only functions
```

And then you should see your functions in the Firebase console. Now at this point, we could create some dummy data manually in the Firebase console, but I want to show you a little trick to quickly seed the database with some fake dummy data. We can install `faker.js` in the Cloud Functions environment, which allows us to generate a massive amount of fake random data.

```bash
npm install @faker-js/faker
```

From there, I've created a new file called `seed.js` in the functions directory, and I'm going to import Firebase Admin and then call `admin.initializeApp()`. Now this isn't actually a Cloud Function—it's just a Node script that will run from the command line in just a second.

```javascript
const admin = require('firebase-admin');
const { faker } = require('@faker-js/faker');

admin.initializeApp();

async function fakeIt() {
    const db = admin.firestore();
    await db.collection('customers').add({
        name: faker.person.fullName(),
        email: faker.internet.email(),
        phone: faker.phone.number(),
        avatar: faker.image.avatar(),
        createdAt: admin.firestore.FieldValue.serverTimestamp()
    });
}

const count = 20;
const promises = [];
for (let i = 0; i < count; i++) {
    promises.push(fakeIt());
}
await Promise.all(promises);
```

Then we'll go ahead and import `faker` and then we'll make a reference to Firestore. Then we'll write a function called `fakeIt()` and every time this function is called, it will add a new document to the database with all of its data being completely random and fake. And lastly, we'll create an array that has the length of the number of documents that we want to create—in this case 20—and then we'll go ahead and call this function for each item in the array.

Because this script is in the functions directory, it will automatically pick up our Firebase Admin credentials, and that means we can simply go to the command line, call `node`, and point it to the script:

```bash
node seed.js
```

The result should be 20 new documents in your database. Now because we've already deployed our functions, this will also result in 20 function invocations for the `onCreate` event, and that means if we refresh our Algolia index, we should see all of the data there as well.

If for whatever reason you don't see your data in Algolia at this point, check out the Cloud Function logs to see if you have any error messages there. This would also be a good time to validate your `update` and `delete` Cloud Functions. If you update some data in Firestore from the console, you should see it's reflected in Algolia after a couple of seconds. In addition, if you delete a document from Firestore, you should see that the corresponding object in Algolia is removed as well.

It looks like the backend implementation for full-text search is working perfectly, so we'll go ahead and move on to the front-end integration.

When it comes to the front-end, Algolia provides a lot of support for different frameworks including Angular, React, Vue, iOS, and Android. I'll show you the Angular implementation details in this video, but what if you're working with a framework that's not supported, like Svelte? In that case, you can use the API client directly, or you can use the InstantSearch.js library.

Let's go ahead and start by looking at these Svelte implementation details because it's not framework-specific and could work with any framework if you wanted to go this route. First, we'll go ahead and install `algoliasearch` into the app, and you can also install `instantsearch.js` at this point as well. InstantSearch will give you a bunch of pre-built widgets, but in this case I'm going to build a completely new UI from scratch.

```bash
npm install algoliasearch
```

We'll go into our Svelte component and then we'll import `onMount` as well as `algoliasearch`. We really only need `algoliasearch/lite` in this case. Then we'll initialize properties for the search client as well as the index that we're referencing. Then we'll have the `query` that the user types into the form, and then the `hits` that get returned back from Algolia with these search results.

```svelte
<script>
import { onMount } from 'svelte';
import algoliasearch from 'algoliasearch/lite';

const searchClient = algoliasearch(
    'YOUR_APP_ID',
    'YOUR_SEARCH_API_KEY'
);
const index = searchClient.initIndex('customers');

let query = '';
let hits = [];

async function search() {
    if (query.length < 2) {
        hits = [];
        return;
    }
    const result = await index.search(query);
    hits = result.hits;
}
</script>

<input bind:value={query} on:keyup={search} placeholder="Search customers..." />

{#if hits.length > 0}
    {#each hits as hit}
        <div>
            <img src={hit.avatar} alt={hit.name} />
            <h3>{hit.name}</h3>
            <p>{hit.city}, {hit.country}</p>
        </div>
    {/each}
{/if}
```

From there, we initialize the search client which is almost identical to how we did it in the Cloud Function, except that we use the Search API Key instead of the Admin API Key. It's extremely important to keep your Admin API Key out of your front-end code because it would allow anybody to modify or completely destroy your index.

From there, we'll go ahead and make a reference to the customers index, and then we can make a search by simply calling `search()` on that object with the query parameters that we want to pass in. In this case, we'll simply be passing the text that the user types into the form, but you could also pass additional options here to customize the behavior.

Now we want to run a query every time that user types into a form, so we'll go ahead and handle that with a function called `search()`. It will `await` the results of a query, and then that result object has a `hits` property which contains all of the objects from the Algolia index for that search query. So every time the `hits` property is updated, that will cause Svelte to react and update the state of the UI.

Now moving down to the HTML, we'll go ahead and set up a text input and then we'll bind the value of that text input to the `query` property on the component, and we want to run the `search()` function on every key-up event. Now it's just a matter of looping over the hits to display a template for each individual result. We'll set up an image with the hit avatar, and then we'll display a heading with a username.

You might also want to highlight the text that the user has typed with the results that are returned. Now Algolia returns a highlighted result that contains the raw HTML of a property with the text highlighted, so one way to use that data is to bind it to the inner HTML of a paragraph element. By default, it will contain the text of that property but with the highlighted part wrapped in an `<em>` element, and you can actually customize the element used here from the Algolia dashboard.

```svelte
<p>{@html hit._highlightResult.name.value}</p>
```

Now to make the highlight really stand out, we'll go ahead and add a global style here for the `em` element:

```css
em {
    background-color: yellow;
    font-weight: bold;
}
```

And you can see when we type into the form in the demo that these search results are updated and the user's keywords are highlighted in the search result.

Now this UI could obviously use a lot of work, but we now have a full-stack full-text search feature in our Svelte app. That was pretty easy, but if you're using Angular, Vue, or React, it's even easier. Algolia provides a bunch of pre-built libraries and components for these frameworks.

To get started with the Angular version, you'll want to follow the official setup instructions which will have you install the package and add it to your NgModule, and then I've generated a search component here in my Angular app. You can see that it relies on zero TypeScript whatsoever, and that's because Algolia has already done that stuff for you under the hood. So you're simply working in the template to display the actual UI elements that you want to show the end user.

```html
<ais-instantsearch
    [config]="{
        appId: 'YOUR_APP_ID',
        apiKey: 'YOUR_SEARCH_API_KEY',
        indexName: 'customers'
    }">
    
    <ais-search-box></ais-search-box>
    
    <ais-hits>
        <ng-template let-hits="hits">
            <div *ngIf="hits.length === 0">No results found</div>
            <div *ngFor="let hit of hits">
                <ais-highlight [hit]="hit" attribute="name"></ais-highlight>
            </div>
        </ng-template>
    </ais-hits>
</ais-instantsearch>
```

The first thing you'll do is wrap your elements in the `<ais-instantsearch>` component, and that will give you the context to search and access the index. From there, you'll want to display a form input which you can do with `<ais-search-box>`, and you can use the `<ais-hits>` component to give you the context for the hits and the actual search result object itself. You can use Angular directives to customize the behavior of the template—for example, we'll say "No match is found" when the hits length equals zero, and then we'll go ahead and use `*ngFor` to loop over the array of hits and display a template for each result. We can easily highlight text by using the built-in `<ais-highlight>` component—just specify the attribute you want to highlight and then pass in the hit as an input property.

And now we have full-stack full-text search in Angular. So at this point, it's just a matter of making it look good with our design system.

So I'm gonna go ahead and wrap things up there, but keep in mind there's a lot more you can do with Algolia like multi-property filtering, geo queries, and things like that. If this video helped you, please like and subscribe, and consider becoming a Pro member at Fireship.io to get access to even more content. Thanks for watching and I will talk to you soon.

---

## Firestore Increment - Counters that Scale

One of the challenges with Firestore is keeping an accurate count on a document because you might have multiple clients competing to update the same value at the same time. Firestore has always had a way to maintain accurate counters in the form of database transactions. But they require a pretty significant amount of code just to do something simple like update a counter. Fortunately, just a couple weeks ago, Firestore released a new tool called `increment`.

In today's quick video, you'll learn how `increment` can help simplify your code and do things like data aggregation entirely from the front end. If you're new here, like and subscribe and you can grab the full source code from Fireship.io.

Imagine you're in a situation where you have a blog post and you want to keep track of the total number of likes on that post. Prior to `increment`, the way we would handle this is to create a database transaction where we can read the current value, increment it, and then update the database with the new value. This works perfectly fine, but we can now dramatically simplify the process by just passing an increment value to Firestore, and it will do all the calculation for us atomically on the back end.

You can see in the demo here I have an increment and decrement button, and when I push these buttons they either increase or decrease the count by one. And what makes this magical is that we don't need to know the actual value of the current count to make this update.

Let's take a look at how easy this actually is in the code. The first thing we'll do is make a reference to Firestore, and you want to make sure you're using the latest version of the SDK because this is a new feature. That will give you access to `FieldValue.increment()`, which is a function that expects an argument with the value that you want to increment by.

```javascript
import { getFirestore, doc, updateDoc, increment } from 'firebase/firestore';

const db = getFirestore();
const docRef = doc(db, 'posts', 'postId');

// Increment by 1
await updateDoc(docRef, {
    likes: increment(1)
});

// Decrement by 1
await updateDoc(docRef, {
    likes: increment(-1)
});
```

For a lot of simple use cases, you can increase your counter by one, or you can decrease it by passing negative one. From there, we'll just make a reference to a document in the database, and then we can call `update()` or `set()` with the `merge: true` option to update the counter.

So when you pass the `increment` field value to Firestore, it will look at the value that currently exists on that document, then perform the math to update it server-side, which means that your clients can never update it with the wrong value. That's how it looks in the code, but you're not limited to just using integer values. For example, you can pass in floating point or decimal values, and Firestore knows how to perform those calculations as well.

But one of the places I find it most useful is when it's combined with other document writes in multiple locations because it makes it possible to perform data aggregation entirely from the front end without using a Cloud Function.

One of the most common requirements is to get a count of the total number of documents in a collection. Now, we could just read the collection every time we need the count, but that doesn't scale very well as far as your costs are concerned because you're charged per read and you'd be sending a ton of unnecessary data over the network.

For this demo, I've created a special document called "stats", and its job is to keep the total count of the documents in this collection. So, every time we click this button, we're performing two writes: we're updating the count on the stats document, and then we're creating a new document in this collection.

```javascript
import { writeBatch, doc, collection, addDoc } from 'firebase/firestore';

async function addItem() {
    const batch = writeBatch(db);
    
    // Create a new document with a random ID
    const newDocRef = doc(collection(db, 'items'));
    batch.set(newDocRef, {
        name: faker.commerce.productName(),
        createdAt: serverTimestamp()
    });
    
    // Update the stats document
    const statsRef = doc(db, 'stats', 'items');
    batch.update(statsRef, {
        count: increment(1),
        lastUpdated: serverTimestamp()
    });
    
    await batch.commit();
}
```

But we only want to update the count if we're 100% sure that that new document has been added to the collection. And we can easily perform an atomic write on multiple documents by setting them up as a Firestore batch. The code will set up a reference to our stats document and then also a reference to a random document ID.

From there, we can set up a batch, which gives us a way to perform multiple writes simultaneously that will all either succeed or fail together. When dealing with counts, it's very important that they're performed atomically because if the new document is not actually created, but we still update the count, then we're going to be left with a count that's not accurate.

After you define a batch, you can define multiple updates on it. The first argument is the reference to the document, and the second argument is the data you want to update. When updating the stats document, we'll want to make sure to also pass in the `merge: true` option, which will make it a non-destructive update. If we leave this option out, it will just reset the count every time we run this batch. And lastly, we call `batch.commit()` to tell Firestore to run these updates.

As you can see, `increment` is a very simple tool, but one that can help prevent a lot of unnecessary complexity in your code.

I'm going to go ahead and wrap things up there. If you want to see more quick videos like this, let me know in the comments. Thanks for watching, and I will talk to you soon.

---

## Draggable Sortable Firestore

One of the more challenging features to build on a web application is a drag-and-drop sortable list, and it's even more challenging if you need to persist the data in a back-end database. Instead of trying to reinvent the wheel, we're going to use a library called `draggable` that's maintained by Shopify. It's relatively lightweight and we can wrap it in Angular to make drag-and-drop features much more enjoyable to code.

If you're new to the channel, like and subscribe, and you can find the source code on AngularFirebase.com.

What we're building today is a sortable list of emojis. The user can add or remove items from the list, and they can drag items to change the order and have that order be saved in the database. This is a pretty complex thing to do from scratch because if you notice when we drag an item, it creates a mirror of the original element and toggles a whole bunch of CSS classes on the container and the individual items themselves. Draggable will make this feature surprisingly easy but also give us enough flexibility to build something unique.

In addition, Firestore recently released a couple of new helper methods that make it easy to add or remove elements from an array, so we'll take a look at those as well. But the first thing you need to get started is an Angular app with AngularFire installed. From there, we'll go to the command line and install `draggable` with NPM.

```bash
npm install @shopify/draggable
```

There are two main elements to this demo. First, we have a smart component which is our `EmojiComponent`, and it handles retrieving items from the database and can also add or remove new emojis to the list. Then we have a directive called `SortableDirective`, which I'm going to call our dumb component because a directive is essentially just a component that doesn't have a custom HTML template. It can do pretty much everything a component can do, but instead it attaches itself to a host element and extends the functionality of that element.

When working with a sortable list like this, you'll usually attach this to an unordered list and then have your list items be sortable within it. We'll start by building out the directive, and you'll notice that we're importing a bunch of things here from Angular core, and this is also where we'll import `Sortable` from Shopify Draggable.

```typescript
import { Directive, Input, Output, EventEmitter, ElementRef, AfterViewInit } from '@angular/core';
import { Sortable as DraggableSortable } from '@shopify/draggable';

@Directive({
    selector: '[sortable]'
})
export class SortableDirective implements AfterViewInit {
    @Input() data: any[];
    @Output() sorted = new EventEmitter<any[]>();
    
    constructor(private el: ElementRef) {}
    
    ngAfterViewInit() {
        const sortable = new DraggableSortable(this.el.nativeElement, {
            draggable: 'li'
        });
        
        sortable.on('sortable:stop', (event) => {
            const oldIndex = event.oldIndex;
            const newIndex = event.newIndex;
            const newData = [...this.data];
            const item = newData.splice(oldIndex, 1)[0];
            newData.splice(newIndex, 0, item);
            this.sorted.emit(newData);
        });
    }
}
```

We're going to implement the `AfterViewInit` lifecycle hook on this directive just so we know that all of the child elements are available once we start running the sortable code on it. Then we're going to have it emit a custom event that has the new order of the sorted item. In order to be able to do that, we first need to pass in the initial items, which we'll do with an input property on the directive. Then after the items have been sorted, we'll emit our own custom event by using the `Output` decorator and an `EventEmitter`.

There's quite a few different events you can track here, so I've commented those out in case you need them. The only one we need is when the actual sorting has been finished. Then we'll inject `ElementRef` in the constructor, which will give us access to the DOM element, which in this case should be an unordered list.

So once that's done, we can initialize `Sortable` by creating a new instance of the class and then passing it the `elementRef.nativeElement`, then it takes a second argument with some options. We're going to specify the draggable elements as the list items within that list. The Draggable library is going to emit its own custom events which we can intercept here to emit our own custom event that will have the newly sorted list. Again, there are multiple custom events that you might need, but the one that we care about is `sortable:stop`. At that point, we know the user is done sorting the list, so we'll go ahead and take the initial array, reorder it, and then emit that out through our custom event emitter so the parent component can listen to it and handle it accordingly.

The `sortable:stop` event keeps track of all the elements in the list and it will give us the new index and the old index of the item that was moved. So we'll use this method as just a context for mutating the original data. What we can do here is take the original data as our starting point, then we can `splice` off the old index and then `splice` it back into the new index. Once we have the array in the format that we want, we can go ahead and emit it out as the value from our custom event.

In the next step, we'll have the parent component listen to this event and then update the Firestore database with the new value.

Now that we have our directive finished, we'll go into the HTML for the component. We can just insert it into an unordered list, and that will give us access to both its input properties as well as its output properties.

```html
<ul [sortable] [data]="(document$ | async)?.faves" (sorted)="onSorted($event)">
    <li *ngFor="let emoji of (document$ | async)?.faves">
        {{ emoji }}
        <button (click)="removeEmoji(emoji)">✕</button>
    </li>
</ul>

<input [(ngModel)]="newEmoji" placeholder="Add emoji..." />
<button (click)="addEmoji(newEmoji)">Add</button>
```

The data that we read from the database will be an observable, so I'm doing an `*ngIf` statement here with the document and setting that document as a template variable. Then we'll pass that to the `data` input on the directive, and then lastly we will listen to our custom `sorted` event and then we'll write an event handler that will update the database when that fires.

Now we can loop over the array of emojis and render a list item for each one. Then while working in HTML, I want to add a couple of extra things. First, I'll add another button here that the user can click to remove an item from an array. Then I'll move outside of our loop and add an additional method that we can use to add an additional emoji to the array. These are mostly just so I can show you the new array methods in Firestore.

Now we'll go into our component TypeScript and finish this feature out. I'm importing `AngularFirestore` and then also Firestore directly from the Firebase app namespace. We can inject `AngularFirestore` in the constructor, and then we'll set up one variable for our document reference so we can make updates on it, and then another one for the actual observable data.

```typescript
import { Component } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { arrayUnion, arrayRemove } from 'firebase/firestore';

@Component({...})
export class EmojiComponent {
    docRef: any;
    document$: Observable<any>;
    newEmoji: string = '';
    
    constructor(private afs: AngularFirestore) {}
    
    ngOnInit() {
        this.docRef = this.afs.doc('emoji-list/123');
        this.document$ = this.docRef.valueChanges();
    }
    
    onSorted(newOrder: string[]) {
        this.docRef.update({ faves: newOrder });
    }
    
    addEmoji(emoji: string) {
        this.docRef.update({
            faves: arrayUnion(emoji)
        });
        this.newEmoji = '';
    }
    
    removeEmoji(emoji: string) {
        this.docRef.update({
            faves: arrayRemove(emoji)
        });
    }
}
```

Then I'll go ahead and define those during `ngOnInit`. For now, I'm just going to point to a dummy document that I have saved in the emojis collection. Then we can define our observable of that document by calling `valueChanges()` on the reference. Here's what that document actually looks like in the database: we have an array data structure here called `faves` and it currently has three different emojis in it.

When the user sorts this list, we can update the array on Firestore by simply making a reference to the document and calling `update()` with the new array. We set up the event emitter in the directive to send the newly sorted array, so this is all the code we need to update the document on Firestore.

But if you want to add a single item to the array, one way to do that is with the new Firestore `arrayUnion` method, which will ensure that a unique item is added to the existing array. This is really nice when you want to enforce uniqueness in the array, which is exactly what we want to do here. So we'll call `FieldValue.arrayUnion()` and then pass in the element that we want to add to it. If that value already exists in the array, then nothing will happen, but otherwise it will append that item to the end of the array.

You can also remove items from the array, which is also very useful because a lot of times you don't already know the index of the item and you just want it gone. So `FieldValue.arrayRemove()` will find that element in the array and remove it.

So that takes care of all of our TypeScript code, but in order to make drag-and-drop look good, you're going to have to spend quite a bit of time in your CSS styling. One of the cool things about Draggable is that it will add a whole bunch of different CSS classes to your elements depending on what state they're in within the Draggable list.

```css
ul.draggable-container {
    border: 2px solid transparent;
}

ul.draggable-container.dragging {
    border-color: blue;
}

li.draggable-source {
    opacity: 0.5;
    transform: scale(0.95);
}

li.draggable-placeholder {
    background-color: #f0f0f0;
    border: 2px dashed #ccc;
}

li.draggable-over {
    background-color: #e8f5e9;
}
```

For example, we might want to add a style to the container element when it's being dragged, like a blue border. Then the source element that's being dragged we might want to make that a lighter color and scale it down a little bit. Then once the item is placed, we'll go ahead and color the background to green, and Draggable will remove this class after a second so we can get that green flashing effect when the item is set.

Another cool thing Draggable does is that it creates a mirror element of the item that was selected, so you can use that to build more complex UI and to handle things like animations.

When we go to our demo, you can see that a lot of different classes are being swapped out on the elements as we drag things around here. And as you can imagine, doing this kind of stuff reliably from scratch takes a lot of time and effort, so using a library like Draggable is just going to make your life a lot easier.

I'm gonna go ahead and wrap up the video there. If it helped you, please like and subscribe, and if you want to take your development to the next level, consider becoming a Pro member at AngularFirebase.com to get access to all kinds of advanced exclusive content designed to help you build and ship your app faster. Thanks for watching and I'll talk to you soon.

---

## Firebase Analytics + Remote Config on the Web

One of the most powerful features in all of Firebase is its integration with Google Analytics. In this video, I'll show you how to collect sophisticated data about the behavior of your users and then put that data to use to custom-tailor the user experience and improve conversion rates for whatever product you sell on your app. And if you're a web developer, I have great news because Firebase just recently added support for analytics on the web.

If you're new here, like and subscribe and check out the full lesson on Fireship.io.

What we're going to do today is enable Google Analytics in a Firebase project for the web, and then I'll show you how to log custom analytics events in a JavaScript application. Then we'll fast forward a couple days into the future after we've collected some data and use a service called Remote Config to custom-tailor the user experience based on our analytics data.

Now if you're not already using Google Analytics in your Firebase project, you probably should be. It's a free service that provides insight about the behavior of your users that will ultimately drive your decisions about marketing and the development of your app. And when it comes to Firebase, your analytics data can enhance and unlock other features in the platform. For example, you can tie your analytics data to your push notifications, allowing you to send the right notification to the right user at the right time. And as we'll see in this video, it unlocks a feature that's new to the web called Remote Config. It provides a way for you to read data related to your analytics directly in your app. That means you can roll out experimental features to a subset of users, show conditional marketing campaigns, among a whole bunch of other possibilities.

Now let's go ahead and get started by setting up our web application with Firebase Analytics. The process is slightly different depending on whether or not you already have a Google Analytics account and a Firebase project, so make sure to reference the official docs depending on your situation.

In my case, I had an existing Firebase project that was also already using Google Analytics, so the process to enable analytics in this project was to click this "Begin Upgrade" button that you'll see up here in the top right corner of the analytics dashboard. When you click this button, it will have you click through a few pages and then link your actual Google Analytics project. When you finish the transfer process, it's going to make one small subtle change to your Firebase project settings. If we go to the Settings tab, you'll know that we now have a Measurement ID property in the Firebase config. So if you have an existing app, you'll want to update this Measurement ID in your Firebase config to get analytics working in your project.

Now I actually just set up Firebase Analytics in this project a couple days ago, and what you'll notice on the dashboard is that we're starting to get reporting on the daily, weekly, and monthly active users along with their locations, and all this reporting is now combined across iOS, Android, and the web.

Now by simply adding analytics to your project, you will collect a bunch of data automatically—things like the user's location, their operating system, browser, and stuff like that. There's a bunch of different reports you can explore here, but my favorite one is Stream View. It allows you to see where your users are located on the map and who's using the app in real time.

Now let's go ahead and take a look at the actual setup for your typical JavaScript application. We have a very basic setup here with an `app.js` and `index.html` file. Most developers will be using a framework like Angular or React, etc., which means you should have a `package.json` file. Inside that package, you want to make sure that you update Firebase to version 7 or greater.

```json
{
    "dependencies": {
        "firebase": "^7.0.0"
    }
}
```

Now in this particular demo, we're using Firebase Hosting along with its magic script tags in the `index.html`. You'll notice they're using Firebase version 7, and I've imported Firebase Analytics as well as Firebase Remote Config.

```html
<script src="/__/firebase/7.0.0/firebase-app.js"></script>
<script src="/__/firebase/7.0.0/firebase-analytics.js"></script>
<script src="/__/firebase/7.0.0/firebase-remote-config.js"></script>
```

Now if we jump into our actual JavaScript code, the first thing we'll want to do is initialize Firebase, making sure that we update our Firebase config with the new Measurement ID. And from there, we'll call `firebase.initializeApp()` and then make a reference to `firebase.analytics()`. These steps might look a little bit different depending on your setup, but that's the gist of it: update Firebase to version 7 and make a reference to analytics.

```javascript
firebase.initializeApp({
    apiKey: '...',
    authDomain: '...',
    projectId: '...',
    measurementId: 'G-XXXXXXXX' // New!
});

const analytics = firebase.analytics();
```

So as a bare minimum, you could add analytics to your project and get all this nice reporting and insight about your users. But the way you really maximize the insight you gain about your own specific app is to report custom events.

Now I'll just go ahead and set up a hypothetical example here in our code. Let's say we have a `signIn()` function and its purpose is to sign the user in anonymously, or with email/password, or Google login, or something like that. What we'd like to do is report that a login event has occurred. So after the user signs in, we'll go ahead and extract the sign-in method from the user credential, then we can call `analytics.logEvent()` with the name of the event that we want to log and—optionally as a second argument—we can pass an object with additional parameters for that event, which in this case will be the login method.

```javascript
async function signIn() {
    const result = await firebase.auth().signInWithPopup(new firebase.auth.GoogleAuthProvider());
    const method = result.credential.signInMethod;
    analytics.logEvent('login', { method: method });
}
```

It's also worth noting that "login" is actually a built-in event in Google Analytics, so this technically isn't a custom event. It's generally better to use a built-in event if it fits your needs, so make sure to check out the Google Analytics reference for a full list of events. But if you don't see the right event, it's perfectly okay to create your own custom event. For example, imagine we're building a game and we want to log a "new_game" event to analytics. We call the same `logEvent()` method and pass the string name of our event and any optional parameters as the second argument as an object.

```javascript
analytics.logEvent('new_game', {
    difficulty: 'hard',
    level: 5
});
```

And that's really all there is to it when it comes to reporting events. When you start collecting data, you'll be able to see that data in the Events tab in the Firebase console. You can optionally mark events as conversions, which would be something like an in-app payment, which will help you manage your marketing efforts towards that specific event.

Now you can generate reports for these events and the custom parameters that you report, but the one thing worth noting here is that if you have a custom parameter, you'll need to register it in the Firebase console. You'll want to click "Edit parameter reporting" and then find a built-in parameter or use one of your custom parameters here. You'll also notice when you add the parameter, it will ask you whether or not it's a text or a number field. Text would be used for discrete values or things that can be counted like labels, and then numbers would be for continuous values—things like length, time, and currency that can't be counted but can be averaged out.

Now if you're just getting started with analytics, I would recommend going through your app and trying to find maybe five to ten different events that you can report that you think would be useful to understanding the behavior of your users. You don't need to go overboard with the number of events that you report—quality is always better than quantity.

Now in a lot of cases, you have a distinct set of events that you expect the user to follow on the web. You might have a multi-step form and you want to record a separate event for each step in that form. Once you have that done, you can come to the Funnels tab and analyze how well that funnel actually performs. Essentially, you can connect one event to another to see how the user goes through those steps and see if there's a certain step where the user drops off, or maybe one that is more likely to convert to a paying customer.

So now that we have some custom events flowing through the app, we likely want to segment those events to a smaller subset of users. Let's head back over to the source code and I'll show you how to set up something called a user property.

In most Firebase apps, you'll be listening to the current user with the `onAuthStateChanged` callback. When you listen to the current user globally, you can set the current user ID by calling `analytics.setUserId()` with the user object from the auth state, and this allows analytics to collect information about a specific user across multiple sessions.

```javascript
firebase.auth().onAuthStateChanged((user) => {
    if (user) {
        analytics.setUserId(user.uid);
    }
});
```

But you might have additional things going on about a user that you want to report to analytics. For example, you might use something like rule-based user access control, so you listen to the ID token and that ID token will tell you whether or not that user is an admin user or a moderator or something along those lines, and then you can pass that data on to analytics so it can segment your users based on this custom user property.

One way to think of this is that a user property defines what a user is, while an event defines what a user does in the app. And you can set the user properties by simply calling `analytics.setUserProperties()` with an object of the data that you want to set.

```javascript
analytics.setUserProperties({
    membership_tier: 'premium',
    role: 'admin'
});
```

Now when working with custom user properties, you'll want to go to the User Properties tab and register those properties on the Firebase console. All you need to do is enter the string name of the property.

The real benefit of user properties comes into play when you start building audiences. Let's head over to the Audience tab and create a new audience. Firebase will give you a bunch of hints with default audiences, but we'll just go ahead and create a custom one from scratch. You can customize your audiences based on events and user properties. What I want to do here is create an audience of users that have triggered the login event but that have a user property of a pro membership that's canceled. On Fireship, that would be a user that used to be a member but that is still using the site, so maybe they want to sign up again, and if they do want to sign up, we should probably offer some kind of discount code.

And that's exactly the type of thing we can do with Remote Config. Head over to the Remote Config tab and click "Add New Parameter". A parameter is essentially a key-value pair, but the actual value is activated based on some condition in your analytics data set. In this case, we'll call it "special_discount".

Then we'll add a new condition for a "veteran Fireship user". The first thing we'll do is set the app equal to our web app, and then we'll add a second condition that is equal to one of the user audiences that we created on the Firebase console. We could also add a bunch of extra conditions here as well if we wanted to segment it by region or by device, and we can even sample it to a smaller subset of random users. For example, in this case we'll only offer the discount to a lucky 50% of users, and that feature happens to be especially useful if you're rolling out a new feature but you don't want to roll it out to the entire user base all at once.

Another cool thing about Remote Config is that when you set up different conditions, you can reuse those conditions across multiple parameters. If you go to the Conditions tab, you can see all of your conditions there and update them across all parameters at the same time.

And now that we have some parameters, let's head back to our source code and see how we can put them to use in our JavaScript app. We can reference Remote Config in the SDK by calling `firebase.remoteConfig()` and then you can set a specific interval for how often it fetches the values from Remote Config. It's not like the real-time database or Firestore where it's constantly listening for updates, so just keep in mind that changes to Remote Config aren't instantaneous like they are in other Firebase services.

It's also a good idea to set up a default config, which are just default values in case they can't be fetched from the Firebase servers. From there, we'll call `fetchAndActivate()` which will actually retrieve the values from Firebase, and then it provides type-safe getters that we can use to read the actual values from Remote Config.

```javascript
import { getRemoteConfig, fetchAndActivate, getString } from 'firebase/remote-config';

const remoteConfig = getRemoteConfig(app);
remoteConfig.settings.minimumFetchIntervalMillis = 3600000; // 1 hour

remoteConfig.defaultConfig = {
    'special_discount': 'none'
};

await fetchAndActivate(remoteConfig);
const discount = getString(remoteConfig, 'special_discount');

if (discount !== 'none') {
    // Show discount banner
    document.getElementById('discount-banner').textContent =
        `Use code ${discount} for 20% off!`;
}
```

So if we're expecting a string value, we can call `remoteConfig.getString()` followed by the parameter name, and you can do the same thing for `getBoolean()`, `getNumber()`, and so on. If you're using a framework, you would likely retrieve these values somewhere high up in the application like the app component during your initial lifecycle hook, and that would allow you to conditionally render UI based on these Remote Config values.

I'm gonna go ahead and wrap things up there. We barely scratched the surface, but it is very awesome to finally see analytics and Remote Config available for Firebase on the web. Thanks for watching and I will talk to you soon.

---

## Firebase Performance on the Web QuickStart

There were a whole bunch of awesome announcements at Google I/O 2019, but my personal favorite is definitely Firebase Performance for the web. "Well, today we're expanding performance monitoring to the web." This is a tool that can benefit any website that cares about performance, even if that site isn't already using other Firebase products. By simply adding a script tag to your site or including `firebase-perf` in your JavaScript bundle, you'll get insights about how your web app performs out in the real world in terms of initial page load performance and HTTP calls over the network.

In today's video, we'll look at the basics of Firebase Performance and take things a few steps further by implementing our own custom traces, and we'll look at some awesome upcoming features in AngularFire to integrate with Angular and RxJS.

If you're new here, like and subscribe and make sure to download the mobile app on iOS or Android to take the Firebase Performance quiz after you're done watching this video.

Now there's a few different ways we can use Firebase Performance. The most basic way is to use it as just a standalone tool in an existing website. This approach will insert a lightweight script into your HTML document, and then you'll automatically get all kinds of performance reporting on the Firebase console. So this is a great option if you have an existing website and you want some performance reporting but you don't want to use any other Firebase products.

```html
<script src="https://www.gstatic.com/firebasejs/6.0.0/firebase-app.js"></script>
<script src="https://www.gstatic.com/firebasejs/6.0.0/firebase-performance.js"></script>
<script>
    firebase.initializeApp({ /* config */ });
    firebase.performance();
</script>
```

The next option is to use it in combination with Firebase Hosting. If you're already using Firebase Hosting, you can use these magic script tags to easily import it into your project. But I think the vast majority of people will use it in combination with a module bundler like Webpack. That's how we're going to use it today in the context of an Angular application, but the process is very similar for all JavaScript frameworks.

The first thing I want to do is install the latest version of Firebase, making sure that it's version 6.0 or greater.

```bash
npm install firebase@^6.0.0
```

Now most of the code that we'll look at is relevant to any JavaScript app, but at the end of the video we're going to look at some really cool new bleeding-edge stuff from the AngularFire library. At the time of this video, you can use it by installing AngularFire with the `next` tag.

```bash
npm install angularfire@next
```

From there, you'll want to go to the Firebase console and go to the Settings tab, and you'll see an option to now add your app as a web app. You'll want to do this even if you have an existing app because there's a new property that you need to have in your Firebase config in order to work with Firebase Performance—that property is the App ID, which you can see down here at the bottom.

If you go to the Performance screen, you should see your web app there as an option, and keep in mind it can take up to 24 hours for the data to populate, so don't be worried if you don't see any data after deploying initially.

I was lucky enough to be able to test Firebase Performance before it was officially released, so I have quite a bit of data built up here for Fireship.io. The actual data that you see on the dashboard is similar to what you would see on a Lighthouse performance score that you run locally in your Chrome browser, except this data is being collected and segmented across all your users in the real world.

On the dashboard, I can see the aggregate performance for things like first paint, first contentful paint, DOM interactive, and how they're distributed across the entire user base. By looking at this distribution, I can see that the majority of my users are seeing page load times in less than two seconds, so that's pretty good. But I'm always pushing new code to my web app, so what if I do something that makes the performance decline? I can easily determine if my performance is getting better or worse by looking at the trend over time. Ideally, you want to see this chart have a negative slope because faster is always better.

On top of that, we can filter this data by region, by device, and even whether or not the user has a service worker installed. This allows us to figure out what users are being affected by a performance bottleneck and what the root cause might be.

In addition to page loads, it will also keep track of HTTP calls over the network. So if you have some sort of async activity that's causing a performance bottleneck, you'll be able to find it here.

Now everything I've showed you so far will just work out of the box when you include Firebase Performance in your app. But you can also write your own custom traces within your app's code, and that opens the door to all kinds of cool possibilities. For example, I have a custom trace here on a login modal that users click to log into the app, and this allows me to see exactly how long it takes a user on average to log into the app.

But one thing I do want to point out at this point is that you should never use any personally identifiable information inside of a trace—things like email addresses or phone numbers. Not only is that a bad practice for user privacy, but Google will flag it for automatic deletion anyway.

We'll be writing our own custom traces in just a minute, and once you've collected some data, you'll have a screen that looks like this that you can filter by different attributes. You can even create your own custom attributes in your code, and you can also set up your own custom thresholds to signify a certain point that a metric would be considered poor performance.

In my case, I've already gotten valuable insight from this trace because I found out that users on Safari take way longer to login than users on Chrome or Firefox, and the reason I detected that is because Firebase is smart enough to warn me about it with this little orange icon here. So it'll automatically tell you when a certain segment seems out of the ordinary, and that's all based on real-world data from Fireship.

Let's go ahead and jump into the code and write our own custom traces. Back in our Angular app, we'll go into the app module and then set up the Firebase config, making sure that it contains the App ID. I've already included Firestore and AngularFireAuth in here, and then we can go ahead and include the AngularFirePerformanceModule. This setup is specific to Angular, but the traces that we'll write next are framework-agnostic.

```typescript
import { NgModule } from '@angular/core';
import { AngularFireModule } from '@angular/fire';
import { AngularFirePerformanceModule } from '@angular/fire/performance';

@NgModule({
    imports: [
        AngularFireModule.initializeApp({ /* config */ }),
        AngularFirePerformanceModule
    ]
})
export class AppModule {}
```

There's a lot of different use cases for Firebase Performance depending on what you're interested in tracking. In the component, we'll go ahead and import `firebase` from `firebase/app` and then initialize Firebase Performance. On iOS and Android, Firebase Perf will automatically track how long a screen has been opened, but we can also do that in a single-page application by using the lifecycle hooks in the framework.

```typescript
import { Component, OnInit, OnDestroy } from '@angular/core';
import { AngularFirePerformance } from '@angular/fire/performance';

@Component({...})
export class LoginComponent implements OnInit, OnDestroy {
    private trace: firebase.performance.Trace;
    
    constructor(private perf: AngularFirePerformance) {}
    
    ngOnInit() {
        this.trace = this.perf.trace('login_screen');
        this.trace.start();
    }
    
    ngOnDestroy() {
        this.trace.stop();
    }
}
```

Now the trace itself you can think of like a stopwatch. You create an instance of a trace with a specific name, then you call `start()` to start it and `stop()` to end it. A simple trace will just keep track of the elapsed time, but we can also add custom attributes and metrics in between as we'll see later. So in this case here, we'll start our trace during `ngOnInit` and then we'll end the trace during `ngOnDestroy`, and now I'll have an understanding of exactly how much time our users are spending on the login page.

So that represents your most simple use case for a custom trace. But there's a whole lot we can do in between the start and stop point. Let's go ahead and add a custom trace into the auth logic itself, first by injecting `AngularFireAuth` into the constructor, and then we'll create an `async` function here called `login()` and this is the function that we would call after the user submits a form with their email and password.

```typescript
async login(email: string, password: string) {
    const trace = this.perf.trace('user_login');
    trace.start();
    
    try {
        const result = await this.afAuth.signInWithEmailAndPassword(email, password);
        const isVerified = result.user.emailVerified;
        trace.putAttribute('email_verified', String(isVerified));
    } catch (error) {
        trace.putAttribute('error_code', error.code);
        trace.putMetric('login_error', 1);
    } finally {
        trace.stop();
    }
}
```

The first thing we'll do is create an instance of a trace called "user_login" and start it, then stop it at the end of the function. We'll add a try-catch block in between the start and stop point. What we'll try to do is login the user with email and password, and if that's successful, then we'll want to put a custom attribute that will tell us whether or not the user has a verified email address. This example is kind of trivial, but attributes are just strings that allow you to segment your data in different ways. Setting really good attributes will result in really good performance reporting on the Firebase console.

Now if there's an error in the process, we can go in here to `catch` and we'll set a different attribute called "error_code" that will allow us to segment by different error codes in the Firebase console as well. So if there's a certain browser quirk that makes it really hard for users to log in with email and password, we should be able to detect it with this trace, and really just be able to see how smooth our login process is in general.

So that's how you create custom attributes to segment the data, but you can also add your own custom metrics for reporting that would actually show up as numeric values on your performance reports. Let's imagine we have a function here that loads user data that makes multiple queries to different Firestore collections, and we want to know how long that query takes and also how many documents are read in the process.

```typescript
async loadUserData() {
    const trace = this.perf.trace('load_user_data');
    trace.start();
    
    const itemsQuery = await this.afs.collection('items').get().toPromise();
    trace.incrementMetric('total_size', itemsQuery.size);
    
    const thingsQuery = await this.afs.collection('things').get().toPromise();
    trace.incrementMetric('total_size', thingsQuery.size);
    
    const allData = [...itemsQuery.docs, ...thingsQuery.docs];
    trace.putMetric('total_docs', allData.length);
    
    trace.stop();
    return allData;
}
```

This time I'll be using AngularFire directly, so this code is a little more specialized to Angular, but basically we're just reading a collection of items but we don't know how many items are in that collection. After the read is complete, we'll call `trace.incrementMetric()` and we'll set a metric as "total_size" that will keep track of the total size of all reads that we perform in this function. But we can also create another metric that's just based on the size of the items collection only if we want to do that. We can call `trace.putMetric()` and this will add a metric to this trace that doesn't really change over the lifecycle of the trace.

`incrementMetric()` is really useful when you have data that might change, like incrementing the score on a game or something like that. In our case here, we'll read from another collection called "things", and then this time we'll use the total size of that collection to increment our "total_size" metric. So if there were 10 documents in the first query and then 15 documents in the second query, our total value would be 25 for this particular trace.

Now I like this code for an `async` function, but if this were an observable, it means we would have to pipe in the `tap` operator all over the place to start and stop the trace. But thankfully, James Daniels—who's the lead maintainer of AngularFire—has put in some work to make this a lot easier, especially for Angular RxJS developers.

If you're working in Angular, you're much more likely to be reading collections in the context of an observable. Your most basic use case would just be to pipe in this `performanceTrace` operator and then give it a name, and that will automatically give you the latency of a collection read. You don't even need to call `start()` or `stop()` because it automatically knows to do that when you subscribe to the observable. In this case, it will automatically stop the trace when the observable emits data.

```typescript
import { performanceTrace } from '@angular/fire/performance';

this.items$ = this.afs.collection('items').valueChanges()
    .pipe(
        performanceTrace('load_items'),
        map(items => items.length)
    );
```

But there's also several more operators in there that allow you to handle more advanced use cases. My favorite is `traceUntil()`. This allows you to set up a trace but only stop the trace when a certain condition has been met. For example, say you have a game running and then you're making multiple updates to that document based on the state of the game. Once the `gameOver` property is set to `true`, then it ends the trace.

```typescript
this.game$ = this.afs.doc('game/current').valueChanges()
    .pipe(
        traceUntil('game_play', 'gameOver', true)
    );
```

And then there's also a third option for trace options that allow you to do things like set attributes and metrics like we did before. So overall, this is a very promising update for AngularFire, but more importantly, Firebase Performance is pretty much a no-brainer for every app. It's free, easy to set up, lightweight, and it will help you catch problems that you didn't even know existed.

I'm gonna go ahead and wrap things up there. If this video helped you, please like and subscribe, and if you want even more content, consider becoming a Pro member at Fireship.io. And don't forget to take the quiz on the Fireship mobile app to see if you learned anything. Thanks for watching and I will talk to you soon.
