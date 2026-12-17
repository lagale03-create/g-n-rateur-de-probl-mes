// Vendredi 18 décembre 2026 (P2 S7, S14), dernier jour avant les vacances de Noël (reprise le lundi 4 janvier 2027).
// Écrit le jeudi 17 décembre au soir (tâche planifiée), d'après le planning de la semaine, le cadrage validé, plan_P2.md,
// le vendredi modèle (p2s6/vendredi.js) et SURTOUT les bilans de Pierre (bilans/2026-12-14_P2S7_lundi.md), qui priment :
//  - lecture : ch. 25 temps 3 et débat « Qui est le vilain petit canard ? » ; distribution des ch. 26 à la fin pour les vacances ;
//    temps 4-6 le 4 janvier ; on ne tasse pas pour finir le roman ;
//  - géographie : séance prévue lundi (Moulins dans les réseaux de transport), trace à la rentrée ;
//  - maths : bilan de période sans items « décimal et unité de mesure » ;
//  - dictée bilan : repérage complément d'objet / complément circonstanciel sans sous-catégories, aucun item sur [ɔ̃] ;
//  - orthographe : dictée des dix mots de la fiche 10 ([ɑ̃] en, em), [ɔ̃] à la rentrée.
// Règles permanentes de Pierre (14 décembre) : dictée réflexive ET réécriture (Picot) chaque jour, phrase et texte donnés par Pierre :
// ici « en attente de Pierre » (rien d'inventé).
// Figures : src/p2s7/figures_vendredi.py. Vérifications : src/p2s7/verif_vendredi.py.
const fs = require('fs');
const path = require('path');
const { IMG, verbeDuJour, RETROUVER, PHRASES, chasse } = require('./commun');
const O6 = require('../p2s6/ortho'); // son repris : [ɑ̃] en, em (fiche 10)
const LUNDI = require('./lundi');

const FIG = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'gen', 'p2s7', 'figures_vendredi.json'), 'utf8'));

// ---------- Outils exacts (fractions en entiers : numérateur / dénominateur) ----------
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
// écriture décimale française d'un nombre donné en millièmes entiers
const fmt = x => { const e = Math.floor(x / 1000); const d = String(x % 1000).padStart(3, '0').replace(/0+$/, ''); return d ? `${e},${d}` : `${e}`; };
const val = s => { const [e, d = ''] = s.split(','); return Number(e) * 1000 + Number((d + '000').slice(0, 3)); }; // en millièmes
const signe = (a, b) => (val(a) < val(b) ? '<' : val(a) > val(b) ? '>' : '=');
const signeFrac = ([n, d], k) => (n < k * d ? '<' : n > k * d ? '>' : '='); // fraction comparée à l'entier k
const fracDec = ([n, d]) => fmt(n * (1000 / d)); // fraction décimale → écriture à virgule
const entierPlus = ([n, d]) => `${Math.floor(n / d)} + ${n % d}/${d}`;

// ---------- Mathématiques : bilan de période (fractions, fractions décimales, fraction ↔ décimal, décomposer, comparer, encadrer, droite) ----------
// Sans « décimal et unité de mesure » (bilan de Pierre, 14 décembre : institutionnalisation à la rentrée).
const BANDES = FIG.bandes.map(b => [b.nom, b.colorie, b.parts]); // A 3/4, B 5/6, C 7/10, D 5/4 (CM2)
const B1 = {
  ex3: [[3, 4], [7, 4], [10, 10]], // comparer à 1
  ex4: [[7, 10], [45, 100], [3, 100], [128, 100]],
  ex5: [['6,4', '6 + …/10'], ['12,35', '12 + …/10 + …/100'], ['0,08', '…/100']],
  ex6: [['2,5', '2,45'], ['0,8', '0,80'], ['7,09', '7,1'], ['13,6', '13,59']],
  ex7: ['5,2', '5,02', '4,9', '5,25', '5,12'],
  ex8: ['9,7', '14,05', '0,6'],
  placer: ['8,5', '8,1'],
};
const B2 = {
  ex3: [[7, 4], [11, 3], [13, 5]], // entier + fraction
  ex4: [[7, 100], [245, 100], [38, 1000], [1056, 1000]],
  ex5: { ecrire: [['5 + 3/10 + 8/1000', 5308], ['2 + 4/100', 2040]], decomposer: '7,253' },
  ex6: [['4,3', '4,298'], ['0,07', '0,070'], ['12,509', '12,59'], ['6,1', '6,09']],
  ex7: ['3,4', '3,04', '3,404', '3,44', '3,044'],
  ex8: ['6,58', '12,03', '0,947'],
  ex9: [['4,5', '4,6', '4,55'], ['0,72', '0,73', '0,725']],
  placer: ['5,27', '5,215'],
};
const croissant = l => [...l].sort((a, b) => val(a) - val(b));
const entiers = s => { const e = Math.floor(val(s) / 1000); return `${e} < ${s} < ${e + 1}`; };
const auDixieme = s => { const t = Math.floor(val(s) / 100) * 100; return `${fmt(t)} < ${s} < ${fmt(t + 100)}`; };
const decomp1 = s => { const x = val(s); const e = Math.floor(x / 1000), d = Math.floor(x % 1000 / 100), c = Math.floor(x % 100 / 10); return e ? (c ? `${s} = ${e} + ${d}/10 + ${c}/100` : `${s} = ${e} + ${d}/10`) : `${s} = ${x / 10}/100`; };
const decomp2 = s => { const x = val(s); return `${s} = ${Math.floor(x / 1000)} + ${Math.floor(x % 1000 / 100)}/10 + ${Math.floor(x % 100 / 10)}/100 + ${x % 10}/1000`; };
const pt = (f, k) => { const [n, d] = f.pas; return [f[k] * n, d]; }; // point d'une droite de fractions (début 0)
const ptDec = (f, k) => { const [a, b] = f.debut; const [n, d] = f.pas; return fmt(a * (1000 / b) + f[k] * n * (1000 / d)); };
const FR1 = FIG.frac_cm1, FR2 = FIG.frac_cm2, DC1 = FIG.dec_cm1, DC2 = FIG.dec_cm2;
const ITEMS1 = [['Fractions : lire une fraction (bandes)', 3], ['Fractions sur la droite graduée', 3], ['Comparer une fraction à 1', 3], ['Fraction décimale → écriture à virgule', 4], ['Décomposer un décimal', 3], ['Comparer des décimaux', 4], ['Ranger', 1], ['Encadrer entre deux entiers', 3], ['Droite graduée (décimaux)', 4]];
const ITEMS2 = [['Fractions : lire une fraction (bandes, fraction > 1)', 4], ['Fractions sur la droite graduée', 3], ['Fraction > 1 = entier + fraction', 3], ['Fraction décimale → écriture à virgule', 4], ['Écrire et décomposer un décimal', 3], ['Comparer des décimaux', 4], ['Ranger', 1], ['Encadrer au dixième', 3], ['Intercaler', 2], ['Droite graduée (centièmes, millièmes)', 4]];
const TOT1 = ITEMS1.reduce((s, x) => s + x[1], 0), TOT2 = ITEMS2.reduce((s, x) => s + x[1], 0);
const RAPPEL = { cm1: ['3 × 0,5', '1,5'], cm2: ['0,25 + 0,75', '1'] };

