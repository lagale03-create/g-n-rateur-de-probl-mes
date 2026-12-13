// Lundi 14 décembre 2026 (P2 S7, S14). Écrit le dimanche 13 décembre au soir (tâche planifiée), d'après le planning de la semaine,
// le cadrage validé du 12 novembre (rev. 32), data3.py, plan_P2.md et la semaine modèle p2s3 (structure du lundi : p2s6/lundi.js).
const fs = require('fs');
const path = require('path');
const { verbeDuJour, PARAITRE, PHRASES, chasse, carnet } = require('./commun');
const O = require('./ortho');
const O6 = require('../p2s6/ortho');

const PHRASE = PHRASES.Lundi; // « Les nuits d'hiver paraissent longues sur l'île. »
const GEN = path.join(__dirname, '..', '..', 'gen', 'p2s7', 'cm2');
const proc = niv => JSON.parse(fs.readFileSync(path.join(GEN, `proc_Lundi_${niv}.json`), 'utf8'));
const P1 = proc('CM1'), P2 = proc('CM2');
const enon = (l, a, b) => l.slice(a, b).map((x, i) => `${a + i + 1}) ${x.q}`).join(' · ');
const rep = l => l.map((x, i) => `${i + 1}) ${x.r}`).join(' – ');

// ---------- Mathématiques : au marché de Noël (une mesure, plusieurs écritures) ----------
// Longueurs et masses écrites comme sur les étiquettes ; conversions et rangements recalculés ici et par verif_lundi.py (fractions exactes).
const GUIRL = [['dorée', '1,35 m'], ['rouge', '1 m 5 cm'], ['verte', '150 cm'], ['argentée', '1,4 m'], ['bleue', '1 m 45 cm'], ['blanche', '98 cm'], ['violette', '1,08 m'], ['rose', '1 m 50 cm']];
const COLIS = [['n° 1', '1,250 kg'], ['n° 2', '1 kg 25 g'], ['n° 3', '1 250 g'], ['n° 4', '1,52 kg'], ['n° 5', '980 g'], ['n° 6', '1,025 kg'], ['n° 7', '1 kg 205 g'], ['n° 8', '1,2 kg']];
const PORTE = 140; // la porte demande au moins 1 m 40 cm
const SEUIL = 1200; // tarif plus cher au-dessus de 1,2 kg (strictement)
// mesure → petite unité (cm ou g), en entiers
function petite(s, grand, pet, k) { // ex. petite('1 m 5 cm', 'm', 'cm', 100)
  s = s.replace(/ | /g, ' ');
  let m;
  if ((m = s.match(new RegExp(`^(\\d+) ${grand} (\\d+) ${pet}$`)))) return Number(m[1]) * k + Number(m[2]);
  if ((m = s.match(new RegExp(`^(\\d+)(?:,(\\d+))? ${grand}$`)))) { const d = (m[2] || '') + '000'; return Number(m[1]) * k + Number(d.slice(0, String(k).length - 1)); }
  if ((m = s.match(new RegExp(`^([\\d ]+) ${pet}$`)))) return Number(m[1].replace(/ /g, ''));
  throw new Error('mesure illisible : ' + s);
}
const cm = s => petite(s, 'm', 'cm', 100);
const g = s => petite(s, 'kg', 'g', 1000);
const fr = n => n.toLocaleString('fr-FR').replace(/ /g, ' ');
const enM = c => `${fr(c / 100)} m`;
const mcm = c => `${Math.floor(c / 100)} m${c % 100 ? ` ${c % 100} cm` : ''}`;
const enKg = x => `${fr(x / 1000)} kg`;
const kgg = x => (x >= 1000 ? `${Math.floor(x / 1000)} kg${x % 1000 ? ` ${x % 1000} g` : ''}` : `${x} g`);
function rangement(l, f) { // du plus petit au plus grand, égalités groupées par « = »
  const c = [...l].sort((a, b) => f(a[1]) - f(b[1])); const out = [];
  c.forEach((x, i) => { const t = `${x[0]} (${x[1]})`; if (i && f(x[1]) === f(c[i - 1][1])) out[out.length - 1] += ` = ${t}`; else out.push(t); });
  return out.join(' < ');
}
const PORTE_OK = GUIRL.filter(x => cm(x[1]) >= PORTE).map(x => x[0]);
const CHER = COLIS.filter(x => g(x[1]) > SEUIL).map(x => x[0]);

// ---------- Orthographe : le grand corpus on / om ----------
const OM = O.corpus.filter(m => /om/.test(m));
const ON = O.corpus.filter(m => !OM.includes(m));
const FIN = O.corpus.filter(m => /o[nm]$/.test(m));
const MUET = O.corpus.filter(m => /o[nm](s|t|d|g)$/.test(m));
const DANS = O.corpus.filter(m => !FIN.includes(m) && !MUET.includes(m));
const ETIQ = (() => { const l = [...O.corpus]; [[6, 0], [15, 1], [24, 2], [33, 3], [42, 4], [50, 5]].forEach(([p, i]) => l.splice(p, 0, O.intrus[i])); return l; })();
const REMEMO = ['pendant', 'le vent', 'trembler']; // dix mots de la semaine dernière (fiche 10, [ɑ̃])

// ---------- Conjugaison : bilan du présent (formes vérifiées par verif_lundi.py avec annee/conj.py, verbecc) ----------
// verbes de la période (verbes du jour de P2) + répondre et attendre pour la colonne -ds, -ds, -d
const VERBES = [ // [infinitif, je, il, colonne]
  ['trouver', 'je trouve', 'il trouve', 'e'], ['venir', 'je viens', 'il vient', 't'], ['rester', 'je reste', 'il reste', 'e'],
  ['répondre', 'je réponds', 'il répond', 'd'], ['dormir', 'je dors', 'il dort', 't'], ['sembler', 'je semble', 'il semble', 'e'],
  ['découvrir', 'je découvre', 'il découvre', 'e'], ['paraître', 'je parais', 'il paraît', 't'], ['attendre', "j'attends", 'il attend', 'd'],
  ['jouer', 'je joue', 'il joue', 'e'], ['partir', 'je pars', 'il part', 't'], ['monter', 'je monte', 'il monte', 'e'],
];
const COL = { e: '-e, -es, -e', d: '-ds, -ds, -d', t: '-s, -s, -t' };
const CONJ_EX2 = [ // [début, infinitif, fin, réponse]
  ['Lucy', 'découvrir', 'les noms sur ses dessins.', 'découvre'], ['Les marsouins', 'venir', 'près de la barque.', 'viennent'],
  ['Oncle Billy', 'partir', 'en mer.', 'part'], ["Les nuits d'hiver", 'paraître', 'longues.', 'paraissent'],
  ['Jim', 'répondre', 'à Lucy.', 'répond'], ['Les enfants', 'attendre', 'le bateau.', 'attendent'],
  ['Alfie', 'dormir', 'mal.', 'dort'], ['Nous', 'rester', 'sur la plage.', 'restons'],
];
const CONJ_EX3 = [['venir', 'nous venons', 'ils viennent'], ['paraître', 'nous paraissons', 'ils paraissent'], ['partir', 'nous partons', 'ils partent']];

// ---------- Sciences : la lumière traverse-t-elle ? ----------
const OBJETS = [ // [objet, catégorie attendue]
  ['une vitre ou un verre à boire', 'transparent'], ['une pochette plastique colorée', 'transparent'], ['du papier calque', 'translucide'],
  ['du papier sulfurisé', 'translucide'], ['un sachet de congélation blanc', 'translucide'], ['du carton', 'opaque'],
  ['du papier aluminium', 'opaque'], ['une règle en bois', 'opaque'], ['un tissu épais', 'opaque'],
];

