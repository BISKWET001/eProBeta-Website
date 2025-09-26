// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCHPdlS51csZwe2-JWInzVH4XKfYdfPcEY",
  authDomain: "epro-51de4.firebaseapp.com",
  projectId: "epro-51de4",
  storageBucket: "epro-51de4.firebasestorage.app",
  messagingSenderId: "975444095765",
  appId: "1:975444095765:web:dd61af88792b8c9d79ef1c",
  measurementId: "G-HRJ1FQESSE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const auth = getAuth(app);
const db = getFirestore(app);

// Initialize Analytics only on client side
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export { auth, db, analytics };
