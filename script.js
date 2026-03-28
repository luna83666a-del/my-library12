// Import the functions you need from Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// تنظیمات پروژه
const firebaseConfig = {
  apiKey: "AIzaSyA23Cdr6jB03zrqkt0smYAmwjGwdcZCf5E",
  authDomain: "zuhal-library127.firebaseapp.com",
  projectId: "zuhal-library127",
  storageBucket: "zuhal-library127.firebasestorage.app",
  messagingSenderId: "131931891899",
  appId: "1:131931891899:web:2a7959de73d1428d81e19e",
  measurementId: "G-B9T9WMS921"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);
const auth = getAuth(app);

// فرم تماس
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("name")?.value;
    const email = document.getElementById("email")?.value;
    const message = document.getElementById("message")?.value;
    push(ref(db, "messages"), { name, email, message });
    alert("پیام ذخیره شد ✅");
    form.reset();
  });
}

// ثبت‌نام
const signupBtn = document.getElementById("signupBtn");
if (signupBtn) {
  signupBtn.addEventListener("click", () => {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    createUserWithEmailAndPassword(auth, email, password)
      .then(() => alert("ثبت‌نام موفق شد"))
      .catch(err => alert(err.message));
  });
}

// ورود
const loginBtn = document.getElementById("loginBtn");
if (loginBtn) {
  loginBtn.addEventListener("click", () => {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        alert("ورود موفق شد");
        window.location.href = "index.html";
      })
      .catch(err => alert(err.message));
  });
}