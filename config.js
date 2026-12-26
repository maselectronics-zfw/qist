// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCV64ABs_FnqVYxV2ErHwicQy1LV57KbLg",
  authDomain: "mas--electronics.firebaseapp.com",
  projectId: "mas--electronics",
  storageBucket: "mas--electronics.firebasestorage.app",
  messagingSenderId: "460072137516",
  appId: "1:460072137516:web:a14a7f0f25d3e54e1cf289",
  measurementId: "G-H9FWL2PL4D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
