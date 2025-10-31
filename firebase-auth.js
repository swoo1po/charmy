// ---------------- Firebase Login State Handler ----------------
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBx9kG4E0JEQVmnsIk7n82sOI9G2e8s0l8",
  authDomain: "cherryberry-f8abd.firebaseapp.com",
  projectId: "cherryberry-f8abd",
  storageBucket: "cherryberry-f8abd.firebasestorage.app",
  messagingSenderId: "1000381888249",
  appId: "1:1000381888249:web:e1ece3fd03b3da5cf99428",
  measurementId: "G-EHCFL2TQ50"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const loginBtn = document.getElementById("header-login-btn");
const logoutBtn = document.getElementById("logout-btn");
const mobileLogin = document.querySelector(".mobile-login");

// ✅ Auth state listener
onAuthStateChanged(auth, (user) => {
  if (user) {
    if (loginBtn) loginBtn.style.display = "none";
    if (logoutBtn) logoutBtn.style.display = "inline-block";
    if (mobileLogin) mobileLogin.style.display = "none";
  } else {
    if (loginBtn) loginBtn.style.display = "inline-block";
    if (logoutBtn) logoutBtn.style.display = "none";
    if (mobileLogin) mobileLogin.style.display = "block";
  }
});

// 🚪 Logout action
if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
    alert("Logged out successfully 💖");
    window.location.href = "login1.html";
  });
}
