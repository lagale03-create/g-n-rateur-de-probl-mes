// Jeudi 10 décembre 2026 (P2 S6, S13). Écrit le mercredi 9 décembre au soir (tâche planifiée), d'après le planning de la semaine,
// le cadrage validé du 12 novembre (rev. 32), la progression de géométrie (P2 S6 : déplacements codés) et les jeudis modèles (p2s5/jeudi.js).
// Figures : src/p2s6/figures_jeudi.py. Vérifications : src/p2s6/verif_jeudi.py.
const fs = require('fs');
const path = require('path');
const { IMG, verbeDuJour, TREMBLER, PHRASES, chasse } = require('./commun');
const O = require('./ortho');

const PHRASE = PHRASES.Jeudi; // « Pendant longtemps, le vent a fait trembler les volets. »
const GEN = path.join(__dirname, '..', '..', 'gen', 'p2s6', 'cm2');
const proc = niv => JSON.parse(fs.readFileSync(path.join(GEN, `proc_Jeudi_${niv}.json`), 'utf8'));
const P1 = proc('CM1'), P2 = proc('CM2');
const enon = l => l.map((x, i) => `${i + 1}) ${x.q}`).join(' · ');
const rep = l => l.map((x, i) => `${i + 1}) ${x.r}`).join(' – ');

// Mise à l'épreuve de la trace (mardi) : 16 mots nouveaux [mot, graphie, partie de la trace qui aide]
const EPREUVE = [
  ['emballer', 'em', 'em- au début, devant b'],
  ['rassembler', 'em', 'em devant b (au milieu aussi)'],
  ['un exemple', 'em', 'em devant p'],
  ['emménager', 'em', 'em- au début, devant m'],
  ['encourager', 'en', 'en- au début'],
  ['endormir', 'en', 'en- au début'],
  ['l\'envie', 'en', 'en- au début'],
  ['le commencement', 'en et en', 'on l\'entend deux fois : au milieu et dans -ment'],
  ['le bâtiment', 'en', '-ment à la fin ; t muet'],
  ['rapidement', 'en', '-ment à la fin ; t muet'],
  ['l\'absence', 'en', '-ence à la fin'],
  ['la différence', 'en', '-ence à la fin'],
  ['le torrent', 'en', '-ent à la fin d\'un nom ; t muet (torrentiel)'],
  ['ils montent', 'aucun [ɑ̃]', '⚠ -ent muet : verbe au pluriel'],
  ['un lycéen', 'aucun [ɑ̃]', '⚠ en fait [ɛ̃], comme dans bien'],
  ['une antenne', 'an', '⚠ piège double : an au début fait [ɑ̃] ; en suivi de n ne le fait pas'],
];

// ---------- Géométrie : l'île quadrillée (ile.json) ; programmes simulés par verif_jeudi.py ----------
const insec = s => s.replace(/ /g, '\u00a0'); // programme non coupé en fin de ligne
const PROG = {
  cm1: { lecture: ['A1', '↑ ↑ → → ↑ ↑', 'Phare'], ecriture: ['Phare', '→ → → ↓ ↓', 'Puits'], erreur: ['Puits', '↓ ↓ → →', 'Cabane', '→ → ↓ ↓'], retour: ['Phare', '↓ ↓ ← ← ↓ ↓', 'Port'] },
  cm2: { lecture: ['A1', 'haut', 'A A D A A G A A', 'Phare', 'haut'], ecriture: ['Phare', 'haut', 'D A A A D A A', 'Puits', 'bas'], erreur: ['Puits', 'bas', 'D A A G A A', 'Cabane', 'G A A D A A'], carre: ['A1', 'haut', 'A A D'] },
};

// ---------- Anglais : trois cadeaux (inventés) ; comparatifs vérifiés par le programme ----------
const CADEAUX = [['red', 40, 1], ['blue', 25, 3], ['green', 15, 2]]; // [couleur, taille en cm, masse en kg]
const COMPAR = [['red', 'big', 'blue'], ['green', 'small', 'blue'], ['blue', 'heavy', 'red'], ['red', 'light', 'green'], ['green', 'heavy', 'red']];
const COMP = { big: 'bigger', small: 'smaller', heavy: 'heavier', light: 'lighter' };
const ITEMS = ['snow', 'hot chocolate', 'gingerbread', 'winter songs', 'snowball fights', 'presents'];

// ---------- EMC : la laïcité ----------
const CAS = [
  ['A', 'Dans la cour, un élève dit à un autre : « Si tu ne crois pas comme moi, tu ne joues pas avec nous. »', 'Non', 'C\'est une pression sur un camarade : chacun est libre de croire ou de ne pas croire (article 3). On ne peut forcer personne.'],
  ['B', 'En histoire, la maîtresse explique ce que croient les chrétiens, les juifs et les musulmans, sans dire ce qu\'elle croit, elle.', 'Oui', 'Connaître les religions fait partie de la culture commune (article 7) ; l\'enseignante reste neutre (article 11).'],
  ['C', 'Un maître vient en classe avec un grand badge : « Votez pour mon parti ! »', 'Non', 'Les personnels de l\'école ont un devoir de stricte neutralité (article 11) ; dans sa vie privée, il a le droit d\'avoir ses idées.'],
  ['D', 'Un élève dit : « Je n\'apprendrai pas la leçon sur l\'origine de la Terre, ma religion dit autre chose. »', 'Non', 'Il reste libre de croire ce qu\'il veut, mais les enseignements sont laïques (article 12) : on apprend la leçon comme tout le monde.'],
];

