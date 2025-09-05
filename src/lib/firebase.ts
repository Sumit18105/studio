
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  "projectId": "welltracku-cpy",
  "appId": "1:336038664914:web:7d2b036713e703ef2a2b0b",
  "storageBucket": "welltracku-cpy.firebasestorage.app",
  "apiKey": "AIzaSyDynw_GJHwbGP0k4P3bX6FktZmeoYeKDW0",
  "authDomain": "welltracku-cpy.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "336038664914"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
