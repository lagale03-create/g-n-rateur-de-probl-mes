// P2 S7 (14-18 décembre 2026), S14 de l'année, dernière semaine de la période 2. Planning préparé le dimanche 13 décembre (tâche planifiée).
// Les fichiers des jours (lundi.js, mardi.js, jeudi.js, vendredi.js) sont écrits la veille au soir de chaque jour de classe,
// d'après ce planning, le cadrage et la semaine modèle p2s3 ; ils s'ajoutent alors à `days`.
const path = require('path');
const fs = require('fs');
const O = require('./ortho'); // [ɔ̃] on, om (fiche 11) : décalé à la rentrée (demande de Pierre, 14 décembre)
const O6 = require('../p2s6/ortho'); // son de la semaine repris : [ɑ̃] en, em (fiche 10, non faite en S6)
const C = require('./commun');
const JOURS = ['lundi', 'mardi', 'jeudi', 'vendredi'];

module.exports = {
  periode: 2, semaine: 7,
  generateurs: { dir: path.join(__dirname, '..', '..', 'gen', 'p2s7'), tables: { Lundi: '3 et 9', Mardi: '3 et 9', Jeudi: '3 et 9', Vendredi: '3 et 9' } },
  dates: '14-18 décembre 2026', dossier: 'Periode_2/Semaine_07_14-18_decembre',
  planning: {
    jours: ['Lundi 14 décembre', 'Mardi 15 décembre', 'Jeudi 17 décembre', 'Vendredi 18 décembre'],
    lead: "Dernière semaine avant les vacances (reprise le lundi 4 janvier). Décimaux en contexte et bilan de période ; chaînes d'accord du GN (3/3) ; bilan du présent. Lucy Lost : pivot ch. 25 après le conte d'Andersen, ch. 26 à 28 en classe. Son [ɑ̃] en, em (fiche 10, non faite en S6 ; [ɔ̃] on, om décalé), sur le modèle d'orthographe lexicale de Pierre (sons/MODELE.md). Lumière et ombres ; carnet de la Lune (premier quartier jeudi 17). Aucun férié. Ajusté le 14 décembre d'après le bilan de Pierre (bilans/2026-12-14_P2S7_lundi.md) : classe au ch. 20, ch. 21-24 lus à la maison pour jeudi ; recherche « marché de Noël » et deux séries de problèmes mardi ; géographie vendredi ; institutionnalisation « un décimal et son unité », Napoléon et trace de géographie à la rentrée.",
    rows: [
      ['Verbe du jour (8h30)', 'paraître (avoir, 3e groupe)', 'partir (être, 3e groupe)', 'sauter (avoir)', 'retrouver (avoir)'],
      ['Dictée réflexive · vocabulaire (8h40)', 'Chaîne d\'accord du GN à travers le verbe (« nuits… longues »)', 'PP avec être : « sont partis » ; sont / ont / son', 'Son [ɑ̃] en, em : « On remarque » et tableau à coller (étapes 4-5 du modèle), à placer par la préparation de jeudi', 'Voc : bilan, la carte du réseau des mots de la mer et de l\'île'],
      ['Calcul mental (8h55)', 'Calcul réfléchi : × 10, : 10 sur les prix (CM2 : × 100, : 100)', 'Série tables de 3 et 9 + 5 procédures', 'Furet de 0,3 en 0,3 et de 0,9 en 0,9 ; flash fractions et décimaux', 'Bilan : tables de 3 et 9 + procédures'],
      ['Écrit · langue (9h10)', '« Elle sauta le pas. »', 'Grammaire : les chaînes d\'accord dans le GN (3/3), institutionnalisation et trace', '« Il tendit la main. »', 'Réécriture de lundi'],
      ['Problème du jour (9h55)', 'Non fait (reporté à mardi)', 'Les deux séries : jour 1, problème 1 (monnaie rendue, 9h55) et problème 2 (durées, 10h30)', 'Jour 2 : à rebours (billet donné, heure de début)', 'Évaluation, nouveau contexte (marché de Noël)'],
      ['Mathématiques (10h30)', 'Non fait (recherche reportée à mardi)', 'Décimaux en contexte, recherche : le marché de Noël (10h50) ; institutionnalisation « un décimal et son unité » à la rentrée', 'Géom (méso-espace) : angle droit et perpendiculaires dans la cour (CM2 : feuille et cour)', 'Bilan de période : fractions, fractions décimales, fraction-décimal, décomposer, comparer, encadrer, droite graduée (sans « décimal et unité »)'],
      ['Lecture (11h10)', 'Classe au ch. 20 (pivot non fait)', 'Conte d\'Andersen (lecture offerte), parcours du héros ; lancement de la lecture à la maison des ch. 21-24 (11h30) · chasse (ch. 20)', 'Rappel ch. 21-24 (frise) ; ch. 25 temps 1-2 ; fluence (ch. 21-25) · chasse', 'Dictée bilan (11h10) ; ch. 25 temps 3, débat « Qui est le vilain petit canard ? » ; distribution ch. 26-fin pour les vacances · commande ; temps 4-6 le 4 janvier'],
      ['Anglais', 'Christmas words ; questions de l\'interview (15 min)', 'Interview a friend : préparer ses questions (14h40, 30 min)', 'Binômes : jouer l\'interview, notebook (30 min)', 'Chant de Noël ; présenter son camarade (15 min)'],
      ['Orthographe (son)', 'Non fait (ni le son de S6, ni celui de S7)', '[ɑ̃] en, em (fiche 10, son de S6), modèle de Pierre : texte, souligner, classer en tableau, coder en couleur (13h30)', '« On remarque » et tableau complété à coller (étapes 4-5 du modèle), à placer par la préparation de jeudi', 'Dictée des dix mots de la fiche 10 (13h30) ; [ɔ̃] on, om à la rentrée'],
      ['Conjugaison', 'Bilan du présent : les verbes du jour dans le tableau (14h30)', 'Bilan du présent : entraînement (15h45)', '—', '—'],
      ['Sciences', 'Trace électricité ; la lumière traverse-t-elle tous les objets ? (transparent, translucide, opaque)', '—', 'Ombres : expérimentation (obtenir, agrandir une ombre) ; carnet de la Lune', '—'],
      ['Géographie · EMC', 'Non fait (reporté à vendredi)', '—', 'EMC : EVAR 1, amitié et respect (études de cas, débat réglé)', 'G : comment se déplace-t-on en France ? (Moulins dans les réseaux) · conseil de classe ; trace à la rentrée'],
      ['EPS', 'Parcours : allure régulière, obstacles', 'Lutte : rencontres par équipes, fin du cycle (50 min)', 'Parcours : obstacles', 'Parcours : bilan de période'],
      ['Arts', '—', 'AP : frottages (35 min ; collages à la rentrée)', 'Musique : les timbres (Pierre et le loup) ; chant de fin d\'année en canon', 'Lecture à voix haute (13h45)'],
    ],
    objectifs: [
      ['Français', 'Institutionnaliser les chaînes d\'accord du GN : le nom commande le genre et le nombre, le déterminant et l\'adjectif s\'accordent ; CM2 : le complément du nom garde son propre accord, l\'accord peut traverser le verbe (« les nuits paraissent longues »). Accorder le participe passé avec être. Faire le bilan du présent : colonnes -e, -es, -e et -s, -s, -t (finir, partir, paraître), verbes ⚠.'],
      ['Orthographe et vocabulaire', 'Écrire [ɑ̃] avec en, em (fiche 10, reprise : non faite en S6) : en-, em- au début ; em devant m, b, p ; -ent, -ment, -ence à la fin des noms et des mots invariables ; ⚠ -ent muet des verbes (ils tremblent) ; en, em qui ne font pas [ɑ̃] (ennemi, examen, femme). Démarche : modèle de Pierre (texte à souligner, classement en tableau, codage couleur, « On remarque », tableau à coller). Dix mots de la fiche 10 (8 sur 10 attendus ; CM2 sur 12). Bilan du réseau de la période : les mots de la mer et de l\'île, sens propre et sens figuré.'],
      ['Écriture et lecture', 'Intégrer une phrase inductrice à double sens (« sauter le pas », « tendre la main ») et tenir l\'interprétation choisie. Mettre en réseau un conte et un roman (le vilain petit canard) ; comprendre comment la mémoire de Lucy revient (les noms sur les dessins) ; débattre en s\'appuyant sur le texte ; laisser ouverte la disparition de Billy.'],
      ['Mathématiques', 'Utiliser les décimaux en contexte : prix (€ et c), longueurs (m et cm ; CM2 : km et m, kg et g) ; passer d\'une écriture à l\'autre (1,35 m = 1 m 35 cm = 135 cm) ; comparer et ranger des mesures. Réussir le bilan de période (fractions, fractions décimales, décimaux). Tracer et contrôler un angle droit et des perpendiculaires dans la cour. Problèmes à étapes : monnaie rendue, durées, recherche de l\'état initial.'],
      ['Autres', 'Classer les objets selon qu\'ils laissent passer la lumière (transparent, translucide, opaque) et expliquer la formation d\'une ombre ; commencer à observer la Lune sur deux lunaisons ; comprendre comment on se déplace en France et la place de Moulins dans les réseaux ; parler d\'amitié et de respect (EVAR 1) ; mener une interview en anglais ; reconnaître les instruments de Pierre et le loup.'],
    ],
    son: {
      titre: 'Son [ɑ̃] (2) : en, em (fiche 10, reprise ; [ɔ̃] on, om décalé)',
      seq: 'Le son de la semaine dernière (fiche 10) n\'a pas été travaillé, ni lundi 14 : on le reprend sur le modèle d\'orthographe lexicale de Pierre (sons/MODELE.md). Mardi : un court texte où l\'on souligne les mots où l\'on entend [ɑ̃], classement des mots du texte et d\'une liste dans un tableau (en, em au début ; en au milieu ; en à la fin ; em + m, b, p ; à part), codage couleur (la lettre après em en rouge, le -ent muet des verbes en bleu) ; jeudi : « On remarque » et tableau complété à coller ; vendredi : dictée des dix mots (8 sur 10 attendus). Fiche 11 ([ɔ̃] on, om) à la rentrée.',
      mots: O6.dixMots,
      note: `CM2 : + ${O6.cm2Plus.join(', ')} (sur 12). Élèves fragiles : les 6 premiers. Point de morphologie : la famille de mots garde la graphie (vent, venter ; dent, dentiste ; lent, lentement ; temps, temporaire). Pièges : emmener, emporter (em devant m, p) ; en qui fait [ɛ̃] (examen, bien) ou [ɛ] (ennemi, chienne) ; -ent muet des verbes (ils tremblent) ; femme [a].`,
    },
    verbes: [
      ['Lundi', 'paraître', 'avoir', C.PIEGES.paraitre, `Phrase : « ${C.PHRASES.Lundi} »`],
      ['Mardi', 'partir', 'être', C.PIEGES.partir, `Phrase : « ${C.PHRASES.Mardi} »`],
      ['Jeudi', 'sauter', 'avoir', `1er groupe ; ${C.PIEGES.sauter}`, `Phrase : « ${C.PHRASES.Jeudi} »`],
      ['Vendredi', 'retrouver', 'avoir', `1er groupe ; ${C.PIEGES.retrouver} ; récapitulatif des quatre verbes avant la dictée bilan`, `Phrase de la dictée bilan : « ${C.PHRASES.Lundi} ${C.PHRASES.Mardi} ${C.PHRASES.Jeudi} ${C.PHRASES.Vendredi} » (CM1 : les trois premières)`],
    ],
    materiel: [
      ['Lundi', 'Fiche « Au marché de Noël » (prix et longueurs de guirlandes à ranger), mètres rubans, guirlandes ou ficelles mesurées, monnaie factice ; conte d\'Andersen à lire ; frise des deux histoires de Lucy Lost (rappel des ch. 21 à 24) ; pour la lumière : lampes de poche, objets transparents, translucides et opaques (verre, papier calque, papier sulfurisé, carton, tissu, plastique coloré), boîtes à classer ; carte des autoroutes et des lignes à grande vitesse, carte de l\'Allier.'],
      ['Mardi', 'Corpus de GN des ch. 20 et 21 (voir plan_P2) sur affiche et en étiquettes manipulables, flèches de couleur des chaînes d\'accord, affiche de synthèse à compléter ; tableau du présent de la classe ; tableau de conversion (m, dm, cm ; CM2 : km, m ; kg, g) ; tapis, malle USEP, grille d\'autoévaluation (lutte) ; papiers de textures, craies grasses pour frottages, colle, carton (couverture) ; affiche des questions de l\'interview.'],
      ['Jeudi', 'Pour la cour : cordes à nœuds (3-4-5 : 12 nœuds régulièrement espacés), grandes équerres en carton, craies, plots, ficelle, gabarits d\'angle droit ; pour les ombres : lampes, écran (drap ou carton blanc), petits objets et figurines ; carnet d\'observation de la Lune (une page par soir, du 17 décembre à la mi-février) ; cartes de situations (EVAR 1) ; enregistrement de Pierre et le loup ; chronomètres et graphique de fluence.'],
      ['Vendredi', 'Évaluation de période P2 (fractions et décimaux, CM1, CM2) ; version aménagée de la dictée (texte à trous) ; fiches des trois activités du ch. 25 (débat interprétatif, mise en voix, cercle de lecture) et cartes de rôles ; carte de la France des réseaux pour la trace ; cahier du conseil ; cahier de lexique (carte de la mer et de l\'île).'],
      ['Toute la semaine', 'Fiches élèves de chaque jour (fichiers « fiches_eleves » du cahier journal du jour) ; carnet de chasse au mot de la semaine (chapitre 25) ; affiche « avoir bloque, être laisse passer » ; tableau du présent ; fichier « problème du jour » de chaque jour (générateur, graine CJ-P2S7) ; monnaie factice et horloge à aiguilles pour le problème du jour.'],
    ],
    fournir: [
      ['Lecture suivie, pivot', 'Chapitre 25 « Vilain petit canard » : Lucy-Lost/1_Textes_adaptes/25_Lucy-Lost_chapitre.docx (●, ●●, ●●●) et Lucy-Lost/2_Comprehension/25_Lucy-Lost_chapitre.docx (QCM N1-N3, version enseignant) — lundi, mardi et vendredi. Repérer l\'arrêt de lundi (prédictions) et le passage de fluence de jeudi.'],
      ['Lecture en classe', 'Chapitres 26 à 28 : textes adaptés (26 à 28_Lucy-Lost_chapitre.docx) en autonomie, audio pour les N1 ; lecture offerte du ch. 26 jeudi. Rappel des ch. 21 à 24 (lus à la maison) lundi.'],
      ['Conte d\'Andersen', '« Le vilain petit canard », domaine public : traduction de David Soldi (Hachette, 1876) sur Wikisource, https://fr.wikisource.org/wiki/Contes_d%E2%80%99Andersen/Le_Vilain_Petit_Canard (vérifié). Texte long : lecture offerte, éventuellement en deux parties (la basse-cour ; l\'hiver et les cygnes). Le passage de la chasse (oiseaux tués) peut être raccourci.'],
      ['Supports à réunir', 'Éduscol, ressource CM2 « Se déplacer » (https://eduscol.education.fr/document/16768/download, vérifié) ; carte des autoroutes et des LGV ; La main à la pâte, « Ombres et lumière » (https://fondation-lamap.org/sites/default/files/sequence_pdf/ombres-et-lumiere.pdf, vérifié : conçue pour le CP-CE1, à adapter) ; lampes de poche et objets à tester ; enregistrement de Pierre et le loup (Prokofiev) ; cordes et grandes équerres pour la cour ; évaluation de période P2.'],
      ['Vigilance chapitre 25', 'La disparition de Billy et la peur qu\'il soit noyé : laisser la question ouverte, sans anticiper. La lecture maladroite de Jim : lire « pas très bien » n\'empêche pas de transmettre une histoire. Les noms sur les dessins (« maman ») rappellent le deuil de Lucy : rester attentif. Le conte d\'Andersen montre la moquerie et l\'exclusion : lien possible avec l\'EVAR jeudi (amitié et respect).'],
    ],
  },
  // Jours ajoutés au fil de la semaine par la tâche du soir
  days: JOURS.filter(j => fs.existsSync(path.join(__dirname, j + '.js'))).map(j => require('./' + j)),
};
