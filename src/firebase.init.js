// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA_r4gts7gDarFUc1l1ague56-vbS1Mx0g",
  authDomain: "fashionhut-auth.firebaseapp.com",
  projectId: "fashionhut-auth",
  storageBucket: "fashionhut-auth.firebasestorage.app",
  messagingSenderId: "894004109423",
  appId: "1:894004109423:web:8fe7138a28ba0791b72d9a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);