module.exports = {
  jour: 'Lundi', date: '14 décembre', num: '01',
  lead: "Dernière semaine avant les vacances : verbe paraître, chaîne d'accord qui traverse le verbe (« les nuits… longues ») en dictée réflexive, calcul réfléchi × 10 et : 10 sur des prix (CM2 : × 100, : 100), phrase inductrice « Elle sauta le pas. », situation de recherche « au marché de Noël » (une longueur, plusieurs écritures), rappel des chapitres 21 à 24, conte d'Andersen et chapitre 25 de Lucy Lost (pivot, temps 1 et 2), interview en anglais, trace du jeu électrique puis la lumière (transparent, translucide, opaque), grand corpus on / om, bilan du présent, se déplacer en France.",
  externes: [
    ['Lecture', 'Lucy Lost, chapitre 25 « Vilain petit canard » : textes adaptés (Lucy-Lost/1_Textes_adaptes/25_Lucy-Lost_chapitre.docx, ●, ●●, ●●●) et dossier de compréhension (Lucy-Lost/2_Comprehension/25_Lucy-Lost_chapitre.docx : activités avant lecture, version enseignant)', '● ●● ●●●'],
    ['Lecture', "« Le vilain petit canard » (Andersen, traduction de David Soldi, 1876, domaine public) : https://fr.wikisource.org/wiki/Contes_d%E2%80%99Andersen/Le_Vilain_Petit_Canard", 'à imprimer'],
    ['Lecture', 'Textes adaptés des chapitres 26 à 28 (26 à 28_Lucy-Lost_chapitre.docx) pour la lecture en classe de la semaine, audio pour les N1', 'à préparer'],
    ['Géographie', 'Carte des autoroutes et des lignes à grande vitesse (Éduscol, ressource CM2 « Se déplacer » : https://eduscol.education.fr/document/16768/download) à projeter ; carte de l\'Allier', 'à fournir'],
  ],
  seances: [
    verbeDuJour(PARAITRE, PHRASE,
      "Fait lire « paraissent » : présent, ils, radical paraiss- (comme nous paraissons) + -ent muet. ⚠ Au singulier, colonne -s, -s, -t : je parais, tu parais, il paraît (î devant t). Passé composé avec avoir : j'ai paru, sans accord. Passé simple, colonne u : il parut."),
    {
      h: '8h40-8h55', dom: 'Dictée réflexive', titre: 'la chaîne d\'accord qui traverse le verbe : « les nuits… longues »',
      comp: 'Orthographe grammaticale : accords dans le groupe nominal, accord sujet-verbe, accord de l\'adjectif (Brissaud et Cogis)',
      obj: 'Tracer la chaîne d\'accord du GN « les nuits d\'hiver » et la prolonger, à travers le verbe, jusqu\'à « longues » ; justifier « paraissent » (sujet pluriel) ; CM2 : expliquer pourquoi « d\'hiver » reste au singulier et ne commande pas l\'accord.',
      crit: ['nuits et longues accordés au féminin pluriel, chaîne tracée depuis le nom nuits', 'paraissent : -ent justifié par le sujet « les nuits » (elles)', 'île avec î ; d\' et l\' devant voyelle ou h muet', 'CM2 : « d\'hiver » est un complément du nom : il garde son propre nombre'],
      mat: 'Cahier d\'essai ; codes d\'accord de la classe (flèches) ; affiche « avoir bloque, être laisse passer » ; pas de fiche',
      ref: 'Brissaud et Cogis (dictée réflexive, négociation graphique) ; progression de grammaire P2 : chaînes d\'accord du GN (3/3), institutionnalisation demain',
      coop: 'Négociation à égalité en binômes, puis confrontation collective des variantes',
      phases: [
        ['Dictée', '3 min', `Dicte : « ${PHRASE} »`, 'Écrivent seuls'],
        ['Binômes', '4 min', '« Comparez, entourez ce qui diffère, mettez-vous d\'accord et préparez une justification. »', 'Discutent, justifient'],
        ['Collectif', '8 min', 'Écrit les variantes sans juger. Fait encadrer le GN sujet (les nuits d\'hiver) et tracer la chaîne les → nuits ; « Qui commande ? » le nom nuits (féminin pluriel). « Qu\'est-ce qui paraît long ? » les nuits : la flèche traverse le verbe jusqu\'à longues (-ues). Remplacement : « le jour d\'hiver paraît long sur l\'île » : tout change sauf « d\'hiver » et « sur l\'île ». CM2 : d\'hiver complète le nom nuits, introduit par de ; il reste au singulier (on pense à « l\'hiver », une seule saison).', 'Encadrent, tracent les flèches, remplacent'],
      ],
      corrige: [PHRASE, 'Erreurs attendues : « nuit » (sans s), « paraisse » ou « paraît » (accord avec hiver, le nom le plus proche), « long » ou « longs » (masculin par défaut, accord avec hiver), « d\'hivers » (CM2 : le complément du nom prend le pluriel des nuits), « ile » sans accent circonflexe, « parraissent ».', 'Pièges : paraître prend un seul r ; longue s\'écrit avec -gue (on entend [g] : long → longue, comme la famille longueur) ; [ɔ̃] dans longues, son de la semaine.'],
    },
    {
      garder: true, h: '8h55-9h10', dom: 'Calcul mental', titre: 'calcul réfléchi : × 10 et : 10 sur des prix (CM2 : × 100 et : 100)',
      comp: 'Calculer mentalement : faits numériques, connaissances de numération, procédures à automatiser (programmes 2025)',
      obj: 'Trouver, comparer et nommer une procédure pour multiplier ou diviser un prix par 10 (CM1) ou par 100 (CM2) : chaque chiffre glisse d\'un rang (de deux rangs pour 100) ; écarter « on ajoute un zéro » ; appliquer aux décimaux et aux fractions usuelles de la période.',
      crit: ['la procédure est dite avec les mots de la classe (« chaque chiffre prend une valeur 10 fois plus grande »)', '« 1,25 × 10 = 1,250 » est réfuté', '9 réponses justes sur 12'],
      mat: 'Ardoises ; tableau de numération affiché (des centaines aux millièmes), colonnes « euros » et « centimes » repérées ; monnaie factice ; pas de fiche',
      ref: 'Butlen et Pézard (calcul réfléchi : recherche, comparaison, dénomination des procédures) ; Charnay ; procédures P2 du cadrage (CM1 × 10 et : 10 sur les décimaux ; CM2 × et : par 10, 100, 1 000)',
      coop: 'On compare son ardoise avec son voisin avant de la lever ; on explique sa procédure, pas seulement le résultat',
      phases: [
        ['Problème', '2 min', 'Écrit CM1 : « Une boule de Noël coûte 1,25 €. Combien coûtent 10 boules ? » ; CM2 : « 100 rubans coûtent 45 €. Combien coûte un ruban ? » « Sans poser de calcul. »', 'Cherchent sur l\'ardoise'],
        ['Comparaison', '6 min', 'Affiche trois réponses CM1 : 1,250 € · 12,50 € · 10,25 € ; CM2 : 0,45 € · 4,5 € · 45,00 €. Fait vérifier avec la monnaie (10 fois 1 € et 10 fois 25 c) puis dans le tableau : chaque chiffre glisse d\'un rang vers la gauche (× 10) ou de deux rangs vers la droite (: 100). Nomme la procédure ; écarte « on ajoute un zéro » (1,250 = 1,25 : le prix n\'a pas changé). Relie aux centimes : 45 € = 4 500 c ; 4 500 c : 100 = 45 c = 0,45 €.', 'Argumentent, déplacent les chiffres, comptent la monnaie'],
        ['Application', '2 min', `Dicte les calculs 1 à 6 de chaque niveau. CM1 : ${enon(P1, 0, 6)}. CM2 : ${enon(P2, 0, 6)}.`, 'Ardoise levée'],
        ['Flash de faits', '5 min', `Dicte les calculs 7 à 12 (5 s chacun). CM1 : ${enon(P1, 6, 12)}. CM2 : ${enon(P2, 6, 12)}.`, 'Ardoise levée'],
      ],
      diff: [['Table d\'appui', 'tableau de numération individuel, monnaie factice'], ['Pour aller plus loin', 'CM1 : 10 bougies coûtent 8,50 €, combien coûte une bougie ? CM2 : 1 000 cartes coûtent 240 €, combien coûte une carte ?']],
      corrige: ['Problème : CM1 1,25 × 10 = 12,50 € (10 boules) ; CM2 45 : 100 = 0,45 € (un ruban). Pour aller plus loin : 8,50 : 10 = 0,85 € ; 240 : 1 000 = 0,24 €.', `Réponses CM1 : ${rep(P1)}.`, `Réponses CM2 : ${rep(P2)}.`],
      note: 'Calculs 1 à 12 générés par le générateur de procédures de la classe (graine CJ-P2S7-Lundi), chacun vérifié en arithmétique exacte. Le contexte des prix prépare le problème du jour (monnaie rendue) et la situation de 10h30 (une mesure, plusieurs écritures).',
    },
    {
      h: '9h10-9h55', dom: "Production d'écrits", titre: '« Elle sauta le pas. »',
      comp: 'Produire des écrits en s\'appropriant les différentes dimensions de l\'activité d\'écriture (programmes 2025)',
      obj: 'Choisir un sens de l\'expression (sens figuré : se décider enfin à faire ce qu\'on hésitait à faire ; sens propre : franchir d\'un saut un « pas », un seuil ou un passage étroit), le tenir dans tout le récit et faire sentir au lecteur l\'hésitation qui précède le saut.',
      crit: ['la phrase est intégrée à l\'endroit choisi', 'le sens choisi est tenu jusqu\'au bout', 'l\'hésitation est racontée avant la décision (ce que le personnage craint, ce qui le décide)', 'un seul personnage (elle) : les accords et les reprises sont tenus'],
      mat: 'Carte d\'écrivain (support de la classe) ; version aménagée imprimée ; cahier de l\'écrivain ; carte du réseau « la mer et l\'île » (cahier de lexique) ; dictionnaire',
      ref: 'Kervyn (écriture longue, réécriture différée, 4 points annotés) ; film mental (Cèbe et Goigoux) ; compétence « phrases inductrices », période 2 : polysémie, sens propre et sens figuré',
      fiche: 'Version aménagée seulement',
      coop: 'Pitch en binôme ; pendant l\'écriture, aide sur demande et table d\'appui (dictée à l\'adulte pour qui la demande)',
      phases: [
        ['Découverte orale', '8 min', 'Écrit « Elle sauta le pas. » « Que peut-il se passer ? » Fait chercher les sens : sauter le pas, c\'est se décider enfin, après avoir longtemps hésité (oser parler, partir, essayer quelque chose de nouveau) ; au sens propre, le pas peut être le seuil d\'une porte ou un passage étroit (le pas de Calais est un détroit) que l\'on franchit d\'un bond. Vérifie « pas » dans le dictionnaire (plusieurs sens). Deux cartes au tableau : « se décider » / « vraiment sauter ». « Qu\'est-ce qui fait hésiter quelqu\'un ? Qu\'est-ce qui le décide ? »', 'Proposent des situations, les classent'],
        ['Carte d\'écrivain', '7 min', '« Choisis ton sens. Qui est-elle ? Où est la caméra ? Pourquoi hésite-t-elle ? Qu\'est-ce qui la décide ? Que se passe-t-il après le saut ? »', 'Remplissent la carte : sens, personnage, lieu, moment, avant, après'],
        ['Pitch', '5 min', 'Fait raconter trois pitchs, au moins un par sens ; relance « qu\'est-ce qui la retenait ? comment le lecteur le sait-il ? ».', 'Racontent en trois phrases'],
        ['Écriture', '20 min', 'Circule ; tient la table d\'appui (dictée à l\'adulte).', 'Écrivent dans le cahier de l\'écrivain'],
        ['Clôture', '5 min', 'Ramasse pour annoter (4 points au plus) avant la réécriture de vendredi.', 'Relisent : ma phrase est-elle dedans ? mon lecteur comprend-il pourquoi elle hésitait ?'],
      ],
      diff: [['Version aménagée', 'amorces, banque de mots, longueur réduite (au choix)'], ['Défi (ouvert à tous)', 'jouer sur les deux sens : un vrai saut (un rocher, un ruisseau, la porte d\'une maison abandonnée) qui est aussi une grande décision']],
      corrige: ['Pistes : une fillette timide qui n\'osait pas chanter au spectacle de Noël finit par monter sur scène ; une enfant qui n\'osait pas demander pardon à son amie se décide ; une exploratrice hésite au bord d\'une crevasse puis la franchit d\'un bond ; une jeune fille sur une île saute du rocher dans la barque qui l\'emmène.', 'Mots utiles : hésiter, oser, se décider, prendre son courage à deux mains, le cœur battant, trembler, enfin ; le seuil, le rocher, la crevasse, le ruisseau, d\'un bond, s\'élancer.', 'Relances : « Pourquoi hésitait-elle ? Qui l\'encourage ? Qu\'a-t-elle ressenti juste après ? Regrette-t-elle ? »'],
      eval: 'Phrase intégrée, cohérence du sens choisi, hésitation puis décision rendues sensibles au lecteur ; comparer avec « Il resta de glace. » (lundi 7 décembre).',
      note: 'Lien possible avec Lucy Lost (ce que Lucy ose enfin faire, la mémoire qui revient) : ne pas l\'imposer. « Sauter le pas » ira sur la carte du réseau lexical (sens figuré), vendredi, au bilan du réseau. Réécriture vendredi 9h10.',
    },
    { h: '9h55-10h15', dom: 'Problème du jour' },
    {
      h: '10h30-11h10', dom: 'Mathématiques', titre: 'décimaux en contexte, situation de recherche : au marché de Noël (une mesure, plusieurs écritures)',
      comp: 'Comprendre et utiliser les nombres décimaux ; utiliser les unités de longueur et de masse et leurs relations (programmes 2025)',
      obj: 'Comparer et ranger des longueurs (CM1) et des masses (CM2) écrites de façons différentes (1,35 m ; 1 m 35 cm ; 135 cm) en les ramenant à une même écriture ; découvrir qu\'un décimal et ses unités (m et cm, kg et g) disent la même chose : 1,05 m = 1 m 5 cm = 105 cm, et non 1,5 m.',
      crit: ['chaque mesure est réécrite juste dans au moins une autre écriture', 'le rangement est juste, égalités comprises', 'les mesures qui conviennent (porte ; colis plus cher) sont trouvées et justifiées', 'le piège 1 m 5 cm ≠ 1,5 m est expliqué'],
      mat: 'Fiche « Au marché de Noël » de son niveau ; mètres rubans et ficelles coupées aux longueurs de la fiche (au moins la rouge, 1 m 5 cm, et la verte, 150 cm) ; tableau de numération avec les unités (m, dm, cm ; kg, hg, dag, g) montré à la mise en commun ; balance (si possible)',
      ref: 'Brousseau (situation : comparer « rang par rang » ne suffit plus quand les écritures diffèrent) ; Roditi (erreurs sur les décimaux : 1 m 5 cm lu 1,5 m) ; Perrin-Glorian (décimaux et mesures) ; ERMEL CM1-CM2',
      fiche: 'CM1 et CM2',
      coop: 'Binômes de même niveau : on se met d\'accord avant de présenter ; deux binômes comparent leurs rangements',
      phases: [
        ['Rappels', '8 min', 'Correction collective de l\'évaluation du problème du jour du vendredi 11 décembre (au centre équestre, durées) : deux procédures comparées pour ★★★ (ajouter les durées une à une sur la ligne du temps ou les ajouter d\'abord entre elles), 5 min. Flash géométrie (3 min) : projette des paires de droites : « Perpendiculaires ou non ? Comment le prouver ? » (équerre, gabarit : préparation de jeudi dans la cour).', 'Comparent leur procédure, répondent'],
        ['Consigne', '3 min', 'Distribue la fiche : « Au marché de Noël, chaque étiquette est écrite à sa façon. Vous devez ranger les guirlandes (CM2 : les colis) et trouver celles qui conviennent. Chaque réponse doit être prouvée. »', 'Lisent la fiche'],
        ['Recherche', '12 min', 'Ne valide pas. Observe : qui compare les nombres sans regarder l\'unité (150 cm « plus long » que tout), qui lit 1 m 5 cm comme 1,5 m, qui convertit tout en centimètres (en grammes). Relance : « Montre 1 m 5 cm et 1,5 m avec le mètre ruban : est-ce la même longueur ? »', 'Convertissent, rangent, écrivent leurs preuves'],
        ['Confrontation', '5 min', 'Deux binômes de même niveau comparent leurs rangements ; s\'ils diffèrent, ils doivent se mettre d\'accord.', 'Comparent, argumentent'],
        ['Mise en commun', '10 min', 'Fait présenter deux rangements différents. Valide au mètre ruban (la ficelle rouge, 1 m 5 cm, est plus courte que la verte, 150 cm) puis dans le tableau : 1,35 m, le chiffre des unités est en mètres, 3 en décimètres, 5 en centimètres : 135 cm. 1 m 5 cm : le 5 est en centimètres, donc 1,05 m. Égalités : 150 cm = 1 m 50 cm = 1,5 m. CM2 : 1,250 kg = 1 kg 250 g = 1 250 g ; 1 kg 25 g = 1,025 kg ; « plus de 1,2 kg » ne comprend pas 1,2 kg. Institutionnalisation demain (un décimal et son unité).', 'Présentent, contestent, placent les chiffres dans le tableau'],
        ['Bilan', '2 min', 'Question du jour : CM1 « 1 m 5 cm et 1,5 m : est-ce la même longueur ? » ; CM2 « 1,025 kg et 1,25 kg : lequel est le plus lourd ? » Prouve-le.', 'Répondent sur la fiche'],
      ],
      diff: [['Table d\'appui', 'cinq guirlandes (dorée, rouge, verte, argentée, blanche), tableau de numération avec m, dm, cm et ficelles à mesurer dès le début'], ['CM2', 'masses jusqu\'aux grammes (millièmes de kg), deux paires d\'égalités, seuil strict'], ['Pour aller plus loin', 'CM1 : deux prix à comparer (2 € 5 c et 2,50 €, sur la fiche) ; CM2, à l\'oral : inventer un colis qui coûte le tarif normal mais pèse plus que le colis n° 7 (impossible : pourquoi ?)']],
      corrige: [
        'Rappels : vendredi 11 décembre, évaluation (au centre équestre) : ★ 11 h 15 + 15 min = 11 h 30, + 30 min = 12 h ; ★★ 11 h + 1 h 15 = 12 h 15, + 55 min = 13 h 10, + 30 min = 13 h 40 ; ★★★ 12 h 55 + 45 min = 13 h 40, + 1 h 05 = 14 h 45, + 45 min = 15 h 30, puis de 15 h 30 à 16 h 35 il reste 1 h 05 (« les cours commencent à 9 h » est inutile). Flash : selon les droites projetées.',
        'CM1, les trois écritures : ' + GUIRL.map(x => `${x[0]} ${enM(cm(x[1]))} = ${mcm(cm(x[1]))} = ${cm(x[1])} cm`).join(' ; ') + '.',
        `CM1, rangement de la plus courte à la plus longue : ${rangement(GUIRL, cm)}. Pour la porte (au moins 1 m 40 cm) : ${PORTE_OK.join(', ')} (la verte et la rose ont la même longueur).`,
        `CM2, guirlandes pour la porte : ${PORTE_OK.join(', ')}. Les colis en grammes : ` + COLIS.map(x => `${x[0]} ${fr(g(x[1]))} g`).join(' ; ') + `. Rangement du plus léger au plus lourd : ${rangement(COLIS, g)}. Plus de 1,2 kg (tarif plus cher) : colis ${CHER.join(', ')} ; le colis n° 8 pèse exactement 1,2 kg : tarif normal.`,
        'Question du jour : CM1 non : 1 m 5 cm = 105 cm = 1,05 m, alors que 1,5 m = 150 cm (le 5 de 1,5 est le chiffre des dixièmes : 5 dm). CM2 : 1,25 kg = 1 250 g > 1 025 g = 1,025 kg : 1,25 kg est le plus lourd. Pour aller plus loin : CM1 2,50 € = 2 € 50 c > 2 € 5 c = 2,05 € ; CM2 impossible : le colis n° 7 pèse 1 205 g, plus que 1,2 kg ; un colis plus lourd paie forcément le tarif plus cher.',
      ],
      note: 'Erreurs attendues (Roditi) : 1 m 5 cm écrit 1,5 m ; 150 cm jugé plus long que 1,4 m « parce que 150 > 1,4 » (on oublie l\'unité) ; 1 kg 25 g écrit 1,25 kg ; 980 g jugé plus lourd que 1,2 kg. Les garder pour la mise en commun. Les conversions avec les décimaux dépassent la notion de la semaine dernière (comparer) : c\'est le problème posé.',
    },
    {
      h: '11h10-11h45', dom: 'Lecture', titre: 'Lucy Lost : rappel des chapitres 21 à 24, « Le vilain petit canard » d\'Andersen, puis chapitre 25 « Vilain petit canard » (pivot), temps 1 et 2',
      comp: 'Comprendre un texte littéraire et l\'interpréter ; mettre en relation des textes (Goigoux et Cèbe, Lector et Lectrix ; Tauveron, lecture en réseau) ; focus de la période : états mentaux des personnages',
      obj: 'Rappeler les chapitres lus à la maison ; écouter le conte d\'Andersen et en dégager le parcours du héros (rejeté parce que différent, il se découvre cygne) ; lire le chapitre 25 et formuler une prédiction argumentée à l\'arrêt choisi.',
      crit: ['le rappel suit l\'ordre des événements et sépare les deux histoires', 'le parcours du caneton est résumé en trois étapes', 'la prédiction s\'appuie sur un indice du texte'],
      mat: 'Frise des deux histoires (affiche de la classe) ; texte du conte (Wikisource, traduction Soldi) ; textes adaptés du chapitre 25 (●, ●●, ●●●) : Lucy-Lost/1_Textes_adaptes/25_Lucy-Lost_chapitre.docx ; dossier de compréhension (activités avant lecture) : Lucy-Lost/2_Comprehension/25_Lucy-Lost_chapitre.docx ; livre ; audio pour la table d\'appui ; carnet de chasse de la semaine (chapitre 25)',
      ref: 'Dossier Lucy Lost de la classe, version enseignant du chapitre 25 ; Tauveron (lecture en réseau, intertextualité) ; Giasson (prédictions, liens entre les parties du récit) ; Goigoux et Cèbe (états mentaux)',
      fiche: 'Carnet de chasse (tous) ; activités avant lecture : fichier séparé du dossier',
      coop: 'Table d\'appui pour lire avec l\'enseignant ; prédictions échangées en binômes',
      phases: [
        ['Rappel', '6 min', 'Rappel collectif des chapitres 21 à 24 (lus à la maison) : récit à plusieurs voix, on complète la frise des deux histoires. Les élèves fragiles commencent : ils ont eu l\'audio et le résumé illustré.', 'Racontent, complètent la frise'],
        ['Le conte', '10 min', 'Lecture offerte du « Vilain petit canard », raccourcie (la naissance dans la basse-cour, les moqueries, la fuite, l\'hiver, les cygnes). « Pourquoi le rejette-t-on ? Que découvre-t-il à la fin ? » Trace orale en trois étapes.', 'Écoutent, résument en trois étapes'],
        ['Temps 1 · avant lecture', '3 min', 'Montre le titre du chapitre : « Vilain petit canard ». « Qui pourrait être le vilain petit canard de Lucy Lost ? » Note les hypothèses sans les juger (activités avant lecture du dossier).', 'Proposent, justifient'],
        ['Temps 2 · lecture', '9 min', 'Lecture jusqu\'à l\'arrêt choisi dans le dossier. Table d\'appui : lecture magistrale ou audio, texte ● sous les yeux, ouverte à tous ; l\'élève choisit sa version. À l\'arrêt : « Que va-t-il se passer ? Sur quel indice t\'appuies-tu ? »', 'Lisent leur version, écrivent une prédiction et son indice'],
        ['Chasse au mot', '2 min', chasse('Lundi') + ' Le carnet porte sur le chapitre 25.', 'Cherchent, notent le mot, la page et leurs critères'],
        ['Clôture', '5 min', 'Trois prédictions lues ; on les garde pour demain (fin du chapitre, temps 3, débat « Qui est le vilain petit canard ? »).', 'Lisent, comparent'],
      ],
      corrige: ['Le conte : un caneton plus grand et plus gris que les autres est rejeté par la basse-cour et même par sa famille ; il s\'enfuit et passe un hiver très dur ; au printemps, il se voit dans l\'eau : il est devenu un cygne, accueilli par les autres cygnes.', 'Réponses attendues aux activités avant lecture et prédictions : version enseignant du fichier 25_Lucy-Lost_chapitre.docx (non reproduite ici : texte protégé, hors du dépôt).', 'Chasse au mot : relevés en attente (à valider dans le chapitre 25). Exemples du corpus des chapitres déjà lus (plan_P2) : CM1, « leur petite barque » (ch. 21, déterminant possessif) ; CM2, « une casquette à visière » (ch. 21, complément du nom introduit par à).'],
      note: 'Vigilance (dossier) : la disparition de Billy et la peur qu\'il soit noyé, laisser la question ouverte, sans anticiper ; la lecture maladroite de Jim, dire que lire « pas très bien » n\'empêche pas de transmettre une histoire ; les noms sur les dessins (« maman ») rappellent le deuil de Lucy, rester attentif. Le conte montre la moquerie et l\'exclusion : lien possible avec l\'EVAR de jeudi. Si le temps manque, finir le conte demain en ouverture du débat. Textes adaptés des chapitres 26 à 28 : lecture en classe cette semaine (lecture offerte du ch. 26 jeudi).',
    },
    {
      h: '11h45-12h00', dom: 'Anglais', titre: 'rituel ; Christmas words ; les questions de l\'interview',
      comp: 'Comprendre, réagir et parler en interaction orale ; poser des questions simples sur des sujets familiers (CECRL A1)',
      obj: 'Réactiver les mots de Noël ; comprendre et répéter six questions pour interviewer un camarade (tâche finale de la période) avec l\'intonation montante des questions fermées.',
      crit: ['six mots de Noël sur huit nommés sans aide', 'trois questions répétées avec l\'intonation juste', 'CM2 : une question avec un comparatif'],
      mat: 'Flashcards de Noël de la semaine dernière ; affiche des questions de l\'interview (à compléter demain) ; pas de fiche',
      ref: 'Ellis et Brewster (storybook approach, tâche finale) ; Stick Man (Donaldson) : la famille de Stick Man ; phonologie : intonation des questions',
      coop: 'Binômes : l\'un pose la question, l\'autre répond, puis on échange',
      phases: [
        ['Rituel', '3 min', '« What day is it today? What\'s the date? » (Monday, the fourteenth of December : th !) « What\'s the weather like? »', 'Répondent'],
        ['Christmas words', '4 min', 'Jeu « What\'s missing? » avec les huit flashcards ; puis « Point to the star! ».', 'Retrouvent la carte, montrent'],
        ['Questions de l\'interview', '8 min', 'Pose les questions à un élève, puis les affiche : « What\'s your name? How old are you? Have you got a brother or a sister? What\'s your favourite colour? Do you like snow? Do you like snowmen? » Fait monter la voix à la fin des questions en Do / Have you got. CM2 : « Is your brother older than you? Are you taller than your sister? »', 'Répètent en chœur, puis en binômes'],
      ],
      diff: [['CM2', 'une question avec un comparatif (older, taller, younger)'], ['Table d\'appui', 'trois questions, image et mot écrit']],
      note: 'Demain : chacun prépare ses questions (30 min) ; jeudi, les binômes jouent l\'interview ; vendredi, chacun présente son camarade. Élèves qui ne fêtent pas Noël : on découvre une fête des pays anglophones, sans demander à chacun ce qu\'il fait chez lui. Une question sur la famille peut être délicate : on accepte « I don\'t want to answer » (formule à afficher).',
    },
    {
      h: '13h30-14h15', dom: 'Sciences', titre: 'trace du jeu électrique ; la lumière traverse-t-elle tous les objets ? (transparent, translucide, opaque)',
      comp: 'Matière, énergie : la lumière, sources et objets éclairés ; matériaux transparents, translucides, opaques ; formation des ombres (nouveau programme CM1 ; CM2 : énergie, la lampe transforme l\'énergie de la pile)',
      obj: 'Dicter la trace du jeu électrique ; écrire ses conceptions sur le passage de la lumière, prévoir pour neuf objets, tester avec une lampe de poche et classer les objets en transparents, translucides et opaques à partir de critères observables.',
      crit: ['la prévision est écrite avant le test', 'chaque objet est classé avec le critère vu (on voit nettement à travers / la lumière passe mais on ne voit pas nettement / la lumière ne passe pas)', 'les résultats de deux groupes sont comparés'],
      mat: 'Instruments météo ; trace de jeudi à dicter ; par groupe : une lampe de poche et les neuf objets de la fiche (vitre ou verre, pochette plastique colorée, papier calque, papier sulfurisé, sachet de congélation blanc, carton, papier aluminium, règle en bois, tissu épais), trois boîtes ou feuilles « transparent », « translucide », « opaque » ; fiche « La lumière traverse-t-elle ? » ; cahier d\'expériences',
      ref: 'La main à la pâte, « Ombres et lumière » (https://fondation-lamap.org/sites/default/files/sequence_pdf/ombres-et-lumiere.pdf, vérifié pour le planning : conçue pour le CP-CE1, adaptée ici) ; démarche d\'investigation du cadrage (conceptions, hypothèses, test, conclusion) ; reproductibilité : on compare les groupes',
      fiche: 'Tous',
      coop: 'Groupes hétérogènes de quatre, rôles tournants (manipulateur, observateur, secrétaire, porte-parole)',
      phases: [
        ['Relevé météo', '5 min', 'Les responsables lisent le thermomètre, le pluviomètre et la manche à air.', 'Notent sur la fiche de relevé de la classe'],
        ['Trace écrite', '8 min', 'Dicte la conclusion du jeu électrique (voir « Trace écrite »). Les groupes qui n\'avaient pas fini testent leur jeu pendant la récréation de jeudi.', 'Copient dans le cahier d\'expériences'],
        ['Conceptions', '5 min', '« Pourquoi voit-on à travers une fenêtre et pas à travers un mur ? La lumière traverse-t-elle tous les objets ? » Chacun écrit sa réponse (question 1).', 'Écrivent seuls'],
        ['Prévisions', '5 min', 'Présente les neuf objets : « Pour chacun, prévois : la lumière passe ou ne passe pas ? » (question 2, colonne « je prévois »).', 'Prévoient'],
        ['Test', '12 min', 'Protocole commun : la lampe allumée derrière l\'objet, à 20 cm ; on regarde la lampe à travers l\'objet. Fait noter ce qu\'on voit. Relance : « Pour le papier calque, la lumière passe-t-elle ? Vois-tu la forme de la lampe ? »', 'Testent, notent ce qu\'ils voient, classent dans les boîtes'],
        ['Mise en commun', '10 min', 'Compare deux groupes : mêmes classements ? (le tissu ou le papier blanc peuvent différer selon l\'épaisseur). Nomme les trois catégories et leur critère. CM2 : « D\'où vient la lumière de la lampe ? » (l\'énergie de la pile devient lumière et chaleur). Annonce jeudi : « Que se passe-t-il derrière un objet opaque ? » (les ombres).', 'Comparent, formulent les critères'],
      ],
      diff: [['Table d\'appui', 'six objets ; les trois critères affichés en images'], ['CM2', 'chercher un objet de la classe pour chaque catégorie et expliquer d\'où vient l\'énergie de la lampe']],
      trace: ['Jeu électrique : notre jeu est un circuit électrique ouvert ; quand on touche une question et sa bonne réponse, la bande d\'aluminium cachée ferme le circuit et la lampe brille. Les bandes d\'aluminium sont conductrices ; le carton et le ruban adhésif sont isolants. On utilise seulement une pile : le courant du secteur est dangereux, il peut tuer.', 'Lumière (à écrire jeudi, après les ombres) : un objet transparent laisse passer la lumière, on voit nettement à travers ; un objet translucide laisse passer la lumière, mais on ne voit pas nettement à travers ; un objet opaque ne laisse pas passer la lumière.'],
      corrige: [
        'Classement attendu : ' + ['transparent', 'translucide', 'opaque'].map(c => `${c} : ${OBJETS.filter(o => o[1] === c).map(o => o[0]).join(', ')}`).join(' ; ') + '. La pochette colorée est transparente (on voit nettement, en couleur). Un tissu fin peut être translucide : on accepte si le critère est juste.',
        'Question 1 (conceptions) : toutes les réponses sont acceptées ; on les relira jeudi. Question 3 : transparent, on voit nettement à travers ; translucide, la lumière passe mais on ne voit pas nettement ; opaque, la lumière ne passe pas.',
        'CM2 : la pile fournit l\'énergie ; la lampe la transforme en lumière et en chaleur (une ampoule à filament chauffe).',
      ],
      note: 'Sécurité : ne pas regarder longtemps une lampe de près ; ne jamais regarder le Soleil, même à travers un objet coloré ou translucide. Jeudi 13h30 : ombres (obtenir, agrandir une ombre) et lancement du carnet de la Lune (premier quartier le 17 décembre).',
    },
    {
      h: '14h15-14h30', dom: 'Orthographe', titre: 'le son [ɔ̃] (1/4) : on, om, le grand corpus, chercher et classer',
      comp: 'Orthographe lexicale : correspondances phonème-graphèmes, régularités de position ; écrire sans erreur les mots fréquents (programmes 2025, Éduscol)',
      obj: `Classer en groupe un corpus de ${ETIQ.length} mots (dont ${O.intrus.length} intrus) selon la graphie (on ou om) et la place du son dans le mot ; repérer la lettre qui suit om ; mettre à part les mots où on, om ne fait pas [ɔ̃] ; copier les dix mots de la semaine.`,
      crit: ['chaque groupe de mots a un nom', 'le classement est justifié par ce qu\'on voit et ce qu\'on entend', 'les intrus sont mis à part avec une raison', 'copie flash : dix mots justes'],
      mat: `Corpus de ${ETIQ.length} mots en étiquettes, un jeu par groupe de quatre (fiche « Le grand corpus on / om », à découper) ; feuille « Notre classement » ; répertoire orthographique ; affiche des dix mots (cachée, puis montrée 10 s pour la copie flash)`,
      ref: 'Démarche inductive (Brissaud et Cogis : observer, classer, formuler, éprouver) ; Catach ; liste de fréquence de la classe (gen_annee.py, S14) ; Connac (groupes hétérogènes)',
      fiche: 'Un jeu d\'étiquettes et une feuille de classement par groupe',
      coop: 'Groupes hétérogènes de quatre : chacun doit pouvoir justifier un groupe de mots à la mise en commun',
      phases: [
        ['Remémoration', '2 min', `Dictée flash de trois mots de la semaine dernière : ${REMEMO.join(', ')}.`, 'Écrivent, vérifient au répertoire'],
        ['Classement en groupes', '9 min', '« Dans tous ces mots, on entend le même son. Classez-les : on ou om ? Puis : où est le son dans le mot (à la fin, à la fin mais suivi d\'une lettre muette, dans le mot) ? Attention : six mots ne vont avec aucun autre. » Relance : « Qu\'est-ce qui vient juste après le m ? »', 'Lisent, classent, nomment leurs groupes'],
        ['Premier partage', '2 min', 'Chaque groupe annonce ses groupes et ses intrus ; garde les feuilles pour demain (constats et trace).', 'Annoncent'],
        ['Copie flash', '2 min', 'Montre les dix mots 10 secondes, mot par mot, puis les cache : ' + O.dixMots.join(', ') + ' ; CM2 : + ' + O.cm2Plus.join(', ') + '.', 'Regardent, épellent dans leur tête, écrivent'],
      ],
      diff: [['Table d\'appui', 'les 20 premières étiquettes ; lecture à voix haute par l\'enseignant'], ['CM2', 'pour trois mots à lettre muette, trouver un mot de la même famille qui la fait entendre (long, longue ; fond, profonde ; front, frontière)']],
      corrige: [
        `om (${OM.length} mots) : ${OM.join(', ')} : om devant b ou p, et nom à la fin.`,
        `on (${ON.length} mots) : ${ON.join(', ')}.`,
        `À la fin du mot : ${FIN.join(', ')}. À la fin, suivi d\'une lettre muette (s, t, d, g) : ${MUET.join(', ')}. Dans le mot : ${DANS.join(', ')}.`,
        'Intrus : bonne et donner (on suivi de n : [ɔn]), pomme et homme (om suivi de m : [ɔm]), téléphone (on suivi de e : [ɔn]), monsieur (on se lit [ə], mot à part).',
        'Dix mots : ' + O.dixMots.join(', ') + ' ; CM2 : + ' + O.cm2Plus.join(', ') + ' ; élèves fragiles : les six premiers.',
      ],
      note: 'Précision pour la trace de demain : [ɔ̃] s\'écrit om devant b et p (tomber, ombre, compter) ; devant un deuxième m ou un n, et devant une voyelle, on n\'entend plus [ɔ̃] (pomme, bonne, téléphone). Ce n\'est donc pas exactement la règle « m devant m, b, p » de en / em (emmener). Le piège principal de la semaine : ils sont / ils ont / son.',
    },
    {
      h: '14h30-14h45', dom: 'Conjugaison', titre: 'bilan du présent : les verbes de la période dans le tableau de la classe',
      comp: 'Maîtriser la morphologie verbale écrite du présent (programmes 2025)',
      obj: 'Ranger douze verbes de la période dans les trois colonnes du tableau du présent (-e, -es, -e ; -ds, -ds, -d ; -s, -s, -t) à partir de je et il ; écrire le verbe au présent dans une phrase en s\'appuyant sur la colonne.',
      crit: ['chaque verbe est dans la bonne colonne, avec je et il justes', 'découvrir est rangé avec les verbes en -er (je découvre)', 'au pluriel, -ent est muet ; CM2 : le radical qui change est repéré (nous venons, ils viennent)'],
      mat: 'Fiche « Bilan du présent » ; tableau du présent de la classe (trois colonnes et colonne ⚠) ; liste des verbes du jour de la période',
      ref: 'Gourdet : la plus grande récurrence construit la règle ; tableau du présent de Pierre ; verbes du jour de la période 2',
      fiche: 'Tous',
      coop: 'Binômes : on se met d\'accord sur la colonne avant la mise en commun',
      phases: [
        ['Rangement', '6 min', 'Distribue la fiche. « Écris je et il pour chaque verbe, puis range-le dans sa colonne. »', 'Conjuguent, rangent'],
        ['Mise en commun', '5 min', 'Complète le tableau de la classe : -e, -es, -e (verbes en -er, et découvrir, ouvrir) ; -ds, -ds, -d (répondre, attendre : le d de l\'infinitif reste) ; -s, -s, -t (venir, dormir, partir, paraître : î devant t). « Et au pluriel ? » -ons, -ez, -ent pour tous.', 'Corrigent, justifient'],
        ['Entraînement', '4 min', 'Exercice 2 de la fiche ; CM2 : exercice 3. Suite mardi 15h45.', 'Écrivent, vérifient au tableau'],
      ],
      corrige: [
        'Ex. 1 : ' + ['e', 'd', 't'].map(c => `${COL[c]} : ${VERBES.filter(v => v[3] === c).map(v => `${v[0]} (${v[1]}, ${v[2]})`).join(' ; ')}`).join('. ') + '.',
        'Ex. 2 : ' + CONJ_EX2.map(e => `${e[0]} ${e[3]} ${e[2]}`).join(' '),
        'Ex. 3 (CM2) : ' + CONJ_EX3.map(e => `${e[0]} : ${e[1]}, ${e[2]}`).join(' ; ') + '. Venir change de radical (ven- / vienn-) ; paraître garde paraiss- ; partir garde part-.',
      ],
      note: 'Formes vérifiées avec le conjugueur de la classe (verbecc). Corpus : verbes du jour de la période ; les phrases sont écrites dans l\'univers du roman, sans citation. Feuille récapitulative des verbes de la période à coller vendredi.',
    },
    {
      h: '14h45-15h00', dom: 'EPS', titre: 'parcours athlétique : allure régulière avec obstacles',
      comp: 'Produire une performance optimale, mesurable à une échéance donnée : courir à allure régulière en franchissant des obstacles (programme d\'EPS cycle 3)',
      obj: 'Tenir son temps de tour cible (à 3 secondes près) sur un parcours avec trois haies basses, deux tours de suite.',
      crit: ['deux temps de tour à moins de 3 s du temps cible', 'les haies sont franchies sans s\'arrêter'],
      mat: 'Haies basses, plots, chronomètres, fiche de binôme du cycle ; pas de fiche',
      coop: 'Binômes coureur / observateur : l\'observateur annonce et note le temps de chaque tour, puis on échange',
      phases: [
        ['Échauffement', '3 min', 'Trottinement, montées de genoux, pas chassés.', 'S\'échauffent'],
        ['Parcours', '12 min', 'Chaque coureur annonce son temps cible (temps sans obstacle + 3 s) ; deux tours chronométrés, rôles inversés.', 'Courent, notent les écarts'],
      ],
      note: 'Si la météo ne le permet pas : activité calme en classe (étirements, jeu du miroir). Bilan de période du parcours vendredi.',
    },
    {
      h: '15h00-16h00', dom: 'Géographie', titre: 'comment se déplace-t-on en France ? (Moulins dans les réseaux de transport)',
      comp: 'Se repérer dans l\'espace : lire et utiliser des cartes ; comprendre un document ; raisonner, justifier (programme de géographie du cycle 3, thème de l\'organisation du territoire : axes de transport)',
      obj: 'Lire une carte des autoroutes et des lignes à grande vitesse ; constater que les grands axes partent de Paris (réseau en étoile) ; situer Moulins sur l\'A79 (la RCEA), la N7 et la ligne de train Paris-Clermont ; constater qu\'il n\'y a pas de ligne à grande vitesse dans l\'Allier.',
      crit: ['Paris, Lyon, Clermont-Ferrand et Moulins sont repérés', 'deux autoroutes et une LGV sont nommées avec les villes qu\'elles relient', 'trois moyens d\'aller de Moulins à Paris sont donnés', 'CM2 : l\'idée d\'un réseau en étoile est expliquée avec la carte'],
      mat: 'Fiche « Comment se déplace-t-on en France ? » ; carte des autoroutes et des LGV à projeter (Éduscol, « Se déplacer ») ; carte de l\'Allier ; carte de France murale ; enquête de la classe sur les déplacements (S12)',
      ref: 'Programme de géographie du cycle 3 ; Éduscol, ressource CM2 « Se déplacer » (https://eduscol.education.fr/document/16768/download, vérifié pour le planning) ; A79 « La Bourbonnaise », Montmarault-Digoin, mise en service le 4 novembre 2022 (vérifié le 13 décembre) ; étude de documents : prélever, mettre en relation',
      fiche: 'CM1 et CM2 (question 6 pour les CM2)',
      coop: 'Binômes pour la lecture de carte ; mise en commun en classe entière',
      phases: [
        ['Rappel', '5 min', 'Rappel de l\'enquête de la classe (S12) : « Comment venons-nous à l\'école ? » « Et pour aller loin, à Paris, à Lyon, à la mer ? » Écrit la question du jour.', 'Rappellent, proposent'],
        ['Document : la carte', '20 min', 'Projette la carte. « Que représentent les traits rouges ? les traits bleus ? » (lire la légende). Fait repérer Paris, Lyon, Clermont-Ferrand, Moulins (question 1). « D\'où partent les autoroutes ? Où vont les lignes à grande vitesse ? » (questions 2 et 3).', 'Lisent la légende, repèrent, répondent'],
        ['Moulins et l\'Allier', '15 min', 'Carte de l\'Allier : Moulins sur l\'A79 (l\'ancienne RCEA, la route Centre-Europe Atlantique, devenue autoroute en 2022, de Montmarault à Digoin) et sur la N7 ; la ligne de train Paris-Clermont passe par Moulins (train Intercités, pas de TGV). « Pour aller à Paris depuis Moulins, quels moyens ? » (question 4). « Y a-t-il une LGV dans l\'Allier ? » (question 5).', 'Repèrent, comparent les moyens'],
        ['Débat court', '12 min', 'CM2 (question 6) puis tous : « Pourquoi dit-on que Paris est au centre des réseaux ? Est-ce facile d\'aller de Moulins à Bordeaux ? à Lyon ? » Fait remarquer l\'axe est-ouest de l\'A79, qui traverse la France sans passer par Paris.', 'Argumentent avec la carte'],
        ['Bilan', '8 min', 'Réponse orale à la question du jour ; mots du jour : réseau, axe, autoroute, ligne à grande vitesse (LGV). Trace écrite et carte vendredi.', 'Formulent une réponse, notent les mots'],
      ],
      diff: [['Table d\'appui', 'carte simplifiée avec les quatre villes déjà placées ; questions 1 à 4'], ['CM2', 'question 6 : réseau en étoile et axe transversal']],
      corrige: [
        'Question 1 : Paris au nord du centre de la France ; Lyon à l\'est ; Clermont-Ferrand au centre, au sud de Moulins ; Moulins au centre, dans l\'Allier.',
        'Question 2 : les autoroutes partent presque toutes de Paris vers les grandes villes (par exemple Paris-Lyon, Paris-Bordeaux, Paris-Lille), selon la carte projetée. Question 3 : les LGV relient Paris aux grandes villes (Lyon, Marseille, Bordeaux, Lille, Strasbourg, Rennes), selon la carte.',
        'Question 4 : en voiture (par la N7 ou les autoroutes), en train (ligne Paris-Clermont, qui passe par Moulins), en car. Question 5 : non, aucune ligne à grande vitesse ne passe dans l\'Allier ; le train Paris-Clermont roule sur une ligne classique.',
        'Question 6 (CM2) : les grands axes partent de Paris comme les branches d\'une étoile : c\'est un réseau en étoile ; il est plus facile d\'aller de Moulins à Paris que de traverser la France d\'est en ouest ; l\'A79 (RCEA) est un axe transversal, de l\'Atlantique vers l\'est (Mâcon, puis la Suisse et l\'Allemagne).',
        'Trace (vendredi) : « La France est couverte de réseaux de transport : routes, autoroutes, voies ferrées, lignes à grande vitesse. Paris est au centre de ces réseaux. Certaines régions, comme l\'Allier, sont moins bien reliées : il n\'y a pas de ligne à grande vitesse, mais Moulins est sur l\'A79 et sur la ligne de train Paris-Clermont. »',
      ],
      note: 'Les réponses aux questions 2 et 3 dépendent de la carte projetée : la vérifier avant la séance. Ne pas donner de durées de trajet sans source (horaires SNCF à consulter si l\'on veut comparer le train et la voiture). Vendredi 15h00 : trace et carte.',
    },
  ],
  fiches: [
    {
      dom: "Production d'écrits", niv: 'Version aménagée', n1: true, titre: 'Ma phrase : « Elle sauta le pas. »', b: [
        { t: 'texte', x: '**Elle sauta le pas.**', fill: 'FFF2CC' },
        { t: 'consigne', n: 1, x: 'Je choisis le sens de ma phrase. Je coche.' },
        { t: 'p', x: ['☐  Elle se décide enfin à faire quelque chose qui lui faisait peur.', '☐  Elle saute vraiment : par-dessus un seuil, un ruisseau, un passage.'] },
        { t: 'consigne', n: 2, x: 'Je choisis un début.' },
        { t: 'p', x: ['☐  Depuis une semaine, elle n\'osait le dire à personne…', '☐  Devant elle, la crevasse était large et profonde…', '☐  Le soir du spectacle, elle attendait derrière le rideau…', '☐  J\'invente mon début.'] },
        { t: 'consigne', n: 3, x: 'Des mots pour m\'aider.' },
        { t: 'texte', x: 'hésiter · oser · avoir peur · se décider · enfin · le cœur battant · trembler · prendre son courage · d\'un bond · s\'élancer · le rocher · le ruisseau', fill: 'FFF8E7' },
        { t: 'consigne', n: 4, x: 'J\'écris mon histoire.' },
        { t: 'lignes', n: 6 },
      ],
    },
    {
      dom: 'Mathématiques', niv: 'CM1', titre: 'Au marché de Noël : les guirlandes', b: [
        { t: 'p', x: 'Au marché de Noël, chaque marchand écrit la longueur de ses guirlandes à sa façon.' },
        { t: 'table', center: true, head: GUIRL.map(x => x[0]), w: Array(GUIRL.length).fill(1275), h: 500, rows: [GUIRL.map(x => x[1])] },
        { t: 'consigne', n: 1, x: 'Écris chaque longueur des trois façons.' },
        { t: 'table', head: ['Guirlande', 'en m, avec une virgule', 'en m et cm', 'en cm'], w: [2100, 2700, 2700, 2700], h: 340, rows: GUIRL.map(x => [x[0], '', '', '']) },
        { t: 'consigne', n: 2, x: 'Range les guirlandes de la plus courte à la plus longue.' },
        { t: 'lignes', n: 2 },
        { t: 'consigne', n: 3, x: 'Pour décorer la porte de la classe, il faut une guirlande d\'au moins 1 m 40 cm. Lesquelles conviennent ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 4, x: 'Question du jour : 1 m 5 cm et 1,5 m : est-ce la même longueur ? Prouve-le.' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', x: 'Pour aller plus loin : une boule coûte 2 € 5 c, une autre coûte 2,50 €. Laquelle est la plus chère ? Prouve-le.' },
        { t: 'lignes', n: 1 },
      ],
    },
    {
      dom: 'Mathématiques', niv: 'CM2', titre: 'Au marché de Noël : guirlandes et colis', b: [
        { t: 'p', x: 'Les guirlandes : ' + GUIRL.map(x => `${x[0]} ${x[1]}`).join(' · ') + '.' },
        { t: 'consigne', n: 1, x: 'Pour la porte, il faut au moins 1 m 40 cm. Quelles guirlandes conviennent ?' },
        { t: 'lignes', n: 1 },
        { t: 'p', x: 'Les colis de Noël ont été pesés :' },
        { t: 'table', center: true, head: COLIS.map(x => x[0]), w: Array(COLIS.length).fill(1275), h: 380, rows: [COLIS.map(x => x[1])] },
        { t: 'consigne', n: 2, x: 'Écris chaque masse des trois façons.' },
        { t: 'table', head: ['Colis', 'en kg, avec une virgule', 'en kg et g', 'en g'], w: [1800, 2800, 2800, 2800], h: 270, rows: COLIS.map(x => [x[0], '', '', '']) },
        { t: 'consigne', n: 3, x: 'Range les colis du plus léger au plus lourd.' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 4, x: 'La poste fait payer plus cher les colis de plus de 1,2 kg. Lesquels coûteront plus cher ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 5, x: 'Question du jour : 1,025 kg et 1,25 kg : lequel est le plus lourd ? Prouve-le.' },
        { t: 'lignes', n: 1 },
      ],
    },
    carnet,
    {
      dom: 'Sciences', niv: 'Tous', titre: 'La lumière traverse-t-elle tous les objets ?', b: [
        { t: 'consigne', n: 1, x: 'Ce que je pense : pourquoi voit-on à travers une fenêtre et pas à travers un mur ?' },
        { t: 'lignes', n: 2 },
        { t: 'consigne', n: 2, x: 'Je prévois, puis je teste avec la lampe placée derrière l\'objet.' },
        { t: 'table', head: ['Objet', 'Je prévois : la lumière passe ?', 'Ce que je vois pendant le test', 'Transparent, translucide ou opaque ?'], w: [2700, 2200, 3000, 2300], h: 480, rows: OBJETS.map(o => [o[0], 'oui  ·  non', '', '']) },
        { t: 'consigne', n: 3, x: 'Je complète avec nos critères.' },
        { t: 'p', x: ['Un objet **transparent** : …………………………………………………………………………', 'Un objet **translucide** : …………………………………………………………………………', 'Un objet **opaque** : ……………………………………………………………………………'] },
        { t: 'consigne', n: 4, x: 'CM2 : d\'où vient l\'énergie qui fait briller la lampe ? Que devient-elle ?' },
        { t: 'lignes', n: 1 },
      ],
    },
    {
      dom: 'Orthographe', niv: 'Groupe', titre: `Le grand corpus on / om : ${ETIQ.length} mots à découper`, b: [
        { t: 'table', center: true, big: true, w: [2550, 2550, 2550, 2550], h: 480, rows: (() => { const r = []; for (let i = 0; i < ETIQ.length; i += 4) r.push([...ETIQ.slice(i, i + 4), '', '', ''].slice(0, 4)); return r; })() },
      ],
    },
    {
      dom: 'Orthographe', niv: 'Groupe', titre: 'Notre classement : on ou om ?', b: [
        { t: 'consigne', n: 1, x: 'Classez les mots : on ou om ? Puis, dans chaque groupe : où est le son dans le mot ?' },
        { t: 'table', head: ['', 'À la fin du mot', 'À la fin, avec une lettre muette', 'Dans le mot'], w: [1200, 3000, 3000, 3000], h: 1900, rows: [['on', '', '', ''], ['om', '', '', '']] },
        { t: 'consigne', n: 2, x: 'Regardez les mots en om : quelle lettre vient juste après le m ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 3, x: 'Six mots ne vont avec aucun autre. Écrivez-les et dites pourquoi.' },
        { t: 'lignes', n: 3 },
        { t: 'consigne', n: 4, x: 'Un mot en om est à la fin du mot : lequel ?' },
        { t: 'lignes', n: 1 },
      ],
    },
    {
      dom: 'Conjugaison', niv: 'Tous', titre: 'Bilan du présent : les verbes de la période', b: [
        { t: 'consigne', n: 1, x: 'Écris le verbe avec je et avec il au présent, puis coche sa colonne dans notre tableau.' },
        { t: 'table', head: ['Verbe', 'je …', 'il …', '-e, -es, -e', '-ds, -ds, -d', '-s, -s, -t'], w: [1700, 2200, 2200, 1350, 1350, 1400], h: 380, rows: VERBES.map(v => [v[0], '', '', '☐', '☐', '☐']) },
        { t: 'consigne', n: 2, x: 'Écris le verbe au présent.' },
        { t: 'calc', cols: 2, x: CONJ_EX2.map(e => `${e[0]} (${e[1]}) ……………… ${e[2]}`) },
        { t: 'consigne', n: 3, x: 'CM2 : conjugue avec nous et avec ils. Quel verbe change de radical ?' },
        { t: 'table', head: ['Verbe', 'nous …', 'ils …'], w: [2400, 3900, 3900], h: 380, rows: CONJ_EX3.map(e => [e[0], '', '']) },
        { t: 'lignes', n: 1 },
      ],
    },
    {
      dom: 'Géographie', niv: 'CM1 et CM2', titre: 'Comment se déplace-t-on en France ?', b: [
        { t: 'consigne', x: 'Document : la carte des autoroutes et des lignes à grande vitesse (projetée au tableau).' },
        { t: 'consigne', n: 1, x: 'Je repère sur la carte, et j\'écris où se trouve chaque ville (nord, sud, est, ouest, centre).' },
        { t: 'table', head: ['Paris', 'Lyon', 'Clermont-Ferrand', 'Moulins'], w: [2550, 2550, 2550, 2550], h: 560, rows: [['', '', '', '']] },
        { t: 'consigne', n: 2, x: 'D\'où partent la plupart des autoroutes ? Nomme deux autoroutes et les villes qu\'elles relient.' },
        { t: 'lignes', n: 2 },
        { t: 'consigne', n: 3, x: 'Nomme deux villes reliées à Paris par une ligne à grande vitesse (LGV).' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 4, x: 'Pour aller de Moulins à Paris, quels moyens de transport peut-on prendre ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 5, x: 'Y a-t-il une ligne à grande vitesse dans l\'Allier ? Quelle autoroute passe près de Moulins ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 6, x: 'CM2 : pourquoi dit-on que le réseau français est « en étoile » ? L\'A79 suit-elle cette étoile ? Explique.' },
        { t: 'lignes', n: 2 },
        { t: 'texte', x: 'Mots du jour : un réseau · un axe · une autoroute · une ligne à grande vitesse (LGV)', fill: 'FFF8E7' },
      ],
    },
  ],
  // pour verif_lundi.py
  _verif: { GUIRL, COLIS, PORTE, SEUIL, PORTE_OK, CHER, OM, ON, FIN, MUET, DANS, ETIQ, VERBES, CONJ_EX2, CONJ_EX3, OBJETS, REMEMO, cmVals: GUIRL.map(x => cm(x[1])), gVals: COLIS.map(x => g(x[1])) },
};
