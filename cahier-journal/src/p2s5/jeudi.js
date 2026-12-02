// Jeudi 3 décembre 2026 (P2 S5, S12). Écrit le mercredi 2 décembre au soir (tâche planifiée), d'après le planning de la semaine,
// le cadrage validé du 12 novembre (relu le 2 décembre), la progression de géométrie (P2 S5 : carré et rectangle sur papier uni ;
// CM2 : triangle rectangle), plan_P2.md et les jeudis modèles p2s3 / p2s4. Figures : src/p2s5/figures_jeudi.py (croquis).
// Vérifications : src/p2s5/verif_jeudi.py.
const { IMG, verbeDuJour, DORMIR, PHRASES, chasse } = require('./commun');
const O = require('./ortho');

const PHRASE = PHRASES.Jeudi; // « Les enfants dorment dans la chambre blanche. »
const COMP_ORTHO = 'Orthographe lexicale : correspondances phonème-graphèmes, régularités de position ; écrire sans erreur les mots fréquents (programmes 2025, Éduscol)';

// Mise à l'épreuve de la trace du son [ɑ̃] (mardi) : 16 mots nouveaux, absents du corpus de lundi et des dix mots (vérifié par verif_jeudi.py).
// [mot, graphie(s), partie de la trace qui aide]
const EPREUVE = [
  ['la lampe', 'am', 'am devant p'],
  ['le tambour', 'am', 'am devant b'],
  ['décembre', 'em', 'em devant b'],
  ['embarquer', 'em', 'em devant b'],
  ['emporter', 'em', 'em devant p'],
  ['le champ', 'am', 'am devant p ; p muet (champêtre)'],
  ['l\'océan', 'an', 'en ou an : je mémorise (pas de règle sûre)'],
  ['la viande', 'an', 'en ou an : je mémorise'],
  ['la tente', 'en', 'en ou an : je mémorise'],
  ['un éléphant', 'an', 'en ou an : je mémorise ; t muet (éléphanteau)'],
  ['le géant', 'an', 'lettre muette trouvée par le féminin : géante'],
  ['la dent', 'en', 'lettre muette trouvée par un mot de la famille : dentiste'],
  ['le serpent', 'en', '-ent à la fin d\'un nom se prononce [ɑ̃] ; t muet (serpenter)'],
  ['ils chantent', 'an (puis -ent muet)', '-ent à la fin d\'un verbe au pluriel ne se prononce pas'],
  ['elles rentrent', 'en (puis -ent muet)', '-ent à la fin d\'un verbe au pluriel ne se prononce pas'],
  ['le printemps', 'in [ɛ̃] puis em', 'em devant p ; in fait [ɛ̃] (comme dans chien, en fait [ɛ̃]) ; ps muets'],
];

// Anglais : famille inventée pour la classe (aucun personnage d'album). Âges, tailles et goûts vérifiés par verif_jeudi.py.
const FAMILLE = [
  ['Grandma Rose', 68, 160, { pizza: 0, football: 0, music: 1, swimming: 1 }],
  ['Dad (Ben)', 42, 183, { pizza: 1, football: 1, music: 0, swimming: 1 }],
  ['Mum (Emma)', 39, 170, { pizza: 1, football: 0, music: 1, swimming: 0 }],
  ['Jack', 10, 140, { pizza: 1, football: 1, music: 1, swimming: 0 }],
  ['Lily', 7, 122, { pizza: 0, football: 0, music: 1, swimming: 1 }],
];
const GOUTS = ['pizza', 'football', 'music', 'swimming'];
const prenom = n => n.replace(/^(Dad|Mum) \((\w+)\)$/, '$2');
const phraseGout = (m, g) => `${prenom(m[0])} ${m[3][g] ? 'likes' : 'doesn\'t like'} ${g}.`;
// CM2 : comparaisons à compléter [sujet, adjectif attendu, complément] (vérifiées par le programme)
const membre = nm => FAMILLE.find(m => m[0] === nm || m[0].startsWith(nm + ' '));
function valides(s, c) { const A = membre(s), C = membre(c); return [A[2] > C[2] && 'taller', A[2] < C[2] && 'shorter', A[1] > C[1] && 'older', A[1] < C[1] && 'younger'].filter(Boolean); }
const COMPAR = [['Dad', 'taller', 'Mum'], ['Jack', 'older', 'Lily'], ['Grandma Rose', 'shorter', 'Mum'], ['Lily', 'younger', 'Jack'], ['Grandma Rose', 'older', 'Dad'], ['Mum', 'taller', 'Jack']];

// EMC
const LIBERTES = [
  ['Inès écrit dans le journal de l\'école ce qu\'elle pense du nouveau menu de la cantine.', 'liberté d\'expression'],
  ['Chacun peut croire en une religion, changer de religion ou n\'en avoir aucune.', 'liberté de conscience'],
  ['Les habitants de Moulins peuvent aller à Vichy sans demander d\'autorisation.', 'liberté d\'aller et venir'],
  ['Des parents se retrouvent dans une salle de la mairie pour préparer le Téléthon.', 'liberté de réunion'],
];
const CAS = [
  ['A', 'Nora se déplace en fauteuil roulant. Pour entrer dans la bibliothèque de son quartier, il n\'y a que des marches.', 'Elle ne peut pas y entrer comme les autres : le lieu n\'est pas accessible. Il faudrait une rampe ou un ascenseur ; la loi de 2005 demande que les lieux ouverts au public soient accessibles.'],
  ['B', 'Dans la cour, des élèves imitent Tom, qui bégaie, et rient de lui.', 'Atteinte à sa dignité : on se moque de lui pour ce qu\'il est. Il faut faire cesser les moqueries et en parler à un adulte.'],
  ['C', 'Sami voit mal : en classe, ses fiches sont imprimées en gros caractères.', 'C\'est juste : ce n\'est pas un avantage, c\'est ce qui lui permet d\'apprendre comme les autres (aménagement).'],
  ['D', 'Pour la kermesse, la classe choisit des jeux auxquels tout le monde peut jouer, même Léna, qui ne peut pas courir.', 'C\'est juste : chacun peut participer ; on adapte le jeu, pas la personne.'],
];

// Musique : ordre des extraits à faire entendre (choisi pour la séance ; chaque thème joué seul dans l'enregistrement de la classe)
const EXTRAITS = [['le chat', 'la clarinette', 'les bois'], ['l\'oiseau', 'la flûte traversière', 'les bois'], ['le loup', 'trois cors', 'les cuivres'], ['le grand-père', 'le basson', 'les bois'], ['le canard', 'le hautbois', 'les bois'], ['Pierre', 'le quatuor à cordes (violons, alto, violoncelle)', 'les cordes'], ['les chasseurs (coups de fusil)', 'les timbales et la grosse caisse', 'les percussions']];

