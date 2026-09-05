import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD3l_RlDz6OsaHGdpt_o83jLAKdkC0cbJY",
  authDomain: "chandra-surya-academy.firebaseapp.com",
  projectId: "chandra-surya-academy",
  storageBucket: "chandra-surya-academy.firebasestorage.app",
  messagingSenderId: "774542674518",
  appId: "1:774542674518:web:c1d22cede03e92a73e49f7"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);