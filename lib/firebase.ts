import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: 'AIzaSyA21SWSi4YrbFpHr4yNid2_IqEL1VEKYPo',
    appId: '1:4664301562:web:1598937639b8e593007643',
    messagingSenderId: '4664301562',
    projectId: 'pos-system-011',
    authDomain: 'pos-system-011.firebaseapp.com',
    storageBucket: 'pos-system-011.firebasestorage.app',
    measurementId: 'G-ESN2487CJZ',
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { app, db, auth, storage };
