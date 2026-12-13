// Orthographe lexicale P2 S7 (14-18 décembre 2026) : fiche 11 de la progression, première des trois semaines (1/3) : le son [ɔ̃] : on, om.
// Les semaines 2/3 et 3/3 (P3 S1 et S2) traiteront [ɛ̃] (in, im, ain, ein) et [œ̃] (un, um).
// Dix mots : 6 du son (fréquents, sans les mots déjà appris : longtemps en S12), 2 invariables de la période (lieu),
// 2 des disciplines (la seconde : durées ; l'ombre : sciences) ; CM2 + 2.
// Corpus de recherche (lundi) : 51 mots fréquents de gen_annee.py S14 (FrequencyWords), bataillon remplacé par papillon ; 6 intrus.
// Les séances du jour (1/4 à 4/4) sont écrites par la tâche du soir, à partir du corpus ci-dessous.
const DIX_MOTS = ['ils sont', 'le monde', 'contre', 'compter', 'le nombre', 'tomber', 'ailleurs', 'autour', 'la seconde', "l'ombre"];
const CM2_PLUS = ['la question', 'comprendre'];
const CORPUS = ['façon', 'font', 'impression', 'tomber', 'nom', 'ombre', 'dont', 'oncle', 'ont', 'bon', 'long', 'raison', 'son', 'étions', 'papillon', 'sont',
  'attention', 'longue', 'répondit', 'maisons', 'avons', 'contraire', 'longtemps', 'pavillon', 'combien', 'tourbillon', 'ton', 'donc', 'comprendre', 'mon',
  'fond', 'maison', 'contre', 'patron', 'question', 'situation', 'vont', 'compris', 'répondre', 'questions', 'garçon', 'direction', 'compte', 'avions', 'allons',
  'monde', 'seconde', 'non', 'selon', 'front', 'monter'];
const INTRUS = ['bonne', 'pomme', 'homme', 'donner', 'monsieur', 'téléphone'];
module.exports = { son: '[ɔ̃]', fiche: 11, dixMots: DIX_MOTS, cm2Plus: CM2_PLUS, corpus: CORPUS, intrus: INTRUS };
