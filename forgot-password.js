import { auth } from "../firebase.js";
import { $ } from "../app.js";
import { sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
$("form").onsubmit = async e => {
  e.preventDefault();
  try {
    await sendPasswordResetEmail(auth, $("email").value);
    $("message").textContent = "Si ce compte existe, un e-mail a été envoyé.";
  } catch (err) { $("message").textContent = "Erreur : " + err.code; }
};
