// Vendredi 4 décembre 2026 (P2 S5, S12). Écrit le jeudi 3 décembre au soir (tâche planifiée), d'après le planning de la semaine,
// le cadrage validé du 12 novembre (rev. 32, relu le 3 décembre), plan_P2.md (chapitre 15, temps 4 à 6) et les vendredis modèles p2s3 / p2s4.
// Vérifications : src/p2s5/verif_vendredi.py.
const { verbeDuJour, FRAPPER, PHRASES, chasse } = require('./commun');
const O = require('./ortho');

const PHRASE = PHRASES.Vendredi; // « Une torpille a frappé le navire. »
const COMP_ORTHO = 'Orthographe lexicale : correspondances phonème-graphèmes, régularités de position ; écrire sans erreur les mots fréquents (programmes 2025, Éduscol)';

// Dictée bilan : les phrases de la semaine (planning : CM2 les quatre, CM1 les trois premières) + une phrase pour le présent de la colonne ⚠.
const AJOUT_CM2 = 'Maintenant, les passagers vont ensemble vers les grands canots.';
const AJOUT_CM1 = 'Maintenant, ils vont vers les grands canots.';
const DICTEE_CM2 = [PHRASES.Lundi, PHRASES.Mardi, PHRASES.Jeudi, PHRASES.Vendredi, AJOUT_CM2];
const DICTEE_CM1 = [PHRASES.Lundi, PHRASES.Mardi, PHRASES.Jeudi, AJOUT_CM1];
const [M1, M2, M3, M4, M5, M6] = O.dixMots;

// Mathématiques : bilan de l'écriture à virgule (nombres nouveaux, différents de ceux de lundi et mardi ; corrigés recalculés par verif_vendredi.py)
const B1 = {
  ex1: [['5 + 3/10 + 8/100', '5,38'], ['63/10', '6,3'], ['209/100', '2,09'], ['9/100', '0,09'], ['12 + 6/10', '12,6'], ['3 075/100', '30,75']],
  ex2: [['6,4', '64/10'], ['0,35', '35/100'], ['2,07', '207/100'], ['18,5', '185/10']],
  ex3: [['8,46', '8 + 4/10 + 6/100'], ['0,7', '7/10'], ['15,02', '15 + 2/100'], ['3,9', '3 + 9/10']],
  ex4: { n: '56,38', dixiemes: 3, centiemes: 8, dizaines: 5, n2: '7,04', dixiemes2: 0 },
  ex5: [['12,35 €', '12 € et 35 centimes'], ['0,80 €', '80 centimes'], ['6 € et 5 centimes', '6,05 €'], ['345 centimes', '3,45 €']],
  ex6: [['2,5 = 2,50', 'vrai'], ['3,06 = 3,6', 'faux'], ['0,40 = 0,4', 'vrai'], ['7,1 = 7,01', 'faux']],
};
const B2 = {
  ex1: [['4 + 7/10 + 2/1 000', '4,702'], ['3 456/1 000', '3,456'], ['58/1 000', '0,058'], ['309/100', '3,09'], ['10 + 9/1 000', '10,009'], ['6/10 + 4/1 000', '0,604']],
  ex2: [['2,348', '2 348/1 000'], ['0,07', '7/100'], ['15,6', '156/10'], ['0,025', '25/1 000']],
  ex3: [['6,083', '6 + 8/100 + 3/1 000'], ['0,509', '5/10 + 9/1 000'], ['20,45', '20 + 4/10 + 5/100']],
  ex4: { n: '308,617', dixiemes: 6, centiemes: 1, millièmes: 7, dizaines: 0, c37: 370, m37: 3700, m008: 80 },
  ex5: [['0,350 = 0,35', 'vrai'], ['5,08 = 5,800', 'faux'], ['2,1 = 2,100', 'vrai'], ['0,07 = 0,700', 'faux']],
  ex6: [['1 m 25 cm', '1,25 m'], ['3 m 5 cm', '3,05 m'], ['2 m 345 mm', '2,345 m'], ['75 cm', '0,75 m']],
};
const RAPPELS = { cm1: ['3 076 − 1 489', 1587], cm2: ['5 208 : 24', 217] };

// Orthographe 4/4 : mots nouveaux (absents du corpus de lundi, des dix mots et des seize mots de jeudi : vérifié par verif_vendredi.py)
const NM = [['le ja…bon', 'jambon'], ['nove…bre', 'novembre'], ['la te…pête', 'tempête'], ['le pa…talon', 'pantalon'], ['le ma…teau', 'manteau'],
  ['le dima…che', 'dimanche'], ['le ve…tre', 'ventre'], ['la me…the', 'menthe'], ['tre…bler', 'trembler'], ['la ra…pe', 'rampe']];
const ENT = [['lentement', true], ['ils dansent', false], ['le parent', true], ['elles nagent', false], ['un accident', true], ['ils mangent', false], ['le talent', true], ['elles rament', false]];
const MUETTE = [['lent', 'lente', 't'], ['blanc', 'blanche', 'c'], ['le chant', 'chanter', 't'], ['le rang', 'ranger', 'g'], ['content', 'contente', 't']];
const METIERS = [['un étudiant', 'une étudiante'], ['un enseignant', 'une enseignante'], ['un gérant', 'une gérante']];

// Vocabulaire : familles de mots de la mer et de l'île (intrus sans lien de sens ni d'origine avec la famille)
const FAMILLES = [
  ['la mer', ['marin', 'maritime', 'mardi', 'la marée', 'amerrir'], 'mardi'],
  ['l\'île', ['l\'îlot', 'la presqu\'île', 'illustre', 'l\'îlien'], 'illustre'],
  ['le navire', ['naviguer', 'le navet', 'le navigateur', 'la navigation'], 'le navet'],
  ['le sable', ['ensablé', 'le sablier', 'le sabre', 'sableux'], 'le sabre'],
];

