// api/auth.js - AUTH GENESIX - Passe par backend/firebase.js
import { auth, db } from "../backend/firebase.js";
import { saveLocalUser, clearLocalUser, getLocalUser } from "./storage.js";
import { makeUsername, friendlyError } from "../lib/genisix-general.js";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, sendPasswordResetEmail, setPersistence, browserLocalPersistence, browserSessionPersistence } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { doc, setDoc, getDoc, updateDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export { friendlyError };
export async function register({ firstName, lastName, email, password, phone, country, city, gender, birthDate, countryCode }){
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  const uid = cred.user.uid;
  const fullName = firstName + " " + lastName;
  const username = makeUsername(firstName, lastName);
  const userData = { firstName, lastName, name: fullName, username, email, phone: (countryCode||"")+(phone||""), country: country||"", city: city||"", gender: gender||"", birthDate: birthDate||"", photoURL: "", bio: "Salut ! Je suis sur GENESIX 💬", points: 100, online: true, createdAt: serverTimestamp(), lastSeen: serverTimestamp() };
  await setDoc(doc(db, "users", uid), userData);
  saveLocalUser({ id: uid, name: fullName, email, phone: userData.phone, city, country, username });
  return { uid, ...userData };
}
export async function login(email, password, remember = true){
  await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence);
  const cred = await signInWithEmailAndPassword(auth, email, password);
  const uid = cred.user.uid;
  const snap = await getDoc(doc(db, "users", uid));
  const data = snap.exists() ? snap.data() : {};
  try{ await updateDoc(doc(db, "users", uid), { online: true, lastSeen: serverTimestamp() }); }catch(e){}
  const local = { id: uid, name: data.name || email.split("@")[0], email, phone: data.phone||"", city: data.city||"", country: data.country||"", username: data.username||"" };
  saveLocalUser(local);
  sessionStorage.removeItem("genesix_just_logged_out");
  return local;
}
export async function logout(){
  try{ const u = getLocalUser(); if(u?.id) await updateDoc(doc(db, "users", u.id), { online:false, lastSeen: serverTimestamp() }); }catch(e){}
  clearLocalUser(); sessionStorage.setItem("genesix_just_logged_out","1"); await signOut(auth);
}
export function onAuthChange(cb){ return onAuthStateChanged(auth, cb); }
export async function resetPassword(email){ return sendPasswordResetEmail(auth, email); }
export function isLogged(){ return !!(getLocalUser()?.id); }
export async function requireAuth(){
  return new Promise((resolve)=>{ const unsub = onAuthStateChanged(auth, (user)=>{ unsub(); if(!user && !getLocalUser()?.id) location.href="login.html"; resolve(user); }); });
}
