// firebaseConfig.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-auth.js";

// 🔥 Your Firebase config (use your own keys)
const firebaseConfig = {
  apiKey: "AIzaSyBx9kG4E0JEQVmnsIk7n82sOI9G2e8s0l8",
  authDomain: "cherryberry-f8abd.firebaseapp.com",
  projectId: "cherryberry-f8abd",
  storageBucket: "cherryberry-f8abd.firebasestorage.app",
  messagingSenderId: "1000381888249",
  appId: "1:1000381888249:web:e1ece3fd03b3da5cf99428",
  measurementId: "G-EHCFL2TQ50"
};

// ✅ Initialize Firebase once
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Export to reuse in other pages
export { auth };
