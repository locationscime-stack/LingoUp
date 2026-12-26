// LingoUp — données de cours — by CharlesEtduc
window.LINGOUP = {
  langs: {
    fr: { code: "fr-FR", flag: "🇫🇷", name: "Français" },
    en: { code: "en-GB", flag: "🇬🇧", name: "Anglais" },
    de: { code: "de-DE", flag: "🇩🇪", name: "Allemand" },
    es: { code: "es-ES", flag: "🇪🇸", name: "Espagnol" },
    lb: { code: "lb-LU", flag: "🇱🇺", name: "Luxembourgeois" },
    it: { code: "it-IT", flag: "🇮🇹", name: "Italien" },
    pl: { code: "pl-PL", flag: "🇵🇱", name: "Polonais" },
    ro: { code: "ro-RO", flag: "🇷🇴", name: "Roumain" },
    pt: { code: "pt-PT", flag: "🇵🇹", name: "Portugais" },
    el: { code: "el-GR", flag: "🇬🇷", name: "Grec" }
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
          exercises: [ { q: "« To bear fruit » signifie :", type: "mc", options: ["produire des résultats", "supporter une charge", "devenir amer"], a: ["produire des résultats"] } ] }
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
    },
    it: {
      B1: [
        { id: "it-b1-1", title: "Passato prossimo vs imperfetto",
          grammar: "Passato prossimo : action achevée. Imperfetto : habitude, description. Auxiliaire essere pour les verbes de mouvement.",
          examples: ["Ieri ho visto un film.", "Da bambino andavo al mare."],
          exercises: [
            { q: "Ieri ___ (io, andare) al cinema.", a: ["sono andato", "sono andata"] },
            { q: "Quando ___ piccolo, giocavo sempre fuori. (essere)", a: ["ero"] }
          ] },
        { id: "it-b1-2", title: "I pronomi combinati",
          grammar: "mi, ti, ci, vi + lo, la, li, le, ne se combinent : me lo, ce la, gliene.",
          examples: ["Me lo dai?", "Gliene parlo domani."],
          exercises: [ { q: "___ lo dici ? (à moi)", a: ["Me"] } ] }
      ],
      B2: [
        { id: "it-b2-1", title: "Congiuntivo presente",
          grammar: "Après penso che, credo che, spero che, benché, affinché. Formes irrégulielles : sia, abbia, vada, faccia.",
          examples: ["Penso che sia tardi.", "Spero che tu venga."],
          exercises: [
            { q: "Credo che lui ___ ragione. (avere)", a: ["abbia"] },
            { q: "Benché ___ stanco, lavora. (essere)", a: ["sia"] }
          ] }
      ],
      C1: [
        { id: "it-c1-1", title: "Congiuntivo imperfetto e ipotesi",
          grammar: "Se + congiuntivo imperfetto, condizionale presente ; se + trapassato, condizionale composto.",
          examples: ["Se avessi tempo, viaggerei.", "Se avessi saputo, sarei venuto."],
          exercises: [ { q: "Se ___ più soldi, comprerei una casa. (avere)", a: ["avessi"] } ] }
      ],
      C2: [
        { id: "it-c2-1", title: "Congiuntivo trapassato e stile elevato",
          grammar: "Avessi saputo..., fossi stato... : subjonctif passé sans se en style soutenu ; nuance concessive.",
          examples: ["Fossi stato al tuo posto, avrei taciuto.", "Avessi ascoltato, non sarebbe successo."],
          exercises: [ { q: "« Fossi stato » exprime :", type: "mc", options: ["une hypothèse passée", "un futur antérieur", "un ordre"], a: ["une hypothèse passée"] } ] }
      ]
    },
    pl: {
      B1: [
        { id: "pl-b1-1", title: "Przypadki — le génitif",
          grammar: "Le génitif répond à « kogo ? czego ? » : négation de l'objet, quantité, après Bez, dla, od, u, koło.",
          examples: ["Nie mam czasu.", "Książka dla brata."],
          exercises: [
            { q: "Nie mam ___ (brat). (génitif sing.)", a: ["brata"] },
            { q: "To jest prezent ___ siostry. (pour la sœur)", a: ["dla"] }
          ] },
        { id: "pl-b1-2", title: "Temps passé : -łem / -łam",
          grammar: "Passé avec marque personnelle : -łem (masc.), -łam (fém.), -liśmy / -łyśmy (pluriel).",
          examples: ["Czytałem książkę.", "Byłam w Krakowie."],
          exercises: [ { q: "Wczoraj ___ (ja, m., obejrzeć) film.", a: ["obejrzałem"] } ] }
      ],
      B2: [
        { id: "pl-b2-1", title: "Aspekt imperfectif / perfectif",
          grammar: "Imperfectif : processus, habitude. Perfectif : résultat achevé. Paires : czytać/przeczytać, pisać/napisać.",
          examples: ["Pisałem list przez godzinę.", "Napisałem list w pięć minut."],
          exercises: [ { q: "Już ___ ten list. (achevé : napisać)", a: ["napisałem", "napisałam"] } ] }
      ],
      C1: [
        { id: "pl-c1-1", title: "Konstrukcja zdania podrzędnego i żeby",
          grammar: "żeby + infinitif (but), żeby + subjonctif (souhait) ; distinction ż e / iże.",
          examples: ["Przyjdę, żeby pomóc.", "Chcę, żebyś przyszedł."],
          exercises: [ { q: "Przyjechałem ___ ci pomóc.", a: ["żeby"] } ] }
      ],
      C2: [
        { id: "pl-c2-1", title: "Środki stylistyczne i PARTITIVA",
          grammar: "Partitif quantitatif, inversions poétiques, particules expressives (no,ż, ci).",
          examples: ["Wypił herbaty.", "Coż to za widok!"],
          exercises: [ { q: "« Napił się winy » : « winy » est au :", type: "mc", options: ["partitif (gén.)", "accusatif", "locatif"], a: ["partitif (gén.)"] } ] }
      ]
    },
    ro: {
      B1: [
        { id: "ro-b1-1", title: "Timpurile trecute",
          grammar: "Perfect compus : action achevée. Imperfect : habitude, arrière-plan. Mai mult ca perfect : antériorité.",
          examples: ["Am fost la cinema ieri.", "Când eram copil, mergeam la mare."],
          exercises: [
            { q: "Ieri ___ (eu, merge) la piață.", a: ["am mers", "mergeam"] },
            { q: "Copil fiind, ___ des la bunici. (habitude)", a: ["mergeam"] }
          ] },
        { id: "ro-b1-2", title: "Genul substantivelor",
          grammar: "Neutre sing. = masculin, pluriel = féminin : un hotel / două hoteluri. Articles définis suffixés.",
          examples: ["băiatul", "fata", "un scaun / două scaune"],
          exercises: [ { q: "Article défini de « lup » :", a: ["lupul"] } ] }
      ],
      B2: [
        { id: "ro-b2-1", title: "Conjunctivul",
          grammar: "Să + subjonctif après a vrea, a trebui, trebuie să, înainte să. Formes : să fie, să aibă, să meargă.",
          examples: ["Vreau să plec.", "Trebuie să merg."],
          exercises: [ { q: "Vreau ___ vin cu tine. (a veni)", a: ["să vin"] } ] }
      ],
      C1: [
        { id: "ro-c1-1", title: "Conditionalul-optativ și conjunctivul trecut",
          grammar: "Aș fi mers : conditionnel passé. Să fi mers : subjonctif passé après un verbe au passé.",
          examples: ["Aș fi venit dacă ai fi chemat.", "Voiam să fi plecat deja."],
          exercises: [ { q: "___ vrut să fi venit mai devreme. (aș fi)", a: ["Aș"] } ] }
      ],
      C2: [
        { id: "ro-c2-1", title: "Subjonctif et registre populaire",
          grammar: "Conditionnel fam. : aș da / i-aș da-o ; subjonctif sans să après a lăsa (lasă-mă), particules (doară, măcar).",
          examples: ["Lasă-mă să dorm.", "I-aș da-o și ieri."],
          exercises: [ { q: "« Măcar » exprime :", type: "mc", options: ["une concession minimale", "un futur proche", "une interdiction"], a: ["une concession minimale"] } ] }
      ]
    },
    pt: {
      B1: [
        { id: "pt-b1-1", title: "Pretérito perfeito vs imperfeito",
          grammar: "Perfeito simples : action achevée. Imperfeito : habitude, description. Personne marquée par la désinence.",
          examples: ["Ontem fui ao cinema.", "Antigamente ia toda semana."],
          exercises: [
            { q: "Ontem ___ (eu, ficar) em casa.", a: ["fiquei"] },
            { q: "Criança, ___ sempre ao parque. (ir, habitude)", a: ["ia"] }
          ] },
        { id: "pt-b1-2", title: "Pronomes pessoais complemento",
          grammar: "Pronoms toniques après préposition ; clitiques proclitiques (não o vi) ou enclitiques (vi-o).",
          examples: ["Não o vejo.", "Deu-me o livro.", "Para mim, está bem."],
          exercises: [ { q: "Não ___ vi ontem. (le, proclitique)", a: ["o"] } ] }
      ],
      B2: [
        { id: "pt-b2-1", title: "Conjuntivo presente",
          grammar: "Após esperar que, talvez, embora, para que. Formes : seja, tenha, vá, faça.",
          examples: ["Espero que venhas.", "Embora seja caro, compro."],
          exercises: [ { q: "Talvez ele ___ razão. (ter)", a: ["tenha"] } ] }
      ],
      C1: [
        { id: "pt-c1-1", title: "Conjuntivo imperfeito e condicional",
          grammar: "Se + imperfeito do conjuntivo, condicional ; se + mais-que-perfeito do conj., condicional composto.",
          examples: ["Se tivesse tempo, viajava.", "Se tivesse sabido, teria vindo."],
          exercises: [ { q: "Se ___ dinheiro, compraria um carro. (ter)", a: ["tivesse"] } ] }
      ],
      C2: [
        { id: "pt-c2-1", title: "Infinitivo pessoal e mesóclise",
          grammar: "Infinitif personnel (ao chegares, É importante estarmos) ; mésoclise (dir-se-ia) en style formel.",
          examples: ["Ao chegares, liga-me.", "Dir-se-ia que tudo acabou."],
          exercises: [ { q: "« Ao ___ (chegar, tu) » : infinitivo pessoal", a: ["chegares"] } ] }
      ]
    },
    el: {
      B1: [
        { id: "el-b1-1", title: "Ο αόριστος και ο παρατατικός",
          grammar: "Αόριστος : action achevée (έγραψα). Παρατατικός : habitude, arrière-plan (έγραφα).",
          examples: ["Χθες πήγα στον κινηματογράφο.", "Όταν ήμουν φοιτητής, έγραφα γράμματα."],
          exercises: [
            { q: "Χθες ___ σπίτι. (πηγαίνω, αόριστος)", a: ["πήγα"] },
            { q: "Παιδί, ___ συχνά θάλασσα. (πηγαίνω, παρατατικός)", a: ["πήγαινα"] }
          ] },
        { id: "el-b1-2", title: "Η δοτική",
          grammar: "Datif ancien remplacé σε + accusatif : στο Μαρία, στον δάσκαλο.",
          examples: ["Το έδωσα στη Μαρία.", "Μιλάω στον Γιάννη."],
          exercises: [ { q: "Δίνω το βιβλίο ___ δάσκαλο. (au professeur)", a: ["στον", "στο δάσκαλο"] } ] }
      ],
      B2: [
        { id: "el-b2-1", title: "Υποτακτική (να)",
          grammar: "na + subjonctif, aspect marqué par l'aoriste ou le présent : να γράψω (achevé) / να γράφω (processus).",
          examples: ["Θέλω να έρθω.", "Πρέπει να γράφεις κάθε μέρα."],
          exercises: [ { q: "Θέλω ___ μαζί σου. (έρχομαι)", a: ["να έρθω", "να ρθω"] } ] }
      ],
      C1: [
        { id: "el-c1-1", title: "Το απρελτικό (να + παρατατικός)",
          grammar: "Irréel : να + imparfait ; Θα ήθελα να..., Αν είχα..., θα + conditionnel.",
          examples: ["Αν είχα χρόνο, θα ταξίδευα.", "Να ήξερα την απάντηση!"],
          exercises: [ { q: "Αν ___ λεφτά, θα αγόραζα σπίτι. (έχω, παρατατικός)", a: ["είχα"] } ] }
      ],
      C2: [
        { id: "el-c2-1", title: "Καθαρεύουσα και λόγιες δομές",
          grammar: "Registre archaïsant (καθαρεύουσα) vs δημοτική ; participes figés, génitif pluriel en -ων.",
          examples: ["Ένεκεν της ανησυχίας μου...", "Δεόν είναι να μάθεις."],
          exercises: [ { q: "« ένεκεν » signifie :", type: "mc", options: ["à cause de", "afin de", "malgré"], a: ["à cause de"] } ] }
      ]
    }
  },
  pronounce: {
    fr: ["bonjour", "développement", "grenouille", "accueillir", "châtaigne", "quatre-vingt-dix"],
    en: ["thought", "through", "though", "knowledge", "thorough", "schedule", "island"],
    de: ["Eichhörnchen", "Streichholzschächtelchen", "Brötchen", "Rührei", "zweiundvierzig"],
    es: ["desarrollar", "herramienta", "jirafa", "zorro", "desayuno"],
    lb: ["Moien", "Lëtzebuerg", "Schärgen", "Zwanzeg", "guddeluessen", "eckeg"],
    it: ["ghiaccio", "spaghetti", "scegliere", "aglio", "pesce", "signore"],
    pl: ["szczypior", "chrząszcz", "bezwzględny", "W Szczebrzeszynie", "źdźbło"],
    ro: ["mâncare", "bani", "românesc", "într-o", "pâine", "geacă"],
    pt: ["trabalho", "coração", "exceção", "raios-x", "adeus", "peixe"],
    el: ["ψυχολόγος", "θυμάμαι", "ξύλο", "γύρος", "έξοχος", "ζίζανιο"]
  },
  dailyPool: [
    { lang: "fr", q: "Complétez : « Il faut que tu ___ vite. » (venir)", a: ["viennes"] },
    { lang: "en", q: "Complete : « If I ___ you, I'd stop. »", a: ["were"] },
    { lang: "de", q: "Ergänzen Sie : « Ich ___ gern ein Bier. » (haben, K II)", a: ["hätt", "hätte"] },
    { lang: "es", q: "Completa : « Espero que ___ (llover) mañana. »", a: ["llueva"] },
    { lang: "lb", q: "Ergänz : « Ech ___ (sinn) do. »", a: ["sinn"] },
    { lang: "fr", q: "« Bien que » est suivi de :", type: "mc", options: ["indicatif", "subjonctif", "conditionnel"], a: ["subjonctif"] },
    { lang: "it", q: "Completa : « Penso che lui ___ ragione. » (avere)", a: ["abbia"] },
    { lang: "pl", q: "Uzupełnij : « Nie mam ___ » (brat, génitif)", a: ["brata"] },
    { lang: "ro", q: "Completează : « Vreau ___ plec. » (subjonctif)", a: ["să"] },
    { lang: "pt", q: "Completa : « Talvez ele ___ razão. » (ter)", a: ["tenha"] },
    { lang: "el", q: "Συμπλήρωσε : « Θέλω ___ έρθω. »", a: ["να"] },
    { lang: "it", q: "« Se ___ tempo, viaggerei » (avere)", a: ["avessi"] },

    { lang: "de", q: "Passiv : « Das Auto ___ gewaschen. » (état)", a: ["ist"] }
  ]
};