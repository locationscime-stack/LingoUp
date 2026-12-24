// LingoUp — données de cours — by CharlesEtduc
window.LINGOUP = {
  langs: {
    fr: { code: "fr-FR", flag: "🇫🇷", name: "Français" },
    en: { code: "en-GB", flag: "🇬🇧", name: "Anglais" },
    de: { code: "de-DE", flag: "🇩🇪", name: "Allemand" },
    es: { code: "es-ES", flag: "🇪🇸", name: "Espagnol" },
    lb: { code: "lb-LU", flag: "🇱🇺", name: "Luxembourgeois" }
  },
  levels: ["B1", "B2", "C1", "C2"],
  lessons: {
    fr: {
      B1: [
        { id: "fr-b1-1", title: "Le conditionnel présent",
          grammar: "Radical du futur + terminaisons de l'imparfait (-ais, -ais, -ait, -ions, -iez, -aient). Exprime l'hypothèse, la politesse, l'irréel du présent.",
          examples: ["Je voudrais un café.", "Si j'avais le temps, je voyagerais."],
          exercises: [
            { q: "Si j'étais riche, j'___ une maison. (acheter)", a: ["achèterais"] },
            { q: "Vous ___ venir demain ? (pouvoir, forme polie)", a: ["pourriez"] }
          ] },
        { id: "fr-b1-2", title: "Les pronoms relatifs (qui, que, dont, où)",
          grammar: "qui = sujet ; que = COD ; dont = complément introduit par « de » ; où = lieu ou temps.",
          examples: ["La femme qui parle est ma voisine.", "Le livre dont je parle est ancien."],
          exercises: [
            { q: "La ville ___ je suis né est Metz.", a: ["où"] },
            { q: "Le film ___ tu as vu hier était long.", a: ["que"] }
          ] }
      ],
      B2: [
        { id: "fr-b2-1", title: "Le subjonctif présent",
          grammar: "Après les verbes de volonté, d'émotion, de doute + conjonctions (bien que, pour que, avant que). Radical de la 3e personne du présent + -e, -es, -e, -ions, -iez, -ent.",
          examples: ["Il faut que tu viennes.", "Bien qu'il soit tard, je travaille."],
          exercises: [
            { q: "Je doute qu'il ___ la vérité. (dire)", a: ["dise"] },
            { q: "Bien qu'elle ___ fatiguée, elle court. (être)", a: ["soit"] }
          ] }
      ],
      C1: [
        { id: "fr-c1-1", title: "Le passé simple et le récit littéraire",
          grammar: "Temps du récit écrit. Terminaisons : -ai, -as, -a, -âmes, -âtes, -èrent (1er groupe).",
          examples: ["Il marcha longtemps.", "Elle vint, elle vit, elle vainquit."],
          exercises: [ { q: "Il ___ une fois un roi. (être, récit)", a: ["fut", "était"] } ] }
      ],
      C2: [
        { id: "fr-c2-1", title: "Le subjonctif imparfait et la nuance",
          grammar: "Temps littéraire de l'hypothèse dans l'irréel du passé ; nuances concessives (quitte à, fût-ce).",
          examples: ["Il fallait qu'il partît avant l'aube.", "Fût-ce la dernière fois, elle sourit."],
          exercises: [ { q: "Elle souhaitait qu'il ___ compris. (avoir, subj. imparfait)", a: ["eût"] } ] }
      ]
    },
    en: {
      B1: [
        { id: "en-b1-1", title: "Present perfect vs past simple",
          grammar: "Present perfect (have + V-ed) : lien avec le présent. Past simple : action terminée, date précise.",
          examples: ["I have lived here for 5 years.", "I moved here in 2021."],
          exercises: [
            { q: "I ___ never ___ sushi. (eat, present perfect)", a: ["have never eaten"] },
            { q: "She ___ to London last week. (go)", a: ["went"] }
          ] },
        { id: "en-b1-2", title: "Modaux de déduction (must, might, can't)",
          grammar: "must = certitude logique ; might/could = possibilité ; can't = impossibilité logique.",
          examples: ["He must be tired.", "She can't know the answer."],
          exercises: [ { q: "The lights are on. They ___ be home. (certitude)", a: ["must"] } ] }
      ],
      B2: [
        { id: "en-b2-1", title: "Conditionals 2 & 3 (mixed)",
          grammar: "2nd : If + past, would + V. 3rd : If + had + V-ed, would have + V-ed.",
          examples: ["If I had studied, I would have passed.", "If I were you, I would apologize."],
          exercises: [ { q: "If she ___ harder, she would have succeeded. (work)", a: ["had worked"] } ] }
      ],
      C1: [
        { id: "en-c1-1", title: "Inversion et emphase",
          grammar: "Inversion stylistique (Never had I seen...), structures emphatiques (It was X that...).",
          examples: ["Never had I witnessed such chaos.", "It was John who called."],
          exercises: [ { q: "Rarely ___ he arrive late. (do, inversion)", a: ["does", "did"] } ] }
      ],
      C2: [
        { id: "en-c2-1", title: "Register and idiom mastery",
          grammar: "Alternance de registres, phrasal verbs complexes, idiomes figés.",
          examples: ["Let's touch base offline.", "He was let go, to put it mildly."],
          exercises: [ { q: "\"To bear fruit\" signifie :", type: "mc", options: ["produire des résultats", "supporter une charge", "devenir amer"], a: ["produire des résultats"] } ] }
      ]
    },
    de: {
      B1: [
        { id: "de-b1-1", title: "Konjunktiv II (höfliche Bitten)",
          grammar: "Würde + Infinitiv ou formes courtes (hätte, wäre, könnte). Politesse et irréel.",
          examples: ["Ich hätte gern ein Wasser.", "Könnten Sie mir helfen?"],
          exercises: [
            { q: "Ich ___ gerne nach Berlin fahren. (werden, K II)", a: ["würde"] },
            { q: "Wenn ich Zeit ___ (haben, K II)", a: ["hätte"] }
          ] },
        { id: "de-b1-2", title: "Relativsätze",
          grammar: "Der/die/das + cas selon la fonction ; préposition + wo(r) en langue courante.",
          examples: ["Das Buch, das ich lese, ist neu.", "Die Stadt, in der ich wohne, ist klein."],
          exercises: [ { q: "Der Mann, ___ dort steht, ist mein Chef. (nominatif)", a: ["der"] } ] }
      ],
      B2: [
        { id: "de-b2-1", title: "Passiv und Passiversatz",
          grammar: "Passif processus (wird + Partizip II), passif état (ist + P II), remplacements : sich lassen, -bar, sein zu.",
          examples: ["Das Haus wird renoviert.", "Das Problem ist zu lösen."],
          exercises: [ { q: "Die Rechnung ___ gestern bezahlt. (passif état)", a: ["ist"] } ] }
      ],
      C1: [
        { id: "de-c1-1", title: "Nominalisierung und Verbalstil",
          grammar: "Transformation nominal ↔ verbal pour la variation stylistique.",
          examples: ["nach der Prüfung der Unterlagen → nachdem die Unterlagen geprüft wurden"],
          exercises: [ { q: "« zur Anwendung bringen » en style verbal :", a: ["anwenden"] } ] }
      ],
      C2: [
        { id: "de-c2-1", title: "Konjunktiv I und indirekte Rede",
          grammar: "Konjunktiv I pour la citation neutre journalistique ; K II si K I = indicatif.",
          examples: ["Er sagt, er sei krank.", "Sie behauptet, sie habe nichts gewusst."],
          exercises: [ { q: "Er sagte, er ___ müde. (sein, K I)", a: ["sei"] } ] }
      ]
    },
    es: {
      B1: [
        { id: "es-b1-1", title: "Pretérito indefinido vs imperfecto",
          grammar: "Indefinido : action ponctuelle achevée. Imperfecto : habitude, description, arrière-plan.",
          examples: ["Ayer fui al cine.", "De niño jugaba en la calle."],
          exercises: [
            { q: "Cuando era niño, ___ (ir) mucho al parque.", a: ["iba"] },
            { q: "Anoche ___ (nosotros, dormir) bien.", a: ["dormimos"] }
          ] },
        { id: "es-b1-2", title: "Ser vs estar",
          grammar: "Ser : identité, essence, origine. Estar : état, localisation, résultat.",
          examples: ["Soy francés.", "Estoy cansado."],
          exercises: [ { q: "La sopa ___ muy rica. (goût du moment)", a: ["está"] } ] }
      ],
      B2: [
        { id: "es-b2-1", title: "Subjuntivo : deseos y opiniones",
          grammar: "Après querer que, esperar que, ojalá, es posible que. Radical inversé pour -er/-ir.",
          examples: ["Ojalá llueva mañana.", "Quiero que vengas."],
          exercises: [ { q: "Espero que ___ (tú, venir) pronto.", a: ["vengas"] } ] }
      ],
      C1: [
        { id: "es-c1-1", title: "Subjuntivo imperfecto y pluscuamperfecto",
          grammar: "Hypothèse et irréel : si + imperfecto de subjuntivo, condicional. Formes -ra / -se.",
          examples: ["Si tuviera dinero, viajaría.", "Si hubiera sabido, habría venido."],
          exercises: [ { q: "Si ___ (yo, tener) tiempo, iría.", a: ["tuviera", "tuviese"] } ] }
      ],
      C2: [
        { id: "es-c2-1", title: "Estilo indirecto y matices",
          grammar: "Concordance des temps au style indirecte, deixis temporelle.",
          examples: ["Dijo que cuando llegara la llamaría."],
          exercises: [ { q: "« Mañana vendré » → Dijo que ___ al día siguiente.", a: ["vendría", "iría a venir"] } ] }
      ]
    },
    lb: {
      B1: [
        { id: "lb-b1-1", title: "D'Säitze vun der Vergaangenheet",
          grammar: "Ech hunn + participe passé (verbes faibles) ; ech sinn + P.P. (mouvement).",
          examples: ["Ech hu gelies.", "Ech sinn op Lëtzebuerg gefuer."],
          exercises: [
            { q: "Ech ___ e Bréif geschriwwen. (auxiliaire)", a: ["hunn"] },
            { q: "Hien ___ heem gaang. (auxiliaire)", a: ["ass"] }
          ] },
        { id: "lb-b1-2", title: "Eifeler Regel",
          grammar: "Le -n final disparaît si le mot suivant commence par h, d, t, z ou voyelle.",
          examples: ["en décken tree", "e schéinen Dag"],
          exercises: [ { q: "e grouss___ Mann (Eifeler Regel)", a: ["en"] } ] }
      ],
      B2: [
        { id: "lb-b2-1", title: "Wonschfären (hätt, wier)",
          grammar: "hätt (aurais), wier (serais) : irréel et politesse. giff en langue familière.",
          examples: ["Hätt ech Zäit, géing ech.", "Ech wier gär do."],
          exercises: [ { q: "Ech ___ gär e Kaffi. (avoir, conditionnel)", a: ["hätt"] } ] }
      ],
      C1: [
        { id: "lb-c1-1", title: "Declinaison et pluriels irréguliers",
          grammar: "Cas directs vs obliques, pluriels en -er (Haiser, Kanner), n-declension.",
          examples: ["um Haus / am Haus", "mat de Kanner"],
          exercises: [ { q: "Pluriel de « Haus » :", a: ["Haiser"] } ] }
      ],
      C2: [
        { id: "lb-c2-1", title: "Lëtzebuerger Sproochmatzen (registres)",
          grammar: "Registres : étéisch (formel), Missen (familier). Orthographe ALJI vs usage.",
          examples: ["Mir hunn eis getraff."],
          exercises: [ { q: "« Merci villmols » signifie :", type: "mc", options: ["merci beaucoup", "de rien", "à bientôt"], a: ["merci beaucoup"] } ] }
      ]
    }
  },
  pronounce: {
    fr: ["bonjour", "développement", "grenouille", "accueillir", "châtaigne", "quatre-vingt-dix"],
    en: ["thought", "through", "though", "knowledge", "thorough", "schedule", "island"],
    de: ["Eichhörnchen", "Streichholzschächtelchen", "Brötchen", "Rührei", "zweiundvierzig"],
    es: ["desarrollar", "herramienta", "jirafa", "zorro", "desayuno"],
    lb: ["Moien", "Lëtzebuerg", "Schärgen", "Zwanzeg", "guddeluessen", "eckeg"]
  },
  dailyPool: [
    { lang: "fr", q: "Complétez : « Il faut que tu ___ vite. » (venir)", a: ["viennes"] },
    { lang: "en", q: "Complete: \"If I ___ you, I'd stop."", a: ["were"] },
    { lang: "de", q: "Ergänzen Sie : « Ich ___ gern ein Bier. » (haben, K II)", a: ["hätt", "hätte"] },
    { lang: "es", q: "Completa : « Espero que ___ (llover) mañana. »", a: ["llueva"] },
    { lang: "lb", q: "Ergänz : « Ech ___ (sinn) do. »", a: ["sinn"] },
    { lang: "fr", q: "« Bien que » est suivi de :", type: "mc", options: ["indicatif", "subjonctif", "conditionnel"], a: ["subjonctif"] },
    { lang: "en", q: "\"Had I known, I ___ called."", a: ["would have"] },
    { lang: "de", q: "Passiv : « Das Auto ___ gewaschen. » (état)", a: ["ist"] }
  ]
};
