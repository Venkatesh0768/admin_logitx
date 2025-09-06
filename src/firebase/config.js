// import { initializeApp } from 'firebase/app';
// import { getFirestore } from 'firebase/firestore';
// import { getAuth } from 'firebase/auth';
// import { getApps } from 'firebase/app';

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyBmky-mGoSn2Wm8qOOAtOQaKsDuGAUQ0e4",
//   authDomain: "logitx-edadb.firebaseapp.com",
//   projectId: "logitx-edadb",
//   storageBucket: "logitx-edadb.firebasestorage.app",
//   messagingSenderId: "711590092502",
//   appId: "1:711590092502:web:bd26b1b846b9b639ad3377",
// };

// // Initialize Firebase only if no apps exist
// let app;
// if (getApps().length === 0) {
//   app = initializeApp(firebaseConfig);
// } else {
//   app = getApps()[0];
// }

// const db = getFirestore(app);
// const auth = getAuth(app);

// export { db, auth };

import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Initialize Firebase only if no apps exist
let app;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };


