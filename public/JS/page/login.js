import { auth } from "../firebase.js";
import { $ } from "../app.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
$("form").onsubmit = async e => {
  e.preventDefault();
  try {
    await signInWithEmailAndPassword(auth, $("email").value, $("mdp").value);
    location.href = "discussions.html";
  } catch { $("message").textContent = "Connexion impossible. Vérifie tes identifiants."; }
};
