// Mardi 15 décembre 2026 (P2 S7, S14). Écrit le lundi 14 décembre au soir (tâche planifiée), d'après le planning de la semaine,
// le cadrage validé (rev. 32), plan_P2.md, la semaine modèle p2s3 (structure du mardi : p2s6/mardi.js)
// et SURTOUT le bilan de classe de Pierre du lundi 14 décembre (bilans/2026-12-14_P2S7_lundi.md), qui prime sur le planning :
//  - Lucy Lost : la classe est au ch. 20 ; ch. 21 à 24 lus à la maison pour jeudi 17 ; mardi : conte d'Andersen + lancement de la lecture à la maison ;
//  - maths : la recherche « décimaux en contexte » de lundi est faite aujourd'hui (l'institutionnalisation « un décimal et son unité » passe à la rentrée) ;
//  - problème du jour : les DEUX séries (jour 1, problème 1 de lundi ; jour 1, problème 2 de mardi), telles que générées (graine CJ-P2S7) ;
//  - grammaire : institutionnalisation des chaînes d'accord du GN ET de l'adjectif ; nom, déterminant et sa nature acquis ; pas de complément du nom ;
//  - conjugaison : présent terminé (bilan) ; futur : au plus un rappel oral.
const { verbeDuJour, PARTIR, PHRASES, chasse, carnet } = require('./commun');
const O = require('./ortho');
const LUNDI = require('./lundi');

const PHRASE = PHRASES.Mardi; // « Les pêcheurs sont partis en mer sur leur bateau. » (changée : l'ancienne phrase anticipait le ch. 25)

// ---------- Grammaire : corpus des chapitres déjà lus (1 à 20), relevés de plan_P2.md vérifiés dans le texte ----------
// Sans complément du nom (non travaillé). [GN, chapitre, nature du déterminant, nom noyau, adjectifs, place]
const NAT = { AD: 'article défini', AI: 'article indéfini', DP: 'déterminant possessif', DD: 'déterminant démonstratif' };
const GN = [
  ['une couverture grise', 2, 'AI', 'couverture', ['grise'], 'après'],
  ['des regards noirs', 2, 'AI', 'regards', ['noirs'], 'après'],
  ['le regard vide', 3, 'AD', 'regard', ['vide'], 'après'],
  ['cette étrange petite fille', 3, 'DD', 'fille', ['étrange', 'petite'], 'avant'],
  ['sa triste histoire', 5, 'DP', 'histoire', ['triste'], 'avant'],
  ['sa terrible toux', 5, 'DP', 'toux', ['terrible'], 'avant'],
  ['cette terrible guerre', 6, 'DD', 'guerre', ['terrible'], 'avant'],
  ['une grande demeure', 6, 'AI', 'demeure', ['grande'], 'avant'],
  ['un ciel bleu', 10, 'AI', 'ciel', ['bleu'], 'après'],
  ['la grande marée', 12, 'AD', 'marée', ['grande'], 'avant'],
  ['une nouvelle élève', 13, 'AI', 'élève', ['nouvelle'], 'avant'],
  ['une fumée sombre', 15, 'AI', 'fumée', ['sombre'], 'après'],
  ['les grands navires', 15, 'AD', 'navires', ['grands'], 'avant'],
  ['la vieille dame', 16, 'AD', 'dame', ['vieille'], 'avant'],
  ['un terrible gémissement', 16, 'AI', 'gémissement', ['terrible'], 'avant'],
  ['le grand rocher', 20, 'AD', 'rocher', ['grand'], 'avant'],
];
const EX1 = ['une couverture grise', 'des regards noirs', 'cette étrange petite fille', 'sa triste histoire', 'la grande marée', 'les grands navires', 'un ciel bleu', 'cette terrible guerre'].map(x => GN.find(g => g[0] === x));
// Exercice 2 : phrases de l'enseignant (univers du roman, sans citation). [avant, adjectif au masculin singulier, après, genre, nombre, réponse]
const ACC = [
  ['des vagues', 'froid', '', 'f', 'p', 'froides'],
  ['une mer', 'calme', '', 'f', 's', 'calme'],
  ['les rochers', 'noir', '', 'm', 'p', 'noirs'],
  ['une', 'petit', 'île', 'f', 's', 'petite'],
  ['leurs', 'grand', 'barques', 'f', 'p', 'grandes'],
  ['une plage', 'désert', '', 'f', 's', 'déserte'],
  ['un chien', 'fidèle', '', 'm', 's', 'fidèle'],
  ['des nuits', 'long', '', 'f', 'p', 'longues'],
  ['une', 'vieux', 'maison', 'f', 's', 'vieille'],
  ['des oiseaux', 'gris', '', 'm', 'p', 'gris'],
];
const accTxt = a => a[2] ? `${a[0]} ……………… ${a[2]} (${a[1]})` : `${a[0]} ……………… (${a[1]})`;
const accRep = a => a[2] ? `${a[0]} ${a[5]} ${a[2]}` : `${a[0]} ${a[5]}`;
// Exercice 4 (CM2) : au pluriel
const PLUR = [['cette étrange petite fille', 'ces étranges petites filles'], ['la vieille dame', 'les vieilles dames'], ['sa triste histoire', 'ses tristes histoires'], ['un terrible gémissement', 'de terribles gémissements']];

// ---------- Orthographe [ɔ̃] 2/4 : constats ----------
const OM = O.corpus.filter(m => /om/.test(m));
const MUET = O.corpus.filter(m => /o[nm](s|t|d|g)$/.test(m));
const SONT = [['Les marins ……… partis à l\'aube.', 'sont'], ['Ils ……… un bateau à rames.', 'ont'], ['Lucy range ……… carnet de dessins.', 'son'], ['Les mouettes ……… sur le rocher.', 'sont'], ['Les enfants ……… peur de la tempête.', 'ont'], ['Alfie prête ……… livre à Lucy.', 'son']];
const FAM = [['long', 'longue, longueur, allonger'], ['rond', 'ronde, arrondir'], ['le front', 'la frontière, frontal'], ['le nom', 'nommer, le prénom'], ['le fond', 'profonde, profondeur'], ['le monde', 'mondial']];

// ---------- Conjugaison : bilan du présent, entraînement sur ardoise (formes vérifiées par verif_mardi.py, verbecc) ----------
const ARDOISE = [ // [personne, infinitif, forme attendue (sans le pronom)]
  ['tu', 'venir', 'viens'], ['il', 'dormir', 'dort'], ['nous', 'partir', 'partons'], ['ils', 'paraître', 'paraissent'], ['je', 'répondre', 'réponds'],
  ['vous', 'attendre', 'attendez'], ['elle', 'découvrir', 'découvre'], ['ils', 'venir', 'viennent'], ['tu', 'paraître', 'parais'], ['nous', 'finir', 'finissons'],
];
const PHRASE_CONJ = 'Ce soir, les pêcheurs partent en mer et Lucy les attend sur la plage.';

