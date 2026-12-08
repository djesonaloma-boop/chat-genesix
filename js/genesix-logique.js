// JS/Genesix-logique.js - Logique globale GENESIX
import { getTheme, saveTheme } from "../api/storage.js";
import { initTheme } from "../lib/genisix-general.js";
initTheme(getTheme, saveTheme);
window.GENESIX = { getTheme, saveTheme };
window.addEventListener("error", (e)=> console.log("GENESIX ERROR:", e.message));