module.exports = {
  jour: 'Vendredi', date: '4 décembre', num: '04',
  lead: 'Journée bilan : dictée bilan qui réunit les verbes de la semaine (quitter, monter, dormir, frapper), les chaînes d\'accord du GN, le participe passé et le son [ɑ̃] ; dix mots dictés (4/4) ; bilan de l\'écriture à virgule (CM2 : millièmes) ; problème du jour en évaluation (la boutique du zoo). Familles de mots de la mer et de l\'île, réécriture de « Ils tirèrent un trait. » et lecture à voix haute, chapitre 15 de Lucy Lost, temps 4 à 6, et commande de natures ; trace et légende de géographie (se déplacer) ; questions de l\'interview en anglais ; conseil de classe (Téléthon les 4 et 5 décembre).',
  externes: [
    ['Lecture', 'Lucy Lost, chapitre 15 : QCM complet, rituels, trois activités du temps 5 (● les émotions de Merry à bord, ●● les personnes du Lusitania, ●●● les pièces du puzzle) et écrits d\'appropriation (Lucy-Lost/2_Comprehension/15_Lucy-Lost_chapitre.docx, version enseignant pour les corrigés) ; textes adaptés (1_Textes_adaptes/15_Lucy-Lost_chapitre.docx) en appui', 'Fichier de Pierre (non reproduit : texte protégé)'],
    ['Lecture en autonomie', 'Chapitres 17 à 19 : textes adaptés (17 à 19_Lucy-Lost_chapitre.docx) et audio N1, pour les élèves qui ont fini', 'dossier de Pierre'],
    ['Géographie', 'Plan de Moulins de lundi (gommettes et trajets) ; affiche du tableau et du diagramme de l\'enquête', 'réalisé lundi'],
    ['Anglais', 'Chant du livret de la classe (famille ou Noël) ; My English notebook de jeudi', 'à choisir'],
  ],
  seances: [
    {
      ...verbeDuJour(FRAPPER, PHRASE,
        'Fait lire « a frappé » : avoir bloque l\'accord (« une torpille a frappé », pas de e). Deux p à toutes les formes. Imparfait : nous frappions, vous frappiez. Futur : je frapperai (le e de l\'infinitif reste, muet). Passé simple : il frappa, ils frappèrent. Récapitule les quatre verbes de la semaine : quitter (qu garde son u), frapper avec avoir (pas d\'accord) ; monter avec être (« ils sont montés ») ; dormir, colonne « tous les autres » (je dors, ils dorment) : ils reviennent dans la dictée bilan.'),
      mat: 'Fiche du verbe du jour (support du vendredi) ; affichage des corpus de conjugaison ; affiche « avoir bloque, être laisse passer »',
      coop: 'On compare sa fiche avec son voisin avant la correction ; on se dit ce qui change entre « a frappé » et « sont montés »',
    },
    {
      h: '8h40-8h55', dom: 'Vocabulaire', titre: 'les mots de la mer et de l\'île : familles de mots et dérivation',
      comp: 'Enrichir son lexique ; établir des relations entre les mots : familles de mots, dérivation (préfixes, suffixes) ; comprendre un mot employé au sens figuré (programmes 2025)',
      obj: 'Regrouper les mots d\'une même famille autour d\'un radical (mer, île, navire, sable) et écarter les intrus qui se ressemblent sans avoir le même sens ; repérer le préfixe ou le suffixe d\'un mot dérivé (îlot, vaguelette, sous-marin, ensablé) ; placer sur la carte deux expressions au sens figuré de la semaine.',
      crit: ['3 intrus trouvés sur 4, avec une raison de sens', '4 mots justes sur 6 à l\'exercice 2', 'le radical et la partie ajoutée sont séparés dans 3 mots sur 4', 'CM2 : trois mots de la famille de pêche'],
      mat: 'Fiche « Familles de mots de la mer et de l\'île » ; carte du réseau « la mer et l\'île » du cahier de lexique ; dictionnaires',
      ref: 'Picoche (réseau lexical, familles et dérivation) ; Sardier ; réseau de la période 2, semaine 5 : structuration (familles, dérivation)',
      fiche: 'Tous',
      coop: 'À deux : on justifie l\'intrus par le sens (« le mardi n\'a rien à voir avec la mer ») ; les désaccords vont à la mise en commun',
      phases: [
        ['Découverte', '3 min', 'Écrit au tableau : la mer, marin, la marée, mardi. « Lesquels sont de la même famille ? Comment le savez-vous ? » Fait dégager le critère : un morceau commun (le radical) et un lien de sens ; la ressemblance seule ne suffit pas (mardi).', 'Proposent, justifient par le sens'],
        ['Recherche', '8 min', 'Table d\'appui : exercice 1 avec le dictionnaire, en lisant la définition de chaque mot.', 'Exercices 1 à 3 à deux (CM2 : 4 seuls)'],
        ['Mise en commun', '4 min', 'Ajoute les familles sur la carte du réseau (branche « familles ») ; fait nommer les ajouts : -ot, -ette (plus petit), sous- (en dessous), en- (dans). Ajoute à la branche « sens figuré » les deux expressions de la semaine : « tirer un trait sur » (renoncer, oublier) et « prendre le large » (partir, s\'en aller).', 'Complètent la carte du cahier de lexique'],
      ],
      diff: [['Table d\'appui', 'exercices 1 et 3 seulement, dictionnaire'], ['CM2', 'exercice 4 : la famille de pêche']],
      corrige: [
        'Ex. 1 : ' + FAMILLES.map(f => `${f[0]} : intrus ${f[2]}`).join(' ; ') + ' (mardi : jour de Mars ; illustre : célèbre ; le navet : un légume ; le sabre : une arme).',
        'Ex. 2 : 1. naviguent ; 2. un îlot ; 3. un sous-marin ; 4. amerrit ; 5. marée ; 6. ensablée.',
        'Ex. 3 : îl(e) + -ot ; vague + -lette ; sous- + marin ; en- + sabl(e) + -é.',
        'Ex. 4 (CM2) : pêcher, le pêcheur, la pêcheuse (aussi : la pêcherie). Accepter « repêcher ».',
      ],
      note: 'Familles « de sens » : la marée vient bien de la mer. Si un élève propose « mère » ou « maire », c\'est l\'occasion de dire que des mots qui se prononcent pareil ne sont pas forcément de la même famille (homophones). Semaine 6 : réemploi du réseau en écriture.',
    },
    { h: '8h55-9h10', dom: 'Calcul mental' },
    {
      h: '9h10-9h55', dom: 'Réécriture', titre: 'réécrire « Ils tirèrent un trait. »',
      comp: 'Réviser et améliorer son écrit en fonction des annotations (programmes 2025)',
      obj: 'Réécrire son texte de lundi en traitant les points annotés (4 au plus) : le sens choisi (tracer un trait pour de vrai, ou renoncer à quelque chose) est clair et tenu jusqu\'au bout, et la raison du geste est compréhensible.',
      crit: ['chaque point annoté est traité', 'le sens choisi reste clair du début à la fin', 'le texte réécrit est plus long ou plus précis'],
      mat: 'Cahier de l\'écrivain annoté (codes de la classe) ; répertoires des émotions et des sens ; carte de lexique « la mer et l\'île » ; pas de fiche',
      ref: 'Kervyn (réécriture différée, annotations ciblées, pas de critère de langue imposé)',
      coop: 'Avant de réécrire, on lit ses annotations à un camarade, qui reformule ce qu\'il faut changer ; au partage, l\'auditeur dit ce qui a changé',
      phases: [
        ['Lecture des annotations', '5 min', 'Rappelle les codes ; montre un passage amélioré (avec l\'accord de l\'élève) : « Ils tirèrent un trait. Ils oublièrent la dispute. » devient « Ils se regardèrent longtemps, puis ils tirèrent un trait sur la dispute : plus personne n\'en parlerait. »', 'Lisent leurs annotations, les reformulent à deux'],
        ['Réécriture', '30 min', 'Table d\'appui : conférences de 3 minutes avec qui le demande ou qui en a besoin ; étayages au choix (répertoires, amorces). Relance avec « Sur quoi tirent-ils un trait ? Pourquoi ? Qu\'est-ce que cela change ensuite ? »', 'Réécrivent les passages annotés'],
        ['Partage', '10 min', 'Deux élèves lisent l\'avant et l\'après d\'un passage ; prépare la lecture à voix haute de 13h45.', 'Repèrent ce qui a changé'],
      ],
      eval: 'Évaluation continue sur le cahier de l\'écrivain : nombre de points traités. Le texte de jeudi (« Elle prit le large. ») est annoté ce week-end.',
      note: 'Choix : le planning de la semaine prévoit la réécriture du texte de lundi. Le texte du 26 novembre (« Elle ouvrit la porte. »), annoncé pour aujourd\'hui dans le cahier du 27 novembre, est reporté à la réécriture du vendredi 11 décembre (ou laissé, au choix de Pierre). Écho possible avec le chapitre 15 (Merry et sa mère) : l\'accueillir au partage si un élève le fait.',
    },
    { h: '9h55-10h15', dom: 'Problème du jour' },
    {
      h: '10h30-11h10', dom: 'Mathématiques', titre: 'l\'écriture à virgule : entraînement différencié et bilan',
      comp: 'Comprendre et utiliser les nombres décimaux : lien entre fractions décimales et écriture à virgule, valeur des chiffres selon leur rang ; CM2 : jusqu\'aux millièmes, lien avec les unités de longueur (programmes 2025)',
      obj: 'Réinvestir seul ce qui a été institutionnalisé mardi : passer d\'une écriture à l\'autre (fraction décimale, décomposition, virgule), trouver le chiffre d\'un rang, ne pas oublier les zéros ; CM1 : les euros et les centimes ; CM2 : les mètres, centimètres et millimètres.',
      crit: ['CM1 : 22 réponses justes sur 26', 'CM2 : 24 réponses justes sur 28', 'les zéros intercalés sont écrits (2,09 ; 10,009)'],
      mat: 'Fiches bilan CM1 et CM2 ; trace de mardi visible ; tableau de numération individuel et bandes unité (table d\'appui)',
      ref: 'Brousseau (entraînement après institutionnalisation) ; Perrin-Glorian (des fractions décimales aux décimaux) ; ERMEL CM1-CM2',
      fiche: 'CM1 et CM2',
      coop: 'Seul d\'abord ; qui a fini et réussi devient tuteur sur l\'exercice 3 (montrer avec le tableau de numération, sans donner la réponse)',
      phases: [
        ['Rappels', '8 min', `Calcul posé : CM1 ${RAPPELS.cm1[0]} ; CM2 ${RAPPELS.cm2[0]}. Flash géométrie : les constructions de jeudi projetées : « Comment vérifier qu\'un angle est droit ? Quel codage dit que deux côtés ont la même longueur ? »`, 'Calculent, répondent, nomment l\'équerre et les codages'],
        ['Entraînement', '25 min', 'S\'installe à la table d\'appui avec les CM1 fragiles (tableau de numération, exercices 1 à 4). Les CM2 en autonomie ; passe vérifier les zéros et l\'exercice 6 (1 cm = 1 centième de mètre, 1 mm = 1 millième de mètre).', 'Fiches bilan, seuls'],
        ['Correction', '7 min', 'Corrige l\'exercice 1 collectivement (les zéros) ; relève les élèves à reprendre lundi, avant la comparaison des décimaux.', 'Corrigent au vert'],
      ],
      diff: [['Table d\'appui', 'tableau de numération sous les yeux ; exercices 1 à 4 seulement'], ['CM2', 'fiche millièmes ; exercice 6 : mesures de longueur'], ['Pour aller plus loin', 'CM1 : écrire le nombre « 3 dizaines et 5 centièmes » ; CM2 : écrire « 4 dizaines et 7 millièmes » ; combien de millièmes dans une unité ? dans un dixième ?']],
      corrige: [
        `Rappels : ${RAPPELS.cm1[0]} = 1 587 ; ${RAPPELS.cm2[0]} = 217 (reste 0).`,
        'CM1, ex. 1 : ' + B1.ex1.map(e => `${e[0]} = ${e[1]}`).join(' ; ') + '.',
        'CM1, ex. 2 : ' + B1.ex2.map(e => `${e[0]} = ${e[1]}`).join(' ; ') + '.',
        'CM1, ex. 3 : ' + B1.ex3.map(e => `${e[0]} = ${e[1]}`).join(' ; ') + '.',
        `CM1, ex. 4 : dans ${B1.ex4.n}, chiffre des dixièmes ${B1.ex4.dixiemes}, des centièmes ${B1.ex4.centiemes}, des dizaines ${B1.ex4.dizaines} ; dans ${B1.ex4.n2}, chiffre des dixièmes ${B1.ex4.dixiemes2}.`,
        'CM1, ex. 5 : ' + B1.ex5.map(e => `${e[0]} = ${e[1]}`).join(' ; ') + '.',
        'CM1, ex. 6 : ' + B1.ex6.map(e => `${e[0]} : ${e[1]}`).join(' ; ') + ' (3,06 = 3 + 6/100 ; 3,6 = 3 + 6/10).',
        'CM2, ex. 1 : ' + B2.ex1.map(e => `${e[0]} = ${e[1]}`).join(' ; ') + '.',
        'CM2, ex. 2 : ' + B2.ex2.map(e => `${e[0]} = ${e[1]}`).join(' ; ') + '.',
        'CM2, ex. 3 : ' + B2.ex3.map(e => `${e[0]} = ${e[1]}`).join(' ; ') + '.',
        `CM2, ex. 4 : dans ${B2.ex4.n}, chiffre des dixièmes ${B2.ex4.dixiemes}, des centièmes ${B2.ex4.centiemes}, des millièmes ${B2.ex4.millièmes}, des dizaines ${B2.ex4.dizaines} ; 3,7 = ${B2.ex4.c37} centièmes = 3 700 millièmes ; 0,08 = ${B2.ex4.m008} millièmes.`,
        'CM2, ex. 5 : ' + B2.ex5.map(e => `${e[0]} : ${e[1]}`).join(' ; ') + '.',
        'CM2, ex. 6 : ' + B2.ex6.map(e => `${e[0]} = ${e[1]}`).join(' ; ') + '.',
        'Pour aller plus loin : CM1, 30,05 ; CM2, 40,007 ; 1 unité = 1 000 millièmes ; 1 dixième = 100 millièmes.',
        'Barème : CM1 26 réponses (6 + 4 + 4 + 4 + 4 + 4) ; CM2 28 réponses (6 + 4 + 3 + 7 + 4 + 4).',
      ],
      note: 'Erreurs attendues : 209/100 écrit 2,9 ; 10 + 9/1 000 écrit 10,9 ou 10,09 ; 345 centimes écrit 345,00 € ; 3 m 5 cm écrit 3,5 m (le zéro des dixièmes). Semaine prochaine (P2 S6) : comparer et ranger les décimaux.',
    },
    {
      h: '11h10-11h45', dom: 'Dictée bilan', titre: 'les verbes de la semaine, le groupe nominal, le participe passé, le son [ɑ̃]',
      comp: 'Orthographe grammaticale et lexicale : réinvestir les accords et les graphies travaillés dans la semaine (programmes 2025)',
      obj: 'Écrire sous la dictée un texte qui réunit les verbes du jour (quitter, monter, dormir, frapper), le présent de la colonne ⚠ (aller), les chaînes d\'accord dans le GN, le participe passé avec être et avec avoir, et des mots en [ɑ̃].',
      crit: ['montés accordé ; quitté (CM2 : frappé) sans accord', 'grand paquebot, chambre blanche, grands canots (CM2 : les passagers) : chaîne d\'accord juste', 'dorment, vont : terminaison juste', 'grand, enfants, dans, chambre, blanche, maintenant (CM2 : ensemble) : graphie de [ɑ̃] juste'],
      mat: 'Cahier du jour ; fiche d\'étayage (texte à trous) au choix ; affiches de la semaine (avoir bloque, être laisse passer ; trace du son [ɑ̃] ; colonne ⚠ du présent ; flèches d\'accord du GN)',
      fiche: 'Étayage au choix',
      coop: 'Bilan individuel ; la coopération porte sur la préparation : à deux, on se redit les outils (auxiliaires, flèches d\'accord, m devant m, b, p, -ent muet des verbes)',
      phases: [
        ['Préparation', '5 min', 'Rappelle les outils : affiche « avoir bloque, être laisse passer », trace du son [ɑ̃], colonne ⚠ du présent, flèches d\'accord du GN (mardi).', 'Relisent les affiches, se redisent les outils à deux'],
        ['Dictée', '15 min', 'CM1 : 4 phrases ; CM2 : 5 phrases. Lit le texte entier, puis phrase par phrase, puis relecture. Fiche d\'étayage au choix.', 'Écrivent'],
        ['Relecture guidée', '10 min', '« Entoure les auxiliaires, trace les flèches d\'accord dans les GN et vers les participes avec être, souligne les verbes et vérifie leur terminaison, vérifie les mots en [ɑ̃] avec la trace (m devant m, b, p). »', 'Relisent avec les codes'],
        ['Ramassage', '5 min', 'Ramasse ; la correction se fait lundi en dictée réflexive.', ''],
      ],
      corrige: ['CM2 : ' + DICTEE_CM2.join(' '), 'CM1 : ' + DICTEE_CM1.join(' '),
        'Points observés CM1 (13) : grand paquebot, a quitté, port, passagers, sont montés, enfants, dorment, dans, chambre blanche, maintenant, vont, vers, grands canots. CM2 (17) : les mêmes + torpille, a frappé, navire, ensemble.',
        'Fiche d\'étayage : grand, quitté, montés, enfants, dorment, dans, chambre, blanche, Maintenant, vont, grands, canots.'],
      note: 'Pièges : « dorment » (-ent muet, alors que le son de la semaine s\'écrit en) ; « chambre » (am devant b) ; « sont montés » s\'accorde avec « les passagers », « a quitté » et « a frappé » ne s\'accordent pas ; « grands canots » : la chaîne d\'accord au pluriel. Les phrases 1 à 4 sont celles de la semaine (dictées réflexives et verbes du jour) ; la dernière est ajoutée pour le présent de la colonne ⚠ (aller).',
    },
    {
      h: '11h45-12h00', dom: 'Anglais', titre: 'chant ; ma fiche d\'interview',
      comp: 'Parler en interaction ; écrire des phrases simples sur un modèle (CECRL A1) ; étape de la tâche finale de la période (interview d\'un camarade)',
      obj: 'Recopier au propre ses questions d\'interview (famille et goûts, his / her) et préparer la grille des réponses ; CM2 : une question avec un comparatif ; s\'entraîner à les poser avec l\'intonation montante.',
      crit: ['quatre questions recopiées sans erreur (Have you got… ? What\'s his / her name? Do you like… ?)', 'l\'intonation monte à la fin de la question', 'CM2 : une question avec taller, older ou younger … than you'],
      mat: 'Fiche « My interview card » ; fiche « My interview : my questions » du 27 novembre ; My English notebook ; livret de chants',
      ref: 'Ellis et Brewster (storybook approach, tâche finale) ; perspective actionnelle (CECRL)',
      fiche: 'Tous',
      coop: 'Binômes : chacun pose ses questions à son voisin, qui répond en phrase courte (Yes, I have. / No, I don\'t.) ; on échange les rôles',
      phases: [
        ['Chant', '3 min', 'Reprise d\'un chant du livret de la classe (famille ou Noël).', 'Chantent'],
        ['Rappel', '3 min', 'Fait relire les questions écrites vendredi dernier ; rappelle his (un garçon) / her (une fille), et like / likes avec la famille Parker de jeudi (« Jack likes pizza. »).', 'Lisent, corrigent leurs questions'],
        ['Fiche d\'interview', '6 min', 'Circule ; vérifie l\'orthographe des questions avant la copie au propre.', 'Recopient quatre questions (CM2 : cinq), préparent la grille'],
        ['Essai', '3 min', 'Fait jouer deux binômes ; l\'interview complète se fait en P2 S6-S7.', 'Posent, répondent'],
      ],
      diff: [['CM1', 'quatre questions choisies dans la liste'], ['CM2', 'une cinquième question avec un comparatif'], ['Table d\'appui', 'trois questions, réponses à cocher']],
      corrige: ['Questions possibles : Have you got a brother / a sister / a pet? What\'s his / her name? How old is he / she? Do you like pizza / football / Stick Man? CM2 : Is your brother taller than you? Is your sister older than you?', 'Réponses courtes : Yes, I have. / No, I haven\'t. / Yes, I do. / No, I don\'t. / Yes, he is. / No, she isn\'t.'],
      note: 'Élèves dont la situation familiale est délicate : ils peuvent répondre pour un membre de la famille Parker (inventée jeudi). Pas d\'enregistrement sans accord.',
    },
    {
      h: '13h30-13h45', dom: 'Orthographe', titre: 'le son [ɑ̃] (4/4) : entraînement et dictée des dix mots',
      comp: COMP_ORTHO,
      obj: 'Appliquer la trace (m devant m, b, p ; -ent muet des verbes ; la lettre muette trouvée par le féminin ou un mot de la famille) sur des mots nouveaux ; écrire les dix mots de la semaine (8 sur 10 ; CM2 10 sur 12).',
      crit: ['8 lettres justes sur 10 à l\'exercice 1', '7 classements justes sur 8 à l\'exercice 2', '8 mots justes sur 10 à la dictée (CM2 : 10 sur 12 ; table d\'appui : 5 sur 6)'],
      mat: 'Fiche « Le son [ɑ̃] : je m\'entraîne » ; trace de mardi (mise à l\'épreuve jeudi) ; répertoire orthographique',
      ref: 'Démarche inductive (Brissaud et Cogis) : entraînement après la mise à l\'épreuve ; Éduscol (dix mots dictés le vendredi ; morphologie de la période : féminin des noms de métier)',
      fiche: 'Tous',
      coop: 'Seul, puis vérification à deux avec la trace : on justifie chaque choix ; la dictée des mots est individuelle',
      phases: [
        ['Exercices', '9 min', 'Laisse la trace visible ; table d\'appui pour l\'exercice 1 (on lit la lettre qui suit avant de choisir).', 'Exercices 1 à 3 (CM2 : 4)'],
        ['Dictée de mots', '4 min', `Dicte les dix mots de la semaine : ${O.dixMots.join(', ')}. CM2 : ${O.cm2Plus.join(', ')}. À la table d\'appui, les six premiers : ${[M1, M2, M3, M4, M5, M6].join(', ')}.`, 'Écrivent, vérifient avec la trace'],
        ['Bilan', '2 min', '« Quelle graphie te pose encore problème ? » Note les mots à revoir en dictée réflexive lundi.', 'Le disent'],
      ],
      diff: [['Table d\'appui', 'exercices 1 et 2 ; six mots dictés'], ['CM2', 'exercice 4 : féminins de noms de métier ; deux mots de plus à la dictée']],
      corrige: [
        'Ex. 1 : ' + NM.map(m => m[1]).join(', ') + ' (m devant b ou p : jambon, novembre, tempête, trembler, rampe ; n ailleurs).',
        'Ex. 2 : on entend [ɑ̃] : ' + ENT.filter(e => e[1]).map(e => e[0]).join(', ') + ' ; -ent muet (verbes au pluriel) : ' + ENT.filter(e => !e[1]).map(e => e[0]).join(', ') + '.',
        'Ex. 3 : ' + MUETTE.map(m => `${m[0]} (${m[1]}) : ${m[2]}`).join(' ; ') + '.',
        'Ex. 4 (CM2) : ' + METIERS.map(m => `${m[0]} → ${m[1]}`).join(' ; ') + ' : le féminin fait entendre le t muet du masculin.',
        `Dictée : ${O.dixMots.join(', ')} ; CM2 : ${O.cm2Plus.join(', ')}.`,
      ],
      note: 'Les mots des exercices ne reprennent ni le corpus de lundi, ni les dix mots, ni les seize mots de la mise à l\'épreuve de jeudi (vérifié par verif_vendredi.py). Le choix entre en et an n\'est pas exercé ici : il n\'a pas de règle sûre (trace de mardi : je mémorise).',
    },
    {
      h: '13h45-14h15', dom: 'Lecture à voix haute', titre: 'lire son texte réécrit',
      comp: 'Lire à voix haute un texte, pour être compris d\'un auditoire (programmes 2025)',
      obj: 'Lire son texte réécrit en rendant perceptible le sens choisi (le trait tracé pour de vrai, ou le renoncement) et l\'émotion.',
      crit: ['lecture fluide, volume adapté', 'l\'auditoire retrouve le sens choisi et dit à quels mots il l\'a reconnu'],
      mat: 'Cahier de l\'écrivain ; affiche des critères d\'écoute ; pas de fiche',
      coop: 'Répétition à deux, à voix basse : l\'auditeur donne un conseil (volume, pause, regard) avant la lecture à la classe',
      phases: [
        ['Préparation', '5 min', 'Rappelle les critères : volume, pauses, regard ; une pause avant la phrase « Ils tirèrent un trait. »', 'Relisent à voix basse, répètent à deux'],
        ['Lectures', '25 min', 'Six lecteurs ; après chaque lecture : « Sur quoi ont-ils tiré un trait ? Au sens propre ou au sens figuré ? À quels mots l\'as-tu compris ? »', 'Lisent, écoutent, commentent'],
      ],
    },
    {
      h: '14h15-14h45', dom: 'Lecture', titre: 'Lucy Lost, chapitre 15, temps 4 à 6 ; commande de natures',
      comp: 'Comprendre un texte littéraire et l\'interpréter ; identifier les classes de mots (programmes 2025)',
      obj: 'Achever le QCM du chapitre 15, puis approfondir en groupes : les émotions de Merry à bord (●), les personnes du Lusitania (●●), les pièces du puzzle qui s\'assemblent (●●●) ; lancer l\'écrit d\'appropriation ; commande de 5 natures.',
      crit: ['chaque réponse du QCM est justifiée par une phrase et une page', 'l\'activité du groupe est présentée avec ses citations', 'commande : 5 natures justes avec la page'],
      mat: 'Fichier 2_Comprehension/15_Lucy-Lost_chapitre.docx (QCM, rituels, trois activités, version enseignant) ; textes adaptés du chapitre 15 ; notes du secrétaire (débat de lundi) ; carnet de chasse ; frise des deux histoires de Lucy Lost',
      ref: 'Dossier Lucy Lost, version enseignant du chapitre 15 : Goigoux et Cèbe (Lector & Lectrix, états mentaux) ; Giasson (carte des personnages, liens entre les parties du récit) ; Tauveron (le lecteur enquêteur)',
      fiche: 'Carnet de chasse ; fiches du chapitre 15 (fichier séparé), en étayages au choix',
      coop: 'Groupes hétérogènes de quatre, rôles tournants : lecteur, gardien des citations, secrétaire, porte-parole ; recherche seul, puis en groupe, puis confrontation entre les deux groupes d\'une même activité',
      phases: [
        ['Commande', '5 min', chasse('Vendredi'), 'Cherchent dans le chapitre 15, notent page et critères'],
        ['Temps 4 · QCM et rituels', '7 min', 'Fin du QCM commencé lundi (questions non traitées) ; le secrétaire relit les arguments du débat « Merry a-t-elle raison de crier à sa mère : « Ce sera ta faute » ? ». Rituels du dossier.', 'Répondent, justifient par une citation et une page'],
        ['Temps 5 · activité en groupes', '11 min', 'Une activité par niveau, chacune confiée à deux groupes : « Les émotions de Merry à bord » (●), « Les personnes du Lusitania » (●●, carte des personnages), « Les pièces du puzzle s\'assemblent » (●●●, liens avec les chapitres précédents). Table d\'appui : relecture du passage avec qui en a besoin.', 'Cherchent seuls, puis en groupe ; le gardien des citations note les pages'],
        ['Temps 6 · mise en commun et écrit', '7 min', 'Les porte-parole présentent ; les deux groupes d\'une même activité confrontent. Synthèse : sur la frise, ce chapitre se passe avant l\'arrivée de Lucy sur l\'île ; ce qu\'il nous apprend et ce qu\'on ignore encore. Lance l\'écrit d\'appropriation (sujet au choix : la lettre d\'excuse que Merry aurait voulu donner à sa mère ; le retour de Brendan à Kinsale, tel qu\'il l\'imagine ; carnet de lecteur : les pièces du puzzle que j\'ai trouvées).', 'Choisissent un sujet ; l\'écrit est terminé lundi en autonomie'],
      ],
      corrige: ['QCM, rituels, attendus des activités et critères des écrits : version enseignant du fichier 15_Lucy-Lost_chapitre.docx (non reproduite ici : texte protégé, hors du dépôt).', 'Commande : en attente, réponses à valider dans le livre (texte non disponible ici). Repères déjà relevés dans le chapitre 15 (plan_P2, corpus de la semaine prochaine) : « sa table de chevet » (déterminant possessif ; complément du nom, CM2), « un immense piano à queue » (adjectif placé avant le nom, CM2 ; article indéfini, CM1), « ces nappes de brouillard » (déterminant démonstratif, CM1).'],
      note: 'Vigilance (version enseignant) : ne pas annoncer la suite ; laisser la culpabilité de Merry comme une question ouverte. Le torpillage du Lusitania (7 mai 1915) est un fait historique : rester sobre ; penser aux élèves sensibles (le chapitre 16 a été lu jeudi). L\'écrit « la lettre d\'excuse » touche au lien mère-fille : laisser le choix du sujet. Chapitres 17 à 19 en autonomie (textes adaptés, audio N1) ; semaine prochaine, chapitres 20 à 24 à la maison, pivot 20.',
    },
    {
      h: '14h45-15h00', dom: 'EPS', titre: 'parcours athlétique : bilan de la semaine',
      comp: 'Produire une performance optimale, mesurable à une échéance donnée ; adapter son allure ; franchir des obstacles sans ralentir (programmes d\'EPS, cycle 3)',
      obj: 'Tenir l\'allure cible sur trois tours avec obstacles, en franchissant sans arrêt.',
      crit: ['écart au temps cible inférieur à 5 s sur au moins deux tours', 'les obstacles sont franchis sans arrêt'],
      mat: 'Parcours de jeudi (haies basses, cerceaux, plots) ; chronomètre ; fiche de binôme de la semaine ; pas de nouvelle fiche',
      coop: 'Binômes coureur / observateur : l\'observateur note l\'écart au temps cible et encourage, puis on échange',
      phases: [['Parcours', '15 min', 'Chronomètre trois tours ; les binômes notent l\'écart au temps cible et comparent avec le bilan du 27 novembre. Repli en classe si la météo l\'impose : bilan écrit (« Mon allure était-elle plus régulière que la semaine dernière ? »).', 'Courent, observent leur binôme']],
    },
    {
      h: '15h00-15h30', dom: 'Géographie', titre: 'se déplacer (1) : trace écrite et légende du plan',
      comp: 'Se repérer dans l\'espace : lire et compléter un plan, sa légende ; distinguer écrit de travail et écrit validé (programme de géographie du cycle 3, thème « Se déplacer »)',
      obj: 'Formuler ce qu\'on a appris lundi avec l\'enquête et le plan de Moulins ; compléter la légende du plan de la classe ; choisir un mode de déplacement selon la distance et justifier.',
      crit: ['trace complétée sans aide (7 mots sur 8)', 'la légende associe chaque figuré à un élément du plan', 'deux choix de déplacement justifiés par la distance ou le temps'],
      mat: 'Fiche « Ce que je retiens : se déplacer chaque jour » ; plan de Moulins de lundi (gommettes, trajets) ; affiche du tableau et du diagramme de l\'enquête',
      ref: 'Éduscol, ressource CM2 « Se déplacer » (lien vérifié le 29 novembre) ; démarche : de l\'espace vécu à l\'écrit validé',
      fiche: 'CM1 et CM2',
      coop: 'Rappel à deux avant la mise en commun ; la trace est complétée seul, puis vérifiée avec son voisin',
      diff: [['Table d\'appui', 'mots de la trace à choisir dans un ordre proche du texte ; exercice 3 à l\'oral'], ['CM2', 'exercice 4 : un trajet qui combine deux modes de déplacement']],
      phases: [
        ['Rappel', '5 min', '« Comment venons-nous à l\'école ? Quel mode est le plus utilisé dans la classe ? Pourquoi ne venons-nous pas tous de la même façon ? » (tableau et diagramme de lundi)', 'Rappellent, en s\'appuyant sur l\'affiche'],
        ['Trace', '10 min', 'Fait compléter, puis lire à voix haute ; confronte aux raisons trouvées lundi.', 'Complètent la fiche'],
        ['Légende du plan', '10 min', 'Choisit avec la classe un figuré pour chaque élément (point, ligne, couleur) et le reporte sur le plan affiché.', 'Dessinent les figurés de la légende'],
        ['Quel mode choisir ?', '5 min', 'Corrige l\'exercice 3 à l\'oral : on accepte plusieurs réponses si elles sont justifiées.', 'Justifient par la distance, le temps, la sécurité'],
      ],
      corrige: [
        'Trace : Chaque jour, nous nous déplaçons pour aller à l\'école, travailler ou faire des achats. À Moulins, on se déplace à pied, à vélo, en voiture ou en bus. Le choix dépend de la distance, du temps, du coût et de la sécurité.',
        'Légende (figurés proposés) : l\'école (un carré rouge) ; les routes principales (des lignes épaisses) ; un arrêt de bus (un point bleu) ; une piste cyclable (une ligne verte) ; le parking (un P) ; un passage piéton (des petites bandes). Accepter d\'autres figurés si la légende est cohérente.',
        'Ex. 3 : Lina, 400 m : à pied (quelques minutes, sans coût) ; Tom, 4 km : à vélo ou en bus (trop long à pied pour un enfant) ; Hugo, 15 km dans un village : en voiture ou en car scolaire (trop loin à pied ou à vélo). Toute réponse justifiée est acceptée.',
        'Ex. 4 (CM2) : par exemple, à pied jusqu\'à l\'arrêt, puis en bus ; ou en voiture jusqu\'à un parking, puis à pied.',
      ],
      note: 'Discrétion : on ne revient pas sur les domiciles ; le plan affiché garde les gommettes de rue, sans adresse. Les distances de l\'exercice 3 sont fictives. Séance 2 (P2 S7) : se déplacer en France.',
    },
    {
      h: '15h30-16h00', dom: 'EMC', titre: 'conseil de classe',
      comp: 'Coopérer, prendre part à la vie de la classe (conseil coopératif, Oury et Vasquez) ; CM1 faire société, CM2 vivre en République',
      obj: 'Tenir le conseil de la semaine ; décider d\'un engagement de classe à partir du débat d\'hier sur la dignité et l\'accessibilité.',
      crit: ['le conseil suit l\'ordre du jour', 'une décision est votée et notée dans le cahier du conseil'],
      mat: 'Cahier du conseil ; notes du secrétaire (débat de jeudi) ; boîte à messages',
      coop: 'Conseil avec rôles tournants (président, secrétaire, gardien du temps)',
      phases: [
        ['Retour sur le débat', '8 min', 'Le secrétaire relit les idées notées jeudi : « Que décidons-nous pour notre classe ? » (par exemple : choisir des jeux de cour auxquels tout le monde peut jouer ; ne jamais imiter quelqu\'un pour s\'en moquer). Évoque le Téléthon des 4 et 5 décembre comme un exemple de solidarité, sans demander de don.', 'Proposent, votent'],
        ['Conseil', '22 min', 'Ordre du jour : félicitations, critiques, propositions ; suivi des décisions de la semaine précédente (règle sur les équipes).', 'Président, secrétaire et gardien du temps tiennent leur rôle'],
      ],
      note: 'Prochain temps fort : la laïcité (9 décembre), séance préparée pour le jeudi 10 décembre. Situation personnelle évoquée (moquerie, mise à l\'écart) : la recueillir après le conseil et suivre le protocole de l\'école.',
    },
  ],
  fiches: [
    {
      dom: 'Vocabulaire', niv: 'Tous', titre: 'Familles de mots de la mer et de l\'île', b: [
        { t: 'consigne', n: 1, x: 'Barre l\'intrus : il ressemble aux autres, mais il n\'est pas de la même famille.' },
        { t: 'table', head: ['Le mot', 'Sa famille ?'], w: [2200, 8000], h: 480, rows: FAMILLES.map(f => [f[0], f[1].join(' · ')]) },
        { t: 'consigne', n: 2, x: 'Complète avec un mot de la famille de mer, île, navire ou sable.' },
        { t: 'p', x: ['1. Les bateaux ……………………… vers le port.', '2. Une toute petite île s\'appelle un ……………………… .', '3. Un bateau qui voyage sous la mer est un ……………………… .', '4. L\'hydravion se pose sur la mer : il ……………………… .', '5. À ……………………… haute, la plage est recouverte par la mer.', '6. La barque est restée prise dans le sable : elle est ……………………… .'] },
        { t: 'consigne', n: 3, x: 'Sépare le mot de départ et la partie ajoutée par un trait : îlot · vaguelette · sous-marin · ensablé' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 4, x: 'CM2 : écris trois mots de la famille de pêche.' },
        { t: 'lignes', n: 1 },
      ],
    },
    {
      dom: 'Mathématiques', niv: 'CM1', titre: 'Bilan : l\'écriture à virgule', b: [
        { t: 'consigne', n: 1, x: 'Écris avec une virgule.' },
        { t: 'calc', cols: 2, x: B1.ex1.map(e => `${e[0]} = ……………`) },
        { t: 'consigne', n: 2, x: 'Écris avec une seule fraction décimale.' },
        { t: 'calc', cols: 2, x: B1.ex2.map(e => `${e[0]} = ……………`) },
        { t: 'consigne', n: 3, x: 'Décompose comme dans l\'exemple : 3,47 = 3 + 4/10 + 7/100' },
        { t: 'calc', cols: 2, x: B1.ex3.map(e => `${e[0]} = …………………………`) },
        { t: 'consigne', n: 4, x: `Dans ${B1.ex4.n} : chiffre des dixièmes ……  des centièmes ……  des dizaines ……   Dans ${B1.ex4.n2} : chiffre des dixièmes ……` },
        { t: 'consigne', n: 5, x: 'Les euros et les centimes (1 centime = 1/100 d\'euro). Complète.' },
        { t: 'p', x: ['12,35 € = …… € et …… centimes          0,80 € = …… centimes', '6 € et 5 centimes = …………… €          345 centimes = …………… €'] },
        { t: 'consigne', n: 6, x: 'Vrai ou faux ? Explique une réponse.' },
        { t: 'calc', cols: 4, x: B1.ex6.map(e => `${e[0]} ……`) },
        { t: 'lignes', n: 1 },
        { t: 'consigne', x: 'Pour aller plus loin : écris le nombre qui a 3 dizaines et 5 centièmes.' },
      ],
    },
    {
      dom: 'Mathématiques', niv: 'CM2', titre: 'Bilan : l\'écriture à virgule jusqu\'aux millièmes', b: [
        { t: 'consigne', n: 1, x: 'Écris avec une virgule.' },
        { t: 'calc', cols: 2, x: B2.ex1.map(e => `${e[0]} = ……………`) },
        { t: 'consigne', n: 2, x: 'Écris avec une seule fraction décimale.' },
        { t: 'calc', cols: 2, x: B2.ex2.map(e => `${e[0]} = ……………`) },
        { t: 'consigne', n: 3, x: 'Décompose. Attention aux zéros !' },
        { t: 'p', x: B2.ex3.map(e => `${e[0]} = ………………………………………`) },
        { t: 'consigne', n: 4, x: `Dans ${B2.ex4.n} : chiffre des dixièmes ……  des centièmes ……  des millièmes ……  des dizaines ……` },
        { t: 'p', x: '3,7 = …… centièmes = …… millièmes          0,08 = …… millièmes' },
        { t: 'consigne', n: 5, x: 'Vrai ou faux ? Explique une réponse.' },
        { t: 'calc', cols: 4, x: B2.ex5.map(e => `${e[0]} ……`) },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 6, x: 'Écris en mètres avec une virgule (1 cm = 1/100 m ; 1 mm = 1/1 000 m).' },
        { t: 'calc', cols: 2, x: B2.ex6.map(e => `${e[0]} = …………… m`) },
        { t: 'consigne', x: 'Pour aller plus loin : écris le nombre qui a 4 dizaines et 7 millièmes. Combien de millièmes dans 1 unité ? dans 1 dixième ?' },
      ],
    },
    {
      dom: 'Dictée bilan', niv: 'Étayage au choix', n1: true, titre: 'Dictée bilan', b: [
        { t: 'p', x: 'J\'écoute la dictée. Je complète les mots.' },
        { t: 'texte', fill: 'FFF8E7', x: ['Le gr………… paquebot a quitt………… le port de New York.', 'Les passagers sont mont………… sur le pont.', 'Les enf………… dor………… d………… la ch……bre bl………… .', 'Mainten………… , ils v………… vers les gr………… can………… .'] },
        { t: 'consigne', n: 1, x: 'J\'entoure les auxiliaires être et avoir.' },
        { t: 'consigne', n: 2, x: 'Je trace les flèches d\'accord.' },
      ],
    },
    {
      dom: 'Anglais', niv: 'Tous', titre: 'My interview card', b: [
        { t: 'p', x: 'I interview a friend. I copy my questions. I write the answers.' },
        { t: 'p', x: 'Interviewer : ……………………………      Friend : ……………………………' },
        { t: 'table', head: ['My questions', 'The answers'], w: [5600, 4600], h: 760, rows: [['1.', ''], ['2.', ''], ['3.', ''], ['4.', ''], ['5. (CM2) … taller / older / younger than you?', '']] },
        { t: 'consigne', x: 'Help' },
        { t: 'p', x: ['Have you got a brother / a sister / a pet?   ·   What\'s his name? / What\'s her name?', 'How old is he / she?   ·   Do you like pizza / football / music?', 'Yes, I have. / No, I haven\'t.   ·   Yes, I do. / No, I don\'t.   ·   Yes, he is. / No, she isn\'t.'] },
      ],
    },
    {
      dom: 'Orthographe', niv: 'Tous', titre: 'Le son [ɑ̃] : je m\'entraîne', b: [
        { t: 'consigne', n: 1, x: 'Complète avec n ou m. Regarde bien la lettre qui suit.' },
        { t: 'calc', cols: 2, x: NM.map(m => m[0]) },
        { t: 'consigne', n: 2, x: 'Range les mots : entend-on [ɑ̃] à la fin ?' },
        { t: 'p', x: ENT.map(e => e[0]).join(' · ') },
        { t: 'table', head: ['J\'entends [ɑ̃] à la fin', 'Je n\'entends pas -ent (verbe au pluriel)'], w: [5100, 5100], h: 900, rows: [['', '']] },
        { t: 'consigne', n: 3, x: 'Trouve la lettre muette grâce au mot entre parenthèses.' },
        { t: 'calc', cols: 2, x: MUETTE.map(m => `${m[0]} (${m[1]}) : ……`) },
        { t: 'consigne', n: 4, x: 'CM2 : écris le féminin. ' + METIERS.map(m => `${m[0]} → ……………`).join('   ') },
        { t: 'consigne', n: 5, x: 'Dictée des dix mots de la semaine.' },
        { t: 'lignes', n: 4 },
      ],
    },
    {
      dom: 'Géographie', niv: 'CM1 et CM2', titre: 'Ce que je retiens : se déplacer chaque jour', b: [
        { t: 'consigne', n: 1, x: 'Complète avec : école · achats · pied · vélo · bus · distance · coût · sécurité' },
        { t: 'texte', x: 'Chaque jour, nous nous déplaçons pour aller à l\'……………… , travailler ou faire des ……………… . À Moulins, on se déplace à ……………… , à ……………… , en voiture ou en ……………… . Le choix dépend de la ……………… , du temps, du ……………… et de la ……………… .' },
        { t: 'consigne', n: 2, x: 'La légende du plan de la classe : dessine le figuré choisi avec la classe.' },
        { t: 'table', head: ['Figuré', 'Ce qu\'il représente'], w: [2400, 7800], h: 560, rows: [['', 'l\'école'], ['', 'les routes principales'], ['', 'un arrêt de bus'], ['', 'une piste cyclable'], ['', 'un parking'], ['', 'un passage piéton']] },
        { t: 'consigne', n: 3, x: 'Quel mode de déplacement conseilles-tu ? Pourquoi ?' },
        { t: 'p', x: ['Lina habite à 400 m de l\'école : ……………………………………………………………', 'Tom habite à 4 km de l\'école : ……………………………………………………………', 'Hugo habite dans un village à 15 km : ……………………………………………………………'] },
        { t: 'consigne', n: 4, x: 'CM2 : décris un trajet qui utilise deux modes de déplacement.' },
        { t: 'lignes', n: 2 },
      ],
    },
  ],
  _verif: { B1, B2, RAPPELS, NM, ENT, MUETTE, METIERS, FAMILLES, DICTEE_CM1, DICTEE_CM2 },
};
