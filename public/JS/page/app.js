import { auth } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
export const $ = id => document.getElementById(id);
export function proteger(suite) {
  onAuthStateChanged(auth, user => user ? suite(user) : location.replace("login.html"));
}
export function lien(texte, url) {
  const a = document.createElement("a");
  a.className = "contact"; a.textContent = texte; a.href = url;
  return a;
}
export function bulle(texte, moi) {
  const d = document.createElement("div");
  d.className = moi ? "bulle moi" : "bulle"; d.textContent = texte;
  return d;
}
