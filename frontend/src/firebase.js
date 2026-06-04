
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDRTgYjc1IcPIu__2n0iU4GVTZTuEC9XaQ",
  authDomain: "smart-task-manager-9ca9a.firebaseapp.com",
  databaseURL: "https://smart-task-manager-9ca9a-default-rtdb.firebaseio.com",
  projectId: "smart-task-manager-9ca9a",
  storageBucket: "smart-task-manager-9ca9a.firebasestorage.app",
  messagingSenderId: "508555598546",
  appId: "1:508555598546:web:cf00f595f55c4d148cab0b"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);