// ---------- Dictée bilan : phrases réellement dictées cette semaine (lundi, mardi) + une phrase ajoutée par niveau ----------
// Jeudi et vendredi : phrases de Pierre, non connues ce soir (à ajouter s'il le souhaite). Aucun point observé sur [ɔ̃] (bilan du 14 décembre).
const AJOUT_CM1 = 'Pendant les vacances, le vent emporte les feuilles dehors.';
const AJOUT_CM2 = 'Les pêcheurs rentrent lentement : le courant froid entraîne leur petite barque.';
const DICTEE_CM1 = [PHRASES.Lundi, PHRASES.Mardi, AJOUT_CM1];
const DICTEE_CM2 = [PHRASES.Lundi, PHRASES.Mardi, AJOUT_CM1, AJOUT_CM2];
const OBS_CM1 = ['nuits', 'paraissent', 'longues (accord seulement)', 'île', 'sont partis', 'pêcheurs', 'leur bateau', 'Pendant', 'vent', 'emporte', 'feuilles', 'dehors'];
const OBS_CM2 = ['rentrent', 'lentement', 'courant', 'entraîne', 'leur petite barque'];
// Repérage (sans sous-catégories) : phrase 3 pour tous, phrase 4 pour les CM2
const REPERE = [
  { phrase: AJOUT_CM1, co: ['les feuilles'], cc: ['Pendant les vacances', 'dehors'] },
  { phrase: AJOUT_CM2, co: ['leur petite barque'], cc: ['lentement'] },
];

// ---------- Lecture : carnet des vacances (ch. 26 à la fin) ----------
const LIGNES_VAC = 8; // le nombre de chapitres restants n'est pas fixé ici : les élèves écrivent le numéro

