// LingoUp — serveur Node (Render) — by CharlesEtduc
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = process.env.RENDER ? "/data" : path.join(__dirname, "data");
const PROGRESS_FILE = path.join(DATA_DIR, "progress.json");

app.use(express.json({ limit: "200kb" }));
app.use(express.static(__dirname, { extensions: ["html"] }));

// ----- stockage progression (fichier disque, survit aux redéploiements si disque persistant) -----
let progress = {};
try { fs.mkdirSync(DATA_DIR, { recursive: true }); } catch (e) {}
try { progress = JSON.parse(fs.readFileSync(PROGRESS_FILE, "utf8")); } catch (e) {}

const save = () => { try { fs.writeFileSync(PROGRESS_FILE, JSON.stringify(progress, null, 2)); } catch (e) { console.error("write fail", e.message); } };

app.get("/api/health", (req, res) => res.json({ ok: true, app: "LingoUp" }));

app.get("/api/progress", (req, res) => {
  const user = (req.query.user || "frederic").toLowerCase();
  res.json({ user, data: progress[user] || null });
});

app.post("/api/progress", (req, res) => {
  const user = ((req.body && req.body.user) || "frederic").toLowerCase();
  if (!req.body || typeof req.body.data !== "object") return res.status(400).json({ error: "data requis" });
  progress[user] = req.body.data;
  save();
  res.json({ ok: true, user });
});

// ----- compteur de connexions -----
let visits = 0;
try { visits = (JSON.parse(fs.readFileSync(path.join(DATA_DIR, "visits.json"), "utf8")) || {}).total || 0; } catch (e) {}
app.post("/api/visit", (req, res) => {
  visits++;
  try { fs.writeFileSync(path.join(DATA_DIR, "visits.json"), JSON.stringify({ total: visits })); } catch (e) {}
  res.json({ total: visits });
});
app.get("/api/visit", (req, res) => res.json({ total: visits }));

// ----- génération d'exercices via API Mistral -----
const MISTRAL_KEY = process.env.LINGOUP_MISTRAL_API_KEY;
const MISTRAL_URL = "https://api.mistral.ai/v1/chat/completions";

app.post("/api/generate", async (req, res) => {
  if (!MISTRAL_KEY) return res.status(500).json({ error: "LINGOUP_MISTRAL_API_KEY non configurée sur le serveur." });
  const { lang = "fr", level = "B1", topic = "" } = req.body || {};
  const names = { fr: "français", en: "anglais", de: "allemand", es: "espagnol", lb: "luxembourgeois" };
  const prompt = [
    "Tu es un professeur de langues. Génère 4 exercices d'entraînement de niveau CEFR " + level + " en " + (names[lang] || lang) + ".",
    topic ? "Point de grammaire : " + topic + "." : "",
    "Format JSON STRICT, sans texte autour :",
    '{ "exercises": [ { "q": "question (consigne et verbe infinitif entre parenthèses)", "a": ["réponse attendue"], "type": "text" } ] }',
    "Alternativement type \"mc\" avec options (4 propositions dont 1 correcte, a = [la réponse correcte]).",
    "Mélange 3 textes et 1 mc. Les questions peuvent être en français, la réponse est dans la langue cible.",
  ].filter(Boolean).join(" ");

  try {
    const r = await fetch(MISTRAL_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + MISTRAL_KEY },
      body: JSON.stringify({
        model: "mistral-small-latest",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        response_format: { type: "json_object" },
      }),
    });
    if (!r.ok) return res.status(502).json({ error: "Mistral API " + r.status });
    const j = await r.json();
    const parsed = JSON.parse(j.choices[0].message.content);
    if (!parsed.exercises || !Array.isArray(parsed.exercises)) throw new Error("format invalide");
    res.json({ exercises: parsed.exercises.slice(0, 4) });
  } catch (e) {
    res.status(500).json({ error: "Génération impossible : " + e.message });
  }
});

app.get("*", (req, res) => res.sendFile(path.join(__dirname, "index.html")));

app.listen(PORT, () => console.log("LingoUp prêt sur le port " + PORT));
