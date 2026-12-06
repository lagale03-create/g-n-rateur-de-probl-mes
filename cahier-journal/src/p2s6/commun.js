// Éléments communs de la semaine P2 S6 (7-11 décembre) : verbes du jour, chasse au mot (chapitre 20 : la maison des Pestiférés).
// Les fonctions de conjugaison et de séance viennent de la semaine modèle p2s3.
const base = require('../p2s3/commun');
const { verbeEr } = base;

// Verbes du jour : tirés des phrases de dictée réflexive (annee/dictees.py, S13)
const SEMBLER = verbeEr('sembler', 'avoir');
const ENTRER = verbeEr('entrer', 'être');
const TREMBLER = verbeEr('trembler', 'avoir');
// découvrir : 3e groupe, formes vérifiées (annee/conj.py, verbecc)
const DECOUVRIR = {
  inf: 'découvrir', aux: 'avoir',
  reperes: 'présent, comme les verbes en -er (-e, -es, -e) bien qu\'il soit du 3e groupe (découvrir, ouvrir, offrir, souffrir) ; imparfait, radical découvr- + -ais… ; futur, infinitif découvrir + -ai… ; passé composé, avoir + participe en -ert (découvert ; avoir bloque l\'accord) ; passé simple, colonne i (-is, -is, -it, -îmes, -îtes, -irent).',
  'Présent': ['je découvre', 'tu découvres', 'il découvre', 'nous découvrons', 'vous découvrez', 'ils découvrent'],
  'Imparfait': ['je découvrais', 'tu découvrais', 'il découvrait', 'nous découvrions', 'vous découvriez', 'ils découvraient'],
  'Futur': ['je découvrirai', 'tu découvriras', 'il découvrira', 'nous découvrirons', 'vous découvrirez', 'ils découvriront'],
  'Passé composé': ["j'ai découvert", 'tu as découvert', 'il a découvert', 'nous avons découvert', 'vous avez découvert', 'ils ont découvert'],
  'Passé simple': ['je découvris', 'tu découvris', 'il découvrit', 'nous découvrîmes', 'vous découvrîtes', 'ils découvrirent'],
};
const PHRASES = {
  Lundi: "Les vieilles maisons de l'île semblaient abandonnées.",
  Mardi: 'Lucy est entrée dans la maison des Pestiférés.',
  Jeudi: 'Pendant longtemps, le vent a fait trembler les volets.',
  Vendredi: 'Alfie et Lucy ont découvert une gourde cachée.',
};
const PIEGES = {
  sembler: '⚠ em devant b (sembler, ensemble) ; imparfait « ils semblaient » (-aient) ; « abandonnées » s\'accorde avec « maisons » à travers le verbe sembler (CM2 : attribut du sujet, vu en P3)',
  entrer: '⚠ passé composé avec être : « Lucy est entrée » s\'accorde avec le sujet (e) ; en- en début de mot',
  trembler: '⚠ em devant b ; « a fait trembler » : après « faire », l\'infinitif reste en -er',
  decouvrir: '⚠ 3e groupe mais présent en -e, -es, -e (je découvre) ; participe en -ert (découvert) ; avoir : « ont découvert » sans accord, mais « une gourde cachée » s\'accorde avec gourde',
};

// Chasse au mot (2 min) : natures de P2, orientées vers les chaînes d'accord du GN (affinement, mardi)
const CHASSE = {
  Lundi: { CM1: 'un GN avec un adjectif au féminin pluriel', CM2: 'un GN avec deux adjectifs' },
  Mardi: { CM1: 'un déterminant démonstratif et son nom', CM2: 'un complément du nom qui ne s\'accorde pas avec le nom qu\'il complète' },
  Jeudi: { CM1: 'un adjectif placé avant le nom', CM2: 'un GN au pluriel dont le nom ne se termine pas par -s' },
  Vendredi: {
    CM1: 'commande : un nom propre, un article défini, un déterminant possessif, un adjectif, un verbe conjugué',
    CM2: 'commande : un complément du nom, une préposition, un déterminant démonstratif, un adjectif au féminin pluriel, un verbe à l\'imparfait',
  },
};
function chasse(jour) {
  const c = CHASSE[jour];
  return `Chasse au mot (2 min, carnet de chasse) : CM1 ${c.CM1} ; CM2 ${c.CM2}.`;
}
const carnet = {
  dom: 'Lecture', niv: 'CM1 et CM2', titre: 'Mon carnet de chasse · semaine du 7 décembre', b: [
    { t: 'p', x: 'Chaque jour, je cherche dans le chapitre 20 le mot demandé. J\'écris le mot, la page, et pourquoi je l\'ai choisi (mes critères).' },
    { t: 'table', head: ['Jour', 'Ce que je cherche', 'Mot trouvé', 'Page', 'Mes critères de choix'], w: [1300, 2900, 2000, 900, 3100], h: 900, rows:
      ['Lundi', 'Mardi', 'Jeudi'].map(j => [j, `CM1 : ${CHASSE[j].CM1} · CM2 : ${CHASSE[j].CM2}`, '', '', '']) },
    { t: 'consigne', x: 'Vendredi : la commande (5 minutes, 5 natures différentes)' },
    { t: 'table', head: ['CM1', 'CM2', 'Mot trouvé', 'Page', 'Mes critères'], w: [2300, 2700, 2000, 900, 2300], h: 620, rows: [
      ['un nom propre', 'un complément du nom', '', '', ''],
      ['un article défini', 'une préposition', '', '', ''],
      ['un déterminant possessif', 'un déterminant démonstratif', '', '', ''],
      ['un adjectif', 'un adjectif au féminin pluriel', '', '', ''],
      ['un verbe conjugué', 'un verbe à l\'imparfait', '', '', ''],
    ] },
  ],
};

module.exports = { ...base, SEMBLER, ENTRER, TREMBLER, DECOUVRIR, PHRASES, PIEGES, chasse, carnet, CHASSE };
