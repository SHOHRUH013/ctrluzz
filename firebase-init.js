// ====== ctrl.uz — Firebase ulagich ======
// 1) console.firebase.google.com -> Loyiha ochasan
// 2) Build > Firestore Database -> "Create database" (production yoki test)
// 3) Build > Authentication -> Sign-in method -> Email/Password -> Enable
//    Authentication > Users -> "Add user" (o'z eming + parol = admin)
// 4) Project settings (⚙) > "Your apps" > Web (</>) -> firebaseConfig'ni nusxalab,
//    pastdagi firebaseConfig ichiga joylashtirasan.

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, getDocs, addDoc, deleteDoc, doc, query, orderBy }
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut }
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

export const firebaseConfig = {
  apiKey: "AIzaSyB7g0w33OM313G8MKOt0CpT_n87dnZCprQ",
  authDomain: "ctrluz.firebaseapp.com",
  projectId: "ctrluz",
  storageBucket: "ctrluz.firebasestorage.app",
  messagingSenderId: "791506048883",
  appId: "1:791506048883:web:e8db64875118511a4f1706",
  measurementId: "G-4RY23SFEFK"
};

export const configured = !firebaseConfig.apiKey.startsWith("PASTE");

let app, db, auth;
if (configured) {
  app  = initializeApp(firebaseConfig);
  db   = getFirestore(app);
  auth = getAuth(app);
}
export { db, auth,
  collection, getDocs, addDoc, deleteDoc, doc, query, orderBy,
  signInWithEmailAndPassword, onAuthStateChanged, signOut };