// ---------- Mathématiques : la recherche de lundi, reprise telle quelle (fiches et corrigés de lundi.js, vérifiés par verif_lundi.py) ----------
const clone = o => JSON.parse(JSON.stringify(o));
const MATHS = clone(LUNDI.seances.find(s => s.dom === 'Mathématiques'));
MATHS.h = '10h50-11h30';
MATHS.titre = 'décimaux en contexte, situation de recherche : au marché de Noël (une mesure, plusieurs écritures), reportée de lundi';
MATHS.phases = MATHS.phases.map(p => {
  if (p[0] === 'Rappels') return ['Rappels', '8 min', 'Correction collective de l\'évaluation du problème du jour du vendredi 11 décembre (au centre équestre, durées), si elle n\'a pas été faite lundi : deux procédures comparées pour ★★★, 5 min (sinon, allonger la mise en commun). Rappel de l\'acquis (3 min), sur lequel la recherche s\'appuie : 1,35 décomposé dans le tableau de numération (1 unité, 3 dixièmes, 5 centièmes ; 1,35 = 1 + 3/10 + 5/100 = 135/100) et comparé à 1,5 sur la droite graduée.', 'Comparent leur procédure ; décomposent, placent'];
  if (p[0] === 'Mise en commun') return [p[0], p[1], p[2].replace('Institutionnalisation demain (un décimal et son unité).', 'Pas de trace aujourd\'hui : l\'institutionnalisation « un décimal et son unité » est faite à la rentrée (lundi 4 janvier) ; garder les affiches des binômes.'), p[3]];
  return p;
});
MATHS.note = MATHS.note + ' Séance prévue lundi 14 décembre, non faite (bilan de Pierre) : reprise ici sans changement, en s\'appuyant sur ce qui est acquis (passer d\'une fraction décimale à l\'écriture décimale, décomposer, comparer, encadrer, placer sur une droite graduée). Le flash géométrie des rappels de lundi (perpendiculaires) passe jeudi, en ouverture de la séance dans la cour.';
MATHS.corrige = MATHS.corrige.map((c, i) => i === 0 ? c.replace(' Flash : selon les droites projetées.', ' Rappel : 1,35 = 1 + 3/10 + 5/100 = 135/100 ; 1,35 < 1,5 (3 dixièmes < 5 dixièmes).') : c);
const FICHES_MATHS = clone(LUNDI.fiches.filter(f => f.dom === 'Mathématiques'));

// ---------- Orthographe : son [ɑ̃] en, em (fiche 10, P2 S6), 1/2, sur le MODÈLE DE PIERRE (ortho_son_y.docx, 14 décembre) ----------
// Demande de Pierre (lundi 14 décembre, 18 h) : le son n'a été travaillé ni en P2 S6 (Pierre malade, la remplaçante ne l'a pas fait)
// ni lundi 14 ; on repart sur le son « en » (fiche 10), [ɔ̃] on, om (fiche 11) est décalé.
// Modèle de Pierre pour l'orthographe lexicale : 1) un court texte, souligner les mots où l'on entend le son ;
// 2) classer les mots du texte et une liste de mots dans un tableau selon leur orthographe (une colonne par graphie / position, une colonne des mots à part) ;
// 3) un codage couleur qui fait voir une régularité ; 4) « On remarque » (régularités et exceptions) ; 5) le tableau complété à coller dans le cahier.
// Mardi : étapes 1 à 3 ; jeudi : étapes 4 et 5 (préparation de jeudi). Textes et listes : mots des fiches 10 (p2s6/ortho.js), aucun texte d'auteur.
const O6 = require('../p2s6/ortho');
const TEXTE_EN = 'Pendant les vacances, le vent soufflait souvent sur l\'île. Un matin de décembre, les enfants entendirent une tempête arriver. Ils rentrèrent lentement les bateaux et emportèrent les filets dans la grande maison. Ensemble, ils attendirent en silence que le temps se calme.';
// [mot tel qu'écrit, colonne] ; colonnes : D = en, em au début ; M = en au milieu ; F = en à la fin (-ent, -ment, -ence, -ense) ; E = em devant m, b, p ; X = à part
// Mots du texte où l'on entend [ɑ̃] (avec an, am : vacances, grande, soulignés mais non classés : déjà vus en fiche 9)
const MOTS_TEXTE = [['pendant', 'M'], ['le vent', 'F'], ['souvent', 'F'], ['décembre', 'E'], ['les enfants', 'D'], ['ils entendirent', 'D'], ['une tempête', 'E'],
  ['ils rentrèrent', 'M'], ['lentement', 'F'], ['ils emportèrent', 'E'], ['ensemble', 'D'], ['ils attendirent', 'M'], ['en (en silence)', 'D'], ['le silence', 'F'], ['le temps', 'E']];
const AN_TEXTE = ['les vacances', 'la grande maison', 'pendant (dant)', 'les enfants (fants)'];
const LISTE = [['entrer', 'D'], ['enlever', 'D'], ['encore', 'D'], ['enfin', 'D'], ['emmener', 'E'], ['embrasser', 'E'], ["l'empereur", 'E'], ['un emploi', 'E'],
  ['la dent', 'F'], ['cent', 'F'], ['un parent', 'F'], ['doucement', 'F'], ['un moment', 'F'], ['un vêtement', 'F'], ['la patience', 'F'], ['la défense', 'F'],
  ['trembler', 'E'], ['un membre', 'E'], ['septembre', 'E'], ['la température', 'E'], ['vendredi', 'M'], ['la cendre', 'M'], ['un serpent', 'F'], ['il pense', 'F'], ['le genre', 'M'], ['l\'argent', 'F'],
  ['un ennemi', 'X'], ['une chienne', 'X'], ['un examen', 'X'], ['une femme', 'X'], ['bien', 'X'], ['ils tremblent', 'E']];
