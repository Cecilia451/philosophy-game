// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCaBYm9bokxTMEkFGUKCELVG_5PbshUTr0",
  authDomain: "philosophy-game-7214f.firebaseapp.com",
  projectId: "philosophy-game-7214f",
  storageBucket: "philosophy-game-7214f.appspot.com",
  messagingSenderId: "858833998490",
  appId: "1:858833998490:web:abbd4034932c2d60be0523"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// Elements
const loginBtn = document.getElementById("login-btn");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loginError = document.getElementById("login-error");
const luceImg = document.getElementById("luce");

// Mood Function
function setLuce(mood) {
  // Available: 'neutral', 'thinking', 'encouraging', 'happy', 'celebrate'
  luceImg.src = `assets/luce/luce-${mood}.png`;
}

// 1. Initial State
setLuce('neutral');

// 2. Interaction Moods
emailInput.addEventListener('focus', () => setLuce('encouraging'));
passwordInput.addEventListener('focus', () => setLuce('encouraging'));
emailInput.addEventListener('input', () => setLuce('happy')); // Smiles while you type

// 3. Login/Sign-up Logic
loginBtn.addEventListener("click", () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email || !password) {
    setLuce('neutral');
    loginError.textContent = "Enter email and password!";
    return;
  }

  // Luce starts thinking during the network request
  setLuce('thinking');

  auth.signInWithEmailAndPassword(email, password)
    .then(() => {
      // Success Login
      setLuce('celebrate');
      setTimeout(() => { window.location.href = "game.html"; }, 800);
    })
    .catch((error) => {
      // If login fails, try to Create Account (Sign Up)
      auth.createUserWithEmailAndPassword(email, password)
        .then(() => {
          // Success Sign Up
          setLuce('celebrate');
          setTimeout(() => { window.location.href = "game.html"; }, 800);
        })
        .catch(err => {
          // Total failure
          setLuce('neutral');
          loginError.textContent = err.message;
        });
    });
});