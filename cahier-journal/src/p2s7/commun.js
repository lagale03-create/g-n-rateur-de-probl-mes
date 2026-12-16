// Éléments communs de la semaine P2 S7 (14-18 décembre) : verbes du jour, chasse au mot (chapitre 25 : Vilain petit canard).
// Les fonctions de conjugaison et de séance viennent de la semaine modèle p2s3.
const base = require('../p2s3/commun');
const { verbeEr } = base;

// Verbes du jour : tirés des phrases de dictée réflexive (annee/dictees.py, S14)
// paraître et partir : 3e groupe, formes vérifiées (annee/conj.py, verbecc)
const PARAITRE = {
  inf: 'paraître', aux: 'avoir',
  reperes: 'présent, colonne -s, -s, -t (je parais, il paraît : î devant t) ; nous paraissons (radical paraiss-) ; imparfait, radical paraiss- + -ais… ; futur, infinitif paraître + -ai… ; passé composé, avoir + participe en -u (paru ; avoir bloque l\'accord) ; passé simple, colonne u (-us, -us, -ut, -ûmes, -ûtes, -urent).',
  'Présent': ['je parais', 'tu parais', 'il paraît', 'nous paraissons', 'vous paraissez', 'ils paraissent'],
  'Imparfait': ['je paraissais', 'tu paraissais', 'il paraissait', 'nous paraissions', 'vous paraissiez', 'ils paraissaient'],
  'Futur': ['je paraîtrai', 'tu paraîtras', 'il paraîtra', 'nous paraîtrons', 'vous paraîtrez', 'ils paraîtront'],
  'Passé composé': ["j'ai paru", 'tu as paru', 'il a paru', 'nous avons paru', 'vous avez paru', 'ils ont paru'],
  'Passé simple': ['je parus', 'tu parus', 'il parut', 'nous parûmes', 'vous parûtes', 'ils parurent'],
};
const PARTIR = {
  inf: 'partir', aux: 'être',
  reperes: 'présent, colonne -s, -s, -t (je pars, il part ; nous partons, sans -iss-) ; imparfait, radical part- + -ais… ; futur, infinitif partir + -ai… ; passé composé, être + participe en -i (parti ; être laisse passer l\'accord) ; passé simple, colonne i (-is, -is, -it, -îmes, -îtes, -irent).',
  'Présent': ['je pars', 'tu pars', 'il part', 'nous partons', 'vous partez', 'ils partent'],
  'Imparfait': ['je partais', 'tu partais', 'il partait', 'nous partions', 'vous partiez', 'ils partaient'],
  'Futur': ['je partirai', 'tu partiras', 'il partira', 'nous partirons', 'vous partirez', 'ils partiront'],
  'Passé composé': ['je suis parti(e)', 'tu es parti(e)', 'il est parti, elle est partie', 'nous sommes parti(e)s', 'vous êtes parti(e)s', 'ils sont partis, elles sont parties'],
  'Passé simple': ['je partis', 'tu partis', 'il partit', 'nous partîmes', 'vous partîtes', 'ils partirent'],
};
const SAUTER = verbeEr('sauter', 'avoir');
const RETROUVER = verbeEr('retrouver', 'avoir');
const PHRASES = {
  Lundi: "Les nuits d'hiver paraissent longues sur l'île.",
  // Mardi : phrase changée le 14 décembre (bilan de Pierre) : la classe est au ch. 20, « Oncle Billy est parti en mer » aurait anticipé le ch. 25.
  Mardi: 'Les pêcheurs sont partis en mer sur leur bateau.',
  // Jeudi : phrase prévue, NON dictée (règle de Pierre du 14 décembre : il donne la phrase la veille ; elle portait sur [ɔ̃], décalé à la rentrée).
  Jeudi: 'Le lapin a sauté par-dessus le pont.',
  Vendredi: 'Lucy a retrouvé les noms de sa famille.',
};
const PIEGES = {
  paraitre: '3e groupe ; ⚠ je parais, tu parais, il paraît (î devant t ; « paraît » sans accent est aussi admis par l\'orthographe rectifiée) ; « longues » s\'accorde avec « nuits » à travers le verbe (CM2 : attribut du sujet, vu en P3)',
  partir: '3e groupe, comme sortir et dormir ; ⚠ je pars, nous partons (pas de -iss-, contrairement à finir) ; passé composé avec être : « les pêcheurs sont partis » s\'accorde avec le sujet (masculin pluriel : -s) ; [ɔ̃] dans « sont » et « partons » ; « leur bateau » : un seul bateau, leur sans s',
  sauter: '⚠ [o] écrit au ; « a sauté » : avoir bloque l\'accord ; « par-dessus » avec trait d\'union ; [ɔ̃] dans « pont » (t muet : pontage, ponton)',
  retrouver: '⚠ préfixe re- + trouver ; « a retrouvé » : avoir bloque l\'accord ; « les noms » : [ɔ̃] écrit om en fin de mot (rare : nom, prénom, renom ; famille : nommer)',
};

