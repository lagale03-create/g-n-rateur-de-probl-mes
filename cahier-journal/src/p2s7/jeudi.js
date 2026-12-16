// Jeudi 17 décembre 2026 (P2 S7, S14). Écrit le mercredi 16 décembre au soir (tâche planifiée), d'après le planning de la semaine,
// le cadrage validé (rev. 32), plan_P2.md, la progression de géométrie (P2 S7 : bilan et méso-espace), le jeudi modèle (p2s6/jeudi.js)
// et SURTOUT les bilans de Pierre (bilans/2026-12-14_P2S7_lundi.md), qui priment sur le planning :
//  - lecture : rappel collectif des ch. 21 à 24 (lus à la maison), pivot ch. 25 temps 1-2 (prédictions), fluence ch. 21-25 ;
//  - orthographe lexicale : [ɑ̃] en, em (fiche 10), étapes 4 et 5 du modèle de Pierre (« On remarque », tableau à coller), puis mémorisation ;
//  - problème du jour (jour 2) et géométrie inchangés.
// Règles permanentes de Pierre (14 décembre) : dictée réflexive ET réécriture (Picot) chaque jour ; la phrase et le texte sont donnés
// par Pierre la veille : ici « en attente de Pierre » (rien d'inventé).
// Figures : src/p2s7/figures_jeudi.py. Vérifications : src/p2s7/verif_jeudi.py.
const fs = require('fs');
const path = require('path');
const { IMG, verbeDuJour, SAUTER, chasse } = require('./commun');
const O6 = require('../p2s6/ortho'); // son repris : [ɑ̃] en, em (fiche 10)
const MARDI = require('./mardi')._verif;

const GEN = path.join(__dirname, '..', '..', 'gen', 'p2s7', 'cm2');
const proc = niv => JSON.parse(fs.readFileSync(path.join(GEN, `proc_Jeudi_${niv}.json`), 'utf8'));
const P1 = proc('CM1'), P2 = proc('CM2');
const enon = l => l.map((x, i) => `${i + 1}) ${x.q}`).join(' · ');
const rep = l => l.map((x, i) => `${i + 1}) ${x.r}`).join(' – ');

// Furets (tables de 3 et 9 de la semaine) : calculés en dixièmes entiers, puis écrits à la française
const dec = n => (n % 10 === 0 ? String(n / 10) : `${Math.floor(n / 10)},${n % 10}`);
const FURET_CM1 = Array.from({ length: 13 }, (_, i) => dec(3 * i)); // 0 ; 0,3 ; … ; 3,6
const FURET_CM2 = Array.from({ length: 11 }, (_, i) => dec(9 * i)); // 0 ; 0,9 ; … ; 9
const FLASH = { CM1: [['3/10', '0,3'], ['9/10', '0,9'], ['1/2', '0,5'], ['30/100', '0,3'], ['1/4', '0,25'], ['3 dixièmes', '0,3']],
  CM2: [['9/100', '0,09'], ['3/4', '0,75'], ['39/100', '0,39'], ['3/1 000', '0,003'], ['9/10 + 3/100', '0,93'], ['1/5', '0,2']] };

// ---------- Orthographe lexicale : étapes 4 et 5 du modèle de Pierre, à partir des tableaux de mardi ----------
const COL = { D: 'en, em au début', M: 'en au milieu', F: 'en à la fin', E: 'em (+ m, b, p)', X: 'à part' };
const PAT = { D: 'en‑ ‑ ‑ / em‑ ‑ ‑', M: '‑ ‑ en ‑ ‑', F: '‑ ‑ ‑ ent / ment / ence', E: 'em + m, b, p', X: 'en / em sans [ɑ̃]' };
const ORDRE = ['D', 'M', 'F', 'E', 'X'];
const ALL = [...MARDI.MOTS_TEXTE, ...MARDI.LISTE].map(([m, c]) => [m === 'en (en silence)' ? 'en silence' : m, c]);
const MUETS = MARDI.MUETS;
// codage couleur : lettre après em (m, b, p) en rouge ; -ent muet des verbes en bleu
const coder = (m, c) => {
  let s = c === 'X' ? m : m.replace(/em([mbp])/g, 'em{r:$1}'); // pas de rouge dans « à part » (femme : em ne fait pas [ɑ̃])
  if (MUETS.includes(m)) s = s.replace(/ent$/, '{b:ent}');
  return s;
};
const colonne = c => ALL.filter(m => m[1] === c).map(m => m[0]);
const NLIG = Math.max(...ORDRE.map(c => colonne(c).length));
const TABLEAU = Array.from({ length: NLIG }, (_, i) => ORDRE.map(c => (colonne(c)[i] ? coder(colonne(c)[i], c) : '')));
const REMARQUE = [
  ['Au début du mot, on écrit souvent **en‑** ou **em‑**', 'entrer, encore, emporter'],
  ['Devant **m, b, p**, on écrit **em** (au début, au milieu ou dans la dernière syllabe)', 'emmener, trembler, le temps'],
  ['À la fin des noms et des petits mots, on écrit souvent **‑ent, ‑ment, ‑ence, ‑ense**', 'le vent, souvent, lentement, le silence'],
  ['⚠ À la fin d\'un verbe conjugué avec ils / elles, **‑ent ne se prononce pas**', 'ils tremblent, ils rentrèrent'],
  ['⚠ en, em ne font pas toujours [ɑ̃]', 'un ennemi, une chienne [ɛ] ; un examen, bien [ɛ̃] ; une femme [a]'],
];
const TROUS = [
  'Au début du mot, on écrit souvent ……… ou ……… (entrer, emporter).',
  'Devant m, b, p, on écrit ……… (emmener, trembler, le temps).',
  'À la fin des noms et des petits mots, on écrit souvent ‑………, ‑………, ‑……… (le vent, lentement, le silence).',
  '⚠ Avec ils ou elles, le ‑ent à la fin du verbe ……………………… (ils tremblent).',
  '⚠ en, em ne font pas toujours [ɑ̃] : ……………, ……………, …………… .',
];

// ---------- Géométrie dans la cour ----------
const FIG = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'gen', 'p2s7', 'figures_jeudi.json'), 'utf8'));
const PERP = FIG.flash.filter(f => f.perp).map(f => f.k);
const NONPERP = FIG.flash.filter(f => !f.perp).map(f => f.k);
const RECT = { L: 4, l: 3 }; // rectangle tracé par les CM2 (en mètres) ; diagonale de contrôle calculée
const DIAG = Math.sqrt(RECT.L ** 2 + RECT.l ** 2);

// ---------- Sciences : distances lampe-objet proposées (écran fixe) ----------
const DIST = [20, 40, 60];

