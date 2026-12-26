// LingoUp — serveur Node (Render) — by CharlesEtduc
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = process.env.RENDER ? "/data" : path.join(__dirname, "data");
const PROGRESS_FILE = path.join(DATA_DIR, "progress.json");

app.use(express.json({ limit: "200kb" }));
// ----- icônes PWA (générées à la volée, logo LP) -----
const zlib = require("zlib");
const ICON_CACHE = {};
function hex2rgb(h) { return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
function lerpC(c1, c2, t) { return [0,1,2].map(i => Math.round(c1[i] + (c2[i] - c1[i]) * t)); }
function inRR(x, y, x0, y0, x1, y1, r) {
  if ((x >= x0 + r && x <= x1 - r) || (y >= y0 + r && y <= y1 - r)) return x >= x0 && x <= x1 && y >= y0 && y <= y1;
  const cx = Math.min(Math.max(x, x0 + r), x1 - r), cy = Math.min(Math.max(y, y0 + r), y1 - r);
  return (x - cx) * (x - cx) + (y - cy) * (y - cy) <= r * r;
}
const GLYPH = {
  L: ["X...", "X...", "X...", "X...", "X...", "X...", "XXX."],
  P: ["XXX.", "X..X", "X..X", "XXX.", "X...", "X...", "X..."]
};
function renderIcon(size) {
  const S = 4, N = size * S;
  const BG = hex2rgb("0b0e1a"), CYAN = hex2rgb("00c3ff"), PINK = hex2rgb("ff2d95");
  const A = hex2rgb("10132a"), B = hex2rgb("1a1f42");
  const rOut = 0.22 * N, ring = 0.02 * N, gw = 4, gh = 7, pad = 0.26 * N;
  const cell = (N - 2 * pad) / (2 * gw + 1);
  const lx = [pad, pad + gw * cell + cell], ly0 = (N - gh * cell) / 2;
  const rows = [];
  for (let y = 0; y < size; y++) {
    const row = Buffer.alloc(1 + size * 3);
    for (let x = 0; x < size; x++) {
      let cr = 0, cg = 0, cb = 0;
      for (let dy = 0; dy < S; dy++) for (let dx = 0; dx < S; dx++) {
        const sx = x * S + dx, sy = y * S + dy;
        let col;
        if (!inRR(sx, sy, 0, 0, N - 1, N - 1, rOut)) col = BG;
        else if (sx < ring || sy < ring || sx > N - 1 - ring || sy > N - 1 - ring) col = lerpC(CYAN, PINK, (sx + sy) / (2 * N));
        else {
          col = lerpC(A, B, (sx + sy) / (2 * N));
          for (let li = 0; li < 2; li++) {
            const gx = Math.floor((sx - lx[li]) / cell), gy = Math.floor((sy - ly0) / cell);
            if (gx >= 0 && gx < gw && gy >= 0 && gy < gh && GLYPH["LP"[li]][gy][gx] === "X") { col = lerpC(CYAN, PINK, ((sx + sy) / (2 * N)) * 0.85); break; }
          }
        }
        cr += col[0]; cg += col[1]; cb += col[2];
      }
      const o = 1 + x * 3;
      row[o] = Math.round(cr / (S * S)); row[o + 1] = Math.round(cg / (S * S)); row[o + 2] = Math.round(cb / (S * S));
    }
    rows.push(row);
  }
  const raw = Buffer.concat(rows);
  function chunk(type, data) {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
    const crc = Buffer.alloc(4); crc.writeUInt32BE(require("zlib").crc32 ? 0 : crc32(body)); 
    return Buffer.concat([len, body, crc]);
  }
  function crc32(buf) {
    let c, table = [];
    for (let n = 0; n < 256; n++) { c = n; for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1); table[n] = c >>> 0; }
    let crc = 0xffffffff;
    for (let i = 0; i < buf.length; i++) crc = table[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
  }
  function chunk2(type, data) {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
    const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(body));
    return Buffer.concat([len, body, crc]);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 2; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk2("IHDR", ihdr),
    chunk2("IDAT", zlib.deflateSync(raw, { level: 9 })),
    chunk2("IEND", Buffer.alloc(0))
  ]);
}
app.get("/icons/icon-:size(180|192|512).png", (req, res) => {
  const size = parseInt(req.params.size, 10);
  if (!ICON_CACHE[size]) ICON_CACHE[size] = renderIcon(size);
  res.set("Content-Type", "image/png");
  res.set("Cache-Control", "public, max-age=86400");
  res.send(ICON_CACHE[size]);
});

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
