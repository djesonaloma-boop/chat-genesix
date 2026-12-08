import { db } from "../firebase.js";
import { $, proteger } from "../app.js";
import { collection, getCountFromServer } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
proteger(async user => {
  const jeton = await user.getIdTokenResult();
  if (jeton.claims.admin !== true) return $("message").textContent = "Accès refusé.";
  const total = await getCountFromServer(collection(db, "users"));
  $("message").textContent = "Utilisateurs inscrits : " + total.data().count;
});
