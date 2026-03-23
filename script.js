// Import Firebase (DO NOT CHANGE THESE LINKS)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// 🔴 PASTE YOUR FIREBASE CONFIG HERE
const firebaseConfig = {
  apiKey: "PASTE_YOUR_API_KEY",
  authDomain: "PASTE_YOUR_PROJECT.firebaseapp.com",
  projectId: "PASTE_YOUR_PROJECT_ID",
  appId: "PASTE_YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// 👨‍🎓 Student Login Function
window.studentLogin = function () {
  const email = document.getElementById("studentUser").value;
  const password = document.getElementById("studentPass").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      document.getElementById("message").innerText = "Student Login Successful ✅";
    })
    .catch((error) => {
      document.getElementById("message").innerText = "Invalid Student Login ❌";
      console.error(error.message);
    });
};

// 🛠️ Admin Login Function
window.adminLogin = function () {
  const email = document.getElementById("adminUser").value;
  const password = document.getElementById("adminPass").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      document.getElementById("message").innerText = "Admin Login Successful ✅";
    })
    .catch((error) => {
      document.getElementById("message").innerText = "Invalid Admin Login ❌";
      console.error(error.message);
    });
};
