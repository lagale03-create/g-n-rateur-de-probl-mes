// Mardi 8 décembre 2026 (P2 S6, S13). Écrit le lundi 7 décembre au soir (tâche planifiée), d'après le planning de la semaine,
// le cadrage validé du 12 novembre (rev. 32), plan_P2.md (corpus de GN des chapitres 15 et 16) et la semaine modèle (structure du mardi : p2s5/mardi.js).
const path = require('path');
const { verbeDuJour, ENTRER, PHRASES, chasse } = require('./commun');
const O = require('./ortho');
const IMG = f => path.join(__dirname, '..', '..', 'img', f);

const PHRASE = PHRASES.Mardi; // « Lucy est entrée dans la maison des Pestiférés. »
const COMP_ORTHO = 'Orthographe lexicale : correspondances phonème-graphèmes, régularités de position ; écrire sans erreur les mots fréquents (programmes 2025, Éduscol)';

// ---------- Grammaire 2/3 : affinement par critères et manipulations ----------
// Corpus des chapitres 15 et 16 (lucy-lost/plan_P2.md, relevés vérifiés dans le texte). [GN, chapitre, nom noyau, GN minimal]
const GN = [
  ['un immense piano à queue', 15, 'piano', 'un piano'],
  ['sa table de chevet', 15, 'table', 'sa table'],
  ['une fumée sombre', 15, 'fumée', 'une fumée'],
  ['les grands navires', 15, 'navires', 'les navires'],
  ['ces nappes de brouillard', 15, 'nappes', 'ces nappes'],
  ['un coup de tonnerre', 16, 'coup', 'un coup'],
  ['son gilet de sauvetage', 16, 'gilet', 'son gilet'],
  ['un canot de sauvetage', 16, 'canot', 'un canot'],
  ['un terrible gémissement', 16, 'gémissement', 'un gémissement'],
  ['la vieille dame', 16, 'dame', 'la dame'],
];
// Changement de nombre : [GN, GN transformé, ce qu'on entend changer à l'oral, mots qui ne changent pas]
const NOMBRE = [
  ['une fumée sombre', 'des fumées sombres', 'le déterminant seulement', ''],
  ['la vieille dame', 'les vieilles dames', 'le déterminant seulement', ''],
  ['les grands navires', 'le grand navire', 'le déterminant seulement', ''],
  ['un coup de tonnerre', 'des coups de tonnerre', 'le déterminant seulement', 'de tonnerre'],
  ['son gilet de sauvetage', 'ses gilets de sauvetage', 'le déterminant seulement', 'de sauvetage'],
  ['ces nappes de brouillard', 'cette nappe de brouillard', 'le déterminant seulement', 'de brouillard'],
];
// Changement de genre : on remplace le nom noyau par un nom de l'autre genre [GN, nouveau nom, GN transformé, l'adjectif marque-t-il le genre ?]
const GENRE = [
  ['la vieille dame', 'monsieur', 'le vieux monsieur', 'oui : vieille / vieux'],
  ['les grands navires', 'barques', 'les grandes barques', 'oui : grands / grandes'],
  ['une fumée sombre', 'nuage', 'un nuage sombre', 'non : sombre se termine déjà par -e'],
  ['un terrible gémissement', 'plainte', 'une terrible plainte', 'non : terrible se termine déjà par -e'],
  ['un canot de sauvetage', 'bouée', 'une bouée de sauvetage', 'pas d\'adjectif ; « de sauvetage » ne change pas'],
];
// CM2 : l'accord traverse le verbe (verbe d'état)
const ATTRIBUT = [
  ['La vieille dame semblait fatiguée.', 'Les vieilles dames semblaient fatiguées.'],
  ['Le canot de sauvetage était plein.', 'Les canots de sauvetage étaient pleins.'],
];

// ---------- Mathématiques : comparer, ranger, encadrer (corrigés recalculés par verif_mardi.py, fractions exactes) ----------
const dec = s => { const [e, d = ''] = s.split(','); return { e: Number(e), d }; };
const val = s => { const { e, d } = dec(s); return e * 1000 + Number((d + '000').slice(0, 3)); }; // en millièmes
const signe = (a, b) => (val(a) < val(b) ? '<' : val(a) > val(b) ? '>' : '=');
const M1 = {
  ex1: [['4,7', '4,65'], ['12,3', '12,30'], ['0,8', '0,79'], ['5,06', '5,6'], ['9,99', '10'], ['3,5', '3,45']],
  ex2: ['2,5', '2,05', '2,45', '2,4', '2,54'],
  ex3: ['7,8', '12,05', '0,6', '19,99'],
  droite: { A: '3,3', B: '3,8', placer: ['3,6', '3,45'] },
};
const M2 = {
  ex1: [['0,407', '0,47'], ['3,5', '3,500'], ['12,099', '12,1'], ['6,04', '6,039'], ['0,9', '0,899'], ['7,25', '7,205']],
  ex2: ['4,3', '4,305', '4,03', '4,35', '4,035', '4'],
  ex3: ['5,47', '12,03', '0,859', '9,96'],
  ex4: [['3,4', '3,5', '3,45'], ['0,7', '0,8', '0,75'], ['2,15', '2,16', '2,155'], ['6', '6,1', '6,05']],
  droite: { E: '3,43', F: '3,48', placer: ['3,45', '3,405'] },
};
const fmt = x => { const e = Math.floor(x / 1000); let d = String(x % 1000).padStart(3, '0').replace(/0+$/, ''); return d ? `${e},${d}` : `${e}`; };
const croissant = l => [...l].sort((a, b) => val(a) - val(b));
const entiers = s => { const e = Math.floor(val(s) / 1000); return `${e} < ${s} < ${e + 1}`; };
const auDixieme = s => { const t = Math.floor(val(s) / 100) * 100; return `${fmt(t)} < ${s} < ${fmt(t + 100)}`; };

// ---------- Lecture documentaire : texte écrit pour la classe (aucun extrait d'ouvrage) ----------
// Faits vérifiés : tension des prises en France 230 V ; lignes à très haute tension de 400 000 V et 225 000 V (réseau RTE) ;
// 230 / 4,5 ≈ 51 ; électrisation (passage du courant dans le corps) / électrocution (électrisation mortelle) ; numéros d'urgence 15, 18, 112.
const DOC = [
  '**Le courant du secteur est dangereux**',
  'D\'où vient le courant des prises ? Pourquoi est-il dangereux, alors que la pile de la classe ne l\'est pas ?',
  '① Le courant des prises s\'appelle le courant du secteur. Il est produit dans des centrales électriques : centrales nucléaires, barrages, éoliennes, panneaux solaires.',
  '② Pour aller jusqu\'aux villes et aux villages, il voyage dans des lignes à haute tension, accrochées à de grands pylônes. Dans ces lignes, la tension est énorme : des centaines de milliers de volts.',
  '③ Près des maisons, un transformateur abaisse la tension. En France, le courant arrive dans les maisons à 230 volts. Il passe d\'abord par le compteur, qui mesure l\'électricité consommée, et par le disjoncteur, qui coupe le courant s\'il y a un problème. Ensuite, des fils cachés dans les murs l\'amènent jusqu\'aux prises.',
  '④ 230 volts, c\'est plus de cinquante fois la tension de la pile plate de la classe (4,5 volts). Notre corps conduit le courant : si le courant du secteur le traverse, il peut brûler, bloquer les muscles et arrêter le cœur. C\'est une électrisation. Quand elle provoque la mort, on parle d\'électrocution.',
  '⑤ Pour se protéger : ne jamais mettre un objet ou ses doigts dans une prise ; ne pas toucher un fil abîmé ; ne jamais toucher un appareil branché avec des mains mouillées ; débrancher en tirant sur la fiche, pas sur le fil. Dehors, on ne s\'approche jamais d\'un pylône ou d\'un transformateur, et on ne joue pas au cerf-volant près des lignes. Le panneau jaune avec un éclair signale ce danger.',
  '⑥ En cas d\'accident, on ne touche pas la personne tant que le courant n\'est pas coupé : on coupe le courant au disjoncteur, puis on appelle les secours (15, 18 ou 112).',
];
const LEGENDE_SCHEMA = 'Schéma : le chemin du courant du secteur, de la centrale à la prise. Les lettres A à E sont à légender.';
const LEGENDES = [['A', 'la centrale électrique', '①'], ['B', 'les lignes à haute tension et les pylônes', '②'], ['C', 'le transformateur', '③'], ['D', 'le compteur et le disjoncteur', '③'], ['E', 'la prise', '③ et ⑤']];

