import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyCAiAbVcEg6RVPboQWk787N2_6KPIOAk1E",
    authDomain: "skillsakhi-23862.firebaseapp.com",
    projectId: "skillsakhi-23862",
    storageBucket: "skillsakhi-23862.firebasestorage.app",
    messagingSenderId: "205430263449",
    appId: "1:205430263449:web:3ca1f039f1f4cdeac9b208"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);