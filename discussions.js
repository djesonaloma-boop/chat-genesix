import { db } from "../firebase.js";
import { $, proteger, lien } from "../app.js";
import { collection, onSnapshot } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
proteger(user => onSnapshot(collection(db, "users"), snap => {
  const autres = snap.docs.filter(d => d.id !== user.uid);
  $("liste").replaceChildren(...autres.map(d => lien(d.data().nom, "conversation.html?uid=" + encodeURIComponent(d.id))));
  $("message").textContent = autres.length ? "" : "Aucun autre inscrit pour le moment.";
}, err => $("message").textContent = "Erreur : " + err.code));