const SEANCES = [
  {
    ...verbeDuJour(RETROUVER, '(phrase de la dictée réflexive : en attente de Pierre)',
      'Colonne -er du présent : je retrouve, tu retrouves, il retrouve, ils retrouvent (‑ent muet). Préfixe re- + trouver : la famille garde le radical (trouver, retrouver, une trouvaille). Passé composé : « il a retrouvé », avoir bloque l\'accord. Passé simple : il retrouva, ils retrouvèrent. Futur : rappel oral seulement (« retrouver + ‑ai : je retrouverai »), sans trace : institutionnalisation à la rentrée (bilan du 14 décembre). Récapitule les verbes de la semaine : paraître, partir (être), sauter, retrouver.'),
    mat: 'Fiche du verbe du jour (support du vendredi) ; tableau du présent de la classe ; affiche « avoir bloque, être laisse passer »',
    coop: 'On compare sa fiche avec son voisin avant la correction',
    note: 'Verbe prévu au planning (retrouver). La phrase prévue (« Lucy a retrouvé les noms de sa famille. ») n\'est pas reprise : c\'est Pierre qui donne la phrase (règle du 14 décembre), et elle aurait annoncé la fin du chapitre 25, lue à 11h10. Si la phrase de Pierre porte un autre verbe, prendre ce verbe-là (le déroulé ne change pas).',
  },
  {
    h: '8h40-8h55', dom: 'Dictée réflexive', titre: 'la phrase du jour (donnée par Pierre) : négociation graphique et justification des accords',
    comp: 'Orthographe grammaticale et lexicale : accords dans le groupe nominal, accord sujet-verbe, homophones ; justifier une graphie (programmes 2025 ; Brissaud et Cogis)',
    obj: 'Écrire seul la phrase dictée, confronter sa graphie à celle d\'un camarade, puis justifier chaque choix avec les outils de la classe (chaîne d\'accord, test de remplacement, tableau de conjugaison, affiche « avoir bloque, être laisse passer »).',
    crit: ['chaque mot discuté est justifié par une règle ou un outil de la classe, pas par « ça se voit »', 'les chaînes d\'accord de la phrase sont tracées (flèches de la classe)', 'la phrase corrigée est recopiée sans erreur'],
    mat: 'Cahier d\'essai ; codes d\'accord de la classe (flèches) ; trace des chaînes d\'accord du GN et de l\'adjectif (mardi) ; tableau du présent ; affiche « avoir bloque, être laisse passer » ; tableau [ɑ̃] en, em collé jeudi ; pas de fiche',
    ref: 'Brissaud et Cogis (dictée réflexive, négociation graphique, « Comment enseigner l\'orthographe aujourd\'hui ? ») ; Haas (la phrase dictée du jour) ; codes d\'accord de la classe',
    coop: 'Négociation à égalité en binômes, puis confrontation collective des variantes',
    phases: [
      ['Dictée', '3 min', 'Dicte la phrase de Pierre deux fois, à vitesse normale, sans marquer les liaisons ni les accords. **Phrase : en attente de Pierre.**', 'Écrivent seuls'],
      ['Binômes', '4 min', '« Comparez vos deux phrases. Entourez ce qui est différent. Mettez-vous d\'accord et préparez une justification. »', 'Comparent, entourent, justifient'],
      ['Collectif', '8 min', 'Écrit au tableau les variantes proposées, sans juger. Pour chacune : « Qui a raison ? Comment le prouver ? » Fait tracer les chaînes d\'accord (le nom commande dans le GN ; le sujet commande le verbe) ; fait employer les tests (remplacer par un autre mot, mettre au singulier ou au pluriel). Écrit la phrase juste ; garde au tableau une ou deux justifications, utiles pour la dictée bilan de 13h45.', 'Proposent, prouvent, tracent les chaînes, recopient la phrase juste'],
    ],
    diff: [['Table d\'appui', 'phrase dictée avec les mots-outils déjà écrits (trous sur les mots à accorder), à préparer quand Pierre aura donné la phrase'], ['CM2', 'justifier aussi par écrit un accord de la phrase (« J\'écris … parce que … »)']],
    corrige: ['**Phrase : en attente de Pierre.** Le corrigé, les erreurs attendues et les points de débat seront écrits à partir de sa phrase.', 'Ce qui est en place et peut servir dans le débat : chaînes d\'accord du GN et adjectif (institutionnalisés mardi) ; nom, déterminant et sa nature ; repérage complément d\'objet / complément circonstanciel (sans sous-catégories) ; participe passé avec être (mardi) ; présent terminé ; son [ɑ̃] en, em (tableau collé jeudi). Futur abordé mais non formalisé ; [ɔ̃] on, om non étudié (rentrée) : bilan du 14 décembre.'],
    note: 'Règle de Pierre (14 décembre) : c\'est lui qui donne la phrase la veille, selon l\'avancée en lecture et ce qu\'il sent des élèves. Éviter une phrase qui dévoile la fin du chapitre 25 (lue à 11h10).',
  },
  { h: '8h55-9h10', dom: 'Calcul mental' },
  {
    h: '9h10-9h55', dom: 'Réécriture de son texte', titre: 'réécrire « Elle sauta le pas. » (texte de lundi) et lire à voix haute l\'avant et l\'après',
    comp: 'Réviser et améliorer son écrit en fonction des annotations ; lire à voix haute pour être compris (programmes 2025)',
    obj: 'Réécrire son texte de lundi en traitant les points annotés (4 au plus) : le sens choisi (se décider enfin, ou sauter vraiment) est tenu et le lecteur comprend ce qui faisait peur au personnage et ce qui change après le pas.',
    crit: ['chaque point annoté est traité', 'le sens choisi reste clair du début à la fin', 'le texte réécrit est plus long ou plus précis', 'au partage, l\'auditoire dit quel sens a été choisi et à quels mots il l\'a reconnu'],
    mat: 'Cahier de l\'écrivain annoté (codes de la classe) ; répertoires des émotions et des sens ; affiche des critères d\'écoute ; pas de fiche',
    ref: 'Kervyn (réécriture différée, annotations ciblées, pas de critère de langue imposé) ; lecture à voix haute préparée (cadrage : partage du vendredi)',
    coop: 'Avant de réécrire, on lit ses annotations à un camarade, qui reformule ce qu\'il faut changer ; au partage, l\'auditeur dit ce qui a changé',
    phases: [
      ['Lecture des annotations', '5 min', 'Rappelle les codes ; montre un passage amélioré (d\'un élève d\'accord, ou celui-ci) : « Elle sauta le pas. Elle était contente. » devient « Elle sauta le pas. Sa voix tremblait encore, mais les mots étaient sortis : elle ne pouvait plus les reprendre. »', 'Lisent leurs annotations, les reformulent à deux'],
      ['Réécriture', '28 min', 'Table d\'appui : conférences de 3 minutes avec qui le demande ou qui en a besoin. Relances : « Qu\'est-ce qui lui faisait peur ? Que fait son corps juste avant ? Qu\'est-ce qui a changé après le pas ? »', 'Réécrivent les passages annotés'],
      ['Partage à voix haute', '12 min', 'Rappelle les critères d\'écoute (volume, pause avant ou après la phrase, regard). Quatre lecteurs lisent l\'avant et l\'après d\'un passage, en priorité ceux qui n\'ont pas lu le 11 décembre ; après chaque lecture : « Quel sens ? À quels mots l\'as-tu compris ? Qu\'est-ce qui a changé ? »', 'Lisent, écoutent, repèrent ce qui a changé'],
    ],
    eval: 'Évaluation continue sur le cahier de l\'écrivain : nombre de points traités. Le texte de jeudi (« Il tendit la main. ») est annoté pendant les vacances ; sa réécriture est à la rentrée.',
    note: 'La séance de lecture à voix haute prévue à 13h45 est fondue dans ce partage (12 min) pour libérer l\'après-midi (dictée bilan et géographie, reportée de lundi). Accueillir sans forcer un texte personnel (une décision difficile, un aveu).',
  },
  { h: '9h55-10h15', dom: 'Problème du jour' },
  {
    h: '10h30-11h10', dom: 'Mathématiques', titre: 'bilan de période : fractions, fractions décimales, écriture à virgule, décomposer, comparer, ranger, encadrer, droite graduée (CM2 : intercaler)',
    comp: 'Comprendre et utiliser les fractions simples et les nombres décimaux : lire, écrire, représenter, comparer, ranger, encadrer, intercaler, repérer sur une droite graduée (programmes 2025, nombres et calculs)',
    obj: 'Montrer seul ce qui est acquis sur la période : lire une fraction représentée, la placer sur une droite graduée, la comparer à 1 (CM2 : l\'écrire comme entier + fraction) ; passer d\'une fraction décimale à l\'écriture à virgule ; décomposer, comparer, ranger, encadrer un décimal (CM2 : au dixième, intercaler) ; lire et placer des décimaux sur une droite graduée.',
    crit: [`CM1 : ${TOT1} items ; une compétence est acquise si au moins les deux tiers de ses items sont justes (grille dans le corrigé)`, `CM2 : ${TOT2} items, même règle`, 'aucune question sur un décimal et son unité de mesure (rentrée)'],
    mat: 'Fiches bilan CM1 et CM2, deux pages chacune (1/2 fractions, 2/2 décimaux ; imprimées à 100 %) ; règle ; tableau de numération individuel (table d\'appui) ; grille de résultats par compétence',
    ref: 'Brousseau (fractions et décimaux, mesure et repérage) ; Roditi (règles erronées sur les décimaux) ; ERMEL CM1-CM2 ; progression de la classe, P2 S1 à S7',
    fiche: 'CM1 et CM2',
    coop: 'Bilan individuel : on travaille seul ; qui a fini relit avec la consigne « Ai-je vérifié chaque comparaison avec le tableau de numération ? »',
    phases: [
      ['Lancement', '4 min', `Rappel oral : CM1 ${RAPPEL.cm1[0]} ; CM2 ${RAPPEL.cm2[0]}. Lit les consignes, montre les deux droites graduées : « Combien de graduations entre deux nombres écrits ? Que vaut une graduation ? »`, 'Répondent, lisent les consignes'],
      ['Bilan', '30 min', 'Lit les consignes à la table d\'appui (sans aider au calcul) ; observe et note les procédures (comparaison rang par rang, zéros ajoutés, lecture des graduations).', 'Fiche bilan, seuls'],
      ['Retour', '6 min', 'Ramasse. Corrige à l\'oral l\'exercice qui a posé le plus de questions (souvent la comparaison 7,09 / 7,1 ou 12,509 / 12,59).', 'Expliquent leur procédure'],
    ],
    diff: [['Table d\'appui', 'consignes lues ; tableau de numération ; exercices 1, 4, 6 et 9 (CM1) en priorité, le reste si le temps le permet'], ['CM2 en avance', 'pour aller plus loin : un nombre à trois décimales entre 5,21 et 5,22']],
    corrige: [
      `Rappel : ${RAPPEL.cm1[0]} = ${RAPPEL.cm1[1]} ; ${RAPPEL.cm2[0]} = ${RAPPEL.cm2[1]}.`,
      'Ex. 1 (bandes) : ' + BANDES.map(([nom, k, n]) => `${nom} = ${k}/${n}`).join(' ; ') + ' (D : deux unités partagées en quarts, 5 quarts coloriés).',
      `CM1, ex. 2 : A = ${pt(FR1, 'A').join('/')} ; B = ${pt(FR1, 'B').join('/')} ; C = 6/4 sur la 6e graduation (au milieu entre 1 et 2).`,
      'CM1, ex. 3 : ' + B1.ex3.map(f => `${f[0]}/${f[1]} ${signeFrac(f, 1)} 1`).join(' ; ') + '.',
      'CM1, ex. 4 : ' + B1.ex4.map(f => `${f[0]}/${f[1]} = ${fracDec(f)}`).join(' ; ') + '.',
      'CM1, ex. 5 : ' + B1.ex5.map(([s]) => decomp1(s)).join(' ; ') + '.',
      'CM1, ex. 6 : ' + B1.ex6.map(([a, b]) => `${a} ${signe(a, b)} ${b}`).join(' ; ') + '.',
      'CM1, ex. 7 : ' + croissant(B1.ex7).join(' < ') + '.',
      'CM1, ex. 8 : ' + B1.ex8.map(entiers).join(' ; ') + '.',
      `CM1, ex. 9 : K = ${ptDec(DC1, 'K')} ; L = ${ptDec(DC1, 'L')} ; ${B1.placer[0]} sur la graduation du milieu ; ${B1.placer[1]} sur la 1re graduation après 8.`,
      `CM2, ex. 2 : A = ${pt(FR2, 'A').join('/')} ; B = ${pt(FR2, 'B').join('/')} ; C = 5/3 sur la 5e graduation (entre 1 et 2, deux graduations après 1).`,
      'CM2, ex. 3 : ' + B2.ex3.map(f => `${f[0]}/${f[1]} = ${entierPlus(f)}`).join(' ; ') + '.',
      'CM2, ex. 4 : ' + B2.ex4.map(f => `${f[0]}/${f[1]} = ${fracDec(f)}`).join(' ; ') + '.',
      'CM2, ex. 5 : ' + B2.ex5.ecrire.map(([e, x]) => `${e} = ${fmt(x)}`).join(' ; ') + ` ; ${decomp2(B2.ex5.decomposer)}.`,
      'CM2, ex. 6 : ' + B2.ex6.map(([a, b]) => `${a} ${signe(a, b)} ${b}`).join(' ; ') + '.',
      'CM2, ex. 7 : ' + croissant(B2.ex7).reverse().join(' > ') + '.',
      'CM2, ex. 8 : ' + B2.ex8.map(auDixieme).join(' ; ') + '.',
      'CM2, ex. 9 (exemples) : ' + B2.ex9.map(([a, b, c]) => `${a} < ${c} < ${b}`).join(' ; ') + ' (toute réponse comprise strictement entre les deux nombres est juste).',
      `CM2, ex. 10 : M = ${ptDec(DC2, 'M')} ; N = ${ptDec(DC2, 'N')} ; ${B2.placer[0]} sur la 7e graduation ; ${B2.placer[1]} au milieu entre 5,21 et 5,22. Pour aller plus loin : par exemple 5,213 (tout nombre strictement entre 5,21 et 5,22).`,
      'Grille CM1 : ' + ITEMS1.map(([c, n]) => `${c} (${n})`).join(' ; ') + ` ; total ${TOT1}.`,
      'Grille CM2 : ' + ITEMS2.map(([c, n]) => `${c} (${n})`).join(' ; ') + ` ; total ${TOT2}.`,
    ],
    eval: 'Résultats reportés par compétence dans la grille de période ; les compétences non acquises sont reprises à la rentrée avec « un décimal et son unité » (institutionnalisation prévue le 4 janvier).',
    note: 'Bilan de Pierre (14 décembre) : bilan sur tout ce qui a été fait (fractions, fractions décimales, passage fraction-décimal, décomposer, comparer, encadrer, placer sur une droite graduée), sans items « décimal et unité de mesure ». Erreurs attendues : 7,09 > 7,1 (« 9 > 1 ») ; 128/100 écrit 128,00 ou 0,128 ; 3/100 écrit 0,3 ; 5,02 rangé après 5,12 ; CM2 : 38/1000 écrit 0,38 ; 12,509 > 12,59 ; 0,947 encadré par 0,9 et 0,10 (au lieu de 1) ; 6,58 encadré par 6 et 7 (à l\'unité au lieu du dixième).',
  },
  {
    h: '11h10-12h00', dom: 'Lecture', titre: 'Lucy Lost, chapitre 25 « Vilain petit canard » (pivot), temps 3 : fin du chapitre et débat « Qui est le vilain petit canard ? » ; lancement de la lecture des vacances',
    comp: 'Comprendre un texte littéraire et l\'interpréter ; mettre en relation des textes ; participer à un débat en s\'appuyant sur le texte (Goigoux et Cèbe, Lector et Lectrix ; Tauveron, lecture en réseau)',
    obj: 'Confronter ses prédictions d\'hier à la fin du chapitre ; dire qui est le « vilain petit canard » du chapitre et le justifier par un passage du roman et une étape du conte ; repartir avec une consigne claire pour finir le roman pendant les vacances.',
    crit: ['chaque prédiction d\'hier est dite confirmée, infirmée ou encore ouverte, avec le passage qui le montre', 'au débat, chaque avis s\'appuie sur une page du roman ou une étape du conte', 'deux réponses différentes peuvent être justes si elles sont justifiées', 'chacun sait ce qu\'il lit pendant les vacances et ce qu\'il note dans son carnet'],
    mat: 'Textes adaptés du chapitre 25 (●, ●●, ●●●) : Lucy-Lost/1_Textes_adaptes/25_Lucy-Lost_chapitre.docx ; dossier de compréhension (fin du chapitre, débat) : Lucy-Lost/2_Comprehension/25_Lucy-Lost_chapitre.docx ; fiches « Ma prédiction » d\'hier ; affiche « Le parcours du héros » (mardi) ; frise des deux histoires ; fiche « Le débat » ; textes adaptés des chapitres 26 à la fin et audio (N1) à distribuer ; fiche « Mon carnet de lecture des vacances » ; carnet de chasse',
    ref: 'Dossier Lucy Lost de la classe, version enseignant du chapitre 25 ; Tauveron (lecture en réseau, débat interprétatif) ; Giasson (prédictions vérifiées) ; Goigoux et Cèbe (états mentaux : qui se sent rejeté ?) ; cadrage (une lecture à la maison n\'est jamais un prérequis non vérifié : rappel collectif à la rentrée)',
    fiche: 'Le débat (tous) ; carnet de lecture des vacances (tous, version aménagée pour les N1)',
    coop: 'Débat en classe entière, avec un secrétaire qui note les arguments et un gardien de la parole ; préparation des arguments en binômes',
    phases: [
      ['Retour aux prédictions', '4 min', 'Relit trois prédictions d\'hier et l\'endroit où l\'on s\'est arrêté. Table d\'appui : rappel avec la frise.', 'Redisent ce qu\'ils attendent'],
      ['Temps 3 · lecture', '13 min', 'Lecture de la fin du chapitre. Table d\'appui : lecture magistrale ou audio, texte ● sous les yeux, ouverte à tous ; l\'élève choisit sa version.', 'Lisent leur version'],
      ['Vérifier', '4 min', '« Ta prédiction est-elle confirmée, infirmée, ou encore ouverte ? Montre le passage. »', 'Cochent sur la fiche « Ma prédiction », montrent le passage'],
      ['Débat', '18 min', 'Pose la question du dossier : « Qui est le vilain petit canard de ce chapitre ? » Binômes (3 min) : un avis, une page, une étape du conte (fiche « Le débat »). Puis débat : le gardien de la parole distribue, le secrétaire note au tableau les noms proposés et les arguments. Relances : « Qui a été rejeté parce qu\'il était différent ? Qui se découvre autrement à la fin ? Le titre parle-t-il d\'un seul personnage ? » Ne tranche pas : garde les avis justifiés sur l\'affiche.', 'Préparent, argumentent, écoutent, changent d\'avis ou non (fiche : mon avis après)'],
      ['Lecture des vacances', '8 min', 'Distribue les textes adaptés des chapitres 26 à la fin (●, ●●, ●●●) et l\'audio pour les N1. Lit la consigne de la fiche « Mon carnet de lecture des vacances » : un moment marquant par chapitre, une question à poser à la rentrée. « Pas de stress : on lit à son rythme ; à la rentrée, on raconte ensemble la fin du roman. »', 'Reçoivent leur texte, rangent la fiche dans le carnet de lecture'],
      ['Commande', '3 min', chasse('Vendredi') + ' Dans le chapitre 25 ; ce qui n\'est pas trouvé se termine à la rentrée.', 'Cherchent, notent le mot, la page et leurs critères'],
    ],
    diff: [['N1', 'texte ● ou audio ; débat : choisir entre deux personnages proposés et dire « parce que… » à l\'oral ; carnet des vacances : version aménagée (dessin ou une phrase par chapitre)'], ['N3', 'texte ●●● ; débat : « Le vilain petit canard peut-il être un personnage qui n\'est pas dans ce chapitre ? »']],
    corrige: ['Fin du chapitre, attendus du débat et pistes : version enseignant du fichier 25_Lucy-Lost_chapitre.docx (non reproduite ici : texte protégé, hors du dépôt).', 'Repères du plan de lecture (plan_P2) : chapitre charnière, la mémoire de Lucy revient (les noms sur les dessins) et Billy disparaît ; plusieurs réponses au débat sont recevables si elles sont justifiées par le roman et par le parcours du caneton (rejeté parce que différent, il se découvre cygne).', 'Commande : relevés en attente (à valider dans le chapitre 25, texte non disponible ici).'],
    eval: 'Observation pendant le débat : qui justifie par une page, qui relie au conte. Temps 4 à 6 du chapitre 25 (QCM, activités, écrit) le lundi 4 janvier, après le rappel de la fin du roman.',
    note: 'Bilan de Pierre (14 décembre) : temps 3 et débat aujourd\'hui ; temps 4 à 6 à la rentrée ; si le roman n\'est pas fini, les élèves le finissent à la maison pendant les vacances, sans accélérer ni tasser. Vigilance (dossier) : la disparition de Billy et la peur qu\'il soit noyé, laisser la question ouverte, sans anticiper ni rassurer à tort ; les noms sur les dessins (« maman ») rappellent le deuil de Lucy, rester attentif ; le conte montre la moquerie et l\'exclusion : aucun élève de la classe n\'est désigné comme « vilain petit canard ».',
  },
  {
    h: '13h30-13h45', dom: 'Orthographe', titre: 'le son [ɑ̃] en, em (fiche 10) : dernière mémorisation et dictée des dix mots',
    comp: 'Orthographe lexicale : écrire sans erreur les mots fréquents et les mots appris ; correspondances phonème-graphèmes (programmes 2025, Éduscol)',
    obj: 'Écrire sous la dictée les dix mots de la fiche 10 (CM2 : douze) en s\'aidant des régularités collées jeudi (en, em au début ; em devant m, b, p ; ‑ent à la fin) et des familles de mots.',
    crit: ['8 mots justes sur 10 (CM2 : 10 sur 12 ; table d\'appui : 5 sur 6)', 'em devant p dans emporter et l\'empereur', 'la lettre muette de la dent, le vent, le courant, souvent, pendant (dentiste, venteux, courante)'],
    mat: 'Cahier du jour ; tableau [ɑ̃] en, em collé jeudi (retourné pendant la dictée) ; ardoises ; fiche aménagée (table d\'appui)',
    ref: 'Modèle de Pierre (sons/MODELE.md : après le tableau à coller, mémorisation et dictée des dix mots) ; Éduscol (dix mots dictés en fin de semaine) ; Catach (graphèmes de position)',
    fiche: 'Version aménagée seulement',
    coop: 'Mémorisation à deux : l\'un dicte trois mots, l\'autre écrit sur l\'ardoise ; la dictée est individuelle',
    phases: [
      ['Mémoriser', '5 min', 'Relit le tableau collé jeudi. « Quels mots vous posent encore problème ? » Les fait épeler, puis : je regarde, je cache, j\'écris sur l\'ardoise, je vérifie. Rappelle les familles : la dent → le dentiste, le vent → venteux, lentement → lent.', 'Mémorisent à deux sur l\'ardoise'],
      ['Dictée', '6 min', `Tableau retourné. Dicte : ${O6.dixMots.join(', ')}. CM2 : + ${O6.cm2Plus.join(', ')}. Table d'appui : les six premiers, sur la fiche aménagée.`, 'Écrivent dans le cahier du jour'],
      ['Vérifier', '4 min', 'Retourne le tableau : « Vérifie chaque mot avec le tableau. Corrige au vert. » Les mots ratés sont notés pour la remémoration de la rentrée.', 'Vérifient, corrigent, recopient le mot raté dans leur répertoire'],
    ],
    diff: [['Table d\'appui', `six premiers mots (${O6.dixMots.slice(0, 6).join(', ')}), graphie du son à compléter sur la fiche aménagée`], ['CM2', `deux mots de plus : ${O6.cm2Plus.join(', ')}`]],
    corrige: [`Dix mots : ${O6.dixMots.join(', ')}. CM2 : + ${O6.cm2Plus.join(', ')}.`, 'Fiche aménagée : p**en**dant, souv**en**t, le v**en**t, tr**em**bler, la d**en**t, **em**porter.'],
    note: 'Bilan de Pierre (14 décembre) : séquence [ɑ̃] en, em sur son modèle (mardi : étapes 1 à 3 ; jeudi : étapes 4 et 5, mémorisation ; aujourd\'hui : dictée des dix mots). Les dix mots de [ɔ̃] on, om (fiche 11) ne sont pas dictés : le son est étudié à la rentrée, sur le même modèle.',
  },
  {
    h: '13h45-14h10', dom: 'Dictée bilan', titre: 'les phrases de la semaine, le groupe nominal, le participe passé, le son [ɑ̃] ; repérer le complément d\'objet et les compléments circonstanciels',
    comp: 'Orthographe grammaticale et lexicale : réinvestir les accords et les graphies travaillés dans la semaine ; identifier les constituants de la phrase (programmes 2025)',
    obj: 'Écrire sous la dictée les phrases de la semaine (lundi, mardi) et une phrase nouvelle (CM2 : deux) qui réunissent la chaîne d\'accord du GN et l\'adjectif, l\'accord sujet-verbe, le participe passé avec être et des mots en [ɑ̃] écrits en, em ; dans la phrase 3 (CM2 : et 4), souligner le complément d\'objet et entourer les compléments circonstanciels.',
    crit: ['nuits… longues, sont partis, pêcheurs : chaînes d\'accord justes', 'paraissent, emporte (CM2 : rentrent, entraîne) : terminaison juste', 'Pendant, vent, emporte (CM2 : lentement, courant, entraîne) : [ɑ̃] juste', 'repérage : complément d\'objet et compléments circonstanciels trouvés (sans les nommer plus précisément)'],
    mat: 'Cahier du jour ; fiche d\'étayage (texte à trous) au choix ; affiches de la semaine (chaînes d\'accord du GN et adjectif ; avoir bloque, être laisse passer ; tableau [ɑ̃] en, em ; tableau du présent) ; codes de la classe pour souligner et entourer',
    fiche: 'Étayage au choix',
    coop: 'Bilan individuel ; la coopération porte sur la préparation : à deux, on se redit les outils',
    phases: [
      ['Préparation', '3 min', 'Rappelle les outils : flèches d\'accord du GN ; « avoir bloque, être laisse passer » ; em devant m, b, p ; « Que fait le sujet ? » pour trouver le complément d\'objet ; « Peut-on le déplacer ou l\'enlever ? » pour le complément circonstanciel.', 'Se redisent les outils à deux'],
      ['Dictée', '12 min', 'CM1 : 3 phrases ; CM2 : 4 phrases. Lit le texte entier, puis phrase par phrase, puis relecture. Les trois premières phrases sont communes ; dicte ensuite la phrase des CM2.', 'Écrivent'],
      ['Relecture et repérage', '8 min', '« Trace les flèches d\'accord, entoure l\'auxiliaire, vérifie les mots en [ɑ̃]. Puis, dans la phrase 3 (CM2 : et 4) : souligne le complément d\'objet, entoure les compléments circonstanciels. »', 'Relisent avec les codes, soulignent, entourent'],
      ['Ramassage', '2 min', 'Ramasse ; la correction se fait à la rentrée en dictée réflexive.', ''],
    ],
    corrige: ['CM1 : ' + DICTEE_CM1.join(' '), 'CM2 : ' + DICTEE_CM2.join(' '),
      `Points observés CM1 (${OBS_CM1.length}) : ${OBS_CM1.join(', ')}. CM2 (${OBS_CM1.length + OBS_CM2.length}) : les mêmes + ${OBS_CM2.join(', ')}.`,
      ...REPERE.map((r, i) => `Phrase ${i + 3}${i ? ' (CM2)' : ''} : complément d'objet « ${r.co.join(' », « ')} » ; compléments circonstanciels « ${r.cc.join(' », « ')} ».`),
      'Fiche d\'étayage : nuits, paraissent, longues, île, sont, partis, pêcheurs, leur, Pendant, vent, emporte, feuilles, dehors.'],
    note: 'Phrases : celles que la classe a réellement dictées cette semaine (lundi et mardi) ; les phrases de jeudi et de vendredi sont celles de Pierre, non connues ce soir : les ajouter s\'il le souhaite (la dictée garde alors 4 phrases en CM1, 5 en CM2). Bilan du 14 décembre : aucun item sur [ɔ̃] (« longues » et « sont » sont observés pour l\'accord et l\'homophone seulement, pas pour la graphie on) ; repérage limité à complément d\'objet / complément circonstanciel, sans sous-catégories. Piège : « dehors » ne prend pas de s (mot invariable des dix mots).',
  },
  {
    h: '14h10-14h55', dom: 'Géographie', titre: 'comment se déplace-t-on en France ? (Moulins dans les réseaux de transport)',
    comp: 'Se repérer dans l\'espace : lire et utiliser des cartes ; comprendre un document ; raisonner, justifier (programme de géographie du cycle 3, thème de l\'organisation du territoire : axes de transport)',
    obj: 'Lire une carte des autoroutes et des lignes à grande vitesse ; constater que les grands axes partent de Paris (réseau en étoile) ; situer Moulins sur l\'A79 (la RCEA), la N7 et la ligne de train Paris-Clermont ; constater qu\'il n\'y a pas de ligne à grande vitesse dans l\'Allier.',
    crit: ['Paris, Lyon, Clermont-Ferrand et Moulins sont repérés', 'deux autoroutes et une LGV sont nommées avec les villes qu\'elles relient', 'trois moyens d\'aller de Moulins à Paris sont donnés', 'CM2 : l\'idée d\'un réseau en étoile est expliquée avec la carte'],
    mat: 'Fiche « Comment se déplace-t-on en France ? » (celle préparée pour lundi) ; carte des autoroutes et des LGV à projeter (Éduscol, « Se déplacer ») ; carte de l\'Allier ; carte de France murale ; enquête de la classe sur les déplacements (S12)',
    ref: 'Programme de géographie du cycle 3 ; Éduscol, ressource CM2 « Se déplacer » (https://eduscol.education.fr/document/16768/download, vérifié pour le planning) ; A79 « La Bourbonnaise », Montmarault-Digoin, mise en service le 4 novembre 2022 (vérifié le 13 décembre) ; étude de documents : prélever, mettre en relation',
    fiche: 'CM1 et CM2 (question 6 pour les CM2)',
    coop: 'Binômes pour la lecture de carte ; mise en commun en classe entière',
    phases: [
      ['Rappel', '4 min', 'Rappel de l\'enquête de la classe (S12) : « Comment venons-nous à l\'école ? Et pour aller loin, à Paris, à Lyon, à la mer ? » Écrit la question du jour.', 'Rappellent, proposent'],
      ['Document : la carte', '15 min', 'Projette la carte. « Que représentent les traits rouges ? les traits bleus ? » (lire la légende). Fait repérer Paris, Lyon, Clermont-Ferrand, Moulins (question 1). « D\'où partent les autoroutes ? Où vont les lignes à grande vitesse ? » (questions 2 et 3).', 'Lisent la légende, repèrent, répondent'],
      ['Moulins et l\'Allier', '12 min', 'Carte de l\'Allier : Moulins sur l\'A79 (l\'ancienne RCEA, la route Centre-Europe Atlantique, devenue autoroute en 2022, de Montmarault à Digoin) et sur la N7 ; la ligne de train Paris-Clermont passe par Moulins (train Intercités, pas de TGV). « Pour aller à Paris depuis Moulins, quels moyens ? » (question 4). « Y a-t-il une LGV dans l\'Allier ? » (question 5).', 'Repèrent, comparent les moyens'],
      ['Débat court', '9 min', 'CM2 (question 6) puis tous : « Pourquoi dit-on que Paris est au centre des réseaux ? Est-ce facile d\'aller de Moulins à Bordeaux ? à Lyon ? » Fait remarquer l\'axe est-ouest de l\'A79, qui traverse la France sans passer par Paris.', 'Argumentent avec la carte'],
      ['Bilan', '5 min', 'Réponse orale à la question du jour ; mots du jour : réseau, axe, autoroute, ligne à grande vitesse (LGV). La trace écrite et la carte sont faites à la rentrée.', 'Formulent une réponse, notent les mots'],
    ],
    diff: [['Table d\'appui', 'carte simplifiée avec les quatre villes déjà placées ; questions 1 à 4'], ['CM2', 'question 6 : réseau en étoile et axe transversal']],
    corrige: LUNDI.seances.find(s => s.dom === 'Géographie').corrige.map(c => c.replace('Trace (vendredi)', 'Trace (rentrée)')),
    note: 'Séance prévue lundi 14 décembre, non faite : faite aujourd\'hui à la place de « trace et carte » (bilan de Pierre) ; ramenée de 60 à 45 min. La trace passe à la rentrée. Les réponses aux questions 2 et 3 dépendent de la carte projetée : la vérifier avant la séance. Ne pas donner de durées de trajet sans source.',
  },
  {
    h: '14h55-15h10', dom: 'EPS', titre: 'parcours athlétique : bilan de période (allure et obstacles)',
    comp: 'Produire une performance optimale, mesurable à une échéance donnée ; évaluer ses progrès (programme d\'EPS, cycle 3)',
    obj: 'Courir le parcours avec obstacles à l\'allure annoncée, puis comparer son meilleur temps à celui de jeudi et dire ce qui a progressé.',
    crit: ['au moins un tour à moins de 5 s du temps cible', 'même nombre d\'appuis entre deux haies sur un passage', 'le progrès dit s\'appuie sur un temps mesuré'],
    mat: 'Parcours de jeudi (haies basses, cerceaux, plots) ; chronomètres ; fiches de binôme du cycle ; pas de nouvelle fiche',
    coop: 'Binômes coureur / observateur : l\'observateur note les temps et dit une réussite à son camarade',
    phases: [
      ['Échauffement', '3 min', 'Montées de genoux, talons-fesses, foulées bondissantes.', 'S\'échauffent'],
      ['Parcours', '9 min', 'Fait annoncer le temps cible ; deux tours chronométrés, rôles inversés.', 'Courent, chronomètrent, notent'],
      ['Bilan', '3 min', '« Qu\'est-ce que tu réussis mieux qu\'au début de la période ? » Une réponse par binôme.', 'Comparent avec jeudi, répondent'],
    ],
    diff: [['Élèves en difficulté', 'lattes au sol, espacement plus court'], ['Élèves à l\'aise', 'espacement allongé : trois appuis entre les haies']],
    note: 'Sol gelé ou mouillé : lattes au sol, ou bilan oral en classe. P3 : vitesse et relais.',
  },
  {
    h: '15h10-15h25', dom: 'Réécriture (transposition)', titre: 'transposer un court texte (démarche Picot) : changer la personne, le temps, le genre ou le nombre et observer ce qui change',
    comp: 'Orthographe grammaticale et étude de la langue : identifier les mots qui changent quand on transforme un texte (verbes, déterminants, pronoms, adjectifs) ; écrire en respectant les accords (programmes 2025)',
    obj: 'Réécrire seul le court texte donné en appliquant la transformation demandée, puis repérer et classer ce qui a changé (verbes et leurs terminaisons ; GN : déterminants, noms, adjectifs ; pronoms) et ce qui s\'entend ou ne s\'entend pas.',
    crit: ['la transformation est appliquée à tout le texte, sans oubli', 'chaque mot changé est souligné et classé (verbe, GN, pronom)', 'les marques qui ne s\'entendent pas (‑s, ‑ent, ‑e) sont écrites'],
    mat: 'Texte support de Pierre (affiche et copie par élève) ; cahier d\'essai ; crayons de couleur ; codes d\'accord de la classe ; tableau du présent ; trace des chaînes d\'accord du GN (mardi)',
    ref: 'Françoise Picot (transposition de textes : « Une démarche d\'observation réfléchie de la langue », la transformation rend visibles les chaînes d\'accord) ; Brissaud et Cogis (ce qui s\'entend, ce qui s\'écrit) ; codes d\'accord de la classe',
    coop: 'Réécriture seul, puis comparaison en binômes : on se met d\'accord sur la liste des mots qui ont changé',
    phases: [
      ['Lecture du texte', '2 min', 'Affiche et lit le texte support. **Texte et transformation : en attente de Pierre.**', 'Lisent, repèrent qui fait l\'action et quand'],
      ['Consigne', '1 min', 'Donne la transformation (par exemple : « Réécris le texte en remplaçant … par … »). Fait dire par un élève ce qui va sans doute changer.', 'Reformulent, prévoient'],
      ['Réécriture', '6 min', 'Circule ; aide à repérer le mot qui commande (le sujet, le nom).', 'Réécrivent seuls'],
      ['Comparaison', '4 min', '« Soulignez tous les mots qui ont changé. Classez-les : verbes, groupes nominaux, pronoms. Lesquels changent à l\'oral ? Lesquels seulement à l\'écrit ? »', 'Comparent en binômes, soulignent, classent'],
      ['Collectif', '2 min', 'Corrige la version juste au tableau ; garde le classement des changements.', 'Corrigent au vert'],
    ],
    diff: [['Table d\'appui', 'texte à trous : seuls les mots qui changent sont à écrire'], ['CM2', 'une seconde transformation sur une phrase du texte (par exemple, singulier → pluriel puis masculin → féminin)']],
    corrige: ['**Texte support et transformation : en attente de Pierre.** Le corrigé (texte transposé) et le classement des changements seront écrits à partir de son texte.', 'Ce que les élèves savent cette semaine : présent (terminé) ; passé composé avec être et avec avoir ; chaînes d\'accord du GN et adjectif (mardi). Le futur est abordé mais pas formalisé (bilan du 14 décembre) : éviter une transposition au futur avant la rentrée.'],
    note: 'Règle de Pierre (14 décembre) : chaque jour, une dictée réflexive et une réécriture ; c\'est lui qui donne le support la veille, selon l\'avancée en lecture. Créneau de l\'après-midi (matinée prise par la réécriture de son texte, le bilan de maths et le chapitre 25).',
  },
  {
    h: '15h25-15h40', dom: 'Anglais', titre: 'Christmas song ; Interview a friend : présenter son camarade à la classe',
    comp: 'Parler en continu : présenter quelqu\'un avec des phrases simples ; chanter un chant (CECRL A1) ; tâche finale de la période (interview d\'un camarade)',
    obj: 'Présenter son camarade en deux ou trois phrases à partir du notebook de jeudi (he / she, his / her, le s de la 3e personne) ; chanter le refrain du chant de la période.',
    crit: ['deux phrases au moins dites en regardant la classe (CM2 : trois, dont une avec and ou but)', 'he / she et his / her choisis selon le camarade', 'likes et has got à la 3e personne'],
    mat: 'My English notebook (jeudi) ; fiche « My interview » ; enregistrement du chant de la période (Jingle Bells, chanté le 11 décembre) ; pas de nouvelle fiche',
    ref: 'Ellis et Brewster (tâche finale de la période : interview d\'un camarade) ; perspective actionnelle (CECRL)',
    coop: 'Chaque binôme de jeudi se présente mutuellement ; la classe lève le pouce quand elle a compris une information',
    phases: [
      ['Chant', '3 min', 'Refrain de Jingle Bells, deux fois.', 'Chantent'],
      ['Présentations', '10 min', 'Appelle les binômes ; aide d\'un geste (he / she) sans interrompre. Les binômes qui ne passent pas aujourd\'hui passent le 4 janvier.', 'Présentent leur camarade, écoutent'],
      ['Clôture', '2 min', '« Merry Christmas and Happy New Year! » Annonce la rentrée : a new topic.', 'Répondent'],
    ],
    diff: [['Table d\'appui', 'lit ses phrases dans le notebook'], ['CM2', 'une phrase avec and ou but, ou un comparatif (She is taller than me.)']],
    corrige: ['Exemple : This is my friend Emma. She is ten years old. She likes snow but she doesn\'t like hot chocolate. (garçon : This is my friend Tom. He is nine. He has got a cat.)', 'Vigilance : his (garçon) / her (fille) ; likes avec s ; has got à la 3e personne.'],
    note: 'Jingle Bells est un chant d\'hiver, sans contenu religieux. Une information de famille ne se dit pas si le camarade ne le souhaite pas.',
  },
  {
    h: '15h40-16h00', dom: 'EMC', titre: 'conseil de classe de fin de période',
    comp: 'Coopérer, prendre part à la vie de la classe (conseil coopératif, Oury et Vasquez) ; CM1 faire société, CM2 vivre en République',
    obj: 'Tenir le dernier conseil de la période : faire le point sur les décisions prises, dire une réussite de la classe, organiser les vacances (lecture, carnet de la Lune) et le rangement.',
    crit: ['le conseil suit l\'ordre du jour', 'une réussite de la période est formulée et notée dans le cahier du conseil'],
    mat: 'Cahier du conseil ; boîte à messages ; carnet de la Lune (rappel)',
    coop: 'Conseil avec rôles tournants (président, secrétaire, gardien du temps)',
    phases: [
      ['Conseil', '12 min', 'Ordre du jour : félicitations, critiques, propositions ; suivi des décisions de la période.', 'Président, secrétaire et gardien du temps tiennent leur rôle'],
      ['Vacances', '5 min', 'Rappels : Lucy Lost à finir à son rythme (carnet de lecture) ; carnet de la Lune chaque soir si le ciel le permet (pleine Lune le 24 décembre) ; on rapporte les deux le 4 janvier.', 'Vérifient qu\'ils ont leurs textes et leurs carnets'],
      ['Rangement', '3 min', 'Répartition du rangement de la classe.', 'Rangent'],
    ],
    note: 'Aucune obligation de lecture « contrôlée » pendant les vacances : la rentrée commence par un rappel collectif. Situation personnelle évoquée (moquerie, mise à l\'écart) : la recueillir après le conseil et suivre le protocole de l\'école.',
  },
];

