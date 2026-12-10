// Vendredi 11 décembre 2026 (P2 S6, S13). Écrit le jeudi 10 décembre au soir (tâche planifiée), d'après le planning de la semaine,
// le cadrage validé du 12 novembre (rev. 32), plan_P2.md (chapitre 20, temps 4 à 6) et le vendredi p2s5.
// Figures : src/p2s6/figures_vendredi.py. Vérifications : src/p2s6/verif_vendredi.py.
const { IMG, verbeDuJour, DECOUVRIR, PHRASES, chasse } = require('./commun');
const O = require('./ortho');

const PHRASE = PHRASES.Vendredi; // « Alfie et Lucy ont découvert une gourde cachée. »
const COMP_ORTHO = 'Orthographe lexicale : correspondances phonème-graphèmes, régularités de position ; écrire sans erreur les mots fréquents (programmes 2025, Éduscol)';

// ---------- Dictée bilan : phrases de la semaine (CM1 les trois premières, CM2 les quatre) + une phrase pour le présent des verbes en -ir ----------
const AJOUT_CM1 = 'Ils finissent leur repas et sortent dans le vent.';
const AJOUT_CM2 = 'Souvent, les enfants finissent leur repas et sortent dans le vent.';
const DICTEE_CM1 = [PHRASES.Lundi, PHRASES.Mardi, PHRASES.Jeudi, AJOUT_CM1];
const DICTEE_CM2 = [PHRASES.Lundi, PHRASES.Mardi, PHRASES.Jeudi, PHRASES.Vendredi, AJOUT_CM2];
const OBS_CM1 = ['vieilles maisons', 'semblaient', 'abandonnées', 'est entrée', 'dans', 'Pestiférés', 'Pendant', 'longtemps', 'vent', 'trembler', 'volets', 'finissent', 'sortent'];
const OBS_CM2 = ['ont découvert', 'gourde cachée', 'Souvent', 'enfants'];

// ---------- Mathématiques : bilan comparer, ranger, encadrer (nombres nouveaux ; corrigés recalculés par verif_vendredi.py) ----------
const val = s => { const [e, d = ''] = s.split(','); return Number(e) * 1000 + Number((d + '000').slice(0, 3)); }; // en millièmes
const signe = (a, b) => (val(a) < val(b) ? '<' : val(a) > val(b) ? '>' : '=');
const fmt = x => { const e = Math.floor(x / 1000); const d = String(x % 1000).padStart(3, '0').replace(/0+$/, ''); return d ? `${e},${d}` : `${e}`; };
const croissant = l => [...l].sort((a, b) => val(a) - val(b));
const entiers = s => { const e = Math.floor(val(s) / 1000); return `${e} < ${s} < ${e + 1}`; };
const auDixieme = s => { const t = Math.floor(val(s) / 100) * 100; return `${fmt(t)} < ${s} < ${fmt(t + 100)}`; };
const B1 = {
  ex1: [['6,3', '6,28'], ['0,7', '0,70'], ['8,04', '8,4'], ['15,9', '16'], ['2,6', '2,59'], ['7,15', '7,2']],
  ex2: ['4,1', '4,01', '3,99', '4,11', '3,09'],
  ex3: ['5,4', '0,25', '11,08', '29,9'],
  ex4: { C: '6,2', D: '6,9', placer: ['6,5', '6,75'] },
  ex5: [['le bar', '1,2'], ['la sole', '0,95'], ['le lieu', '1,15'], ['la daurade', '1,09']],
};
const B2 = {
  ex1: [['3,08', '3,079'], ['0,6', '0,600'], ['9,205', '9,25'], ['14,99', '15'], ['0,51', '0,509'], ['2,03', '2,3']],
  ex2: ['1,7', '1,07', '1,707', '1,77', '1,077', '2'],
  ex3: ['8,36', '0,742', '15,08', '19,95'],
  ex4: [['5,2', '5,3', '5,25'], ['0,4', '0,41', '0,405'], ['7,99', '8', '7,995'], ['1,23', '1,24', '1,235']],
  ex5: { G: '7,13', H: '7,18', placer: ['7,15', '7,105'] },
  ex6: [['Zoé', '48,3'], ['Adam', '48,27'], ['Yanis', '48,305'], ['Rose', '48,09']],
};
const RAPPELS = { cm1: ['4 052 − 1 687', '2 365'], cm2: ['4 578 : 21', '218'] };
const poissons = [...B1.ex5].sort((a, b) => val(b[1]) - val(a[1]));
const nageurs = [...B2.ex6].sort((a, b) => val(a[1]) - val(b[1]));

// ---------- Orthographe 4/4 : mots nouveaux (contrôle : absents du corpus, des dix mots et des seize mots de jeudi) ----------
const NM = [['…barquer', 'embarquer'], ['l\'…droit', 'endroit'], ['le m…ton', 'menton'], ['r…placer', 'remplacer'], ['le t…ple', 'temple'],
  ['l\'…quête', 'enquête'], ['…prunter', 'emprunter'], ['la p…te', 'pente'], ['tr…te', 'trente'], ['…mêler', 'emmêler']];
const ENT = [['le ciment', true], ['ils chantent', false], ['un instrument', true], ['elles parlent', false], ['l\'accent', true], ['ils rentrent', false], ['le client', true], ['elles pensent', false]];
const ADV = [['calme', 'calme', 'calmement'], ['fort', 'forte', 'fortement'], ['heureux', 'heureuse', 'heureusement'], ['long', 'longue', 'longuement']];
const PREF = [['la poche', 'empocher'], ['la prison', 'emprisonner'], ['le cadre', 'encadrer'], ['la chaîne', 'enchaîner']];
const [M1, M2, M3, M4, M5, M6] = O.dixMots;

// ---------- Vocabulaire : sens propre, sens figuré ----------
const SENS = [
  ['Le capitaine tient la **barre** du navire.', 'P'],
  ['À la maison, c\'est ma grand-mère qui tient la **barre**.', 'F'],
  ['Après leur dispute, ils ont coupé les **ponts**.', 'F'],
  ['Les marins lavent le **pont** du bateau.', 'P'],
  ['La barque dérive vers le **large**.', 'P'],
  ['En voyant le chien, le voleur a pris le **large**.', 'F'],
  ['Le **courant** pousse le canot vers les rochers.', 'P'],
  ['Noé va toujours à contre-**courant** : quand tout le monde dit oui, il dit non.', 'F'],
];
const EXPR = [['tenir la barre', 'diriger'], ['couper les ponts', 'ne plus se voir ni se parler'], ['prendre le large', 's\'en aller, s\'enfuir'],
  ['aller à contre-courant', 'faire le contraire des autres'], ['rester de glace', 'ne montrer aucune émotion'], ['perdre pied', 'ne plus savoir quoi faire']];
