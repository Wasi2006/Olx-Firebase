// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut  } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

//   import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-analytics.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyBOAGlfLCIph-_k7o65PFCt62Nj85T2weo",
    authDomain: "olx-web-app-7f225.firebaseapp.com",
    projectId: "olx-web-app-7f225",
    storageBucket: "olx-web-app-7f225.firebasestorage.app",
    messagingSenderId: "431449607122",
    appId: "1:431449607122:web:84384e8f811d839922160b",
    measurementId: "G-H8GK7Y7ECV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);


export{
    auth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
}