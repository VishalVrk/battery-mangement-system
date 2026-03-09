import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDAFJCpN0E6xhZqmKmDLHFyqs4CZHlkgwE",
  authDomain: "realtime-dashboard-2-6206f.firebaseapp.com",
  projectId: "realtime-dashboard-2-6206f",
  storageBucket: "realtime-dashboard-2-6206f.firebasestorage.app",
  messagingSenderId: "441136412117",
  appId: "1:441136412117:web:32c8f77449422fca96b95c",
  measurementId: "G-YDB48S4MPT"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
