// P2 S5 (30 novembre-4 décembre 2026), S12 de l'année. Planning préparé le dimanche 29 novembre (tâche planifiée).
// Les fichiers des jours (lundi.js, mardi.js, jeudi.js, vendredi.js) sont écrits la veille au soir de chaque jour de classe,
// d'après ce planning, le cadrage et la semaine modèle p2s3 ; les ajouter alors à `days`.
const path = require('path');
const fs = require('fs');
const O = require('./ortho');
const C = require('./commun');
const JOURS = ['lundi', 'mardi', 'jeudi', 'vendredi'];

module.exports = {
  periode: 2, semaine: 5,
  generateurs: { dir: path.join(__dirname, '..', '..', 'gen', 'p2s5'), tables: { Lundi: '4 et 8', Mardi: '4 et 8', Jeudi: '4 et 8', Vendredi: '4 et 8' } },
  dates: '30 novembre-4 décembre 2026', dossier: 'Periode_2/Semaine_05_30_novembre-4_decembre',
  planning: {
    jours: ['Lundi 30 novembre', 'Mardi 1er décembre', 'Jeudi 3 décembre', 'Vendredi 4 décembre'],
    lead: "De la fraction décimale à l'écriture à virgule (CM2 : millièmes), chaînes d'accord dans le GN, présent de la colonne ⚠. Lucy Lost ch. 15 à 19 en classe, pivot ch. 15 « Torpille ! Torpille ! » (ch. 16 lu dès jeudi) ; lundi, rappel des ch. 11 à 14. Son [ɑ̃] (fiche 9). Temps forts : 3 déc., journée des personnes handicapées ; Téléthon les 4-5 déc. Aucun férié.",
    rows: [
      ['Verbe du jour (8h30)', 'quitter (avoir)', 'monter (être)', 'dormir (avoir, 3e groupe)', 'frapper (avoir)'],
      ['Dictée réflexive · vocabulaire (8h40)', 'GN ; PP avec avoir', 'PP avec être : accord', 'Son [ɑ̃] 3/4 : la trace à l\'épreuve', 'Voc : mer et île, familles et dérivation (marin, marée, maritime ; îlot, presqu\'île)'],
      ['Calcul mental (8h55)', 'Calcul réfléchi : 34/10 = 3,4 ; × et : 10 (décimaux)', 'Série tables de 4 et 8 + 5 procédures', 'Furet, ardoise, flash fractions et décimaux', 'Bilan : tables de 4 et 8 + procédures'],
      ['Écrit · langue (9h10)', '« Ils tirèrent un trait. »', 'Grammaire : les chaînes d\'accord dans le GN (1/3), observation du corpus', '« Elle prit le large. »', 'Réécriture de lundi'],
      ['Problème du jour (9h55)', 'Monnaie, liste de courses : jour 1, problème 1 (monnaie rendue)', 'Jour 1, problème 2', 'Jour 2 : à l\'envers (prix d\'un article, billet donné)', 'Évaluation, nouveau contexte (boutique du zoo)'],
      ['Mathématiques (10h30)', 'Écriture à virgule : situation de recherche (écrire plus court 3 + 4/10 + 7/100)', 'Écriture à virgule, tableau de numération (CM2 : millièmes) : institutionnalisation', 'Géom : carré et rectangle sur papier uni, coder (CM2 : triangle rectangle)', 'Écriture à virgule : entraînement différencié et bilan'],
      ['Lecture (11h10)', 'Rappel ch. 11 à 14 (10 min) ; ch. 15, temps 1 à 3, débat · chasse', 'Documentaire : trouver l\'idée principale d\'un paragraphe (conducteurs et isolants) · chasse', 'Fluence ch. 15 (10 min) + lecture offerte du ch. 16 · chasse', 'Dictée bilan (11h10) ; ch. 15, temps 4 à 6 : trois activités en groupes hétérogènes + commande (14h15)'],
      ['Anglais', 'Rituel ; Stick Man : la famille, réactivation (15 min)', 'Stick Man : la suite du voyage, compréhension orale, th (30 min)', 'Binômes : my, his, her, like / don\'t like ; CM2 comparatifs (taller than) ; notebook (30 min)', 'Chant ; écrire les questions de l\'interview (15 min)'],
      ['Orthographe [ɑ̃]', '1/4 grand corpus : chercher et classer (14h15)', '2/4 des constats à la règle, trace (13h30)', '3/4 en dictée réflexive', '4/4 dix mots, dictée (13h30)'],
      ['Conjugaison', 'Présent, colonne ⚠ : aller, faire, dire, pouvoir, vouloir (14h30)', 'Colonne ⚠ : entraînement (15h45)', '—', '—'],
      ['Sciences', 'Météo ; trace (pannes) ; conducteurs ou isolants ? protocole', '—', 'Expérience au testeur : classer les matériaux, comparer les groupes, conclure', '—'],
      ['Géographie · EMC', 'G : comment nous déplaçons-nous chaque jour ? (enquête, plan)', '—', 'EMC : les libertés fondamentales ; dignité et handicap (3 décembre), débat réglé', 'G : trace, carte · conseil de classe'],
      ['EPS', 'Parcours : allure régulière', 'Lutte : rôles sociaux, arbitre et observateur (70 min)', 'Parcours : obstacles', 'Parcours : bilan'],
      ['Arts', '—', 'AP : paysage d\'île, matières et textures (verbalisation, rencontre d\'une œuvre)', 'Musique : les timbres (Pierre et le loup, écoute active) ; chant de fin d\'année', 'Lecture à voix haute (13h45)'],
    ],
    objectifs: [
      ['Français', 'Observer un corpus de GN et repérer qui commande l\'accord dans le groupe (le nom) et qui le reçoit (déterminant, adjectif) ; CM2 : le complément du nom ne s\'accorde pas avec le nom qu\'il complète. Accorder le participe passé avec être, ne pas l\'accorder avec avoir. Conjuguer au présent les verbes de la colonne ⚠ (je vais, je fais, je dis, je peux, je veux ; vous faites, vous dites).'],
      ['Orthographe et vocabulaire', 'Choisir entre en, an, em, am (m devant m, b, p) et ne pas confondre avec -ent muet des verbes ; écrire les dix mots (8 sur 10 attendus ; CM2 sur 12). Point de morphologie : féminin des noms de métier en [ɑ̃] (marchand, marchande ; commerçant, commerçante). Construire des familles de mots de la mer et de l\'île.'],
      ['Écriture et lecture', 'Intégrer une phrase inductrice en choisissant le sens propre ou figuré (« prendre le large ») et le tenir. Comprendre un chapitre long qui change de lieu et de narratrice (Merry, à bord) et relier ses indices aux chapitres précédents ; justifier son avis par une phrase du texte. Trouver l\'idée principale d\'un paragraphe documentaire et la reformuler en une phrase.'],
      ['Mathématiques', 'Passer de la fraction décimale à l\'écriture à virgule (3 + 4/10 + 7/100 = 347/100 = 3,47), lire et écrire un nombre décimal dans le tableau de numération (CM2 : jusqu\'aux millièmes). Construire un carré et un rectangle sur papier uni à partir de dimensions et coder la figure (CM2 : triangle rectangle à partir de deux côtés). Résoudre un problème de liste de courses avec rendu de monnaie (euros et centimes).'],
      ['Autres', 'Classer des matériaux en conducteurs et isolants à l\'aide d\'un testeur (CM2 : circuit et formes d\'énergie) ; décrire les déplacements quotidiens à partir d\'une enquête et d\'un plan ; connaître des libertés fondamentales et le principe d\'égale dignité ; comprendre la suite d\'une histoire en anglais et poser des questions sur la famille ; reconnaître les timbres des instruments.'],
    ],
    son: {
      titre: 'Son [ɑ̃] (fiche 9) : en, an, em, am',
      seq: 'Séquence inductive en 4 temps : lundi, classer librement un grand corpus de 48 mots (45 mots fréquents et 3 intrus : chien, femme, ils parlent) en groupes hétérogènes ; mardi, constats (graphème, place dans le mot, lettre qui suit : m devant m, b, p), contre-exemples, trace ; jeudi, la trace à l\'épreuve dans la dictée réflexive (« Les enfants dorment dans la chambre blanche. ») ; vendredi, mémorisation et dictée des dix mots (8 sur 10 attendus).',
      mots: O.dixMots,
      note: `CM2 : + ${O.cm2Plus.join(', ')} (sur 12). Élèves fragiles : les 6 premiers. Point de morphologie de la période : féminin des noms de métier (marchand, marchande ; commerçant, commerçante ; savant, savante) et les accents. Pièges : em, am devant m, b, p (temps, chambre, ensemble, jambes, campagne) ; -ent muet à la fin des verbes (ils pensent) ; en qui ne fait pas [ɑ̃] (chien, examen) ; femme [a].`,
    },
    verbes: [
      ['Lundi', 'quitter', 'avoir', `1er groupe, colonne -er ; ${C.PIEGES.quitter}`, `Phrase : « ${C.PHRASES.Lundi} »`],
      ['Mardi', 'monter', 'être', `1er groupe ; ${C.PIEGES.monter}`, `Phrase : « ${C.PHRASES.Mardi} »`],
      ['Jeudi', 'dormir', 'avoir', `3e groupe, colonne « tous les autres » ; ${C.PIEGES.dormir}`, `Phrase : « ${C.PHRASES.Jeudi} »`],
      ['Vendredi', 'frapper', 'avoir', `1er groupe ; ${C.PIEGES.frapper} ; récapitulatif des quatre verbes avant la dictée bilan`, `Phrase de la dictée bilan : « ${C.PHRASES.Lundi} ${C.PHRASES.Mardi} ${C.PHRASES.Jeudi} ${C.PHRASES.Vendredi} » (CM1 : les trois premières)`],
    ],
    materiel: [
      ['Lundi', 'Bandes unité partagées en dixièmes et centièmes (celles de la semaine dernière), tableau de numération agrandi avec colonnes dixièmes, centièmes (et millièmes pour les CM2), étiquettes « 3 + 4/10 + 7/100 » ; corpus de 48 mots en étiquettes, un jeu par groupe de quatre ; frise des deux histoires de Lucy Lost (rappel des ch. 11 à 14) ; instruments météo ; objets à tester (clou, trombone, gomme, crayon, cuillère en bois, pièce, aluminium, verre, ficelle) ; questionnaire de l\'enquête « Comment viens-tu à l\'école ? » et plan de Moulins.'],
      ['Mardi', 'Affiche du corpus de GN (Lucy Lost ch. 10 à 14, voir plan_P2) et étiquettes des classes de mots, flèches de couleur pour les chaînes d\'accord ; tableau du présent de la classe (colonne ⚠) ; affiche du tableau de numération ; salle polyvalente, tapis, chasubles d\'arbitre (lutte) ; matières et supports du paysage d\'île (production de la semaine dernière) ; album Stick Man ; texte documentaire sur les conducteurs et isolants.'],
      ['Jeudi', 'Papier uni, équerres, règles, compas, crayons bien taillés, fiche des codages (angle droit, longueurs égales) ; testeurs (pile 4,5 V, lampe, fils, pinces), les objets de lundi, tableau de classement par groupe ; chronomètres et graphique de fluence ; haies basses, cerceaux, plots ; cartes de rôles du débat ; enregistrement de Pierre et le loup (Prokofiev) et images des instruments.'],
      ['Vendredi', 'Fiches bilan écriture à virgule CM1 et CM2 ; version aménagée de la dictée (texte à trous) ; fiches des trois activités du ch. 15 (lecture puzzle, débat interprétatif, écrire dans les blancs) et cartes de rôles ; carte de Moulins (trace de géographie) ; cahier du conseil ; cahier de lexique (carte de la mer et de l\'île).'],
      ['Toute la semaine', 'Fiches élèves de chaque jour (fichiers « fiches_eleves » du cahier journal du jour) ; carnet de chasse au mot de la semaine (chapitre 15) ; affiche « avoir bloque, être laisse passer » ; tableau du présent ; fichier « problème du jour » de chaque jour (générateur, graine CJ-P2S5) ; pièces et billets factices pour le problème du jour.'],
    ],
    fournir: [
      ['Lecture suivie, pivot', 'Chapitre 15 « Océan Atlantique, mai 1915 : Torpille ! Torpille ! » : Lucy-Lost/1_Textes_adaptes/15_Lucy-Lost_chapitre.docx (●, ●●, ●●●) et Lucy-Lost/2_Comprehension/15_Lucy-Lost_chapitre.docx (QCM N1-N3, activités du temps 5, version enseignant) — lundi et vendredi. Le passage de fluence de jeudi est à choisir dans le chapitre 15.'],
      ['Lecture en classe', 'Le livre (lecture offerte du chapitre 16 jeudi) ; textes adaptés des chapitres 16 à 19 (16 à 19_Lucy-Lost_chapitre.docx) pour la lecture en autonomie, audio pour les N1.'],
      ['Supports à réunir', 'Album Stick Man (Julia Donaldson) ; un texte documentaire court sur les conducteurs et isolants (BCD, manuel de sciences) ; séquence La main à la pâte « Électricité cycle 3 » (étape conducteurs et isolants) ; Éduscol, ressource CM2 « Se déplacer » (https://eduscol.education.fr/document/16768/download, vérifié) ; un plan de Moulins ; enregistrement de Pierre et le loup.'],
      ['Vigilance chapitre 15', 'Ne pas annoncer la suite ; laisser la culpabilité de Merry comme une question ouverte (débat). Le torpillage du Lusitania est un fait historique (7 mai 1915) : accueillir ce que savent les élèves, rester sobre, penser aux élèves sensibles à la fin angoissante (lecture du ch. 16 dès jeudi).'],
    ],
  },
  // Jours ajoutés au fil de la semaine par la tâche du soir
  days: JOURS.filter(j => fs.existsSync(path.join(__dirname, j + '.js'))).map(j => require('./' + j)),
};
