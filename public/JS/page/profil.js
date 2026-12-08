import { db } from "../firebase.js";
import { $, proteger } from "../app.js";
import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
proteger(async user => {
  const ref = doc(db, "users", user.uid);
  $("form").onsubmit = async e => {
    e.preventDefault();
    try {
      await setDoc(ref, { nom: $("nom").value.trim(), bio: $("bio").value.trim() }, { merge: true });
      $("message").textContent = "Profil enregistré.";
    } catch (err) { $("message").textContent = "Erreur : " + err.code; }
  };
  const data = (await getDoc(ref)).data() || {};
  $("nom").value = data.nom || "";
  $("bio").value = data.bio || "";
});
