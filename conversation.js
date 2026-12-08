import { db } from "../firebase.js";
import { $, proteger, bulle } from "../app.js";
import { idDiscussion } from "../genesix-logique.js";
import { doc, getDoc, setDoc, addDoc, collection, query, orderBy, limitToLast, onSnapshot, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
const autre = new URLSearchParams(location.search).get("uid");
const erreur = err => $("message").textContent = "Erreur : " + (err.code || err.message);
proteger(async user => {
  if (!autre || autre === user.uid) return location.replace("discussions.html");
  try {
    const profil = await getDoc(doc(db, "users", autre));
    if (!profil.exists()) return location.replace("discussions.html");
    document.querySelector("h1").textContent = profil.data().nom;
    const id = idDiscussion(user.uid, autre);
    await setDoc(doc(db, "chats", id), { membres: [user.uid, autre].sort() }, { merge: true });
    const msgs = collection(db, "chats", id, "messages");
    onSnapshot(query(msgs, orderBy("creeLe"), limitToLast(100)), snap => {
      $("messages").replaceChildren(...snap.docs.map(d => bulle(d.data().texte, d.data().auteur === user.uid)));
      window.scrollTo(0, document.body.scrollHeight);
    }, erreur);
    $("envoyer").disabled = false;
    $("form").onsubmit = e => {
      e.preventDefault();
      const texte = $("texte").value.trim();
      if (!texte) return;
      $("texte").value = "";
      addDoc(msgs, { texte, auteur: user.uid, creeLe: serverTimestamp() }).catch(erreur);
    };
  } catch (err) { erreur(err); }
});
