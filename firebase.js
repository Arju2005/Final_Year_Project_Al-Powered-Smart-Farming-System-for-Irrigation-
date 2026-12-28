// firebase.js (FINAL)

import { initializeApp } from 
"https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import { getAuth } from 
"https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAND0zjU25gMCBl9lzHuqDOY1eeORO_Vf8",
  authDomain: "smart-agriculture-637af.firebaseapp.com",
  projectId: "smart-agriculture-637af",
  storageBucket: "smart-agriculture-637af.firebasestorage.app",
  messagingSenderId: "1075169089402",
  appId: "1:1075169089402:web:6d021a17bf2ca7457b28c3"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };
