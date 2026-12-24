# LingoUp 🚀

Apprentissage des langues — **FR · EN · DE · ES · LB** — niveaux **B1 à C2** — *by CharlesEtduc*.

## Fonctionnalités
- 📚 Leçons de grammaire + exercices interactifs par langue et niveau (B1, B2, C1, C2)
- 🤖 **Génération d'exercices par IA** (API Mistral, `/api/generate`)
- 🔊 Prononciation : mots lus à voix haute (Web Speech API), vitesse réglable
- ⏱️ Défi quotidien de 5 minutes (6 questions, XP, série/streak)
- 📈 Profil : niveau, XP, série, jours complétés
- ☁️ Sauvegarde de la progression (`/api/progress`) : localStorage + serveur
- 🌙 Mode sombre (charte néon) / mode clair
- Choix de langue par drapeau dans la barre du haut, menu points et navigation basse

## Déploiement Render
1. New Web Service → ce repo, branche `main`
2. Build : `npm install` — Start : `npm start`
3. Variable d'environnement : `LINGOUP_MISTRAL_API_KEY` (clé API Mistral pour la génération d'exercices)
4. Optionnel : disque persistant monté sur `/data` pour conserver les progressions entre redémarrages (sinon stockage mémoire/fichier éphémère)

`render.yaml` est fourni (Blueprint).

## Structure
- `index.html` — shell de l'application
- `css/style.css` — charte (BacauPeril : néon #00f0ff, rose #ff2d95, jaune #ffd400)
- `js/data.js` — leçons, prononciation, pool du défi quotidien
- `js/app.js` — application (vanilla JS, PWA-ready)
- `server.js` — Express : statique + `/api/progress` + `/api/generate` (Mistral)

## Règle de cache
Toute modification de `js/*.js` ou `css/*.css` nécessite un bump `?v=` dans `index.html` (cache iOS tenace).