module.exports = {
  jour: 'Jeudi', date: '3 décembre', num: '03',
  lead: 'Journée de mise à l\'épreuve et d\'expérience : la trace du son [ɑ̃] face à seize mots nouveaux, la conclusion « les conducteurs sont en métal » face au testeur (mine de crayon, canette peinte, trombone plastifié). Phrase inductrice « Elle prit le large. », construction du rectangle et du carré sur papier uni (CM2 : triangle rectangle), fluence sur le chapitre 15 et lecture offerte du chapitre 16, possessifs et goûts en anglais (CM2 : comparatifs), timbres de Pierre et le loup, libertés fondamentales et dignité (3 décembre, journée internationale des personnes handicapées).',
  externes: [
    ['Lecture', 'Lucy Lost, chapitre 15 : passage de fluence à choisir dans les textes adaptés (Lucy-Lost/1_Textes_adaptes/15_Lucy-Lost_chapitre.docx, ●, ●●, ●●●), environ 150 mots, le même passage dans chaque version', 'En attente : texte non disponible ici'],
    ['Lecture', 'Lucy Lost, chapitre 16 : le livre (lecture offerte) ; textes adaptés 16 à 19 et audio N1 pour la lecture en autonomie', 'dossier de Pierre'],
    ['Anglais', 'Album Stick Man (Julia Donaldson, illustrations Axel Scheffler) : suite de la lecture', 'à fournir'],
    ['Éducation musicale', 'Enregistrement de Pierre et le loup (Prokofiev, 1936) avec les thèmes des personnages ; photos des instruments ; chant de fin d\'année', 'à fournir'],
  ],
  seances: [
    {
      ...verbeDuJour(DORMIR, PHRASE,
        'Fait lire « dorment » : 3e personne du pluriel, -ent ne se prononce pas (le son de la semaine s\'écrit en, mais ici on ne l\'entend pas : piège ⚠). Colonne « tous les autres » du présent : je dors, tu dors, il dort ; le m disparaît au singulier et revient au pluriel (nous dormons). Futur : je dormirai (infinitif + -ai). Passé composé : « ils ont dormi », avoir bloque l\'accord, participe en -i qui ne s\'accorde pas (« elles ont dormi »). Passé simple : colonne i (il dormit, ils dormirent).'),
      mat: 'Ardoises (support du jeudi) ; tableau du présent de la classe (colonne « tous les autres ») ; affiche « avoir bloque, être laisse passer »',
      coop: 'On compare son ardoise avec son voisin avant la correction',
    },
    {
      h: '8h40-8h55', dom: 'Dictée réflexive', titre: 'le son [ɑ̃] (3/4) : mettre la trace à l\'épreuve',
      comp: COMP_ORTHO,
      obj: 'Écrire la phrase du jour et les dix mots en s\'appuyant sur la trace de mardi ; justifier « dorment » (-ent muet) face à « enfants », « dans », « chambre », « blanche » ; éprouver la trace sur seize mots nouveaux et l\'ajuster.',
      crit: ['enfants, dans, chambre, blanche : graphie justifiée par une partie de la trace (chambre : am devant b)', 'dorment : -ent justifié (verbe au pluriel, ne se prononce pas)', '8 dix mots justes sur 10 (CM2 : 10 sur 12 ; élèves fragiles : 5 sur 6)', '12 mots nouveaux sur 16 classés avec la bonne partie de la trace'],
      mat: 'Cahier d\'essai ; trace de mardi (fiche « Le son [ɑ̃] : des constats à la règle ») retournée pendant la dictée ; fiche « Le son [ɑ̃] : ma trace résiste-t-elle ? » ; affiche des dix mots retournée',
      ref: 'Démarche inductive (Brissaud et Cogis) : la règle construite est mise à l\'épreuve sur des mots nouveaux, puis ajustée ; Éduscol (dix mots dictés le jeudi)',
      fiche: 'Tous',
      coop: 'Binômes : on compare et on dit quelle partie de la trace a aidé, avant la mise en commun',
      phases: [
        ['Dictée', '5 min', `Dicte la phrase : « ${PHRASE} », puis les dix mots : ${O.dixMots.join(', ')}. CM2 : ${O.cm2Plus.join(', ')}. Élèves fragiles (table d'appui) : les six premiers mots.`, 'Écrivent seuls, trace retournée'],
        ['Binômes', '2 min', '« Comparez. Dans la phrase, où entend-on [ɑ̃] ? Où voit-on en sans l\'entendre ? »', 'Comparent, justifient'],
        ['Mise à l\'épreuve', '5 min', 'Distribue la fiche : 16 mots nouveaux. Pour chacun, la graphie et la partie de la trace qui aide. Repère qui hésite sur le printemps, ils chantent, le champ.', 'Écrivent la graphie et la partie de la trace'],
        ['Ajustement', '3 min', 'Fait émerger : la règle m devant m, b, p tient sur tous les mots (lampe, tambour, décembre, embarquer, emporter, champ, printemps) ; en ou an reste à mémoriser ; la lettre muette se trouve par le féminin ou la famille (blanc → blanche ; géant → géante ; dent → dentiste). Ajoute à la trace : « blanc → blanche : le féminin montre la lettre muette (c) ».', 'Complètent la trace ajustée'],
      ],
      diff: [['Table d\'appui', 'six mots dictés ; mise à l\'épreuve sur les mots 1 à 8, trace sous les yeux'], ['CM2', 'le printemps : expliquer pourquoi il n\'est pas un contre-exemple ; trouver un mot de la famille de champ, de dent']],
      corrige: [
        `${PHRASE} (enfants : en puis an, s du pluriel, t muet comme dans enfantin ; dorment : -ent muet, verbe au pluriel ; dans : an ; chambre : am devant b ; blanche : an, féminin de blanc).`,
        `Dix mots : ${O.dixMots.join(', ')} ; CM2 : ${O.cm2Plus.join(', ')}.`,
        ...EPREUVE.map(([m, g, r], i) => `${i + 1}. ${m} : ${g} (${r}).`),
        'CM2 : le printemps n\'est pas un contre-exemple : em est bien devant p ; c\'est in qui fait [ɛ̃]. Famille : champ → champêtre ; dent → dentiste, dentition.',
      ],
      note: 'Les seize mots ne figurent ni dans le corpus de lundi ni dans les dix mots (vérifié par verif_jeudi.py). Vendredi 13h30 : dictée des dix mots (4/4).',
    },
    { h: '8h55-9h10', dom: 'Calcul mental' },
    {
      h: '9h10-9h55', dom: "Production d'écrits", titre: '« Elle prit le large. »',
      comp: 'Produire des écrits en s\'appropriant les différentes dimensions de l\'activité d\'écriture (programmes 2025)',
      obj: 'Choisir un sens de l\'expression (sens propre : un bateau ou une navigatrice quitte la côte pour la haute mer ; sens figuré : s\'en aller, s\'échapper, partir loin de ce qui retient), le tenir dans tout le récit et faire comprendre ce qu\'elle quitte et pourquoi.',
      crit: ['la phrase est intégrée à l\'endroit choisi', 'le lecteur sait ce qu\'elle quitte et pourquoi (chaîne de « pourquoi ? »)', 'une émotion est montrée par le corps, les gestes ou les sens, sans dialogue'],
      mat: 'Carte d\'écrivain (support de la classe) ; version aménagée imprimée ; cahier de l\'écrivain ; carte du réseau « la mer et l\'île » (cahier de lexique) ; dictionnaire',
      ref: 'Kervyn (écriture longue, réécriture différée, 4 points annotés) ; film mental (Cèbe et Goigoux) ; compétence « phrases inductrices », période 2 : polysémie, sens propre et sens figuré (réseau lexical de la période)',
      fiche: 'Version aménagée seulement',
      coop: 'Pitch en binôme : le camarade dit ce qu\'elle quitte et pourquoi ; table d\'appui (dictée à l\'adulte pour qui la demande)',
      phases: [
        ['Découverte orale', '8 min', 'Écrit « Elle prit le large. » « Qui est elle ? Que se passe-t-il ? » Fait chercher « le large » dans le dictionnaire : la haute mer, loin des côtes. Sens propre : un voilier, une navigatrice, une barque de pêcheuse quitte le port. Sens figuré : « prendre le large », c\'est s\'en aller, s\'échapper (une chatte qui file par la fenêtre, une fille qui quitte la fête, une adolescente qui part vivre ailleurs). Deux cartes au tableau. Fait remarquer « elle » : une personne, un animal, un bateau (« la barque prit le large »).', 'Proposent, classent'],
        ['Carte d\'écrivain', '7 min', '« Choisis ton sens. Qui est-elle ? Que quitte-t-elle ? Pourquoi maintenant ? Où est la caméra : sur le quai, à bord ? Que ressent-elle : soulagement, peur, joie, tristesse ? »', 'Remplissent la carte : sens, personnage, lieu, moment, ce qu\'elle quitte, émotion'],
        ['Pitch', '5 min', 'Fait raconter trois pitchs ; relance « Pourquoi part-elle ? Qui reste derrière ? » jusqu\'à ce que l\'enjeu soit clair.', 'Racontent en trois phrases'],
        ['Écriture', '20 min', 'Circule ; tient la table d\'appui (dictée à l\'adulte).', 'Écrivent dans le cahier de l\'écrivain'],
        ['Clôture', '5 min', 'Ramasse pour annoter (4 points au plus) ; la réécriture de vendredi porte sur le texte de lundi (« Ils tirèrent un trait. »).', 'Relisent : ma phrase est-elle dedans ? mon lecteur sait-il ce qu\'elle quitte ?'],
      ],
      diff: [['Version aménagée', 'amorces, banque de mots, longueur réduite (au choix)'], ['Défi (ouvert à tous)', 'jouer sur les deux sens : elle prend le large en bateau pour fuir quelque chose (le lecteur comprend les deux à la fois)']],
      corrige: ['Pistes : une gardienne de phare qui n\'a jamais quitté son île décide un matin de partir sur sa barque (sens propre, courage) ; une jeune chatte enfermée depuis des jours profite d\'une porte ouverte (sens figuré, liberté) ; une fillette qui se sent de trop dans la fête de famille s\'éclipse au fond du jardin (sens figuré, tristesse).', 'Mots utiles (réseau de la période) : le large, la haute mer, la côte, le quai, le port, larguer les amarres, hisser la voile, la houle, le sillage ; s\'éclipser, s\'échapper, filer, fuir, partir sans se retourner.', 'Émotions possibles (répertoire de la classe) : soulagement, peur, joie, tristesse, fierté, inquiétude.', 'Relances : « Que quitte-t-elle ? Pourquoi maintenant ? Que voit-elle en se retournant ? »'],
      eval: 'Phrase intégrée, sens choisi tenu, raison du départ compréhensible ; longueur comparée à la production de lundi.',
      note: 'Écho possible avec Lucy Lost (le paquebot du chapitre 15, l\'île) : ne pas l\'imposer, l\'accueillir si un élève le propose ; rester sobre sur le naufrage. « Prendre le large » ira sur la carte du réseau lexical (sens figuré), vendredi.',
    },
    { h: '9h55-10h15', dom: 'Problème du jour' },
    {
      h: '10h30-11h10', dom: 'Géométrie', titre: 'construire un carré et un rectangle sur papier uni, coder (CM2 : triangle rectangle)',
      comp: 'Reconnaître, nommer, décrire et construire des figures (carré, rectangle, triangle rectangle) ; utiliser la règle graduée et l\'équerre ; coder une figure (programmes 2025, espace et géométrie)',
      obj: 'Construire en vraie grandeur, sur papier uni, un rectangle et un carré à partir d\'un croquis coté et codé (CM2 : un triangle rectangle à partir des deux côtés de l\'angle droit), en traçant les angles droits à l\'équerre ; contrôler sa construction par une mesure (la diagonale) et coder la figure.',
      crit: ['les angles droits sont tracés à l\'équerre (vérifiés au gabarit)', 'les longueurs sont justes à 2 mm près', 'la figure est contrôlée par la diagonale : 10 cm pour le rectangle 8 × 6 (CM2 : 7,5 cm pour [JK])', 'angles droits et côtés égaux codés'],
      mat: 'Papier uni (feuilles A4), équerres, règles graduées, crayons bien taillés ; fiche « Carré, rectangle, triangle rectangle : je construis » (croquis cotés, non à l\'échelle) ; gabarit d\'angle droit transparent pour la validation ; grande équerre de tableau ; fiche des codages de la classe',
      ref: 'Progression de géométrie de la classe, P2 S5 ; Petitfour (2017) : langage de l\'action, dyade guide / traceur ; Perrin-Glorian et Godin : passer de la reconnaissance des figures à leur construction par les propriétés (côtés, angles droits) ; validation par une mesure de contrôle',
      fiche: 'CM1 et CM2 (exercice 3 pour les CM1, exercice 4 pour les CM2)',
      coop: 'Dyades mêlant CM1 et CM2 pour la recherche : le guide dit les gestes, le traceur trace ; entraînement seul, vérification croisée',
      phases: [
        ['Flash', '3 min', 'Projette le croquis du rectangle ABCD : « Que nous disent les petits carrés ? les petits traits ? » (angles droits ; côtés de même longueur).', 'Lisent les codages'],
        ['Recherche', '12 min', '« Sur la feuille blanche, avec la règle et l\'équerre seulement, construisez le vrai rectangle ABCD : 8 cm sur 6 cm. » Observe les procédures : côtés tracés à l\'œil, angle droit pris au coin de la feuille, équerre posée sur un côté puis glissée ; dernier côté fermé « au hasard ».', 'En dyades : le guide dit, le traceur trace'],
        ['Mise en commun', '10 min', 'Compare deux constructions avec le gabarit transparent. Donne le contrôle : « Si ton rectangle est juste, la diagonale AC mesure 10 cm. » Fait dire l\'ordre des gestes à la grande équerre : un côté de 8 cm ; angle droit à chaque extrémité ; reporter 6 cm sur les deux côtés ; joindre ; vérifier le 4e angle et la diagonale. CM2 : pour le triangle, deux côtés de l\'angle droit suffisent : on trace l\'angle droit, on reporte 6 cm et 4,5 cm, on joint.', 'Expliquent, corrigent, mesurent la diagonale'],
        ['Institutionnaliser', '5 min', 'Écrit la trace (gestes numérotés et codage).', 'Complètent la trace'],
        ['Entraînement', '10 min', 'Fiche : carré EFGH ; CM1 exercice 3 (un rectangle partagé en un carré et un rectangle) ; CM2 exercice 4 (triangle IJK, puis le rectangle). Table d\'appui : gabarit d\'angle droit en carton, côtés courts (carré de 5 cm).', 'Construisent, contrôlent avec la diagonale, codent'],
      ],
      diff: [['Table d\'appui', 'gabarit d\'angle droit en carton, l\'enseignant guide ; carré EFGH seulement'], ['CM2', 'triangle rectangle IJK, puis compléter en rectangle IJLK'], ['Pour aller plus loin', 'construire un carré dont la diagonale mesure 6 cm (indice : les diagonales du carré sont perpendiculaires, de même longueur, et se coupent en leur milieu)']],
      trace: ['Pour construire un rectangle (ou un carré) sur papier uni :', '1. je trace un côté à la règle, à la bonne longueur ;', '2. à chaque extrémité, je trace un angle droit à l\'équerre ;', '3. je reporte la longueur de l\'autre côté sur les deux droites tracées ;', '4. je joins les deux points, je vérifie le 4e angle droit (et la diagonale), puis je code : angles droits, côtés de même longueur.', 'CM2 : pour un triangle rectangle, je trace l\'angle droit, je reporte les deux côtés de l\'angle droit et je joins leurs extrémités.'],
      corrige: [
        'Contrôles (calculés) : rectangle ABCD 8 cm × 6 cm, diagonale AC = BD = 10 cm ; carré EFGH de 5 cm, diagonale ≈ 7,1 cm (7,07 cm) ; triangle IJK rectangle en I (IJ = 6 cm, IK = 4,5 cm) : JK = 7,5 cm.',
        'Exercice 3 (CM1) : rectangle de 9 cm sur 4 cm ; le carré a 4 cm de côté ; l\'autre partie est un rectangle de 5 cm sur 4 cm (9 − 4 = 5) ; diagonale du grand rectangle ≈ 9,8 cm (9,85 cm).',
        'Exercice 4 (CM2) : JK = 7,5 cm ; rectangle IJLK : JL = 4,5 cm, KL = 6 cm, quatre angles droits ; IL = JK = 7,5 cm (les diagonales du rectangle ont la même longueur).',
        'Codage : un petit carré à chaque angle droit ; le même signe sur les côtés de même longueur (rectangle : deux signes différents ; carré : un seul signe sur les quatre côtés).',
      ],
      note: 'Les croquis de la fiche ne sont pas à l\'échelle (c\'est voulu : on construit avec les mesures écrites, pas en décalquant). Les longueurs de contrôle sont calculées (figures_jeudi.py). Séance suivante (P2 S6, progression de géométrie) : à reprendre d\'après la fiche de séances.',
    },
    {
      h: '11h10-11h30', dom: 'Lecture', titre: 'fluence sur un passage du chapitre 15 ; lecture offerte du chapitre 16',
      comp: 'Lire avec fluidité (vitesse, précision, expressivité) un texte déjà compris ; écouter et comprendre un texte lu par l\'adulte',
      obj: 'Améliorer sa vitesse, sa précision et son phrasé sur un passage du chapitre 15 déjà compris lundi ; écouter le chapitre 16, qui donne la suite du torpillage, et relier ce qu\'on apprend aux indices des chapitres précédents.',
      crit: ['score de la meilleure des deux lectures reporté sur le graphique', 'repères : 110 mots par minute en CM1, 120 en CM2', 'après l\'écoute, l\'élève dit une information nouvelle et la relie à un indice déjà connu'],
      mat: 'Passage du chapitre 15 dans le texte adapté de chaque niveau (●, ●●, ●●●), environ 150 mots, mots comptés dans la marge ; chronomètres ; graphique de fluence ; le livre (chapitre 16) ; carnet de chasse',
      ref: 'Lectures répétées en binômes (Cnesco 2016 ; Giasson) ; lecture offerte (cadrage : semaine « en classe », 10 min de fluence et 10 min de lecture offerte) ; Tauveron (le lecteur enquêteur : relier les pièces du puzzle)',
      fiche: 'Pas de fiche : passage du texte adapté (dossier de Pierre) et graphique de fluence de la classe',
      coop: 'Binômes de fluence mêlant les niveaux de lecture : l\'un lit, l\'autre compte les mots justes et donne un conseil',
      phases: [
        ['Chasse au mot', '2 min', chasse('Jeudi'), 'Cherchent dans le chapitre 15, notent le mot, la page et leurs critères'],
        ['Fluence', '8 min', 'Lit le passage à voix haute (modèle, 1 min). Deux lectures d\'une minute par élève ; le binôme compte les mots justes ; on échange. Écoute deux lecteurs fragiles (version ●).', 'Lisent, comptent, reportent le meilleur score'],
        ['Lecture offerte', '10 min', 'Annonce : « Hier, le chapitre s\'est arrêté sur un moment très dur. Je vous lis la suite. » Lit le chapitre 16 (ou sa première partie si le temps manque) sans s\'arrêter pour questionner ; marque des pauses aux moments forts. Termine par une seule question : « Qu\'avez-vous appris que vous ne saviez pas ? »', 'Écoutent ; disent une information nouvelle'],
      ],
      diff: [['Lecteurs fragiles', 'version ●, passage plus court (environ 80 mots), lecture en écho avec l\'enseignant avant la première minute'], ['Lecteurs à l\'aise', 'version ●●●, viser le phrasé : faire entendre l\'urgence du passage']],
      corrige: ['Pas de corrigé : passage à choisir dans le dossier ; nombre de mots à compter dans chaque version.', `Chasse au mot (${chasse('Jeudi').replace(/^Chasse au mot \(2 min, carnet de chasse\) : /, '')}) : réponses à valider dans le livre (texte non disponible ici).`],
      note: 'En attente : le passage de fluence (texte non disponible ici) ; choisir un passage d\'avant l\'attaque (la vie à bord) plutôt que la fin angoissante. Vigilance (plan_P2) : ne pas annoncer la suite au-delà du chapitre 16, rester sobre sur le naufrage (fait historique, 7 mai 1915), penser aux élèves sensibles ; laisser un temps de parole si l\'émotion est forte. Chapitres 17 à 19 : textes adaptés en autonomie et audio pour les N1 d\'ici lundi.',
    },
    {
      h: '11h30-12h00', dom: 'Anglais', titre: 'Stick Man (suite) ; my, his, her, like / don\'t like en binômes ; CM2 : comparatifs ; notebook',
      comp: 'Réagir et dialoguer ; écrire un court message (CECRL A1) ; programme de langues vivantes, cours moyen',
      obj: 'Comprendre la suite de l\'album en anticipant ; présenter les membres d\'une famille et leurs goûts avec his, her, likes, doesn\'t like ; CM2 : comparer deux personnes avec -er than et relier deux idées avec but.',
      crit: ['his et her choisis selon le possesseur : 4 sur 5', 'likes / doesn\'t like : le s de la 3e personne écrit (CM1 : deux phrases justes)', 'CM2 : quatre comparaisons justes sur six d\'après le tableau'],
      mat: 'Album Stick Man ; flashcards de la famille ; fiche « My English notebook · week 5 » (famille Parker inventée)',
      ref: 'Ellis et Brewster (storybook approach : prédiction, relectures) ; cadrage du jeudi : pratique guidée en binômes, écrit court (CM1 copie sur modèle, CM2 connecteurs)',
      fiche: 'Tous (exercices 1 et 2 pour les CM1, 1, 3 et 4 pour les CM2)',
      coop: 'Binômes CM1-CM2 : « Does Jack like football? » « Yes, he does. / No, he doesn\'t. » ; on échange les rôles',
      phases: [
        ['Rituel', '3 min', '« What day is it today? What\'s the date? » (Thursday, the third of December : th !)', 'Répondent'],
        ['Stick Man', '7 min', 'Rappel de mardi (« Where is Stick Man now? »), puis « What happens next? » ; lit la suite jusqu\'à un nouvel arrêt, en montrant les images ; la classe redit le refrain du personnage.', 'Font des hypothèses, vérifient sur les images'],
        ['Binômes', '8 min', 'Modélise avec la famille Parker : « This is Jack. Lily is his sister. Jack likes football. Lily doesn\'t like football. » Insiste : he likes, she likes (s) ; he doesn\'t like (pas de s à like). CM2 : « Dad is taller than Mum. »', 'Posent la question, répondent à tour de rôle'],
        ['Notebook', '12 min', 'CM1 : exercices 1 et 2. CM2 : exercices 1, 3, 4 (avec but).', 'Écrivent, se relisent à deux'],
      ],
      diff: [['Table d\'appui', 'exercice 1 avec les flashcards et le tableau sous les yeux ; exercice 2 : une phrase'], ['CM2', 'comparatifs : -er than ; ⚠ big → bigger, young → younger (sans changement)']],
      corrige: [
        'Ex. 1 : 1 his ; 2 her ; 3 his ; 4 her ; 5 my.',
        'Ex. 2 (CM1), phrases justes d\'après le tableau : ' + FAMILLE.filter(m => ['Lily', 'Jack'].includes(m[0])).map(m => GOUTS.map(g => phraseGout(m, g)).join(' ')).join(' '),
        'Ex. 3 (CM2), toutes les réponses justes d\'après le tableau : ' + COMPAR.map(([s, , c]) => `${s} is ${valides(s, c).join(' / ')} than ${c}`).join(' ; ') + '.',
        'Ex. 4 (CM2, exemple) : Jack is taller than Lily but he is shorter than Mum. Accepter toute phrase juste d\'après le tableau.',
      ],
      note: 'Famille Parker inventée pour la classe (pas de personnage de l\'album). Élèves dont la situation familiale est délicate : on parle de la famille Parker, jamais de la sienne. Vendredi : écrire les questions de l\'interview (tâche finale).',
    },
    {
      h: '13h30-14h45', dom: 'Sciences', titre: 'conducteurs : seulement les métaux ? expérimenter, comparer, conclure',
      comp: 'Matière, énergie : conducteurs et isolants ; mener une investigation, vérifier la reproductibilité en comparant les groupes (nouveau programme CM1 ; CM2 : circuit électrique et énergie)',
      obj: 'Tester au testeur les sept objets de lundi en suivant le protocole écrit par le groupe (deux endroits par objet), comparer les résultats des groupes, confronter aux hypothèses et formuler une conclusion qui corrige « conducteur = métal ».',
      crit: ['les sept résultats sont notés dans la colonne « Résultat (jeudi) », même quand ils contredisent l\'hypothèse', 'le testeur est vérifié avant chaque série (pinces l\'une contre l\'autre)', 'les écarts entre groupes sont expliqués (endroit touché, peinture, contact)', 'la conclusion cite la mine de crayon et l\'objet en métal recouvert'],
      mat: 'Par groupe : un testeur (pile 4,5 V, lampe, trois fils, deux pinces crocodiles), les sept objets (mine de crayon taillé des deux côtés, canette en aluminium peinte, trombone plastifié, trombone nu, papier aluminium, pièce de 1 centime, gomme), papier de verre fin (gratter la peinture sous la canette) ; fiches « Seulement les métaux ? » de lundi ; fiche « Seulement les métaux ? Nos résultats et notre conclusion » ; cahier d\'expériences',
      ref: 'La main à la pâte, « Électricité cycle 3 » (étape conducteurs et isolants ; https://fondation-lamap.org/sites/default/files/sequence_pdf/electricite-cycle-3.pdf, cité le 23 novembre) ; nouveau programme : protocole, reproductibilité, rôles tournants ; Astolfi et Peterfalvi (obstacle « conducteur = métal »)',
      fiche: 'Tous (fiche de lundi + fiche du jour)',
      coop: 'Groupes hétérogènes de quatre, rôles de lundi (monteur, testeur, secrétaire, porte-parole) ; on change de rôle à mi-parcours',
      phases: [
        ['Rappel', '5 min', 'Fait relire la question, les hypothèses et le protocole de lundi : « On vérifie le testeur ; on serre l\'objet entre les pinces ; on note brille / brille faiblement / ne brille pas ; on recommence à un autre endroit. »', 'Relisent, se répartissent les rôles'],
        ['Expérience', '25 min', 'Circule : « Où as-tu mis les pinces ? As-tu vérifié le testeur ? » Pour la canette : côté peint, puis dessous gratté au papier de verre ; trombone plastifié : au milieu, puis au bout (couper la gaine si besoin, l\'enseignant le fait) ; mine : bien appuyer les pinces sur le graphite aux deux bouts.', 'Testent, notent le résultat et l\'endroit touché'],
        ['Comparaison entre groupes', '15 min', 'Tableau collectif (objets × groupes) : tous les groupes ont-ils le même résultat ? Pour un écart, fait refaire le test devant tous et chercher la raison (endroit touché, contact faible avec la mine).', 'Comparent, refont les tests litigieux, expliquent'],
        ['Conclusion', '20 min', 'Confronte aux hypothèses : « Qui avait prévu la mine ? la canette ? » Construit la conclusion avec la classe : les métaux ne sont pas les seuls conducteurs (graphite) ; un métal recouvert de peinture ou de plastique ne conduit pas là où il est recouvert. Lien avec la gaine du fil (lecture documentaire de mardi).', 'Complètent la fiche du jour'],
        ['Réinvestissement', '10 min', '« Pourquoi l\'électricien dénude-t-il le bout du fil avant de le brancher ? Pourquoi les manches de ses outils sont-ils en plastique ? » CM2 : l\'énergie de la pile et la lampe qui brille moins avec la mine.', 'Répondent par écrit (questions 3 à 5)'],
      ],
      diff: [['Table d\'appui', 'quatre objets (mine, canette, trombone plastifié, papier aluminium) ; conclusion avec étiquettes à placer'], ['CM2', 'question 5 : expliquer avec le mot énergie pourquoi la lampe brille faiblement avec la mine']],
      trace: ['Les métaux (fer, cuivre, aluminium) sont de bons conducteurs, mais ils ne sont pas les seuls : la mine du crayon, en graphite, laisse aussi passer le courant (la lampe brille faiblement).', 'Un objet en métal recouvert de peinture ou de plastique ne laisse pas passer le courant à l\'endroit recouvert : pour qu\'il conduise, il faut toucher le métal nu.', 'C\'est pour cela qu\'on dénude le bout d\'un fil avant de le brancher, et que la gaine en plastique nous protège.'],
      corrige: [
        'Résultats attendus : mine de crayon : brille faiblement (conducteur) ; canette : ne brille pas côté peint, brille sur le métal nu (dessous gratté, bord de l\'ouverture) ; trombone plastifié : ne brille pas au milieu, brille au bout si le métal est à nu ; trombone nu, papier aluminium, pièce de 1 centime : brille ; gomme : ne brille pas.',
        'Fiche, question 2 : graphite ; métaux ; peinture ; plastique ; nu. Question 3 : pour que le métal du fil touche la borne : la gaine en plastique est isolante. Question 4 : un manche en plastique (ou en caoutchouc), isolant, protège sa main. Question 5 (CM2) : la mine laisse passer moins bien le courant qu\'un métal : la lampe reçoit moins d\'énergie, elle brille moins.',
      ],
      note: 'Sécurité : piles uniquement, jamais de prise électrique ; ne jamais relier directement les deux bornes de la pile (court-circuit : la pile chauffe) ; la gaine du trombone est coupée par l\'enseignant. Lundi 7 décembre : trace écrite de cette expérience (10 min), puis nouvelle question (fonction des composants ou lumière, selon la progression de P2).',
    },
    {
      h: '14h45-15h00', dom: 'EPS', titre: 'parcours athlétique : obstacles',
      comp: 'Produire une performance optimale, mesurable à une échéance donnée : courir en franchissant des obstacles (programme d\'EPS cycle 3)',
      obj: 'Franchir les haies basses en gardant le même nombre d\'appuis entre deux haies et sa vitesse jusqu\'aux cerceaux.',
      crit: ['même nombre d\'appuis entre deux haies sur deux passages', 'temps de tour proche du temps cible (écart de moins de 5 s)'],
      mat: 'Haies basses, cerceaux, plots, chronomètres ; repli en salle polyvalente si pluie ; pas de fiche',
      phases: [
        ['Échauffement', '3 min', 'Montées de genoux, foulées bondissantes, pas chassés.', 'S\'échauffent'],
        ['Parcours', '12 min', 'Quatre haies basses (une de plus que la semaine dernière) espacées régulièrement, puis cerceaux ; le binôme compte les appuis et chronomètre ; on garde la jambe d\'attaque.', 'Courent, comptent leurs appuis, ajustent'],
      ],
      diff: [['Élèves en difficulté', 'haies plus basses (lattes au sol) et espacement plus court'], ['Élèves à l\'aise', 'espacement allongé : trois appuis entre les haies']],
    },
    {
      h: '15h00-15h30', dom: 'Éducation musicale', titre: 'les timbres (2) : Pierre et le loup, écoute active ; chant de fin d\'année',
      comp: 'Écouter, comparer, commenter : reconnaître des timbres et des familles d\'instruments, décrire un caractère musical (programme d\'éducation musicale, cycle 3)',
      obj: 'Reconnaître sans les images les thèmes des personnages de Pierre et le loup (Prokofiev, 1936) entendus dans le désordre, nommer l\'instrument et sa famille, et dire ce qui, dans la musique (grave ou aigu, rapide ou lent, léger ou lourd), fait penser au personnage.',
      crit: ['5 personnages reconnus sur 7', 'la famille de l\'instrument est juste', 'au moins une justification avec grave / aigu ou rapide / lent'],
      mat: 'Enregistrement de Pierre et le loup (thèmes des personnages, à repérer avant la séance) ; photos des instruments ; fiche « Pierre et le loup : qui est-ce ? » ; chant de fin d\'année (à choisir)',
      ref: 'Écoute active (cadrage : écouter, chanter, produire) ; Sergueï Prokofiev, Pierre et le loup, op. 67 (1936), conte musical pour récitant et orchestre ; rappel de la séance du 19 novembre (présentation des personnages)',
      fiche: 'Tous',
      coop: 'On confronte sa réponse avec son voisin entre deux écoutes ; on justifie par ce qu\'on entend',
      phases: [
        ['Rappel', '3 min', 'Montre les photos des instruments : « Qui se souvient du personnage ? »', 'Associent de mémoire'],
        ['Écoute 1', '10 min', 'Fait entendre sept extraits dans l\'ordre du corrigé, sans dire le nom (le thème seul, sans le récitant). Après chaque extrait, 20 s pour écrire.', 'Complètent les colonnes personnage, instrument, famille'],
        ['Écoute 2', '7 min', 'Réécoute de trois extraits contrastés (oiseau, loup, grand-père) : « Grave ou aigu ? Rapide ou lent ? Pourquoi ce choix pour ce personnage ? »', 'Justifient, complètent la dernière colonne'],
        ['Chant', '10 min', 'Reprise du canon de la période (deux voix), puis le chant de fin d\'année : refrain par imitation.', 'Chantent'],
      ],
      diff: [['Élèves en difficulté', 'étiquettes des personnages à placer au lieu d\'écrire'], ['Élèves à l\'aise', 'repérer dans un passage où deux personnages se rencontrent les deux instruments qui se répondent']],
      corrige: [...EXTRAITS.map(([p, i, f], k) => `Extrait ${k + 1} : ${p}, ${i} (${f}).`), 'Justifications attendues : l\'oiseau, flûte aiguë, rapide et légère ; le loup, cors graves, lents et menaçants ; le grand-père, basson grave, lourd et lent ; le chat, clarinette dans le grave, notes détachées et prudentes ; le canard, hautbois nasillard, qui se dandine.'],
      note: 'Ordre des extraits choisi pour la séance : à repérer dans l\'enregistrement de la classe (temps de début de chaque thème). Paroles et partition des chants non reproduites.',
    },
    {
      h: '15h30-16h00', dom: 'EMC', titre: 'les libertés fondamentales ; dignité et handicap (3 décembre) : étude de cas et débat réglé',
      comp: 'CM1 « Faire société » : égalité, dignité, discriminations, tolérance ; CM2 « Vivre en République » : libertés et droits fondamentaux, discriminations (programme d\'EMC 2024)',
      obj: 'Nommer quatre libertés fondamentales et leur limite (« ne pas nuire à autrui ») ; comprendre que l\'égale dignité de chacun demande de rendre les lieux et les activités accessibles à tous, et qu\'un aménagement n\'est pas un privilège.',
      crit: ['les quatre situations sont associées à la bonne liberté', 'pour chaque cas A à D, l\'élève dit si c\'est juste et ce qu\'il faudrait changer', 'au débat, l\'intervention s\'appuie sur une connaissance (la loi de 2005, l\'article 4 de la Déclaration, la journée du 3 décembre)'],
      mat: 'Fiche « Libertés et dignité » ; cartes de rôles du débat (président, reformulateur, gardien du temps, secrétaire) ; affiche de la Déclaration des droits de l\'homme et du citoyen (article 1, vu le 23 novembre)',
      ref: 'Débat réglé (Tozzi) ; appui sur des connaissances (cadrage) ; Déclaration des droits de l\'homme et du citoyen de 1789, article 4 (« La liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui », https://www.elysee.fr/la-presidence/la-declaration-des-droits-de-l-homme-et-du-citoyen) ; loi n° 2005-102 du 11 février 2005 pour l\'égalité des droits et des chances, la participation et la citoyenneté des personnes handicapées (https://www.vie-publique.fr/loi/269043-loi-participation-et-la-citoyennete-des-personnes-handicapees) ; 3 décembre, journée internationale des personnes handicapées (ONU)',
      fiche: 'Tous',
      coop: 'Étude de cas en binômes CM1-CM2 ; débat avec rôles tournants ; le secrétaire note les idées pour le conseil de demain',
      phases: [
        ['Les libertés', '7 min', 'Lit l\'article 4 : « La liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui. » Fait associer les quatre situations aux libertés (partie 1). CM2 : « Qui fixe les limites ? » (la loi).', 'Associent, reformulent la limite'],
        ['Étude de cas', '8 min', 'Présente la journée du 3 décembre et le Téléthon (4-5 décembre). Partie 2 : « Est-ce juste ? Que faudrait-il changer ? » Circule.', 'Discutent les cas A à D en binômes, écrivent'],
        ['Débat réglé', '13 min', 'Question : « Imprimer les fiches de Sami en gros caractères, est-ce lui donner un avantage ? » Ne donne pas son avis ; recentre sur ce qu\'on sait (égale dignité, loi de 2005).', 'Débattent selon les rôles, appuient sur une connaissance'],
        ['Bilan', '2 min', 'Fait dire une phrase à retenir.', 'Formulent : un aménagement permet à chacun d\'exercer les mêmes droits'],
      ],
      trace: ['Les libertés fondamentales (s\'exprimer, croire ou ne pas croire, aller et venir, se réunir…) sont garanties à tous ; leur limite : ne pas nuire aux autres (Déclaration de 1789, article 4).', 'Toutes les personnes ont la même dignité. Une personne handicapée a les mêmes droits que les autres : la loi de 2005 demande que l\'école, les transports et les lieux publics lui soient accessibles.', 'Un aménagement (une rampe, des fiches agrandies) n\'est pas un privilège : il permet à chacun d\'exercer les mêmes droits.'],
      corrige: [...LIBERTES.map(([s, l], i) => `Partie 1, ${i + 1} : ${l}.`), ...CAS.map(([k, , r]) => `Cas ${k} : ${r}`)],
      note: 'Si un élève évoque une situation personnelle de moquerie ou de mise à l\'écart, la recueillir après la séance et suivre le protocole de l\'école. Parler des élèves de la classe en situation de handicap seulement avec leur accord et celui de leur famille. Laïcité le 9 décembre (cadrage).',
    },
  ],
  fiches: [
    {
      dom: 'Orthographe', niv: 'Tous', titre: 'Le son [ɑ̃] : ma trace résiste-t-elle ?', b: [
        { t: 'p', x: 'J\'ai ma trace de mardi sous les yeux. Pour chaque mot, j\'écris comment s\'écrit le son [ɑ̃], puis la partie de la trace qui m\'aide.' },
        { t: 'table', head: ['Mot', 'Graphie', 'La partie de la trace qui m\'aide'], w: [2600, 1600, 6000], h: 470, rows: EPREUVE.map(([m]) => [m, '', '']) },
        { t: 'consigne', x: 'Un mot ne rentre pas dans ma trace ? Je l\'écris ici et je propose une phrase à ajouter.' },
        { t: 'lignes', n: 2 },
      ],
    },
    {
      dom: "Production d'écrits", niv: 'Version aménagée', n1: true, titre: 'Ma phrase : « Elle prit le large. »', b: [
        { t: 'texte', x: '**Elle prit le large.**', fill: 'FFF2CC' },
        { t: 'consigne', n: 1, x: 'Je choisis mon sens. Je coche.' },
        { t: 'p', x: ['☐  Un bateau part en haute mer, loin de la côte.', '☐  Quelqu\'un s\'en va, s\'échappe, part loin.'] },
        { t: 'consigne', n: 2, x: 'Je choisis un début.' },
        { t: 'p', x: ['☐  Depuis toujours, la gardienne du phare regardait les bateaux partir…', '☐  La petite chatte était enfermée dans la cuisine depuis trois jours…', '☐  J\'invente mon début.'] },
        { t: 'consigne', n: 3, x: 'Des mots pour m\'aider.' },
        { t: 'texte', x: 'la barque · la voile · le port · le quai · la côte · la vague · le vent · s\'éloigner · s\'échapper · filer · se retourner · soulagée · inquiète · fière · libre', fill: 'FFF8E7' },
        { t: 'consigne', n: 4, x: 'J\'écris mon histoire.' },
        { t: 'lignes', n: 6 },
      ],
    },
    {
      dom: 'Géométrie', niv: 'CM1 et CM2', titre: 'Carré, rectangle, triangle rectangle : je construis', b: [
        { t: 'p', x: 'Ces dessins sont des **croquis** : ils sont faits à main levée et ne sont pas en vraie grandeur. Je construis sur **papier uni** avec les mesures écrites, la règle et l\'équerre.' },
        { t: 'img', src: IMG('croquis_rect_carre.png'), w: 469, h: 197 },
        { t: 'consigne', n: 1, x: 'Construis le rectangle ABCD (8 cm sur 6 cm). Contrôle : la diagonale [AC] doit mesurer 10 cm. Code la figure.' },
        { t: 'consigne', n: 2, x: 'Construis le carré EFGH de 5 cm de côté. Contrôle : la diagonale [EG] mesure un peu plus de 7 cm. Code la figure.' },
        { t: 'consigne', n: 3, x: 'CM1 : construis un rectangle de 9 cm sur 4 cm. Partage-le en un carré de 4 cm de côté et un rectangle. Quelles sont les dimensions de ce rectangle ? ……… cm sur ……… cm' },
        { t: 'img', src: IMG('croquis_triangle.png'), w: 306, h: 197 },
        { t: 'consigne', n: 4, x: 'CM2 : construis le triangle IJK rectangle en I (IJ = 6 cm, IK = 4,5 cm). Mesure [JK] : ……… cm. Puis place le point L pour que IJLK soit un rectangle, et code-le.' },
        { t: 'texte', x: ['**Je retiens.** Pour construire un rectangle (ou un carré) sur papier uni : 1. je trace un côté à la bonne longueur ; 2. à chaque extrémité, je trace un angle droit à l\'équerre ; 3. je reporte la longueur de l\'autre côté ; 4. je joins, je vérifie le dernier angle droit, puis je code.'], fill: 'FFF8E7' },
      ],
    },
    {
      dom: 'Anglais', niv: 'Tous', titre: 'My English notebook · week 5', b: [
        { t: 'p', x: '**The Parker family** : Jack and Lily are brother and sister. Ben is their father, Emma is their mother, Rose is their grandmother. In the table, yes = he / she likes it, no = he / she doesn\'t like it.' },
        { t: 'table', head: ['Name', 'Age', 'Height', 'pizza', 'football', 'music', 'swimming'], w: [2300, 1000, 1300, 1400, 1400, 1400, 1400], h: 380, center: true, rows: FAMILLE.map(([n, a, h, g]) => [n, `${a}`, `${h} cm`, ...GOUTS.map(x => g[x] ? 'yes' : 'no')]) },
        { t: 'consigne', n: 1, x: 'Complete with my, his or her.' },
        { t: 'p', x: ['1. This is Jack. Emma is ……… mother.', '2. This is Lily. Ben is ……… father.', '3. This is Jack. Lily is ……… sister.', '4. This is Lily. Rose is ……… grandmother.', '5. I\'m Jack. Lily is ……… sister.'] },
        { t: 'consigne', n: 2, x: 'CM1 : look at the table. Write about Lily and about Jack.' },
        { t: 'p', x: ['Lily likes ……………… . Lily doesn\'t like ……………… .', 'Jack likes ……………… . Jack doesn\'t like ……………… .'] },
        { t: 'consigne', n: 3, x: 'CM2 : complete with taller, shorter, older or younger.' },
        { t: 'p', x: COMPAR.map(([s, , c], i) => `${i + 1}. ${s} is ……………… than ${c}.`) },
        { t: 'consigne', n: 4, x: 'CM2 : write one sentence with than and but.' },
        { t: 'p', x: 'Example : Dad likes football but he doesn\'t like music.' },
        { t: 'lignes', n: 2 },
      ],
    },
    {
      dom: 'Sciences', niv: 'Tous', titre: 'Seulement les métaux ? Nos résultats et notre conclusion', b: [
        { t: 'consigne', n: 1, x: 'Les résultats de la classe. Pour chaque groupe : B (brille), F (brille faiblement), N (ne brille pas).' },
        { t: 'table', head: ['Objet', 'G1', 'G2', 'G3', 'G4', 'G5', 'G6', 'Même résultat ?'], w: [2600, 800, 800, 800, 800, 800, 800, 2800], h: 420, center: true, rows: ['la mine du crayon', 'la canette (côté peint)', 'la canette (métal nu)', 'le trombone plastifié (milieu)', 'le trombone nu', 'le papier aluminium', 'la pièce de 1 centime', 'la gomme'].map(x => [x, '', '', '', '', '', '', '']) },
        { t: 'consigne', n: 2, x: 'Notre conclusion. Complète avec : métaux · graphite · peinture · plastique · nu' },
        { t: 'texte', x: 'Les ……………… sont de bons conducteurs, mais ils ne sont pas les seuls : la mine du crayon, en ……………… , laisse aussi passer le courant. Un objet en métal recouvert de ……………… ou de ……………… ne laisse pas passer le courant à cet endroit : il faut toucher le métal ……………… .' },
        { t: 'consigne', n: 3, x: 'Pourquoi l\'électricien enlève-t-il la gaine au bout du fil avant de le brancher ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 4, x: 'En quoi faut-il faire le manche du tournevis d\'un électricien ? Pourquoi ?' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', n: 5, x: 'CM2 : avec la mine du crayon, la lampe brille faiblement. Explique avec le mot énergie.' },
        { t: 'lignes', n: 2 },
      ],
    },
    {
      dom: 'Éducation musicale', niv: 'Tous', titre: 'Pierre et le loup : qui est-ce ?', b: [
        { t: 'p', x: 'J\'écoute chaque extrait. Je trouve le personnage, l\'instrument et sa famille (cordes, bois, cuivres, percussions). À la deuxième écoute, je dis comment est la musique.' },
        { t: 'table', head: ['Extrait', 'Personnage', 'Instrument', 'Famille', 'La musique est… (grave, aiguë, rapide, lente, légère, lourde)'], w: [1000, 2000, 2200, 1600, 3400], h: 650, rows: EXTRAITS.map((_, i) => [`${i + 1}`, '', '', '', '']) },
        { t: 'consigne', n: 1, x: 'Pourquoi Prokofiev a-t-il choisi les cors pour le loup, et la flûte pour l\'oiseau ?' },
        { t: 'lignes', n: 2 },
      ],
    },
    {
      dom: 'EMC', niv: 'Tous', titre: 'Libertés et dignité', b: [
        { t: 'texte', x: ['**Déclaration des droits de l\'homme et du citoyen (1789), article 4** : « La liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui. »', '**3 décembre** : journée internationale des personnes handicapées. En France, la **loi du 11 février 2005** dit que les personnes handicapées ont les mêmes droits que tous et que les lieux publics doivent leur être accessibles.'] },
        { t: 'consigne', n: 1, x: 'Quelle liberté ? Écris : liberté d\'expression · de conscience · d\'aller et venir · de réunion.' },
        { t: 'table', head: ['Situation', 'Liberté'], w: [7000, 3200], h: 560, rows: LIBERTES.map(([s]) => [s, '']) },
        { t: 'consigne', n: 2, x: 'Est-ce juste ? Que faudrait-il changer ?' },
        { t: 'table', head: ['Cas', 'Juste ? (oui / non)', 'Ce qu\'il faudrait changer, ou pourquoi c\'est juste'], w: [4600, 1400, 4200], h: 820, rows: CAS.map(([k, s]) => [`${k}. ${s}`, '', '']) },
        { t: 'consigne', n: 3, x: 'Pour le débat : « Imprimer les fiches de Sami en gros caractères, est-ce lui donner un avantage ? » J\'écris ce que je sais pour appuyer mon avis.' },
        { t: 'lignes', n: 2 },
      ],
    },
  ],
  // pour verif_jeudi.py
  _verif: { EPREUVE, FAMILLE, GOUTS, COMPAR },
};