const ORDRE = [3, 0, 4, 1, 5, 2]; // ordre des sens dans la colonne de droite (a à f)
const lettre = i => 'abcdef'[ORDRE.indexOf(i)];

// ---------- Histoire ----------
const TROUS = ['République', 'pouvoir', 'empereur', 'Code civil', 'lois', 'femmes', 'préfet', 'Moulins', 'Empire'];
const TRACE = 'En 1789, la Révolution commence. En 1792, la France devient une [République]. En 1799, le général Bonaparte prend le [pouvoir] par la force. En 1804, il se fait sacrer [empereur] : il s\'appelle désormais Napoléon Ier. La même année, le [Code civil] donne les mêmes [lois] à tous les Français, mais les [femmes] n\'ont pas les mêmes droits que les hommes. Dans chaque département, un [préfet] représente le gouvernement : dans l\'Allier, il est à [Moulins]. En 1815, Napoléon est battu à Waterloo : c\'est la fin de l\'[Empire].';
const FRISE = [['1789', 'prise de la Bastille'], ['1792', 'la République'], ['1799', 'Bonaparte prend le pouvoir'], ['1804', 'Code civil, sacre de Napoléon'], ['1815', 'défaite de Waterloo']];

module.exports = {
  jour: 'Vendredi', date: '11 décembre', num: '04',
  lead: 'Journée bilan : dictée bilan (sembler, entrer, trembler, les verbes en -ir, la chaîne d\'accord du GN, le son [ɑ̃] en / em), dix mots dictés (4/4), bilan « comparer, ranger, encadrer » (CM2 : intercaler), problème du jour en évaluation (durées, au centre équestre). Sens propre et sens figuré des mots de la mer, réécriture de « Il resta de glace. » et lecture à voix haute, chapitre 20 de Lucy Lost, temps 4 à 6, et commande de natures ; chant d\'hiver et questions de l\'interview ; bilan du cycle de course ; trace et frise de Napoléon ; conseil de classe.',
  externes: [
    ['Lecture', 'Lucy Lost, chapitre 20 : fin du QCM, rituels, trois activités du temps 5 (● les gestes qui se souviennent, ●● relier les signes aux chapitres précédents, ●●● la gourde : qui l\'a cachée ?) et écrits d\'appropriation (Lucy-Lost/2_Comprehension/20_Lucy-Lost_chapitre.docx)', 'Fichier de Pierre (non reproduit : texte protégé)'],
    ['Lecture à la maison', 'Chapitres 21 à 24 pour lundi 14 décembre : textes adaptés distribués lundi (audio et résumé illustré pour les élèves fragiles)', 'rappel'],
    ['Anglais', 'Fiche « My interview card » du 4 décembre', 'déjà distribuée'],
  ],
  seances: [
    {
      ...verbeDuJour(DECOUVRIR, PHRASE,
        'Fait lire « ont découvert » : avoir bloque l\'accord avec le sujet (Alfie et Lucy), participe en -ert. ⚠ Au présent, -e, -es, -e comme un verbe en -er, alors que l\'infinitif est en -ir : ce n\'est ni finir ni partir (mardi), c\'est la famille ouvrir, offrir, souffrir. Récapitule les quatre verbes : sembler, trembler (avoir, em devant b) ; entrer (être : accord) ; découvrir.'),
      mat: 'Fiche du verbe du jour (support du vendredi) ; tableau du présent de la classe ; affiche « avoir bloque, être laisse passer »',
      coop: 'On compare sa fiche avec son voisin avant la correction ; on s\'explique pourquoi « entrée » s\'accorde et « découvert » non',
    },
    {
      h: '8h40-8h55', dom: 'Vocabulaire', titre: 'les mots de la mer : sens propre et sens figuré (la barre, le pont, le large, le courant)',
      comp: 'Enrichir son lexique ; comprendre qu\'un mot a plusieurs sens, propre ou figuré, selon le contexte ; réemployer les mots appris (programmes 2025)',
      obj: 'Décider si un mot de la mer est employé au sens propre ou au sens figuré ; relier six expressions figurées à leur sens ; en réemployer une ou deux dans une phrase qui la fait comprendre.',
      crit: ['7 réponses justes sur 8 à l\'exercice 1', '5 expressions sur 6 reliées à leur sens', 'la phrase inventée fait deviner le sens de l\'expression'],
      mat: 'Fiche « Au sens propre ou au sens figuré ? » ; carte du réseau « la mer et l\'île » du cahier de lexique',
      ref: 'Picoche (polysémie : du sens concret au sens figuré) ; Sardier (réemploi en production) ; réseau de la période 2, semaine 6 : réemploi en écriture',
      fiche: 'Tous',
      coop: 'À deux : on mime ou on dessine dans sa tête le sens propre ; si l\'image est absurde, le sens est figuré',
      phases: [
        ['Découverte', '3 min', 'Écrit « Ils ont coupé les ponts. » « Avec une scie ? » Fait dire le test : je fais l\'image dans ma tête ; si elle ne va pas avec l\'histoire, le sens est figuré. Cherche le lien : sans pont, on ne peut plus se rejoindre.', 'Donnent les deux sens, cherchent le lien'],
        ['Recherche', '8 min', 'Table d\'appui : lit les phrases, fait décrire l\'image.', 'Exercices 1 à 3 (CM2 : 4)'],
        ['Mise en commun', '4 min', 'Corrige l\'exercice 2 ; complète la branche « sens figuré » de la carte : rester de glace (lundi), tout bascule (jeudi), tenir la barre. Fait deviner trois phrases d\'élèves : « Quelle expression ? »', 'Lisent leur phrase, complètent la carte'],
      ],
      diff: [['Table d\'appui', 'exercices 1 et 2, phrases lues'], ['CM2', 'exercice 4 : trois autres sens de « pont » ou de « barre »']],
      corrige: [
        'Ex. 1 : ' + SENS.map(([, r], i) => `${i + 1}. ${r === 'P' ? 'propre' : 'figuré'}`).join(' ; ') + '.',
        'Ex. 2 : ' + EXPR.map(([e, s], i) => `${e} → ${lettre(i)} (${s})`).join(' ; ') + '.',
        'Ex. 3 : réponse personnelle, par exemple « Quand on lui a annoncé la nouvelle, le capitaine est resté de glace : pas un muscle de son visage n\'a bougé. »',
        'Ex. 4 (CM2), exemples : pont : le pont sur une rivière ; faire le pont (ne pas travailler entre deux jours de congé) ; un pont aérien. Barre : une barre de chocolat ; la barre d\'un t ; placer la barre très haut (être exigeant).',
      ],
      note: '« Courant » a été étudié le 20 novembre (être au courant, courant électrique) ; on ajoute « à contre-courant ». « Perdre pied » vient de la phrase inductrice de P2 S3. Semaine 7 : bilan du réseau.',
    },
    { h: '8h55-9h10', dom: 'Calcul mental' },
    {
      h: '9h10-9h55', dom: 'Réécriture', titre: 'réécrire « Il resta de glace. »',
      comp: 'Réviser et améliorer son écrit en fonction des annotations (programmes 2025)',
      obj: 'Réécrire son texte de lundi en traitant les points annotés (4 au plus) : le sens choisi (impassible, ou vraiment de glace) est tenu et le lecteur comprend ce que le personnage ressent ou ce qui lui est arrivé.',
      crit: ['chaque point annoté est traité', 'le sens choisi reste clair du début à la fin', 'le texte réécrit est plus long ou plus précis'],
      mat: 'Cahier de l\'écrivain annoté (codes de la classe) ; répertoires des émotions et des sens ; carte de lexique « la mer et l\'île » ; pas de fiche',
      ref: 'Kervyn (réécriture différée, annotations ciblées, pas de critère de langue imposé)',
      coop: 'Avant de réécrire, on lit ses annotations à un camarade, qui reformule ce qu\'il faut changer ; au partage, l\'auditeur dit ce qui a changé',
      phases: [
        ['Lecture des annotations', '5 min', 'Rappelle les codes ; montre un passage amélioré (d\'un élève d\'accord, ou celui-ci) : « Il resta de glace. Il était triste. » devient « Il resta de glace. Personne ne vit ses doigts serrer le bord de la table, sous la nappe. »', 'Lisent leurs annotations, les reformulent à deux'],
        ['Réécriture', '30 min', 'Table d\'appui : conférences de 3 minutes avec qui le demande ou qui en a besoin. Relances : « Que cache-t-il ? Quel détail le trahit ? Qui le remarque ? Quand la glace fond-elle ? »', 'Réécrivent les passages annotés'],
        ['Partage', '10 min', 'Deux élèves lisent l\'avant et l\'après d\'un passage ; prépare la lecture de 13h45.', 'Repèrent ce qui a changé'],
      ],
      eval: 'Évaluation continue sur le cahier de l\'écrivain : nombre de points traités. Le texte de jeudi (« Tout bascula. ») est annoté ce week-end.',
      note: 'Choix : le planning prévoit la réécriture du texte de lundi. « Elle ouvrit la porte. » (26 novembre), reporté à aujourd\'hui, est proposé à ceux qui ont fini.',
    },
    { h: '9h55-10h15', dom: 'Problème du jour' },
    {
      h: '10h30-11h10', dom: 'Mathématiques', titre: 'comparer, ranger, encadrer des décimaux : entraînement différencié et bilan (CM2 : intercaler)',
      comp: 'Comprendre et utiliser les nombres décimaux : comparer, ranger, encadrer, intercaler, repérer sur une droite graduée (programmes 2025)',
      obj: 'Réinvestir seul ce qui a été institutionnalisé mardi : comparer rang par rang, ranger, encadrer entre deux entiers (CM2 : au dixième), lire et placer sur une droite graduée ; CM2 : intercaler ; choisir la bonne comparaison dans une situation (le plus lourd ; le plus rapide).',
      crit: ['CM1 : 20 réponses justes sur 25', 'CM2 : 22 réponses justes sur 28', 'l\'erreur « le plus long est le plus grand » a disparu (6,3 > 6,28 ; 9,205 < 9,25)'],
      mat: 'Fiches bilan CM1 et CM2 (imprimées à 100 %) ; trace de mardi visible ; tableau de numération individuel (table d\'appui)',
      ref: 'Brousseau (entraînement après institutionnalisation) ; Roditi (règles erronées de comparaison) ; ERMEL CM1-CM2',
      fiche: 'CM1 et CM2',
      coop: 'Seul d\'abord ; qui a fini et réussi devient tuteur sur l\'exercice 1 (montrer avec le tableau de numération, sans donner la réponse)',
      phases: [
        ['Rappels', '8 min', `Calcul posé : CM1 ${RAPPELS.cm1[0]} ; CM2 ${RAPPELS.cm2[0]}. Flash géométrie (2 min), sur le quadrillage de jeudi projeté : « Départ A1, → → ↑ : où suis-je ? Et pour revenir ? »`, 'Calculent, répondent'],
        ['Entraînement', '25 min', 'S\'installe à la table d\'appui : on écrit les nombres avec autant de chiffres après la virgule, puis on compare. Les CM2 en autonomie ; passe vérifier l\'exercice 6 (en natation, le plus petit temps gagne).', 'Fiches bilan, seuls'],
        ['Correction', '7 min', 'Corrige l\'exercice 1 et le vrai / faux (CM1) ou l\'exercice 6 (CM2) ; relève les élèves à reprendre lundi.', 'Corrigent au vert'],
      ],
      diff: [['Table d\'appui', 'tableau de numération ; exercices 1, 3 et 4'], ['CM2', 'millièmes, encadrement au dixième, intercaler'], ['Pour aller plus loin', 'CM1 : intercaler entre 6,2 et 6,3 ; CM2 : le plus petit et le plus grand nombre à trois décimales entre 7,1 et 7,2']],
      corrige: [
        `Rappels : ${RAPPELS.cm1[0]} = ${RAPPELS.cm1[1]} ; ${RAPPELS.cm2[0]} = ${RAPPELS.cm2[1]} (reste 0). Flash : C2 ; pour revenir ↓ ← ←.`,
        'CM1, ex. 1 : ' + B1.ex1.map(([a, b]) => `${a} ${signe(a, b)} ${b}`).join(' ; ') + '.',
        'CM1, ex. 2 : ' + croissant(B1.ex2).join(' < ') + '.',
        'CM1, ex. 3 : ' + B1.ex3.map(entiers).join(' ; ') + '.',
        `CM1, ex. 4 : C = ${B1.ex4.C} ; D = ${B1.ex4.D} ; 6,5 sur le trait du milieu ; 6,75 au milieu entre 6,7 et 6,8.`,
        `CM1, ex. 5, du plus lourd au plus léger : ${poissons.map(p => `${p[0]} (${p[1]} kg)`).join(', ')}.`,
        'CM1, ex. 6 : faux. 5,12 < 5,9 car 1 dixième < 9 dixièmes (5,9 = 5,90). Pour aller plus loin : par exemple 6,25.',
        'CM2, ex. 1 : ' + B2.ex1.map(([a, b]) => `${a} ${signe(a, b)} ${b}`).join(' ; ') + '.',
        'CM2, ex. 2 : ' + croissant(B2.ex2).reverse().join(' > ') + '.',
        'CM2, ex. 3 : ' + B2.ex3.map(auDixieme).join(' ; ') + '.',
        'CM2, ex. 4 (exemples) : ' + B2.ex4.map(([a, b, c]) => `${a} < ${c} < ${b}`).join(' ; ') + '.',
        `CM2, ex. 5 : G = ${B2.ex5.G} ; H = ${B2.ex5.H} ; 7,15 sur le trait du milieu ; 7,105 au milieu entre 7,1 et 7,11.`,
        `CM2, ex. 6 : ${nageurs.map((n, i) => `${i + 1}. ${n[0]} (${n[1]} s)`).join(' ; ')} : le plus petit temps gagne. Pour aller plus loin : 7,101 et 7,199.`,
        'Barème : CM1 25 réponses (6 + 5 + 4 + 4 + 4 + 2) ; CM2 28 réponses (6 + 6 + 4 + 4 + 4 + 4).',
      ],
      note: 'Erreurs attendues : 8,04 > 8,4 ; 3,99 placé après 4,01 ; 29,9 encadré par 29 et 29,10 ; 19,95 encadré par 19,9 et 19,10 (au lieu de 20) ; CM2, ex. 6 : classement du plus grand au plus petit temps. Semaine prochaine (P2 S7) : les décimaux en contexte et bilan de période.',
    },
    {
      h: '11h10-11h45', dom: 'Dictée bilan', titre: 'les verbes de la semaine, le groupe nominal, le participe passé, le son [ɑ̃]',
      comp: 'Orthographe grammaticale et lexicale : réinvestir les accords et les graphies travaillés dans la semaine (programmes 2025)',
      obj: 'Écrire sous la dictée un texte qui réunit les verbes du jour (sembler, entrer, trembler ; CM2 : découvrir), le présent des verbes en -ir (finir, sortir), les chaînes d\'accord, le participe passé avec être (CM2 : et avec avoir) et des mots en [ɑ̃].',
      crit: ['vieilles maisons… abandonnées : la chaîne d\'accord va jusqu\'au bout', 'entrée accordée (CM2 : découvert sans accord)', 'finissent, sortent : -ent', 'pendant, longtemps, vent, trembler (CM2 : souvent) : [ɑ̃] juste'],
      mat: 'Cahier du jour ; fiche d\'étayage (texte à trous) au choix ; affiches de la semaine (avoir bloque, être laisse passer ; trace du son en / em ; critères des chaînes d\'accord ; tableau du présent)',
      fiche: 'Étayage au choix',
      coop: 'Bilan individuel ; la coopération porte sur la préparation : à deux, on se redit les outils',
      phases: [
        ['Préparation', '5 min', 'Rappelle les outils : flèches d\'accord du GN, « avoir bloque, être laisse passer », « nous …issons » pour les verbes en -ir, em devant m, b, p.', 'Relisent les affiches, se redisent les outils à deux'],
        ['Dictée', '15 min', 'CM1 : 4 phrases ; CM2 : 5 phrases. Lit le texte entier, puis phrase par phrase, puis relecture. Les trois premières phrases sont communes ; dicte ensuite celles de chaque niveau.', 'Écrivent'],
        ['Relecture guidée', '10 min', '« Entoure les auxiliaires, trace les flèches d\'accord dans les GN et vers les participes avec être, souligne les verbes et vérifie leur terminaison, vérifie les mots en [ɑ̃]. »', 'Relisent avec les codes'],
        ['Ramassage', '5 min', 'Ramasse ; la correction se fait lundi en dictée réflexive.', ''],
      ],
      corrige: ['CM1 : ' + DICTEE_CM1.join(' '), 'CM2 : ' + DICTEE_CM2.join(' '),
        `Points observés CM1 (${OBS_CM1.length}) : ${OBS_CM1.join(', ')}. CM2 (${OBS_CM1.length + OBS_CM2.length}) : les mêmes + ${OBS_CM2.join(', ')}.`,
        'Fiche d\'étayage : vieilles, maisons, semblaient, abandonnées, entrée, dans, Pestiférés, Pendant, longtemps, vent, trembler, volets, finissent, sortent, vent.'],
      note: 'Pièges : l\'accord qui traverse « semblaient » ; « a fait trembler » (infinitif) ; -ent muet de finissent et sortent, alors que « vent » s\'entend ; CM2 : « ont découvert » sans accord, « gourde cachée » avec accord. Les premières phrases sont celles de la semaine ; la dernière est ajoutée pour les verbes en -ir.',
    },
    {
      h: '11h45-12h00', dom: 'Anglais', titre: 'chant d\'hiver ; répéter les questions de l\'interview',
      comp: 'Parler en interaction ; mémoriser et chanter un chant (CECRL A1) ; étape de la tâche finale de la période (interview d\'un camarade)',
      obj: 'Chanter le refrain de « Jingle Bells » ; poser ses questions d\'interview sans lire, intonation montante, et comprendre la réponse.',
      crit: ['trois questions posées sans lire (CM2 : quatre, dont un comparatif)', 'l\'intonation monte sur les questions en Do you…? Have you got…?', 'une réponse courte et juste à chaque question'],
      mat: 'Fiche « My interview card » du 4 décembre ; enregistrement de « Jingle Bells » (chant d\'hiver traditionnel) ; My English notebook ; pas de nouvelle fiche',
      ref: 'Ellis et Brewster (storybook approach, tâche finale) ; perspective actionnelle (CECRL)',
      coop: 'Double cercle : on change de partenaire au signal ; le partenaire lève le pouce s\'il a compris la question',
      phases: [
        ['Chant', '4 min', 'Écoute, puis refrain par imitation (bells : le h de « hey » est expiré, comme dans « have »).', 'Chantent'],
        ['Modèle', '2 min', 'Pose deux questions à un élève ; fait repérer la voix qui monte (Do you like snow?) et celle qui descend (What\'s your sister\'s name?).', 'Répètent'],
        ['Double cercle', '7 min', 'Un signal toutes les 90 secondes. Écoute trois élèves qui hésitent.', 'Questionnent, répondent, changent de partenaire'],
        ['Bilan', '2 min', '« Quelle question est encore difficile ? » Annonce l\'interview de la semaine prochaine.', 'S\'autoévaluent au pouce'],
      ],
      diff: [['Table d\'appui', 'deux questions, fiche autorisée'], ['CM2', 'une question avec un comparatif : Is your brother taller than you?']],
      corrige: ['Questions attendues : Have you got a brother / a sister / a pet? Do you like snow / hot chocolate / pizza? What\'s his / her name? Réponses : Yes, I have. / No, I haven\'t. Yes, I do. / No, I don\'t. His / Her name is…'],
      note: 'Jingle Bells est un chant d\'hiver (une promenade en traîneau), sans contenu religieux. Famille délicate : on peut répondre pour un membre de la famille Parker (inventée le 3 décembre).',
    },
    {
      h: '13h30-13h45', dom: 'Orthographe', titre: 'le son [ɑ̃] en, em (4/4) : entraînement et dictée des dix mots',
      comp: COMP_ORTHO,
      obj: 'Appliquer la trace (em devant m, b, p ; -ent muet des verbes ; -ment des adverbes) sur des mots nouveaux ; écrire les dix mots de la semaine.',
      crit: ['8 mots complétés justes sur 10 à l\'exercice 1', '7 classements justes sur 8 à l\'exercice 2', '8 mots justes sur 10 à la dictée (CM2 : 10 sur 12 ; table d\'appui : 5 sur 6)'],
      mat: 'Fiche « en ou em : je m\'entraîne » ; trace de mardi (ajustée jeudi) ; répertoire orthographique',
      ref: 'Démarche inductive (Brissaud et Cogis) : entraînement après la mise à l\'épreuve ; Éduscol (dix mots dictés le vendredi)',
      fiche: 'Tous',
      coop: 'Seul, puis vérification à deux avec la trace ; la dictée des mots est individuelle',
      phases: [
        ['Exercices', '8 min', 'Laisse la trace visible ; table d\'appui pour l\'exercice 1 (on lit la lettre qui suit avant de choisir).', 'Exercices 1 à 3 (CM2 : 4)'],
        ['Dictée de mots', '5 min', `Trace retournée. Dicte : ${O.dixMots.join(', ')}. CM2 : ${O.cm2Plus.join(', ')}. À la table d'appui, les six premiers : ${[M1, M2, M3, M4, M5, M6].join(', ')}.`, 'Écrivent, vérifient avec la trace'],
        ['Bilan', '2 min', '« Quel mot te pose encore problème ? » Les mots ratés seront repris lundi (remémoration).', 'Le recopient dans leur répertoire'],
      ],
      diff: [['Table d\'appui', 'exercices 1 et 2 ; six mots dictés'], ['CM2', 'exercice 4 : les verbes en en- / em- ; deux mots de plus']],
      corrige: [
        'Ex. 1 : ' + NM.map(m => m[1]).join(', ') + ' (em devant b, p, m ; en ailleurs).',
        'Ex. 2 : on entend [ɑ̃] à la fin : ' + ENT.filter(e => e[1]).map(e => e[0]).join(', ') + ' ; -ent muet (verbes au pluriel) : ' + ENT.filter(e => !e[1]).map(e => e[0]).join(', ') + '.',
        'Ex. 3 : ' + ADV.map(a => `${a[0]} → ${a[1]} → ${a[2]}`).join(' ; ') + '.',
        'Ex. 4 (CM2) : ' + PREF.map(p => `${p[0]} → ${p[1]}`).join(' ; ') + ' : em- devant p, en- ailleurs ; le préfixe veut dire « mettre dans » ou « mettre autour, avec ».',
        `Dictée : ${O.dixMots.join(', ')} ; CM2 : ${O.cm2Plus.join(', ')}.`,
      ],
      note: 'Exercice 2 : dans chantent, rentrent et pensent, on entend bien [ɑ̃], mais au milieu du mot, pas à la fin. Les mots des exercices ne reprennent ni le corpus de lundi, ni les dix mots, ni les seize mots de jeudi (contrôlé par programme).',
    },
    {
      h: '13h45-14h15', dom: 'Lecture à voix haute', titre: 'lire son texte réécrit',
      comp: 'Lire à voix haute un texte, pour être compris d\'un auditoire (programmes 2025)',
      obj: 'Lire son texte réécrit en faisant entendre ce que le personnage ressent, même s\'il ne montre rien.',
      crit: ['lecture fluide, volume adapté', 'une pause avant ou après « Il resta de glace. »', 'l\'auditoire dit quel sens a été choisi et à quels mots il l\'a reconnu'],
      mat: 'Cahier de l\'écrivain ; affiche des critères d\'écoute ; pas de fiche',
      coop: 'Répétition à deux, à voix basse : l\'auditeur donne un conseil (volume, pause, regard) avant la lecture à la classe',
      phases: [
        ['Préparation', '5 min', 'Rappelle les critères. « La phrase est froide : faut-il la lire plus lentement, plus bas ? » Fait essayer deux façons.', 'Relisent, répètent à deux'],
        ['Lectures', '25 min', 'Six lecteurs, en priorité ceux qui n\'ont pas lu le 4 décembre ; après chaque lecture : « Impassible, ou vraiment de glace ? Que ressentait-il ? À quels mots l\'as-tu compris ? »', 'Lisent, écoutent, commentent'],
      ],
    },
    {
      h: '14h15-14h45', dom: 'Lecture', titre: 'Lucy Lost, chapitre 20, temps 4 à 6 ; commande de natures',
      comp: 'Comprendre un texte littéraire et l\'interpréter ; identifier les classes de mots (programmes 2025)',
      obj: 'Achever le QCM du chapitre 20, puis approfondir en groupes : les gestes qui se souviennent (●), relier les signes aux chapitres précédents (●●), la gourde : qui l\'a cachée ? (●●●) ; lancer l\'écrit d\'appropriation ; commande de 5 natures.',
      crit: ['chaque réponse est justifiée par une phrase et une page', 'l\'activité du groupe est présentée avec ses citations', 'une hypothèse est présentée comme une hypothèse (« on peut penser que… parce que… »)', 'commande : 5 natures justes avec la page'],
      mat: 'Fichier Lucy-Lost/2_Comprehension/20_Lucy-Lost_chapitre.docx (QCM, rituels, trois activités, version enseignant) ; textes adaptés du chapitre 20 ; notes du secrétaire (débat de lundi) ; carnet de chasse ; frise des deux histoires',
      ref: 'Dossier Lucy Lost, version enseignant du chapitre 20 : Goigoux et Cèbe (inférences à partir des actions) ; Giasson (liens entre les parties du récit) ; Tauveron (texte réticent, hypothèses justifiées)',
      fiche: 'Carnet de chasse ; fiches du chapitre 20 (fichier séparé), en étayages au choix',
      coop: 'Groupes hétérogènes de quatre, rôles tournants : lecteur, gardien des citations, secrétaire, porte-parole ; recherche seul, puis en groupe, puis confrontation entre les deux groupes d\'une même activité',
      phases: [
        ['Commande', '5 min', chasse('Vendredi'), 'Cherchent dans le chapitre 20, notent page et critères'],
        ['Temps 4 · QCM et rituels', '6 min', 'Fin du QCM (questions non traitées lundi) ; relit le tableau du débat : « les personnages croient » / « le lecteur sait ». Rituels du dossier.', 'Répondent, justifient'],
        ['Temps 5 · activité en groupes', '12 min', 'Une activité par niveau, chacune confiée à deux groupes : « Les gestes qui se souviennent » (●), « Relier les signes aux chapitres précédents » (●●), « La gourde : qui l\'a cachée ? » (●●●). Table d\'appui : relecture du passage.', 'Cherchent seuls, puis en groupe ; le gardien des citations note les pages'],
        ['Temps 6 · mise en commun et écrit', '7 min', 'Les porte-parole présentent. Synthèse sur l\'affiche d\'enquête : « ce qu\'on sait », « ce qu\'on suppose », « ce qu\'on ignore ». Lance l\'écrit (au choix : ce que pense Lucy en entrant dans la maison des Pestiférés ; Alfie raconte la journée à ses parents ; je prends position : faut-il aider Lucy à se souvenir ?).', 'Classent les indices, choisissent un sujet ; l\'écrit est terminé lundi en autonomie'],
      ],
      corrige: ['QCM, rituels, attendus des activités et critères des écrits : version enseignant du fichier 20_Lucy-Lost_chapitre.docx (non reproduite ici : texte protégé, hors du dépôt).', 'Commande : en attente, à valider dans le livre. Repères déjà relevés dans le chapitre 20 (plan_P2) : « le grand rocher » (article défini, adjectif : CM1) ; « le banc de marsouins », « le linteau de la cheminée » (préposition et complément du nom : CM2) ; Lucy, Alfie (noms propres).'],
      note: 'Vigilance : « Wasser. Gut. » n\'est pas une preuve ; ne pas annoncer la suite. La baleine rappelle le naufrage : rester attentif aux élèves sensibles. Week-end : chapitres 21 à 24 à finir pour lundi (audio et résumé illustré pour les élèves fragiles) ; lundi 14, rappel collectif, puis pivot 25.',
    },
    {
      h: '14h45-15h00', dom: 'EPS', titre: 'parcours athlétique : bilan du cycle et autoévaluation',
      comp: 'Produire une performance optimale, mesurable à une échéance donnée ; évaluer ses progrès (programme d\'EPS, cycle 3)',
      obj: 'Courir trois tours à l\'allure annoncée, obstacles compris, puis dire ses progrès à partir des temps du cycle.',
      crit: ['au moins deux tours à moins de 5 s du temps cible', 'l\'autoévaluation s\'appuie sur un temps mesuré'],
      mat: 'Parcours de jeudi (haies basses, cerceaux, plots) ; chronomètres ; fiches de binôme du cycle ; fiche « Mon bilan de course »',
      fiche: 'Tous (remplie au retour, une minute en classe)',
      coop: 'Binômes coureur / observateur : l\'observateur note les temps et dit une réussite à son camarade',
      phases: [
        ['Parcours', '11 min', 'Fait annoncer le temps cible ; trois tours chronométrés, rôles inversés.', 'Courent, chronomètrent, notent'],
        ['Bilan', '4 min', '« Qu\'est-ce que tu sais faire aujourd\'hui que tu ne savais pas faire en novembre ? »', 'Remplissent la fiche'],
      ],
      note: 'Sol humide ou gelé : lattes au sol, ou bilan écrit en classe. P3 : vitesse et relais.',
    },
    {
      h: '15h00-15h30', dom: 'Histoire', titre: 'de la République à l\'Empire : trace écrite et frise',
      comp: 'Se repérer dans le temps : situer des faits, mémoriser des repères ; distinguer écrit de travail et écrit validé (programme d\'histoire du cycle 3)',
      obj: 'Formuler ce qu\'on a appris lundi sur Napoléon Bonaparte et placer 1789, 1792, 1799, 1804 et 1815 sur une frise graduée.',
      crit: ['trace complétée (8 mots sur 9)', 'les cinq dates sont bien placées sur la frise', 'deux vrai / faux justifiés sur trois'],
      mat: 'Fiche « Ce que je retiens : Napoléon Bonaparte » ; frise de la classe ; fiche de lundi ; reproduction du Sacre de Napoléon affichée ; plan de Moulins',
      ref: 'Programme d\'histoire du cycle 3 ; documents étudiés lundi (David, Le Sacre de Napoléon ; Code civil de 1804, articles 8 et 213)',
      fiche: 'CM1 et CM2',
      coop: 'Rappel à deux avant la mise en commun ; la trace est complétée seul, puis vérifiée avec son voisin',
      diff: [['Table d\'appui', 'relire la fiche de lundi avec l\'enseignant ; trace et frise seulement'], ['CM2', 'exercice 4 : l\'esclavage rétabli en 1802']],
      phases: [
        ['Rappel', '6 min', '« Comment Bonaparte est-il devenu empereur ? » Deux élèves racontent à partir du tableau de David ; on corrige ensemble.', 'Racontent, complètent'],
        ['Trace', '10 min', 'Fait compléter, puis lire à voix haute. Montre la préfecture sur le plan de Moulins.', 'Complètent la fiche'],
        ['Frise', '8 min', '« Une petite graduation, c\'est un an » (lien avec la droite graduée du matin). Fait poser les étiquettes sur la frise de la classe.', 'Placent les cinq dates'],
        ['Vrai ou faux', '6 min', 'Corrige à l\'oral ; CM2 : lit l\'exercice 4.', 'Justifient par un document ou une date'],
      ],
      trace: [TRACE.replace(/[[\]]/g, '')],
      corrige: [
        'Ex. 1 : ' + TROUS.join(', ') + '.',
        'Ex. 2 : ' + FRISE.map(([a, e]) => `${a} : ${e}`).join(' ; ') + ' (1789 : 4 graduations après 1785 ; 1792 : 2 après 1790 ; 1799 : juste avant 1800 ; 1804 : juste avant 1805 ; 1815 : sur le grand trait).',
        'Ex. 3 : a. faux (c\'est l\'inverse : 1789, puis 1804) ; b. vrai (il a été beaucoup changé depuis) ; c. faux (article 213 : la femme devait obéir à son mari).',
        'Ex. 4 (CM2) : la liberté et l\'égalité (Déclaration de 1789, article 1 : « Les hommes naissent et demeurent libres et égaux en droits »).',
      ],
      note: 'Rester factuel : Napoléon est admiré et critiqué ; on montre ce que disent les documents. Semaine prochaine (P2 S7) : géographie.',
    },
    {
      h: '15h30-16h00', dom: 'EMC', titre: 'conseil de classe',
      comp: 'Coopérer, prendre part à la vie de la classe (conseil coopératif, Oury et Vasquez) ; CM1 faire société, CM2 vivre en République',
      obj: 'Tenir le conseil de la semaine ; formuler une règle de classe à partir du débat d\'hier sur la laïcité ; organiser la dernière semaine avant les vacances.',
      crit: ['le conseil suit l\'ordre du jour', 'une décision est votée et notée dans le cahier du conseil'],
      mat: 'Cahier du conseil ; notes du secrétaire (débat de jeudi) ; boîte à messages',
      coop: 'Conseil avec rôles tournants (président, secrétaire, gardien du temps)',
      phases: [
        ['Retour sur le débat', '7 min', 'Le secrétaire relit la phrase retenue jeudi. « Comment, dans notre classe, chacun est-il libre de penser ce qu\'il veut sans être moqué ni forcé ? » Une règle, écrite en positif.', 'Proposent, votent'],
        ['Conseil', '18 min', 'Ordre du jour : félicitations, critiques, propositions ; suivi de la décision du 4 décembre.', 'Président, secrétaire et gardien du temps tiennent leur rôle'],
        ['Dernière semaine', '5 min', 'Interview en anglais, chant de fin d\'année, rangement : qui fait quoi ?', 'Se répartissent les tâches'],
      ],
      note: 'Aucun élève n\'est interrogé sur ses croyances. Situation personnelle évoquée (moquerie, mise à l\'écart) : la recueillir après le conseil et suivre le protocole de l\'école.',
    },
  ],
  fiches: [
    {
      dom: 'Vocabulaire', niv: 'Tous', titre: 'Au sens propre ou au sens figuré ?', b: [
        { t: 'consigne', n: 1, x: 'Écris P (sens propre) ou F (sens figuré) pour le mot en gras.' },
        { t: 'table', head: ['Phrase', 'P ou F'], w: [8900, 1300], h: 300, rows: SENS.map(([s], i) => [`${i + 1}. ${s}`, '']) },
        { t: 'consigne', n: 2, x: 'Écris la lettre du sens qui convient.' },
        { t: 'table', head: ['Expression', 'Lettre', 'Sens'], w: [3900, 1100, 5200], h: 300, rows: EXPR.map(([e], i) => [e, '', `${'abcdef'[i]}. ${EXPR[ORDRE[i]][1]}`]) },
        { t: 'consigne', n: 3, x: 'Choisis une expression (ou deux). Écris une phrase qui fait deviner son sens.' },
        { t: 'lignes', n: 2 },
        { t: 'consigne', n: 4, x: 'CM2 : trouve trois autres sens ou emplois du mot pont ou du mot barre.' },
        { t: 'lignes', n: 1 },
      ],
    },
    {
      dom: 'Mathématiques', niv: 'CM1', titre: 'Bilan : comparer, ranger, encadrer', b: [
        { t: 'consigne', n: 1, x: 'Écris <, > ou =.' },
        { t: 'calc', cols: 3, x: B1.ex1.map(([a, b]) => `${a} …… ${b}`) },
        { t: 'consigne', n: 2, x: 'Range dans l\'ordre croissant : ' + B1.ex2.join(' ; ') },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 3, x: 'Encadre entre deux nombres entiers qui se suivent.' },
        { t: 'calc', cols: 2, x: B1.ex3.map(s => `…… < ${s} < ……`) },
        { t: 'consigne', n: 4, x: 'Écris les nombres C et D. Place 6,5 et 6,75 sur la droite.' },
        { t: 'img', src: IMG('droite_6_7_CD.png'), w: 620, h: 70 },
        { t: 'p', x: 'C = ……………    D = ……………' },
        { t: 'consigne', n: 5, x: 'Voici la masse de quatre poissons. Range-les du plus lourd au plus léger.' },
        { t: 'p', x: B1.ex5.map(([n, m]) => `${n} : ${m} kg`).join('   ·   ') },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 6, x: 'Tom dit : « 5,12 est plus grand que 5,9, car 12 est plus grand que 9. » A-t-il raison ? Explique.' },
        { t: 'lignes', n: 2 },
        { t: 'consigne', x: 'Pour aller plus loin : écris un nombre entre 6,2 et 6,3. ……………' },
      ],
    },
    {
      dom: 'Mathématiques', niv: 'CM2', titre: 'Bilan : comparer, ranger, encadrer, intercaler', b: [
        { t: 'consigne', n: 1, x: 'Écris <, > ou =.' },
        { t: 'calc', cols: 3, x: B2.ex1.map(([a, b]) => `${a} …… ${b}`) },
        { t: 'consigne', n: 2, x: 'Range dans l\'ordre décroissant : ' + B2.ex2.join(' ; ') },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 3, x: 'Encadre au dixième.' },
        { t: 'calc', cols: 2, x: B2.ex3.map(s => `…… < ${s} < ……`) },
        { t: 'consigne', n: 4, x: 'Intercale un nombre.' },
        { t: 'calc', cols: 2, x: B2.ex4.map(([a, b]) => `${a} < …… < ${b}`) },
        { t: 'consigne', n: 5, x: 'Écris les nombres G et H. Place 7,15 et 7,105 sur la droite.' },
        { t: 'img', src: IMG('droite_71_72_GH.png'), w: 620, h: 70 },
        { t: 'p', x: 'G = ……………    H = ……………' },
        { t: 'consigne', n: 6, x: 'Course de natation (50 m) : voici les temps, en secondes. Classe les nageurs du 1er au 4e.' },
        { t: 'p', x: B2.ex6.map(([n, m]) => `${n} : ${m} s`).join('   ·   ') },
        { t: 'lignes', n: 1 },
        { t: 'consigne', x: 'Pour aller plus loin : quel est le plus petit nombre à trois chiffres après la virgule entre 7,1 et 7,2 ? et le plus grand ?' },
        { t: 'lignes', n: 1 },
      ],
    },
    {
      dom: 'Dictée bilan', niv: 'Étayage au choix', n1: true, titre: 'Dictée bilan', b: [
        { t: 'p', x: 'J\'écoute la dictée. Je complète les mots.' },
        { t: 'texte', fill: 'FFF8E7', x: ['Les vieill…… maison…… de l\'île sembl……… abandonn……… .', 'Lucy est entr…… d……… la maison des Pestifér……… .', 'P……dant longt……ps, le v……… a fait tr……bl…… les volet…… .', 'Ils finiss……… leur repas et sort……… dans le v……… .'] },
        { t: 'consigne', n: 1, x: 'J\'entoure les auxiliaires être et avoir.' },
        { t: 'consigne', n: 2, x: 'Je trace les flèches d\'accord.' },
      ],
    },
    {
      dom: 'Orthographe', niv: 'Tous', titre: 'en ou em : je m\'entraîne', b: [
        { t: 'consigne', n: 1, x: 'Complète avec en ou em. Regarde bien la lettre qui suit.' },
        { t: 'calc', cols: 2, x: NM.map(m => m[0].replace('…', '……')) },
        { t: 'consigne', n: 2, x: 'Range les mots : entend-on [ɑ̃] à la fin du mot ?' },
        { t: 'p', x: ENT.map(e => e[0]).join(' · ') },
        { t: 'table', head: ['J\'entends [ɑ̃] à la fin', '-ent ne s\'entend pas (verbe au pluriel)'], w: [5100, 5100], h: 900, rows: [['', '']] },
        { t: 'consigne', n: 3, x: 'Écris le féminin, puis l\'adverbe. Exemple : lent → lente → lentement' },
        { t: 'calc', cols: 2, x: ADV.map(a => `${a[0]} → ………… → ……………………`) },
        { t: 'consigne', n: 4, x: 'CM2 : forme un verbe avec en- ou em-. Exemple : la barque → embarquer' },
        { t: 'calc', cols: 2, x: PREF.map(p => `${p[0]} → ……………………`) },
        { t: 'consigne', n: 5, x: 'Dictée des dix mots de la semaine.' },
        { t: 'lignes', n: 4 },
      ],
    },
    {
      dom: 'EPS', niv: 'Tous', titre: 'Mon bilan de course', b: [
        { t: 'p', x: 'Mon temps cible pour un tour : ……………… s' },
        { t: 'table', head: ['', 'Tour 1', 'Tour 2', 'Tour 3'], w: [3000, 2400, 2400, 2400], h: 480, center: true, rows: [['Mon temps', '', '', ''], ['Écart avec mon temps cible', '', '', '']] },
        { t: 'consigne', x: 'Je coche ce qui est vrai pour moi.' },
        { t: 'table', head: ['Je sais…', 'Pas encore', 'Parfois', 'Toujours'], w: [5400, 1600, 1600, 1600], h: 480, rows: [['courir trois tours sans m\'arrêter', '', '', ''], ['garder la même allure', '', '', ''], ['franchir les haies sans ralentir', '', '', ''], ['chronométrer et encourager mon camarade', '', '', '']] },
        { t: 'consigne', x: 'Aujourd\'hui, je réussis mieux qu\'en novembre à…' },
        { t: 'lignes', n: 2 },
        { t: 'consigne', x: 'Une réussite vue par mon observateur :' },
        { t: 'lignes', n: 1 },
      ],
    },
    {
      dom: 'Histoire', niv: 'CM1 et CM2', titre: 'Ce que je retiens : Napoléon Bonaparte', b: [
        { t: 'consigne', n: 1, x: 'Complète avec : préfet · lois · Empire · République · Moulins · pouvoir · femmes · Code civil · empereur' },
        { t: 'texte', x: TRACE.replace(/\[[^\]]+\]/g, '………………') },
        { t: 'consigne', n: 2, x: 'Une petite graduation = un an. Place : 1789 prise de la Bastille · 1792 République · 1799 Bonaparte prend le pouvoir · 1804 sacre de Napoléon · 1815 Waterloo' },
        { t: 'img', src: IMG('frise_1785_1820.png'), w: 620, h: 98 },
        { t: 'consigne', n: 3, x: 'Vrai ou faux ? Corrige ce qui est faux.' },
        { t: 'p', x: ['a. Le sacre de Napoléon a lieu avant la prise de la Bastille. …………………………', 'b. Le Code civil existe encore aujourd\'hui. …………………………', 'c. En 1804, la femme et le mari ont les mêmes droits. …………………………'] },
        { t: 'consigne', n: 4, x: 'CM2 : en 1802, Bonaparte rétablit l\'esclavage dans des colonies. Quelles idées de 1789 abandonne-t-il ?' },
        { t: 'lignes', n: 1 },
      ],
    },
  ],
  _verif: { B1, B2, RAPPELS, NM, ENT, ADV, PREF, SENS, EXPR, ORDRE, DICTEE_CM1, DICTEE_CM2, OBS_CM1, OBS_CM2, TRACE, TROUS, poissons, nageurs },
};
