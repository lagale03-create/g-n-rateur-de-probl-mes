// Lundi 7 décembre 2026 (P2 S6, S13). Écrit le dimanche 6 décembre au soir (tâche planifiée), d'après le planning de la semaine,
// le cadrage validé du 12 novembre (rev. 32), data3.py, plan_P2.md et la semaine modèle p2s3 (structure du lundi : p2s5/lundi.js).
const fs = require('fs');
const path = require('path');
const { verbeDuJour, SEMBLER, PHRASES, chasse, carnet } = require('./commun');
const O = require('./ortho');

const PHRASE = PHRASES.Lundi; // « Les vieilles maisons de l'île semblaient abandonnées. »
const GEN = path.join(__dirname, '..', '..', 'gen', 'p2s6', 'cm2');
const proc = niv => JSON.parse(fs.readFileSync(path.join(GEN, `proc_Lundi_${niv}.json`), 'utf8'));
const P1 = proc('CM1'), P2 = proc('CM2');
const enon = (l, a, b) => l.slice(a, b).map((x, i) => `${a + i + 1}) ${x.q}`).join(' · ');
const rep = l => l.map((x, i) => `${i + 1}) ${x.r}`).join(' – ');

// ---------- Mathématiques : le concours de saut (comparer, ranger des décimaux) ----------
// Sauts en mètres, écrits en chaînes (comme sur la feuille du juge) ; classement recalculé ici et par verif_lundi.py (fractions exactes).
const SAUTS = {
  CM1: [['Léo', '3,45'], ['Inès', '3,5'], ['Sami', '3,09'], ['Jade', '2,95'], ['Noé', '3,4'], ['Lina', '3,54'], ['Tom', '3,9'], ['Maé', '3,19']],
  CM2: [['Léo', '3,45'], ['Inès', '3,5'], ['Sami', '3,405'], ['Jade', '3,054'], ['Noé', '3,4'], ['Lina', '3,54'], ['Tom', '3,9'], ['Maé', '3,045'], ['Hugo', '3,50']],
};
const val = s => { const [e, d = ''] = s.split(','); return Number(e) * 1000 + Number((d + '000').slice(0, 3)); }; // en millimètres
const classement = niv => [...SAUTS[niv]].sort((a, b) => val(b[1]) - val(a[1]));
function rangs(niv) { // texte du classement, ex aequo groupés par « = »
  const c = classement(niv); const out = [];
  c.forEach((x, i) => { const t = `${x[0]} ${x[1]} m`; if (i && val(x[1]) === val(c[i - 1][1])) out[out.length - 1] += ` = ${t}`; else out.push(t); });
  return out;
}
const enCm = s => { const mm = val(s); return `${(mm / 10).toLocaleString('fr-FR')} cm`; };

// ---------- Orthographe : le grand corpus en / em ----------
const EM = O.corpus.filter(m => /em[mbp]/.test(m)); // em devant m, b, p
const EN = O.corpus.filter(m => /en(?![aeiouyéèên])/.test(m.replace(/em[mbp]/g, ''))); // en suivi d'une voyelle ou de n ne fait pas [ɑ̃] (emmener)
const DEBUT = O.corpus.filter(m => /^e[nm]/.test(m));
const FIN = O.corpus.filter(m => /e[nm](t|ts|s|ps|ce|se)$/.test(m) && !/^e[nm]/.test(m));
const MILIEU = O.corpus.filter(m => !DEBUT.includes(m) && !FIN.includes(m));
const ETIQ = (() => { const l = [...O.corpus]; [[7, 0], [15, 1], [22, 2], [30, 3], [37, 4], [43, 5]].forEach(([p, i]) => l.splice(p, 0, O.intrus[i])); return l; })();

// ---------- Conjugaison : verbes en -ir (formes vérifiées par verif_lundi.py avec annee/conj.py, verbecc) ----------
const FINIR = ['je finis', 'tu finis', 'il finit', 'nous finissons', 'vous finissez', 'ils finissent'];
const PARTIR = ['je pars', 'tu pars', 'il part', 'nous partons', 'vous partez', 'ils partent'];
const CONJ_EX1 = [ // [phrase, infinitif, comme finir (2e groupe) ou comme partir (3e groupe)]
  ['Lucy et Alfie partent à la pêche.', 'partir', 'partir'],
  ['Nous choisissons le grand rocher.', 'choisir', 'finir'],
  ['Le soir, Lucy dort mal.', 'dormir', 'partir'],
  ['Vous remplissez le seau de poissons.', 'remplir', 'finir'],
  ['Les marsouins sortent de l\'eau.', 'sortir', 'partir'],
  ['Alfie réfléchit avant de répondre.', 'réfléchir', 'finir'],
  ['Je sens le vent sur mon visage.', 'sentir', 'partir'],
  ['Les enfants obéissent à Mary.', 'obéir', 'finir'],
];
const CONJ_EX3 = [ // [début, infinitif, fin, réponse]
  ['Nous', 'grandir', 'vite.', 'grandissons'], ['Tu', 'partir', 'demain.', 'pars'], ['Ils', 'finir', 'leur travail.', 'finissent'],
  ['Elle', 'sortir', 'dans la cour.', 'sort'], ['Vous', 'choisir', 'un livre.', 'choisissez'], ['Je', 'dormir', 'dans la cabane.', 'dors'],
];

