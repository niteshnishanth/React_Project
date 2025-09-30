import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, OAuthProvider } from "firebase/auth";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAjr4icpjJAWDWHxgDXH4QM3t85rbgZb98",
  authDomain: "my-react-project-b4805.firebaseapp.com",
  projectId: "my-react-project-b4805",
  storageBucket: "my-react-project-b4805.firebasestorage.app",
  messagingSenderId: "426930395441",
  appId: "1:426930395441:web:f82df0e5437acdd8dd3810",
  measurementId: "G-B5HTV4V74E"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth, GoogleAuthProvider, signInWithPopup, OAuthProvider };