// P2 S6 (7-11 décembre 2026), S13 de l'année. Planning préparé le dimanche 6 décembre (tâche planifiée).
// Les fichiers des jours (lundi.js, mardi.js, jeudi.js, vendredi.js) sont écrits la veille au soir de chaque jour de classe,
// d'après ce planning, le cadrage et la semaine modèle p2s3 ; les ajouter alors à `days`.
const path = require('path');
const fs = require('fs');
const O = require('./ortho');
const C = require('./commun');
const JOURS = ['lundi', 'mardi', 'jeudi', 'vendredi'];

module.exports = {
  periode: 2, semaine: 6,
  generateurs: { dir: path.join(__dirname, '..', '..', 'gen', 'p2s6'), tables: { Lundi: '6 et 7', Mardi: '6 et 7', Jeudi: '6 et 7', Vendredi: '6 et 7' } },
  dates: '7-11 décembre 2026', dossier: 'Periode_2/Semaine_06_7-11_decembre',
  planning: {
    jours: ['Lundi 7 décembre', 'Mardi 8 décembre', 'Jeudi 10 décembre', 'Vendredi 11 décembre'],
    lead: "Comparer, ranger, encadrer des décimaux (CM2 : intercaler) ; chaînes d'accord du GN (2/3) ; présent des verbes en -ir. Lucy Lost : pivot ch. 20 en classe, ch. 21 à 24 à la maison. Son [ɑ̃] (2) : en, em (fiche 10). Temps forts : laïcité (9 déc., EMC jeudi), droits de l'homme (10 déc.). Aucun férié.",
    rows: [
      ['Verbe du jour (8h30)', 'sembler (avoir)', 'entrer (être)', 'trembler (avoir)', 'découvrir (avoir, 3e groupe)'],
      ['Dictée réflexive · vocabulaire (8h40)', 'Chaîne d\'accord du GN, jusqu\'au mot « abandonnées »', 'PP avec être : accord avec le sujet', 'Son [ɑ̃] 3/4 : en, em à l\'épreuve', 'Voc : mer et île, sens propre et sens figuré (le large, le courant, la barre, le pont)'],
      ['Calcul mental (8h55)', 'Calcul réfléchi : 1/2 = 0,5 ; 1/4 = 0,25 ; comparer 0,5 et 0,45', 'Série tables de 6 et 7 + 5 procédures', 'Furet de 0,1 en 0,1 et de 0,25 en 0,25 ; flash décimaux', 'Bilan : tables de 6 et 7 + procédures'],
      ['Écrit · langue (9h10)', '« Il resta de glace. »', 'Grammaire : les chaînes d\'accord dans le GN (2/3), critères et manipulations', '« Tout bascula. »', 'Réécriture de lundi'],
      ['Problème du jour (9h55)', 'Durées : jour 1, problème 1 (heure de fin, kermesse)', 'Jour 1, problème 2 (cantine)', 'Jour 2 : à rebours (heure de début, durée manquante)', 'Évaluation, nouveau contexte (centre équestre)'],
      ['Mathématiques (10h30)', 'Comparer des décimaux : situation de recherche (concours de saut : 3,45 m, 3,5 m…)', 'Comparer, ranger, encadrer : institutionnalisation (droite graduée ; CM2 : intercaler)', 'Géom (espace) : coder et décoder un déplacement sur quadrillage (CM2 : « tourner de 90° », robot ou Scratch)', 'Comparer, ranger, encadrer : entraînement différencié et bilan'],
      ['Lecture (11h10)', 'Rappel ch. 16 à 19 ; ch. 20, temps 1 à 3 en deux temps (prédictions), débat · chasse', 'Documentaire : relier texte, schéma et légende (le courant du secteur est dangereux) · chasse', 'Fluence sur un passage du ch. 20 (20 min) · chasse', 'Dictée bilan (11h10) ; ch. 20, temps 4 à 6 : trois activités en groupes hétérogènes + commande (14h15)'],
      ['Anglais', 'Rituel ; Christmas words (flashcards) (15 min)', 'Stick Man : la fin de l\'histoire (Noël), compréhension orale, th (30 min)', 'Binômes : I like / I don\'t like, my, his, her ; CM2 comparatifs ; notebook (30 min)', 'Chant de Noël ; répéter les questions de l\'interview (15 min)'],
      ['Orthographe [ɑ̃]', '1/4 grand corpus en, em : chercher et classer (14h15)', '2/4 des constats à la règle, trace (13h30)', '3/4 en dictée réflexive', '4/4 dix mots, dictée (13h30)'],
      ['Conjugaison', 'Présent : verbes en -ir, finir (nous finissons) ou partir (je pars) ? (14h30)', 'Verbes en -ir : entraînement (15h45)', '—', '—'],
      ['Sciences', 'Météo ; trace (conducteurs et isolants) ; projet de jeu électrique : principe, cahier des charges', '—', 'Jeu électrique : construire la maquette, schématiser le circuit caché ; sécurité (secteur)', '—'],
      ['Histoire · EMC', 'H : comment Napoléon Bonaparte devient-il empereur ? (Sacre, Code civil)', '—', 'EMC : la laïcité (9 décembre), charte de la laïcité à l\'École, débat réglé', 'H : trace, frise (1789, 1792, 1804) · conseil de classe'],
      ['EPS', 'Parcours : allure régulière, situation de référence finale', 'Lutte : situation de référence finale (70 min)', 'Parcours : obstacles', 'Parcours : bilan et autoévaluation'],
      ['Arts', '—', 'AP : paysage d\'île, finitions et exposition ; rencontre : Courbet, La Vague (1869)', 'Musique : le canon ; chant de fin d\'année (répétition)', 'Lecture à voix haute (13h45)'],
    ],
    objectifs: [
      ['Français', 'Affiner les critères des chaînes d\'accord : remplacer le nom par un nom de l\'autre genre ou nombre et observer ce qui change (déterminant, adjectif) ; CM2 : le complément du nom ne change pas, l\'accord peut traverser le verbe (« les maisons semblaient abandonnées »). Accorder le participe passé avec être. Classer les verbes en -ir au présent : finir (nous finissons, 2e groupe) ou partir (je pars, nous partons, 3e groupe).'],
      ['Orthographe et vocabulaire', 'Écrire [ɑ̃] avec en, em selon la place dans le mot (en-, em- au début ; -ent, -ment, -ence à la fin), m devant m, b, p (emporter, trembler, emmener) ; ne pas confondre avec en qui ne fait pas [ɑ̃] (ennemi, examen, chienne) ni avec -ent muet des verbes ; dix mots (8 sur 10 attendus ; CM2 sur 12). Distinguer sens propre et sens figuré des mots de la mer (le large, le courant, la barre).'],
      ['Écriture et lecture', 'Intégrer une phrase inductrice à double sens (« rester de glace », « tout bascula ») et tenir l\'interprétation choisie. Formuler des prédictions et les confronter au texte ; distinguer ce que croient les personnages et ce que sait le lecteur (« Wasser. Gut. ») ; classer les indices sur l\'identité de Lucy. Relier un texte documentaire à son schéma et à ses légendes.'],
      ['Mathématiques', 'Comparer deux décimaux (partie entière, puis dixièmes, centièmes, millièmes ; 3,5 > 3,45), ranger, encadrer entre deux entiers (CM2 : au dixième, intercaler un décimal entre 3,4 et 3,5), placer sur une droite graduée. Coder et décoder un déplacement sur quadrillage (CM2 : avec des quarts de tour). Calculer une heure de fin, une heure de début, une durée (heures et minutes).'],
      ['Autres', 'Réinvestir circuit, conducteurs et isolants dans un projet (jeu de questions-réponses) et connaître le danger du courant du secteur ; comprendre comment Napoléon Bonaparte devient empereur et ce qui reste de son œuvre (Code civil, préfets) ; comprendre la laïcité à l\'école (liberté de conscience, neutralité) ; comprendre la fin d\'une histoire en anglais et nommer des mots de Noël ; chanter en canon.'],
    ],
    son: {
      titre: 'Son [ɑ̃] (2) : en, em (fiche 10)',
      seq: 'Séquence inductive en 4 temps, dans la suite de la fiche 9 : lundi, classer un corpus de 40 mots en en / em et 6 intrus (ennemi, chienne, examen, femme, ils tremblent, bien) selon la place du son dans le mot ; mardi, constats (en-, em- au début ; -ent, -ment, -ence à la fin ; m devant m, b, p), contre-exemples, trace ; jeudi, la trace à l\'épreuve dans la dictée réflexive (« Pendant longtemps, le vent a fait trembler les volets. ») ; vendredi, mémorisation et dictée des dix mots (8 sur 10 attendus).',
      mots: O.dixMots,
      note: `CM2 : + ${O.cm2Plus.join(', ')} (sur 12). Élèves fragiles : les 6 premiers. Point de morphologie : la famille de mots garde la graphie (vent, venter ; dent, dentiste ; lent, lentement ; temps, temporaire). Pièges : emmener, emporter (em devant m, p) ; en qui fait [ɛ̃] (examen, bien) ou [ɛ] (ennemi, chienne) ; -ent muet des verbes (ils tremblent) ; femme [a].`,
    },
    verbes: [
      ['Lundi', 'sembler', 'avoir', `1er groupe, colonne -er ; ${C.PIEGES.sembler}`, `Phrase : « ${C.PHRASES.Lundi} »`],
      ['Mardi', 'entrer', 'être', `1er groupe ; ${C.PIEGES.entrer}`, `Phrase : « ${C.PHRASES.Mardi} »`],
      ['Jeudi', 'trembler', 'avoir', `1er groupe ; ${C.PIEGES.trembler}`, `Phrase : « ${C.PHRASES.Jeudi} »`],
      ['Vendredi', 'découvrir', 'avoir', `3e groupe ; ${C.PIEGES.decouvrir} ; récapitulatif des quatre verbes avant la dictée bilan`, `Phrase de la dictée bilan : « ${C.PHRASES.Lundi} ${C.PHRASES.Mardi} ${C.PHRASES.Jeudi} ${C.PHRASES.Vendredi} » (CM1 : les trois premières)`],
    ],
    materiel: [
      ['Lundi', 'Fiche « concours de saut » (résultats 3,45 m ; 3,5 m ; 3,405 m ; 3,54 m…), tableau de numération agrandi (dixièmes, centièmes, millièmes), bandes unité ; corpus de 46 mots en étiquettes (en, em et intrus), un jeu par groupe de quatre ; frise des deux histoires de Lucy Lost (rappel des ch. 16 à 19) ; instruments météo ; reproduction du Sacre de Napoléon (David) et extrait du Code civil ; matériel du jeu électrique pour la présentation (une maquette si possible).'],
      ['Mardi', 'Corpus de GN des ch. 15 et 16 (voir plan_P2) sur affiche et en étiquettes manipulables, flèches de couleur des chaînes d\'accord ; tableau du présent de la classe ; droite graduée agrandie (de 3 à 4, en dixièmes et centièmes) ; tapis, chasubles d\'arbitre, grille d\'observation (lutte) ; paysages d\'île de la classe, reproduction de La Vague (Courbet) ; album Stick Man ; texte documentaire et schéma « le courant du secteur est dangereux ».'],
      ['Jeudi', 'Quadrillages (feuille et grand quadrillage au sol ou au tableau), cartes de codage (flèches ; CM2 : avancer, tourner d\'un quart de tour), robot de sol ou Scratch si disponible ; pour le jeu électrique : piles 4,5 V, lampes et douilles, fils, attaches parisiennes, papier aluminium, carton, ruban adhésif ; charte de la laïcité à l\'École (affiche) et cartes de rôles du débat ; chronomètres et graphique de fluence ; haies basses, cerceaux, plots ; chant en canon.'],
      ['Vendredi', 'Fiches bilan comparer, ranger, encadrer (CM1, CM2) ; version aménagée de la dictée (texte à trous) ; fiches des trois activités du ch. 20 (questionner l\'auteur, enseignement réciproque, tableau des indices) et cartes de rôles ; frise chronologique de la classe (histoire) ; cahier du conseil ; cahier de lexique (carte de la mer et de l\'île).'],
      ['Toute la semaine', 'Fiches élèves de chaque jour (fichiers « fiches_eleves » du cahier journal du jour) ; carnet de chasse au mot de la semaine (chapitre 20) ; affiche « avoir bloque, être laisse passer » ; tableau du présent ; fichier « problème du jour » de chaque jour (générateur, graine CJ-P2S6) ; horloge à aiguilles et droite du temps pour le problème du jour.'],
    ],
    fournir: [
      ['Lecture suivie, pivot', 'Chapitre 20 « La maison des Pestiférés » : Lucy-Lost/1_Textes_adaptes/20_Lucy-Lost_chapitre.docx (●, ●●, ●●●) et Lucy-Lost/2_Comprehension/20_Lucy-Lost_chapitre.docx (QCM N1-N3, version enseignant) — lundi et vendredi. Repérer l\'arrêt avant l\'arrivée à St Helen\'s (prédictions) et le passage de fluence de jeudi.'],
      ['Lecture à la maison', 'Chapitres 21 à 24 à lire à la maison d\'ici au lundi 14 décembre : textes adaptés (21 à 24_Lucy-Lost_chapitre.docx), audio et résumé illustré pour les élèves fragiles (garde-fou du cadrage) ; le rappel collectif se fera le lundi 14.'],
      ['Supports à réunir', 'Album Stick Man (Julia Donaldson) ; un texte documentaire court avec schéma sur les dangers du courant du secteur (manuel de sciences, BCD) ; séquence La main à la pâte « Construisons un jeu électrique » (https://fondation-lamap.org/sites/default/files/sequence_pdf/construisons-un-jeu-electrique.pdf, vérifié) ; DANE Nancy-Metz, « Découvrir qui est Napoléon Bonaparte » (lien non vérifiable ce matin) ; reproductions du Sacre de Napoléon et de La Vague ; charte de la laïcité à l\'École ; un robot de sol si l\'école en a.'],
      ['Vigilance chapitre 20', 'La peur de la baleine rappelle le naufrage : rester attentif aux élèves sensibles. « Wasser. Gut. » n\'est pas une preuve : bien séparer ce que croient les personnages et ce que sait le lecteur, sans annoncer la suite. Jim doute, Mary croit : deux façons de voir, présentées avec respect (lien possible avec la laïcité jeudi : liberté de conscience).'],
    ],
  },
  // Jours ajoutés au fil de la semaine par la tâche du soir
  days: JOURS.filter(j => fs.existsSync(path.join(__dirname, j + '.js'))).map(j => require('./' + j)),
};
