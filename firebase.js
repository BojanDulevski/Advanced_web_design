import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDn_QMqya4Logj0291OQWnfX6255QnWvB4",
  authDomain: "nvdlab.firebaseapp.com",
  projectId: "nvdlab",
  storageBucket: "nvdlab.firebasestorage.app",
  messagingSenderId: "402936035454",
  appId: "1:402936035454:web:b3bb2d3380dce3b7b8c02f",
  measurementId: "G-BGWSPMMKBB"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