const SEANCES = [
  {
    ...verbeDuJour(SAUTER, '(phrase de la dictée réflexive : en attente de Pierre)',
      'Colonne -er du présent : je saute, tu sautes, il saute, ils sautent (‑ent muet, comme ils tremblent cet après-midi). [o] écrit au à toutes les formes. Passé composé : « il a sauté », avoir bloque l\'accord. Passé simple : il sauta, ils sautèrent. Futur : rappel oral seulement (« sauter + ‑ai : je sauterai, on entend le e »), sans trace : institutionnalisation à la rentrée (bilan du 14 décembre).'),
    mat: 'Ardoises (support du jeudi) ; tableau du présent de la classe (colonne -er) ; affiche « avoir bloque, être laisse passer »',
    coop: 'On compare son ardoise avec son voisin avant la correction',
    note: 'Verbe prévu au planning (sauter). Le verbe du jour est tiré de la phrase de la dictée : si la phrase que donnera Pierre porte un autre verbe, prendre ce verbe-là (le déroulé ne change pas).',
  },
  {
    h: '8h40-8h55', dom: 'Dictée réflexive', titre: 'la phrase du jour (donnée par Pierre) : négociation graphique et justification des accords',
    comp: 'Orthographe grammaticale et lexicale : accords dans le groupe nominal, accord sujet-verbe, homophones ; justifier une graphie (programmes 2025 ; Brissaud et Cogis)',
    obj: 'Écrire seul la phrase dictée, confronter sa graphie à celle d\'un camarade, puis justifier chaque choix avec les outils de la classe (chaîne d\'accord, test de remplacement, tableau de conjugaison, affiche « avoir bloque, être laisse passer »).',
    crit: ['chaque mot discuté est justifié par une règle ou un outil de la classe, pas par « ça se voit »', 'les chaînes d\'accord de la phrase sont tracées (flèches de la classe)', 'la phrase corrigée est recopiée sans erreur'],
    mat: 'Cahier d\'essai ; codes d\'accord de la classe (flèches) ; trace des chaînes d\'accord du GN et de l\'adjectif (mardi) ; tableau du présent ; affiche « avoir bloque, être laisse passer » ; pas de fiche',
    ref: 'Brissaud et Cogis (dictée réflexive, négociation graphique, « Comment enseigner l\'orthographe aujourd\'hui ? ») ; Haas (la phrase dictée du jour) ; codes d\'accord de la classe',
    coop: 'Négociation à égalité en binômes, puis confrontation collective des variantes',
    phases: [
      ['Dictée', '3 min', 'Dicte la phrase de Pierre deux fois, à vitesse normale, sans marquer les liaisons ni les accords. **Phrase : en attente de Pierre.**', 'Écrivent seuls'],
      ['Binômes', '4 min', '« Comparez vos deux phrases. Entourez ce qui est différent. Mettez-vous d\'accord et préparez une justification. »', 'Comparent, entourent, justifient'],
      ['Collectif', '8 min', 'Écrit au tableau les variantes proposées, sans juger. Pour chacune : « Qui a raison ? Comment le prouver ? » Fait tracer les chaînes d\'accord (le nom commande dans le GN ; le sujet commande le verbe) ; fait employer les tests (remplacer par un autre mot, mettre au singulier ou au pluriel). Écrit la phrase juste ; garde au tableau une ou deux justifications.', 'Proposent, prouvent, tracent les chaînes, recopient la phrase juste'],
    ],
    diff: [['Table d\'appui', 'phrase dictée avec les mots-outils déjà écrits (trous sur les mots à accorder), à préparer quand Pierre aura donné la phrase'], ['CM2', 'justifier aussi par écrit un accord de la phrase (« J\'écris … parce que … »)']],
    corrige: ['**Phrase : en attente de Pierre.** Le corrigé, les erreurs attendues et les points de débat seront écrits à partir de sa phrase.', 'Ce qui est en place cette semaine et peut servir dans le débat : chaînes d\'accord du GN et adjectif (institutionnalisés mardi) ; nom, déterminant et sa nature ; participe passé avec être (mardi) ; présent terminé ; son [ɑ̃] en, em (cet après-midi). Futur abordé mais non formalisé (bilan du 14 décembre).'],
    note: 'Règle de Pierre (14 décembre) : c\'est lui qui donne la phrase la veille, selon l\'avancée en lecture et ce qu\'il sent des élèves. La phrase prévue au planning (« Le lapin a sauté par-dessus le pont. », sur [ɔ̃]) n\'est pas reprise : le son [ɔ̃] est décalé à la rentrée.',
  },
  {
    garder: true, h: '8h55-9h10', dom: 'Calcul mental', titre: 'furet de 0,3 en 0,3 (CM1) et de 0,9 en 0,9 (CM2) ; ardoise ; flash fractions et décimaux',
    comp: 'Calculer mentalement : faits numériques, connaissances de numération, procédures à automatiser (programmes 2025)',
    obj: 'Compter de 0,3 en 0,3 (CM1) et de 0,9 en 0,9 (CM2) en passant l\'unité sans erreur (lien avec les tables de 3 et de 9) ; automatiser × 10, : 10 (CM2 : 100, 1 000) et les égalités entre fractions usuelles et écritures décimales.',
    crit: ['après 0,9 on dit 1,2 (CM1) ; après 0,9 on dit 1,8 (CM2) : pas de « 0,12 » ni de « 0,18 »', '9 réponses justes sur 12', 'flash : 5 écritures sur 6'],
    mat: 'Ardoises ; tableau de numération et droite graduée de 0 à 4 (CM1), de 0 à 10 (CM2) affichés ; cartes du flash ; pas de fiche',
    ref: 'Butlen et Pézard (automatisation après le calcul réfléchi) ; Roditi (règles d\'action erronées sur les décimaux) ; compétence calcul mental de la classe (tables de la semaine : 3 et 9)',
    coop: 'On compare son ardoise avec son voisin avant de la lever',
    phases: [
      ['Furet', '5 min', `CM1 : de 0,3 en 0,3 à partir de 0 jusqu'à ${FURET_CM1[FURET_CM1.length - 1]}, puis à rebours. CM2 : de 0,9 en 0,9 à partir de 0 jusqu'à ${FURET_CM2[FURET_CM2.length - 1]}, puis à rebours. Au passage de l'unité : « 0,9 et encore 3 dixièmes : 12 dixièmes, c'est 1 unité et 2 dixièmes. » Lien : 4 × 3 = 12, donc 4 × 0,3 = 1,2.`, 'Enchaînent à tour de rôle'],
      ['Ardoise', '6 min', 'Dicte les 12 calculs de chaque niveau (voir le corrigé), en alternant CM1 et CM2.', 'Écrivent, lèvent l\'ardoise'],
      ['Flash', '4 min', 'Montre une carte : « Écris-la en nombre décimal. »', 'Ardoise levée, une justification par carte'],
    ],
    diff: [['Table d\'appui', 'droite graduée et tableau de numération sous les yeux'], ['Pour aller plus loin', 'furet de 0,09 en 0,09 à partir de 0']],
    corrige: [`Furet CM1 : ${FURET_CM1.join(' ; ')}. Furet CM2 : ${FURET_CM2.join(' ; ')}.`, `CM1 : ${enon(P1)}.`, `Réponses CM1 : ${rep(P1)}.`, `CM2 : ${enon(P2)}.`, `Réponses CM2 : ${rep(P2)}.`,
      `Flash CM1 : ${FLASH.CM1.map(f => `${f[0]} = ${f[1]}`).join(' ; ')}. Flash CM2 : ${FLASH.CM2.map(f => `${f[0]} = ${f[1]}`).join(' ; ')}.`],
    note: 'Calculs de l\'ardoise : générateur de procédures de la classe (proc_Jeudi_CM1/CM2.json), vérifiés en arithmétique exacte ; furets et flash recalculés par verif_jeudi.py.',
  },
  {
    h: '9h10-9h55', dom: "Production d'écrits", titre: '« Il tendit la main. »',
    comp: 'Produire des écrits en s\'appropriant les différentes dimensions de l\'activité d\'écriture (programmes 2025)',
    obj: 'Choisir un sens de « tendre la main » (sens propre : avancer la main pour prendre, donner ou saluer ; sens figuré : offrir son aide, faire la paix), le tenir dans tout le récit et faire comprendre au lecteur pourquoi ce geste compte.',
    crit: ['la phrase est intégrée à l\'endroit choisi', 'le lecteur comprend à qui et pourquoi il tend la main', 'une émotion est montrée par le corps, les gestes ou les sens, sans dialogue (ou avec une seule réplique)'],
    mat: 'Carte d\'écrivain (support de la classe) ; version aménagée imprimée ; cahier de l\'écrivain ; dictionnaire',
    ref: 'Kervyn (écriture longue, réécriture différée, 4 points annotés) ; film mental (Cèbe et Goigoux) ; compétence « phrases inductrices », période 2 : polysémie, sens propre et sens figuré',
    fiche: 'Version aménagée seulement',
    coop: 'Pitch en binôme : le camarade redit à qui il tend la main et pourquoi ; table d\'appui (dictée à l\'adulte pour qui la demande)',
    phases: [
      ['Découverte orale', '8 min', 'Écrit « Il tendit la main. » « Que peut-il se passer ? » Sens propre : il tend la main pour attraper une corde, recevoir une pièce, saluer quelqu\'un, aider quelqu\'un à se relever. Sens figuré : il propose son aide, il fait la paix après une dispute (« tendre la main à quelqu\'un »). « Et l\'autre, que fait-il : il la prend, il la refuse, il hésite ? » Deux cartes au tableau.', 'Proposent, classent'],
      ['Carte d\'écrivain', '7 min', '« Choisis ton sens. Qui tend la main ? À qui ? Que s\'est-il passé juste avant ? Que fait l\'autre ? Que ressent celui qui tend la main : peur d\'être refusé, pitié, courage, joie ? »', 'Remplissent la carte : sens, personnages, avant, geste, réponse, émotion'],
      ['Pitch', '5 min', 'Fait raconter trois pitchs ; relance « Pourquoi ce geste est-il difficile, ou important, pour lui ? ».', 'Racontent en trois phrases : avant, le geste, la réponse'],
      ['Écriture', '20 min', 'Circule ; tient la table d\'appui (dictée à l\'adulte).', 'Écrivent dans le cahier de l\'écrivain'],
      ['Clôture', '5 min', 'Ramasse pour annoter (4 points au plus). La réécriture de vendredi porte sur le texte de lundi (« Elle sauta le pas. »).', 'Relisent : ma phrase est-elle dedans ? comprend-on pourquoi il tend la main ?'],
    ],
    diff: [['Version aménagée', 'amorces, banque de mots, longueur réduite (au choix)'], ['Défi (ouvert à tous)', 'jouer sur les deux sens : un geste de la main qui, en même temps, répare une amitié']],
    corrige: ['Pistes : un grimpeur tend la main vers la prise suivante (sens propre, peur) ; un enfant tend la main à celui qui est tombé dans la cour (sens propre et figuré) ; deux voisins fâchés depuis des années, l\'un tend la main le premier (sens figuré, courage) ; un nouveau dans la classe, seul à la récréation, à qui quelqu\'un tend la main (sens figuré, soulagement).', 'Mots utiles : avancer, ouvrir, saisir, serrer, hésiter, refuser ; la paume, les doigts ; timidement, d\'un geste franc ; se réconcilier, faire la paix, aider, accueillir.', 'Relances : « Que fait l\'autre ? Que se disent leurs yeux ? Qu\'est-ce qui a changé après ? »'],
    eval: 'Phrase intégrée, sens tenu, geste et réponse lisibles ; longueur comparée à la production de lundi.',
    note: 'La phrase s\'accorde avec le conte d\'Andersen (on tend enfin la main au caneton) et avec Lucy Lost : laisser venir le lien, ne pas l\'imposer. Accueillir sans forcer un texte personnel sur l\'exclusion ou la dispute.',
  },
  {
    h: '9h55-10h15', dom: 'Problème du jour',
    note: 'Jour 2, inchangé : même histoire que les deux séries faites mardi (les colis de Noël, le spectacle de Noël), mais on cherche « à rebours » (le billet donné, l\'heure de début ou une durée). Rappeler les problèmes de mardi (et non de lundi : la série de lundi a été faite mardi, bilan du 14 décembre). Monnaie factice et horloge à aiguilles à disposition.',
  },
  {
    h: '10h30-11h10', dom: 'Géométrie', titre: 'bilan et méso-espace : un angle droit et des perpendiculaires en grand dans la cour (CM2 : comparer la feuille et la cour)',
    comp: 'Reconnaître, tracer et vérifier des angles droits et des droites perpendiculaires ; passer de l\'espace de la feuille à l\'espace où l\'on se déplace (programmes 2025, espace et géométrie)',
    obj: 'Tracer dans la cour un angle droit et deux droites perpendiculaires trop grands pour l\'équerre, en choisissant un instrument adapté (grande équerre en carton, corde à 12 nœuds) ; CM2 : tracer un rectangle de 4 m sur 3 m et le contrôler, puis dire ce qui change et ce qui ne change pas entre la feuille et la cour.',
    crit: ['flash : les paires perpendiculaires sont reconnues et vérifiées à l\'équerre, même penchées', 'l\'angle droit tracé passe le contrôle de la grande équerre (ou de la corde)', 'CM2 : les deux diagonales du rectangle mesurent la même longueur (5 m) ; quatre angles droits contrôlés', 'chacun explique pourquoi l\'équerre de la trousse ne suffit pas dans la cour'],
    mat: 'Image du flash (projetée ou imprimée, img/flash_perp_p2s7.png) ; équerres ; pour la cour, par groupe : corde à 12 nœuds régulièrement espacés, grande équerre en carton, craies, plots, ficelle de 6 m, mètre ruban ou décamètre ; fiche « La géométrie dans la cour » (une par élève, sur planchette ou carton)',
    ref: 'Progression de géométrie de la classe, P2 S7 (bilan et méso-espace) ; Berthelot et Salin, Bloch et Salin (micro-espace de la feuille, méso-espace de la cour : les instruments changent, les propriétés restent) ; Perrin-Glorian (gabarits, restauration)',
    fiche: 'Tous (CM1 : exercices 1 à 3 ; CM2 : 1 à 4)',
    coop: 'Groupes de quatre mêlant CM1 et CM2 : un traceur, deux qui tiennent la corde ou la ficelle, un contrôleur ; on échange les rôles',
    phases: [
      ['Flash (en classe)', '3 min', `Montre les six paires A à F : « Lesquelles sont perpendiculaires ? » Vote à main levée, puis vérification à l'équerre par trois élèves (les droites penchées trompent l'œil).`, 'Répondent, vérifient à l\'équerre'],
      ['Défi (cour)', '12 min', '« Tracez à la craie deux droites perpendiculaires d\'au moins 3 m. Votre équerre est trop petite : comment faire ? » Laisse chercher ; propose le matériel sans en dire l\'usage (corde à nœuds, grande équerre en carton, ficelle).', 'Cherchent, tracent, contrôlent'],
      ['Mise en commun', '8 min', 'Compare les procédés : prolonger l\'équerre de la trousse (imprécis), reporter la grande équerre en carton, tendre la corde à 12 nœuds en triangle 3-4-5 (on compte les intervalles, pas les nœuds). Fait contrôler un tracé par un autre groupe.', 'Montrent, contrôlent, expliquent'],
      ['Entraînement', '12 min', `CM1 : tracer la perpendiculaire à une ligne du terrain passant par un plot (fiche, ex. 2). CM2 : tracer un rectangle de ${RECT.L} m sur ${RECT.l} m, contrôler les quatre angles droits et mesurer les deux diagonales (fiche, ex. 3 et 4).`, 'Tracent, contrôlent, notent sur la fiche'],
      ['Bilan', '5 min', 'De retour en classe : « Qu\'est-ce qui change entre la feuille et la cour ? Qu\'est-ce qui ne change pas ? » Écrit la trace.', 'Comparent, copient la trace'],
    ],
    diff: [['Table d\'appui', 'gabarit d\'angle droit en carton à reporter ; une seule perpendiculaire, avec l\'adulte'], ['CM2 en avance', 'avec la corde, tracer un deuxième angle droit sans la grande équerre ; chercher pourquoi 3-4-5 marche aussi avec 6-8-10'], ['Pluie', 'même travail dans la salle polyvalente au ruban de masquage, ou sur une grande feuille au sol']],
    trace: ['Deux droites perpendiculaires se coupent en formant un angle droit.', 'Pour tracer un angle droit, on choisit l\'instrument selon la taille : l\'équerre sur la feuille ; la grande équerre ou la corde à 12 nœuds (3, 4 et 5 intervalles) dans la cour.', 'CM2 : sur la feuille comme dans la cour, un rectangle a quatre angles droits ; ses deux diagonales ont la même longueur, ce qui permet de le contrôler.'],
    corrige: [
      `Flash : perpendiculaires ${PERP.join(', ')} ; non perpendiculaires ${NONPERP.join(', ')} (${FIG.flash.filter(f => !f.perp).map(f => `${f.k} : ${f.angle}°`).join(', ')}). D est le piège : presque droit.`,
      `Corde à 12 nœuds : 3 + 4 + 5 = 12 intervalles ; l'angle droit est entre le côté de 3 et le côté de 4 intervalles (opposé au côté de 5).`,
      `CM2 : rectangle de ${RECT.L} m sur ${RECT.l} m, diagonales de ${String(DIAG).replace('.', ',')} m chacune (contrôle sur le terrain, à quelques centimètres près).`,
      'Feuille et cour : les instruments et la précision changent (équerre / corde, règle / ficelle, crayon / craie) ; les propriétés ne changent pas (angle droit, perpendiculaires, quatre angles droits du rectangle).',
    ],
    note: 'Bilan de la séquence angles et perpendiculaires (P2 S1 à S5). Préparer la corde avant : 13 nœuds pour 12 intervalles égaux de 50 cm (6 m de corde) et deux nœuds de bout ; la tendre à trois élèves, un à chaque sommet. Sol gelé ou mouillé : craie peu visible, prévoir plots et ficelle. Ne pas expliquer le pourquoi du 3-4-5 (théorème de Pythagore, collège) : on le constate et on le vérifie à la grande équerre.',
  },
  {
    h: '11h10-12h00', dom: 'Lecture', titre: 'Lucy Lost : rappel des chapitres 21 à 24 (lus à la maison), puis chapitre 25 « Vilain petit canard » (pivot), temps 1 et 2 : prédictions',
    comp: 'Comprendre un texte littéraire et l\'interpréter ; mettre en relation des textes (Goigoux et Cèbe, Lector et Lectrix ; Tauveron, lecture en réseau) ; focus de la période : états mentaux des personnages',
    obj: 'Rappeler ensemble les chapitres lus à la maison en séparant les deux histoires ; relier le titre du chapitre 25 au conte d\'Andersen lu mardi ; lire le chapitre 25 jusqu\'à l\'arrêt choisi et formuler une prédiction appuyée sur un indice du texte.',
    crit: ['le rappel suit l\'ordre des événements et sépare les deux histoires', 'chaque élève qui n\'a pas pu lire à la maison peut redire un événement des chapitres 21 à 24 après le rappel', 'la prédiction s\'appuie sur un indice du texte ou du conte'],
    mat: 'Frise des deux histoires (affiche de la classe) ; fiches « Ma lecture à la maison » (mardi) ; affiche « Le parcours du héros » (mardi) ; textes adaptés du chapitre 25 (●, ●●, ●●●) : Lucy-Lost/1_Textes_adaptes/25_Lucy-Lost_chapitre.docx ; dossier de compréhension (activités avant lecture, arrêt) : Lucy-Lost/2_Comprehension/25_Lucy-Lost_chapitre.docx ; livre ; audio pour la table d\'appui ; fiche « Ma prédiction » ; carnet de chasse de la semaine',
    ref: 'Dossier Lucy Lost de la classe, version enseignant du chapitre 25 ; cadrage (une lecture à la maison n\'est jamais un prérequis non vérifié : rappel collectif) ; Tauveron (lecture en réseau) ; Giasson (prédictions, liens entre les parties du récit) ; Goigoux et Cèbe (états mentaux)',
    fiche: 'Ma prédiction (tous) ; activités avant lecture : fichier séparé du dossier',
    coop: 'Rappel à plusieurs voix ; table d\'appui pour lire avec l\'enseignant ; prédictions échangées en binômes',
    phases: [
      ['Rappel', '15 min', 'Rappel collectif des chapitres 21 à 24, chapitre par chapitre, à partir des fiches « Ma lecture à la maison » : les élèves fragiles commencent (audio, support aménagé). On complète la frise des deux histoires. Relève les questions posées sur les fiches et en garde deux pour la suite. Repère qui n\'a pas lu : il écoute, puis redit un événement.', 'Racontent, complètent la frise, posent leurs questions'],
      ['Le conte', '3 min', 'Montre l\'affiche « Le parcours du héros » de mardi : « Rappelez-vous les trois étapes du caneton. »', 'Redisent les trois étapes'],
      ['Temps 1 · avant lecture', '5 min', 'Montre le titre du chapitre : « Vilain petit canard ». « Qui pourrait être le vilain petit canard de Lucy Lost ? Pourquoi ? » Note les hypothèses sans les juger (activités avant lecture du dossier).', 'Proposent, justifient par ce qu\'ils savent du roman et du conte'],
      ['Temps 2 · lecture', '18 min', 'Lecture jusqu\'à l\'arrêt choisi dans le dossier. Table d\'appui : lecture magistrale ou audio, texte ● sous les yeux, ouverte à tous ; l\'élève choisit sa version.', 'Lisent leur version'],
      ['Prédiction', '7 min', '« Que va-t-il se passer ? Sur quel indice t\'appuies-tu ? » Trois prédictions lues ; on les garde pour demain (fin du chapitre, temps 3, débat « Qui est le vilain petit canard ? »).', 'Écrivent une prédiction et son indice, lisent, comparent'],
      ['Chasse au mot', '2 min', chasse('Jeudi') + ' Dans le chapitre 25.', 'Cherchent, notent le mot, la page et leurs critères'],
    ],
    diff: [['N1', 'texte ● ou audio ; fiche « Ma prédiction » : choisir entre deux débuts de phrase ; prédiction dite à l\'adulte'], ['N3', 'texte ●●● ; « Le titre parle-t-il d\'un seul personnage ? Lequel aurait le plus de raisons de se sentir rejeté ? »']],
    corrige: ['Rappel et réponses aux activités avant lecture : version enseignant des fichiers 21 à 25_Lucy-Lost_chapitre.docx (non reproduite ici : texte protégé, hors du dépôt).', 'Prédictions : toutes acceptées si elles s\'appuient sur un indice ; on ne confirme rien avant demain.', 'Chasse au mot : relevés en attente (à valider dans le chapitre 25, texte non disponible ici) ; tout nom où l\'on entend [ɑ̃] écrit en ou em convient s\'il est justifié (CM2 : avec un adjectif dans le même GN).'],
    note: 'Vigilance (dossier) : la disparition de Billy et la peur qu\'il soit noyé, laisser la question ouverte, sans anticiper ; la lecture maladroite de Jim, dire que lire « pas très bien » n\'empêche pas de transmettre une histoire ; les noms sur les dessins (« maman ») rappellent le deuil de Lucy, rester attentif. Bilan du 14 décembre : ne pas tasser ; si le rappel déborde, la lecture s\'arrête plus tôt et l\'arrêt est repris demain. Vendredi : temps 3 et débat ; temps 4 à 6 le lundi 4 janvier.',
  },
  {
    h: '13h30-13h40', dom: 'Lecture', titre: 'fluence sur un passage des chapitres 21 à 25',
    comp: 'Lire avec fluidité (vitesse, précision, expressivité) un texte déjà compris',
    obj: 'Améliorer sa vitesse, sa précision et son phrasé sur un passage déjà compris (début du chapitre 25, lu ce matin, ou passage des chapitres 21 à 24).',
    crit: ['score de la meilleure des deux lectures reporté sur le graphique', 'repères : 110 mots par minute en CM1, 120 en CM2', 'les pauses suivent la ponctuation'],
    mat: 'Passage choisi dans le texte adapté de chaque niveau (●, ●●, ●●●), environ 150 mots, mots comptés dans la marge ; chronomètres ; graphique de fluence',
    ref: 'Lectures répétées en binômes (Cnesco 2016 ; Giasson) ; cadrage : 10 min de fluence les semaines de lecture en classe',
    fiche: 'Pas de fiche : passage du texte adapté (dossier de Pierre) et graphique de fluence de la classe',
    coop: 'Binômes mêlant les niveaux de lecture : l\'un lit, l\'autre compte les mots justes et donne un conseil',
    phases: [
      ['Lecture modèle', '2 min', 'Lit le passage ; fait placer au crayon / aux pauses courtes, // aux pauses longues.', 'Écoutent, annotent'],
      ['Fluence', '7 min', 'Deux lectures d\'une minute par élève, un conseil du binôme entre les deux. Écoute deux lecteurs fragiles (version ●).', 'Lisent, comptent, reportent le meilleur score'],
      ['Bilan', '1 min', '« Qui a gagné des mots entre les deux lectures ? »', 'Lèvent la main, reportent'],
    ],
    diff: [['Lecteurs fragiles', 'version ●, passage plus court (environ 80 mots), lecture en écho avant la première minute'], ['Lecteurs à l\'aise', 'version ●●●, viser le phrasé plutôt que la vitesse']],
    corrige: ['Pas de corrigé : passage à choisir dans le dossier.'],
    note: 'En attente : le passage de fluence (texte non disponible ici). Prendre un passage déjà lu, avant l\'arrêt des prédictions ; éviter la fin du chapitre 25, réservée à demain. Créneau de l\'après-midi : la matinée de lecture est prise par le rappel et le pivot.',
  },
  {
    h: '13h40-14h00', dom: 'Orthographe', titre: 'le son [ɑ̃] en, em (fiche 10) : « On remarque », tableau à coller, mémoriser les dix mots (2/2, modèle de la classe)',
    comp: 'Orthographe lexicale : correspondances phonème-graphèmes, régularités de position ; écrire sans erreur les mots fréquents (programmes 2025, Éduscol)',
    obj: 'Formuler à partir des tableaux de mardi les régularités de l\'écriture de [ɑ̃] avec en, em, et leurs exceptions ; coller dans le cahier le tableau complété ; mémoriser les dix mots de la fiche 10 avec une procédure (regarder, épeler, cacher, écrire, vérifier).',
    crit: ['trois régularités formulées avec un exemple chacune (au début, devant m, b, p, à la fin)', 'les deux pièges nommés : -ent muet des verbes, en / em qui ne font pas [ɑ̃]', 'le tableau collé est comparé à son propre tableau ; une erreur corrigée si besoin', 'mémorisation : dix mots écrits sans modèle, vérifiés seul'],
    mat: 'Fiches « Le son [ɑ̃] : en, em » de mardi (tableaux des élèves) ; fiche « On remarque » ; tableau complété à coller (une par élève) ; crayons rouge et bleu ; colle ; ardoises ; affiche des dix mots',
    ref: 'Modèle de Pierre (fiche « son [y] » : texte, soulignement, classement en tableau, codage couleur, « On remarque », tableau à coller) ; démarche inductive (Brissaud et Cogis : observer, classer, formuler, éprouver) ; Catach (graphèmes de position) ; Éduscol (dix mots de la semaine, mémorisation en classe)',
    fiche: 'Tous (« On remarque » ; tableau à coller)',
    coop: 'Binômes de mardi : on relit son tableau ensemble avant de formuler ; on se dicte les mots à deux pour vérifier',
    phases: [
      ['Retour aux tableaux', '3 min', 'Fait ressortir les fiches de mardi. Tranche les désaccords notés au tableau mardi : « Lis le mot à voix haute. Où est le son ? Quelle lettre suit le m ? »', 'Relisent, corrigent au crayon'],
      ['On remarque', '7 min', '« Regardez chaque colonne et vos couleurs. Que remarquez-vous ? » Une phrase par colonne en binômes, puis mise en commun ; écrit au tableau les formulations retenues, avec un exemple chacune ; fait nommer les deux pièges (bleu : ‑ent muet des verbes ; colonne à part).', 'Formulent, complètent la fiche « On remarque »'],
      ['Tableau à coller', '4 min', 'Distribue le tableau complété : « Compare avec le tien : as-tu les mêmes mots dans les mêmes colonnes ? les mêmes couleurs ? » Fait coller dans le cahier, avec « On remarque » au-dessus.', 'Comparent, collent'],
      ['Mémoriser', '6 min', `Les dix mots : ${O6.dixMots.join(', ')} ; CM2 : + ${O6.cm2Plus.join(', ')}. Pour chaque mot : je regarde, je dis les lettres, je cache, j'écris sur l'ardoise, je vérifie. Fait dire pour chaque mot ce qui aide (en / em, la lettre muette, la famille : la dent → le dentiste, le vent → venteux, lentement → lent).`, 'Mémorisent, écrivent, vérifient seuls, puis à deux'],
    ],
    diff: [['Table d\'appui', '« On remarque » à trous avec les exemples sous les yeux ; six premiers mots seulement'], ['CM2', 'chercher un mot qui irait dans deux colonnes et le justifier (ensemble : en- au début et em devant b)']],
    corrige: [
      ...REMARQUE.map(([r, ex], i) => `${i + 1}. ${r.replace(/\*\*/g, '')} : ${ex}.`),
      'Fiche à trous : 1. en ‑, em ‑ ; 2. em ; 3. ‑ent, ‑ment, ‑ence (ou ‑ense) ; 4. ne se prononce pas ; 5. par exemple un ennemi, un examen, une femme (aussi une chienne, bien).',
      ...ORDRE.map(c => `${COL[c]} (${PAT[c]}) : ${colonne(c).join(', ')}.`),
      `Rouge (lettre après em) : ${ALL.filter(([m, c]) => c !== 'X' && /em[mbp]/.test(m)).map(([m]) => m).join(', ')}. Bleu (‑ent muet) : ${MUETS.join(', ')}.`,
      `Dix mots : ${O6.dixMots.join(', ')} ; CM2 : + ${O6.cm2Plus.join(', ')} ; élèves fragiles : les six premiers. Dictée demain 13h30 (8 sur 10 attendus ; CM2 sur 12).`,
    ],
    note: 'Bilan de Pierre (14 décembre) : étapes 4 et 5 du modèle aujourd\'hui, dictée des dix mots vendredi ; le son [ɔ̃] on, om (fiche 11) passe à la rentrée. Le tableau à coller reprend exactement les mots du texte et de la liste de mardi (vérifié par programme). Si le temps manque, la mémorisation se termine demain avant la dictée (5 min), sans tasser.',
  },
  {
    h: '14h00-14h45', dom: 'Sciences', titre: 'les ombres : obtenir une ombre, l\'agrandir ; lancement du carnet de la Lune',
    comp: 'La lumière : sources, objets transparents, translucides et opaques, ombres ; pratiquer des démarches scientifiques (questionner, expérimenter, mesurer, conclure) (programmes 2025 de sciences, cycle 3)',
    obj: 'Obtenir l\'ombre d\'un objet sur un écran, puis la faire grandir ou rapetisser en ne changeant qu\'une chose à la fois (la distance entre la lampe et l\'objet) ; mesurer et conclure ; commencer l\'observation de la Lune sur deux lunaisons.',
    crit: ['la source, l\'objet opaque et l\'ombre sont nommés et placés dans l\'ordre', 'une seule chose change à la fois (l\'écran et l\'objet restent à leur place)', 'trois mesures notées dans le tableau ; la conclusion est appuyée sur les mesures', 'la première page du carnet de la Lune est datée et dessinée ce soir'],
    mat: 'Par groupe : lampe de poche, écran (carton blanc ou drap tendu), figurine ou petit objet opaque, pâte à fixer, règle de 30 cm ou mètre ruban ; salle obscurcie ; fiche « Les ombres » ; carnet de la Lune (une page par soir, du 17 décembre à la mi-février)',
    ref: 'La main à la pâte, « Ombres et lumière » (https://fondation-lamap.org/sites/default/files/sequence_pdf/ombres-et-lumiere.pdf, lien vérifié pour le planning ; conçue pour le CP-CE1, à adapter) ; démarche d\'investigation (cadrage : jeudi, expérimentation et mesures en groupes, comparaison, conclusion)',
    fiche: 'Tous',
    coop: 'Groupes de quatre : un tient la lampe, un place l\'objet, un mesure, un note ; on tourne à chaque mesure',
    phases: [
      ['Rappel', '5 min', 'Lundi : les objets transparents, translucides, opaques. « Lequel fait une ombre bien nette ? » La question du jour : « Comment obtenir l\'ombre de la figurine sur l\'écran ? Comment la rendre plus grande ? »', 'Rappellent, proposent des hypothèses (fiche, question 1)'],
      ['Expérimenter', '20 min', `Laisse obtenir une ombre, puis impose le protocole : écran et figurine fixes ; la lampe à ${DIST.join(' cm, ')} cm de la figurine ; on mesure la hauteur de l'ombre. « Ne change qu'une seule chose à la fois. »`, 'Placent, éclairent, mesurent, notent'],
      ['Comparer', '8 min', 'Compare les tableaux des groupes : les nombres diffèrent, le sens de variation est le même. « Où est l\'ombre par rapport à la lampe ? »', 'Comparent, expliquent les écarts (figurines différentes, mesures)'],
      ['Conclure', '7 min', 'Construit la trace avec la classe.', 'Formulent, copient'],
      ['Carnet de la Lune', '5 min', 'Ce soir, 17 décembre : premier quartier. « Chaque soir, à la même heure si possible, dessine la Lune, note la date, l\'heure et le temps qu\'il fait (nuages : on note « pas vue »). » Le carnet continue pendant les vacances (pleine Lune le 24 décembre).', 'Préparent la première page'],
    ],
    diff: [['Table d\'appui', 'tableau prérempli des distances ; mesure avec un adulte'], ['CM2', 'prévoir avant de mesurer ; schéma de l\'expérience vu de dessus avec deux rayons qui passent au bord de l\'objet']],
    trace: ['Pour obtenir une ombre, il faut une source de lumière et un objet opaque. L\'ombre se forme derrière l\'objet, du côté opposé à la source.', 'Plus l\'objet est proche de la source de lumière, plus son ombre est grande.', 'CM2 : la lumière se propage en ligne droite ; l\'objet opaque l\'arrête : l\'ombre a la forme de son contour.'],
    corrige: ['Hypothèses : réponses personnelles. Mesures : variables selon la figurine ; attendu : la hauteur de l\'ombre diminue quand la lampe s\'éloigne de la figurine (écran fixe).', 'Question 4 : rapprocher la lampe de l\'objet (ou l\'objet de la lampe) ; l\'ombre grandit aussi quand on éloigne l\'écran, mais aujourd\'hui l\'écran reste fixe.', 'Schéma CM2 : lampe, deux rayons droits qui frôlent le haut et le bas de l\'objet, ombre sur l\'écran entre les deux rayons.'],
    note: 'Séance ramenée à 45 min (au lieu de 1 h 15) pour loger la fluence et l\'orthographe lexicale : la comparaison avec l\'ombre du Soleil (cour, ombre du matin et de l\'après-midi) passe à la rentrée. Sécurité : ne pas regarder la lampe de près ; ne jamais regarder le Soleil. Phases de la Lune vérifiées : premier quartier le 17 décembre 2026, pleine Lune le 24 décembre 2026 (pleine-lune.org).',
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
      ['Parcours', '12 min', 'Cinq haies basses, puis cerceaux. Deux passages chronométrés ; entre les deux, un seul conseil du binôme. Chacun note son meilleur temps pour le bilan de demain.', 'Courent, comptent, ajustent'],
    ],
    diff: [['Élèves en difficulté', 'lattes au sol, espacement plus court'], ['Élèves à l\'aise', 'espacement allongé : trois appuis entre les haies']],
    note: 'Bilan et autoévaluation du cycle vendredi. Sol gelé ou mouillé : lattes au sol seulement, ou salle polyvalente.',
  },
  {
    h: '15h00-15h15', dom: 'Réécriture', titre: 'transposer un court texte (démarche Picot) : changer la personne, le temps, le genre ou le nombre et observer ce qui change',
    comp: 'Orthographe grammaticale et étude de la langue : identifier les mots qui changent quand on transforme un texte (verbes, déterminants, pronoms, adjectifs) ; écrire en respectant les accords (programmes 2025)',
    obj: 'Réécrire seul le court texte donné en appliquant la transformation demandée, puis repérer et classer ce qui a changé (verbes et leurs terminaisons ; GN : déterminants, noms, adjectifs ; pronoms) et ce qui s\'entend ou ne s\'entend pas.',
    crit: ['la transformation est appliquée à tout le texte, sans oubli', 'chaque mot changé est souligné et classé (verbe, GN, pronom)', 'les marques qui ne s\'entendent pas (‑s, ‑ent, ‑e) sont écrites'],
    mat: 'Texte support de Pierre (affiche et copie par élève) ; cahier d\'essai ; crayons de couleur ; codes d\'accord de la classe ; tableau du présent ; trace des chaînes d\'accord du GN (mardi)',
    ref: 'Françoise Picot (transposition de textes : « Une démarche d\'observation réfléchie de la langue », la transformation rend visibles les chaînes d\'accord) ; Brissaud et Cogis (ce qui s\'entend, ce qui s\'écrit) ; codes d\'accord de la classe',
    coop: 'Réécriture seul, puis comparaison en binômes : on se met d\'accord sur la liste des mots qui ont changé',
    phases: [
      ['Lecture du texte', '2 min', 'Affiche et lit le texte support. **Texte et transformation : en attente de Pierre.**', 'Lisent, repèrent qui fait l\'action et quand'],
      ['Consigne', '1 min', 'Donne la transformation (par exemple : « Réécris le texte en remplaçant … par … »). Fait dire par un élève ce qui va sans doute changer.', 'Reformulent, prévoient'],
      ['Réécriture', '6 min', 'Circule ; aide à repérer le mot qui commande (le sujet, le nom).', 'Réécrivent seuls'],
      ['Comparaison', '4 min', '« Soulignez tous les mots qui ont changé. Classez-les : verbes, groupes nominaux, pronoms. Lesquels changent à l\'oral ? Lesquels seulement à l\'écrit ? »', 'Comparent en binômes, soulignent, classent'],
      ['Collectif', '2 min', 'Corrige la version juste au tableau ; garde le classement des changements.', 'Corrigent au vert'],
    ],
    diff: [['Table d\'appui', 'texte à trous : seuls les mots qui changent sont à écrire'], ['CM2', 'une seconde transformation sur une phrase du texte (par exemple, singulier → pluriel puis masculin → féminin)']],
    corrige: ['**Texte support et transformation : en attente de Pierre.** Le corrigé (texte transposé) et le classement des changements seront écrits à partir de son texte.', 'Ce que les élèves savent cette semaine : présent (terminé) ; passé composé avec être et avec avoir ; chaînes d\'accord du GN et adjectif (mardi). Le futur est abordé mais pas formalisé (bilan du 14 décembre).'],
    note: 'Règle de Pierre (14 décembre) : chaque jour, une dictée réflexive et une réécriture ; c\'est lui qui donne le support de la réécriture la veille, selon l\'avancée en lecture. Créneau de l\'après-midi aujourd\'hui (matinée prise par le rappel des chapitres 21 à 24 et le pivot).',
  },
  {
    h: '15h15-15h40', dom: 'Anglais', titre: 'Interview a friend : jouer l\'interview en binômes ; notebook (présenter son camarade)',
    comp: 'Parler en interaction orale ; poser des questions simples et y répondre ; écrire un court message à partir d\'un modèle (CECRL A1)',
    obj: 'Poser ses questions de mardi à un camarade et noter ses réponses ; écrire trois phrases (CM2 : quatre, dont un connecteur) pour le présenter, avec his / her, he / she et le s de la 3e personne.',
    crit: ['toutes ses questions posées, avec l\'intonation montante des questions fermées', 'les réponses notées en mots-clés dans la colonne « My friend\'s answers »', 'his / her et he / she choisis selon le camarade ; likes et has got à la 3e personne'],
    mat: 'Fiche « My interview » de mardi (colonne des réponses) ; fiche « My English notebook · week 7 » ; affiche des questions ; flashcards de Noël',
    ref: 'Ellis et Brewster (tâche finale de la période : interview d\'un camarade) ; cadrage du jeudi : pratique guidée en binômes, écrit court (CM1 copie sur modèle, CM2 connecteurs)',
    fiche: 'Tous',
    coop: 'Binômes CM1-CM2 : l\'un pose ses questions, l\'autre répond, puis on échange ; on ne montre pas sa fiche',
    phases: [
      ['Rituel', '2 min', '« What day is it today? What\'s the date? » (Thursday, the seventeenth of December : th !)', 'Répondent'],
      ['Interview', '10 min', 'Rappelle l\'intonation ; lance les binômes. Circule : écoute « Have you got…? Yes, I have. / No, I haven\'t. ».', 'Posent, répondent, notent les réponses'],
      ['Notebook', '11 min', 'Lit le modèle de la fiche ; souligne his / her et le s de likes. CM1 : trois phrases sur le modèle ; CM2 : quatre, avec and ou but.', 'Écrivent, se relisent à deux'],
      ['Clôture', '2 min', 'Annonce demain : chacun présente son camarade à la classe (une phrase ou deux).', 'Écoutent'],
    ],
    diff: [['Table d\'appui', 'phrases à compléter, flashcards sous les yeux'], ['CM2', '⚠ he has got (et non « he have got ») ; comparatif possible : He is taller than me.']],
    corrige: ['Phrases attendues (exemple) : This is my friend Emma. She is ten years old. She likes snow. She has got a brother. (garçon : His name is… He is… He likes… He has got…)', 'CM2 : … She likes snow but she doesn\'t like hot chocolate. She is taller than me.', 'Points de vigilance : his (garçon) / her (fille) ; likes avec s ; doesn\'t like sans s ; has got à la 3e personne.'],
    note: 'Une question sur la famille peut être délicate : la réponse « I don\'t want to answer » est acceptée et n\'est pas écrite dans le notebook. Créneau déplacé de 11h30 à 15h15 (matinée de lecture) et ramené à 25 min.',
  },
  {
    h: '15h40-16h00', dom: 'Éducation musicale', titre: 'chant de fin d\'année : répétition générale ; le canon',
    comp: 'Chanter et interpréter : tenir sa voix dans un chant polyphonique simple ; interpréter un chant avec expressivité (programme d\'éducation musicale, cycle 3)',
    obj: 'Chanter le chant de fin d\'année en entier, par cœur, avec les départs de chaque groupe ; tenir sa voix dans le canon à deux voix.',
    crit: ['le chant est su par cœur (refrain et couplets répartis)', 'les départs sont nets', 'dans le canon, chaque groupe tient sa partie jusqu\'au bout'],
    mat: 'Chant de fin d\'année et canon de la période (partitions et enregistrements de la classe) ; pas de fiche',
    ref: 'Démarche de la classe : écouter, chanter, produire ; écoute critique de sa propre production',
    coop: 'Chaque groupe a un chef de départ (élève) ; les conseils s\'adressent au groupe, jamais à une personne',
    phases: [
      ['Échauffement', '3 min', 'Posture, souffle, sirènes du grave à l\'aigu.', 'S\'échauffent'],
      ['Canon', '6 min', 'Unisson une fois, puis deux voix ; échange des départs.', 'Chantent, tiennent leur voix'],
      ['Chant de fin d\'année', '11 min', 'Répétition générale : enchaînement complet deux fois ; un seul conseil entre les deux (départs, nuances ou articulation).', 'Chantent par cœur'],
    ],
    diff: [['Élèves qui se laissent entraîner', 'près du chef de départ'], ['Élèves à l\'aise', 'chef de départ ou deuxième voix']],
    note: 'Séance ramenée à 20 min ; l\'écoute des timbres (Pierre et le loup, Prokofiev) passe à la rentrée. Paroles et partitions non reproduites ici.',
  },
];