module.exports = {
  jour: 'Lundi', date: '7 décembre', num: '01',
  lead: 'Ouverture de la semaine : verbe sembler, chaîne d\'accord jusqu\'à « abandonnées » en dictée réflexive, calcul réfléchi 1/2 = 0,5 et 1/4 = 0,25, phrase inductrice « Il resta de glace. », situation de recherche « le concours de saut » (comparer et ranger des décimaux), rappel des chapitres 16 à 19 puis chapitre 20 de Lucy Lost (pivot, en deux temps), Christmas words, trace des conducteurs puis projet de jeu électrique, grand corpus en / em, verbes en -ir (finir ou partir ?), Napoléon empereur.',
  externes: [
    ['Lecture', 'Lucy Lost, chapitre 20 « La maison des Pestiférés » : textes adaptés (Lucy-Lost/1_Textes_adaptes/20_Lucy-Lost_chapitre.docx, ●, ●●, ●●●) et QCM N1, N2, N3 avec version enseignant (Lucy-Lost/2_Comprehension/20_Lucy-Lost_chapitre.docx)', '● ●● ●●●'],
    ['Lecture', 'Textes adaptés des chapitres 21 à 24 (21 à 24_Lucy-Lost_chapitre.docx) à donner ce soir pour la lecture à la maison, audio et résumé illustré pour les élèves fragiles', 'à préparer'],
    ['Histoire', 'Reproduction du Sacre de Napoléon (David, musée du Louvre) à projeter', 'à fournir'],
  ],
  seances: [
    verbeDuJour(SEMBLER, PHRASE,
      'Fait lire « semblaient » : imparfait, radical sembl- + -aient (ils). ⚠ em devant b (sembler, comme ensemble, trembler). Au présent, colonne -er : je semble, tu sembles, il semble ; ils semblent (-ent muet). Passé composé avec avoir : j\'ai semblé, sans accord.'),
    {
      h: '8h40-8h55', dom: 'Dictée réflexive', titre: 'la chaîne d\'accord du GN, jusqu\'au mot « abandonnées »',
      comp: 'Orthographe grammaticale : accords dans le groupe nominal, accord sujet-verbe, accord de l\'adjectif (Brissaud et Cogis)',
      obj: 'Tracer la chaîne d\'accord du GN « les vieilles maisons de l\'île » et la prolonger, à travers le verbe, jusqu\'à « abandonnées » ; justifier « semblaient » (sujet pluriel) ; CM2 : expliquer pourquoi « de l\'île » ne change pas l\'accord.',
      crit: ['vieilles et abandonnées accordés au féminin pluriel, chaîne tracée depuis le nom maisons', 'semblaient : -aient justifié par le sujet « les maisons » (ils)', 'île avec î ; l\' devant voyelle', 'CM2 : « de l\'île » est un complément du nom : il ne commande pas l\'accord'],
      mat: 'Cahier d\'essai ; codes d\'accord de la classe (flèches) ; affiche « avoir bloque, être laisse passer » ; pas de fiche',
      ref: 'Brissaud et Cogis (dictée réflexive, négociation graphique) ; progression de grammaire P2 : chaînes d\'accord du GN (2/3), critères et manipulations demain',
      coop: 'Négociation à égalité en binômes, puis confrontation collective des variantes',
      phases: [
        ['Dictée', '3 min', `Dicte : « ${PHRASE} »`, 'Écrivent seuls'],
        ['Binômes', '4 min', '« Comparez, entourez ce qui diffère, mettez-vous d\'accord et préparez une justification. »', 'Discutent, justifient'],
        ['Collectif', '8 min', 'Écrit les variantes sans juger. Fait encadrer le GN sujet (les vieilles maisons de l\'île) et tracer la chaîne les → vieilles ← maisons ; « Qui commande ? » le nom maisons (féminin pluriel). « Qu\'est-ce qui semblait abandonné ? » les maisons : la flèche traverse le verbe jusqu\'à abandonnées (-ées). Remplacement : « le vieux phare de l\'île semblait abandonné » : tout change sauf « de l\'île ». CM2 : de l\'île complète le nom maisons, introduit par de.', 'Encadrent, tracent les flèches, remplacent'],
      ],
      corrige: [PHRASE, 'Erreurs attendues : « vieille » (sans s), « veilles » (confusion avec veiller), « abandonné » ou « abandonnés » (accord avec île ou masculin par défaut), « semblait » (accord avec île, le nom le plus proche), « ile » sans accent circonflexe, « abandonées ».', 'Pièges : vieux / vieille (deux l au féminin) ; abandonner prend deux n.'],
    },
    {
      garder: true, h: '8h55-9h10', dom: 'Calcul mental', titre: 'calcul réfléchi : 1/2 = 0,5 ; 1/4 = 0,25 ; comparer 0,5 et 0,45',
      comp: 'Calculer mentalement : faits numériques, connaissances de numération, procédures à automatiser (programmes 2025)',
      obj: 'Trouver, comparer et nommer une procédure pour écrire 1/2 et 1/4 avec une virgule (moitié de 10 dixièmes ; moitié de 50 centièmes) et pour comparer 0,5 et 0,45 (on compte en centièmes) ; appliquer : 10 et × 10 sur les décimaux.',
      crit: ['1/2 = 0,5 et 1/4 = 0,25 justifiés avec les dixièmes et les centièmes', '« 0,45 > 0,5 car 45 > 5 » est réfuté', '9 réponses justes sur 12'],
      mat: 'Ardoises ; bandes unité partagées en 10 et en 100 ; tableau de numération affiché ; pas de fiche',
      ref: 'Butlen et Pézard (calcul réfléchi : recherche, comparaison, dénomination des procédures) ; Roditi (« le plus long est le plus grand », règle d\'action erronée) ; faits usuels du cadrage',
      coop: 'On compare son ardoise avec son voisin avant de la lever ; on explique sa procédure, pas seulement le résultat',
      phases: [
        ['Problème', '2 min', 'Écrit CM1 : « 1/2 = 0,… et 1/4 = 0,… » ; CM2 : « Range du plus petit au plus grand : 0,5 ; 0,45 ; 1/4 ; 0,405 ». « Sans poser de calcul. »', 'Cherchent sur l\'ardoise'],
        ['Comparaison', '6 min', 'Affiche trois procédures : « la moitié de 1 unité, c\'est la moitié de 10 dixièmes : 5 dixièmes, 0,5 » (vérifiée sur la bande) ; « 1/4, c\'est la moitié de la moitié : la moitié de 50 centièmes, 25 centièmes, 0,25 » ; « 0,45 est plus grand que 0,5 parce que 45 est plus grand que 5 ». Fait réfuter la troisième avec la bande : 0,5 = 0,50 = 50 centièmes, plus que 45 centièmes. Nomme la procédure : comparer en comptant dans la même unité (centièmes). Ne pas institutionnaliser la comparaison : c\'est l\'objet de 10h30 et de demain.', 'Argumentent, montrent sur la bande'],
        ['Application', '2 min', `Dicte les calculs 1 à 6 de chaque niveau. CM1 : ${enon(P1, 0, 6)}. CM2 : ${enon(P2, 0, 6)}.`, 'Ardoise levée'],
        ['Flash de faits', '5 min', `Dicte les calculs 7 à 12 (5 s chacun). CM1 : ${enon(P1, 6, 12)}. CM2 : ${enon(P2, 6, 12)}.`, 'Ardoise levée'],
      ],
      diff: [['Table d\'appui', 'bande unité partagée en 10 et en 100, tableau de numération individuel'], ['Pour aller plus loin', 'CM1 : 3/4 = 0,… ; CM2 : 1/5 = 0,… et 1/8 = 0,…']],
      corrige: ['Problème : CM1 1/2 = 5/10 = 0,5 ; 1/4 = 25/100 = 0,25. CM2 1/4 = 0,25 < 0,405 < 0,45 < 0,5. Pour aller plus loin : 3/4 = 0,75 ; 1/5 = 2/10 = 0,2 ; 1/8 = 125/1 000 = 0,125.', `Réponses CM1 : ${rep(P1)}.`, `Réponses CM2 : ${rep(P2)}.`],
      note: 'Calculs 1 à 12 générés par le générateur de procédures de la classe (graine CJ-P2S6-Lundi), chacun vérifié en arithmétique exacte. Garder l\'ardoise « 0,45 > 0,5 » si elle apparaît : elle ouvre la situation de recherche de 10h30.',
    },
    {
      h: '9h10-9h55', dom: "Production d'écrits", titre: '« Il resta de glace. »',
      comp: 'Produire des écrits en s\'appropriant les différentes dimensions de l\'activité d\'écriture (programmes 2025)',
      obj: 'Choisir un sens de l\'expression (sens figuré : ne montrer aucune émotion, rester impassible ; sens propre : être vraiment pris dans la glace ou changé en glace), le tenir dans tout le récit et faire comprendre au lecteur ce que le personnage ressent (ou ne montre pas).',
      crit: ['la phrase est intégrée à l\'endroit choisi', 'le sens choisi est tenu jusqu\'au bout', 'sens figuré : le lecteur devine ce que le personnage cache derrière son visage « de glace » ; sens propre : le lecteur comprend comment c\'est arrivé', 'un seul personnage (il) : les accords et les reprises sont tenus'],
      mat: 'Carte d\'écrivain (support de la classe) ; version aménagée imprimée ; cahier de l\'écrivain ; carte du réseau « la mer et l\'île » (cahier de lexique) ; dictionnaire',
      ref: 'Kervyn (écriture longue, réécriture différée, 4 points annotés) ; film mental (Cèbe et Goigoux) ; compétence « phrases inductrices », période 2 : polysémie, sens propre et sens figuré',
      fiche: 'Version aménagée seulement',
      coop: 'Pitch en binôme ; pendant l\'écriture, aide sur demande et table d\'appui (dictée à l\'adulte pour qui la demande)',
      phases: [
        ['Découverte orale', '8 min', 'Écrit « Il resta de glace. » « Que peut-il se passer ? » Fait chercher les sens : rester de glace, c\'est ne montrer aucune émotion, rester impassible (devant une mauvaise nouvelle, une moquerie, un danger) ; au sens propre, un personnage peut être pris dans la glace (un marin dont le bateau est bloqué par la banquise) ou changé en glace (un conte, une statue de glace). Vérifie « de glace » dans le dictionnaire. Deux cartes au tableau : « ne rien montrer » / « vraiment de la glace ». « Que se passe-t-il à l\'intérieur de quelqu\'un qui reste de glace ? »', 'Proposent des situations, les classent'],
        ['Carte d\'écrivain', '7 min', '« Choisis ton sens. Qui est-il ? Où est la caméra ? Que se passe-t-il juste avant ? Que ressent-il vraiment ? Que fait-il ensuite ? »', 'Remplissent la carte : sens, personnage, lieu, moment, avant, après'],
        ['Pitch', '5 min', 'Fait raconter trois pitchs, au moins un par sens ; relance « que ressent-il ? comment le lecteur le sait-il ? ».', 'Racontent en trois phrases'],
        ['Écriture', '20 min', 'Circule ; tient la table d\'appui (dictée à l\'adulte).', 'Écrivent dans le cahier de l\'écrivain'],
        ['Clôture', '5 min', 'Ramasse pour annoter (4 points au plus) avant la réécriture de vendredi.', 'Relisent : ma phrase est-elle dedans ? mon lecteur sait-il ce que mon personnage ressent ?'],
      ],
      diff: [['Version aménagée', 'amorces, banque de mots, longueur réduite (au choix)'], ['Défi (ouvert à tous)', 'jouer sur les deux sens : le lecteur croit à un personnage impassible, puis découvre qu\'il est vraiment de glace (une statue du concours de sculpture sur glace), ou l\'inverse']],
      corrige: ['Pistes : un enfant apprend que son meilleur ami déménage et reste de glace devant toute la classe, puis pleure en rentrant chez lui ; un capitaine reste de glace quand la tempête se lève pour ne pas effrayer l\'équipage ; un explorateur dont le bateau est pris dans la banquise attend le printemps ; dans un conte, un prince touché par la reine de l\'hiver devient une statue de glace.', 'Mots utiles : impassible, immobile, figé, sans un mot, cacher, serrer les dents, le cœur battant ; la banquise, le givre, geler, fondre, le dégel.', 'Relances : « Que ressent-il vraiment ? Pourquoi ne le montre-t-il pas ? Qui le remarque ? Que se passe-t-il quand la glace fond ? »'],
      eval: 'Phrase intégrée, cohérence du sens choisi, émotion cachée rendue sensible au lecteur ; comparer avec « Elle prit le large. » (jeudi 3 décembre).',
      note: 'Lien possible avec Lucy Lost (Lucy qui ne parle pas, ce qu\'elle ressent sans le montrer) : ne pas l\'imposer. « Rester de glace » ira sur la carte du réseau lexical (sens figuré), vendredi.',
    },
    { h: '9h55-10h15', dom: 'Problème du jour' },
    {
      h: '10h30-11h10', dom: 'Mathématiques', titre: 'comparer et ranger des décimaux : situation de recherche (le concours de saut)',
      comp: 'Comprendre et utiliser les nombres décimaux : comparer, ranger (programmes 2025)',
      obj: 'Établir le classement d\'un concours de saut en longueur à partir des longueurs notées par le juge (CM1 : jusqu\'aux centièmes ; CM2 : jusqu\'aux millièmes, avec un ex aequo) et justifier chaque place ; découvrir que « le nombre le plus long » n\'est pas toujours le plus grand et qu\'on compare rang par rang (unités, dixièmes, centièmes, millièmes).',
      crit: ['le classement est juste (podium compris)', 'chaque comparaison délicate est justifiée : par les rangs, par les zéros ajoutés (3,5 = 3,50) ou en centimètres', 'CM2 : l\'ex aequo 3,5 = 3,50 est reconnu'],
      mat: 'Fiche « Le concours de saut » de son niveau ; tableau de numération agrandi (unités, dixièmes, centièmes, millièmes) montré seulement à la mise en commun ; bandes unité ; double mètre (pour montrer 3,45 m et 3,5 m au sol, si la place le permet)',
      ref: 'Brousseau (situation : la règle des entiers « le plus long est le plus grand » ne suffit plus) ; Roditi (erreurs de comparaison des décimaux) ; Perrin-Glorian ; ERMEL CM1-CM2',
      fiche: 'CM1 et CM2',
      coop: 'Binômes de même niveau : on se met d\'accord sur le classement avant de le présenter ; deux binômes comparent leurs podiums',
      phases: [
        ['Rappels', '8 min', 'Correction collective de l\'évaluation du problème du jour du vendredi 4 décembre (au zoo) : deux procédures comparées pour ★★ (calcul en euros et centimes ou en centimes), 5 min. Flash géométrie (3 min) : projette un quadrillage et un pion : « → → ↑ → : où arrive-t-il ? » (préparation de jeudi).', 'Comparent leur procédure, répondent'],
        ['Consigne', '3 min', 'Distribue la fiche : « Le juge a noté les sauts en mètres. Faites le classement et le podium. Pour chaque place, vous devez pouvoir prouver votre choix. »', 'Lisent la fiche'],
        ['Recherche', '12 min', 'Ne valide pas. Observe : qui classe 3,54 avant 3,9, 3,45 avant 3,5 (« le plus long est le plus grand »), qui ajoute des zéros, qui convertit en centimètres. Relance : « 3,9 m et 3,54 m : lequel est le plus long au sol ? Montre-le avec le double mètre. »', 'Classent, écrivent le podium et une preuve'],
        ['Confrontation', '5 min', 'Deux binômes de même niveau comparent leurs podiums ; s\'ils diffèrent, ils doivent se mettre d\'accord.', 'Comparent, argumentent'],
        ['Mise en commun', '10 min', 'Fait présenter deux classements différents (souvent Lina 3,54 avant Tom 3,9). Valide au double mètre puis dans le tableau de numération : on compare d\'abord les unités, puis les dixièmes (9 dixièmes > 5 dixièmes), puis les centièmes. Deux preuves : 3,5 = 3,50 (on ajoute un zéro, le nombre ne change pas) ; 3,5 m = 350 cm et 3,45 m = 345 cm. CM2 : 3,5 et 3,50, ex aequo ; 3,405 < 3,45. Institutionnalisation demain (droite graduée, encadrer).', 'Présentent, contestent, placent les chiffres dans le tableau'],
        ['Bilan', '2 min', 'Question du jour : « 3,5 et 3,45 : lequel est le plus grand ? Prouve-le de deux façons. »', 'Répondent sur la fiche'],
      ],
      diff: [['Table d\'appui', 'cinq sauteurs seulement (les cinq premiers de la liste), tableau de numération et bande unité dès le début'], ['CM2', 'millièmes et ex aequo (3,5 et 3,50)'], ['Pour aller plus loin', 'CM1 : un saut entre celui de Noé et celui de Léo ; CM2 : un saut entre celui de Noé et celui de Sami (on intercale : c\'est demain)']],
      corrige: [
        'Rappels : vendredi 4 décembre, évaluation (au zoo) : ★ 3 + 10 = 13 €, 50 − 13 = 37 € rendus ; ★★ 2,30 × 2 = 4,60 €, 4,60 + 12,50 = 17,10 €, 20 − 17,10 = 2,90 € rendus (le poids du lion est inutile) ; ★★★ 1,30 × 4 = 5,20 €, 5,20 + 7,15 = 12,35 €, 12,35 − 3,50 = 8,85 €, 20 − 8,85 = 11,15 € rendus (l\'année d\'ouverture et l\'heure sont inutiles). Flash : selon le quadrillage projeté.',
        `CM1, classement du plus long au plus court : ${rangs('CM1').map((x, i) => `${i + 1}. ${x}`).join(' ; ')}. Podium : ${rangs('CM1').slice(0, 3).join(', ')}.`,
        `CM2, classement : ${rangs('CM2').map((x, i) => `${i + 1}. ${x}`).join(' ; ')}. Podium : ${rangs('CM2').slice(0, 3).join(', ')} (Inès et Hugo ex aequo : la 3e place est partagée, pas de 4e place).`,
        `Preuves en centimètres : ${['3,9', '3,54', '3,5', '3,45', '3,4'].map(s => `${s} m = ${enCm(s)}`).join(' ; ')} ; CM2 : 3,405 m = 340,5 cm ; 3,054 m = 305,4 cm ; 3,045 m = 304,5 cm.`,
        'Question du jour : 3,5 > 3,45. Preuve 1 : 3,5 = 3,50 et 50 centièmes > 45 centièmes. Preuve 2 : même nombre d\'unités, puis 5 dixièmes > 4 dixièmes. Preuve 3 : 350 cm > 345 cm. Pour aller plus loin : CM1, par exemple 3,42 m ou 3,41 m (entre 3,4 et 3,45) ; CM2, par exemple 3,401 m ou 3,403 m (entre 3,4 et 3,405).',
      ],
      note: 'Erreurs attendues (Roditi) : « le plus long est le plus grand » (3,54 > 3,9 ; 3,45 > 3,5) ; à l\'inverse, « plus il y a de chiffres, plus c\'est petit » (comme pour les fractions : 3,054 < 3,4 juste, mais pour une mauvaise raison) ; lire 3,09 comme « 3 virgule 9 ». Les garder pour la mise en commun. Le dernier saut de CM1 (Maé 3,19) et Sami (3,09) vérifient que le zéro des dixièmes est compris.',
    },
    {
      h: '11h10-11h45', dom: 'Lecture', titre: 'Lucy Lost : rappel des chapitres 16 à 19, puis chapitre 20 « La maison des Pestiférés » (pivot) en deux temps, temps 1 à 3',
      comp: 'Comprendre un texte littéraire et l\'interpréter (Goigoux et Cèbe, Lector et Lectrix) ; focus de la période : états mentaux des personnages',
      obj: 'Formuler des prédictions argumentées à l\'arrêt avant St Helen\'s et les confronter à la suite ; distinguer ce que croient les personnages et ce que sait le lecteur (« Wasser. Gut. ») ; justifier son avis au débat par une phrase du texte et sa page.',
      crit: ['la prédiction s\'appuie sur un indice du texte', 'chaque réponse du QCM est justifiée par une phrase et une page', 'au débat, l\'élève distingue « les personnages croient » et « on sait »'],
      mat: 'Frise des deux histoires (affiche de la classe) ; textes adaptés du chapitre 20 (●, ●●, ●●●) : Lucy-Lost/1_Textes_adaptes/20_Lucy-Lost_chapitre.docx ; QCM N1, N2, N3 : Lucy-Lost/2_Comprehension/20_Lucy-Lost_chapitre.docx ; livre ; audio pour la table d\'appui ; carnet de chasse de la semaine (chapitre 20) ; textes adaptés des chapitres 21 à 24 à distribuer',
      ref: 'Dossier Lucy Lost de la classe, version enseignant du chapitre 20 ; Giasson (prédictions, liens entre les parties du récit) ; Goigoux et Cèbe (états mentaux) ; Tauveron (débat interprétatif, texte réticent)',
      fiche: 'Carnet de chasse (tous) ; QCM N1, N2, N3 (fichier séparé du dossier)',
      coop: 'Groupes hétérogènes de quatre avec rôles (lecteur, gardien des citations, secrétaire, porte-parole) pour le débat ; table d\'appui pour lire avec l\'enseignant',
      phases: [
        ['Temps 1 · rappel', '7 min', 'Rappel collectif des chapitres 16 à 19 (lus en classe la semaine dernière) : récit à plusieurs voix, on complète la frise des deux histoires. Accueille les hypothèses sur le lien entre Merry et Lucy sans les confirmer.', 'Racontent, complètent la frise'],
        ['Temps 2 · lecture 1', '8 min', 'Lecture jusqu\'à l\'arrêt marqué dans le dossier (avant l\'arrivée à St Helen\'s). Table d\'appui : lecture magistrale ou audio, texte ● sous les yeux, ouverte à tous ; l\'élève choisit sa version.', 'Lisent leur version'],
        ['Prédictions', '3 min', '« Que va-t-il se passer à St Helen\'s ? Sur quel indice t\'appuies-tu ? » Note trois prédictions au tableau, sans les juger.', 'Écrivent une prédiction et son indice'],
        ['Temps 2 · lecture 2', '6 min', 'Lecture de la fin du chapitre. Retour aux prédictions : lesquelles le texte confirme-t-il ?', 'Lisent, confrontent'],
        ['Chasse au mot', '2 min', chasse('Lundi') + ' Le carnet porte sur le chapitre 20.', 'Cherchent, notent le mot, la page et leurs critères'],
        ['Temps 3 · QCM et débat', '9 min', 'QCM réduit aux questions clés, dont la question à débat ; une réponse = une citation + une page (4 min). Débat (5 min) : « Lucy dit « Wasser. Gut. » : est-elle allemande ? Et Mary avait-elle raison de craindre qu\'elle se souvienne ? » Tableau à deux colonnes : « les personnages croient » / « le lecteur sait ». Ne tranche pas ; le secrétaire note les arguments pour vendredi.', 'Répondent, débattent à partir des citations'],
      ],
      corrige: ['Corrigés complets des QCM N1, N2, N3 et réponses attendues au débat : version enseignant du fichier 20_Lucy-Lost_chapitre.docx (non reproduite ici : texte protégé, hors du dépôt).', 'Chasse au mot : relevés en attente (à valider dans le chapitre 20 ; les relevés du plan_P2 pour ce chapitre, « le matériel de pêche », « le banc de marsouins », « le grand rocher », « le linteau de la cheminée », ne contiennent ni adjectif au féminin pluriel ni GN à deux adjectifs). Attendu : CM1, adjectif au féminin pluriel accordé avec son nom ; CM2, deux adjectifs dans le même GN.'],
      note: 'Vigilance (dossier) : la peur de la baleine rappelle le naufrage, rester attentif aux élèves sensibles ; « Wasser. Gut. » n\'est pas une preuve, bien séparer ce que croient les personnages et ce que sait le lecteur, sans annoncer la suite ; Jim doute, Mary est croyante : deux façons de voir, présentées avec respect. Fin de séance : distribuer les textes adaptés des chapitres 21 à 24, à lire à la maison d\'ici lundi 14 (audio et résumé illustré pour les élèves fragiles) ; rappel collectif le 14. Temps 4 à 6 : vendredi 14h15.',
    },
    {
      h: '11h45-12h00', dom: 'Anglais', titre: 'rituel ; Christmas words',
      comp: 'Comprendre, réagir et parler en interaction orale ; découvrir des aspects culturels (Noël dans les pays anglophones) (CECRL A1)',
      obj: 'Nommer huit mots de Noël et les reconnaître à l\'oral ; dire la date avec l\'ordinal (the seventh of December : th).',
      crit: ['six mots sur huit nommés sans aide', 'la date dite avec « the seventh of »'],
      mat: 'Flashcards de Noël (a Christmas tree, a star, a present, a candle, a stocking, a snowman, a reindeer, a bell) ; pas de fiche',
      ref: 'Ellis et Brewster (préparation lexicale avant la fin de l\'album Stick Man, demain) ; phonologie de la période : th',
      coop: 'Binômes : l\'un montre, l\'autre nomme, puis on échange',
      phases: [
        ['Rituel', '3 min', '« What day is it today? What\'s the date? » (Monday, the seventh of December : th !) « What\'s the weather like? »', 'Répondent'],
        ['Découverte', '6 min', 'Présente les huit flashcards (répétition chorale, puis voix basse / voix haute) ; jeu « What\'s missing? » (une carte retirée).', 'Répètent, retrouvent la carte manquante'],
        ['Binômes', '6 min', '« Point to the star! » puis en binômes : « What is it? — It\'s a snowman. »', 'Montrent, nomment'],
      ],
      diff: [['CM2', '« There is a star on the Christmas tree. » (there is, prépositions on / under)'], ['Table d\'appui', 'quatre mots seulement, image et mot écrit']],
      note: 'Demain : fin de Stick Man (il rentre chez lui le soir de Noël) ; on réutilise ces mots. Ne pas recopier le texte de l\'album sur une fiche (droits d\'auteur). Élèves qui ne fêtent pas Noël : on découvre une fête des pays anglophones, sans demander à chacun ce qu\'il fait chez lui.',
    },
    {
      h: '13h30-14h15', dom: 'Sciences', titre: 'trace des conducteurs ; projet : construire un jeu électrique (principe, cahier des charges)',
      comp: 'Matière, énergie : circuit électrique, conducteurs et isolants ; concevoir un objet technique répondant à un besoin ; règles de sécurité (nouveau programme CM1 ; CM2 : circuit électrique et énergie)',
      obj: 'Comprendre comment fonctionne un jeu de questions-réponses électrique (la lampe s\'allume quand on relie une question à sa bonne réponse), rédiger le cahier des charges du jeu du groupe et dessiner un premier schéma du circuit caché.',
      crit: ['le principe est expliqué avec les mots « circuit fermé », « conducteur », « isolant »', 'le cahier des charges a au moins quatre exigences, chacune avec sa façon de la vérifier', 'le schéma montre la pile, la lampe, les deux fils libres et une liaison cachée par question'],
      mat: 'Instruments météo ; trace de jeudi à dicter ; un jeu électrique réalisé par l\'enseignant (si possible) ou la photo de celui de la séquence La main à la pâte ; testeur de la semaine dernière ; fiche « Notre jeu électrique » ; cahier d\'expériences. Jeudi : piles 4,5 V, lampes et douilles, fils, attaches parisiennes, papier aluminium, carton, ruban adhésif',
      ref: 'La main à la pâte, « Construisons un jeu électrique » (https://fondation-lamap.org/sites/default/files/sequence_pdf/construisons-un-jeu-electrique.pdf, ouvert et vérifié le 6 décembre pour le planning) ; démarche de projet technologique : besoin, cahier des charges, réalisation, test',
      fiche: 'Tous (gardée pour jeudi)',
      coop: 'Groupes hétérogènes de quatre, rôles tournants (monteur, testeur, secrétaire, porte-parole) : nouveaux rôles cette semaine',
      phases: [
        ['Relevé météo', '5 min', 'Les responsables lisent le thermomètre, le pluviomètre et la manche à air.', 'Notent sur la fiche de relevé de la classe'],
        ['Trace écrite', '10 min', 'Dicte la conclusion de jeudi dernier (conducteurs : seulement les métaux ?), voir « Trace écrite ».', 'Copient dans le cahier d\'expériences, collent la fiche des résultats'],
        ['Situation', '7 min', 'Montre le jeu (ou sa photo) : une carte de questions, une carte de réponses, deux fils libres. Fait jouer un élève : la lampe s\'allume avec la bonne réponse, pas avec une autre. « Comment ça marche ? Qu\'y a-t-il derrière la carte ? »', 'Observent, jouent, font des hypothèses'],
        ['Hypothèses et schéma', '10 min', '« Dessinez ce qu\'il y a derrière la carte. » Fait comparer deux dessins : chaque question est reliée à sa bonne réponse par un conducteur caché ; les liaisons ne doivent pas se toucher (sinon la lampe s\'allumerait pour une mauvaise réponse).', 'Dessinent le circuit caché, le comparent'],
        ['Cahier des charges', '13 min', '« Que doit faire notre jeu ? Comment vérifierons-nous ? » Écrit avec la classe les exigences communes ; chaque groupe choisit le thème de ses questions (tables de multiplication, mots de la mer, dates d\'histoire).', 'Remplissent le cahier des charges et choisissent leur thème'],
      ],
      diff: [['Table d\'appui', 'trois questions au lieu de quatre ; schéma à compléter (pile, lampe déjà dessinées)'], ['CM2', 'six questions ; expliquer pourquoi deux liaisons qui se touchent font « tricher » le jeu (court-circuit entre deux réponses)']],
      trace: ['Les métaux (fer, cuivre, aluminium) sont de bons conducteurs, mais ils ne sont pas les seuls : la mine du crayon, en graphite, laisse aussi passer le courant (la lampe brille faiblement).', 'Un objet en métal recouvert de peinture ou de plastique ne laisse pas passer le courant à l\'endroit recouvert : pour qu\'il conduise, il faut toucher le métal nu.', 'C\'est pour cela qu\'on dénude le bout d\'un fil avant de le brancher, et que la gaine en plastique nous protège.'],
      corrige: ['Principe : la pile, la lampe et deux fils libres forment un circuit ouvert ; derrière la carte, chaque attache parisienne d\'une question est reliée à celle de sa bonne réponse par une bande de papier aluminium (ou un fil) ; quand on touche la question et la bonne réponse avec les deux fils libres, le circuit est fermé : la lampe brille.', 'Cahier des charges attendu : la lampe s\'allume seulement avec la bonne réponse (on teste chaque question avec chaque réponse) ; les liaisons sont cachées (on retourne la carte : on ne voit rien de face) ; les liaisons ne se touchent pas (ruban adhésif ou carton isolant entre elles) ; le jeu a quatre questions (CM2 : six) ; il fonctionne avec une pile 4,5 V, jamais sur une prise ; les réponses ne sont pas en face de leur question.', 'Question 4 de la fiche : on ne branche jamais un jeu ou une expérience sur une prise de courant : le courant du secteur est dangereux, il peut tuer (texte documentaire de demain).'],
      note: 'Sécurité : piles uniquement, jamais de prise électrique ; ne jamais relier directement les deux bornes de la pile. Le danger du courant du secteur est travaillé mardi en lecture documentaire. Jeudi 13h30 : construction de la maquette et test.',
    },
    {
      h: '14h15-14h30', dom: 'Orthographe', titre: 'le son [ɑ̃] (1/4) : en, em, le grand corpus, chercher et classer',
      comp: 'Orthographe lexicale : correspondances phonème-graphèmes, régularités de position ; écrire sans erreur les mots fréquents (programmes 2025, Éduscol)',
      obj: `Classer en groupe un corpus de ${ETIQ.length} mots (dont ${O.intrus.length} intrus) selon la graphie (en ou em) et la place du son dans le mot ; repérer la lettre qui suit em ; mettre à part les mots où en ne fait pas [ɑ̃] ; copier les dix mots de la semaine.`,
      crit: ['chaque groupe de mots a un nom', 'le classement est justifié par ce qu\'on voit et ce qu\'on entend', 'les intrus sont mis à part avec une raison', 'copie flash : dix mots justes'],
      mat: `Corpus de ${ETIQ.length} mots en étiquettes, un jeu par groupe de quatre (fiche « Le grand corpus en / em », à découper) ; feuille « Notre classement » ; répertoire orthographique ; affiche des dix mots (cachée, puis montrée 10 s pour la copie flash) ; trace de la fiche 9 (an, am, en, em)`,
      ref: 'Démarche inductive (Brissaud et Cogis : observer, classer, formuler, éprouver) ; Catach ; liste de fréquence de la classe (gen_annee.py, S13) ; Connac (groupes hétérogènes)',
      fiche: 'Un jeu d\'étiquettes et une feuille de classement par groupe',
      coop: 'Groupes hétérogènes de quatre : chacun doit pouvoir justifier un groupe de mots à la mise en commun',
      phases: [
        ['Remémoration', '2 min', 'Dictée flash de trois mots de la semaine dernière : encore, chambre, quand.', 'Écrivent, vérifient au répertoire'],
        ['Classement en groupes', '9 min', '« Tous ces mots s\'écrivent avec en ou em. Classez-les : en ou em ? Puis, dans chaque groupe : où est le son dans le mot (au début, au milieu, à la fin) ? Attention : six mots ne vont avec aucun autre. » Relance : « Qu\'est-ce qui vient juste après le m ? »', 'Lisent, classent, nomment leurs groupes'],
        ['Premier partage', '2 min', 'Chaque groupe annonce ses groupes et ses intrus ; garde les feuilles pour demain (constats et trace).', 'Annoncent'],
        ['Copie flash', '2 min', 'Montre les dix mots 10 secondes, mot par mot, puis les cache : ' + O.dixMots.join(', ') + ' ; CM2 : + ' + O.cm2Plus.join(', ') + '.', 'Regardent, épellent dans leur tête, écrivent'],
      ],
      diff: [['Table d\'appui', 'les 20 premières étiquettes ; lecture à voix haute par l\'enseignant'], ['CM2', 'trouver le mot qui va dans les deux groupes et chercher trois mots de la même famille qu\'un mot du corpus (vent, venter ; dent, dentiste)']],
      corrige: [
        `em (${EM.length} mots, toujours devant m, b, p) : ${EM.join(', ')}.`,
        `en (${EN.length} mots) : ${EN.join(', ')}.`,
        `Dans les deux groupes : ${EM.filter(m => EN.includes(m)).join(', ')} (en- puis em devant b).`,
        `Au début du mot (en-, em-) : ${DEBUT.join(', ')}. À la fin (-ent, -ment, -ence, -ense, -emps) : ${FIN.join(', ')}. Au milieu : ${MILIEU.join(', ')}.`,
        'Intrus : ennemi et chienne (en fait [ɛ]), examen et bien (en fait [ɛ̃]), femme (em fait [a]), ils tremblent (on entend [ɑ̃] dans trem-, mais -ent final ne se prononce pas : verbe au pluriel).',
        'Dix mots : ' + O.dixMots.join(', ') + ' ; CM2 : + ' + O.cm2Plus.join(', ') + ' ; élèves fragiles : les six premiers.',
      ],
      note: 'Les constats (en-, em- au début ; -ent, -ment, -ence à la fin ; m devant m, b, p) et la trace sont pour demain 13h30. Le contraste -ent de « vent » (on l\'entend) / « ils tremblent » (muet) est le piège principal de la semaine.',
    },
    {
      h: '14h30-14h45', dom: 'Conjugaison', titre: 'le présent des verbes en -ir : comme finir (nous finissons) ou comme partir (je pars) ?',
      comp: 'Maîtriser la morphologie verbale écrite du présent ; identifier le groupe du verbe (programmes 2025)',
      obj: 'Classer des verbes en -ir au présent en deux familles grâce au test « nous …issons » : comme finir (2e groupe : je finis, nous finissons) ou comme partir (3e groupe : je pars, il part, nous partons) ; constater que les deux familles vont dans la colonne -s, -s, -t du tableau de la classe.',
      crit: ['l\'infinitif de chaque forme est retrouvé', 'le test « nous …issons » est utilisé pour classer', 'les formes sont écrites sans erreur : il finit (t), je pars (sans t), il part (t revient)'],
      mat: 'Fiche « Verbes en -ir : finir ou partir ? » ; tableau du présent de la classe (trois colonnes et colonne ⚠) ; affiche des verbes de la période',
      ref: 'Gourdet : la plus grande récurrence construit la règle ; tableau du présent de Pierre (colonne « tous les autres » : -s, -s, -t)',
      fiche: 'Tous',
      coop: 'Binômes : on se met d\'accord sur la famille avant la mise en commun',
      phases: [
        ['Observation', '5 min', 'Distribue la fiche. « Surlignez le verbe, écrivez son infinitif. Essayez avec nous : nous …issons ou nous …ons ? »', 'Surlignent, testent avec nous'],
        ['Mise en commun', '6 min', 'Trie au tableau en deux colonnes : comme finir (nous finissons, choisissons, remplissons, réfléchissons, obéissons : 2e groupe) ; comme partir (nous partons, dormons, sortons, sentons : 3e groupe). Fait conjuguer finir et partir en entier : le singulier finit toujours par -s, -s, -t (colonne « tous les autres ») ; partir perd son t au singulier (je pars, tu pars) et le retrouve à il part. ⚠ Ouvrir et découvrir (verbe de vendredi) font je découvre, comme les verbes en -er.', 'Classent, conjuguent, complètent le tableau de la classe'],
        ['Entraînement', '4 min', 'Exercice 3 de la fiche ; CM2 : exercice 4.', 'Écrivent, vérifient au tableau'],
      ],
      corrige: [
        'Ex. 1 : ' + CONJ_EX1.map(e => `${e[1]} (comme ${e[2]})`).join(' ; ') + '.',
        `Ex. 2 : finir : ${FINIR.join(', ')}. partir : ${PARTIR.join(', ')}.`,
        'Ex. 3 : ' + CONJ_EX3.map(e => `${e[0]} ${e[3]} ${e[2]}`).join(' ') ,
        'Ex. 4 (CM2) : « il partit » est le passé simple, au présent « il part » ; « nous partissons » est faux : partir est du 3e groupe (nous partons) ; « je finit » est faux : je finis (-s avec je).',
      ],
      note: 'Corpus tiré du roman en attente (formes de verbes en -ir relevées dans les chapitres déjà lus de Lucy Lost : texte non disponible ici) ; les phrases de la fiche sont écrites dans l\'univers du roman et seront enrichies par les élèves. Formes vérifiées avec le conjugueur de la classe (verbecc). Entraînement mardi 15h45.',
    },
    {
      h: '14h45-15h00', dom: 'EPS', titre: 'parcours athlétique : allure régulière, situation de référence finale',
      comp: 'Produire une performance optimale, mesurable à une échéance donnée : courir à allure régulière (programme d\'EPS cycle 3)',
      obj: 'Annoncer son temps de tour cible et le tenir trois tours de suite, à 3 secondes près ; comparer avec la situation de référence du début de cycle.',
      crit: ['trois temps de tour à moins de 3 s du temps cible', 'le temps cible est choisi à partir des temps des semaines précédentes'],
      mat: 'Plots, chronomètres, fiche de binôme du cycle (temps de référence) ; pas de fiche',
      coop: 'Binômes coureur / observateur : l\'observateur annonce et note le temps de chaque tour, puis on échange',
      phases: [
        ['Échauffement', '3 min', 'Trottinement, montées de genoux, talons-fesses.', 'S\'échauffent'],
        ['Situation de référence', '12 min', 'Chaque coureur annonce son temps cible ; trois tours chronométrés, rôles inversés. Fait comparer les écarts avec ceux de la première séance du cycle.', 'Courent, notent les écarts, comparent'],
      ],
      note: 'Si la météo ne le permet pas : activité calme en classe (étirements, jeu du miroir) et situation de référence reportée à jeudi. Les obstacles reviennent jeudi.',
    },
    {
      h: '15h00-16h00', dom: 'Histoire', titre: 'de la République à l\'Empire : comment Napoléon Bonaparte devient-il empereur ?',
      comp: 'Se repérer dans le temps : situer des faits, construire des repères ; comprendre un document ; raisonner, justifier (programme d\'histoire du cycle 3, thème « Comment est-on arrivé à la guerre de 1914 ? », commun aux deux niveaux)',
      obj: 'Situer sur la frise 1792, 1799, 1804 et 1815 après 1789 ; décrire le Sacre de Napoléon (qui couronne qui, qui est présent) ; dire ce que change le Code civil (l\'égalité devant la loi) et ce qu\'il ne change pas (les femmes) ; relier les préfets à Moulins, préfecture de l\'Allier.',
      crit: ['les cinq dates sont placées dans l\'ordre sur la frise', 'trois éléments du tableau sont décrits (Napoléon, Joséphine, le pape)', 'l\'article 8 est expliqué avec les mots « tous » et « droits » ; l\'article 213 est jugé avec un argument', 'CM2 : une idée de 1789 gardée et une idée abandonnée sont citées'],
      mat: 'Fiche « Comment Napoléon Bonaparte devient-il empereur ? » ; reproduction du Sacre de Napoléon (Jacques-Louis David, 1806-1807, musée du Louvre) à projeter ; frise de la classe (1789 posé le 23 novembre) ; carte de France des départements',
      ref: 'Programme d\'histoire du cycle 3 ; Code civil de 1804, articles 8 et 213 (textes vérifiés le 6 décembre : Assemblée nationale, « Code civil des Français, 1804 », et Archives du Calvados) ; DANE Nancy-Metz, « Découvrir qui est Napoléon Bonaparte » (fiche élève, à télécharger par Pierre : lien non joignable d\'ici) ; étude de documents : prélever, mettre en relation, porter un regard critique',
      fiche: 'CM1 et CM2 (question 6 pour les CM2)',
      coop: 'Binômes pour l\'étude du tableau ; mise en commun en classe entière',
      phases: [
        ['Rappel', '5 min', 'Frise : « Que s\'est-il passé en 1789 ? » (prise de la Bastille, Déclaration des droits de l\'homme et du citoyen). « En 1792, la France devient une République : il n\'y a plus de roi. Douze ans plus tard, il y a un empereur. Comment ? »', 'Rappellent, notent la question du jour'],
        ['Récit', '10 min', 'Raconte : le jeune général Bonaparte, célèbre par ses victoires, prend le pouvoir par la force le 9 novembre 1799 (coup d\'État) ; il devient Premier consul, puis empereur des Français. Il est sacré le 2 décembre 1804 à Notre-Dame de Paris. Après de nombreuses guerres, il est battu à Waterloo en 1815.', 'Écoutent, complètent la frise (question 1)'],
        ['Document 1 : le Sacre', '15 min', 'Projette le tableau. « Qui couronne qui ? Qui est assis derrière Napoléon ? Pourquoi le pape est-il là ? » Fait remarquer que Napoléon s\'est couronné lui-même avant de couronner Joséphine : le tableau montre ce moment. « Pourquoi Napoléon a-t-il commandé ce tableau ? »', 'Observent en binômes, répondent aux questions 2 et 3'],
        ['Document 2 : le Code civil', '15 min', 'Lit les articles 8 et 213. « Qu\'est-ce qui change par rapport à avant 1789 ? » (les mêmes lois pour tous, plus de privilèges). « Tout le monde est-il vraiment égal ? » (la femme doit obéir à son mari). Annonce que le Code civil existe encore aujourd\'hui, très modifié (l\'article 213 actuel dit l\'inverse : les époux dirigent ensemble la famille).', 'Lisent, répondent aux questions 4 et 5'],
        ['Les préfets et Moulins', '10 min', 'Montre la carte des départements : en 1800, Bonaparte place dans chaque département un préfet qui applique les décisions du gouvernement. « Où est la préfecture de l\'Allier ? » À Moulins. CM2 : question 6 (1789 : ce qui est gardé, ce qui est abandonné).', 'Repèrent, répondent'],
        ['Bilan', '5 min', 'Réponse orale à la question du jour ; trace écrite vendredi.', 'Formulent une réponse'],
      ],
      diff: [['Table d\'appui', 'frise avec les événements à placer en étiquettes ; questions 2 à 4 seulement'], ['CM2', 'question 6 : Napoléon garde l\'égalité devant la loi mais supprime des libertés (journaux surveillés) et rétablit l\'esclavage dans les colonies en 1802']],
      corrige: [
        'Question 1 (frise) : 1789 prise de la Bastille et Déclaration des droits de l\'homme et du citoyen ; 1792 la France devient une République ; 1799 Bonaparte prend le pouvoir (coup d\'État) ; 1804 Code civil et sacre de Napoléon Ier ; 1815 défaite de Waterloo, fin de l\'Empire.',
        'Question 2 : Napoléon couronne l\'impératrice Joséphine, à genoux devant lui ; le pape Pie VII est assis derrière lui ; la scène se passe dans la cathédrale Notre-Dame de Paris, le 2 décembre 1804. Question 3 : pour montrer sa puissance et que son pouvoir est grand et reconnu (le pape est présent) ; le tableau est une image voulue par l\'empereur.',
        'Question 4 : article 8, « Tout Français jouira des droits civils. » : tous les Français ont les mêmes droits devant la loi, il n\'y a plus de privilèges. Question 5 : article 213, « Le mari doit protection à sa femme, la femme obéissance à son mari. » : non, les femmes ne sont pas les égales des hommes ; aujourd\'hui, cet article a été changé.',
        'Question 6 (CM2) : gardé : l\'égalité devant la loi, la fin des privilèges ; abandonné : la République (il y a un empereur), des libertés (journaux surveillés), l\'abolition de l\'esclavage (rétabli en 1802).',
        'Trace (vendredi) : « En 1792, la France devient une République. Le général Bonaparte prend le pouvoir en 1799, puis se fait sacrer empereur en 1804. Il crée le Code civil et les préfets, qui organisent encore la France aujourd\'hui. »',
      ],
      note: 'Rester factuel : Napoléon est un personnage admiré et critiqué ; on montre ce que disent les documents. Le tableau est une œuvre de commande (David, peintre officiel) : ce n\'est pas une photographie de la cérémonie. Moulins est la préfecture de l\'Allier : vendredi, on peut chercher la préfecture sur le plan de Moulins de la semaine dernière.',
    },
  ],
  fiches: [
    {
      dom: "Production d'écrits", niv: 'Version aménagée', n1: true, titre: 'Ma phrase : « Il resta de glace. »', b: [
        { t: 'texte', x: '**Il resta de glace.**', fill: 'FFF2CC' },
        { t: 'consigne', n: 1, x: 'Je choisis le sens de ma phrase. Je coche.' },
        { t: 'p', x: ['☐  Il ne montre rien : il cache ce qu\'il ressent.', '☐  Il est vraiment pris dans la glace, ou changé en glace.'] },
        { t: 'consigne', n: 2, x: 'Je choisis un début.' },
        { t: 'p', x: ['☐  Ce matin-là, la maîtresse annonça une nouvelle à toute la classe…', '☐  Le bateau avançait lentement entre les blocs de glace…', '☐  Dans le château de la reine de l\'hiver, un prince entra sans frapper…', '☐  J\'invente mon début.'] },
        { t: 'consigne', n: 3, x: 'Des mots pour m\'aider.' },
        { t: 'texte', x: 'immobile · sans un mot · cacher · serrer les dents · le cœur battant · pleurer en secret · la banquise · le givre · geler · fondre · une statue', fill: 'FFF8E7' },
        { t: 'consigne', n: 4, x: 'J\'écris mon histoire.' },
        { t: 'lignes', n: 6 },
      ],
    },
    ...['CM1', 'CM2'].map(niv => ({
      dom: 'Mathématiques', niv, titre: 'Le concours de saut', b: [
        { t: 'p', x: `Au concours de saut en longueur de l'école, le juge a noté la longueur de chaque saut, en mètres.${niv === 'CM2' ? ' Attention : deux sauteurs peuvent être ex aequo.' : ''}` },
        { t: 'table', center: true, head: SAUTS[niv].map(x => x[0]), w: Array(SAUTS[niv].length).fill(Math.floor(10200 / SAUTS[niv].length)), h: 600, rows: [SAUTS[niv].map(x => `${x[1]} m`)] },
        { t: 'consigne', n: 1, x: 'Range les sauteurs du saut le plus long au saut le plus court.' },
        { t: 'table', head: ['Place', 'Sauteur', 'Longueur'], w: [1800, 4200, 4200], h: 360, rows: SAUTS[niv].map((_, i) => [`${i + 1}`, '', '']) },
        { t: 'consigne', n: 2, x: 'Le podium : qui est 1er, 2e, 3e ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 3, x: niv === 'CM1' ? 'Prouve que Tom a sauté plus loin que Lina.' : 'Prouve que Sami a sauté moins loin que Léo, mais plus loin que Noé.' },
        { t: 'lignes', n: 2 },
        { t: 'consigne', n: 4, x: 'Question du jour : 3,5 et 3,45 : lequel est le plus grand ? Prouve-le de deux façons.' },
        { t: 'lignes', n: 2 },
        { t: 'consigne', x: niv === 'CM1' ? 'Pour aller plus loin : invente un saut plus long que celui de Noé et plus court que celui de Léo.' : 'Pour aller plus loin : invente un saut plus long que celui de Noé et plus court que celui de Sami.' },
        { t: 'lignes', n: 1 },
      ],
    })),
    carnet,
    {
      dom: 'Sciences', niv: 'Tous', titre: 'Notre jeu électrique', b: [
        { t: 'p', x: 'Notre jeu : quand on touche une question et **sa bonne réponse** avec les deux fils, la lampe s\'allume. Avec une mauvaise réponse, elle reste éteinte.' },
        { t: 'consigne', n: 1, x: 'Je dessine ce qu\'il y a derrière la carte du jeu (le circuit caché).' },
        { t: 'cadre', h: 2600 },
        { t: 'consigne', n: 2, x: 'Notre cahier des charges : ce que notre jeu doit faire, et comment nous le vérifierons.' },
        { t: 'table', head: ['Notre jeu doit…', 'Comment nous le vérifierons'], w: [5100, 5100], h: 620, rows: Array.from({ length: 5 }, () => ['', '']) },
        { t: 'consigne', n: 3, x: 'Le thème de nos questions :' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 4, x: 'Pourquoi ne faut-il jamais brancher notre jeu sur une prise de courant ?' },
        { t: 'lignes', n: 2 },
      ],
    },
    {
      dom: 'Orthographe', niv: 'Groupe', titre: `Le grand corpus en / em : ${ETIQ.length} mots à découper`, b: [
        { t: 'table', center: true, big: true, w: [2550, 2550, 2550, 2550], h: 520, rows: (() => { const r = []; for (let i = 0; i < ETIQ.length; i += 4) r.push([...ETIQ.slice(i, i + 4), '', '', ''].slice(0, 4)); return r; })() },
      ],
    },
    {
      dom: 'Orthographe', niv: 'Groupe', titre: 'Notre classement : en ou em ?', b: [
        { t: 'consigne', n: 1, x: 'Classez les mots : en ou em ? Puis, dans chaque groupe : le son est-il au début, au milieu ou à la fin du mot ?' },
        { t: 'table', head: ['', 'Au début', 'Au milieu', 'À la fin'], w: [1200, 3000, 3000, 3000], h: 1700, rows: [['en', '', '', ''], ['em', '', '', '']] },
        { t: 'consigne', n: 2, x: 'Regardez les mots en em : quelle lettre vient juste après le m ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 3, x: 'Six mots ne vont avec aucun autre. Écrivez-les et dites pourquoi.' },
        { t: 'lignes', n: 3 },
        { t: 'consigne', n: 4, x: 'Un mot va dans les deux groupes ? Écrivez-le ici.' },
        { t: 'lignes', n: 1 },
      ],
    },
    {
      dom: 'Conjugaison', niv: 'Tous', titre: 'Verbes en -ir : finir ou partir ?', b: [
        { t: 'consigne', n: 1, x: 'Surligne le verbe. Écris son infinitif. Essaie avec « nous » : nous …issons (comme finir) ou nous …ons (comme partir) ?' },
        { t: 'table', head: ['Phrase', 'Infinitif', 'Avec nous', 'Comme finir ou comme partir ?'], w: [4300, 1700, 2100, 2100], h: 400, rows: CONJ_EX1.map(e => [e[0], '', 'nous ……………', '']) },
        { t: 'consigne', n: 2, x: 'Conjugue au présent.' },
        { t: 'table', head: ['finir', 'partir'], w: [5100, 5100], h: 360, rows: ['je', 'tu', 'il', 'nous', 'vous', 'ils'].map(p => [p + ' ……………………', p + ' ……………………']) },
        { t: 'consigne', n: 3, x: 'Écris le verbe au présent.' },
        { t: 'calc', cols: 2, x: CONJ_EX3.map(e => `${e[0]} (${e[1]}) ……………… ${e[2]}`) },
        { t: 'consigne', n: 4, x: 'CM2 : « il partit », « nous partissons », « je finit » : qu\'est-ce qui ne va pas ? Corrige.' },
        { t: 'lignes', n: 2 },
      ],
    },
    {
      dom: 'Histoire', niv: 'CM1 et CM2', titre: 'Comment Napoléon Bonaparte devient-il empereur ?', b: [
        { t: 'consigne', n: 1, x: 'Je complète la frise : j\'écris chaque événement sous sa date.' },
        { t: 'texte', x: 'la France devient une République · Bonaparte prend le pouvoir · prise de la Bastille · sacre de Napoléon et Code civil · défaite de Waterloo', fill: 'FFF8E7' },
        { t: 'table', center: true, head: ['1789', '1792', '1799', '1804', '1815'], w: [2040, 2040, 2040, 2040, 2040], h: 620, rows: [['', '', '', '', '']] },
        { t: 'consigne', x: 'Document 1 : Le Sacre de Napoléon, peint par Jacques-Louis David (1806-1807), musée du Louvre (projeté au tableau).' },
        { t: 'consigne', n: 2, x: 'Qui couronne qui ? Qui est assis derrière Napoléon ? Où et quand la scène se passe-t-elle ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 3, x: 'Pourquoi Napoléon a-t-il voulu ce tableau, selon toi ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', x: 'Document 2 : le Code civil des Français (1804)' },
        { t: 'texte', x: ['**Article 8** : « Tout Français jouira des droits civils. »', '**Article 213** : « Le mari doit protection à sa femme, la femme obéissance à son mari. »'], fill: 'F2F2F2' },
        { t: 'consigne', n: 4, x: 'Article 8 : qu\'est-ce qui change par rapport à l\'époque des rois ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 5, x: 'Article 213 : tous les Français sont-ils vraiment égaux ? Explique.' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 6, x: 'CM2 : Napoléon a-t-il gardé les idées de 1789 ? Donne une idée gardée et une idée abandonnée.' },
        { t: 'lignes', n: 2 },
      ],
    },
  ],
  // pour verif_lundi.py
  _verif: { SAUTS, EM, EN, DEBUT, FIN, MILIEU, ETIQ, FINIR, PARTIR, CONJ_EX1, CONJ_EX3 },
};
