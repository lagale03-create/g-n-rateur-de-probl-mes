// Orthographe lexicale P2 S6 (7-11 décembre 2026) : fiche 10 de la progression, le son [ɑ̃] (2) : en, em.
// La fiche 9 (semaine dernière) a classé an, am, en, em ; la fiche 10 approfondit en / em : place dans le mot (en-, em- au début ;
// -ent, -ment, -ence à la fin), m devant m, b, p, et les mots où en ne fait pas [ɑ̃].
// Dix mots : 6 du son (sons.py fiche 10, sans ceux déjà appris en S12), 2 invariables de la période (lieu), 2 des disciplines ; CM2 + 2.
// Les séances du jour (1/4 à 4/4) sont écrites par la tâche du soir, à partir du corpus ci-dessous.
const DIX_MOTS = ['pendant', 'souvent', 'le vent', 'trembler', 'la dent', 'emporter', 'dehors', 'partout', "l'empereur", 'le courant'];
const CM2_PLUS = ['lentement', "l'entrée"];
// Corpus de recherche (lundi) : mots où l'on entend [ɑ̃] écrit en / em, et intrus où en / em ne fait pas [ɑ̃]
const CORPUS = ['enfant', 'ensemble', 'entrer', 'enlever', 'emporter', 'emmener', 'embrasser', 'empereur', 'emploi', 'encore', 'enfin', 'entendre',
  'dent', 'vent', 'cent', 'souvent', 'parent', 'pendant', 'trembler', 'membre', 'novembre', 'décembre', 'septembre', 'temps', 'tempête', 'température',
  'lentement', 'doucement', 'vraiment', 'moment', 'vêtement', 'silence', 'patience', 'défense', 'pense', 'cendre', 'vendredi', 'serpent', 'argent', 'genre'];
const INTRUS = ['ennemi', 'chienne', 'examen', 'femme', 'ils tremblent', 'bien'];
module.exports = { son: '[ɑ̃]', fiche: 10, dixMots: DIX_MOTS, cm2Plus: CM2_PLUS, corpus: CORPUS, intrus: INTRUS };
