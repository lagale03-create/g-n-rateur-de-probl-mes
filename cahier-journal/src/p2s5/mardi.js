// Mardi 1er décembre 2026 (P2 S5, S12). Écrit le lundi 30 novembre au soir (tâche planifiée), d'après le planning de la semaine,
// le cadrage validé du 12 novembre, plan_P2.md (corpus de GN des chapitres 10 à 14 et relevés du chapitre 15) et la semaine modèle p2s3 / p2s4.
const { IMG, verbeDuJour, MONTER, PHRASES, chasse } = require('./commun');
const O = require('./ortho');

const PHRASE = PHRASES.Mardi; // « Les passagers sont montés sur le pont. »
const COMP_ORTHO = 'Orthographe lexicale : correspondances phonème-graphèmes, régularités de position ; écrire sans erreur les mots fréquents (programmes 2025, Éduscol)';

// Grammaire : corpus de GN (relevés vérifiés dans le texte, lucy-lost/plan_P2.md ; chapitre entre parenthèses) et leur transformation en nombre.
// [GN, chapitre, GN transformé, mots qui ne changent pas (complément du nom)]
const GN = [
  ['la grande marée', 12, 'les grandes marées', ''],
  ['les grands navires', 15, 'le grand navire', ''],
  ['un bateau à rames', 11, 'des bateaux à rames', 'à rames'],
  ['son chant de marin', 11, 'ses chants de marin', 'de marin'],
  ['ces nappes de brouillard', 15, 'cette nappe de brouillard', 'de brouillard'],
  ['la table de la cuisine', 12, 'les tables de la cuisine', 'de la cuisine'],
  ['des coups de baguette', 13, 'un coup de baguette', 'de baguette'],
  ['une tasse de thé', 10, 'des tasses de thé', 'de thé'],
  ['la cour de récréation', 13, 'les cours de récréation', 'de récréation'],
  ['son hangar à bateau', 10, 'ses hangars à bateau', 'à bateau'],
  ['sa table de chevet', 15, 'ses tables de chevet', 'de chevet'],
  ['la grille de l\'école', 12, 'les grilles de l\'école', 'de l\'école'],
];
const GN_CM1 = GN.slice(0, 8), GN_CM2 = GN.slice(8);
// Changement de genre : on remplace le nom, la chaîne suit
const GENRE = [['un ciel bleu', 10, 'une mer', 'une mer bleue'], ['le grand navire', 15, 'la barque', 'la grande barque'], ['une nouvelle élève', 13, 'un élève', 'un nouvel élève']];

// Texte documentaire écrit pour la classe (aucun extrait d'ouvrage). Paragraphes numérotés pour la stratégie « idée principale ».
// Faits vérifiés : métaux conducteurs (cuivre des fils), isolants usuels, air sec isolant, eau du robinet faiblement conductrice,
// tension des prises en France 230 V, pile plate 4,5 V sans danger. Le graphite n'est pas cité : c'est le résultat de l'expérience de jeudi.
const DOC = [
  '**Conducteurs et isolants**',
  'Pourquoi les fils électriques sont-ils entourés de plastique ? Pourquoi ne faut-il jamais toucher une prise avec un objet en métal ?',
  '① Le courant électrique ne traverse pas toutes les matières. Certaines matières le laissent passer : ce sont des conducteurs. D\'autres l\'arrêtent : ce sont des isolants. Pour le savoir, on place l\'objet dans un circuit avec une pile et une lampe : si la lampe brille, la matière de l\'objet est conductrice.',
  '② Les métaux sont de bons conducteurs. Le cuivre, le fer et l\'aluminium laissent bien passer le courant. Le cuivre est l\'un des meilleurs : c\'est pour cela qu\'on le trouve à l\'intérieur des fils électriques.',
  '③ Le plastique, le caoutchouc, le verre, le bois sec et le papier sont des isolants. Autour des brins de cuivre, une gaine en plastique empêche le courant de passer dans nos mains quand nous touchons le fil. Les outils des électriciens ont, eux aussi, des manches isolants.',
  '④ L\'air sec est un isolant : quand on écarte les deux pinces du testeur, la lampe s\'éteint, car le courant ne traverse pas l\'air. L\'eau du robinet, au contraire, conduit un peu le courant. C\'est pourquoi on ne touche jamais un appareil électrique branché avec des mains mouillées.',
  '⑤ Le corps humain, lui aussi, laisse passer le courant. Avec une pile de 4,5 volts, comme celles de la classe, il n\'y a aucun danger. Mais le courant des prises de la maison, de 230 volts, est très dangereux : il peut blesser gravement. On ne met jamais un objet dans une prise.',
];
const LEGENDE = 'Document : un fil électrique dénudé. Les brins de cuivre (conducteur) sont entourés d\'une gaine en plastique (isolant).';
const IDEES = [
  'Certaines matières laissent passer le courant (les conducteurs), d\'autres l\'arrêtent (les isolants).',
  'Les métaux sont de bons conducteurs (le cuivre des fils électriques).',
  'Le plastique, le caoutchouc, le verre, le bois sec et le papier sont des isolants : ils nous protègent du courant.',
  'L\'air sec est un isolant, mais l\'eau du robinet conduit un peu le courant.',
  'Notre corps conduit le courant : le courant des prises est dangereux, celui d\'une pile de 4,5 V ne l\'est pas.',
];

// Mathématiques : exercices (corrigés recalculés par verif_mardi.py)
const M1 = {
  ex1: [['3 + 4/10 + 7/100', '3,47'], ['25/10', '2,5'], ['108/100', '1,08'], ['6/100', '0,06'], ['5 + 9/10', '5,9'], ['1 254/100', '12,54']],
  ex2: ['3,47', '12,5', '0,06', '40,08'],
  ex3: [['7,25', '7 + 2/10 + 5/100'], ['0,9', '9/10'], ['10,03', '10 + 3/100'], ['16,4', '16 + 4/10']],
  ex5: [['1,8 = 1,80', 'vrai'], ['0,5 = 0,05', 'faux'], ['2,30 = 2,3', 'vrai'], ['4,07 = 4,7', 'faux']],
};
const M2 = {
  ex1: [['2 345/1 000', '2,345'], ['4 + 6/1 000', '4,006'], ['75/1 000', '0,075'], ['12 + 3/10 + 4/1 000', '12,304'], ['1 005/100', '10,05'], ['3/1 000', '0,003']],
  ex2: ['0,406', '20,003', '7,25', '105,1'],
  ex3: [['5,028', '5 + 2/100 + 8/1 000'], ['0,307', '3/10 + 7/1 000'], ['13,45', '1 345/100'], ['6,105', '6 105/1 000']],
  ex5: [['0,406 = 0,46', 'faux'], ['3,500 = 3,5', 'vrai'], ['2,07 = 2,070', 'vrai'], ['1,1 = 1,01', 'faux']],
};
// Tableau de numération : chiffres par rang (centaines, dizaines, unités, dixièmes, centièmes, millièmes)
function rangs(x) { const [e, d = ''] = x.split(','); const ent = e.padStart(3, ' ').split('').map(c => c === ' ' ? '' : c); const dec = d.padEnd(3, ' ').split('').map(c => c === ' ' ? '' : c); return [...ent, ...dec]; }
const tabNum = (l, millieme) => l.map(x => { const r = rangs(x); return millieme ? [x, ...r] : [x, ...r.slice(1, 5)]; });