// bilan de maths : une fiche par page, coupée avant l'exercice 4 (1/2 fractions, 2/2 décimaux)
const couper = f => { const i = f.b.findIndex(x => x.n === 4); return [
  { ...f, titre: 'Bilan de période (1/2) : les fractions', b: f.b.slice(0, i) },
  { ...f, titre: 'Bilan de période (2/2) : les nombres décimaux', b: f.b.slice(i) }]; };
const FICHES = [
  ...couper({
    dom: 'Mathématiques', niv: 'CM1', titre: '', b: [
      { t: 'consigne', n: 1, x: 'Quelle fraction de la bande est coloriée ? (bandes A, B, C)' },
      { t: 'img', src: IMG('frac_bilan_p2s7.png'), w: 560, h: 191 },
      { t: 'p', x: 'A = ………    B = ………    C = ………' },
      { t: 'consigne', n: 2, x: 'Écris les fractions A et B. Place C = 6/4.' },
      { t: 'img', src: IMG('droite_frac_p2s7_cm1.png'), w: 620, h: 70 },
      { t: 'p', x: 'A = ………    B = ………' },
      { t: 'consigne', n: 3, x: 'Écris <, > ou =.' },
      { t: 'calc', cols: 3, x: B1.ex3.map(([n, d]) => `${n}/${d} …… 1`) },
      { t: 'consigne', n: 4, x: 'Écris avec une virgule.' },
      { t: 'calc', cols: 4, x: B1.ex4.map(([n, d]) => `${n}/${d} = ……`) },
      { t: 'consigne', n: 5, x: 'Complète.' },
      { t: 'calc', cols: 3, x: B1.ex5.map(([s, m]) => `${s} = ${m}`) },
      { t: 'consigne', n: 6, x: 'Écris <, > ou =.' },
      { t: 'calc', cols: 4, x: B1.ex6.map(([a, b]) => `${a} …… ${b}`) },
      { t: 'consigne', n: 7, x: 'Range dans l\'ordre croissant : ' + B1.ex7.join(' ; ') },
      { t: 'p', x: '……………………………………………………………………………………………' },
      { t: 'consigne', n: 8, x: 'Encadre entre deux nombres entiers qui se suivent.' },
      { t: 'calc', cols: 3, x: B1.ex8.map(s => `…… < ${s} < ……`) },
      { t: 'consigne', n: 9, x: `Écris les nombres K et L. Place ${B1.placer.join(' et ')}.` },
      { t: 'img', src: IMG('droite_dec_p2s7_cm1.png'), w: 620, h: 70 },
      { t: 'p', x: 'K = ……………    L = ……………' },
    ],
  }),
  ...couper({
    dom: 'Mathématiques', niv: 'CM2', titre: '', b: [
      { t: 'consigne', n: 1, x: 'Quelle fraction est coloriée ? (bandes A, B, C, D ; une bande = une unité)' },
      { t: 'img', src: IMG('frac_bilan_p2s7.png'), w: 560, h: 191 },
      { t: 'p', x: 'A = ………    B = ………    C = ………    D = ………' },
      { t: 'consigne', n: 2, x: 'Écris les fractions A et B. Place C = 5/3.' },
      { t: 'img', src: IMG('droite_frac_p2s7_cm2.png'), w: 620, h: 70 },
      { t: 'p', x: 'A = ………    B = ………' },
      { t: 'consigne', n: 3, x: 'Écris comme un entier + une fraction plus petite que 1. Exemple : 5/4 = 1 + 1/4' },
      { t: 'calc', cols: 3, x: B2.ex3.map(([n, d]) => `${n}/${d} = …… + ……`) },
      { t: 'consigne', n: 4, x: 'Écris avec une virgule.' },
      { t: 'calc', cols: 4, x: B2.ex4.map(([n, d]) => `${n}/${d} = ……`) },
      { t: 'consigne', n: 5, x: `Écris le nombre. Puis décompose ${B2.ex5.decomposer}.` },
      { t: 'calc', cols: 2, x: B2.ex5.ecrire.map(([e]) => `${e} = ……`) },
      { t: 'p', x: `${B2.ex5.decomposer} = …… + ……/10 + ……/100 + ……/1000` },
      { t: 'consigne', n: 6, x: 'Écris <, > ou =.' },
      { t: 'calc', cols: 4, x: B2.ex6.map(([a, b]) => `${a} …… ${b}`) },
      { t: 'consigne', n: 7, x: 'Range dans l\'ordre décroissant : ' + B2.ex7.join(' ; ') },
      { t: 'p', x: '……………………………………………………………………………………………' },
      { t: 'consigne', n: 8, x: 'Encadre au dixième.' },
      { t: 'calc', cols: 3, x: B2.ex8.map(s => `…… < ${s} < ……`) },
      { t: 'consigne', n: 9, x: 'Intercale un nombre.' },
      { t: 'calc', cols: 3, x: B2.ex9.map(([a, b]) => `${a} < …… < ${b}`) },
      { t: 'consigne', n: 10, x: `Écris les nombres M et N. Place ${B2.placer.join(' et ')}.` },
      { t: 'img', src: IMG('droite_dec_p2s7_cm2.png'), w: 620, h: 70 },
      { t: 'p', x: 'M = ……………    N = ……………' },
      { t: 'consigne', x: 'Pour aller plus loin : écris un nombre à trois chiffres après la virgule entre 5,21 et 5,22. ……………' },
    ],
  }),
  {
    dom: 'Lecture', niv: 'CM1 et CM2', titre: 'Lucy Lost, chapitre 25 : le débat « Qui est le vilain petit canard ? »', b: [
      { t: 'consigne', n: 1, x: 'Ma prédiction d\'hier est :   ☐ confirmée   ☐ infirmée   ☐ encore ouverte. Le passage qui le montre (page) :' },
      { t: 'lignes', n: 1 },
      { t: 'consigne', n: 2, x: 'Avant le débat. Pour moi, le vilain petit canard de ce chapitre, c\'est :' },
      { t: 'lignes', n: 1 },
      { t: 'consigne', n: 3, x: 'Mon argument dans le roman (page) :' },
      { t: 'lignes', n: 2 },
      { t: 'consigne', n: 4, x: 'Le lien avec le conte (rejeté parce que différent ; il se découvre autrement) :' },
      { t: 'lignes', n: 2 },
      { t: 'consigne', n: 5, x: 'Après le débat. J\'ai gardé mon avis / j\'ai changé d\'avis, parce que :' },
      { t: 'lignes', n: 2 },
    ],
  },
  {
    dom: 'Lecture', niv: 'CM1 et CM2', titre: 'Mon carnet de lecture des vacances : Lucy Lost, du chapitre 26 à la fin', b: [
      { t: 'p', x: 'Pendant les vacances, je finis Lucy Lost à mon rythme. Pour chaque chapitre, j\'écris (ou je dessine) un moment qui m\'a marqué. À la fin, j\'écris une question que je poserai à la classe le lundi 4 janvier.' },
      { t: 'table', head: ['Chapitre n°', 'Le moment qui m\'a marqué', 'Pourquoi ?'], w: [1500, 5200, 3500], h: 700, rows: Array.from({ length: LIGNES_VAC }, () => ['', '', '']) },
      { t: 'consigne', x: 'Ma question pour la rentrée :' },
      { t: 'lignes', n: 2 },
    ],
  },
  {
    dom: 'Lecture', niv: 'Version aménagée', n1: true, titre: 'Mon carnet des vacances : Lucy Lost', b: [
      { t: 'p', x: 'J\'écoute ou je lis un chapitre. Je dessine ou j\'écris une phrase.' },
      { t: 'table', head: ['Chapitre n°', 'J\'ai aimé ce moment (dessin ou phrase)'], w: [1800, 8400], h: 1300, rows: Array.from({ length: 5 }, () => ['', '']) },
      { t: 'consigne', x: 'Ma question pour la rentrée : Je me demande si …' },
      { t: 'lignes', n: 1 },
    ],
  },
  {
    dom: 'Dictée bilan', niv: 'Étayage au choix', n1: true, titre: 'Dictée bilan', b: [
      { t: 'p', x: 'J\'écoute la dictée. Je complète les mots.' },
      { t: 'texte', fill: 'FFF8E7', x: ['1. Les nuit…… d\'hiver paraiss……… long……… sur l\'……le.', '2. Les pêcheur…… s……… parti…… en mer sur l……… bateau.', '3. P……dant les vacances, le v……… emport…… les feuille…… deho…… .'] },
      { t: 'consigne', n: 1, x: 'Je trace les flèches d\'accord. J\'entoure l\'auxiliaire.' },
      { t: 'consigne', n: 2, x: 'Phrase 3 : je souligne le complément d\'objet ; j\'entoure les compléments circonstanciels.' },
    ],
  },
  {
    dom: 'Orthographe', niv: 'Version aménagée', n1: true, titre: 'Les mots du son [ɑ̃] : en, em', b: [
      { t: 'p', x: 'J\'écoute le mot. J\'écris en ou em. Je regarde la lettre qui suit.' },
      { t: 'calc', cols: 2, x: ['p……dant', 'souv……t', 'le v……t', 'tr……bler', 'la d……t', '……porter'] },
      { t: 'consigne', x: 'Je vérifie avec mon tableau : em devant m, b, p.' },
    ],
  },
  {
    dom: 'Géographie', niv: 'CM1 et CM2', titre: 'Comment se déplace-t-on en France ?', b: LUNDI.fiches.find(f => f.dom === 'Géographie').b,
  },
];

