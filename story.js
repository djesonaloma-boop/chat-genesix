import { db } from "../firebase.js";
import { $, proteger, bulle } from "../app.js";
import { doc, getDoc, addDoc, collection, query, orderBy, limit, onSnapshot, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
const erreur = err => $("message").textContent = "Erreur : " + err.code;
proteger(async user => {
  const nom = (await getDoc(doc(db, "users", user.uid))).data()?.nom;
  const col = collection(db, "stories");
  onSnapshot(query(col, orderBy("creeLe", "desc"), limit(50)), snap => {
    const hier = Date.now() - 86400000;
    $("liste").replaceChildren(...snap.docs.map(d => d.data())
      .filter(s => !s.creeLe || s.creeLe.toMillis() > hier)
      .map(s => bulle(s.nom + " : " + s.texte, s.auteur === user.uid)));
  }, erreur);
  $("form").onsubmit = e => {
    e.preventDefault();
    if (!nom) return $("message").textContent = "Enregistre d'abord ton nom dans Profil.";
    addDoc(col, { texte: $("texte").value.trim(), nom, auteur: user.uid, creeLe: serverTimestamp() }).catch(erreur);
    $("texte").value = "";
  };
});