module.exports = {
  jour: 'Jeudi', date: '10 décembre', num: '03',
  lead: 'Journée de mise à l\'épreuve et de fabrication : la trace en / em face à seize mots nouveaux, le jeu électrique construit et testé. Phrase inductrice « Tout bascula. », déplacements codés sur l\'île quadrillée (CM1 : flèches ; CM2 : robot et quarts de tour), fluence sur le chapitre 20, goûts et comparatifs en anglais, canon et chant de fin d\'année, laïcité (journée du 9 décembre) le jour anniversaire de la Déclaration universelle des droits de l\'homme (10 décembre 1948).',
  externes: [
    ['Lecture', 'Lucy Lost, chapitre 20 : passage de fluence à choisir dans les textes adaptés (Lucy-Lost/1_Textes_adaptes/20_Lucy-Lost_chapitre.docx, ●, ●●, ●●●), environ 150 mots, le même passage dans chaque version', 'En attente : texte non disponible ici'],
    ['Sciences', 'Fiche « Notre jeu électrique » de lundi (schéma et cahier des charges du groupe)', 'déjà distribuée'],
    ['EMC', 'Charte de la laïcité à l\'École (affiche officielle, 15 articles)', 'à afficher'],
    ['Éducation musicale', 'Partition et enregistrement du canon de la période ; chant de fin d\'année', 'à fournir'],
  ],
  seances: [
    {
      ...verbeDuJour(TREMBLER, PHRASE,
        'Fait lire « a fait trembler » : le verbe conjugué est « faire » (a fait) ; trembler, derrière lui, reste à l\'infinitif (test : « a fait tomber / a fait partir »). Colonne -er du présent : je tremble, ils tremblent (-ent muet : le piège de la semaine). em devant b à toutes les formes. Futur : je tremblerai (on prononce le e). Passé composé : « elle a tremblé », avoir bloque l\'accord. Passé simple : il trembla, ils tremblèrent.'),
      mat: 'Ardoises (support du jeudi) ; tableau du présent de la classe (colonne -er) ; affiche « avoir bloque, être laisse passer »',
      coop: 'On compare son ardoise avec son voisin avant la correction',
    },
    {
      h: '8h40-8h55', dom: 'Dictée réflexive', titre: 'le son [ɑ̃] en, em (3/4) : mettre la trace à l\'épreuve',
      comp: 'Orthographe lexicale : correspondances phonème-graphèmes, régularités de position ; écrire sans erreur les mots fréquents (programmes 2025, Éduscol)',
      obj: 'Écrire la phrase du jour et les dix mots en s\'appuyant sur la trace de mardi ; justifier chaque [ɑ̃] de la phrase (pendant, longtemps, vent, trembler) ; éprouver la trace sur seize mots nouveaux et l\'ajuster.',
      crit: ['pendant (en puis an), longtemps, vent, trembler : graphie justifiée par la trace ou par la mémoire', 'trembler en -er : infinitif après « a fait »', '8 dix mots justes sur 10 (CM2 : 10 sur 12 ; élèves fragiles : 5 sur 6)', '12 mots nouveaux sur 16 avec la bonne graphie et la bonne raison'],
      mat: 'Cahier d\'essai ; trace de mardi (fiche « Le son [ɑ̃] en, em : des constats à la règle »), retournée pendant la dictée ; fiche « en, em : ma trace résiste-t-elle ? » ; affiche des dix mots retournée',
      ref: 'Démarche inductive (Brissaud et Cogis) : la règle construite est éprouvée sur des mots nouveaux, puis ajustée ; Éduscol (dix mots dictés le jeudi)',
      fiche: 'Tous',
      coop: 'Binômes : on compare et on dit quelle partie de la trace a aidé, avant la mise en commun',
      phases: [
        ['Dictée', '5 min', `Dicte la phrase : « ${PHRASE} », puis les dix mots : ${O.dixMots.join(', ')}. CM2 : ${O.cm2Plus.join(', ')}. Élèves fragiles (table d'appui) : les six premiers mots.`, 'Écrivent seuls, trace retournée'],
        ['Binômes', '2 min', '« Comparez. Combien de fois entend-on [ɑ̃] dans la phrase ? Quelle partie de la trace justifie chaque graphie ? Pourquoi trembler finit-il par -er ? »', 'Comparent, justifient'],
        ['Mise à l\'épreuve', '5 min', 'Distribue la fiche : 16 mots nouveaux. « Attention : dans deux mots, en ne fait pas [ɑ̃]. » Repère qui hésite sur ils montent, un lycéen, une antenne.', 'Écrivent la graphie et la partie de la trace'],
        ['Ajustement', '3 min', 'Fait émerger : m devant m, b, p résiste partout ; -ment et -ence résistent ; le verbe au pluriel et les mots comme lycéen restent à surveiller. Ajoute à la trace : « Pendant s\'écrit en puis an : je mémorise. »', 'Complètent la trace'],
      ],
      diff: [['Table d\'appui', 'six mots dictés ; mise à l\'épreuve sur les mots 1 à 8, trace sous les yeux'], ['CM2', 'pourquoi écrit-on rapidement mais évidemment (qu\'on prononce [amɑ̃]) ? Famille : évident → évidemment, em y fait [a] comme dans femme']],
      corrige: [
        `${PHRASE} On entend [ɑ̃] cinq fois : pendant (en, an), longtemps (em devant p), vent (-ent d'un nom), trembler (em devant b). « longtemps » : ps muets ; trembler : infinitif après « a fait » ; volets : pluriel (les).`,
        `Dix mots : ${O.dixMots.join(', ')} ; CM2 : ${O.cm2Plus.join(', ')}.`,
        ...EPREUVE.map(([m, g, r], i) => `${i + 1}. ${m} : ${g} (${r}).`),
      ],
      note: 'Les seize mots ne figurent ni dans le corpus de lundi ni dans les dix mots (contrôlé par programme). Vendredi 13h30 : dictée des dix mots (4/4).',
    },
    {
      garder: true, h: '8h55-9h10', dom: 'Calcul mental', titre: 'furet de 0,1 en 0,1 et de 0,25 en 0,25 ; ardoise ; flash décimaux',
      comp: 'Calculer mentalement : faits numériques, connaissances de numération, procédures à automatiser (programmes 2025)',
      obj: 'Compter de 0,1 en 0,1 (CM1) et de 0,25 en 0,25 (CM2) en passant l\'unité sans erreur ; automatiser × 10 et : 10 et les égalités 1/2 = 0,5, 1/4 = 0,25 ; comparer vite deux décimaux.',
      crit: ['après 2,9 on dit 3, pas « 2,10 »', '9 réponses justes sur 12', 'comparaison justifiée par le rang (dixièmes, puis centièmes)'],
      mat: 'Ardoises ; tableau de numération et droite graduée de 3 à 4 affichés ; pas de fiche',
      ref: 'Butlen et Pézard (automatisation après le calcul réfléchi de lundi) ; Roditi (règles d\'action erronées sur les décimaux)',
      coop: 'On compare son ardoise avec son voisin avant de la lever',
      phases: [
        ['Furet', '5 min', 'CM1 : de 0,1 en 0,1 à partir de 2,7 jusqu\'à 3,4, puis à rebours. CM2 : de 0,25 en 0,25 à partir de 2 jusqu\'à 4, puis à rebours. Au passage de l\'unité : « 2,9 et encore 1 dixième : 10 dixièmes, c\'est une unité. »', 'Enchaînent à tour de rôle'],
        ['Ardoise', '6 min', 'Dicte les 12 calculs de chaque niveau (voir le corrigé), en alternant CM1 et CM2.', 'Écrivent, lèvent l\'ardoise'],
        ['Flash', '4 min', 'Affiche deux nombres, on écrit le plus grand : CM1 3,4 / 3,09 ; 2,5 / 2,45 ; 0,8 / 0,75. CM2 1,3 / 1,28 ; 0,405 / 0,45 ; 2,09 / 2,1.', 'Ardoise levée, une justification par paire'],
      ],
      diff: [['Table d\'appui', 'droite graduée et tableau de numération sous les yeux'], ['Pour aller plus loin', 'furet de 0,05 en 0,05 à partir de 0,9']],
      corrige: ['Furet CM1 : 2,7 ; 2,8 ; 2,9 ; 3 ; 3,1 ; 3,2 ; 3,3 ; 3,4. Furet CM2 : 2 ; 2,25 ; 2,5 ; 2,75 ; 3 ; 3,25 ; 3,5 ; 3,75 ; 4. Plus loin : 0,9 ; 0,95 ; 1 ; 1,05 ; 1,1.', `CM1 : ${enon(P1)}.`, `Réponses CM1 : ${rep(P1)}.`, `CM2 : ${enon(P2)}.`, `Réponses CM2 : ${rep(P2)}.`, 'Flash, le plus grand : CM1 3,4 ; 2,5 ; 0,8. CM2 1,3 ; 0,45 ; 2,1.'],
    },
    {
      h: '9h10-9h55', dom: "Production d'écrits", titre: '« Tout bascula. »',
      comp: 'Produire des écrits en s\'appropriant les différentes dimensions de l\'activité d\'écriture (programmes 2025)',
      obj: 'Choisir un sens de « basculer » (sens propre : quelque chose se renverse ; sens figuré : en un instant, toute une vie change), le tenir dans tout le récit et faire sentir l\'avant et l\'après.',
      crit: ['la phrase est intégrée à l\'endroit choisi', 'le lecteur sait comment c\'était avant et ce qui a changé après', 'une émotion est montrée par le corps, les gestes ou les sens, sans dialogue'],
      mat: 'Carte d\'écrivain (support de la classe) ; version aménagée imprimée ; cahier de l\'écrivain ; dictionnaire',
      ref: 'Kervyn (écriture longue, réécriture différée, 4 points annotés) ; film mental (Cèbe et Goigoux) ; compétence « phrases inductrices », période 2 : polysémie, sens propre et sens figuré',
      fiche: 'Version aménagée seulement',
      coop: 'Pitch en binôme : le camarade redit l\'avant et l\'après ; table d\'appui (dictée à l\'adulte pour qui la demande)',
      phases: [
        ['Découverte orale', '8 min', 'Écrit « Tout bascula. » « Que peut-il se passer ? » Sens propre : une étagère, une barque, une charrette se renverse. Sens figuré : une lettre, une rencontre, un mot, une découverte change tout. « Tout » : qu\'est-ce que c\'est, tout ? Fait imaginer aussi un basculement heureux. Deux cartes au tableau.', 'Proposent, classent'],
        ['Carte d\'écrivain', '7 min', '« Choisis ton sens. Qui est là ? Comment est sa vie juste avant ? Quel est le petit détail qui fait tout basculer ? Où est la caméra : tout près du détail, ou très loin ? Que ressent-il après : peur, joie, surprise, soulagement ? »', 'Remplissent la carte : sens, personnage, avant, détail, après, émotion'],
        ['Pitch', '5 min', 'Fait raconter trois pitchs ; relance « Pourquoi ce moment change-t-il tout pour lui ? ».', 'Racontent en trois phrases : avant, bascule, après'],
        ['Écriture', '20 min', 'Circule ; tient la table d\'appui (dictée à l\'adulte).', 'Écrivent dans le cahier de l\'écrivain'],
        ['Clôture', '5 min', 'Ramasse pour annoter (4 points au plus) ; la réécriture de vendredi porte sur le texte de lundi (« Il resta de glace. »).', 'Relisent : ma phrase est-elle dedans ? voit-on ce qui a changé ?'],
      ],
      diff: [['Version aménagée', 'amorces, banque de mots, longueur réduite (au choix)'], ['Défi (ouvert à tous)', 'jouer sur les deux sens : un objet se renverse, et une vie change en même temps']],
      corrige: ['Pistes : un serveur empile une assiette de trop (sens propre, surprise et rire) ; une barque prend une vague par le travers (sens propre, peur) ; une fillette trouve au grenier une photo qui porte son propre nom (sens figuré, surprise) ; un remplaçant marque le but que personne n\'attendait (sens figuré, joie).', 'Mots utiles : pencher, vaciller, glisser, se renverser, le déséquilibre ; soudain, en une seconde, jusque-là, désormais, plus rien n\'était pareil.', 'Relances : « Quel est le tout petit détail ? Qui s\'en aperçoit le premier ? Que fait son corps ? »'],
      eval: 'Phrase intégrée, sens tenu, avant et après lisibles ; longueur comparée à la production de lundi.',
      note: 'La phrase appelle facilement l\'accident ou le deuil : proposer très tôt des basculements heureux ou drôles, et accueillir sans forcer un texte personnel. Écho possible avec Lucy Lost (le naufrage) : ne pas l\'imposer.',
    },
    { h: '9h55-10h15', dom: 'Problème du jour' },
    {
      h: '10h30-11h10', dom: 'Géométrie', titre: 'coder et décoder un déplacement sur quadrillage (CM2 : robot et quarts de tour)',
      comp: 'Se repérer et se déplacer dans l\'espace ; coder, décoder et corriger un programme de déplacement (programmes 2025, espace et géométrie, pensée informatique)',
      obj: 'Exécuter, écrire et corriger un programme de déplacement sur quadrillage : CM1 avec des flèches (sens de la feuille) ; CM2 avec « avancer » et « tourner d\'un quart de tour (90°) » (sens du robot).',
      crit: ['le programme mène à la bonne case sans passer par un rocher', 'une flèche (ou un A) = une case ; on ne compte pas la case de départ', 'CM2 : « tourner » ne change pas de case ; droite et gauche sont celles du robot', 'l\'erreur d\'un programme est trouvée et corrigée'],
      mat: 'Quadrillage au sol (ruban de masquage, 4 × 4 cases au moins, salle polyvalente ou cour) ou grand quadrillage au tableau ; cartes ↑ ↓ ← → et cartes A, D, G ; fiches CM1 et CM2 ; gomme-robot avec une flèche (CM2) ; robot de sol ou Scratch si disponible',
      ref: 'Progression de géométrie de la classe, P2 S6 ; Berthelot et Salin (micro-espace de la feuille et méso-espace où l\'on se déplace) ; code lié à la feuille / code lié à celui qui se déplace',
      fiche: 'CM1 et CM2',
      coop: 'Groupes de trois (programmeur, robot, contrôleur) mêlant CM1 et CM2 pour la recherche ; on échange les rôles',
      phases: [
        ['Flash', '3 min', 'Case C4 au tableau : « Comment la nommer sans la montrer ? » (lettre, puis chiffre). Rappel : l\'angle droit, c\'est un quart de tour, 90°.', 'Nomment des cases'],
        ['Recherche', '12 min', 'Sur le quadrillage au sol : « Écris un programme pour que ton camarade aille de la case départ à la case arrivée, en contournant un obstacle. Le robot ne réfléchit pas : il exécute. » Au 2e essai, le robot part tourné vers un autre côté : « Le même programme marche-t-il encore ? »', 'Écrivent, exécutent, contrôlent, corrigent'],
        ['Mise en commun', '10 min', 'Compare deux programmes. « tourne à droite » : la droite de qui ? Distingue deux codes : les flèches (↑ = vers le haut de la feuille, quel que soit le regard) et le robot (avancer, quart de tour : tout dépend de son regard). Erreurs à traiter : compter la case de départ ; avancer en tournant ; confondre sa droite et celle du robot.', 'Expliquent, rejouent avec leur corps ou la gomme-robot'],
        ['Institutionnaliser', '5 min', 'Écrit la trace.', 'Copient'],
        ['Entraînement', '10 min', 'Fiche CM1 (flèches) ; fiche CM2 (robot). Table d\'appui : la gomme avance sur la carte.', 'Cherchent seuls, vérifient en faisant exécuter par le voisin'],
      ],
      diff: [['Table d\'appui', 'pion ou gomme sur la carte, exercices 1 et 2'], ['CM2 en difficulté', 'faire pivoter la fiche pour que le robot regarde toujours devant l\'élève'], ['Pour aller plus loin', 'CM1 : le programme du retour ; CM2 : la boucle « répète 4 fois »']],
      trace: ['Un programme de déplacement est une suite d\'instructions, exécutées dans l\'ordre, à partir d\'une case de départ.', 'Avec des flèches, une flèche = une case ; → va toujours vers la droite de la feuille.', 'CM2 : avec un robot, « avancer » fait changer de case ; « tourner d\'un quart de tour (90°) » change sa direction, pas sa case. La droite et la gauche sont celles du robot.'],
      corrige: [
        `CM1. Ex. 1 : on arrive au phare (C5). Ex. 2 : du phare au puits, 5 flèches au minimum ; par exemple ${PROG.cm1.ecriture[1]} (autre chemin : ↓ ↓ → → →). Ex. 3 : le programme de Tom passe sur le rocher F2 ; correction : ${PROG.cm1.erreur[3]}. Ex. 4 : ${PROG.cm1.retour[1]} (on lit le programme à l'envers et on inverse chaque flèche).`,
        `CM2. Ex. 1 : on arrive au phare (C5), le robot regarde vers le haut. Ex. 2 : par exemple ${PROG.cm2.ecriture[2]} (le robot arrive au puits en regardant vers le bas). Ex. 3 : au puits, le robot regarde vers le bas : sa droite est à gauche de la feuille, il part du mauvais côté ; correction : ${PROG.cm2.erreur[4]}. Ex. 4 : le robot dessine un carré de 2 cases de côté et revient au port ; 4 quarts de tour font 360°, un tour complet.`,
        'D\'autres programmes sont justes : on valide en les faisant exécuter.',
      ],
      note: 'Trois niveaux d\'espace : le sol, le tableau, la feuille. Si le sol n\'est pas disponible, dessiner le quadrillage au tableau et garder la phase « robot vivant » dans l\'allée. Lien avec P5 : programmation (Scratch). Séance suivante (P2 S7) : bilan et tracés en grand dans la cour.',
    },
    {
      h: '11h10-11h30', dom: 'Lecture', titre: 'fluence sur un passage du chapitre 20',
      comp: 'Lire avec fluidité (vitesse, précision, expressivité) un texte déjà compris',
      obj: 'Améliorer sa vitesse, sa précision et son phrasé sur un passage du chapitre 20 déjà compris lundi ; marquer les groupes de souffle et le mettre en voix.',
      crit: ['score de la meilleure des deux lectures reporté sur le graphique', 'repères : 110 mots par minute en CM1, 120 en CM2', 'les pauses suivent la ponctuation'],
      mat: 'Passage du chapitre 20 dans le texte adapté de chaque niveau (●, ●●, ●●●), environ 150 mots, mots comptés dans la marge ; chronomètres ; graphique de fluence ; carnet de chasse',
      ref: 'Lectures répétées en binômes (Cnesco 2016 ; Giasson) ; cadrage : semaine « à la maison », 20 min de fluence',
      fiche: 'Pas de fiche : passage du texte adapté (dossier de Pierre) et graphique de fluence de la classe',
      coop: 'Binômes mêlant les niveaux de lecture : l\'un lit, l\'autre compte les mots justes et donne un conseil',
      phases: [
        ['Chasse au mot', '2 min', chasse('Jeudi'), 'Cherchent dans le chapitre 20, notent le mot, la page et leurs critères'],
        ['Lecture modèle', '3 min', 'Lit le passage ; fait placer au crayon une barre / aux pauses courtes, // aux pauses longues.', 'Écoutent, annotent'],
        ['Fluence', '11 min', 'Deux lectures d\'une minute par élève, conseil du binôme entre les deux. Écoute trois lecteurs fragiles (version ●).', 'Lisent, comptent, reportent le meilleur score'],
        ['Mise en voix', '4 min', 'Trois volontaires, une intention chacun : inquiet, émerveillé, pressé. « Qu\'est-ce qui change dans la voix ? »', 'Lisent, commentent'],
      ],
      diff: [['Lecteurs fragiles', 'version ●, passage plus court (environ 80 mots), lecture en écho avant la première minute'], ['Lecteurs à l\'aise', 'version ●●●, viser le phrasé plutôt que la vitesse']],
      corrige: ['Pas de corrigé : passage à choisir dans le dossier.', 'Chasse au mot, à valider dans le livre. CM1 : l\'adjectif est juste avant son nom (« le grand rocher », relevé du chapitre 20). CM2 : un nom pluriel en -x ou en -z, ou sans marque nouvelle, par exemple (chevaux, bateaux, yeux, nez) ; « les bras » se termine déjà par -s, il ne convient pas.'],
      note: 'En attente : le passage de fluence (texte non disponible ici) ; éviter la fin du chapitre (« Wasser. Gut. »), réservée aux activités de vendredi. Rappeler la lecture à la maison : chapitres 21 à 24 pour lundi 14 (audio et résumé illustré pour les élèves fragiles).',
    },
    {
      h: '11h30-12h00', dom: 'Anglais', titre: 'I like / I don\'t like, my, his, her en binômes ; CM2 : comparatifs ; notebook',
      comp: 'Réagir et dialoguer ; écrire un court message (CECRL A1) ; programme de langues vivantes, cours moyen',
      obj: 'Poser « Do you like…? », répondre, puis présenter les goûts de son camarade avec his / her et likes / doesn\'t like ; CM2 : comparer avec -er than et relier deux idées avec but.',
      crit: ['deux questions posées et deux réponses complètes (Yes, I do. / No, I don\'t.)', 'his / her choisi selon le camarade ; le s de likes est écrit', 'CM2 : quatre comparatifs justes sur cinq'],
      mat: 'Flashcards de l\'hiver et de Noël (lundi) ; fiche « My English notebook · week 6 » ; pas d\'album aujourd\'hui (Stick Man terminé mardi)',
      ref: 'Cadrage du jeudi : pratique guidée en binômes, écrit court (CM1 copie sur modèle, CM2 connecteurs) ; étape vers la tâche finale de P2, l\'interview d\'un camarade',
      fiche: 'Tous (exercices 1 et 2 ; CM1 exercice 3 ; CM2 exercice 4)',
      coop: 'Binômes CM1-CM2 : on s\'interroge à tour de rôle, sans montrer sa fiche',
      phases: [
        ['Rituel', '3 min', '« What day is it today? What\'s the date? » (Thursday, the tenth of December : th trois fois !)', 'Répondent'],
        ['Modèle', '5 min', 'Réactive snow, hot chocolate, gingerbread, presents (images). Modélise avec un élève : « Do you like snow? — Yes, I do. / No, I don\'t. »', 'Répètent, interrogent l\'enseignant'],
        ['Binômes', '9 min', 'Exercice 1 : chacun remplit sa colonne, puis interroge l\'autre. Circule, corrige la prononciation de th et du s.', 'Interrogent, cochent'],
        ['Notebook', '13 min', 'Exercice 2 d\'après le modèle : « His name is… He likes… He doesn\'t like… ». CM1 : exercice 3. CM2 : exercice 4 (les trois cadeaux).', 'Écrivent, se relisent à deux'],
      ],
      diff: [['Table d\'appui', 'exercice 2 : deux phrases à compléter, flashcards sous les yeux'], ['CM2', '⚠ big → bigger (g doublé) ; heavy → heavier (y → i)']],
      corrige: [
        'Ex. 1 et 2 : réponses personnelles. Vérifier : he → his, she → her ; likes avec s ; doesn\'t like sans s.',
        'Ex. 3 (CM1) : 1 my ; 2 his ; 3 her ; 4 his ; 5 her.',
        'Ex. 4 (CM2) : ' + COMPAR.map(([a, adj, b], i) => `${i + 1} The ${a} present is ${COMP[adj]} than the ${b} present`).join(' ; ') + '. Phrase avec but, exemple : The red present is bigger than the blue present but it is lighter.',
      ],
      note: 'Les mots choisis sont surtout des mots d\'hiver : tous les élèves peuvent répondre, qu\'ils fêtent Noël ou non. Vendredi : répéter les questions de l\'interview.',
    },
    {
      h: '13h30-14h45', dom: 'Sciences', titre: 'le jeu électrique : construire, tester, réparer',
      comp: 'Matière, énergie : circuit électrique, conducteurs et isolants ; concevoir, réaliser et tester un objet technique ; règles de sécurité (nouveau programme CM1 ; CM2 : circuit électrique et énergie)',
      obj: 'Construire le jeu de questions-réponses du groupe d\'après son cahier des charges, schématiser le circuit caché, le tester méthodiquement et réparer une panne en raisonnant sur le circuit.',
      crit: ['la lampe s\'allume pour chaque bonne réponse et jamais pour une mauvaise', 'les 16 essais sont notés dans le tableau de test', 'une panne (ou un risque de panne) est expliquée avec « circuit ouvert », « conducteur » ou « isolant »', 'le groupe dit pourquoi on ne branche jamais le jeu sur une prise'],
      mat: 'Par groupe : pile 4,5 V, lampe et douille, 3 fils à pinces crocodiles, 8 attaches parisiennes en métal nu (CM2 : 12), bandes de papier aluminium, ruban adhésif, carton A4, ciseaux ; fiche de lundi ; fiche « Notre jeu électrique : construire et tester » ; piles et lampes de rechange',
      ref: 'La main à la pâte, « Construisons un jeu électrique » (https://fondation-lamap.org/sites/default/files/sequence_pdf/construisons-un-jeu-electrique.pdf, lien vérifié pour le planning le 6 décembre) ; démarche de projet : cahier des charges, réalisation, test, amélioration',
      fiche: 'Tous (fiche de lundi + fiche du jour)',
      coop: 'Groupes hétérogènes de quatre : monteur, testeur, secrétaire, porte-parole ; on change de rôle avant les tests',
      phases: [
        ['Rappel et sécurité', '8 min', 'Fait relire le cahier des charges de lundi et le texte de mardi. Règles : pile seulement, jamais de prise ; on ne relie jamais directement les deux bornes de la pile ; on débranche la pile pour ranger.', 'Relisent, se répartissent les rôles'],
        ['Schéma', '10 min', 'Question 1 de la fiche : « Reliez chaque question à sa bonne réponse, derrière la carte. Les liaisons qui se croisent doivent être isolées. »', 'Placent les réponses dans le désordre, tracent les liaisons'],
        ['Construction', '27 min', 'Ordre conseillé : 1. écrire questions et réponses ; 2. percer et poser les attaches ; 3. au dos, relier par une bande d\'aluminium bien serrée sous les ailettes ; 4. recouvrir chaque bande de ruban adhésif avant de poser la suivante ; 5. monter pile, lampe et deux fils libres. « Vérifiez d\'abord votre testeur : les deux fils libres l\'un contre l\'autre, la lampe doit briller. »', 'Construisent'],
        ['Tests et réparation', '20 min', 'Question 2 : chaque question avec chaque réponse. Une panne ? « Où le courant est-il arrêté ? Par où passe-t-il alors qu\'il ne devrait pas ? » Les groupes s\'échangent leurs jeux.', 'Testent, notent, réparent, jouent'],
        ['Bilan', '10 min', 'Chaque porte-parole : une réussite, une panne, sa cause. Construit la trace. CM2 : l\'énergie de la pile devient lumière et chaleur.', 'Présentent, complètent les questions 3 et 4'],
      ],
      diff: [['Table d\'appui', 'trois questions ; attaches déjà posées, carte déjà percée'], ['CM2', 'six questions (36 essais : se partager le tableau, refait au cahier) ; schéma normalisé d\'une question : circuit ouvert, puis fermé']],
      trace: ['Notre jeu est un circuit électrique ouvert : quand on touche une question et sa bonne réponse, la bande d\'aluminium cachée ferme le circuit et la lampe brille.', 'Les bandes d\'aluminium sont conductrices ; le carton et le ruban adhésif sont isolants : ils empêchent les liaisons de se toucher.', 'On utilise seulement une pile : le courant du secteur (la prise) est dangereux, il peut tuer.'],
      corrige: [
        'Question 1 : une liaison par question, vers sa bonne réponse ; jamais deux liaisons en contact sans isolant. Question 2 : 4 essais « brille » (un par ligne et un par colonne), 12 essais « ne brille pas ».',
        'Question 3 : la lampe ne brille jamais → circuit ouvert : lampe dévissée, pile usée, attache peinte ou bande d\'aluminium mal serrée ou déchirée ; on vérifie en touchant les deux fils libres. La lampe brille pour une mauvaise réponse → deux liaisons se touchent : les isoler avec du ruban adhésif.',
        'Question 4 : le courant du secteur (230 V) est dangereux, il peut tuer ; la pile de 4,5 V ne l\'est pas pour notre corps.',
      ],
      note: 'Avant la séance, tester une attache parisienne : certaines sont vernies ou peintes (isolantes) ; les gratter au papier de verre. Surveiller toute pile qui chauffe (court-circuit) : débrancher aussitôt. Si un groupe n\'a pas fini, terminer lundi 14 pendant la trace (10 min).',
    },
    {
      h: '14h45-15h00', dom: 'EPS', titre: 'parcours athlétique : obstacles',
      comp: 'Produire une performance optimale, mesurable à une échéance donnée : courir en franchissant des obstacles (programme d\'EPS cycle 3)',
      obj: 'Franchir cinq haies basses sans ralentir, avec le même nombre d\'appuis entre deux haies, et garder son allure sur le tour.',
      crit: ['même nombre d\'appuis entre deux haies sur deux passages', 'temps de tour avec haies à moins de 5 s du temps cible choisi'],
      mat: 'Haies basses, cerceaux, plots, chronomètres ; repli en salle polyvalente si pluie ; pas de fiche',
      coop: 'Binômes coureur / observateur : l\'observateur compte les appuis et chronomètre',
      phases: [
        ['Échauffement', '3 min', 'Montées de genoux, talons-fesses, foulées bondissantes.', 'S\'échauffent'],
        ['Parcours', '12 min', 'Cinq haies basses (une de plus que la semaine dernière), puis cerceaux. Deux passages chronométrés ; entre les deux, un seul conseil du binôme : « Regarde loin devant », « Passe la haie, ne saute pas dessus ».', 'Courent, comptent, ajustent'],
      ],
      diff: [['Élèves en difficulté', 'lattes au sol, espacement plus court'], ['Élèves à l\'aise', 'espacement allongé : trois appuis entre les haies']],
      note: 'Dernier parcours d\'obstacles du cycle : bilan et autoévaluation vendredi. Sol humide ou gelé : lattes au sol seulement, ou salle polyvalente.',
    },
    {
      h: '15h00-15h30', dom: 'Éducation musicale', titre: 'le canon à deux, puis trois voix ; chant de fin d\'année (répétition)',
      comp: 'Chanter et interpréter : tenir sa voix dans un chant polyphonique simple ; écouter, comparer, commenter sa propre production (programme d\'éducation musicale, cycle 3)',
      obj: 'Tenir sa partie dans le canon à deux voix (trois si possible), s\'écouter enregistré et dire ce qui rend le canon net : départ, tempo, équilibre ; chanter le chant de fin d\'année en entier.',
      crit: ['chaque groupe tient sa partie jusqu\'au bout', 'un conseil précis après l\'écoute (départ, tempo ou équilibre des voix)', 'le refrain du chant est su par cœur'],
      mat: 'Partition et enregistrement du canon (à fournir) ; appareil pour enregistrer la classe ; chant de fin d\'année ; pas de fiche',
      ref: 'Démarche de la classe : écouter, chanter, produire ; écoute critique de sa propre production',
      coop: 'Chaque groupe a un chef de départ (élève) ; les conseils s\'adressent au groupe, jamais à une personne',
      phases: [
        ['Échauffement', '4 min', 'Posture, souffle, sirènes du grave à l\'aigu, jeu de l\'écho rythmique.', 'S\'échauffent'],
        ['Canon', '10 min', 'Unisson une fois ; deux voix, puis échange des départs ; troisième voix si les deux premières tiennent. Enregistre une version.', 'Chantent, tiennent leur voix'],
        ['Écoute critique', '6 min', 'Fait réécouter : « Les départs sont-ils nets ? Le tempo accélère-t-il ? Entend-on les deux voix ? » Choisit un seul conseil, rechante.', 'Écoutent, conseillent, rechantent'],
        ['Chant de fin d\'année', '10 min', 'Couplets par imitation, refrain par cœur ; répartit les couplets entre les groupes.', 'Chantent'],
      ],
      diff: [['Élèves qui se laissent entraîner', 'près du chef de départ, une oreille bouchée au début'], ['Élèves à l\'aise', 'troisième voix ou chef de départ']],
      note: 'Paroles et partitions non reproduites ici. Chant de fin d\'année : choisir un chant d\'hiver ou de fête sans contenu religieux, en cohérence avec la séance qui suit.',
    },
    {
      h: '15h30-16h00', dom: 'EMC', titre: 'la laïcité à l\'école (9 décembre) : étude de cas et débat réglé',
      comp: 'CM1 « Faire société » : tolérance, respect des convictions ; CM2 « Vivre en République » : libertés et droits fondamentaux, l\'école laïque (programme d\'EMC 2024)',
      obj: 'Comprendre que la laïcité garantit à chacun la liberté de croire, de ne pas croire ou de changer d\'avis, et que l\'école et ses personnels sont neutres ; distinguer ce que la laïcité permet et ce qu\'elle ne permet pas.',
      crit: ['3 cas sur 4 jugés justement avec une raison tirée de la charte', '« liberté de conscience » et « neutralité » sont employés à bon escient', 'au débat, l\'intervention s\'appuie sur un article ou sur la loi, pas sur sa propre croyance'],
      mat: 'Fiche « La laïcité à l\'école » ; affiche de la Charte de la laïcité à l\'École ; cartes de rôles du débat (président, reformulateur, gardien du temps, secrétaire)',
      ref: 'Charte de la laïcité à l\'École (circulaire n° 2013-144 du 6 septembre 2013, https://www.education.gouv.fr/bo/13/Hebdo33/MENE1322761C.htm) ; loi du 9 décembre 1905, article 1 ; débat réglé (Tozzi)',
      fiche: 'Tous',
      coop: 'Étude de cas en binômes CM1-CM2 ; débat avec rôles tournants',
      phases: [
        ['Les textes', '7 min', 'Hier, 9 décembre : journée de la laïcité (loi de 1905). Aujourd\'hui, 10 décembre : anniversaire de la Déclaration universelle des droits de l\'homme (1948), qui protège la liberté de pensée, de conscience et de religion. Lit les extraits de la fiche ; fait expliquer « conscience » et « neutralité ». Frise : 1789, 1905, 1948.', 'Lisent, reformulent'],
        ['Étude de cas', '8 min', '« La laïcité le permet-elle ? Quel article vous aide ? » Cas A à D.', 'Discutent à deux, écrivent'],
        ['Débat réglé', '13 min', 'Question : « Quelqu\'un dit : la laïcité, c\'est interdire les religions. A-t-il raison ? » Ne donne pas son avis ; renvoie aux textes ; arrête toute question sur les croyances d\'un élève.', 'Débattent selon les rôles, citent un article'],
        ['Bilan', '2 min', 'Fait dire une phrase à retenir.', 'Formulent : la laïcité protège la liberté de chacun'],
      ],
      trace: ['La laïcité garantit la liberté de conscience : chacun est libre de croire, de ne pas croire ou de changer d\'avis, en respectant les autres et la loi.', 'L\'État et l\'école publique sont neutres : ils ne favorisent aucune religion. Les enseignants ne montrent pas leurs croyances ni leurs idées politiques ; personne ne peut faire pression sur un élève.', 'CM2 : depuis la loi du 9 décembre 1905, les Églises et l\'État sont séparés.'],
      corrige: [...CAS.map(([k, , r, w]) => `Cas ${k} : ${r}. ${w}`), 'Débat : la phrase est fausse. La laïcité protège la liberté de croire et de ne pas croire ; ce qui est neutre, c\'est l\'État, l\'école et ses personnels. Les religions ont le droit d\'exister et d\'être pratiquées, dans le respect de la loi.'],
      note: 'Ne jamais demander à un élève ce qu\'il croit. Si la question des signes religieux vient : la charte (article 14) rappelle que « le port de signes ou tenues par lesquels les élèves manifestent ostensiblement une appartenance religieuse est interdit » à l\'école ; dans la rue, chacun s\'habille librement dans le respect de la loi. Lien avec Lucy Lost (Jim doute, Mary croit) : deux convictions dans un même couple.',
    },
  ],
  fiches: [
    {
      dom: 'Orthographe', niv: 'Tous', titre: 'en, em : ma trace résiste-t-elle ?', b: [
        { t: 'p', x: 'J\'ai ma trace de mardi sous les yeux. Pour chaque mot, j\'écris comment s\'écrit le son [ɑ̃] et la partie de la trace qui m\'aide. ⚠ Dans deux mots, on n\'entend pas [ɑ̃] : j\'écris « non ».' },
        { t: 'table', head: ['Mot', 'Graphie', 'La partie de la trace qui m\'aide'], w: [2600, 1600, 6000], h: 470, rows: EPREUVE.map(([m]) => [m, '', '']) },
        { t: 'consigne', x: 'Un mot ne rentre pas dans ma trace ? Je propose une phrase à ajouter.' },
        { t: 'lignes', n: 2 },
      ],
    },
    {
      dom: "Production d'écrits", niv: 'Version aménagée', n1: true, titre: 'Ma phrase : « Tout bascula. »', b: [
        { t: 'texte', x: '**Tout bascula.**', fill: 'FFF2CC' },
        { t: 'consigne', n: 1, x: 'Je choisis mon sens. Je coche.' },
        { t: 'p', x: ['☐  Quelque chose se renverse, tombe.', '☐  En une seconde, la vie change.'] },
        { t: 'consigne', n: 2, x: 'Je choisis un début.' },
        { t: 'p', x: ['☐  Le serveur posa une dernière assiette sur la pile…', '☐  C\'était un matin comme les autres. Soudain, Lila trouva une lettre…', '☐  J\'invente mon début.'] },
        { t: 'consigne', n: 3, x: 'Des mots pour m\'aider.' },
        { t: 'texte', x: 'pencher · glisser · tomber · se renverser · soudain · en une seconde · avant · après · plus rien n\'était pareil · surpris · heureux · effrayé', fill: 'FFF8E7' },
        { t: 'consigne', n: 4, x: 'J\'écris : avant, la phrase, après.' },
        { t: 'lignes', n: 6 },
      ],
    },
    {
      dom: 'Géométrie', niv: 'CM1', titre: 'L\'île au quadrillage : le code des flèches', b: [
        { t: 'img', src: IMG('ile_cm1.png'), w: 396, h: 300 },
        { t: 'p', x: '↑ ↓ → ← : une flèche = une case. Les cases grises sont des **rochers** : on ne peut pas y passer.' },
        { t: 'consigne', n: 1, x: `Pars du port (A1). Suis le programme :  ${insec(PROG.cm1.lecture[1])}   Où arrives-tu ?` },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 2, x: 'Écris un programme pour aller du phare au puits avec le moins de flèches possible.' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 3, x: `Tom veut aller du puits à la cabane. Il écrit :  ${insec(PROG.cm1.erreur[1])}   Quel est le problème ? Corrige.` },
        { t: 'lignes', n: 2 },
        { t: 'consigne', n: 4, x: 'Pour aller plus loin : écris le programme du retour, du phare au port, en repassant par les cases de l\'exercice 1. Que remarques-tu ?' },
        { t: 'lignes', n: 2 },
      ],
    },
    {
      dom: 'Géométrie', niv: 'CM2', titre: 'L\'île au quadrillage : le robot', b: [
        { t: 'img', src: IMG('ile_cm2.png'), w: 396, h: 300 },
        { t: 'p', x: '**A** : avancer d\'une case. **D** : tourner à droite d\'un quart de tour (90°). **G** : tourner à gauche d\'un quart de tour. Le robot est au port, il regarde vers le haut. Les cases grises sont des **rochers**.' },
        { t: 'consigne', n: 1, x: `Exécute :  ${insec(PROG.cm2.lecture[2])}   Où arrive le robot ? Vers où regarde-t-il ?` },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 2, x: 'Le robot est au phare et regarde vers le haut. Écris un programme pour aller au puits. Vers où regarde-t-il à l\'arrivée ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 3, x: `Le robot est au puits et regarde vers le bas. Tom veut l'envoyer à la cabane. Il écrit :  ${insec(PROG.cm2.erreur[2])}   Quelle est son erreur ? Corrige.` },
        { t: 'lignes', n: 2 },
        { t: 'consigne', n: 4, x: `Le robot est au port et regarde vers le haut. Répète 4 fois : ( ${insec(PROG.cm2.carre[2])} ). Quelle figure dessine-t-il ? De combien de degrés a-t-il tourné en tout ?` },
        { t: 'lignes', n: 1 },
      ],
    },
    {
      dom: 'Anglais', niv: 'Tous', titre: 'My English notebook · week 6', b: [
        { t: 'consigne', n: 1, x: 'Do you like…? Tick (✓) or cross (✗) for me, then ask my partner.' },
        { t: 'table', head: ['', ...ITEMS], w: [1450, 1150, 1500, 1800, 1300, 1550, 1450], h: 420, center: true, rows: [['Me', '', '', '', '', '', ''], ['My partner', '', '', '', '', '', '']] },
        { t: 'consigne', n: 2, x: 'Write about my partner.' },
        { t: 'p', x: '**Model** : This is my friend. Her name is Emma. She likes snow. She doesn\'t like gingerbread. (boy : His name… He…)' },
        { t: 'lignes', n: 3 },
        { t: 'consigne', n: 3, x: 'CM1 : complete with my, his or her.' },
        { t: 'p', x: ['1. Hello! I\'m Lily. ……… brother is Jack.', '2. Jack has got a present. ……… present is blue.', '3. Lily has got a hat. ……… hat is red.', '4. Ben likes hot chocolate. ……… cup is big.', '5. Emma likes snow. ……… boots are green.'] },
        { t: 'consigne', n: 4, x: 'CM2 : look at the table and complete. Then write a sentence with but.' },
        { t: 'table', head: ['', ...CADEAUX.map(c => `the ${c[0]} present`)], w: [2400, 2600, 2600, 2600], h: 360, center: true, rows: [['size', ...CADEAUX.map(c => `${c[1]} cm`)], ['weight', ...CADEAUX.map(c => `${c[2]} kg`)]] },
        { t: 'p', x: COMPAR.map(([a, adj, b], i) => `${i + 1}. The ${a} present is ……………… (${adj}) than the ${b} present.`) },
        { t: 'lignes', n: 1 },
      ],
    },
    {
      dom: 'Sciences', niv: 'Tous', titre: 'Notre jeu électrique : construire et tester', b: [
        { t: 'img', src: IMG('jeu_electrique.png'), w: 472, h: 180 },
        { t: 'consigne', n: 1, x: 'Écris tes questions et tes réponses (dans le désordre !), puis trace sur la carte les liaisons cachées.' },
        { t: 'table', head: ['', 'Question', '', 'Réponse'], w: [800, 4300, 800, 4300], h: 400, rows: [1, 2, 3, 4].map(i => ['Q' + i, '', 'R' + 'ABCD'[i - 1], '']) },
        { t: 'consigne', n: 2, x: 'Teste chaque question avec chaque réponse : B (brille) ou N (ne brille pas).' },
        { t: 'table', head: ['', 'RA', 'RB', 'RC', 'RD'], w: [2000, 2050, 2050, 2050, 2050], h: 360, center: true, rows: [1, 2, 3, 4].map(i => ['Q' + i, '', '', '', '']) },
        { t: 'consigne', n: 3, x: 'Une panne ? Écris ce que tu vois, la cause, ta réparation. (Pas de panne : invente celle d\'un autre groupe.)' },
        { t: 'table', head: ['Ce que je vois', 'La cause', 'Ma réparation'], w: [3400, 3400, 3400], h: 800, rows: [['', '', '']] },
        { t: 'consigne', n: 4, x: 'Pourquoi ne faut-il jamais brancher le jeu sur une prise ?' },
        { t: 'lignes', n: 1 },
      ],
    },
    {
      dom: 'EMC', niv: 'Tous', titre: 'La laïcité à l\'école', b: [
        { t: 'texte', x: ['**Loi du 9 décembre 1905, article 1** : « La République assure la liberté de conscience. »', '**Charte de la laïcité à l\'École (extraits)**', 'Article 3 : « La laïcité garantit la liberté de conscience à tous. Chacun est libre de croire ou de ne pas croire. »', 'Article 7 : « La laïcité assure aux élèves l\'accès à une culture commune et partagée. »', 'Article 11 : « Les personnels ont un devoir de stricte neutralité ».', 'Article 12 : « Les enseignements sont laïques. »'] },
        { t: 'consigne', n: 1, x: 'La laïcité le permet-elle ? Quel article t\'aide ?' },
        { t: 'table', head: ['Situation', 'Oui / non', 'Pourquoi ? (article)'], w: [5000, 1200, 4000], h: 780, rows: CAS.map(([k, s]) => [`${k}. ${s}`, '', '']) },
        { t: 'consigne', n: 2, x: 'Pour le débat : « La laïcité, c\'est interdire les religions. » A-t-on raison de dire cela ? J\'écris un argument tiré d\'un texte.' },
        { t: 'lignes', n: 2 },
      ],
    },
  ],
  _verif: { EPREUVE, PROG, CADEAUX, COMPAR, COMP },
};