// ---------- Conjugaison : verbes en -ir (formes contrôlées par verif_mardi.py avec annee/conj.py, verbecc) ----------
const ARDOISE = [['nous', 'finir', 'finissons'], ['ils', 'choisir', 'choisissent'], ['tu', 'sortir', 'sors'], ['je', 'dormir', 'dors'], ['vous', 'partir', 'partez'],
  ['il', 'grandir', 'grandit'], ['elles', 'obéir', 'obéissent'], ['je', 'sentir', 'sens'], ['nous', 'sortir', 'sortons'], ['il', 'partir', 'part']];
const PHRASE_CONJ = 'Les enfants sortent de la maison et choisissent le chemin de la plage.';

module.exports = {
  jour: 'Mardi', date: '8 décembre', num: '02',
  lead: 'Journée de formulation : le participe passé avec être en dictée (entrer), les chaînes d\'accord dans le GN (2/3 : critères et manipulations sur le corpus des chapitres 15 et 16), l\'institutionnalisation « comparer, ranger, encadrer » (droite graduée ; CM2 : intercaler), les constats et la trace du son [ɑ̃] en / em. Lecture documentaire « Le courant du secteur est dangereux » (relier texte, schéma et légende), fin de Stick Man, lutte en situation de référence finale, exposition des paysages d\'île, verbes en -ir en entraînement.',
  externes: [
    ['Lecture', 'Lucy Lost, chapitre 20 (livre ou textes adaptés Lucy-Lost/1_Textes_adaptes/20_Lucy-Lost_chapitre.docx) pour la chasse au mot', '● ●● ●●●'],
    ['Anglais', 'Album Stick Man (Julia Donaldson, illustrations Axel Scheffler) : la fin de l\'histoire ; flashcards de Noël d\'hier', 'à fournir'],
    ['Arts plastiques', 'Reproduction de Gustave Courbet, « La Vague » (1869), à projeter ; productions « paysage d\'île » des 17, 24 novembre et 1er décembre', 'à fournir'],
  ],
  seances: [
    verbeDuJour(ENTRER, PHRASE,
      'Fait lire « est entrée » : être laisse passer l\'accord avec le sujet « Lucy » (féminin singulier : e). Contraste avec hier : « semblaient » (imparfait) et avoir qui bloque (j\'ai semblé). Colonne -er du présent : j\'entre, tu entres, il entre (élision j\'). Futur : j\'entrerai (le e de l\'infinitif reste, muet). Passé simple : il entra, ils entrèrent. ⚠ en- au début du mot (son de la semaine).'),
    {
      h: '8h40-8h55', dom: 'Dictée réflexive', titre: 'participe passé avec être : l\'accord avec le sujet',
      comp: 'Orthographe grammaticale : accord du participe passé employé avec être, accord sujet-verbe (Brissaud et Cogis)',
      obj: 'Expliquer pourquoi « entrée » prend un e (auxiliaire être, sujet féminin singulier) ; distinguer « est entrée » de « est entrer » (remplacer par un verbe du 3e groupe : est sortie) ; écrire « la maison des Pestiférés » (nom propre de lieu, majuscule ; accord dans le GN).',
      crit: ['entrée : e justifié par le sujet « Lucy » et l\'auxiliaire être', '« est » et non « et » : on peut dire « était »', 'Pestiférés : majuscule et s du pluriel (des) ; dans : an écrit an'],
      mat: 'Cahier d\'essai ; affiche « avoir bloque, être laisse passer » ; codes d\'accord de la classe (flèches) ; pas de fiche',
      ref: 'Brissaud et Cogis (dictée réflexive, négociation graphique) ; Cogis (le participe passé : d\'abord avec être, comme un adjectif) ; progression de grammaire P2 : chaînes d\'accord du GN (affinement à 9h10)',
      coop: 'Négociation à égalité en binômes, puis confrontation collective des variantes',
      phases: [
        ['Dictée', '3 min', `Dicte : « ${PHRASE} »`, 'Écrivent seuls'],
        ['Binômes', '4 min', '« Comparez, entourez ce qui diffère, mettez-vous d\'accord et préparez une justification. »', 'Discutent, justifient'],
        ['Collectif', '8 min', 'Écrit les variantes sans juger. Fait entourer l\'auxiliaire : est (être). « Qui est entré ? » Lucy : féminin singulier, flèche du sujet vers entrée. Test : « Alfie est entré », « Lucy et Alfie sont entrés » : le participe change avec le sujet, comme un adjectif. « est entrer » ? On remplace par « est sortie » : on n\'entend pas « est sortir », c\'est donc le participe. « est » ou « et » ? On dit « était » : c\'est le verbe. Puis le GN « la maison des Pestiférés » : des = de les, pluriel ; majuscule, c\'est le nom que les habitants donnent à cette maison.', 'Entourent, tracent la flèche, remplacent, justifient par l\'affiche'],
      ],
      corrige: [PHRASE, 'Erreurs attendues : « entré » (accord oublié), « entrer » (infinitif : remplacer par « sortie »), « et entrée » (confusion est / et), « Lucy es » (2e personne), « dant » ou « dan », « pestiférés » sans majuscule, « des Pestiféré » (pluriel oublié).'],
      note: 'La phrase vient des dictées de la semaine (annee/dictees.py, S13) ; elle reprend le titre du chapitre 20, sans citer le roman. Lien avec 9h10 : le participe passé avec être se comporte comme un adjectif, l\'accord traverse le verbe (CM2).',
    },
    { h: '8h55-9h10', dom: 'Calcul mental' },
    {
      h: '9h10-9h55', dom: 'Grammaire', titre: 'les chaînes d\'accord dans le groupe nominal (2/3) : critères et manipulations',
      comp: 'Maîtriser les chaînes d\'accord dans le groupe nominal ; identifier les constituants du GN et les classes de mots (programmes 2025)',
      obj: 'Mettre à l\'épreuve les hypothèses du 1er décembre sur un nouveau corpus (Lucy Lost, chapitres 15 et 16) avec quatre manipulations : supprimer (trouver le nom noyau), changer le nombre, remplacer le nom par un nom de l\'autre genre, ajouter un adjectif ; formuler des critères. CM2 : le complément du nom garde son propre accord ; l\'accord peut traverser un verbe d\'état (« la vieille dame semblait fatiguée »).',
      crit: ['le nom noyau est trouvé par suppression dans 9 GN sur 10', 'les 6 GN changés de nombre ont toute leur chaîne modifiée', 'l\'élève dit qu\'un adjectif en -e (sombre, terrible) ne montre pas le genre mais s\'accorde en nombre', 'CM2 : « de brouillard », « de sauvetage » ne changent pas, et l\'accord de « épais » est choisi selon le sens'],
      mat: 'Affiche « Ce que nous avons remarqué » (1er décembre) ; corpus des chapitres 15 et 16 sur affiche et en étiquettes manipulables (un mot par étiquette) ; flèches de couleur ; fiche « Les chaînes d\'accord : je manipule »',
      ref: 'Démarche de grammaire de la classe (4 mardis : observation, affinement, institutionnalisation, entraînement) ; manipulations syntaxiques (suppression, substitution, ajout) ; Brissaud et Cogis (marques de l\'oral et de l\'écrit)',
      fiche: 'Tous (exercices 5 et 6 pour les CM2)',
      coop: 'Groupes hétérogènes de quatre : une manipulation par élève, on vérifie celles des autres, on écrit ensemble un critère',
      phases: [
        ['Rappel', '5 min', 'Relit l\'affiche « Ce que nous avons remarqué » (1er décembre). « Aujourd\'hui, on met ces hypothèses à l\'épreuve sur des GN nouveaux, avec quatre manipulations. »', 'Relisent les hypothèses, rappellent nom noyau, déterminant, adjectif'],
        ['Supprimer', '7 min', 'Avec les étiquettes : « Enlevez le plus de mots possible : le groupe doit rester un GN. Quel mot ne peut jamais partir ? » Le nom noyau et son déterminant restent (un piano, la dame). Ne valide pas : fait vérifier sur deux GN au tableau.', 'Exercice 1 : barrent, entourent le nom noyau'],
        ['Changer le nombre', '8 min', '« Qu\'est-ce qui change à l\'écrit ? Et à l\'oral ? » Lit à voix haute une fumée sombre / des fumées sombres : à l\'oral, seul le déterminant change ; à l\'écrit, toute la chaîne.', 'Exercice 2, puis exercice 3 (l\'oral et l\'écrit)'],
        ['Remplacer le nom', '8 min', 'Remplacer le nom par un nom de l\'autre genre (exercice 4). Fait comparer « le vieux monsieur » et « un nuage sombre » : certains adjectifs montrent le genre, d\'autres non (sombre, terrible : déjà en -e) ; tous suivent le nombre.', 'Transforment, classent les adjectifs'],
        ['Ajouter (CM2) / Entraînement (CM1)', '9 min', 'CM2 avec l\'enseignant : « ces nappes de brouillard » + épais : « épaisses » (les nappes) ou « épais » (le brouillard) ? Le sens décide. Puis l\'accord qui traverse le verbe (exercice 6, lien avec la dictée d\'hier). CM1 en autonomie : exercice 5 (ajouter un adjectif accordé).', 'Ajoutent un adjectif, justifient le sens ; CM2 transforment les phrases'],
        ['Critères', '8 min', 'Recueille les critères et réécrit l\'affiche : on garde, on corrige ou on barre chaque hypothèse du 1er décembre. Institutionnalisation mardi 15 décembre.', 'Proposent, testent sur un GN, recopient les critères'],
      ],
      diff: [['Table d\'appui', 'étiquettes manipulables, exercices 1, 2 et 4 seulement, transformation à l\'oral avant l\'écrit'], ['CM1', 'exercices 1 à 5'], ['CM2', 'exercices 5 et 6 : accord selon le sens, accord qui traverse le verbe'], ['Pour aller plus loin', '« un immense piano à queue » au pluriel : pourquoi écrit-on « d\'immenses pianos à queue » ?']],
      trace: ['Affiche « Nos critères » (provisoire, à vérifier le 15 décembre), par exemple : « Le nom noyau est le mot qu\'on ne peut pas supprimer : il commande l\'accord. » ; « Le déterminant et l\'adjectif prennent le genre et le nombre du nom. » ; « Certains adjectifs ne changent pas au féminin (sombre, terrible), mais ils prennent un s au pluriel. » ; « À l\'oral, on entend souvent seulement le déterminant : à l\'écrit, on marque toute la chaîne. » ; CM2 : « Le complément du nom a son propre accord. » ; « Avec être, sembler, paraître, l\'accord traverse le verbe. »'],
      corrige: [
        'Ex. 1 (nom noyau et GN minimal) : ' + GN.map(g => `${g[0]} → ${g[3]} (noyau : ${g[2]})`).join(' ; ') + '.',
        'Ex. 2 : ' + NOMBRE.map(g => `${g[0]} → ${g[1]}`).join(' ; ') + '.',
        'Ex. 3 : à l\'oral, dans les six GN, on n\'entend changer que le déterminant (une / des, la / les, les / le, un / des, son / ses, ces / cette) ; à l\'écrit, le nom, l\'adjectif et le déterminant changent. Les mots du complément du nom (de tonnerre, de sauvetage, de brouillard) ne changent pas.',
        'Ex. 4 : ' + GENRE.map(g => `${g[0]} → ${g[2]} (${g[3]})`).join(' ; ') + '.',
        'Ex. 5 (exemples) : les grands navires noirs ; la vieille dame souriante ; un violent coup de tonnerre (ou un coup de tonnerre violent). Accepter tout adjectif bien accordé.',
        'Ex. 6 (CM2) : ces nappes de brouillard épaisses (ce sont les nappes qui sont épaisses) ou ces nappes de brouillard épais (c\'est le brouillard qui est épais) : les deux sont justes, le sens décide. ' + ATTRIBUT.map(a => `${a[0]} → ${a[1]}`).join(' ; '),
        'Pour aller plus loin : devant un adjectif placé avant le nom, « des » devient « de » à l\'écrit soigné (d\'immenses pianos à queue) ; « à queue » ne change pas.',
      ],
      note: 'Corpus : GN des chapitres 15 et 16 (lucy-lost/plan_P2.md, vérifiés dans le texte), reproduits ici en courts relevés seulement. Les noms de substitution (monsieur, barques, nuage, plainte, bouée) sont choisis par l\'enseignant. Séance 3/3 (institutionnalisation et entraînement) mardi 15 décembre, sur le corpus des chapitres 20 et 21.',
    },
    { h: '9h55-10h15', dom: 'Problème du jour' },
    {
      h: '10h30-11h10', dom: 'Mathématiques', titre: 'comparer, ranger, encadrer des décimaux : institutionnalisation (droite graduée ; CM2 : intercaler)',
      comp: 'Comprendre et utiliser les nombres décimaux : comparer, ranger, encadrer, intercaler, repérer sur une droite graduée (programmes 2025)',
      obj: 'Formuler la règle de comparaison découverte hier avec le concours de saut (parties entières, puis dixièmes, centièmes ; CM2 millièmes), ranger dans l\'ordre croissant ou décroissant, encadrer entre deux entiers consécutifs (CM2 : au dixième), placer et lire des décimaux sur une droite graduée ; CM2 : intercaler un décimal entre deux autres.',
      crit: ['5 comparaisons justes sur 6, dont 3,5 > 3,45 (ou 0,407 < 0,47)', 'le rangement est juste et le sens du symbole respecté', 'l\'encadrement utilise deux entiers consécutifs (CM2 : deux dixièmes consécutifs)', 'les points de la droite sont lus et placés juste', 'CM2 : trois intercalations justes sur quatre'],
      mat: 'Classements du concours de saut (hier) ; droite graduée agrandie de 3 à 4 (dixièmes) et de 3,4 à 3,5 (centièmes) ; tableau de numération ; fiche « Comparer, ranger, encadrer » (CM1) ou « Comparer, ranger, encadrer, intercaler » (CM2)',
      ref: 'Institutionnalisation (Brousseau) : décontextualiser ce qui a été construit hier ; Roditi (règles erronées : « le plus long est le plus grand ») ; Perrin-Glorian ; ERMEL CM1-CM2',
      fiche: 'CM1 et CM2',
      coop: 'Application seul, puis vérification en binôme avec la droite graduée ; table d\'appui ouverte',
      phases: [
        ['Rappels', '8 min', 'Calcul posé : CM1 3 708 − 2 459 ; CM2 278 × 36. Conversion : « 3 m 45 cm = … cm = … m » (lien avec le concours).', 'Calculent, convertissent'],
        ['Retour sur hier', '6 min', 'Affiche le podium et la question du jour : 3,5 et 3,45. Fait redire les preuves (zéro ajouté : 3,50 ; rangs ; centimètres). Place 3,45 et 3,5 sur la droite graduée de 3 à 4 : le plus grand est le plus à droite.', 'Rappellent les preuves, placent les nombres'],
        ['Institutionnalisation', '10 min', 'Écrit la trace avec la classe (comparer, ranger, encadrer, droite graduée ; CM2 : intercaler). CM2 : « Combien de nombres entre 3,4 et 3,5 ? » 3,41, 3,42… puis 3,405, 3,4051… : on peut toujours en trouver un autre.', 'Formulent, complètent la trace sur la fiche, donnent des exemples'],
        ['Application', '16 min', 'Commence avec la table d\'appui (tableau de numération et droite sous les yeux) ; corrige l\'exercice 1 à mi-parcours.', 'Exercices 1 à 4 (CM1) ou 1 à 5 (CM2)'],
      ],
      diff: [['Table d\'appui', 'tableau de numération individuel ; on écrit les nombres avec le même nombre de chiffres après la virgule avant de comparer ; exercices 1, 3 et 4'], ['CM2', 'millièmes ; encadrement au dixième ; intercaler'], ['Pour aller plus loin', 'CM1 : écrire un nombre entre 3,4 et 3,5 ; CM2 : écrire trois nombres entre 2,15 et 2,16']],
      trace: [
        'Pour comparer deux nombres décimaux, je compare d\'abord les parties entières. Si elles sont égales, je compare les dixièmes, puis les centièmes (CM2 : puis les millièmes). 3,5 > 3,45 car 5 dixièmes > 4 dixièmes.',
        'Je peux aussi écrire les deux nombres avec autant de chiffres après la virgule : 3,5 = 3,50 et 50 centièmes > 45 centièmes.',
        '⚠ Le nombre qui a le plus de chiffres n\'est pas forcément le plus grand : 3,45 < 3,5.',
        'Ranger dans l\'ordre croissant : du plus petit au plus grand (<) ; dans l\'ordre décroissant : du plus grand au plus petit (>).',
        'Encadrer un décimal entre deux entiers consécutifs : 3 < 3,45 < 4. CM2, au dixième : 3,4 < 3,45 < 3,5.',
        'Sur une droite graduée, le plus grand nombre est le plus à droite.',
        'CM2 : entre deux nombres décimaux, on peut toujours intercaler un autre décimal : 3,4 < 3,45 < 3,5 ; 3,45 < 3,455 < 3,46.',
      ],
      corrige: [
        'Rappels : 3 708 − 2 459 = 1 249 ; 278 × 36 = 10 008 ; 3 m 45 cm = 345 cm = 3,45 m.',
        'CM1, ex. 1 : ' + M1.ex1.map(([a, b]) => `${a} ${signe(a, b)} ${b}`).join(' ; ') + '.',
        'CM1, ex. 2 (ordre croissant) : ' + croissant(M1.ex2).join(' < ') + '.',
        'CM1, ex. 3 : ' + M1.ex3.map(entiers).join(' ; ') + '.',
        `CM1, ex. 4 : A = ${M1.droite.A} ; B = ${M1.droite.B} ; 3,6 se place sur la 6e graduation après 3 ; 3,45 au milieu entre 3,4 et 3,5. ${entiers(M1.droite.A)}. Pour aller plus loin : par exemple 3,45 (ou 3,41, 3,42…).`,
        'CM2, ex. 1 : ' + M2.ex1.map(([a, b]) => `${a} ${signe(a, b)} ${b}`).join(' ; ') + '.',
        'CM2, ex. 2 (ordre décroissant) : ' + croissant(M2.ex2).reverse().join(' > ') + '.',
        'CM2, ex. 3 (au dixième) : ' + M2.ex3.map(auDixieme).join(' ; ') + '.',
        'CM2, ex. 4 (exemples) : ' + M2.ex4.map(([a, b, c]) => `${a} < ${c} < ${b}`).join(' ; ') + ' (toute réponse juste est acceptée).',
        `CM2, ex. 5 : E = ${M2.droite.E} ; F = ${M2.droite.F} ; 3,45 sur la graduation du milieu (trait moyen) ; 3,405 au milieu entre 3,4 et 3,41. Pour aller plus loin : par exemple 2,151 ; 2,155 ; 2,159.`,
      ],
      note: 'Erreurs attendues : 4,65 > 4,7 et 5,06 > 5,6 (« le plus long est le plus grand ») ; 12,3 < 12,30 ; 9,99 > 10 ; CM2 : 0,407 > 0,47, 6,04 < 6,039, encadrer 12,03 entre 12,0 et 12,1 écrit « 12,1 < 12,03 ». Vendredi : entraînement différencié et bilan. Le placement de 3,45 (CM1) et de 3,405 (CM2) se fait « au milieu » entre deux graduations : accepter un placement approché et justifié.',
    },
    {
      h: '11h10-11h30', dom: 'Lecture', titre: 'lecture documentaire : relier texte, schéma et légende (le courant du secteur est dangereux)',
      comp: 'Comprendre des textes documentaires ; mettre en relation un texte et des documents iconographiques (schéma, légende, pictogramme) (programmes 2025, stratégie explicite, Cnesco)',
      obj: 'Repérer sur le schéma ce dont parle chaque paragraphe, légender le schéma avec les mots du texte, dire ce que le schéma montre et que le texte ne dit pas (et l\'inverse), lire un pictogramme de danger.',
      crit: ['4 légendes justes sur 5 (A à E), avec les mots du texte', 'chaque lettre est reliée au bon paragraphe', 'une information propre au schéma et une propre au texte sont trouvées', 'la question 5 est justifiée avec deux nombres du texte (230 V, 4,5 V)'],
      mat: 'Fiches « Le courant du secteur est dangereux » : le document (texte écrit pour la classe, schéma et pictogramme) et les questions, à imprimer en recto verso ; version aménagée en Verdana 14 ; carnet de chasse ; surligneurs de deux couleurs',
      ref: 'Enseignement explicite de la compréhension : modélisation, pratique guidée, autonomie (Cèbe et Goigoux ; Cnesco 2016) ; Giasson (lire les textes informatifs : schémas et légendes) ; lecture dans les disciplines (sciences, projet de jeu électrique)',
      fiche: 'Tous (version aménagée pour les lecteurs fragiles)',
      phases: [
        ['Chasse au mot', '2 min', chasse('Mardi'), 'Cherchent dans le chapitre 20, notent dans le carnet'],
        ['Modélisation', '5 min', 'Projette le schéma et le paragraphe ①. « Je lis le titre et je regarde le schéma : des lettres, pas de mots. Le texte va me donner les mots. Au paragraphe ①, je lis "centrales électriques" : je cherche sur le schéma une usine qui fume… c\'est A. J\'écris la légende avec les mots du texte et je note le numéro du paragraphe. » Fait remarquer que le schéma se lit de gauche à droite, comme le chemin du courant.', 'Observent, surlignent « centrales électriques », légendent A'],
        ['Pratique', '10 min', 'Accompagne les lecteurs fragiles (version aménagée). Rappelle la méthode : un mot du texte, une lettre du schéma, un numéro de paragraphe. Pour la question 4 : « Qu\'est-ce que je vois sur le schéma que le texte ne dit pas ? »', 'Questions 1 à 5 (CM2 : 6)'],
        ['Bilan', '3 min', '« À quoi sert le schéma ? À quoi sert le texte ? » Lien avec les sciences jeudi : le jeu électrique se fait avec une pile de 4,5 V, jamais avec le secteur.', 'Formulent : le schéma montre le chemin, le texte explique et donne les nombres'],
      ],
      diff: [['Lecteurs fragiles', 'version aménagée (Verdana 14, texte raccourci, légendes à choisir dans une liste) ; texte lu par l\'enseignant au besoin'], ['CM2', 'question 6 : écrire une phrase de légende pour le schéma entier ; expliquer électrisation et électrocution']],
      corrige: [
        'Q1 : ' + LEGENDES.map(l => `${l[0]} ${l[1]}`).join(' ; ') + '.',
        'Q2 : ' + LEGENDES.map(l => `${l[0]} → paragraphe ${l[2]}`).join(' ; ') + '.',
        'Q3 : le paragraphe ④ ne correspond à aucune lettre : il explique ce que le courant fait au corps, que le schéma ne peut pas montrer.',
        'Q4 : le schéma montre l\'ordre du chemin (centrale, lignes, transformateur, compteur, prise) et la forme des pylônes ; le texte donne les nombres (230 volts, des centaines de milliers de volts, 4,5 volts), les dangers et les règles.',
        'Q5 : la pile de la classe a une tension de 4,5 volts ; le secteur, 230 volts, plus de cinquante fois plus. Notre corps conduit le courant : le courant du secteur peut brûler, bloquer les muscles, arrêter le cœur.',
        'Q6 (pictogramme) : « Danger électrique » : on ne s\'approche pas, on ne touche pas.',
        'Q7 (CM2) : exemple de légende : « Le courant du secteur part de la centrale, voyage dans les lignes à haute tension, passe par le transformateur, le compteur et le disjoncteur, puis arrive aux prises. » Électrisation : le courant traverse le corps ; électrocution : électrisation mortelle.',
        'Version aménagée : 1 b ; 2 a ; 3 a ; 4 b ; légendes A centrale, B lignes, C transformateur, D compteur, E prise.',
      ],
      note: 'Texte documentaire rédigé pour la classe (aucun extrait d\'ouvrage). Faits vérifiés : 230 V aux prises en France ; lignes à très haute tension jusqu\'à 400 000 V ; 230 = 51 × 4,5 environ ; numéros d\'urgence 15 (Samu), 18 (pompiers), 112 (numéro européen). Chasse au mot : relevés en attente (texte du chapitre 20 non disponible ici) ; les vérifier avec les élèves dans le livre.',
    },
    {
      h: '11h30-12h00', dom: 'Anglais', titre: 'Stick Man : la fin de l\'histoire (Noël), compréhension orale ; th',
      comp: 'Écouter et comprendre un récit court (album) ; découvrir des aspects culturels (Noël) ; phonologie : le son th (programme de langues vivantes, cours moyen)',
      obj: 'Comprendre la fin de l\'album (comment Stick Man retrouve sa famille le soir de Noël) avec les images, les mots clés et les Christmas words d\'hier ; redire le refrain du personnage ; prononcer th dans the, Father Christmas, the eighth of December.',
      crit: ['l\'élève remet dans l\'ordre trois images de la fin', 'il montre sur l\'image un mot de Noël nommé (Christmas tree, stocking, present…)', 'th prononcé la langue entre les dents'],
      mat: 'Album Stick Man (Julia Donaldson, illustrations Axel Scheffler) ; flashcards de Noël (lundi) ; flashcards des personnages et lieux de la fin (à préparer d\'après l\'album) ; pas de fiche',
      ref: 'Ellis et Brewster (storybook approach : prédiction, relectures, compréhension avant la production) ; récupération espacée des Christmas words',
      phases: [
        ['Rituel', '3 min', '« What day is it today? What\'s the date? » (Tuesday, the eighth of December : th à la fin de eighth !)', 'Répondent'],
        ['Rappel et prédiction', '5 min', 'Revient à la dernière double page lue : « Where is Stick Man now? Will he go home? » Montre une flashcard de Noël : « Is it a clue? » Accepte le français, reformule en anglais.', 'Font des hypothèses'],
        ['Lecture', '10 min', 'Lit la fin de l\'album en montrant les images ; mime, pointe les mots de Noël, répète le refrain que la classe redit avec lui. S\'arrête avant la dernière double page : « Where is Stick Man going? »', 'Écoutent, montrent sur l\'image, redisent le refrain'],
        ['Compréhension', '6 min', 'Trois flashcards de la fin dans le désordre : « What happens first? Then? Finally? » Puis « True or false? » sur deux phrases simples qu\'il formule à partir des images.', 'Remettent dans l\'ordre, répondent avec le pouce'],
        ['Phonologie', '6 min', 'Th sonore (the, this, Father, mother) et th sourd (three, thank you, eighth). Jeu : je dis un mot, on lève la main s\'il y a th ; piège : Christmas (pas de th).', 'Répètent, lèvent la main'],
      ],
      diff: [['Élèves timides', 'répondent avec les flashcards ou le pouce'], ['CM2', 'raconter la fin en deux phrases avec first, then, finally']],
      corrige: ['Ordre et vrai / faux : d\'après la fin lue par Pierre (l\'album n\'est pas reproduit ici).', 'Phonologie : th dans the, this, Father, mother, three, thank you, eighth ; pas de th dans Christmas, first.'],
      note: 'On n\'utilise que les images et les mots de l\'album lus en classe (pas de texte recopié : droits d\'auteur). Élèves qui ne fêtent pas Noël : on découvre une fête des pays anglophones, sans demander à chacun ce qu\'il fait chez lui. Jeudi : I like / I don\'t like, my, his, her.',
    },
    {
      h: '13h30-13h50', dom: 'Orthographe', titre: 'le son [ɑ̃] en, em (2/4) : des constats à la règle, trace ; mémorisation des dix mots',
      comp: COMP_ORTHO,
      obj: 'À partir du classement de lundi, formuler des constats (em devant m, b, p ; en-, em- au début ; -ent, -ment, -ence à la fin ; -ent muet des verbes ; en qui ne fait pas [ɑ̃]), les éprouver sur des contre-exemples et écrire la trace ; morphologie : la famille de mots garde la graphie. Mémoriser les dix mots.',
      crit: ['la règle m devant m, b, p est justifiée par trois mots', 'trois terminaisons de fin de mot sont nommées avec un exemple', '« ils tremblent » est distingué de « le vent »', 'les intrus sont expliqués', 'CM2 : trois mots de la même famille trouvés'],
      mat: 'Feuilles « Notre classement : en ou em ? » de lundi ; fiche « Le son [ɑ̃] en, em : des constats à la règle » ; affiche des dix mots ; répertoire orthographique ; trace de la fiche 9',
      ref: 'Démarche inductive (Brissaud et Cogis : observer, classer, formuler, éprouver) ; Catach ; Éduscol (dix mots, mémorisation explicite le mardi)',
      fiche: 'Tous',
      coop: 'Binômes : on répond aux questions avec la feuille de classement de son groupe ; un porte-parole par question',
      phases: [
        ['Rappel', '2 min', 'Affiche le classement de la classe (corrigé de lundi) : en, em × début, milieu, fin ; les six intrus.', 'Vérifient la feuille de leur groupe'],
        ['Constats en binômes', '6 min', 'Distribue la fiche : « Quelle lettre suit em ? Où trouve-t-on en- et em- ? Comment finissent les mots où [ɑ̃] est à la fin ? »', 'Répondent aux questions 1 à 5'],
        ['Mise en commun', '5 min', 'Recueille les constats ; met à l\'épreuve : emmener, trembler, septembre (em devant m, b, p) ; ils tremblent (on entend [ɑ̃] dans trem-, mais -ent final est muet) ; ennemi, chienne (en suivi de n : pas [ɑ̃]). Morphologie : le vent → venteux ; la dent → le dentiste ; lent → lentement : la famille garde en.', 'Proposent, contestent avec des exemples'],
        ['Trace écrite', '3 min', 'Écrit la trace ; elle sera mise à l\'épreuve jeudi dans la dictée réflexive (« Pendant longtemps, le vent a fait trembler les volets. »).', 'Complètent la trace sur la fiche'],
        ['Mémorisation des dix mots', '4 min', 'Mémorisation explicite : pour chaque mot, regarder, épeler les yeux fermés, cacher, écrire, vérifier. ' + O.dixMots.join(', ') + ' ; CM2 : + ' + O.cm2Plus.join(', ') + '.', 'Épellent, écrivent, vérifient'],
      ],
      diff: [['Table d\'appui', 'questions 1 à 4 seulement, classement corrigé sous les yeux ; les six premiers mots'], ['CM2', 'question 6 : familles de mots et adverbes en -ment (lent → lente → lentement ; doux → douce → doucement)']],
      trace: [
        'Au début d\'un mot, le son [ɑ̃] s\'écrit souvent en- ou em- : enfant, encore, entrer, emporter, embrasser.',
        'Devant m, b, p, on écrit em : emmener, emporter, trembler, septembre, le temps.',
        'À la fin d\'un mot, on trouve souvent -ent, -ment, -ence : le vent, souvent, le moment, doucement, le silence.',
        '⚠ À la fin d\'un verbe au pluriel, -ent ne se prononce pas : ils tremblent, elles entrent.',
        '⚠ Quand en est suivi de n ou d\'une voyelle, il ne fait pas [ɑ̃] : ennemi, chienne. Dans examen et bien, en fait [ɛ̃] ; dans femme, em fait [a].',
        'Les mots de la même famille gardent la graphie : le vent → venteux ; la dent → le dentiste ; lent → lentement.',
      ],
      corrige: [
        '1. Après em : m, b ou p (emmener, emporter, embrasser, empereur, emploi, trembler, membre, novembre, décembre, septembre, temps, tempête, température).',
        '2. Au début du mot : enfant, ensemble, entrer, enlever, encore, enfin, entendre (en-) ; emporter, emmener, embrasser, empereur, emploi (em-).',
        '3. À la fin du mot : -ent (dent, vent, cent, souvent, parent, serpent, argent), -ment (lentement, doucement, vraiment, moment, vêtement), -ence (silence, patience), -ense (défense, pense), -emps (temps).',
        '4. Le vent : on entend [ɑ̃] (nom). Ils tremblent : -ent ne se prononce pas (verbe au pluriel) ; le [ɑ̃] est dans trem-.',
        '5. Ennemi, chienne : en suivi de n, on entend [ɛ] ; examen, bien : en fait [ɛ̃] ; femme : em fait [a].',
        '6. CM2 : la dent → le dentiste ; le vent → venteux ; l\'enfant → l\'enfance ; lent → lente → lentement ; doux → douce → doucement.',
      ],
      note: '« Pense » (verbe ou nom : la pensée) a été classé en fin de mot avec -ense : accepter « milieu » si un groupe le justifie par la syllabe. Vendredi : dictée des dix mots (8 sur 10 attendus ; CM2 sur 12).',
    },
    {
      h: '13h50-15h00', dom: 'EPS', titre: 'parcours (allure régulière) ; lutte : situation de référence finale',
      comp: 'Conduire et maîtriser un affrontement individuel ; respecter les règles de sécurité ; assumer les rôles sociaux (programme d\'EPS cycle 3) ; malle USEP des jeux d\'opposition',
      obj: 'Rejouer la situation de référence du début de séquence (rencontres d\'une minute, points pour retourner et immobiliser) pour mesurer ses progrès ; arbitrer une rencontre ; s\'autoévaluer.',
      crit: ['au moins une action marquante (retournement ou immobilisation) dans une rencontre', 'aucune action dangereuse ; on lâche au « Stop ! »', 'l\'arbitre annonce les points justes', 'la fiche bilan est remplie et comparée à la situation de départ'],
      mat: 'Salle polyvalente ; tapis ; chasubles d\'arbitre ; plots, chronomètres ; fiche « Lutte : mon bilan » (une par élève) ; grilles de la situation de départ (novembre) ; carte de l\'arbitre (1er décembre)',
      ref: 'Malle USEP des jeux d\'opposition ; progression de la classe : déséquilibre et sécurité, rencontres par équipes, rôles sociaux, situation de référence finale (fin de séquence)',
      fiche: 'Une par élève',
      coop: 'Groupes de trois ou quatre de gabarits proches : deux lutteurs, un arbitre, un observateur ; rotation des rôles',
      phases: [
        ['Parcours', '10 min', 'Parcours dans la salle (repli prévu par le cadrage) : temps de tour cible, signal toutes les 30 secondes.', 'Courent en comparant leur temps de tour au temps cible'],
        ['Échauffement', '8 min', 'Jeux de déséquilibre à deux, « la tortue ». Rappel des règles de sécurité et des points.', 'S\'échauffent, rappellent les règles'],
        ['Situation de référence', '35 min', 'Trois rencontres d\'une minute par élève contre des adversaires différents de gabarit proche. Observe avec la grille de la classe : actions marquantes, sécurité, arbitrage.', 'Luttent, arbitrent, notent les résultats sur la fiche'],
        ['Bilan', '12 min', 'Fait remplir la fiche bilan et la comparer à la situation de départ : « Qu\'est-ce que tu sais faire maintenant ? » Retour au calme, étirements.', 'Remplissent la fiche, échangent'],
        ['Rangement', '5 min', 'Rangement des tapis par équipes.', 'Rangent'],
      ],
      diff: [['Élèves réticents', 'lutte à genoux ; commencent comme arbitre'], ['Élèves experts', 'rencontre à genoux contre un élève debout plus léger ; arbitrer deux tapis']],
      note: 'Sécurité : pas de prise au cou ni à la tête, pas de torsion, on lâche au « Stop ! », on salue avant et après. Fin de la séquence de lutte ; reprise de la séance du mardi en P3 avec la danse.',
    },
    {
      h: '15h00-15h45', dom: 'Arts plastiques', titre: 'paysage d\'île : exposition (accrochage, cartels) ; rencontre : Courbet, La Vague (1869)',
      comp: 'Exposer : présenter ses productions et prendre en compte le spectateur ; s\'exprimer, analyser sa pratique, établir une relation avec celle des artistes (programme d\'arts plastiques, cycle 3)',
      obj: 'Préparer l\'exposition des paysages d\'île : choisir un emplacement, écrire le cartel de sa production (titre, auteur, date, matières et gestes, effet recherché) ; revoir La Vague de Courbet pour comprendre ce qu\'est un cartel et comparer les matières.',
      crit: ['le cartel est complet (cinq rubriques)', 'l\'effet recherché est dit en une phrase', 'l\'élève relève un point commun avec l\'œuvre de Courbet'],
      mat: 'Productions terminées (1er décembre) ; fiche « Mon cartel » (quatre cartels par page, à découper) ; pâte adhésive, ficelle et pinces ; reproduction de Gustave Courbet, « La Vague » (1869) à projeter',
      ref: 'Gaillot : pratique, verbalisation, référence ; présentation des productions (programme : « la présentation de l\'œuvre ») ; Gustave Courbet, La Vague, 1869, huile sur toile (série de vagues peintes à Étretat), vue le 17 novembre',
      fiche: 'Fiche cartels (une page pour quatre élèves)',
      phases: [
        ['Rencontre de l\'œuvre', '10 min', 'Projette La Vague et son cartel (Gustave Courbet, La Vague, 1869, huile sur toile). « Que nous apprend le cartel ? Que nous apprend le tableau ? Comment Courbet fait-il sentir la force de la vague ? » (matière épaisse, couteau, ciel sombre).', 'Lisent le cartel, observent, comparent avec leur production'],
        ['Cartels', '15 min', 'Distribue les cartels : « Ton titre, ton nom, la date, tes matières et tes gestes, ce que tu as voulu faire sentir. » Aide à formuler l\'effet.', 'Écrivent leur cartel'],
        ['Accrochage', '15 min', 'Organise l\'accrochage dans le couloir ou la classe : par effet (vent, tempête, calme) ou par matières, au choix de la classe ; hauteur des yeux d\'un élève.', 'Proposent un ordre, accrochent, placent les cartels'],
        ['Visite', '5 min', '« Quelle production arrête ton regard ? Pourquoi ? »', 'Visitent, disent une raison'],
      ],
      diff: [['Élèves en difficulté d\'écriture', 'cartel à cocher pour les matières et les gestes, effet dicté à l\'adulte'], ['Élèves qui ont fini', 'écrire le texte d\'accueil de l\'exposition']],
      corrige: ['Cartel de l\'œuvre : Gustave Courbet, La Vague, 1869, huile sur toile.', 'Points communs attendus : la matière épaisse, les gestes visibles, la mer et le ciel qui occupent tout le tableau ; différences : Courbet peint à l\'huile, la classe a utilisé gouache, colle, sable, papiers.'],
      note: 'Courbet a peint plusieurs « La Vague » vers 1869-1870 : prendre une reproduction dont le musée indique 1869, en accès libre dans les collections en ligne. Les productions serviront au décor du spectacle (cadrage).',
    },
    {
      h: '15h45-16h00', dom: 'Conjugaison', titre: 'le présent des verbes en -ir : entraînement',
      comp: 'Maîtriser la morphologie verbale écrite du présent (programmes 2025)',
      obj: 'Écrire sans erreur le présent des verbes en -ir en choisissant le modèle : finir (nous finissons, 2e groupe) ou partir (je pars, nous partons, 3e groupe).',
      crit: ['8 formes justes sur 10', 'le test « nous …issons » est utilisé pour choisir le modèle', '-s, -s, -t au singulier pour les deux modèles'],
      mat: 'Ardoises ; tableau du présent de la classe (verbes en -ir, hier) ; pas de fiche',
      ref: 'Gourdet (plus grande récurrence) ; tableau du présent de la classe',
      phases: [
        ['Rappel', '2 min', '« Comment savoir si un verbe en -ir se conjugue comme finir ou comme partir ? » Le test : nous finissons / nous partons.', 'Rappellent le test'],
        ['Ardoise', '10 min', 'Dicte : ' + ARDOISE.map(a => `${a[0]} (${a[1]})`).join(', ') + '. Puis la phrase : « ' + PHRASE_CONJ + ' »', 'Écrivent, lèvent, justifient par le tableau'],
        ['Bilan', '3 min', 'Relève les erreurs fréquentes (ils choisisent, tu sort, je dor, ils sortissent).', 'Corrigent'],
      ],
      corrige: [ARDOISE.map(a => (a[0] === 'je' ? 'je' : a[0]) + ' ' + a[2]).join(', ') + '.', 'Phrase : ' + PHRASE_CONJ + ' (sortir comme partir ; choisir comme finir).'],
      note: 'Verbes en -ir relevés dans Lucy Lost : en attente (texte non disponible ici) ; les ajouter au tableau quand les élèves les trouvent.',
    },
  ],
  fiches: [
    {
      dom: 'Grammaire', niv: 'CM1 et CM2', titre: 'Les chaînes d\'accord : je manipule', b: [
        { t: 'consigne', n: 1, x: 'Barre les mots que l\'on peut supprimer. Entoure le nom noyau.' },
        { t: 'calc', cols: 2, x: GN.map(g => g[0]) },
        { t: 'consigne', n: 2, x: 'Écris au pluriel (ou au singulier s\'il est au pluriel). Entoure les lettres qui changent.' },
        { t: 'table', head: ['Groupe nominal', 'Je le transforme'], w: [4400, 5800], h: 300, rows: NOMBRE.map(g => [g[0], '']) },
        { t: 'consigne', n: 3, x: 'Lis à voix haute « une fumée sombre / des fumées sombres ». Qu\'entends-tu changer ? Qu\'est-ce qui change à l\'écrit ? (Je réponds à l\'oral, avec mon groupe.)' },
        { t: 'consigne', n: 4, x: 'Remplace le nom par le nom proposé. Change ce qu\'il faut. L\'adjectif change-t-il ?' },
        { t: 'p', x: GENRE.map(g => `${g[0]} (→ ${g[1]}) : ……………………………………`) },
        { t: 'consigne', n: 5, x: 'Ajoute un adjectif bien accordé : les grands navires (noir) · la vieille dame (souriant) · un coup de tonnerre (violent).' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 6, x: 'CM2 : ces nappes de brouillard (épais) : écris les deux accords possibles et explique. Puis écris au pluriel : « La vieille dame semblait fatiguée. » « Le canot de sauvetage était plein. »' },
        { t: 'lignes', n: 1 },
      ],
    },
    {
      dom: 'Mathématiques', niv: 'CM1', titre: 'Comparer, ranger, encadrer', b: [
        { t: 'texte', x: ['Je compare d\'abord les parties entières, puis les **dixièmes**, puis les **centièmes**. 3,5 > 3,45 car 5 dixièmes > 4 dixièmes (3,50 > 3,45).', '⚠ Le nombre le plus long n\'est pas forcément le plus grand.', 'Encadrer entre deux entiers qui se suivent : 3 < 3,45 < 4. Sur la droite graduée, le plus grand est le plus à droite.'], fill: 'FFF8E7' },
        { t: 'consigne', n: 1, x: 'Écris <, > ou =.' },
        { t: 'calc', cols: 3, x: M1.ex1.map(([a, b]) => `${a} …… ${b}`) },
        { t: 'consigne', n: 2, x: 'Range dans l\'ordre croissant (du plus petit au plus grand) : ' + M1.ex2.join(' ; ') },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 3, x: 'Encadre entre deux nombres entiers qui se suivent.' },
        { t: 'calc', cols: 2, x: M1.ex3.map(s => `…… < ${s} < ……`) },
        { t: 'consigne', n: 4, x: 'Écris les nombres A et B. Place 3,6 et 3,45 (environ) sur la droite.' },
        { t: 'img', src: IMG('droite_3_4_AB.png'), w: 620, h: 70 },
        { t: 'p', x: 'A = ……………    B = ……………' },
        { t: 'consigne', x: 'Pour aller plus loin : écris un nombre plus grand que 3,4 et plus petit que 3,5.' },
        { t: 'lignes', n: 1 },
      ],
    },
    {
      dom: 'Mathématiques', niv: 'CM2', titre: 'Comparer, ranger, encadrer, intercaler', b: [
        { t: 'texte', x: ['Je compare les parties entières, puis les **dixièmes**, les **centièmes**, les **millièmes** : 0,47 > 0,407 (470 millièmes > 407 millièmes).', 'Encadrer au dixième : 3,4 < 3,45 < 3,5. Entre deux décimaux, je peux toujours en **intercaler** un autre : 3,45 < 3,455 < 3,46.'], fill: 'FFF8E7' },
        { t: 'consigne', n: 1, x: 'Écris <, > ou =.' },
        { t: 'calc', cols: 3, x: M2.ex1.map(([a, b]) => `${a} …… ${b}`) },
        { t: 'consigne', n: 2, x: 'Range dans l\'ordre décroissant (du plus grand au plus petit) : ' + M2.ex2.join(' ; ') },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 3, x: 'Encadre au dixième.' },
        { t: 'calc', cols: 2, x: M2.ex3.map(s => `…… < ${s} < ……`) },
        { t: 'consigne', n: 4, x: 'Intercale un nombre.' },
        { t: 'calc', cols: 2, x: M2.ex4.map(([a, b]) => `${a} < …… < ${b}`) },
        { t: 'consigne', n: 5, x: 'Écris les nombres E et F. Place 3,45 et 3,405 sur la droite.' },
        { t: 'img', src: IMG('droite_34_35_EF.png'), w: 620, h: 70 },
        { t: 'p', x: 'E = ……………    F = ……………' },
        { t: 'consigne', x: 'Pour aller plus loin : écris trois nombres entre 2,15 et 2,16.' },
        { t: 'lignes', n: 1 },
      ],
    },
    {
      dom: 'Lecture', niv: 'Tous', titre: 'Le courant du secteur est dangereux (lecture documentaire)', b: [
        { t: 'texte', x: DOC, small: true },
        { t: 'img', src: IMG('secteur_schema.png'), w: 600, h: 218 },
        { t: 'p', x: LEGENDE_SCHEMA },
        { t: 'img', src: IMG('picto_danger.png'), w: 70, h: 64 },
      ],
    },
    {
      dom: 'Lecture', niv: 'Tous', titre: 'Le courant du secteur : texte, schéma, légende', b: [
        { t: 'p', x: 'Le document est sur la page « Le courant du secteur est dangereux ». **Un mot du texte → une lettre du schéma → un numéro de paragraphe.**' },
        { t: 'consigne', n: 1, x: 'Écris la légende de chaque lettre avec les mots du texte. 2. Note le paragraphe qui en parle.' },
        { t: 'table', head: ['Lettre', 'Légende (mots du texte)', 'Paragraphe'], w: [1400, 6600, 2200], h: 440, rows: LEGENDES.map(l => [l[0], '', '']) },
        { t: 'consigne', n: 3, x: 'Quel paragraphe ne correspond à aucune lettre ? Pourquoi ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 4, x: 'Une information que montre le schéma mais que le texte ne dit pas ; une information que donne le texte mais que le schéma ne montre pas.' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 5, x: 'Pourquoi la pile de la classe n\'est-elle pas dangereuse, alors que la prise l\'est ? Utilise deux nombres du texte.' },
        { t: 'lignes', n: 2 },
        { t: 'consigne', n: 6, x: 'Que veut dire le panneau jaune avec un éclair ? Que dois-tu faire quand tu le vois ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 7, x: 'CM2 : écris une phrase de légende pour tout le schéma. Quelle différence entre électrisation et électrocution ?' },
        { t: 'lignes', n: 1 },
      ],
    },
    {
      dom: 'Lecture', niv: 'Version aménagée', n1: true, titre: 'Le courant du secteur : le texte', b: [
        { t: 'texte', x: [DOC[0], DOC[2], DOC[3], DOC[4], DOC[5]] },
      ],
    },
    {
      dom: 'Lecture', niv: 'Version aménagée', n1: true, titre: 'Le courant du secteur : je relie', b: [
        { t: 'img', src: IMG('secteur_schema.png'), w: 600, h: 218 },
        { t: 'p', x: 'Je recopie sous chaque lettre : la centrale · les lignes · le transformateur · le compteur · la prise' },
        { t: 'table', center: true, head: ['A', 'B', 'C', 'D', 'E'], w: [2040, 2040, 2040, 2040, 2040], h: 600, rows: [['', '', '', '', '']] },
        { t: 'qcm', x: [
          ['1. Où est produit le courant ?', 'dans la prise', 'dans une centrale', 'dans la pile'],
          ['2. Le courant arrive dans les maisons à :', '230 volts', '4,5 volts', '400 volts'],
          ['3. Le courant du secteur est dangereux car :', 'notre corps conduit le courant', 'il est froid', 'il fait du bruit'],
          ['4. Je ne dois jamais :', 'utiliser une pile', 'mettre un objet dans une prise', 'éteindre la lumière'],
        ] },
      ],
    },
    {
      dom: 'Orthographe', niv: 'Tous', titre: 'Le son [ɑ̃] en, em : des constats à la règle', b: [
        { t: 'p', x: 'Je regarde le classement de mon groupe (lundi).' },
        { t: 'consigne', n: 1, x: 'Mots en em : quelle lettre vient juste après le m ? Écris trois exemples.' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 2, x: 'Le son [ɑ̃] au début du mot : écris trois mots qui commencent par en- et deux par em-.' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 3, x: 'Le son [ɑ̃] à la fin du mot : quelles fins de mot trouves-tu ? Un exemple pour chacune.' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 4, x: 'le vent / ils tremblent : entend-on [ɑ̃] à la fin ? Pourquoi ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 5, x: 'ennemi, chienne, examen, bien, femme : pourquoi sont-ils des intrus ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 6, x: 'CM2 : trouve un mot de la même famille. la dent → ……… le vent → ……… l\'enfant → ……… lent → ……… doux → ………' },
        { t: 'consigne', x: 'Ma trace écrite' },
        { t: 'texte', x: ['Au début d\'un mot, [ɑ̃] s\'écrit souvent ……… ou ……… : enfant, emporter.', 'Devant ………, ………, ……… on écrit em : emmener, trembler, le temps.', 'À la fin d\'un mot : -ent, ………, ……… : le vent, le moment, le silence.', '⚠ -ent ne se prononce pas à la fin d\'un ……… au pluriel : ils tremblent.', '⚠ en suivi de n ou d\'une voyelle ne fait pas [ɑ̃] : ennemi, chienne.', 'La famille garde la graphie : le vent → venteux ; lent → lentement.'], fill: 'FFF8E7' },
      ],
    },
    {
      dom: 'EPS', niv: 'Tous', titre: 'Lutte : mon bilan', b: [
        { t: 'consigne', n: 1, x: 'Mes trois rencontres' },
        { t: 'table', head: ['Rencontre', 'Contre', 'Mes points', 'Ses points', 'Gagné, nul, perdu'], w: [1700, 2900, 1800, 1800, 2000], h: 520, rows: [['1', '', '', '', ''], ['2', '', '', '', ''], ['3', '', '', '', '']] },
        { t: 'consigne', n: 2, x: 'Je m\'évalue : je colorie la case.' },
        { t: 'table', head: ['Ce que je sais faire', 'Pas encore', 'Parfois', 'Toujours'], w: [5400, 1600, 1600, 1600], h: 480, rows: [
          ['Je salue avant et après la rencontre', '', '', ''],
          ['Je respecte la sécurité (ni cou, ni tête, ni torsion)', '', '', ''],
          ['Je lâche dès que l\'arbitre dit « Stop ! »', '', '', ''],
          ['Je déséquilibre mon adversaire', '', '', ''],
          ['Je retourne mon adversaire sur le dos', '', '', ''],
          ['J\'immobilise mon adversaire 3 secondes', '', '', ''],
          ['J\'arbitre une rencontre (commandes, points)', '', '', ''],
        ] },
        { t: 'consigne', n: 3, x: 'Depuis le début, j\'ai progressé dans :' },
        { t: 'lignes', n: 2 },
      ],
    },
    {
      dom: 'Arts plastiques', niv: 'Quatre élèves', titre: 'Mon cartel (à découper)', b: [
        { t: 'texte', x: ['**Modèle** : Gustave Courbet, « La Vague », 1869, huile sur toile.'], fill: 'FFF8E7' },
        ...[1, 2, 3, 4].map(() => ({ t: 'texte', fill: 'FFFFFF', x: ['Titre : ……………………………………………………   Auteur : ……………………………………', 'Date : décembre 2026   Matières et gestes : ……………………………………………………', 'Ce que j\'ai voulu faire sentir : ……………………………………………………………………………', '…………………………………………………………………………………………………………………………'] })),
      ],
    },
  ],
  // pour verif_mardi.py
  _verif: { GN, NOMBRE, GENRE, ATTRIBUT, M1, M2, ARDOISE, PHRASE_CONJ, LEGENDES },
};
