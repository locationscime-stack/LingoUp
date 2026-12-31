// LingoUp — application — by CharlesEtduc
// Accès localStorage blindé
var LS = {
  get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
  set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }
};

// Icônes SVG modernes (style Lucide, stroke currentColor)
var ICONS = (function () {
  function svg(inner) {
    return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + "</svg>";
  }
  return {
    home: svg('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-7h6v7"/>'),
    lessons: svg('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 7h7"/>'),
    daily: svg('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5"/><path d="M9 2h6"/>'),
    pron: svg('<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>'),
    profile: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5"/>'),
    edit: svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
    star: svg('<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" fill="currentColor" stroke="none"/>'),
    visits: svg('<path d="M3 12h4l3-9 4 18 3-9h4"/>')
  };
})();

(function () {
  var L = window.LINGOUP;
  var API = ""; // même origine (Render sert le front)

  // ---------- état ----------
  var S = {
    page: "home",
    lang: "fr",
    level: "B1",
    lesson: null,
    step: 0,
    choice: null,
    dailyIdx: 0, dailyScore: 0, dailyItems: [], dailyChoice: null,
    rate: 0.9,
    dark: LS.get("lingoup-theme") !== "light",
  };
  function loadStore() {
    try { return JSON.parse(LS.get("lingoup-v1")) || {}; }
    catch (e) { return {}; }
  }
  var store = loadStore();
  var DEFAULT_STORE = { xp: 0, streak: 0, lastDay: null, done: {}, user: null, visits: 0 };
  Object.keys(DEFAULT_STORE).forEach(function (k) { if (store[k] === undefined) store[k] = DEFAULT_STORE[k]; });
  function saveStore() { LS.set("lingoup-v1", JSON.stringify(store)); }
  function addXp(n) { store.xp = (store.xp || 0) + n; saveStore(); renderHeader(); }
  function profileName() { return store.user && store.user.name ? store.user.name : ""; }
  function slug() { return (profileName() || "frederic").toLowerCase().replace(/[^a-z0-9]+/g, "-"); }

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, html) { var d = document.createElement(tag); if (cls) d.className = cls; if (html !== undefined) d.innerHTML = html; return d; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function norm(s) { return String(s || "").toLowerCase().trim().replace(/\s+/g, " ").replace(/[.!]$/, ""); }
  function good(input, answers) { return answers.some(function (a) { return norm(input) === norm(a); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function today() { return new Date().toISOString().slice(0, 10); }

  // ---------- compteur de connexions (1 par appareil et par jour) ----------
  function countVisit() {
    var t = today();
    store.visits = (store.visits || 0) + (LS.get("lingoup-visit-day") === t ? 0 : 1);
    LS.set("lingoup-visit-day", t);
    saveStore();
    fetch(API + "/api/visit", { method: "POST" })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (j && j.total) { store.visitsTotal = j.total; saveStore(); } })
      .catch(function () {});
  }

  // ---------- header ----------
  function renderHeader() {
    $("hdr-xp").textContent = store.xp || 0;
    var fb = $("flag-btn");
    fb.innerHTML = L.langs[S.lang].flag;
    $("theme-btn").textContent = S.dark ? "☀️" : "🌙";
  }
  function renderFlagMenu() {
    var m = $("flag-menu");
    m.innerHTML = "";
    Object.keys(L.langs).forEach(function (k) {
      var b = el("button", "lang-opt" + (S.lang === k ? " on" : ""), '<span class="flag-ico">' + L.langs[k].flag + "</span>" + L.langs[k].name);
      b.onclick = function () { S.lang = k; closeMenus(); renderHeader(); nav(S.page === "lesson" ? "lessons" : S.page); };
      m.appendChild(b);
    });
  }
  function closeMenus() { $("flag-menu").classList.add("hidden"); $("main-menu").classList.add("hidden"); }

  // ---------- navigation ----------
  function nav(page, lesson) {
    if (lesson !== undefined) S.lesson = lesson;
    if (page !== "lesson") { S.lesson = null; S.step = 0; }
    S.page = page;
    var p = $("page");
    p.innerHTML = "";
    if (page === "home") renderHome(p);
    else if (page === "lessons") renderLessons(p);
    else if (page === "lesson") renderLesson(p);
    else if (page === "pron") renderPron(p);
    else if (page === "daily") startDaily(p);
    else if (page === "profile") renderProfile(p);
    document.querySelectorAll("#bottom-nav button").forEach(function (b) {
      b.classList.toggle("on", b.dataset.nav === page || (page === "lesson" && b.dataset.nav === "lessons"));
    });
    window.scrollTo(0, 0);
  }

  // ---------- pages ----------
  function renderHome(p) {
    var todayDone = store.done && store.done[today()];
    var c = el("div", "card");
    c.innerHTML = "<h2 class='title'>Bonjour " + esc(profileName() || "à toi") + " 👋</h2>" +
      "<p class='sub'>" + (todayDone ? "Défi du jour déjà fait. Série en cours !" : "Votre défi de 5 minutes vous attend.") + "</p>";
    var b = el("button", "btn", todayDone ? "Rejouer le défi" : "Commencer le défi du jour");
    b.onclick = function () { nav("daily"); };
    c.appendChild(b);
    if (!store.user) {
      var pr = el("button", "btn ghost", "Créer mon profil");
      pr.onclick = function () { nav("profile"); };
      c.appendChild(pr);
    }
    p.appendChild(c);

    var c2 = el("div", "card");
    c2.innerHTML = "<h3>Leçon en cours</h3><div style='font-size:1.6rem'>" + L.langs[S.lang].flag + "</div>" +
      "<h3>" + esc(L.langs[S.lang].name) + " · Niveau " + S.level + "</h3><p class='sub'>Grammaire + exercices B1 → C2</p>";
    c2.onclick = function () { nav("lessons"); };
    c2.style.cursor = "pointer";
    p.appendChild(c2);

    var grid = el("div", "stat-grid");
    [["pron", "Prononciation"], ["profile", "Profil"]].forEach(function (x) {
      var s = el("div", "stat");
      s.innerHTML = "<div class='v' style='color:var(--neon)'>" + ICONS[x[0]] + "</div><div class='l'>" + x[1] + "</div>";
      s.style.cursor = "pointer";
      s.onclick = function () { nav(x[0]); };
      grid.appendChild(s);
    });
    p.appendChild(grid);
  }

  function renderLessons(p) {
    var head = el("h2", "title", "📚 Leçons · " + L.langs[S.lang].flag + " " + esc(L.langs[S.lang].name));
    p.appendChild(head);
    var pills = el("div", "pill-row");
    L.levels.forEach(function (lv) {
      var b = el("button", "pill" + (S.level === lv ? " on amber" : ""), lv);
      b.onclick = function () { S.level = lv; nav("lessons"); };
      pills.appendChild(b);
    });
    p.appendChild(pills);

    var lessons = (L.lessons[S.lang] || {})[S.level] || [];
    if (!lessons.length) p.appendChild(el("p", "sub", "Leçons bientôt disponibles pour ce niveau."));
    lessons.forEach(function (ls) {
      var c = el("div", "card");
      c.innerHTML = "<h3>" + esc(ls.title) + "</h3><p class='sub'>" + ls.exercises.length + " exercice(s) · grammaire + entraînement</p>";
      c.style.cursor = "pointer";
      c.onclick = function () { nav("lesson", ls); };
      p.appendChild(c);
    });

    var ai = el("div", "card");
    ai.innerHTML = "<h3>🤖 Générer des exercices (IA Mistral)</h3><p class='sub'>4 exercices inédits en " + esc(L.langs[S.lang].name) + " niveau " + S.level + ", sur un point de grammaire au choix.</p>";
    var inp = el("input", "field");
    inp.placeholder = "Point de grammaire (ex. conditionnel, modalverben…)";
    var go = el("button", "btn", "Générer");
    go.onclick = function () { generateAI(ai, inp.value, go); };
    ai.appendChild(inp);
    ai.appendChild(go);
    p.appendChild(ai);
  }

  function generateAI(container, topic, btn) {
    var box = $("ai-result");
    if (box) box.remove();
    btn.disabled = true; btn.textContent = "Génération…";
    fetch(API + "/api/generate", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lang: S.lang, level: S.level, topic: topic })
    }).then(function (r) { return r.json(); }).then(function (j) {
      btn.disabled = false; btn.textContent = "Générer";
      if (j.error) { container.appendChild(el("p", "bad", esc(j.error))); return; }
      var b = el("div", "ai-box");
      b.id = "ai-result";
      b.appendChild(el("div", "tag", "Exercices générés par IA"));
      (j.exercises || []).forEach(function (ex, i) {
        var d = el("div", "ai-ex", "<b>" + (i + 1) + ".</b> " + esc(ex.q));
        var inp2 = el("input", "field");
        inp2.style.marginTop = ".3rem";
        inp2.placeholder = "Votre réponse…";
        var fb = el("div");
        inp2.onkeydown = function (ev) {
          if (ev.key !== "Enter") return;
          var okk = good(inp2.value, ex.a);
          fb.innerHTML = okk ? "<span class='ok'>✓</span>" : "<span class='bad'>✗ Réponse : " + esc(ex.a[0]) + "</span>";
          if (okk) addXp(5);
        };
        d.appendChild(inp2);
        d.appendChild(fb);
        b.appendChild(d);
      });
      container.appendChild(b);
    }).catch(function (e) {
      btn.disabled = false; btn.textContent = "Générer";
      container.appendChild(el("p", "bad", "Connexion impossible au serveur."));
    });
  }

  function renderLesson(p) {
    var ls = S.lesson;
    var total = ls.exercises.length;
    p.appendChild(el("h2", "title", esc(ls.title)));
    var bar = el("div", "bar"); var fill = el("div"); bar.appendChild(fill); p.appendChild(bar);

    var c = el("div", "card");
    if (S.step === 0) {
      fill.style.width = (100 / (total + 1)) + "%";
      c.innerHTML = "<div class='tag' style='color:var(--neon);font-size:.7rem;letter-spacing:2px;text-transform:uppercase;font-weight:700'>Grammaire</div><p>" + esc(ls.grammar) + "</p>";
      var exl = el("ul", "", ""); exl.style.margin = ".6rem 0 0 1rem";
      ls.examples.forEach(function (e) { exl.appendChild(el("li", "", "• " + esc(e))); });
      c.appendChild(exl);
      var b = el("button", "btn", "Commencer les exercices →");
      b.onclick = function () { S.step = 1; nav("lesson", ls); };
      c.appendChild(b);
    } else if (S.step <= total) {
      var ex = ls.exercises[S.step - 1];
      fill.style.width = (S.step * 100 / (total + 1)) + "%";
      p.appendChild(el("p", "sub", "Exercice " + S.step + "/" + total));
      c.innerHTML = "<p style='font-weight:600'>" + esc(ex.q) + "</p>";
      var fb = el("div");
      var inp = null;
      var submit = function () {
        var val, okk;
        if (ex.type === "mc") {
          if (!S.choice) return;
          okk = S.choice === ex.a[0];
        } else { val = inp.value; if (!val.trim()) return; okk = good(val, ex.a); }
        fb.innerHTML = okk ? "<p class='ok'>✓</p>" : "<p class='bad'>✗ Réponse : " + esc(ex.a[0]) + "</p>";
        if (okk) addXp(5);
        setTimeout(function () { S.step++; S.choice = null; nav("lesson", ls); }, 900);
      };
      if (ex.type === "mc") {
        ex.options.forEach(function (o) {
          var b = el("button", "mc-opt", esc(o));
          b.onclick = function () {
            document.querySelectorAll(".mc-opt").forEach(function (x) { x.classList.remove("sel"); });
            b.classList.add("sel"); S.choice = o;
          };
          c.appendChild(b);
        });
      } else {
        inp = el("input", "field");
        inp.placeholder = "Votre réponse…";
        inp.onkeydown = function (ev) { if (ev.key === "Enter") submit(); };
        c.appendChild(inp);
      }
      c.appendChild(fb);
      var b2 = el("button", "btn", "Valider");
      b2.onclick = submit;
      c.appendChild(b2);
    } else {
      fill.style.width = "100%";
      c.innerHTML = "<div style='text-align:center;padding:1rem 0'><div style='font-size:2.2rem'>🎯</div><h3>Leçon terminée ! +20 XP</h3></div>";
      var back = el("button", "btn", "Retour aux leçons");
      back.onclick = function () { addXp(20); nav("lessons"); };
      c.appendChild(back);
    }
    p.appendChild(c);
  }

  function renderPron(p) {
    p.appendChild(el("h2", "title", "Prononciation · " + L.langs[S.lang].flag + " " + esc(L.langs[S.lang].name)));
    p.appendChild(el("p", "sub", "Changez de langue via le drapeau en haut. Cliquez sur un mot pour l'écouter."));
    var row = el("div", "");
    row.style.cssText = "display:flex;align-items:center;gap:.7rem;font-size:.85rem;margin:.8rem 0";
    row.innerHTML = "<span class='sub'>Vitesse</span>";
    var r = el("input"); r.type = "range"; r.min = "0.5"; r.max = "1.2"; r.step = "0.1"; r.value = String(S.rate);
    var rl = el("span", "", S.rate.toFixed(1) + "×");
    r.oninput = function () { S.rate = parseFloat(r.value); rl.textContent = S.rate.toFixed(1) + "×"; };
    row.appendChild(r); row.appendChild(rl);
    p.appendChild(row);

    (L.pronounce[S.lang] || []).forEach(function (w) {
      var b = el("button", "word-btn", "<span>" + esc(w) + "</span><span class='play'>▶</span>");
      b.onclick = function () {
        if (!window.speechSynthesis) return;
        var u = new SpeechSynthesisUtterance(w);
        u.lang = L.langs[S.lang].code; u.rate = S.rate;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(u);
      };
      p.appendChild(b);
    });
    if (S.lang === "lb") p.appendChild(el("p", "note", "Note : la voix luxembourgeoise dépend du navigateur ; si aucune voix lb-LU n'est installée, le mot ne sera pas lu."));
  }

  // ---------- défi quotidien ----------
  function startDaily(p) {
    S.dailyItems = shuffle(L.dailyPool.filter(function (it) { return it.lang === S.lang; })).slice(0, 6);
    S.dailyIdx = 0; S.dailyScore = 0; S.dailyChoice = null;
    renderDaily(p);
  }
  function renderDaily(p) {
    p.innerHTML = "";
    if (S.dailyIdx >= S.dailyItems.length) {
      var sc = S.dailyScore, n = S.dailyItems.length;
      p.appendChild(el("h2", "title", sc === n ? "🏆" : sc >= n / 2 ? "👏" : "💪"));
      p.appendChild(el("p", "", "<b style='font-size:1.2rem'>" + sc + "/" + n + " · +" + sc * 10 + " XP</b>"));
      p.appendChild(el("p", "sub", "Session de 5 minutes terminée."));
      var b = el("button", "btn", "Enregistrer ma progression");
      b.onclick = function () {
        var t = today();
        var yest = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
        store.streak = store.lastDay === yest ? (store.streak || 0) + 1 : store.lastDay === t ? (store.streak || 0) : 1;
        store.lastDay = t;
        store.done = store.done || {}; store.done[t] = true;
        addXp(sc * 10);
        saveStore();
        nav("profile");
      };
      p.appendChild(b);
      return;
    }
    var it = S.dailyItems[S.dailyIdx];
    p.appendChild(el("h2", "title", "Défi quotidien · 5 min"));
    var bar = el("div", "bar"); var fill = el("div"); fill.style.width = (S.dailyIdx * 100 / S.dailyItems.length) + "%"; bar.appendChild(fill); p.appendChild(bar);
    var c = el("div", "card");
    c.innerHTML = "<p class='sub'>" + L.langs[it.lang].flag + " " + esc(L.langs[it.lang].name) + "</p><p style='font-weight:600;margin-top:.4rem'>" + esc(it.q) + "</p>";
    var fb = el("div");
    var inp = null;
    var submit = function () {
      var okk = it.type === "mc" ? S.dailyChoice === it.a[0] : good(inp && inp.value, it.a);
      if (okk) S.dailyScore++;
      fb.innerHTML = okk ? "<p class='ok'>✓</p>" : "<p class='bad'>✗ " + esc(it.a[0]) + "</p>";
      setTimeout(function () { S.dailyIdx++; S.dailyChoice = null; renderDaily(p); }, 800);
    };
    if (it.type === "mc") {
      it.options.forEach(function (o) {
        var b = el("button", "mc-opt", esc(o));
        b.onclick = function () {
          document.querySelectorAll(".mc-opt").forEach(function (x) { x.classList.remove("sel"); });
          b.classList.add("sel"); S.dailyChoice = o;
        };
        c.appendChild(b);
      });
    } else {
      inp = el("input", "field");
      inp.placeholder = "Réponse…";
      inp.onkeydown = function (ev) { if (ev.key === "Enter") submit(); };
      c.appendChild(inp);
    }
    c.appendChild(fb);
    var b2 = el("button", "btn", "Valider");
    b2.onclick = submit;
    c.appendChild(b2);
    p.appendChild(c);
  }

  // ---------- profil ----------
  function profileForm(p) {
    var c = el("div", "card");
    c.innerHTML = "<h3>Créer mon profil</h3><p class='sub'>Nom et email suffisent. Le profil sert à la sauvegarde de la progression.</p>";
    var nInp = el("input", "field");
    nInp.placeholder = "Votre nom";
    if (store.user) nInp.value = store.user.name || "";
    nInp.style.marginTop = ".5rem";
    var eInp = el("input", "field");
    eInp.placeholder = "Votre email";
    if (store.user) eInp.value = store.user.email || "";
    eInp.style.marginTop = ".4rem";
    eInp.type = "email";
    var fb = el("div");
    var b = el("button", "btn", store.user ? "Enregistrer" : "Créer mon profil");
    b.onclick = function () {
      var n = nInp.value.trim();
      if (!n) { fb.innerHTML = "<p class='bad'>Le nom est requis.</p>"; return; }
      store.user = { name: n, email: eInp.value.trim(), created: store.user ? store.user.created : today() };
      saveStore();
      nav("profile");
    };
    c.appendChild(nInp);
    c.appendChild(eInp);
    c.appendChild(fb);
    c.appendChild(b);
    p.appendChild(c);
  }

  function renderProfile(p) {
    p.appendChild(el("h2", "title", "Profil"));

    if (!store.user) {
      profileForm(p);
      return;
    }

    var level = Math.floor((store.xp || 0) / 100) + 1;
    var inLevel = (store.xp || 0) % 100;
    var days = Object.keys(store.done || {}).length;

    var c = el("div", "card");
    var row = el("div", "avatar-row");
    row.appendChild(el("div", "avatar", esc(profileName().charAt(0).toUpperCase())));
    row.appendChild(el("div", "", "<b>" + esc(profileName()) + "</b><br><span class='sub'>" + esc(store.user.email || "sans email") + " · Niveau " + level + " · " + (store.xp || 0) + " XP</span>"));
    row.appendChild(el("div", "streak", "🔥 " + (store.streak || 0) + "<small>SÉRIE</small>"));
    var editB = el("button", "icon-btn", ICONS.edit);
    editB.title = "Modifier le profil";
    editB.style.cssText = "margin-left:.4rem;border:1px solid var(--border)";
    editB.onclick = function () {
      p.innerHTML = "";
      p.appendChild(el("h2", "title", "Profil"));
      profileForm(p);
    };
    row.appendChild(editB);
    c.appendChild(row);
    var bar = el("div", "bar"); var fill = el("div"); fill.style.width = inLevel + "%"; bar.appendChild(fill);
    c.appendChild(bar);
    c.appendChild(el("p", "sub", inLevel + "/100 vers le niveau " + (level + 1)));
    p.appendChild(c);

    var grid = el("div", "stat-grid");
    grid.appendChild(el("div", "stat", "<div class='v'>" + days + "</div><div class='l'>JOURS COMPLÉTÉS</div>"));
    grid.appendChild(el("div", "stat", "<div class='v'>" + (store.visits || 0) + "</div><div class='l'>CONNEXIONS</div>"));
    p.appendChild(grid);

    var d = el("button", "btn", "Faire le défi du jour (+XP)");
    d.onclick = function () { nav("daily"); };
    p.appendChild(d);

    // synchronisation serveur
    var sync = el("div", "card");
    sync.innerHTML = "<h3>☁️ Sauvegarde de la progression</h3><p class='sub'>La progression est locale (navigateur). Envoyez-la au serveur pour la conserver entre appareils.</p>";
    var url = LS.get("lingoup-sync-url") || (API + "/api/progress");
    var inp = el("input", "field");
    inp.value = url;
    inp.style.marginTop = ".5rem";
    inp.oninput = function () { LS.set("lingoup-sync-url", inp.value); };
    var fb = el("div");
    var busy = false;
    var pushB = el("button", "btn small", "↑ Envoyer");
    pushB.onclick = function () {
      if (busy) return; busy = true;
      fetch(inp.value, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ user: slug(), data: store }) })
        .then(function (r) { fb.innerHTML = r.ok ? "<p class='ok'>✓ Progression envoyée.</p>" : "<p class='bad'>⚠ Erreur " + r.status + "</p>"; })
        .catch(function () { fb.innerHTML = "<p class='bad'>⚠ Connexion impossible.</p>"; })
        .then(function () { busy = false; });
    };
    var pullB = el("button", "btn small ghost", "↓ Restaurer");
    pullB.onclick = function () {
      if (busy) return; busy = true;
      fetch(inp.value + "?user=" + encodeURIComponent(slug()))
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (j) {
          if (j && j.data) { store = Object.assign(store, j.data); saveStore(); renderHeader(); fb.innerHTML = "<p class='ok'>✓ Progression restaurée.</p>"; nav("profile"); }
          else fb.innerHTML = "<p class='bad'>⚠ Aucune donnée côté serveur.</p>";
        })
        .catch(function () { fb.innerHTML = "<p class='bad'>⚠ Connexion impossible.</p>"; })
        .then(function () { busy = false; });
    };
    sync.appendChild(inp);
    var row2 = el("div", ""); row2.style.cssText = "display:flex;gap:.5rem;margin-top:.5rem";
    row2.appendChild(pushB); row2.appendChild(pullB);
    sync.appendChild(row2);
    sync.appendChild(fb);
    p.appendChild(sync);
    p.appendChild(el("p", "note", "Compteur de connexions : 1 par appareil et par jour · total serveur : " + (store.visitsTotal || "?")));
  }

  // ---------- thème ----------
  function applyTheme() {
    document.body.classList.toggle("light", !S.dark);
    document.body.classList.toggle("dark", S.dark);
    LS.set("lingoup-theme", S.dark ? "dark" : "light");
    renderHeader();
  }

  // ---------- init ----------
  document.addEventListener("DOMContentLoaded", function () {
    applyTheme();
    renderHeader();
    renderFlagMenu();
    nav("home");
    countVisit();

    // icônes SVG dans la nav basse et le menu
    document.querySelectorAll("#bottom-nav button").forEach(function (b) {
      var ic = b.querySelector("span[data-ico]") || b.querySelector("span");
      if (ic && ICONS[b.dataset.nav]) ic.innerHTML = ICONS[b.dataset.nav];
      b.onclick = function () { nav(b.dataset.nav); };
    });
    $("main-menu").querySelectorAll("[data-nav]").forEach(function (b) {
      if (ICONS[b.dataset.nav]) b.innerHTML = ICONS[b.dataset.nav] + " " + b.textContent.trim();
      b.onclick = function () { closeMenus(); nav(b.dataset.nav); };
    });

    $("flag-btn").onclick = function (ev) { ev.stopPropagation(); $("main-menu").classList.add("hidden"); $("flag-menu").classList.toggle("hidden"); };
    $("menu-btn").onclick = function (ev) { ev.stopPropagation(); $("flag-menu").classList.add("hidden"); $("main-menu").classList.toggle("hidden"); };
    document.addEventListener("click", closeMenus);
    $("main-menu").addEventListener("click", function (ev) { ev.stopPropagation(); });

    $("theme-btn").onclick = function () { S.dark = !S.dark; applyTheme(); };
    $("menu-theme").onclick = function () { S.dark = !S.dark; applyTheme(); closeMenus(); };
  });
})();
