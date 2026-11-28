// Éléments communs de la semaine P2 S5 (30 novembre-4 décembre) : verbes du jour, chasse au mot (chapitre 15 : à bord du Lusitania).
// Les fonctions de conjugaison et de séance viennent de la semaine modèle p2s3.
const base = require('../p2s3/commun');
const { verbeEr } = base;

// Verbes du jour : tirés des phrases de dictée réflexive (annee/dictees.py, S12)
const QUITTER = verbeEr('quitter', 'avoir');
const MONTER = verbeEr('monter', 'être');
const FRAPPER = verbeEr('frapper', 'avoir');
// dormir : 3e groupe, formes vérifiées (annee/conj.py, verbecc)
const DORMIR = {
  inf: 'dormir', aux: 'avoir',
  reperes: 'présent, colonne « tous les autres » (-s, -s, -t), le m disparaît au singulier (je dors) et revient au pluriel (nous dormons) ; imparfait, radical dorm- + -ais… ; futur, infinitif dormir + -ai… ; passé composé, avoir + participe en -i (avoir bloque l\'accord) ; passé simple, colonne i (-is, -is, -it, -îmes, -îtes, -irent).',
  'Présent': ['je dors', 'tu dors', 'il dort', 'nous dormons', 'vous dormez', 'ils dorment'],
  'Imparfait': ['je dormais', 'tu dormais', 'il dormait', 'nous dormions', 'vous dormiez', 'ils dormaient'],
  'Futur': ['je dormirai', 'tu dormiras', 'il dormira', 'nous dormirons', 'vous dormirez', 'ils dormiront'],
  'Passé composé': ["j'ai dormi", 'tu as dormi', 'il a dormi', 'nous avons dormi', 'vous avez dormi', 'ils ont dormi'],
  'Passé simple': ['je dormis', 'tu dormis', 'il dormit', 'nous dormîmes', 'vous dormîtes', 'ils dormirent'],
};
const PHRASES = {
  Lundi: 'Le grand paquebot a quitté le port de New York.',
  Mardi: 'Les passagers sont montés sur le pont.',
  Jeudi: 'Les enfants dorment dans la chambre blanche.',
  Vendredi: 'Une torpille a frappé le navire.',
};
const PIEGES = {
  quitter: '⚠ qu garde son u à toutes les formes (nous quittons, ils quittèrent) ; avoir : « a quitté » sans accord',
  monter: '⚠ passé composé avec être : « ils sont montés » s\'accorde avec le sujet (CM2 : avec avoir et un COD, « il a monté les bagages »)',
  dormir: '⚠ le m disparaît au singulier du présent (je dors, il dort) ; « ils dorment » : -ent ne se prononce pas ; participe en -i',
  frapper: '⚠ deux p à toutes les formes ; avoir : « a frappé » sans accord (CM2 : le COD est placé après)',
};

// Chasse au mot (2 min) : natures de P2, orientées vers les chaînes d'accord du GN (notion du mardi)
const CHASSE = {
  Lundi: { CM1: 'un GN avec un adjectif au masculin pluriel', CM2: 'un complément du nom introduit par « de »' },
  Mardi: { CM1: 'un déterminant possessif au pluriel', CM2: 'un GN dont le nom est féminin pluriel, avec un adjectif' },
  Jeudi: { CM1: 'un adjectif au féminin singulier et son nom', CM2: 'une préposition autre que « de » dans un GN' },
  Vendredi: {
    CM1: 'commande : un nom propre, un article indéfini, un déterminant démonstratif, un adjectif, un verbe conjugué',
    CM2: 'commande : un complément du nom, une préposition, un déterminant possessif, un adjectif placé avant le nom, un verbe au passé composé',
  },
};
function chasse(jour) {
  const c = CHASSE[jour];
  return `Chasse au mot (2 min, carnet de chasse) : CM1 ${c.CM1} ; CM2 ${c.CM2}.`;
}
const carnet = {
  dom: 'Lecture', niv: 'CM1 et CM2', titre: 'Mon carnet de chasse · semaine du 30 novembre', b: [
    { t: 'p', x: 'Chaque jour, je cherche dans le chapitre 15 le mot demandé. J\'écris le mot, la page, et pourquoi je l\'ai choisi (mes critères).' },
    { t: 'table', head: ['Jour', 'Ce que je cherche', 'Mot trouvé', 'Page', 'Mes critères de choix'], w: [1300, 2900, 2000, 900, 3100], h: 900, rows:
      ['Lundi', 'Mardi', 'Jeudi'].map(j => [j, `CM1 : ${CHASSE[j].CM1} · CM2 : ${CHASSE[j].CM2}`, '', '', '']) },
    { t: 'consigne', x: 'Vendredi : la commande (5 minutes, 5 natures différentes)' },
    { t: 'table', head: ['CM1', 'CM2', 'Mot trouvé', 'Page', 'Mes critères'], w: [2300, 2700, 2000, 900, 2300], h: 620, rows: [
      ['un nom propre', 'un complément du nom', '', '', ''],
      ['un article indéfini', 'une préposition', '', '', ''],
      ['un déterminant démonstratif', 'un déterminant possessif', '', '', ''],
      ['un adjectif', 'un adjectif placé avant le nom', '', '', ''],
      ['un verbe conjugué', 'un verbe au passé composé', '', '', ''],
    ] },
  ],
};

module.exports = { ...base, QUITTER, MONTER, DORMIR, FRAPPER, PHRASES, PIEGES, chasse, carnet, CHASSE };
