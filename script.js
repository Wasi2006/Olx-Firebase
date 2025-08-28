// HTML all elements
let logOutBtn = document.getElementById('logOutRegisterBtn');
let logInBtn = document.getElementById('loginRegisterBtn');
let dashBoardBtn = document.getElementById('Dashboard-view');
let dashBoard = document.getElementById('userDashBoard');

// Hide the dashboard and logout button initially
dashBoardBtn.style.display = 'none';
dashBoard.style.display = 'none';


// Function to fetch and display dynamic cards
// This function fetches product data from an API and displays it in a grid of cards
async function dynamicCards() {
    let apiFetch = await fetch("https://dummyjson.com/products")
    let apiData = await apiFetch.json()
    let { products } = apiData
    let cardsBox = document.getElementById("dynamic-cards");
    console.log(apiData);

    products.map((product) => {
        let { title, description, availabilityStatus, category, shippingInformation, price, rating, thumbnail, brand } = product
        cardsBox.innerHTML += `  <div class="ad-box">
                    <div class="img-box">
                        <img src="${thumbnail}" alt="">
                    </div>
                    <div class="ad-content">
                        <h3>$ ${price}</h3>
                        <p>${title}</p>
                        <div class="address">
                            <p>${shippingInformation}</p>
                            <p>2 days ago</p>
                        </div>
                    </div>
                </div>`
    })
}
dynamicCards();


// Initialize an empty array to store user data
// This array will hold user objects created during registration
let users = [];

// Person class to create user objects
// class Person {
//     constructor(name, email, password) {
//         this.name = name;
//         this.email = email;
//         this.password = password;
//     }
// }

// Function to show the login/register form
function showForm() {
    document.getElementById('popupForm').style.display = 'flex';
}
document.getElementById("loginRegisterBtn").addEventListener("click", showForm)

// Function to close the login/register form
function closeForm() {
    document.getElementById('popupForm').style.display = 'none';
}
document.getElementById("close-btn").addEventListener("click", closeForm)

// Function to toggle between login and register forms
// This function switches the visibility of the login and register forms based on the type parameter


function loginForm() {
    document.getElementById('loginForm').classList.remove('active');
    document.getElementById('registerForm').classList.remove('active');
    document.getElementById('loginTab').classList.remove('active');
    document.getElementById('registerTab').classList.remove('active');

    document.getElementById('loginForm').classList.add('active');
    document.getElementById('loginTab').classList.add('active');
}
document.getElementById("loginTab").addEventListener("click", loginForm)

function registerForm() {
    document.getElementById('loginForm').classList.remove('active');
    document.getElementById('registerForm').classList.remove('active');
    document.getElementById('loginTab').classList.remove('active');
    document.getElementById('registerTab').classList.remove('active');


    document.getElementById('registerForm').classList.add('active');
    document.getElementById('registerTab').classList.add('active');
}
document.getElementById("registerTab").addEventListener("click", registerForm)

// Firebase authentatication 

import { auth, createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "./config.js";

function siginUser(email, password) {
    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Signed up 
            const user = userCredential.user;
            currentUser = user;
            logInBtn.style.display = 'none';
            dashBoardBtn.style.display = 'block';
            
             Swal.fire({
                title: "Registered!",
                icon: "success",
                draggable: true
            });
            // ...
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            
             Swal.fire({
                icon: "error",
                title: "User Alre",
                text: "Something went wrong!",
                footer: '<a href="#">Why do I have this issue?</a>'
            });
            // ..
        });
}

function registerUser() {
    let registerEmail = document.getElementById("registerEmail")
    let registerPassword = document.getElementById("registerPassword")
    siginUser(registerEmail.value, registerPassword.value)
    closeForm()

}
window.registerUser = () => {
    registerUser()
}


function sigUpUser(email, password) {
    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Signed in 
            const user = userCredential.user;
            currentUser = user;
            logInBtn.style.display = 'none';
            dashBoardBtn.style.display = 'block';

            Swal.fire({
                title: "Login success!",
                icon: "success",
                draggable: true
            });
            // ...
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            Swal.fire({
                icon: "error",
                title: "Invalid Creds...",
                text: "Something went wrong!",
                footer: '<a href="#">Why do I have this issue?</a>'
            });
        });
}

function loginUser() {
    let loginEmail = document.getElementById("loginEmail")
    let loginPassword = document.getElementById("loginPassword")
    sigUpUser(loginEmail.value, loginPassword.value)
    closeForm()
}
window.loginUser = () => {
    loginUser()
}

let currentUser = null;
function checkCurrentUser() {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            console.log("ye current user hai", user);
            currentUser = user;
            logInBtn.style.display = "none"
            dashBoardBtn.style.display = "block"
            // User is signed in, see docs for a list of available properties
            // https://firebase.google.com/docs/reference/js/auth.user
            const uid = user.uid;
            // ...
        } else {
            logInBtn.style.display = "block"
            dashBoardBtn.style.display = "none"
            console.log("current user jaaa chuka hai");

            // User is signed out
            // ...
        }
    });

}
checkCurrentUser();



// --- Show Dashboard ---
function showUserDashboard() {
    console.log("Dashboard button clicked!");
    console.log("currentUser:", currentUser);
    console.log("Dashboard element:", dashBoard);



    document.getElementById('loginForm').classList.remove('active');
    document.getElementById('registerForm').classList.remove('active');
    document.getElementById('toggleBtn').style.display = 'none';

    console.log("Dashboard click → currentUser:", currentUser);

    if (currentUser) {
        dashBoard.style.display = 'flex';
        document.getElementById('userDashBoardName').innerText = `UID: ${currentUser.uid}`;
        document.getElementById('userDashBoardEmail').innerText = `Email: ${currentUser.email}`;
    } else {
        dashBoard.style.display = 'none';
        alert("⚠️ You need to log in first!");
    }
}
document.getElementById("Dashboard-view").addEventListener("click", showUserDashboard);


let sellBtn = document.getElementById("sell-btn");
function sellDashboard() {
    if (currentUser) {
        window.location.href = "./add page/adver.html"
        console.log("sell Dashboard")
    } else {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Need to login",
            footer: '<a href="#">Why do I have this issue?</a>'
        });
    }
}
sellBtn.addEventListener("click", sellDashboard)

function logOut() {
    signOut(auth).then(() => {
        alert("Logout successfully")
        currentUser = null
        logInBtn.style.display = "block"
        dashBoardBtn.style.display = "none"
        // Sign-out successful.
    }).catch((error) => {
        console.log(error)
        // An error happened.
    });
}
document.getElementById("testing").addEventListener("click", logOut)