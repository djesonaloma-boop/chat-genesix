// backend/app.js - Serveur GENESIX
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static(path.join(__dirname, "..")));
app.get("/api/health", (req,res)=> res.json({ app:"GENESIX", status:"OK", creator:"Jason Aloma", firebase:"genesix-81b12" }));
app.get("*", (req,res)=> res.sendFile(path.join(__dirname, "..", "index.html")));
app.listen(PORT, ()=> console.log("GENESIX sur http://localhost:"+PORT));
export default app;