const FICHES = [
  {
    dom: 'Orthographe', niv: 'Tous', titre: 'Le son [ɑ̃] : en, em · On remarque', b: [
      { t: 'p', x: 'Je reprends mon tableau de mardi et mes couleurs. Je complète.' },
      ...TROUS.map((x, i) => ({ t: 'consigne', n: i + 1, x })),
      { t: 'consigne', x: 'Je mémorise les dix mots : je regarde, je dis les lettres, je cache, j\'écris, je vérifie.' },
      { t: 'texte', x: [O6.dixMots.join(' · '), `CM2 : + ${O6.cm2Plus.join(' · ')}`], fill: 'FFF8E7' },
      { t: 'cadre', h: 2600, x: 'Mes essais' },
    ],
  },
  {
    dom: 'Orthographe', niv: 'Tous · à coller', titre: 'Le son [ɑ̃] : en, em · tableau à coller dans le cahier', b: [
      { t: 'texte', x: ['**On remarque :**', ...REMARQUE.map(([r, ex]) => `• ${r} : ${ex}.`)], fill: 'FFF8E7', small: true },
      { t: 'table', head: ORDRE.map(c => COL[c]), w: [2040, 2040, 2040, 2040, 2040], rows: [ORDRE.map(c => PAT[c]), ...TABLEAU] },
      { t: 'p', x: '{r:Rouge} : la lettre qui suit em (toujours m, b ou p). {b:Bleu} : le ‑ent muet des verbes (ils, elles).' },
    ],
  },
  {
    dom: "Production d'écrits", niv: 'Version aménagée', n1: true, titre: 'Ma phrase : « Il tendit la main. »', b: [
      { t: 'texte', x: '**Il tendit la main.**', fill: 'FFF2CC' },
      { t: 'consigne', n: 1, x: 'Je choisis mon sens. Je coche.' },
      { t: 'p', x: ['☐  Il avance sa main pour prendre, donner ou aider à se relever.', '☐  Il propose son aide ou il fait la paix.'] },
      { t: 'consigne', n: 2, x: 'Je choisis un début.' },
      { t: 'p', x: ['☐  Dans la cour, un garçon venait de tomber…', '☐  Depuis la dispute, Léa et Sam ne se parlaient plus…', '☐  J\'invente mon début.'] },
      { t: 'consigne', n: 3, x: 'Des mots pour m\'aider.' },
      { t: 'texte', x: 'avancer · ouvrir · saisir · serrer · aider · relever · hésiter · timidement · se réconcilier · faire la paix · courageux · soulagé · ému', fill: 'FFF8E7' },
      { t: 'consigne', n: 4, x: 'J\'écris : avant, la phrase, ce que fait l\'autre.' },
      { t: 'lignes', n: 6 },
    ],
  },
  {
    dom: 'Géométrie', niv: 'CM1 et CM2', titre: 'La géométrie dans la cour', b: [
      { t: 'consigne', n: 1, x: 'Flash : quelles paires de droites sont perpendiculaires ? Je vérifie avec mon équerre.' },
      { t: 'img', src: IMG('flash_perp_p2s7.png'), w: 396, h: 253 },
      { t: 'p', x: 'Perpendiculaires : ………………………   Pas perpendiculaires : ………………………' },
      { t: 'consigne', n: 2, x: 'Dans la cour, j\'ai tracé un angle droit et deux droites perpendiculaires. J\'ai utilisé : ………………………………… J\'ai contrôlé avec : …………………………………' },
      { t: 'img', src: IMG('corde_noeuds.png'), w: 340, h: 191 },
      { t: 'p', x: 'La corde à 12 nœuds : 3 intervalles, 4 intervalles, 5 intervalles. Où est l\'angle droit ? Je le marque sur le dessin.' },
      { t: 'consigne', n: 3, x: `CM2 : nous avons tracé un rectangle de ${RECT.L} m sur ${RECT.l} m. Diagonale 1 : ……… m   Diagonale 2 : ……… m. Que remarques-tu ?` },
      { t: 'lignes', n: 1 },
      { t: 'consigne', n: 4, x: 'CM2 : sur la feuille et dans la cour, qu\'est-ce qui change ? Qu\'est-ce qui ne change pas ?' },
      { t: 'lignes', n: 2 },
    ],
  },
  {
    dom: 'Lecture', niv: 'CM1 et CM2', titre: 'Lucy Lost, chapitre 25 : ma prédiction', b: [
      { t: 'consigne', n: 1, x: 'Avant de lire : d\'après le titre « Vilain petit canard », qui pourrait être le vilain petit canard de Lucy Lost ? Pourquoi ?' },
      { t: 'lignes', n: 2 },
      { t: 'consigne', n: 2, x: 'À l\'arrêt : que va-t-il se passer ensuite ?' },
      { t: 'lignes', n: 3 },
      { t: 'consigne', n: 3, x: 'L\'indice qui me fait penser cela (page, phrase ou moment du conte) :' },
      { t: 'lignes', n: 2 },
      { t: 'consigne', x: 'Lecteurs ●● et ●●● : ce personnage ressemble-t-il au caneton du conte ? En quoi ?' },
      { t: 'lignes', n: 2 },
    ],
  },
  {
    dom: 'Lecture', niv: 'Version aménagée', n1: true, titre: 'Chapitre 25 : ma prédiction', b: [
      { t: 'consigne', n: 1, x: 'Le vilain petit canard de Lucy Lost, c\'est peut-être :' },
      { t: 'lignes', n: 1 },
      { t: 'consigne', n: 2, x: 'Je choisis un début et je finis la phrase.' },
      { t: 'p', x: ['☐  Je pense que …', '☐  J\'ai peur que …'] },
      { t: 'lignes', n: 2 },
      { t: 'consigne', n: 3, x: 'Mon indice :' },
      { t: 'lignes', n: 1 },
    ],
  },
  {
    dom: 'Sciences', niv: 'Tous', titre: 'Les ombres', b: [
      { t: 'consigne', n: 1, x: 'Comment obtenir l\'ombre de la figurine sur l\'écran ? Comment la rendre plus grande ? Je propose.' },
      { t: 'lignes', n: 2 },
      { t: 'consigne', n: 2, x: 'Je mesure. L\'écran et la figurine ne bougent pas ; seule la lampe change de place.' },
      { t: 'table', head: ['Distance entre la lampe et la figurine', 'Hauteur de l\'ombre sur l\'écran'], w: [5100, 5100], h: 520, center: true, rows: DIST.map(d => [`${d} cm`, '……… cm']) },
      { t: 'consigne', n: 3, x: 'Je dessine l\'expérience : la lampe, la figurine, l\'écran, l\'ombre (CM2 : deux rayons de lumière).' },
      { t: 'cadre', h: 2200 },
      { t: 'consigne', n: 4, x: 'Je conclus : pour avoir une ombre plus grande, je dois …' },
      { t: 'lignes', n: 2 },
    ],
  },
  {
    dom: 'Anglais', niv: 'Tous', titre: 'My English notebook · week 7', b: [
      { t: 'consigne', n: 1, x: 'I interview my friend. I write his or her answers on my sheet « My interview ».' },
      { t: 'consigne', n: 2, x: 'I write about my friend.' },
      { t: 'texte', x: ['**Model (girl)** : This is my friend Emma. She is ten years old. She likes snow. She has got a brother.', '**Model (boy)** : This is my friend Tom. His name is Tom. He is nine years old. He doesn\'t like hot chocolate. He has got a cat.'], fill: 'EAF2FB' },
      { t: 'lignes', n: 4 },
      { t: 'consigne', n: 3, x: 'CM2 : one more sentence with and or but.' },
      { t: 'lignes', n: 2 },
    ],
  },
];

