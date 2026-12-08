import { auth, db } from "../firebase.js";
import { $ } from "../app.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
$("form").onsubmit = async e => {
  e.preventDefault();
  try {
    const { user } = await createUserWithEmailAndPassword(auth, $("email").value, $("mdp").value);
    await setDoc(doc(db, "users", user.uid), { nom: $("nom").value.trim(), creeLe: serverTimestamp() });
    location.href = "discussions.html";
  } catch (err) { $("message").textContent = "Erreur : " + err.code; }
};
