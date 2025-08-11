import "./App.css";
import { Landing } from "./components/Landing";
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyBhU5ooY0gb9kI8h74tjVxZGN1swnpCHAg",
  authDomain: "needcode-clone.firebaseapp.com",
  projectId: "needcode-clone",
  storageBucket: "needcode-clone.firebasestorage.app",
  messagingSenderId: "769065162182",
  appId: "1:769065162182:web:03339bddef6ded799acec7",
  measurementId: "G-DGXC2Z36GC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


function App() {
  return (
    <>
      <div>
        <Landing/>
      </div>
    </>
  );
}

export default App;