module.exports = {
  jour: 'Vendredi', date: '18 décembre', num: '04',
  lead: 'Dernier jour avant les vacances, réajusté d\'après les bilans de Pierre : dictée réflexive et réécriture (Picot) sur ses supports, en attente ; verbe du jour retrouver ; bilan de calcul mental ; réécriture de « Elle sauta le pas. » avec partage à voix haute ; problème du jour en évaluation (au marché de Noël) ; bilan de période de mathématiques (fractions et décimaux, sans « décimal et unité ») ; Lucy Lost, chapitre 25 temps 3 et débat « Qui est le vilain petit canard ? », puis distribution des chapitres 26 à la fin pour les vacances ; dictée des dix mots de [ɑ̃] en, em ; dictée bilan (repérage complément d\'objet / circonstanciel) ; géographie « Comment se déplace-t-on en France ? » (reportée de lundi) ; bilan du parcours ; présentations en anglais ; conseil de fin de période. Reportés à la rentrée pour ne pas tasser : temps 4 à 6 du chapitre 25, trace de géographie, bilan du réseau de vocabulaire « la mer et l\'île ».',
  externes: [
    ['Dictée réflexive', 'Phrase du jour : en attente de Pierre (règle du 14 décembre)', 'à fournir'],
    ['Réécriture (transposition)', 'Texte support et transformation : en attente de Pierre', 'à fournir'],
    ['Lecture', 'Lucy Lost, chapitre 25 : Lucy-Lost/1_Textes_adaptes/25_Lucy-Lost_chapitre.docx (●, ●●, ●●●) et Lucy-Lost/2_Comprehension/25_Lucy-Lost_chapitre.docx (fin du chapitre, débat, version enseignant) ; audio pour les N1', '● ●● ●●●'],
    ['Lecture des vacances', 'Textes adaptés des chapitres 26 à la fin (NN_Lucy-Lost_chapitre.docx, ●, ●●, ●●●) imprimés pour chaque élève, et audio pour les N1', 'à imprimer'],
    ['Géographie', 'Carte des autoroutes et des LGV (Éduscol, « Se déplacer ») ; carte de l\'Allier', 'à projeter'],
    ['Mathématiques', 'Fiches bilan imprimées à 100 % (droites graduées)', 'ci-joint'],
  ],
  seances: SEANCES,
  fiches: FICHES,
  _verif: { B1, B2, BANDES, FIG, ITEMS1, ITEMS2, TOT1, TOT2, RAPPEL, DICTEE_CM1, DICTEE_CM2, OBS_CM1, OBS_CM2, REPERE, AJOUT_CM1, AJOUT_CM2 },
};