module.exports = {
  jour: 'Jeudi', date: '17 décembre', num: '03',
  lead: 'Journée réajustée d\'après les bilans de Pierre : dictée réflexive et réécriture (Picot) sur ses supports, en attente ; furet de 0,3 et de 0,9 ; « Il tendit la main. » ; jour 2 du problème du jour (à rebours) ; angle droit et perpendiculaires en grand dans la cour ; rappel des chapitres 21 à 24 de Lucy Lost lus à la maison, puis pivot du chapitre 25 (temps 1 et 2, prédictions) ; fluence ; son [ɑ̃] en, em : « On remarque », tableau à coller et mémorisation des dix mots ; les ombres et le carnet de la Lune (premier quartier ce soir) ; interview en anglais ; répétition du chant de fin d\'année. Reportés à la rentrée pour ne pas tasser : EMC (EVAR 1, amitié et respect), écoute de Pierre et le loup, ombre du Soleil.',
  externes: [
    ['Dictée réflexive', 'Phrase du jour : en attente de Pierre (règle du 14 décembre)', 'à fournir'],
    ['Réécriture', 'Texte support et transformation : en attente de Pierre', 'à fournir'],
    ['Lecture', 'Lucy Lost, chapitre 25 : Lucy-Lost/1_Textes_adaptes/25_Lucy-Lost_chapitre.docx (●, ●●, ●●●) et Lucy-Lost/2_Comprehension/25_Lucy-Lost_chapitre.docx (activités avant lecture, arrêt des prédictions, version enseignant) ; audio pour les N1', '● ●● ●●●'],
    ['Lecture', 'Passage de fluence (environ 150 mots, le même dans chaque version) : à choisir dans les textes adaptés des chapitres 21 à 25', 'En attente : texte non disponible ici'],
    ['Lecture', 'Frise des deux histoires (affiche) ; affiche « Le parcours du héros » (mardi) ; fiches « Ma lecture à la maison » rapportées par les élèves', 'affiches de la classe'],
    ['Orthographe', 'Fiches « Le son [ɑ̃] : en, em » de mardi (tableaux des élèves)', 'déjà distribuées'],
    ['Anglais', 'Fiche « My interview » de mardi', 'déjà distribuée'],
    ['Éducation musicale', 'Chant de fin d\'année et canon (partitions, enregistrements)', 'à fournir'],
  ],
  seances: SEANCES,
  fiches: FICHES,
  _verif: { ALL, MUETS, ORDRE, TABLEAU, FURET_CM1, FURET_CM2, FLASH, FIG, RECT, DIAG, DIST, TROUS, REMARQUE },
};