// Chasse au mot (2 min) : natures de P2, orientées vers la synthèse des chaînes d'accord du GN (institutionnalisation, mardi)
const CHASSE = {
  Lundi: { CM1: 'un GN avec un déterminant possessif', CM2: 'un GN avec deux adjectifs' }, // lundi : lecture non faite (bilan du 14 décembre)
  Mardi: { CM1: 'un GN au féminin pluriel avec un adjectif', CM2: 'une chaîne d\'accord qui traverse le verbe (sujet… verbe… adjectif)' },
  Jeudi: { CM1: 'un nom qui contient le son [ɑ̃] écrit en ou em', CM2: 'un GN qui contient le son [ɑ̃] écrit en ou em, et un adjectif' }, // son [ɑ̃] en, em repris mardi 15 (demande de Pierre)
  Vendredi: {
    CM1: 'commande : un nom propre, un article indéfini, un déterminant démonstratif, un adjectif, un verbe à l\'infinitif',
    CM2: 'commande : un adjectif placé avant le nom, une préposition, un déterminant possessif, un adjectif au masculin pluriel, un verbe au passé simple', // complément du nom retiré (bilan du 14 décembre : non travaillé)
  },
};
function chasse(jour) {
  const c = CHASSE[jour];
  return `Chasse au mot (2 min, carnet de chasse) : CM1 ${c.CM1} ; CM2 ${c.CM2}.`;
}
const carnet = {
  dom: 'Lecture', niv: 'CM1 et CM2', titre: 'Mon carnet de chasse · semaine du 14 décembre', b: [
    { t: 'p', x: 'Chaque jour, je cherche le mot demandé (mardi : dans le chapitre 20 ; jeudi et vendredi : dans le chapitre 25). J\'écris le mot, la page, et pourquoi je l\'ai choisi (mes critères).' },
    { t: 'table', head: ['Jour', 'Ce que je cherche', 'Mot trouvé', 'Page', 'Mes critères de choix'], w: [1300, 2900, 2000, 900, 3100], h: 900, rows:
      ['Mardi', 'Jeudi'].map(j => [j, `CM1 : ${CHASSE[j].CM1} · CM2 : ${CHASSE[j].CM2}`, '', '', '']) },
    { t: 'consigne', x: 'Vendredi : la commande (5 minutes, 5 natures différentes)' },
    { t: 'table', head: ['CM1', 'CM2', 'Mot trouvé', 'Page', 'Mes critères'], w: [2300, 2700, 2000, 900, 2300], h: 620, rows: [
      ['un nom propre', 'un adjectif placé avant le nom', '', '', ''],
      ['un article indéfini', 'une préposition', '', '', ''],
      ['un déterminant démonstratif', 'un déterminant possessif', '', '', ''],
      ['un adjectif', 'un adjectif au masculin pluriel', '', '', ''],
      ['un verbe à l\'infinitif', 'un verbe au passé simple', '', '', ''],
    ] },
  ],
};

module.exports = { ...base, PARAITRE, PARTIR, SAUTER, RETROUVER, PHRASES, PIEGES, chasse, carnet, CHASSE };
