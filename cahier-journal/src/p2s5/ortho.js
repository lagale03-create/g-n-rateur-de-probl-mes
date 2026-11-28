// Orthographe lexicale P2 S5 (30 novembre-4 décembre 2026) : fiche 9 de la progression, le son [ɑ̃] (en, an, em, am).
// Dix mots : 6 du son (liste de fréquence, annee/gen_annee.py S12), 2 invariables de la période (quantité), 2 des disciplines ; CM2 + 2.
// Les séances du jour (1/4 à 4/4) sont écrites par la tâche du soir, à partir du corpus ci-dessous.
const DIX_MOTS = ['encore', 'dans', 'temps', 'chambre', 'sans', 'quand', 'autant', 'peu', 'le centième', 'le transport'];
const CM2_PLUS = ['longtemps', 'ensemble'];
// Corpus de recherche (lundi) : 45 mots fréquents (analyse de fréquence, gen_annee.py S12) + 3 intrus où l'on voit en / em sans entendre [ɑ̃]
const CORPUS = ['enfin', 'grande', 'entendu', 'tant', 'enfant', 'vraiment', 'pendant', 'autant', 'souvent', 'moment', 'maintenant', 'demande',
  'ans', 'temps', 'chambre', 'seulement', 'instant', 'vent', 'demanda', 'français', 'pense', 'enfants', 'longtemps', 'grand',
  'envie', 'campagne', 'devant', 'comment', 'semblait', 'ensemble', 'prendre', 'silence', 'présent', 'argent', 'sans', 'sens',
  'encore', 'gens', 'avant', 'jambes', 'quand', 'sentait', 'pourtant', 'dans', 'entre'];
const INTRUS = ['chien', 'femme', 'ils parlent'];
module.exports = { son: '[ɑ̃]', fiche: 9, dixMots: DIX_MOTS, cm2Plus: CM2_PLUS, corpus: CORPUS, intrus: INTRUS };
