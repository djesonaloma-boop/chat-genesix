import { auth } from "../firebase.js";
import { $, proteger } from "../app.js";
import { signOut } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
proteger(() => $("sortir").onclick = () => signOut(auth));