const COL = { D: 'en, em au début', M: 'en au milieu', F: 'en à la fin', E: 'em (+ m, b, p)', X: 'à part' };
const PAT = { D: 'en‑ ‑ ‑ / em‑ ‑ ‑', M: '‑ ‑ en ‑ ‑', F: '‑ ‑ ‑ ent / ment / ence', E: 'em + m, b, p', X: 'on n\'entend pas [ɑ̃] en en / em' };
const ORDRE = ['D', 'M', 'F', 'E', 'X'];
const ALL = [...MOTS_TEXTE, ...LISTE];
const colonne = c => ALL.filter(m => m[1] === c).map(m => m[0]);
const MUETS = ['ils rentrèrent', 'ils emportèrent', 'ils entendirent', 'ils attendirent', 'ils tremblent']; // -ent final muet (verbes conjugués)
const ORTHO = {
  h: '13h30-13h50', dom: 'Orthographe', titre: 'le son [ɑ̃] en, em (fiche 10, non faite la semaine dernière) : souligner, classer, coder (1/2, modèle de la classe)',
  comp: 'Orthographe lexicale : correspondances phonème-graphèmes, régularités de position ; écrire sans erreur les mots fréquents (programmes 2025, Éduscol)',
  obj: 'Repérer à l\'oral et à l\'écrit les mots où l\'on entend [ɑ̃] dans un texte ; classer les mots écrits en / em selon la graphie et la place du son ; faire voir par la couleur la lettre qui suit em et le -ent muet des verbes ; copier les dix mots de la semaine.',
  crit: ['tous les mots en [ɑ̃] du texte soulignés (CM1 : 12 sur 15)', 'chaque mot rangé dans une colonne justifiable', 'la lettre après em entourée en rouge (m, b ou p)', 'les -ent muets soulignés en bleu', 'copie flash : dix mots justes'],
  mat: 'Fiche « Le son [ɑ̃] : en, em » (texte, liste, tableau, une par élève) ; crayons rouge et bleu ; répertoire orthographique ; affiche des dix mots (cachée, puis montrée 10 s) ; trace de la fiche 9 (an, am)',
  ref: 'Modèle de Pierre (fiche « son [y] » : texte, soulignement, classement en tableau, codage couleur, « on remarque », tableau à coller) ; démarche inductive (Brissaud et Cogis : observer, classer, formuler, éprouver) ; Catach (graphèmes de position) ; cadrage : orthographe le mardi 13h30-13h50',
  fiche: 'Tous',
  coop: 'Binômes hétérogènes : on se met d\'accord sur la colonne avant d\'écrire ; un désaccord est noté au crayon et gardé pour la mise en commun',
  phases: [
    ['Le texte', '4 min', 'Lit le texte à voix haute, deux fois. « Souligne tous les mots dans lesquels tu entends le son [ɑ̃]. » Ne dit pas comment il s\'écrit.', 'Écoutent, relisent, soulignent'],
    ['Classer', '9 min', '« Avec les mots du texte écrits en ou em et les mots de la liste, complétez le tableau selon leur orthographe. » Relances : « Où est le son dans le mot ? » « Qu\'est-ce qui vient juste après le m ? » « Lis le mot à voix haute : entends-tu vraiment [ɑ̃] ? »', 'Classent en binômes, notent les désaccords'],
    ['Coder en couleur', '3 min', '« Entourez en rouge la lettre qui suit em. Soulignez en bleu les mots qui finissent par -ent sans qu\'on entende [ɑ̃]. »', 'Entourent, soulignent'],
    ['Premier partage', '2 min', 'Deux binômes lisent une colonne ; l\'enseignant note les désaccords au tableau sans trancher. Les fiches sont gardées pour jeudi (« On remarque » et tableau à coller).', 'Lisent, comparent'],
    ['Copie flash', '2 min', 'Montre les dix mots 10 secondes, mot par mot, puis les cache : ' + O6.dixMots.join(', ') + ' ; CM2 : + ' + O6.cm2Plus.join(', ') + '.', 'Regardent, épellent dans leur tête, écrivent'],
  ],
  diff: [['Table d\'appui', 'texte lu par l\'enseignant ; liste réduite aux 16 premiers mots ; colonnes « au début » et « em » seulement, puis le reste en mise en commun'], ['CM2', 'trouver les mots qui pourraient aller dans deux colonnes (ensemble, lentement, entendirent) et dire pourquoi']],
  corrige: [
    'Mots du texte où l\'on entend [ɑ̃] écrit en, em : ' + MOTS_TEXTE.map(m => m[0]).join(', ') + ' ; et, écrits an (fiche 9) : vacances, grande, et la 2e syllabe de pendant et d\'enfants.',
    ...ORDRE.map(c => `${COL[c]} (${PAT[c]}) : ${colonne(c).join(', ')}.`),
    'Rouge (lettre après em) : ' + colonne('E').map(m => m.replace(/^(le |la |un |une |l'|ils )/, '')).join(', ') + ' → toujours m, b ou p.',
    'Bleu (-ent muet) : ' + MUETS.join(', ') + ' : verbes conjugués avec ils ; comparer avec le vent, souvent, la dent, où -ent se prononce [ɑ̃].',
    'À part : un ennemi, une chienne (en se lit [ɛ]) ; un examen, bien ([ɛ̃]) ; une femme (em se lit [a]). ils tremblent va bien dans la colonne em (trem-), mais son -ent final est muet : bleu.',
    'Deux colonnes possibles (CM2) : ensemble (en- au début, em devant b), lentement (en au milieu, -ment à la fin), ils entendirent (en- au début, en au milieu) : on accepte les deux si l\'élève justifie.',
    'Dix mots : ' + O6.dixMots.join(', ') + ' ; CM2 : + ' + O6.cm2Plus.join(', ') + ' ; élèves fragiles : les six premiers.',
    'Pour jeudi, « On remarque » attendu : au début du mot, on écrit souvent en- ou em- (entrer, emporter) ; devant m, b, p, on écrit em (emmener, trembler, le temps) ; à la fin des noms et des mots invariables, -ent, -ment, -ence, -ense (le vent, souvent, lentement, le silence) ; ⚠ -ent à la fin d\'un verbe avec ils / elles ne se prononce pas (ils tremblent) ; ⚠ en, em ne font pas toujours [ɑ̃] : ennemi, examen, femme.',
  ],
  note: 'Séance construite sur le modèle de Pierre (fiche « son [y] », 14 décembre) : texte, soulignement, classement en tableau, codage couleur ; jeudi : « On remarque » et tableau complété à coller dans le cahier. Le texte est écrit pour la classe (mer, île, tempête), sans emprunt au roman. Le son [ɔ̃] on, om (fiche 11) est décalé à la rentrée. Piège principal : -ent de « vent » (on l\'entend) / « ils tremblent » (muet).',
};
const FICHES_ORTHO = [{
  dom: 'Orthographe', niv: 'Tous', titre: 'Le son [ɑ̃] : en, em', b: [
    { t: 'consigne', n: 1, x: 'Souligne dans le texte tous les mots dans lesquels tu entends le son [ɑ̃].' },
    { t: 'texte', x: TEXTE_EN },
    { t: 'consigne', n: 2, x: 'Avec les mots du texte écrits en ou em et les mots suivants, complète le tableau selon leur orthographe.' },
    { t: 'texte', x: LISTE.map(m => m[0]).join(', ') + '.', small: true, fill: 'FFF8E7' },
    { t: 'pose', x: ORDRE.map(c => `${COL[c]} : ${PAT[c]}`), h: 6400 },
    { t: 'consigne', n: 3, x: 'Entoure en rouge la lettre qui suit em. Souligne en bleu les mots qui finissent par -ent sans qu\'on entende [ɑ̃].' },
  ],
}];

module.exports = {
  jour: 'Mardi', date: '15 décembre', num: '02',
  fichierProbleme: 'Mardi_deux_series.docx',
  lead: 'Journée réajustée d\'après le bilan de lundi : verbe partir et participe passé avec être (« sont partis ») en dictée réflexive, série des tables de 3 et 9, institutionnalisation des chaînes d\'accord du GN et de l\'adjectif (trace écrite), les DEUX séries du problème du jour (monnaie rendue à 9h55, durées à 10h30), la recherche « au marché de Noël » reportée de lundi, lecture offerte du « Vilain petit canard » d\'Andersen et lancement de la lecture à la maison des chapitres 21 à 24 de Lucy Lost pour jeudi, grand corpus du son [ɑ̃] en, em (son de la semaine dernière, non fait), fin du cycle de lutte, questions de l\'interview en anglais, frottages, bilan du présent sur ardoise.',
  externes: [
    ['Lecture', '« Le vilain petit canard » (Andersen, traduction de David Soldi, 1876, domaine public) : https://fr.wikisource.org/wiki/Contes_d%E2%80%99Andersen/Le_Vilain_Petit_Canard', 'à imprimer'],
    ['Lecture', 'Lucy Lost, chapitres 21 à 24 à emporter à la maison : textes adaptés Lucy-Lost/1_Textes_adaptes/21 à 24_Lucy-Lost_chapitre.docx (●, ●●, ●●●, selon le niveau de chaque élève) et audio pour les N1 (par le moyen habituel de la classe)', '● ●● ●●●'],
    ['Lecture', 'Lucy Lost, chapitre 20 (livre ou textes adaptés 20_Lucy-Lost_chapitre.docx) pour la chasse au mot', '● ●● ●●●'],
  ],
  seances: [
    verbeDuJour(PARTIR, PHRASE,
      'Fait lire « sont partis » : passé composé, être laisse passer l\'accord avec le sujet « les pêcheurs » (masculin pluriel : -s). Présent, colonne -s, -s, -t : je pars, tu pars, il part ; nous partons (pas de -iss-, contrairement à finir). Passé simple, colonne i : il partit. Futur : rappel oral seulement (« partir + -ai : je partirai »), sans trace ; il sera institutionnalisé à la rentrée.'),
    {
      h: '8h40-8h55', dom: 'Dictée réflexive', titre: 'participe passé avec être : « sont partis » ; sont / ont / son',
      comp: 'Orthographe grammaticale : accord du participe passé employé avec être, accord sujet-verbe, homophones grammaticaux (Brissaud et Cogis)',
      obj: 'Expliquer pourquoi « partis » prend un s (auxiliaire être, sujet masculin pluriel) ; distinguer « sont » (être) de « son » (déterminant) et de « ont » (avoir) ; écrire « leur bateau » sans s (un seul bateau).',
      crit: ['partis : -s justifié par le sujet « les pêcheurs » et l\'auxiliaire être', 'sont : on peut dire « étaient » ; son : on peut dire « mon »', 'leur sans s devant un nom singulier ; pêcheurs avec ê et -s'],
      mat: 'Cahier d\'essai ; affiche « avoir bloque, être laisse passer » ; codes d\'accord de la classe (flèches) ; pas de fiche',
      ref: 'Brissaud et Cogis (dictée réflexive, négociation graphique) ; Cogis (le participe passé avec être s\'accorde comme un adjectif) ; lien avec la grammaire de 9h10 (chaînes d\'accord)',
      coop: 'Négociation à égalité en binômes, puis confrontation collective des variantes',
      phases: [
        ['Dictée', '3 min', `Dicte : « ${PHRASE} »`, 'Écrivent seuls'],
        ['Binômes', '4 min', '« Comparez, entourez ce qui diffère, mettez-vous d\'accord et préparez une justification. »', 'Discutent, justifient'],
        ['Collectif', '8 min', 'Écrit les variantes sans juger. Fait entourer l\'auxiliaire : sont (être). « Qui est parti ? » les pêcheurs : masculin pluriel, flèche du sujet vers partis. Test : « La pêcheuse est partie », « Le pêcheur est parti » : le participe change avec le sujet, comme un adjectif. « sont » ou « son » ? On dit « étaient partis » : c\'est le verbe être ; « son » se remplace par « mon » (son bateau, mon bateau). « leur » : un seul bateau, donc leur sans s (leurs bateaux : plusieurs).', 'Entourent, tracent la flèche, remplacent, justifient par l\'affiche'],
      ],
      corrige: [PHRASE, 'Erreurs attendues : « son partis » ou « ont partis » (homophones), « parti » (accord oublié), « partie » ou « parties » (féminin), « partient » (confusion avec le présent), « pécheurs » ou « pêcheur » (accent, pluriel), « leurs bateau » (leur accordé à tort), « la mère » (homophone : on parle de l\'eau, pas de la maman).', 'Pièges : « sont » (t muet) ; [ɑ̃] dans « en » (son repris cet après-midi) ; ê de pêcheur (la pêche).'],
      note: 'Phrase changée ce soir : la phrase prévue (« Oncle Billy est parti en mer sur son bateau. ») aurait annoncé un événement du chapitre 25, alors que la classe est au chapitre 20. La nouvelle phrase garde le verbe du jour et le participe passé avec être ; elle entre aussi dans la dictée bilan de vendredi.',
    },
    { h: '8h55-9h10', dom: 'Calcul mental' },
    {
      h: '9h10-9h55', dom: 'Grammaire', titre: 'le groupe nominal : les chaînes d\'accord (3/3) et l\'adjectif, institutionnalisation et trace écrite',
      comp: 'Identifier les constituants du groupe nominal et les classes de mots (nom, déterminant, adjectif) ; maîtriser les chaînes d\'accord dans le groupe nominal (programmes 2025)',
      obj: 'Formuler et écrire le savoir de la classe : dans le GN, le nom noyau commande ; le déterminant (article défini, article indéfini, déterminant possessif, déterminant démonstratif) et l\'adjectif prennent son genre et son nombre. Institutionnaliser l\'adjectif, déjà explicité : ce qu\'il dit du nom, sa place (avant ou après le nom, parfois plusieurs), son accord ; il peut être supprimé.',
      crit: ['dans 7 GN sur 8, le nom, le déterminant (et sa nature) et l\'adjectif sont identifiés', 'l\'élève dit avec ses mots ce qu\'est un adjectif et le prouve par la suppression', '8 adjectifs sur 10 bien accordés (CM1 : 6 sur 8)', 'CM2 : les quatre GN mis au pluriel sans oubli dans la chaîne'],
      mat: 'Affiche « Nos critères » du 8 décembre ; corpus de 16 GN des chapitres déjà lus (2 à 20) sur affiche et en étiquettes manipulables ; flèches de couleur ; affiche de synthèse à compléter avec la classe ; fiche « Le groupe nominal et l\'adjectif : je retiens » (leçon à coller) ; fiche d\'exercices ; version aménagée',
      ref: 'Démarche de grammaire de la classe (cadrage : 4 mardis, observation, affinement, institutionnalisation, entraînement) ; manipulations (suppression, substitution, changement de nombre) ; Brissaud et Cogis (marques de l\'oral et de l\'écrit) ; Chartrand (grammaire rénovée : le GN, noyau et expansions)',
      fiche: 'Leçon (tous, à coller) ; exercices CM1 et CM2 (ex. 4 pour les CM2) ; version aménagée',
      coop: 'Binômes de même niveau pour le tri ; mise en commun et écriture collective de la trace',
      phases: [
        ['Rappel', '5 min', 'Relit l\'affiche « Nos critères » du 8 décembre : ce qu\'on garde. Rappel de l\'acquis à l\'ardoise : dans « cette terrible guerre », montre le nom, le déterminant et dis sa nature (démonstratif) ; idem avec « sa triste histoire » (possessif), « la grande marée » (article défini), « une fumée sombre » (article indéfini).', 'Montrent, nomment'],
        ['Tri en binômes', '8 min', 'Distribue les étiquettes des 16 GN : « Pour chaque GN, trouvez le nom ; puis classez les GN : l\'adjectif est-il avant ou après le nom ? Combien y en a-t-il ? » Relance : « Enlève l\'adjectif : le GN reste-t-il correct ? Enlève le déterminant : et maintenant ? »', 'Trient, suppriment, comparent'],
        ['Mise en commun', '8 min', 'Tableau à deux colonnes (avant / après le nom). « cette étrange petite fille » : deux adjectifs avant le nom. Suppression : l\'adjectif peut partir, le déterminant non. « Que dit l\'adjectif du nom ? » une couleur (grise, bleu, noirs), une taille (grand, petite), l\'âge (vieille, nouvelle), une impression (triste, terrible, étrange). Changement de nombre et de genre au tableau : une couverture grise → des couvertures grises → un manteau gris : déterminant et adjectif suivent le nom.', 'Justifient par les manipulations'],
        ['Institutionnalisation', '12 min', 'Écrit la trace avec la classe (voir « Trace écrite ») en reprenant les mots des élèves ; distribue la leçon à coller et la lit. Fait tracer la chaîne d\'accord sur deux exemples (des regards noirs ; la vieille dame).', 'Formulent, comparent avec la leçon, tracent les chaînes'],
        ['Entraînement', '12 min', 'Exercices 1 et 2 de la fiche (CM2 : + exercice 4) ; prend la table d\'appui (version aménagée). Corrige l\'exercice 1 collectivement à la fin si le temps le permet ; sinon jeudi en rappel.', 'Font les exercices, vérifient avec la leçon'],
      ],
      diff: [['Table d\'appui', 'version aménagée (Verdana 14) : 5 GN, nom et adjectif déjà en gras, accords avec la forme du masculin et du féminin proposées'], ['CM1', 'exercices 1 et 2 (items 1 à 8), 3'], ['CM2', 'exercice 2 en entier (vieille, gris), exercice 4 : mettre au pluriel toute la chaîne'], ['Pour aller plus loin', 'trouver deux adjectifs qui changent de sens selon leur place (un grand homme / un homme grand), à l\'oral']],
      trace: [
        'Le groupe nominal (GN). Le nom est le mot principal du groupe nominal : c\'est le nom noyau. Il est précédé d\'un déterminant : article défini (le, la, l\', les), article indéfini (un, une, des), déterminant possessif (mon, ton, son, ma, ta, sa, mes, tes, ses, notre, votre, leur, nos, vos, leurs) ou déterminant démonstratif (ce, cet, cette, ces).',
        'L\'adjectif. L\'adjectif précise le nom : il dit comment est ce que le nom désigne (sa couleur, sa taille, son âge, une qualité, une impression). On peut le supprimer : le GN reste correct (une couverture grise → une couverture). Il se place avant le nom (une grande demeure) ou après le nom (un ciel bleu) ; il peut y en avoir plusieurs (cette étrange petite fille).',
        'La chaîne d\'accord. Le nom commande : il donne son genre (masculin ou féminin) et son nombre (singulier ou pluriel) au déterminant et à l\'adjectif. Au féminin, l\'adjectif prend souvent un e (gris → grise), sauf s\'il se termine déjà par e (sombre, terrible) ; certains changent davantage (vieux → vieille). Au pluriel, il prend souvent un s (noir → noirs), sauf s\'il se termine déjà par s ou x (gris, vieux). À l\'oral, on n\'entend souvent pas ces marques : à l\'écrit, on marque toute la chaîne. Exemple : des regards noirs.',
      ],
      corrige: [
        'Ex. 1 : ' + EX1.map(g => `${g[0]} : déterminant « ${g[0].split(' ')[0]} » (${NAT[g[2]]}), nom « ${g[3]} », adjectif(s) ${g[4].map(a => `« ${a} »`).join(' et ')} (${g[5]} le nom)`).join(' ; ') + '.',
        'Ex. 2 : ' + ACC.map((a, i) => `${i + 1}) ${accRep(a)}`).join(' ; ') + ' (CM1 : 1 à 8).',
        'Ex. 3 : réponses libres ; vérifier l\'accord (par exemple un petit bateau rouge, des mouettes blanches, la vieille lampe, ses bottes noires).',
        'Ex. 4 (CM2) : ' + PLUR.map(p => `${p[0]} → ${p[1]}`).join(' ; ') + ' (« des terribles gémissements » est accepté : devant un adjectif, « des » devient « de » à l\'écrit soigné).',
        'Corpus (16 GN, chapitres 2 à 20) : ' + GN.map(g => `${g[0]} (${g[1]})`).join(' ; ') + '.',
      ],
      note: 'Corpus : GN des chapitres 2 à 20 (lucy-lost/plan_P2.md, relevés vérifiés dans le texte), courts relevés seulement. Les GN du chapitre 21 prévus au planning sont écartés : la classe ne l\'a pas encore lu. Aucun complément du nom dans le corpus (non travaillé, bilan du 14 décembre) ; les phrases de l\'exercice 2 sont de l\'enseignant. Entraînement et réinvestissement (4e mardi) à la rentrée.',
    },
    {
      h: '9h55-10h15', dom: 'Problème du jour', serie: 'Lundi', prefixe: 'série 1 (prévue lundi, jour 1, problème 1 : monnaie rendue, les colis de Noël) · ',
      note: 'Bilan du 14 décembre : à la demande de Pierre, les deux séries sont faites aujourd\'hui, telles que générées. Dans le fichier du jour, chaque niveau a le problème 1 (cette série) et le problème 2 (série 2, 10h30) : distribuer la page entière et faire cacher le problème 2 (les ★ ont les deux sur la même page). Correction collective en fin de séance.',
    },
    {
      h: '10h30-10h50', dom: 'Problème du jour', serie: 'Mardi', prefixe: 'série 2 (jour 1, problème 2 : durées, le spectacle de Noël) · ',
      note: 'Même fichier que la série 1 (problème 2 de chaque niveau). Horloge à aiguilles et ligne du temps à disposition. Jeudi : jour 2 (problèmes « à rebours »), inchangé.',
    },
    MATHS,
    {
      h: '11h30-12h00', dom: 'Lecture', titre: 'lecture offerte : « Le vilain petit canard » d\'Andersen, le parcours du héros ; lancement de la lecture à la maison des chapitres 21 à 24 de Lucy Lost',
      comp: 'Écouter un texte lu et le comprendre ; mettre en relation des textes (lecture en réseau) ; lire de façon autonome un texte adapté à son niveau (programmes 2025) ; focus de la période : états mentaux des personnages',
      obj: 'Écouter le conte d\'Andersen et dégager le parcours du héros en trois étapes (rejeté parce que différent ; seul et éprouvé ; il se découvre cygne et il est accueilli) ; savoir ce qu\'on lit à la maison d\'ici jeudi (chapitres 21 à 24) et comment s\'en souvenir.',
      crit: ['le parcours du caneton est redit en trois étapes, dans l\'ordre', 'l\'élève dit pourquoi le caneton est rejeté (il est différent) et ce qu\'il découvre à la fin', 'chacun repart avec son texte adapté (et l\'audio pour les N1), son support et la consigne'],
      mat: 'Texte du conte (Wikisource, traduction Soldi), préparé en version raccourcie ; affiche « Le parcours du héros » (trois cases) ; textes adaptés des chapitres 21 à 24 (●, ●●, ●●●) par élève ; audio pour les N1 ; fiche « Ma lecture à la maison » (et sa version aménagée) ; carnet de chasse de la semaine ; chapitre 20 pour la chasse',
      ref: 'Tauveron (lecture en réseau, intertextualité) ; Giasson (structure du récit, liens entre les textes) ; Goigoux et Cèbe (états mentaux ; lecture à voix haute de l\'enseignant pour comprendre) ; dossier Lucy Lost de la classe (ch. 25 : « prévoir une lecture préalable du conte d\'Andersen »)',
      fiche: 'Ma lecture à la maison (tous ; version aménagée pour les N1) ; carnet de chasse',
      coop: 'Écoute collective ; rappel en binômes ; consignes de la lecture à la maison reformulées par deux élèves',
      phases: [
        ['Lecture offerte', '14 min', 'Lit le conte, raccourci, en deux parties : la basse-cour (la naissance, les moqueries, la mère qui finit par souhaiter qu\'il soit loin) ; la fuite, l\'hiver, puis le printemps et les cygnes. S\'arrête après la première partie : « Comment se sent le caneton ? Pourquoi les autres le rejettent-ils ? »', 'Écoutent, répondent'],
        ['Le parcours du héros', '6 min', 'Remplit l\'affiche avec la classe : 1. rejeté parce qu\'il est différent ; 2. seul, il traverse des épreuves (la fuite, l\'hiver) ; 3. il se découvre cygne et il est accueilli. « Le caneton a-t-il changé, ou est-ce le regard des autres qui change ? » On garde l\'affiche pour jeudi (chapitre 25).', 'Redisent en trois étapes, débattent brièvement'],
        ['Lecture à la maison', '8 min', 'Distribue les textes adaptés des chapitres 21 à 24 (chacun sa version) et la fiche « Ma lecture à la maison » ; indique l\'audio aux N1. Lit la consigne : mardi soir, chapitres 21 et 22 ; mercredi, chapitres 23 et 24 ; après chaque chapitre, une ligne du tableau ; jeudi, on raconte ensemble avec la frise des deux histoires. Deux élèves reformulent.', 'Rangent leur texte, reformulent la consigne'],
        ['Chasse au mot', '2 min', chasse('Mardi') + ' Dans le chapitre 20 (déjà lu en classe). Le carnet de chasse est distribué aujourd\'hui.', 'Cherchent, notent le mot, la page et leurs critères'],
      ],
      diff: [['N1', 'texte ● et audio ; support aménagé (Verdana 14 : un mot ou un dessin par chapitre) ; un adulte ou un camarade peut lire avec eux le soir'], ['N3', 'texte ●●● ; sur le support, la question « Qu\'est-ce qui rapproche ce chapitre du conte ? »']],
      corrige: [
        'Le conte : un caneton plus grand et plus gris que les autres est rejeté par la basse-cour et même par sa famille ; il s\'enfuit et passe un hiver très dur ; au printemps, il se voit dans l\'eau : il est devenu un cygne, accueilli par les autres cygnes.',
        'Parcours du héros : rejeté parce que différent → seul, éprouvé → reconnu pour ce qu\'il est. Il n\'a pas changé de nature : il était un cygne depuis le début ; c\'est le regard des autres (et le sien) qui change.',
        'Support de la lecture à la maison : réponses personnelles, vérifiées jeudi pendant le rappel (version enseignant des fichiers 21 à 24_Lucy-Lost_chapitre.docx : non reproduite ici, texte protégé).',
        'Chasse au mot : relevés en attente (à valider dans le chapitre 20, texte non disponible ici) ; accepter tout mot juste dont l\'élève justifie le choix par des critères.',
      ],
      note: 'Bilan du 14 décembre : la classe est au chapitre 20 ; pas de nouveau chapitre en classe aujourd\'hui. Les chapitres 21 à 24 sont lus à la maison pour jeudi 17 (rappel collectif et frise, puis chapitre 25 temps 1-2). Le conte d\'Andersen montre la moquerie et l\'exclusion : lien possible avec l\'EVAR de jeudi (amitié et respect). Le passage de la chasse (oiseaux tués) peut être raccourci. Ne pas faire le lien avec un personnage de Lucy Lost aujourd\'hui : c\'est l\'objet du temps 1 du chapitre 25, jeudi. Si un élève ne peut pas lire à la maison (pas d\'adulte, pas d\'appareil pour l\'audio), lui proposer un temps de lecture jeudi matin à l\'accueil ou à la récréation de mardi après-midi.',
    },
    ORTHO,
    {
      h: '13h50-14h40', dom: 'EPS', titre: 'parcours ; lutte : rencontres par équipes de fin de cycle et retour sur le bilan',
      comp: 'Conduire et maîtriser un affrontement individuel ; respecter les règles de sécurité ; assumer les rôles sociaux (programme d\'EPS cycle 3) ; malle USEP des jeux d\'opposition',
      obj: 'Réinvestir ce qui a été appris dans le cycle lors de rencontres par équipes (retourner, immobiliser, arbitrer) ; relire sa fiche bilan du 8 décembre et dire un progrès et un point à travailler.',
      crit: ['aucune action dangereuse ; on lâche au « Stop ! »', 'l\'arbitre annonce les points justes', 'chacun dit un progrès et un point à travailler'],
      mat: 'Salle polyvalente ; tapis ; chasubles ; chronomètres ; fiches « Lutte : mon bilan » du 8 décembre ; carte de l\'arbitre ; pas de fiche',
      ref: 'Malle USEP des jeux d\'opposition ; progression de la classe (fin de la séquence de lutte) ; cadrage : EPS le mardi 13h50-15h00 en salle polyvalente, parcours inclus',
      coop: 'Équipes de quatre de gabarits proches ; chaque élève lutte, arbitre et observe',
      phases: [
        ['Parcours', '8 min', 'Parcours dans la salle : temps de tour cible, signal toutes les 30 secondes.', 'Courent'],
        ['Échauffement', '7 min', 'Jeux de déséquilibre à deux ; rappel des règles de sécurité et des points.', 'S\'échauffent, rappellent les règles'],
        ['Rencontres par équipes', '25 min', 'Rencontres d\'une minute entre équipes, adversaires de gabarit proche ; les arbitres tournent ; la marque de l\'équipe est la somme des points.', 'Luttent, arbitrent, marquent'],
        ['Retour sur le bilan', '7 min', 'Rend la fiche bilan du 8 décembre : « Qu\'as-tu réussi aujourd\'hui ? Qu\'aimerais-tu encore apprendre ? » Retour au calme, étirements.', 'Relisent, disent un progrès et un point à travailler'],
        ['Rangement', '3 min', 'Rangement des tapis par équipes.', 'Rangent'],
      ],
      diff: [['Élèves réticents', 'lutte à genoux ; commencent comme arbitre'], ['Élèves experts', 'arbitrer deux tapis']],
      note: 'Séance raccourcie à 50 min (au lieu de 70) pour faire place à la deuxième série du problème du jour et à l\'anglais ; elle reste dans le créneau de la salle polyvalente. Si la fiche bilan n\'a pas été remplie le 8 décembre, la remplir à la place des rencontres (25 min). Sécurité : ni cou, ni tête, ni torsion ; on salue avant et après.',
    },
    {
      h: '14h40-15h10', dom: 'Anglais', titre: 'Interview a friend : préparer ses questions (Do you like…? Have you got…? CM2 : comparatifs)',
      comp: 'Parler en interaction orale ; poser des questions simples sur des sujets familiers ; copier et écrire des phrases simples (CECRL A1)',
      obj: 'Choisir et écrire les questions de son interview (CM1 : 4 ; CM2 : 6, dont une avec un comparatif) et les dire avec l\'intonation montante des questions fermées.',
      crit: ['les questions sont copiées sans erreur depuis l\'affiche', 'trois questions dites avec la bonne intonation', 'CM2 : une question avec older, taller ou younger than'],
      mat: 'Affiche des questions de l\'interview (lundi) ; flashcards de Noël ; fiche « My interview »',
      ref: 'Ellis et Brewster (tâche finale de la période : interview d\'un camarade) ; cadrage : anglais le mardi 30 min',
      fiche: 'Tous',
      coop: 'Binômes : l\'un pose, l\'autre répond, puis on échange (sans remplir les réponses : c\'est pour jeudi)',
      phases: [
        ['Rituel', '3 min', '« What day is it today? What\'s the date? » (Tuesday, the fifteenth of December : th !)', 'Répondent'],
        ['Rappel des questions', '5 min', 'Relit l\'affiche de lundi en chœur, voix qui monte sur Do you like…? / Have you got…? Ajoute deux questions avec les Christmas words : « Do you like Christmas trees? Have you got a stocking? »', 'Répètent'],
        ['Écrire ses questions', '12 min', 'Distribue la fiche : chacun choisit ses questions et les copie (CM1 : 4 ; CM2 : 6, dont un comparatif). Circule, vérifie la copie.', 'Choisissent, copient'],
        ['Entraînement', '8 min', 'En binômes, on pose ses questions à voix haute ; l\'autre répond à l\'oral avec les amorces de la fiche.', 'Posent, répondent'],
        ['Clôture', '2 min', 'Deux binômes montrent ; annonce jeudi : on joue l\'interview et on note les réponses.', 'Montrent'],
      ],
      diff: [['Table d\'appui', 'trois questions avec image ; copie sur modèle'], ['CM2', 'six questions, dont une avec un comparatif']],
      corrige: ['Questions possibles : What\'s your name? How old are you? Have you got a brother or a sister? What\'s your favourite colour? Do you like snow? Do you like snowmen? Do you like Christmas trees? Have you got a stocking? CM2 : Is your brother older than you? Are you taller than your sister? Is your sister younger than you?', 'Réponses : Yes, I do. / No, I don\'t. · Yes, I have. / No, I haven\'t. · My name is… · I\'m … years old. · My favourite colour is… · I don\'t want to answer.'],
      note: 'Créneau déplacé à l\'après-midi (la matinée accueille les deux séries du problème du jour). Une question sur la famille peut être délicate : on accepte « I don\'t want to answer » (affiché). Élèves qui ne fêtent pas Noël : les questions de Noël sont facultatives.',
    },
    {
      h: '15h10-15h45', dom: 'Arts plastiques', titre: 'matières et textures : frottages pour la couverture du carnet de lecture',
      comp: 'Expérimenter, produire, créer : explorer les qualités des matériaux et des surfaces ; s\'exprimer sur sa production (programme d\'arts plastiques, cycle 3)',
      obj: 'Relever par frottage au moins quatre textures différentes de la classe et de la cour proche ; en choisir deux pour la couverture de son carnet de lecture et dire pourquoi (ce qu\'elles évoquent : la mer, l\'île, le bois d\'un bateau…).',
      crit: ['au moins quatre frottages lisibles et différents', 'le choix de deux textures est justifié en une phrase'],
      mat: 'Papier fin (machine ou papier de soie), craies grasses et crayons gras sans papier, ruban adhésif de masquage ; surfaces : écorce, grillage, feuilles, planche de bois, carton ondulé, pièces, semelles ; carton pour la couverture ; pas de fiche',
      ref: 'Gaillot (pratique, verbalisation, référence) ; Max Ernst, le frottage (à partir de 1925) : regarder une ou deux planches de la série « Histoire naturelle » (1926) ; cadrage : arts plastiques le mardi 15h00-15h45',
      phases: [
        ['Rencontre', '5 min', 'Montre un frottage de Max Ernst : « Comment a-t-il fait ? Que voyez-vous dans ces traces ? » Fait une démonstration : papier scotché, craie couchée, on frotte sans appuyer trop.', 'Observent, proposent'],
        ['Collecte', '17 min', '« Chassez les textures : au moins quatre, toutes différentes. » Circule, aide à tenir le papier.', 'Frottent, comparent'],
        ['Choix', '10 min', '« Choisis deux textures pour la couverture de ton carnet de lecture. Qu\'évoquent-elles ? » Découpe et pose (sans coller) ; le collage final est fait à la rentrée.', 'Choisissent, disent pourquoi'],
        ['Rangement', '3 min', 'Range les frottages dans le carnet, par élève.', 'Rangent'],
      ],
      diff: [['Élèves gênés par la motricité fine', 'grandes surfaces (carton ondulé, grillage), papier déjà scotché'], ['Élèves qui ont fini', 'superposer deux textures sur un même papier']],
      note: 'Séance raccourcie à 35 min (au lieu de 45) ; les collages de la couverture passent à la rentrée. Le carnet de lecture servira aussi aux vacances (fin de Lucy Lost à la maison si le roman n\'est pas fini vendredi).',
    },
    {
      h: '15h45-16h00', dom: 'Conjugaison', titre: 'bilan du présent : entraînement sur ardoise',
      comp: 'Maîtriser la morphologie verbale écrite du présent (programmes 2025)',
      obj: 'Écrire sans erreur le présent des verbes de la période en choisissant la colonne du tableau (-e, -es, -e ; -ds, -ds, -d ; -s, -s, -t) ; distinguer finir (nous finissons) et partir (nous partons).',
      crit: ['8 formes justes sur 10', 'la colonne du tableau est citée pour justifier', '-ent muet au pluriel'],
      mat: 'Ardoises ; tableau du présent de la classe (complété lundi) ; pas de fiche',
      ref: 'Gourdet (plus grande récurrence) ; tableau du présent de la classe ; cadrage : conjugaison le mardi 15h45-16h00 (entraînement, ardoise)',
      phases: [
        ['Rappel', '2 min', '« Comment savoir dans quelle colonne ranger un verbe ? » On écrit je et il, on regarde la fin.', 'Rappellent'],
        ['Ardoise', '10 min', 'Dicte : ' + ARDOISE.map(a => `${a[0]} (${a[1]})`).join(', ') + '. Puis la phrase : « ' + PHRASE_CONJ + ' »', 'Écrivent, lèvent, justifient par le tableau'],
        ['Bilan', '3 min', 'Relève les erreurs fréquentes (ils vienent, tu parait, je répond, nous partissons).', 'Corrigent'],
      ],
      corrige: [ARDOISE.map(a => `${a[0]} ${a[2]}`).join(', ') + '.', 'Phrase : ' + PHRASE_CONJ + ' (partir, colonne -s, -s, -t, pluriel -ent ; attendre, colonne -ds, -ds, -d : il attend).'],
      note: 'Formes vérifiées avec le conjugueur de la classe (verbecc). Le présent est terminé : cette séance reste un bilan. Futur : pas d\'exercice cette semaine (institutionnalisation à la rentrée).',
    },
  ],
  fiches: [
    {
      dom: 'Grammaire', niv: 'Tous · à coller', titre: 'Le groupe nominal et l\'adjectif : je retiens', b: [
        { t: 'texte', x: ['**Le groupe nominal (GN)**', 'Le **nom** est le mot principal du groupe nominal : c\'est le **nom noyau**. Il est précédé d\'un **déterminant** :', '• article défini : le, la, l\', les', '• article indéfini : un, une, des', '• déterminant possessif : mon, ton, son, ma, ta, sa, mes, tes, ses, notre, votre, leur, nos, vos, leurs', '• déterminant démonstratif : ce, cet, cette, ces'], fill: 'FFF8E7' },
        { t: 'texte', x: ['**L\'adjectif**', 'L\'adjectif **précise le nom** : il dit comment est ce que le nom désigne (sa couleur, sa taille, son âge, une qualité, une impression).', 'On peut le **supprimer** : le GN reste correct. une couverture grise → une couverture', 'Il se place **avant** le nom (une grande demeure) ou **après** le nom (un ciel bleu). Il peut y en avoir plusieurs : cette étrange petite fille.'], fill: 'EAF2FB' },
        { t: 'texte', x: ['**La chaîne d\'accord**', 'Le **nom commande** : il donne son **genre** (masculin ou féminin) et son **nombre** (singulier ou pluriel) au déterminant et à l\'adjectif.', 'des regards noirs : des → regards ← noirs (masculin pluriel)', 'Au féminin, l\'adjectif prend souvent un **e** : gris → grise (mais sombre, terrible ne changent pas ; vieux → vieille).', 'Au pluriel, il prend souvent un **s** : noir → noirs (mais gris, vieux ne changent pas).', 'À l\'oral, on n\'entend souvent pas ces marques : **à l\'écrit, je marque toute la chaîne.**'], fill: 'FFF8E7' },
      ],
    },
    {
      dom: 'Grammaire', niv: 'CM1 et CM2', titre: 'Le groupe nominal et l\'adjectif : je m\'entraîne', b: [
        { t: 'consigne', n: 1, x: 'Pour chaque GN, écris le déterminant et sa nature, le nom noyau, le ou les adjectifs. L\'adjectif est-il avant ou après le nom ?' },
        { t: 'table', head: ['Groupe nominal', 'Déterminant (nature)', 'Nom noyau', 'Adjectif(s)', 'Avant / après'], w: [2600, 2400, 1700, 1900, 1600], h: 380, rows: EX1.map(g => [g[0], '', '', '', '']) },
        { t: 'consigne', n: 2, x: 'Écris l\'adjectif accordé avec le nom. Trace la chaîne d\'accord. (CM1 : 1 à 8 ; CM2 : tout)' },
        { t: 'calc', cols: 2, x: ACC.map((a, i) => `${i + 1}) ${accTxt(a)}`) },
        { t: 'consigne', n: 3, x: 'Ajoute un adjectif bien accordé, avant ou après le nom : un bateau · des mouettes · la lampe · ses bottes' },
        { t: 'lignes', n: 2 },
        { t: 'consigne', n: 4, x: 'CM2 : écris le GN au pluriel. Entoure toutes les lettres qui changent.' },
        { t: 'table', head: ['Groupe nominal', 'Au pluriel'], w: [4400, 5800], h: 340, rows: PLUR.map(p => [p[0], '']) },
      ],
    },
    {
      dom: 'Grammaire', niv: 'Version aménagée', n1: true, titre: 'Le groupe nominal et l\'adjectif', b: [
        { t: 'consigne', n: 1, x: 'J\'entoure le déterminant. Je souligne le nom. Je colorie l\'adjectif.' },
        { t: 'p', x: ['une couverture **grise**', 'un ciel **bleu**', 'la **grande** marée', 'sa **triste** histoire', 'des regards **noirs**'] },
        { t: 'consigne', n: 2, x: 'Je choisis le bon adjectif. Je l\'entoure.' },
        { t: 'p', x: ['des vagues   froid  /  froides', 'une   petit  /  petite   île', 'les rochers   noir  /  noirs', 'une plage   désert  /  déserte'] },
      ],
    },
    ...FICHES_MATHS,
    carnet,
    {
      dom: 'Lecture', niv: 'CM1 et CM2', titre: 'Ma lecture à la maison : Lucy Lost, chapitres 21 à 24', b: [
        { t: 'texte', x: ['**Pour jeudi 17 décembre.** Mardi soir : chapitres 21 et 22. Mercredi : chapitres 23 et 24.', 'Je lis mon texte (je peux aussi écouter l\'audio). Après chaque chapitre, je remplis une ligne du tableau. Jeudi, on raconte ensemble les chapitres avec la frise des deux histoires.'], fill: 'FFF8E7' },
        { t: 'table', head: ['Chapitre', 'Lu ☐', 'Qui ? Où ?', 'Ce qui se passe (une phrase)'], w: [1300, 900, 3000, 5000], h: 1150, rows: [['21', '☐', '', ''], ['22', '☐', '', ''], ['23', '☐', '', ''], ['24', '☐', '', '']] },
        { t: 'consigne', n: 1, x: 'Le moment qui m\'a le plus marqué, et pourquoi :' },
        { t: 'lignes', n: 2 },
        { t: 'consigne', n: 2, x: 'Une question que je veux poser jeudi :' },
        { t: 'lignes', n: 1 },
        { t: 'consigne', x: 'Lecteurs ●●● : qu\'est-ce qui rapproche un de ces chapitres du conte « Le vilain petit canard » ?' },
        { t: 'lignes', n: 1 },
        { t: 'p', x: 'Signature d\'un adulte de la maison : ………………………………' },
      ],
    },
    {
      dom: 'Lecture', niv: 'Version aménagée', n1: true, titre: 'Ma lecture à la maison : chapitres 21 à 24', b: [
        { t: 'texte', x: ['**Pour jeudi.** Mardi : chapitres 21 et 22. Mercredi : chapitres 23 et 24.', 'J\'écoute l\'audio en suivant mon texte.'], fill: 'FFF8E7' },
        { t: 'table', head: ['Chapitre', 'J\'ai lu', 'Un mot ou un dessin pour me souvenir'], w: [1800, 1500, 6900], h: 1500, rows: [['21', '☐', ''], ['22', '☐', ''], ['23', '☐', ''], ['24', '☐', '']] },
        { t: 'consigne', x: 'Une question pour jeudi :' },
        { t: 'lignes', n: 1 },
      ],
    },
    ...FICHES_ORTHO,
    {
      dom: 'Anglais', niv: 'Tous', titre: 'My interview', b: [
        { t: 'texte', x: ['What\'s your name? · How old are you? · Have you got a brother or a sister? · What\'s your favourite colour?', 'Do you like snow? · Do you like snowmen? · Do you like Christmas trees? · Have you got a stocking?', 'CM2 : Is your brother older than you? · Are you taller than your sister? · Is your sister younger than you?'], fill: 'EAF2FB' },
        { t: 'consigne', n: 1, x: 'I choose my questions and I copy them (CM1 : 4 questions ; CM2 : 6 questions, one with older, taller or younger than).' },
        { t: 'table', head: ['My questions', 'My friend\'s answers (Thursday)'], w: [5600, 4600], h: 560, rows: [['1.', ''], ['2.', ''], ['3.', ''], ['4.', ''], ['5. (CM2)', ''], ['6. (CM2)', '']] },
        { t: 'texte', x: 'Answers : Yes, I do. / No, I don\'t. · Yes, I have. / No, I haven\'t. · My name is… · I\'m … years old. · My favourite colour is… · I don\'t want to answer.', fill: 'FFF8E7' },
      ],
    },
  ],
  // pour verif_mardi.py
  _verif: { MOTS_TEXTE, LISTE, TEXTE_EN, MUETS, GN, EX1, ACC, PLUR, OM, MUET, SONT, FAM, ARDOISE, PHRASE_CONJ, PHRASE },
};
