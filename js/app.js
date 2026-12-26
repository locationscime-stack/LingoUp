// LingoUp — application — by CharlesEtduc
// Accès localStorage blindé (Safari 'Bloquer tous les cookies' fait throw localStorage)
var LS = {
  get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
  set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }
};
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
  var store = loadStore();
  function loadStore() {
    try { return JSON.parse(LS.get("lingoup-v1")) || { xp: 0, streak: 0, lastDay: null, done: {} }; }
    catch (e) { return { xp: 0, streak: 0, lastDay: null, done: {} }; }
  }
  function saveStore() { LS.set("lingoup-v1", JSON.stringify(store)); }
  function addXp(n) { store.xp = (store.xp || 0) + n; saveStore(); renderHeader(); }

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, html) { var d = document.createElement(tag); if (cls) d.className = cls; if (html !== undefined) d.innerHTML = html; return d; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function norm(s) { return String(s || "").toLowerCase().trim().replace(/\s+/g, " ").replace(/[.!]$/, ""); }
  function good(input, answers) { return answers.some(function (a) { return norm(input) === norm(a); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function today() { return new Date().toISOString().slice(0, 10); }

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
    c.innerHTML = "<h2 class='title'>Bonjour Frédéric 👋</h2>" +
      "<p class='sub'>" + (todayDone ? "Défi du jour déjà fait. Série en cours !" : "Votre défi de 5 minutes vous attend.") + "</p>";
    var b = el("button", "btn", todayDone ? "⏱️ Rejouer le défi" : "⏱️ Commencer le défi du jour");
    b.onclick = function () { nav("daily"); };
    c.appendChild(b);
    p.appendChild(c);

    var c2 = el("div", "card");
    c2.innerHTML = "<h3>Leçon en cours</h3><div style='font-size:1.6rem'>" + L.langs[S.lang].flag + "</div>" +
      "<h3>" + esc(L.langs[S.lang].name) + " · Niveau " + S.level + "</h3><p class='sub'>Grammaire + exercices B1 → C2</p>";
    c2.onclick = function () { nav("lessons"); };
    c2.style.cursor = "pointer";
    p.appendChild(c2);

    var grid = el("div", "stat-grid");
    [["🔊", "Prononciation", "pron"], ["📈", "Profil", "profile"]].forEach(function (x) {
      var s = el("div", "stat");
      s.innerHTML = "<div class='v' style='font-size:1.5rem'>" + x[0] + "</div><div class='l'>" + x[1] + "</div>";
      s.style.cursor = "pointer";
      s.onclick = function () { nav(x[2]); };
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

    // génération IA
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
        var inp = el("input", "field");
        inp.style.marginTop = ".3rem";
        inp.placeholder = "Votre réponse…";
        var fb = el("div");
        inp.onkeydown = function (ev) {
          if (ev.key !== "Enter") return;
          var okk = good(inp.value, ex.a);
          fb.innerHTML = okk ? "<span class='ok'>✓</span>" : "<span class='bad'>✗ Réponse : " + esc(ex.a[0]) + "</span>";
          if (okk) addXp(5);
        };
        d.appendChild(inp);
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
        var inp = el("input", "field");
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
    p.appendChild(el("h2", "title", "🔊 Prononciation · " + L.langs[S.lang].flag + " " + esc(L.langs[S.lang].name)));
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
    S.dailyItems = shuffle(L.dailyPool).slice(0, 6);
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
    p.appendChild(el("h2", "title", "⏱️ Défi quotidien · 5 min"));
    var bar = el("div", "bar"); var fill = el("div"); fill.style.width = (S.dailyIdx * 100 / S.dailyItems.length) + "%"; bar.appendChild(fill); p.appendChild(bar);
    var c = el("div", "card");
    c.innerHTML = "<p class='sub'>" + L.langs[it.lang].flag + " " + esc(L.langs[it.lang].name) + "</p><p style='font-weight:600;margin-top:.4rem'>" + esc(it.q) + "</p>";
    var fb = el("div");
    var submit = function () {
      var okk = it.type === "mc" ? S.dailyChoice === it.a[0] : good(inp && inp.value, it.a);
      if (okk) S.dailyScore++;
      fb.innerHTML = okk ? "<p class='ok'>✓</p>" : "<p class='bad'>✗ " + esc(it.a[0]) + "</p>";
      setTimeout(function () { S.dailyIdx++; S.dailyChoice = null; renderDaily(p); }, 800);
    };
    var inp = null;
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
  function renderProfile(p) {
    var level = Math.floor((store.xp || 0) / 100) + 1;
    var inLevel = (store.xp || 0) % 100;
    var days = Object.keys(store.done || {}).length;
    p.appendChild(el("h2", "title", "📈 Profil"));

    var c = el("div", "card");
    var row = el("div", "avatar-row");
    row.appendChild(el("div", "avatar", "F"));
    row.appendChild(el("div", "", "<b>Frédéric</b><br><span class='sub'>Niveau " + level + " · " + (store.xp || 0) + " XP</span>"));
    row.appendChild(el("div", "streak", "🔥 " + (store.streak || 0) + "<small>SÉRIE</small>"));
    c.appendChild(row);
    var bar = el("div", "bar"); var fill = el("div"); fill.style.width = inLevel + "%"; bar.appendChild(fill);
    c.appendChild(bar);
    c.appendChild(el("p", "sub", inLevel + "/100 vers le niveau " + (level + 1)));
    p.appendChild(c);

    var grid = el("div", "stat-grid");
    grid.appendChild(el("div", "stat", "<div class='v'>" + days + "</div><div class='l'>JOURS COMPLÉTÉS</div>"));
    grid.appendChild(el("div", "stat", "<div class='v'>5</div><div class='l'>LANGUES ACTIVES</div>"));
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
      fetch(inp.value, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ user: "frederic", data: store }) })
        .then(function (r) { fb.innerHTML = r.ok ? "<p class='ok'>✓ Progression envoyée.</p>" : "<p class='bad'>⚠ Erreur " + r.status + "</p>"; })
        .catch(function () { fb.innerHTML = "<p class='bad'>⚠ Connexion impossible.</p>"; })
        .then(function () { busy = false; });
    };
    var pullB = el("button", "btn small ghost", "↓ Restaurer");
    pullB.onclick = function () {
      if (busy) return; busy = true;
      fetch(inp.value + "?user=frederic")
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (j) {
          if (j && j.data) { store = Object.assign(store, j.data); saveStore(); renderHeader(); fb.innerHTML = "<p class='ok'>✓ Progression restaurée.</p>"; }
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
    p.appendChild(el("p", "note", "Historique local + serveur — aucune donnée tierce."));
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

    $("flag-btn").onclick = function (ev) { ev.stopPropagation(); $("main-menu").classList.add("hidden"); $("flag-menu").classList.toggle("hidden"); };
    $("menu-btn").onclick = function (ev) { ev.stopPropagation(); $("flag-menu").classList.add("hidden"); $("main-menu").classList.toggle("hidden"); };
    document.addEventListener("click", closeMenus);
    $("main-menu").addEventListener("click", function (ev) { ev.stopPropagation(); });

    $("theme-btn").onclick = function () { S.dark = !S.dark; applyTheme(); };
    $("menu-theme").onclick = function () { S.dark = !S.dark; applyTheme(); closeMenus(); };
    $("main-menu").querySelectorAll("[data-nav]").forEach(function (b) {
      b.onclick = function () { closeMenus(); nav(b.dataset.nav); };
    });
    document.querySelectorAll("#bottom-nav button").forEach(function (b) {
      b.onclick = function () { nav(b.dataset.nav); };
    });
  });
})();