module.exports = {
  jour: 'Mardi', date: '1er décembre', num: '02',
  lead: 'Journée de formulation : le participe passé avec être en dictée (monter), les chaînes d\'accord dans le groupe nominal (1/3, observation du corpus de Lucy Lost), l\'écriture à virgule institutionnalisée dans le tableau de numération (CM2 : millièmes), les constats et la trace du son [ɑ̃]. Lecture documentaire « Conducteurs et isolants » (idée principale d\'un paragraphe), suite de Stick Man, lutte avec arbitre et observateur, paysage d\'île (verbalisation et œuvre), colonne ⚠ du présent en entraînement.',
  externes: [
    ['Lecture', 'Lucy Lost, chapitre 15 (livre ou textes adaptés) pour la chasse au mot de la semaine', '● ●● ●●●'],
    ['Anglais', 'Album Stick Man (Julia Donaldson, illustrations Axel Scheffler) et flashcards des lieux et personnages de la partie lue', 'à fournir'],
    ['Arts plastiques', 'Reproduction de Claude Monet, « Les Rochers de Belle-Île, la Côte sauvage » (1886, musée d\'Orsay) à projeter', 'à fournir'],
  ],
  seances: [
    verbeDuJour(MONTER, PHRASE,
      'Fait lire « sont montés » : être laisse passer l\'accord avec le sujet « les passagers » (masculin pluriel : s). Contraste avec hier : « a quitté » (avoir bloque). Colonne -er du présent : je monte, tu montes, il monte. Futur : je monterai (le e de l\'infinitif reste, muet). Passé simple : il monta, ils montèrent. CM2 : « ils ont monté les bagages » (avoir et un COD : pas d\'accord ici, le COD est placé après).'),
    {
      h: '8h40-8h55', dom: 'Dictée réflexive', titre: 'participe passé avec être : accord ; le groupe nominal',
      comp: 'Orthographe grammaticale : accord du participe passé employé avec être, accords dans le groupe nominal (Brissaud et Cogis)',
      obj: 'Expliquer pourquoi « montés » prend un s ; justifier le pluriel de « les passagers » par la chaîne d\'accord ; écrire « le pont » avec sa lettre muette.',
      crit: ['montés : s justifié par le sujet « les passagers » et l\'auxiliaire être', 'passagers : s du pluriel (chaîne les → passagers) et deux s au milieu', 'le pont : t muet (le ponton, le pontonnier)'],
      mat: 'Cahier d\'essai ; affiche « avoir bloque, être laisse passer » ; codes d\'accord de la classe (flèches) ; pas de fiche',
      ref: 'Brissaud et Cogis (dictée réflexive, négociation graphique) ; progression de grammaire P2 : chaînes d\'accord dans le GN (observation du corpus à 9h10)',
      coop: 'Négociation à égalité en binômes, puis confrontation collective des variantes',
      phases: [
        ['Dictée', '3 min', `Dicte : « ${PHRASE} »`, 'Écrivent seuls'],
        ['Binômes', '4 min', '« Comparez, entourez ce qui diffère, mettez-vous d\'accord et préparez une justification. »', 'Discutent, justifient'],
        ['Collectif', '8 min', 'Écrit les variantes sans juger. Fait entourer l\'auxiliaire : sont (être). « Qui est monté ? » les passagers : masculin pluriel, flèche du sujet vers montés. Contraste avec la phrase d\'hier : « Le grand paquebot a quitté le port » (avoir bloque). Puis les mots : passagers (passage, passer : deux s pour faire [s] entre deux voyelles) ; le pont (t muet : le ponton). « On entend le pluriel ? » Seul « les » le dit à l\'oral : à l\'écrit, toute la chaîne le marque (lien avec la grammaire de 9h10).', 'Entourent, tracent la flèche, justifient par l\'affiche'],
      ],
      corrige: [PHRASE, 'Erreurs attendues : « monté » (accord oublié), « montées » (le sujet « les passagers » est masculin pluriel), « sont monter » (infinitif : remplacer par « sont descendus »), « passager » sans s, « pasagers », « le pon ».'],
      note: 'La phrase vient des dictées de la semaine (annee/dictees.py, S12) ; le cadre du paquebot est celui du chapitre 15, sans citer le roman.',
    },
    { h: '8h55-9h10', dom: 'Calcul mental' },
    {
      h: '9h10-9h55', dom: 'Grammaire', titre: 'les chaînes d\'accord dans le groupe nominal (1/3) : observation du corpus',
      comp: 'Maîtriser les chaînes d\'accord dans le groupe nominal ; identifier les constituants du GN et les classes de mots (programmes 2025)',
      obj: 'Observer un corpus de GN tirés de Lucy Lost, le transformer (nombre, genre) et repérer qui commande l\'accord (le nom) et qui le reçoit (déterminant, adjectif) ; CM2 : constater que le complément du nom ne s\'accorde pas avec le nom qu\'il complète. Formuler des hypothèses, sans règle encore.',
      crit: ['8 GN transformés sur 8 (CM1) ou 12 sur 12 (CM2), chaîne entière modifiée', 'dans chaque GN, le nom noyau est entouré et les flèches partent de lui', 'au moins une hypothèse écrite par groupe avec deux exemples', 'CM2 : « à rames », « de baguette » ne changent pas, et l\'élève dit pourquoi'],
      mat: 'Affiche du corpus de GN (Lucy Lost, chapitres 10 à 15, voir plan_P2) ; étiquettes des classes de mots ; flèches de couleur ; fiche « Les chaînes d\'accord : j\'observe » ; trace du groupe nominal (24 novembre)',
      ref: 'Démarche de grammaire de la classe (4 mardis : observation, affinement, institutionnalisation, entraînement) ; Brissaud et Cogis (chaînes d\'accord, marques de l\'oral et de l\'écrit) ; manipulations (changement de nombre, remplacement du nom)',
      fiche: 'Tous (exercices 4 et 5 pour les CM2)',
      coop: 'Groupes hétérogènes de quatre : on transforme chacun deux GN, on vérifie ceux des autres, on se met d\'accord sur une hypothèse',
      phases: [
        ['Rappel', '5 min', 'Relit l\'affiche du groupe nominal (trace du 24 novembre) ; ajoute les GN des chapitres 10 à 15. « Dans le GN, quel mot est le chef ? »', 'Rappellent : nom noyau, déterminant, adjectif ; CM2 : complément du nom'],
        ['Transformer', '12 min', '« Écrivez chaque GN au pluriel, ou au singulier s\'il est au pluriel. Entourez les lettres qui ont changé. » Ne valide pas. Relance : « Qu\'est-ce qui a déclenché tous ces changements ? »', 'Exercice 1, puis vérification croisée dans le groupe'],
        ['Trier', '8 min', '« Dans quels GN tous les mots ont-ils changé ? Dans lesquels un ou plusieurs mots sont restés pareils ? »', 'Exercice 2 : trient, nomment les mots restés pareils'],
        ['Changer le nom', '7 min', 'Remplacer le nom par un nom de l\'autre genre (exercice 3). Fait remarquer « un nouvel élève » ⚠ : l\'adjectif nouveau devient nouvel devant une voyelle ; « élève » ne change pas, mais le déterminant et l\'adjectif disent son genre.', 'Transforment, comparent'],
        ['Hypothèses', '10 min', 'Recueille les hypothèses et les écrit telles quelles sur l\'affiche « Ce que nous avons remarqué ». Fait tester chacune sur un GN du corpus ; question de l\'oral : « la grande marée / les grandes marées : qu\'entend-on ? » Seul le déterminant s\'entend, l\'écrit marque toute la chaîne.', 'Formulent, testent, rangent les contre-exemples'],
        ['Bilan', '3 min', '« La semaine prochaine, on mettra ces hypothèses à l\'épreuve sur de nouveaux GN. »', 'Recopient une hypothèse dans le cahier de grammaire'],
      ],
      diff: [['Table d\'appui', 'les quatre premiers GN, étiquettes des classes de mots posées sous chaque mot, transformation à l\'oral puis à l\'écrit'], ['CM1', 'exercices 1, 2 et 3 (8 GN)'], ['CM2', '4 GN de plus et exercices 4 et 5 : le complément du nom et son accord propre'], ['Pour aller plus loin', 'trouver dans le chapitre 15 un GN où un adjectif est placé avant le nom et un autre après, et les mettre au pluriel']],
      trace: ['Pas de règle aujourd\'hui (observation). Affiche « Ce que nous avons remarqué », par exemple : « Quand le nom change de nombre, le déterminant et l\'adjectif changent aussi. » ; « C\'est le nom qui commande : on change le nom, tout le groupe suit. » ; « Les mots après de ou à ne changent pas toujours. » (CM2) ; « À l\'oral, on n\'entend souvent que le déterminant. »'],
      corrige: [
        'Ex. 1 (CM1) : ' + GN_CM1.map(g => `${g[0]} → ${g[2]}`).join(' ; ') + '.',
        'Ex. 1 (CM2, en plus) : ' + GN_CM2.map(g => `${g[0]} → ${g[2]}`).join(' ; ') + '.',
        'Ex. 2 : tous les mots changent dans la grande marée et les grands navires ; un ou des mots restent pareils dans ' + GN.filter(g => g[3]).map(g => `${g[0]} (${g[3]})`).join(', ') + '. Bateau → bateaux : pluriel en x (le nom change quand même).',
        'Ex. 3 : ' + GENRE.map(g => `${g[0]} → ${g[3]}`).join(' ; ') + ' (⚠ nouvel devant une voyelle).',
        'Ex. 4 (CM2) : « à rames », « de baguette » complètent le nom mais ne s\'accordent pas avec lui : un bateau à rames (il y a plusieurs rames, même pour un seul bateau) ; des coups de baguette (une seule baguette donne tous les coups). Le complément du nom a son propre nombre, qui dépend du sens.',
        'Ex. 5 (CM2, exemples) : un panier de pommes, une boîte de crayons (pluriel) ; une tasse de thé, un verre d\'eau (singulier) ; accepter toute réponse dont le sens est justifié.',
      ],
      note: 'Corpus : GN des chapitres 10 à 14 et relevés du chapitre 15 (lucy-lost/plan_P2.md, vérifiés dans le texte), reproduits ici en courts relevés seulement. « Un petit bonhomme » (chapitre 10) est laissé de côté (pluriel irrégulier : des bonshommes). Séance 2/3 (affinement) mardi 8 décembre, 3/3 (institutionnalisation et entraînement) mardi 15 décembre.',
    },
    { h: '9h55-10h15', dom: 'Problème du jour' },
    {
      h: '10h30-11h10', dom: 'Mathématiques', titre: 'l\'écriture à virgule dans le tableau de numération (CM2 : millièmes) : institutionnalisation',
      comp: 'Comprendre et utiliser les nombres décimaux : lien entre fractions décimales et écriture à virgule, valeur des chiffres selon leur rang (programmes 2025)',
      obj: 'Formuler ce qui a été découvert hier avec le message en cases : la virgule sépare la partie entière de la partie décimale, chaque chiffre après la virgule a un rang (dixièmes, centièmes ; CM2 millièmes) ; passer d\'une écriture à l\'autre (fraction, décomposition, virgule) et lire un nombre décimal dans le tableau de numération.',
      crit: ['5 écritures à virgule justes sur 6', 'les chiffres sont placés au bon rang dans le tableau, zéro compris', 'le chiffre d\'un rang donné est trouvé', 'vrai ou faux : 3 réponses justes sur 4 avec une justification'],
      mat: 'Affiche du tableau de numération (unités de mille à millièmes) ; bandes unité ; messages d\'hier ; fiche « L\'écriture à virgule » (CM1) ou « L\'écriture à virgule jusqu\'aux millièmes » (CM2)',
      ref: 'Institutionnalisation (Brousseau) : décontextualiser le savoir construit dans la situation de lundi ; Perrin-Glorian (des fractions décimales aux décimaux) ; ERMEL CM1-CM2',
      fiche: 'CM1 et CM2',
      coop: 'Application seul, puis vérification en binôme avec le tableau de numération ; table d\'appui ouverte',
      phases: [
        ['Rappels', '8 min', 'Calcul posé : CM1 4 506 − 1 879 ; CM2 307 × 48. Numération : « combien de dizaines dans 4 375 ? »', 'Calculent, répondent'],
        ['Retour sur hier', '6 min', 'Reprend la question du jour : 1,08 et 1,8 (CM2 : 0,406 et 0,46). Fait placer les deux nombres dans le tableau : le zéro garde la place des dixièmes.', 'Placent, justifient avec les bandes'],
        ['Institutionnalisation', '10 min', 'Écrit la trace avec la classe, à partir des messages réussis d\'hier : 3 + 4/10 + 7/100 = 347/100 = 3,47. Lien avec la monnaie (problème du jour) : 18,90 € = 18 € et 90 centimes ; un centime est un centième d\'euro.', 'Complètent la trace sur la fiche, donnent des exemples'],
        ['Application', '16 min', 'Commence avec les élèves de la table d\'appui (tableau de numération et bandes sous les yeux) ; corrige l\'exercice 1 à mi-parcours.', 'Exercices 1 à 5 (CM1 : 6)'],
      ],
      diff: [['Table d\'appui', 'tableau de numération individuel ; exercices 1, 2 et 4 seulement'], ['CM2', 'fiche millièmes : zéros intercalés, nombre de centièmes ou de millièmes dans un décimal'], ['Pour aller plus loin', 'CM1 : écrire tous les nombres qu\'on peut faire avec les chiffres 3, 0, 5 et une virgule ; CM2 : 4,56 = … centièmes = … millièmes']],
      trace: [
        'Un nombre décimal peut s\'écrire avec une fraction décimale, avec une décomposition ou avec une virgule : 3 + 4/10 + 7/100 = 347/100 = 3,47.',
        'La virgule se place juste après le chiffre des unités : elle sépare la partie entière (3) de la partie décimale (47).',
        'Après la virgule, le 1er chiffre est celui des dixièmes, le 2e celui des centièmes (CM2 : le 3e celui des millièmes). Le zéro garde la place : 1,08 = 1 + 8/100 ; 1,8 = 1 + 8/10.',
        'On peut ajouter ou enlever un zéro à la fin de la partie décimale sans changer le nombre : 1,8 = 1,80. Mais pas au milieu : 4,07 ≠ 4,7.',
        'On lit : 3,47 « trois unités et quarante-sept centièmes » (ou « trois virgule quarante-sept »).',
      ],
      corrige: [
        'Rappels : 4 506 − 1 879 = 2 627 ; 307 × 48 = 14 736 ; 4 375 : 437 dizaines.',
        'CM1, ex. 1 : ' + M1.ex1.map(e => `${e[0]} = ${e[1]}`).join(' ; ') + '.',
        'CM1, ex. 2 (dizaines, unités, dixièmes, centièmes) : ' + tabNum(M1.ex2, false).map(r => `${r[0]} → ${r.slice(1).map(c => c || '·').join(' | ')}`).join(' ; ') + '.',
        'CM1, ex. 3 : ' + M1.ex3.map(e => `${e[0]} = ${e[1]}`).join(' ; ') + '.',
        'CM1, ex. 4 : dans 34,56, chiffre des dixièmes 5, des centièmes 6, des unités 4 ; dans 82,17, chiffre des dixièmes 1.',
        'CM1, ex. 5 : ' + M1.ex5.map(e => `${e[0]} : ${e[1]}`).join(' ; ') + ' (0,5 = 5 dixièmes, 0,05 = 5 centièmes ; 4,07 = 4 + 7/100, 4,7 = 4 + 7/10).',
        'CM1, ex. 6 : 18,90 € = 18 € et 90 centimes ; 2,05 € = 2 € et 5 centimes ; 7 € et 50 centimes = 7,50 €.',
        'CM2, ex. 1 : ' + M2.ex1.map(e => `${e[0]} = ${e[1]}`).join(' ; ') + '.',
        'CM2, ex. 2 (centaines, dizaines, unités, dixièmes, centièmes, millièmes) : ' + tabNum(M2.ex2, true).map(r => `${r[0]} → ${r.slice(1).map(c => c || '·').join(' | ')}`).join(' ; ') + '.',
        'CM2, ex. 3 : ' + M2.ex3.map(e => `${e[0]} = ${e[1]}`).join(' ; ') + '.',
        'CM2, ex. 4 : dans 47,382, chiffre des dixièmes 3, des centièmes 8, des millièmes 2 ; 4,56 = 456 centièmes ; 0,25 = 250 millièmes.',
        'CM2, ex. 5 : ' + M2.ex5.map(e => `${e[0]} : ${e[1]}`).join(' ; ') + '.',
      ],
      note: 'Erreurs attendues : 6/100 écrit 0,6 ; 4 + 6/1 000 écrit 4,6 ou 4,06 (zéros oubliés) ; 1 254/100 écrit 1,254 ; « 0,5 = 0,05 parce qu\'il y a un 5 ». Comparer et ranger les décimaux : semaine prochaine (P2 S6) ; ne pas l\'anticiper ici.',
    },
    {
      h: '11h10-11h30', dom: 'Lecture', titre: 'lecture documentaire : trouver l\'idée principale d\'un paragraphe (conducteurs et isolants)',
      comp: 'Comprendre des textes documentaires ; dégager l\'idée principale d\'un paragraphe et la reformuler (stratégie explicite, Cnesco)',
      obj: 'Pour chaque paragraphe, se demander « De quoi parle-t-il ? Qu\'en dit-il d\'important ? », distinguer l\'idée principale d\'un détail ou d\'un simple sujet, et la reformuler en une phrase.',
      crit: ['au paragraphe ①, le détail et le sujet trop large sont écartés avec une raison', '3 idées principales justes sur 4 (② à ⑤), en une phrase complète', 'CM2 : le paragraphe qui explique le schéma est trouvé'],
      mat: 'Fiches « Conducteurs et isolants » : le document (texte écrit pour la classe et schéma du fil électrique) et les questions, à imprimer en recto verso ; version aménagée en Verdana 14 (questions à choix) ; carnet de chasse ; surligneurs',
      ref: 'Enseignement explicite de la compréhension : modélisation à voix haute, pratique guidée, autonomie (Cèbe et Goigoux ; Cnesco 2016) ; Giasson (idée principale : sujet, idée, détails)',
      fiche: 'Tous (version aménagée pour les lecteurs fragiles)',
      phases: [
        ['Chasse au mot', '2 min', chasse('Mardi'), 'Cherchent dans le chapitre 15, notent dans le carnet'],
        ['Modélisation', '5 min', 'Projette le paragraphe ①. « De quoi parle-t-il ? Du courant et des matières. Qu\'en dit-il d\'important ? Que certaines le laissent passer et d\'autres non. "La lampe brille", c\'est un détail : il sert à expliquer. "L\'électricité", c\'est le sujet, pas une idée. » Fait cocher la bonne réponse de la question 1.', 'Observent, surlignent les mots importants'],
        ['Pratique', '10 min', 'Accompagne les lecteurs fragiles (version aménagée). Rappelle les deux questions ; fait vérifier que la phrase écrite résume tout le paragraphe, pas seulement sa première phrase.', 'Écrivent l\'idée principale des paragraphes ② à ⑤'],
        ['Bilan', '3 min', '« Comment trouve-t-on l\'idée principale ? » Lien avec les sciences : jeudi, on vérifie au testeur nos prévisions de lundi.', 'Formulent la stratégie'],
      ],
      diff: [['Lecteurs fragiles', 'version aménagée (Verdana 14, une question à choix par paragraphe) ; texte lu par l\'enseignant au besoin'], ['CM2', 'question 7 : quel paragraphe explique le schéma ? écrire un intertitre pour le paragraphe ⑤']],
      corrige: [
        'Q1 : c (« Certaines matières laissent passer le courant, d\'autres non. ») ; a est un détail (comment on vérifie), b est le sujet, pas l\'idée.',
        ...IDEES.slice(1).map((x, i) => `Q${i + 2} (paragraphe ${'②③④⑤'[i]}) : ${x}`),
        'Q6 : un conducteur laisse passer le courant (cuivre, fer, aluminium) ; un isolant l\'arrête (plastique, caoutchouc, verre, bois sec, papier, air sec).',
        'Q7 (CM2) : le paragraphe ③ (la gaine en plastique autour des brins de cuivre) ; intertitre pour ⑤, par exemple « Attention, danger ! » ou « Notre corps et le courant ».',
        'Version aménagée : 1 b ; 2 a ; 3 b ; 4 c ; 5 a.',
      ],
      note: 'Texte documentaire rédigé pour la classe (aucun extrait d\'ouvrage). La mine de crayon (graphite) n\'est volontairement pas citée : c\'est le résultat attendu de l\'expérience de jeudi (prévisions faites lundi). Chasse au mot du jour : relevés en attente (texte du chapitre 15 non disponible ici) ; les vérifier avec les élèves dans le livre.',
    },
    {
      h: '11h30-12h00', dom: 'Anglais', titre: 'Stick Man : la suite du voyage, compréhension orale ; th',
      comp: 'Écouter et comprendre un récit court (album) ; phonologie : le son th (programme de langues vivantes, cours moyen)',
      obj: 'Anticiper puis comprendre la partie suivante de l\'album (où va Stick Man, qui le prend, ce qu\'on fait de lui) en s\'appuyant sur les images et les mots clés ; redire le refrain du personnage ; prononcer th dans the, this, three, the first of December.',
      crit: ['l\'élève remet dans l\'ordre trois images de la partie lue', 'il montre sur l\'image le lieu ou le personnage nommé', 'th prononcé la langue entre les dents'],
      mat: 'Album Stick Man (Julia Donaldson, illustrations Axel Scheffler) ; flashcards de la famille (lundi) ; flashcards des lieux et personnages de la partie lue (à préparer d\'après l\'album) ; pas de fiche',
      ref: 'Ellis et Brewster (storybook approach : prédiction, relectures, beaucoup de compréhension avant la production) ; récupération espacée',
      phases: [
        ['Rituel', '3 min', '« What day is it today? What\'s the date? » (It\'s Tuesday, the first of December : th !)', 'Répondent'],
        ['Rappel et prédiction', '5 min', 'Revient à la dernière double page lue : « Where is Stick Man? What happens next? » Accepte le français, reformule en anglais.', 'Font des hypothèses'],
        ['Lecture', '10 min', 'Lit la partie suivante de l\'album en montrant les images (trois ou quatre doubles pages : s\'arrêter sur un moment de suspense) ; mime, pointe, répète les mots clés et le refrain du personnage, que la classe redit avec lui.', 'Écoutent, montrent sur l\'image, redisent le refrain'],
        ['Compréhension', '6 min', 'Affiche trois flashcards de la partie lue dans le désordre : « What happens first? Then? » Puis « True or false? » sur deux phrases simples qu\'il formule à partir des images.', 'Remettent les images dans l\'ordre, répondent avec le pouce'],
        ['Phonologie', '6 min', 'Th sonore (the, this, that, mother) et th sourd (three, thank you, the third, the first of December : le th de « first » n\'existe pas, piège !). Jeu : je dis un mot, on lève la main s\'il y a th.', 'Répètent, lèvent la main'],
      ],
      diff: [['Élèves timides', 'répondent avec les flashcards ou le pouce'], ['CM2', 'raconter la partie lue en deux phrases avec first, then']],
      corrige: ['Ordre et vrai / faux : d\'après la partie lue par Pierre (l\'album n\'est pas reproduit ici).', 'Phonologie : th dans the, this, that, mother, three, thank you, third ; pas de th dans first.'],
      note: 'On n\'utilise que les images et les mots de l\'album lus en classe (pas de texte de l\'album recopié : droits d\'auteur). Garder la fin pour jeudi et vendredi.',
    },
    {
      h: '13h30-13h50', dom: 'Orthographe', titre: 'le son [ɑ̃] (2/4) : des constats à la règle, trace ; mémorisation des dix mots',
      comp: COMP_ORTHO,
      obj: 'À partir du classement de lundi, formuler des constats (graphies, lettre qui suit em et am, -ent à la fin du mot), éprouver des contre-exemples et écrire la trace ; point de morphologie : le féminin des noms de métier en [ɑ̃] révèle la lettre muette (marchand, marchande). Mémoriser les dix mots.',
      crit: ['les quatre graphies sont nommées avec un exemple', 'la règle m devant m, b, p est justifiée par trois mots', '-ent des verbes (ils pensent) est distingué de -ent des noms (le vent)', 'CM2 : trois féminins de noms de métier écrits juste'],
      mat: 'Feuilles « Notre classement » de lundi ; fiche « Le son [ɑ̃] : des constats à la règle » ; affiche des dix mots ; répertoire orthographique',
      ref: 'Démarche inductive (Brissaud et Cogis : observer, classer, formuler, éprouver) ; Catach ; Éduscol (dix mots, mémorisation explicite ; morphologie de la période : féminin des noms de métier)',
      fiche: 'Tous',
      coop: 'Binômes : on répond aux questions avec la feuille de classement de son groupe ; un porte-parole par question',
      phases: [
        ['Rappel', '2 min', 'Affiche le classement de la classe (corrigé de lundi) : en, an, em, am, et les trois intrus.', 'Vérifient la feuille de leur groupe'],
        ['Constats en binômes', '6 min', 'Distribue la fiche : « Quelle lettre suit em, am ? Et en, an ? Que se passe-t-il à la fin de ils pensent, de le vent ? »', 'Répondent aux questions 1 à 4'],
        ['Mise en commun', '5 min', 'Recueille les constats ; met à l\'épreuve : chambre, temps, campagne, ensemble (m devant m, b, p) ; contre-exemples à examiner : chien (en fait [ɛ̃]), femme ([a]). Morphologie : marchand → marchande, commerçant → commerçante : le féminin fait entendre la lettre muette du masculin.', 'Proposent, contestent avec des exemples'],
        ['Trace écrite', '3 min', 'Écrit la trace ; elle sera mise à l\'épreuve jeudi dans la dictée réflexive.', 'Complètent la trace sur la fiche'],
        ['Mémorisation des dix mots', '4 min', 'Mémorisation explicite (cadrage, mardi) : pour chaque mot, regarder, épeler les yeux fermés, cacher, écrire, vérifier. ' + O.dixMots.join(', ') + ' ; CM2 : + ' + O.cm2Plus.join(', ') + '.', 'Épellent, écrivent, vérifient'],
      ],
      diff: [['Table d\'appui', 'questions 1 à 3 seulement, classement corrigé sous les yeux ; les six premiers mots'], ['CM2', 'question 6 : féminins de noms de métier et mot de la famille pour trouver la lettre muette']],
      trace: [
        'Le son [ɑ̃] s\'écrit le plus souvent en ou an : encore, enfant, dans, grand.',
        'Devant m, b, p, on écrit em ou am : le temps, ensemble, la chambre, la campagne, les jambes.',
        'Pour choisir entre en et an, il n\'y a pas de règle sûre : je mémorise le mot, je cherche dans mon répertoire ou un mot de la même famille (enfant, enfance).',
        'À la fin d\'un nom ou d\'un mot invariable, -ent se prononce [ɑ̃] : le vent, le moment, souvent. À la fin d\'un verbe au pluriel, -ent ne se prononce pas : ils pensent, elles parlent.',
        'Pour trouver la lettre muette à la fin du mot, je cherche le féminin ou un mot de la famille : grand → grande ; marchand → marchande ; commerçant → commerçante ; le camp → camper.',
        '⚠ Dans chien, en fait [ɛ̃] ; dans femme, em fait [a].',
      ],
      corrige: [
        '1. en : encore, enfant, pendant, vent ; an : dans, grand, avant, quand ; em : temps, longtemps, ensemble, semblait ; am : chambre, campagne, jambes.',
        '2. Après em et am : m, b ou p (temps, longtemps, semblait, ensemble ; chambre, campagne, jambes).',
        '3. Après en et an : toute autre lettre (d, t, s, c, f, v, g, r…) ou rien (en, an).',
        '4. Le vent, le moment, souvent, présent, argent : -ent fait [ɑ̃] (noms, adjectif, mot invariable). Ils pensent, ils parlent : -ent ne se prononce pas (verbe au pluriel).',
        '5. Intrus : chien ([ɛ̃]), femme ([a]), ils parlent (-ent muet).',
        '6. CM2 : marchand → marchande ; commerçant → commerçante ; savant → savante ; le grand → la grande ; le camp → camper.',
      ],
      note: 'Contre-exemple « examen » (en fait [ɛ̃]) gardé pour les CM2 qui le proposent. Point de morphologie de la période (cadrage : accents et féminin des noms de métier) ; vendredi, dictée des dix mots (8 sur 10 attendus ; CM2 sur 12).',
    },
    {
      h: '13h50-15h00', dom: 'EPS', titre: 'parcours (allure régulière) ; lutte : rôles sociaux, arbitre et observateur',
      comp: 'Conduire et maîtriser un affrontement individuel ; assumer les rôles sociaux (arbitre, observateur) ; courir à allure régulière (programme d\'EPS cycle 3) ; malle USEP des jeux d\'opposition',
      obj: 'Tenir une allure régulière sur le parcours ; en lutte, arbitrer une rencontre (lancer, arrêter, annoncer les points, faire respecter la sécurité) et observer un lutteur avec une grille, puis lui donner un conseil.',
      crit: ['parcours : écart de moins de 5 s entre deux tours', 'arbitre : les trois commandes données au bon moment, les points annoncés justes', 'observateur : la grille remplie pour toute la rencontre et un conseil donné', 'aucune action dangereuse'],
      mat: 'Salle polyvalente ; tapis ; chasubles d\'arbitre ; plots, chronomètres ; fiche « Lutte : je suis observateur » (une par observateur) et carte de l\'arbitre (une par tapis)',
      ref: 'Malle USEP des jeux d\'opposition ; progression de la classe : jeux de déséquilibre, sécurité et arbitrage (S3), rencontres par équipes (S4), rôles sociaux (S5)',
      fiche: 'Une par observateur ; carte de l\'arbitre, une par tapis',
      coop: 'Groupes de trois de gabarits proches sur chaque tapis : deux lutteurs, un arbitre ; un observateur par lutteur dans les groupes de quatre ou cinq ; on change de rôle à chaque rencontre',
      phases: [
        ['Parcours', '15 min', 'Parcours dans la salle (repli prévu par le cadrage) : temps de tour cible ; signal toutes les 30 secondes.', 'Courent en comparant leur temps de tour au temps cible'],
        ['Échauffement lutte', '8 min', 'Jeux de déséquilibre à deux, puis « la tortue ». Rappel des règles de sécurité.', 'S\'échauffent, rappellent les règles'],
        ['Le rôle d\'arbitre', '7 min', 'Présente la carte de l\'arbitre : « Saluez ! Prêts ? Luttez ! », « Stop ! » (sortie, danger, fin), annonce des points (1 retourné, 2 immobilisé 3 s). Démonstration avec deux élèves.', 'Miment les gestes, répètent les commandes'],
        ['Rencontres', '30 min', 'Rencontres d\'une minute, rotation des rôles (lutteur, arbitre, observateur). Observe les arbitres : « Pourquoi as-tu arrêté ? » ; aide les observateurs à formuler un conseil précis.', 'Luttent, arbitrent, observent, donnent un conseil'],
        ['Bilan et retour au calme', '10 min', '« Qu\'est-ce qui est difficile quand on arbitre ? Quel conseil d\'observateur vous a aidé ? » Étirements.', 'Échangent, s\'étirent'],
      ],
      diff: [['Élèves réticents', 'commencent comme arbitre ou observateur, puis luttent à genoux'], ['Élèves experts', 'arbitrer deux tapis voisins avec un adjoint ; lutter à genoux contre un élève debout plus léger']],
      note: 'Sécurité : pas de prise au cou ni à la tête, pas de torsion, on lâche au signal « Stop ! », on salue avant et après. Groupes de gabarits proches.',
    },
    {
      h: '15h00-15h45', dom: 'Arts plastiques', titre: 'matières et textures : un paysage d\'île (3), verbalisation et rencontre d\'une œuvre',
      comp: 'Expérimenter, produire, créer : les effets de la matière et du geste ; s\'exprimer, analyser sa pratique, établir une relation avec celle des artistes (programme d\'arts plastiques, cycle 3)',
      obj: 'Terminer le paysage d\'île (dernières textures, titre) ; présenter sa production en nommant les gestes et les matières et l\'effet recherché ; comparer avec la manière dont un peintre fait sentir la mer et les rochers par la matière.',
      crit: ['la production est terminée et porte un titre', 'l\'élève nomme un geste ou une matière et l\'effet produit', 'il relève dans l\'œuvre un point commun ou une différence avec sa production'],
      mat: 'Productions des 17 et 24 novembre ; gouaches, colle, sable, papiers, peignes, cartons à gratter (finitions) ; étiquettes de titre ; reproduction de Claude Monet, « Les Rochers de Belle-Île, la Côte sauvage » (1886, musée d\'Orsay) à projeter ; pas de fiche',
      ref: 'Gaillot : pratique, verbalisation, référence ; Claude Monet, « Les Rochers de Belle-Île, la Côte sauvage », 1886, huile sur toile, musée d\'Orsay (vérifié) ; rappel de Courbet, « La Vague » (1869), vue le 17 novembre',
      phases: [
        ['Finitions', '15 min', 'Circule : « Que veux-tu encore faire sentir ? » Fait écrire un titre sur une étiquette.', 'Terminent, titrent'],
        ['Verbalisation', '15 min', 'Galerie : les productions posées au sol. Chaque élève choisit une production qui n\'est pas la sienne et dit ce qu\'il voit (mer, vent, rochers) et comment c\'est fait ; l\'auteur confirme ou explique.', 'Décrivent, expliquent leurs choix'],
        ['Rencontre de l\'œuvre', '12 min', 'Projette Monet : « Comment le peintre fait-il sentir les vagues contre les rochers ? Que voit-on de près ? de loin ? » Fait repérer les touches épaisses et visibles, les couleurs posées côte à côte. Compare avec Courbet et avec les productions.', 'Observent, comparent'],
        ['Rangement', '3 min', 'Fait sécher à plat ; les productions serviront au décor du spectacle (cadrage).', 'Rangent'],
      ],
      diff: [['Élèves qui ont fini', 'écrire sur l\'étiquette l\'effet recherché en une phrase'], ['Élèves qui n\'osent pas parler', 'montrer du doigt l\'endroit de l\'effet, l\'enseignant reformule']],
      note: 'Image de l\'œuvre : à prendre dans les collections en ligne du musée d\'Orsay (œuvre de 1886, dans le domaine public). Clôture de la séquence « paysage d\'île ».',
    },
    {
      h: '15h45-16h00', dom: 'Conjugaison', titre: 'le présent, colonne ⚠ : entraînement',
      comp: 'Maîtriser la morphologie verbale écrite du présent (programmes 2025)',
      obj: 'Écrire sans erreur les formes de la colonne ⚠ construites hier (je vais, ils vont ; je fais, vous faites, ils font ; vous dites ; je peux, je veux) et les autres formes d\'aller, faire, dire, pouvoir, vouloir.',
      crit: ['8 formes justes sur 10', 'x de je peux, je veux, tu peux, tu veux', 'vous faites, vous dites sans -ez'],
      mat: 'Ardoises ; tableau du présent de la classe (colonne ⚠ complétée hier) ; pas de fiche',
      ref: 'Gourdet (plus grande récurrence ; les formes qui y échappent sont rangées à part) ; tableau du présent de la classe',
      phases: [
        ['Rappel', '2 min', '« Que dit notre colonne ⚠ ? » je vais, ils vont ; vous faites, vous dites ; je peux, je veux.', 'Rappellent'],
        ['Ardoise', '10 min', 'Dicte : tu vas, ils font, vous dites, je peux, il veut, nous faisons, vous faites, tu veux, ils vont, elles peuvent. Puis la phrase : « Les passagers vont sur le pont ; vous faites signe et ils disent au revoir. »', 'Écrivent, lèvent, justifient par le tableau'],
        ['Bilan', '3 min', 'Relève les erreurs fréquentes (vous faisez, vous disez, je peus, ils allent).', 'Corrigent'],
      ],
      corrige: ['tu vas, ils font, vous dites, je peux, il veut, nous faisons, vous faites, tu veux, ils vont, elles peuvent.', 'Phrase : Les passagers vont sur le pont ; vous faites signe et ils disent au revoir.'],
      note: 'Formes de la colonne ⚠ relevées dans Lucy Lost : en attente (texte non disponible ici) ; les ajouter au tableau quand les élèves les trouvent.',
    },
  ],
  fiches: [
    {
      dom: 'Grammaire', niv: 'CM1 et CM2', titre: 'Les chaînes d\'accord : j\'observe', b: [
        { t: 'consigne', n: 1, x: 'Ces GN viennent de Lucy Lost (chapitres 10 à 15). Écris chaque GN au pluriel (ou au singulier s\'il est au pluriel). Entoure les lettres qui ont changé. CM2 : les quatre dernières lignes en plus.' },
        { t: 'table', head: ['Groupe nominal', 'Je le transforme'], w: [4400, 5800], h: 330, rows: GN.map((g, i) => [(i >= 8 ? 'CM2 · ' : '') + g[0], '']) },
        { t: 'consigne', n: 2, x: 'Dans quels GN tous les mots ont-ils changé ? Dans lesquels des mots sont restés pareils ? Lesquels ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 3, x: 'Je remplace le nom par un nom de l\'autre genre. Je change ce qu\'il faut.' },
        { t: 'p', x: GENRE.map(g => `${g[0]} → ${g[2]} ……………………`) },
        { t: 'consigne', n: 4, x: 'CM2 : un bateau à rames, des coups de baguette. Pourquoi « rames » est-il au pluriel et « baguette » au singulier ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 5, x: 'CM2 : invente deux GN avec un complément du nom : un au pluriel (un panier de …), un au singulier (une tasse de …).' },
        { t: 'lignes', n: 1 },
      ],
    },
    {
      dom: 'Mathématiques', niv: 'CM1', titre: 'L\'écriture à virgule', b: [
        { t: 'texte', x: ['3 + 4/10 + 7/100 = 347/100 = **3,47**. La virgule se place après le chiffre des unités.', 'Après la virgule : 1er chiffre = **dixièmes** ; 2e chiffre = **centièmes**. Le zéro garde la place : 1,08 = 1 + 8/100.', 'On peut ajouter un zéro à la fin : 1,8 = 1,80. Pas au milieu : 4,07 ≠ 4,7.'], fill: 'FFF8E7' },
        { t: 'consigne', n: 1, x: 'Écris avec une virgule.' },
        { t: 'calc', cols: 2, x: M1.ex1.map(e => `${e[0]} = ……………`) },
        { t: 'consigne', n: 2, x: 'Place chaque nombre dans le tableau de numération.' },
        { t: 'table', head: ['Nombre', 'dizaines', 'unités', 'dixièmes', 'centièmes'], w: [2200, 2000, 2000, 2000, 2000], h: 420, center: true, rows: M1.ex2.map(x => [x, '', '', '', '']) },
        { t: 'consigne', n: 3, x: 'Décompose comme dans l\'exemple : 3,47 = 3 + 4/10 + 7/100' },
        { t: 'calc', cols: 2, x: M1.ex3.map(e => `${e[0]} = …………………………`) },
        { t: 'consigne', n: 4, x: 'Dans 34,56 : chiffre des dixièmes ……  des centièmes ……  des unités ……   Dans 82,17 : chiffre des dixièmes ……' },
        { t: 'consigne', n: 5, x: 'Vrai ou faux ? Explique une réponse.' },
        { t: 'calc', cols: 4, x: M1.ex5.map(e => `${e[0]} ……`) },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 6, x: 'Les euros et les centimes (1 centime = 1/100 d\'euro).' },
        { t: 'p', x: ['18,90 € = …… € et …… centimes      2,05 € = …… € et …… centimes      7 € et 50 centimes = …………… €'] },
      ],
    },
    {
      dom: 'Mathématiques', niv: 'CM2', titre: 'L\'écriture à virgule jusqu\'aux millièmes', b: [
        { t: 'texte', x: ['2 + 3/10 + 4/100 + 5/1 000 = 2 345/1 000 = **2,345**. La virgule se place après le chiffre des unités.', 'Après la virgule : **dixièmes**, **centièmes**, **millièmes**. Les zéros gardent la place : 4 + 6/1 000 = 4,006.', 'Un zéro à la fin ne change rien : 3,5 = 3,500. Au milieu, si : 0,406 ≠ 0,46.'], fill: 'FFF8E7' },
        { t: 'consigne', n: 1, x: 'Écris avec une virgule.' },
        { t: 'calc', cols: 2, x: M2.ex1.map(e => `${e[0]} = ……………`) },
        { t: 'consigne', n: 2, x: 'Place chaque nombre dans le tableau de numération.' },
        { t: 'table', head: ['Nombre', 'centaines', 'dizaines', 'unités', 'dixièmes', 'centièmes', 'millièmes'], w: [1800, 1400, 1400, 1400, 1400, 1400, 1400], h: 420, center: true, rows: M2.ex2.map(x => [x, '', '', '', '', '', '']) },
        { t: 'consigne', n: 3, x: 'Décompose (lignes 1 et 2) ou écris avec une seule fraction (lignes 3 et 4).' },
        { t: 'calc', cols: 2, x: M2.ex3.map(e => `${e[0]} = …………………………`) },
        { t: 'consigne', n: 4, x: 'Dans 47,382 : chiffre des dixièmes ……  des centièmes ……  des millièmes ……   4,56 = …… centièmes   0,25 = …… millièmes' },
        { t: 'consigne', n: 5, x: 'Vrai ou faux ? Explique une réponse.' },
        { t: 'calc', cols: 4, x: M2.ex5.map(e => `${e[0]} ……`) },
        { t: 'lignes', n: 1 },
      ],
    },
    {
      dom: 'Lecture', niv: 'Tous', titre: 'Conducteurs et isolants (lecture documentaire)', b: [
        { t: 'texte', x: DOC },
        { t: 'img', src: IMG('fil_electrique.png'), w: 560, h: 194 },
        { t: 'p', x: LEGENDE },
      ],
    },
    {
      dom: 'Lecture', niv: 'Tous', titre: 'Conducteurs et isolants : l\'idée principale', b: [
        { t: 'p', x: 'Le texte est sur la page « Conducteurs et isolants (lecture documentaire) ». Pour chaque paragraphe, je me demande : **De quoi parle-t-il ? Qu\'en dit-il d\'important ?**' },
        { t: 'qcm', x: [['1. Paragraphe ① : quelle est l\'idée principale ? Je coche, puis je dis pourquoi les deux autres ne vont pas.', 'a. Une lampe brille dans un circuit.', 'b. L\'électricité.', 'c. Certaines matières laissent passer le courant, d\'autres non.']] },
        ...['②', '③', '④', '⑤'].flatMap((p, i) => [{ t: 'consigne', n: i + 2, x: `Paragraphe ${p} : j'écris l'idée principale en une phrase.` }, { t: 'lignes', n: 1 }]),
        { t: 'consigne', n: 6, x: 'Avec le texte et le schéma : qu\'est-ce qu\'un conducteur ? un isolant ? Donne deux exemples de chaque.' },
        { t: 'lignes', n: 2 },
        { t: 'consigne', n: 7, x: 'CM2 : quel paragraphe explique le schéma ? Invente un intertitre pour le paragraphe ⑤.' },
        { t: 'lignes', n: 1 },
      ],
    },
    {
      dom: 'Lecture', niv: 'Version aménagée', n1: true, titre: 'Conducteurs et isolants : le texte', b: [
        { t: 'texte', x: DOC.filter((_, i) => i !== 1) },
      ],
    },
    {
      dom: 'Lecture', niv: 'Version aménagée', n1: true, titre: 'Conducteurs et isolants : l\'idée principale', b: [
        { t: 'p', x: 'Je lis un paragraphe. Je coche la phrase qui dit l\'idée la plus importante.' },
        { t: 'qcm', x: [
          ['1. Paragraphe ①', 'l\'électricité', 'certaines matières laissent passer le courant, d\'autres l\'arrêtent', 'la lampe brille'],
          ['2. Paragraphe ②', 'les métaux sont de bons conducteurs', 'le fer', 'les fils sont en plastique'],
          ['3. Paragraphe ③', 'le verre', 'les isolants arrêtent le courant et nous protègent', 'les électriciens'],
          ['4. Paragraphe ④', 'les pinces du testeur', 'on boit l\'eau du robinet', 'l\'air sec est isolant, l\'eau du robinet conduit un peu'],
          ['5. Paragraphe ⑤', 'le courant des prises est dangereux pour notre corps', 'une pile de 4,5 volts', 'la maison'],
        ] },
      ],
    },
    {
      dom: 'Orthographe', niv: 'Tous', titre: 'Le son [ɑ̃] : des constats à la règle', b: [
        { t: 'p', x: 'Je regarde le classement de mon groupe (lundi).' },
        { t: 'consigne', n: 1, x: 'Écris deux mots pour chaque graphie : en, an, em, am.' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 2, x: 'temps, ensemble, chambre, campagne, jambes : quelle lettre vient après em, am ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 3, x: 'Et après en, an (encore, dans, grand, avant) ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 4, x: 'le vent, souvent / ils pensent, ils parlent : entend-on [ɑ̃] à la fin ? Pourquoi ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 5, x: 'chien, femme : pourquoi sont-ils des intrus ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 6, x: 'CM2 : écris le féminin. Que t\'apprend-il sur le masculin ? marchand → …………  commerçant → …………  savant → …………' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', x: 'Ma trace écrite' },
        { t: 'texte', x: ['Le son [ɑ̃] s\'écrit le plus souvent ……… ou ……… : encore, dans.', 'Devant ………, ………, ……… on écrit em ou am : le temps, la chambre, la campagne.', 'En ou an ? Je mémorise, je cherche dans mon répertoire ou un mot de la famille (enfant, enfance).', '-ent fait [ɑ̃] à la fin d\'un nom (le vent) ; il ne se prononce pas à la fin d\'un ……… au pluriel (ils pensent).', 'Le féminin trouve la lettre muette : marchand → marchande.'], fill: 'FFF8E7' },
      ],
    },
    {
      dom: 'EPS', niv: 'Un observateur', titre: 'Lutte : je suis observateur', b: [
        { t: 'p', x: 'J\'observe : ……………………………   Rencontre contre : ……………………………' },
        { t: 'p', x: 'Pendant la rencontre, je fais une croix à chaque fois que je vois l\'action.' },
        { t: 'table', head: ['Ce que je regarde', 'Croix', 'Oui / Non'], w: [5600, 2800, 1800], h: 620, rows: [
          ['Il salue avant et après', '', ''],
          ['Il déséquilibre son adversaire (pousse, tire)', '', ''],
          ['Il retourne son adversaire sur le dos (1 point)', '', ''],
          ['Il immobilise son adversaire 3 secondes (2 points)', '', ''],
          ['Il sort du tapis', '', ''],
          ['Il lâche dès que l\'arbitre dit « Stop ! »', '', ''],
          ['Il fait une action interdite (cou, tête, torsion)', '', ''],
        ] },
        { t: 'consigne', x: 'Mon conseil pour la prochaine rencontre :' },
        { t: 'lignes', n: 2 },
        { t: 'texte', x: ['**Carte de l\'arbitre** (une par tapis, à découper)', '« Saluez ! » · « Prêts ? Luttez ! » · « Stop ! » (sortie du tapis, action dangereuse, fin de la minute)', 'J\'annonce les points : retourné sur le dos, 1 point ; immobilisé 3 secondes, 2 points ; sortie du tapis, 0 point.', 'Je fais respecter : pas de prise au cou ni à la tête, pas de torsion, on lâche au « Stop ! ».'], fill: 'FFF8E7' },
      ],
    },
  ],
  // pour verif_mardi.py
  _verif: { GN, GENRE, M1, M2, IDEES },
};
