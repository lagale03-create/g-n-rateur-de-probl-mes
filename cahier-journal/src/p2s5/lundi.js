// Lundi 30 novembre 2026 (P2 S5, S12). Écrit le dimanche 29 novembre au soir (tâche planifiée), d'après le planning de la semaine,
// le cadrage validé du 12 novembre, la révision du 18 novembre (data3.py), plan_P2.md et la semaine modèle p2s3.
const fs = require('fs');
const path = require('path');
const { verbeDuJour, QUITTER, PHRASES, chasse, carnet } = require('./commun');
const O = require('./ortho');

const PHRASE = PHRASES.Lundi; // « Le grand paquebot a quitté le port de New York. »
const GEN = path.join(__dirname, '..', '..', 'gen', 'p2s5', 'cm2');
const proc = niv => JSON.parse(fs.readFileSync(path.join(GEN, `proc_Lundi_${niv}.json`), 'utf8'));
const P1 = proc('CM1'), P2 = proc('CM2');
const enon = (l, a, b) => l.slice(a, b).map((x, i) => `${a + i + 1}) ${x.q}`).join(' · ');
const rep = l => l.map((x, i) => `${i + 1}) ${x.r}`).join(' – ');

// Grand corpus du son [ɑ̃] : graphies de chaque mot (vérifiées par verif_lundi.py : chaque mot du corpus est classé)
const GRAPHIES = {
  enfin: ['en'], grande: ['an'], entendu: ['en'], tant: ['an'], enfant: ['en', 'an'], vraiment: ['en'], pendant: ['en', 'an'],
  autant: ['an'], souvent: ['en'], moment: ['en'], maintenant: ['an'], demande: ['an'], ans: ['an'], temps: ['em'],
  chambre: ['am'], seulement: ['en'], instant: ['an'], vent: ['en'], demanda: ['an'], 'français': ['an'], pense: ['en'],
  enfants: ['en', 'an'], longtemps: ['em'], grand: ['an'], envie: ['en'], campagne: ['am'], devant: ['an'], comment: ['en'],
  semblait: ['em'], ensemble: ['en', 'em'], prendre: ['en'], silence: ['en'], 'présent': ['en'], argent: ['en'], sans: ['an'],
  sens: ['en'], encore: ['en'], gens: ['en'], avant: ['an'], jambes: ['am'], quand: ['an'], sentait: ['en'], pourtant: ['an'],
  dans: ['an'], entre: ['en'],
};
const groupe = g => O.corpus.filter(m => GRAPHIES[m].includes(g));
const DEUX = O.corpus.filter(m => GRAPHIES[m].length > 1);
// Étiquettes : les 45 mots et les 3 intrus mêlés (intrus aux places 11, 26, 40)
const ETIQ = (() => { const l = [...O.corpus]; l.splice(10, 0, O.intrus[0]); l.splice(25, 0, O.intrus[1]); l.splice(39, 0, O.intrus[2]); return l; })();

// Situation de recherche (mathématiques) : messages de 5 cases (CM1) ou 6 cases (CM2).
// Chaque nombre : [parties entières, dixièmes, centièmes, millièmes] ; écritures vérifiées par verif_lundi.py
const MSG = {
  CM1: { cases: 5, Rouge: [[3, 4, 7, 0], [14, 5, 0, 0], [1, 0, 8, 0], [0, 6, 3, 0]], Bleu: [[5, 2, 9, 0], [13, 7, 0, 0], [2, 0, 6, 0], [0, 7, 5, 0]] },
  CM2: { cases: 6, Rouge: [[2, 3, 4, 5], [1, 0, 0, 7], [0, 4, 0, 6], [12, 0, 5, 0]], Bleu: [[3, 1, 8, 2], [5, 0, 4, 0], [0, 7, 0, 9], [20, 0, 0, 3]] },
};
const NOMS = ['dixième', 'centième', 'millième'];
const DEN = ['10', '100', '1 000'];
function decomp(n) { // « 3 + 4/10 + 7/100 » (on n'écrit pas les parts nulles)
  const t = []; if (n[0]) t.push(String(n[0]));
  [1, 2, 3].forEach(k => { if (n[k]) t.push(`${n[k]}/${DEN[k - 1]}`); });
  return t.join(' + ');
}
function virgule(n) { const d = n.slice(1); let last = d.length; while (last > 1 && d[last - 1] === 0) last--; return `${n[0]},${d.slice(0, last).join('')}`; }
function frac(n) { const d = n.slice(1); let last = d.length; while (last > 1 && d[last - 1] === 0) last--; const num = Number(String(n[0]) + d.slice(0, last).join('')); return `${num.toLocaleString('fr-FR').replace(/ /g, ' ')}/${DEN[last - 1]}`; }
const lettre = (eq, i) => `${eq[0]}${i + 1}`;
const listeCorr = niv => ['Rouge', 'Bleu'].map(eq => `${eq} : ` + MSG[niv][eq].map((n, i) => `${lettre(eq, i)} ${decomp(n)} = ${frac(n)} = ${virgule(n)}`).join(' ; ')).join('. ');

module.exports = {
  jour: 'Lundi', date: '30 novembre', num: '01',
  lead: 'Ouverture de la semaine : verbe quitter, groupe nominal et participe passé avec avoir en dictée, phrase inductrice « Ils tirèrent un trait. », situation de recherche « le message en 5 cases » (de la fraction décimale à l\'écriture à virgule), rappel des chapitres 11 à 14 lus à la maison puis chapitre 15 de Lucy Lost (pivot, lu en entier en classe), conducteurs : seulement les métaux ?, grand corpus du son [ɑ̃], colonne ⚠ du présent, enquête « Comment venons-nous à l\'école ? ».',
  externes: [
    ['Lecture', 'Lucy Lost, chapitre 15 « Océan Atlantique, mai 1915 : Torpille ! Torpille ! » : textes adaptés (Lucy-Lost/1_Textes_adaptes/15_Lucy-Lost_chapitre.docx, ●, ●●, ●●●) et QCM N1, N2, N3 avec version enseignant (Lucy-Lost/2_Comprehension/15_Lucy-Lost_chapitre.docx)', '● ●● ●●●'],
    ['Lecture', 'Textes adaptés des chapitres 16 à 19 (16 à 19_Lucy-Lost_chapitre.docx) pour la lecture en autonomie de la semaine, audio pour les N1', 'à préparer'],
    ['Géographie', 'Plan de Moulins (un par groupe) et photographie aérienne du quartier de l\'école (Géoportail, geoportail.gouv.fr, à imprimer ou projeter)', 'à fournir'],
  ],
  seances: [
    verbeDuJour(QUITTER, PHRASE,
      'Fait lire « a quitté » : avoir bloque l\'accord, quitté ne prend ni e ni s. ⚠ qu garde son u à toutes les formes : nous quittons, il quitta, ils quittèrent (jamais « quitons »). Deux t partout. Colonne -er du présent : je quitte, tu quittes, il quitte.'),
    {
      h: '8h40-8h55', dom: 'Dictée réflexive', titre: 'le groupe nominal ; participe passé avec avoir',
      comp: 'Orthographe grammaticale : accords dans le groupe nominal, accord du participe passé selon l\'auxiliaire (Brissaud et Cogis)',
      obj: 'Repérer les deux groupes nominaux et justifier leurs accords ; expliquer pourquoi « quitté » ne s\'accorde pas ; CM2 : nommer le complément du nom « de New York ».',
      crit: ['grand accordé avec le nom paquebot (masculin singulier), chaîne tracée', 'quitté écrit é, justification : « avoir bloque l\'accord »', 'New York avec deux majuscules (nom propre)', 'CM2 : « de New York » complète le nom port ; il ne change pas son accord'],
      mat: 'Cahier d\'essai ; codes d\'accord de la classe (flèches) ; affiche « avoir bloque, être laisse passer » ; pas de fiche',
      ref: 'Brissaud et Cogis (dictée réflexive, négociation graphique) ; progression de grammaire P2 : le groupe nominal, chaînes d\'accord (observation du corpus demain)',
      coop: 'Négociation à égalité en binômes, puis confrontation collective des variantes',
      phases: [
        ['Dictée', '3 min', `Dicte : « ${PHRASE} » (écrit New York au tableau si on le demande : on n\'évalue pas l\'anglais)`, 'Écrivent seuls'],
        ['Binômes', '4 min', '« Comparez, entourez ce qui diffère, mettez-vous d\'accord et préparez une justification. »', 'Discutent, justifient'],
        ['Collectif', '8 min', 'Écrit les variantes sans juger. Fait encadrer les GN (le grand paquebot ; le port de New York) et tracer la chaîne le → grand ← paquebot : c\'est le nom qui commande. « Quel est l\'auxiliaire de a quitté ? » Avoir bloque l\'accord. Contraste oral : « Les passagers sont montés sur le pont » (phrase de demain : être laisse passer). CM2 : qu\'est-ce qui complète le nom port ? de New York, introduit par la préposition de.', 'Encadrent les GN, tracent les flèches, entourent l\'auxiliaire'],
      ],
      corrige: [PHRASE, 'Erreurs attendues : « quité » (un seul t), « à quitté » (a / à : remplacer par avait), « quitter » (infinitif : remplacer par un verbe du 3e groupe, « a pris »), « paquebo », « grand » au féminin par attraction de « la » mal entendu, « new york » sans majuscules.', 'Le paquebot : mot de la mer (réseau lexical de la période, vendredi).'],
    },
    {
      garder: true, h: '8h55-9h10', dom: 'Calcul mental', titre: 'calcul réfléchi : des dixièmes aux unités (34/10 = 3,4) ; × 10 et : 10 sur les décimaux',
      comp: 'Calculer mentalement : faits numériques, connaissances de numération, procédures à automatiser (programmes 2025)',
      obj: 'Trouver, comparer et nommer une procédure pour écrire une fraction décimale avec une virgule (CM1 : dixièmes ; CM2 : centièmes et millièmes) ; appliquer × 10 et : 10 (CM2 : 100, 1 000) sur les décimaux.',
      crit: ['la procédure est dite avec les mots de la classe (« 10 dixièmes font une unité »)', 'pas de « on ajoute un zéro » sur un décimal', '9 réponses justes sur 12'],
      mat: 'Ardoises ; bandes unité partagées en 10 et en 100 (celles de la semaine dernière) ; tableau de numération affiché ; pas de fiche',
      ref: 'Butlen et Pézard (calcul réfléchi : recherche, comparaison, dénomination des procédures) ; Charnay ; faits usuels du cadrage',
      coop: 'On compare son ardoise avec son voisin avant de la lever ; on explique sa procédure, pas seulement le résultat',
      phases: [
        ['Problème', '2 min', 'Écrit CM1 : « 34/10 = … unités et … dixièmes » ; CM2 : « 347/100 = … unités et … centièmes ; et 3 047/1 000 ? ». « Sans poser de calcul. » Ceux qui le savent peuvent écrire avec une virgule.', 'Cherchent sur l\'ardoise'],
        ['Comparaison', '6 min', 'Affiche trois procédures : « 10 dixièmes font 1 unité, 30 dixièmes font 3 unités, il reste 4 dixièmes » (vérifiée avec les bandes) ; « 34 : 10 = 3,4, les chiffres glissent d\'un rang » ; « je mets la virgule avant le dernier chiffre ». Discute la troisième avec un contre-exemple : 5/100 = 0,05 (deux chiffres après la virgule pour les centièmes). Nomme la procédure : faire des unités avec les dixièmes (les centièmes). Ne pas institutionnaliser l\'écriture à virgule ici : c\'est la séance de 10h30.', 'Argumentent, montrent sur la bande'],
        ['Application', '2 min', `Dicte les calculs 1 à 6 de chaque niveau. CM1 : ${enon(P1, 0, 6)}. CM2 : ${enon(P2, 0, 6)}.`, 'Ardoise levée'],
        ['Flash de faits', '5 min', `Dicte les calculs 7 à 12 (5 s chacun). CM1 : ${enon(P1, 6, 12)}. CM2 : ${enon(P2, 6, 12)}.`, 'Ardoise levée'],
      ],
      diff: [['Table d\'appui', 'bande unité partagée en 10 et tableau de numération individuels, au choix'], ['Pour aller plus loin', 'CM1 : 125/10 = … ; CM2 : 5/1 000 = 0,…']],
      corrige: ['Problème : CM1 34/10 = 3 unités et 4 dixièmes = 3,4 ; CM2 347/100 = 3 unités et 47 centièmes = 3,47 ; 3 047/1 000 = 3 unités et 47 millièmes = 3,047. Pour aller plus loin : 125/10 = 12,5 ; 5/1 000 = 0,005.', `Réponses CM1 : ${rep(P1)}.`, `Réponses CM2 : ${rep(P2)}.`],
      note: 'Calculs 1 à 12 générés par le générateur de procédures de la classe (graine CJ-P2S5-Lundi), chacun vérifié en arithmétique exacte. Si 3 047/1 000 bloque les CM2, le garder comme question ouverte pour 10h30.',
    },
    {
      h: '9h10-9h55', dom: "Production d'écrits", titre: '« Ils tirèrent un trait. »',
      comp: 'Produire des écrits en s\'appropriant les différentes dimensions de l\'activité d\'écriture (programmes 2025)',
      obj: 'Choisir un sens de l\'expression (sens figuré « tirer un trait sur », renoncer ou oublier ; sens propre, tracer une ligne ; sens ancien, lancer une flèche), le tenir dans tout le récit et faire comprendre au lecteur pourquoi les personnages le font.',
      crit: ['la phrase est intégrée à l\'endroit choisi', 'le sens choisi est tenu jusqu\'au bout', 'le lecteur comprend sur quoi (ou pourquoi) ils « tirent un trait » : chaîne de « pourquoi ? »', 'ils sont plusieurs : le pluriel est tenu (ils, leurs)'],
      mat: 'Carte d\'écrivain (support de la classe) ; version aménagée imprimée ; cahier de l\'écrivain ; carte du réseau « la mer et l\'île » (cahier de lexique) ; dictionnaire',
      ref: 'Kervyn (écriture longue, réécriture différée, 4 points annotés) ; film mental (Cèbe et Goigoux) ; compétence « phrases inductrices », période 2 : polysémie, sens propre et sens figuré (réseau lexical de la période)',
      fiche: 'Version aménagée seulement',
      coop: 'Pitch en binôme ; pendant l\'écriture, aide sur demande et table d\'appui (dictée à l\'adulte pour qui la demande)',
      phases: [
        ['Découverte orale', '8 min', 'Écrit « Ils tirèrent un trait. » « Que peut-il se passer ? » Fait chercher les sens : tracer une ligne (sur le sable, sur une carte, sur une liste) ; « tirer un trait sur » quelque chose, c\'est décider de ne plus y penser, d\'y renoncer (une dispute, un rêve, une dette) ; au temps des châteaux forts, un trait est aussi une flèche (on « tire un trait » avec un arc). Vérifie dans le dictionnaire. Trois cartes au tableau : tracer, renoncer, lancer une flèche. Fait remarquer « ils » : qui sont-ils ?', 'Proposent des situations, les classent'],
        ['Carte d\'écrivain', '7 min', '« Choisis ton sens. Qui sont-ils ? Où est la caméra ? Que s\'est-il passé juste avant ? Que changent-ils après avoir tiré ce trait ? »', 'Remplissent la carte : sens, personnages, lieu, moment, avant, après'],
        ['Pitch', '5 min', 'Fait raconter trois pitchs, un par sens si possible ; relance « pourquoi ? » jusqu\'à ce que la raison soit claire.', 'Racontent en trois phrases'],
        ['Écriture', '20 min', 'Circule ; tient la table d\'appui (dictée à l\'adulte).', 'Écrivent dans le cahier de l\'écrivain'],
        ['Clôture', '5 min', 'Ramasse pour annoter (4 points au plus) avant la réécriture de vendredi.', 'Relisent : ma phrase est-elle dedans ? mon lecteur sait-il pourquoi ?'],
      ],
      diff: [['Version aménagée', 'amorces, banque de mots, longueur réduite (au choix)'], ['Défi (ouvert à tous)', 'jouer sur les deux sens : le lecteur croit à un trait tracé, puis comprend à la fin qu\'ils renoncent (ou l\'inverse)']],
      corrige: ['Pistes : deux amis brouillés depuis la rentrée tracent ensemble une ligne dans le sable, puis l\'effacent : ils tirent un trait sur leur dispute (les deux sens à la fois) ; des pêcheurs qui ne retrouvent pas leur filet perdu dans la tempête décident d\'y renoncer ; des enfants tracent la ligne d\'arrivée d\'une course sur la plage ; des archers d\'un château fort tirent un trait vers la cible du tournoi.', 'Mots utiles : renoncer, oublier, pardonner, se réconcilier, effacer, tourner la page ; la craie, le bâton, la règle, la ligne ; l\'arc, la flèche, la cible, le rempart.', 'Relances : « Qui sont-ils ? Sur quoi tirent-ils un trait ? Pourquoi maintenant ? Que font-ils juste après ? »'],
      eval: 'Phrase intégrée, cohérence du sens choisi, raison compréhensible ; longueur comparée à la production de jeudi dernier.',
      note: 'Lien possible avec le chapitre 15 (Merry et sa mère) : ne pas l\'annoncer, il se lit en fin de matinée. « Tirer un trait sur » ira sur la carte du réseau lexical (sens figuré), vendredi.',
    },
    { h: '9h55-10h15', dom: 'Problème du jour' },
    {
      h: '10h30-11h10', dom: 'Mathématiques', titre: 'de la fraction décimale à l\'écriture à virgule : situation de recherche (le message en 5 cases)',
      comp: 'Comprendre et utiliser les nombres décimaux : lien entre fractions décimales et écriture à virgule, valeur des chiffres selon leur rang (programmes 2025)',
      obj: `Envoyer à un autre binôme un nombre donné sous forme décomposée (3 + 4/10 + 7/100) avec un message de ${MSG.CM1.cases} cases au plus (CM2 : ${MSG.CM2.cases} cases, jusqu'aux millièmes), un seul signe par case, de façon qu'il retrouve exactement la décomposition ; découvrir que l'écriture à virgule dit tout en peu de signes, à condition de respecter les rangs (zéros compris).`,
      crit: ['les messages sont décodés sans erreur par l\'autre binôme', 'le rôle de la virgule est expliqué : elle sépare les unités des dixièmes', 'chaque chiffre après la virgule est relié à son rang (dixièmes, centièmes, CM2 millièmes), le zéro garde la place'],
      mat: 'Par binôme : la fiche « Le message en cases » de son niveau et ses quatre étiquettes de nombres (fiche « Étiquettes », à découper : équipe Rouge ou Bleue) ; bandes unité de la semaine dernière ; affiche du tableau de numération (unités, dixièmes, centièmes, millièmes) montrée seulement à la mise en commun',
      ref: 'Brousseau (situation de communication : la décomposition, procédure connue, ne tient pas dans le message ; la fraction non plus) ; Perrin-Glorian (des fractions décimales aux décimaux) ; ERMEL CM1-CM2',
      fiche: 'CM1 et CM2 + étiquettes à découper',
      coop: 'Binômes de même niveau associés deux à deux (Rouge et Bleu) : on écrit, on échange, on décode, puis on se retrouve pour vérifier ensemble',
      phases: [
        ['Rappels', '8 min', 'Correction collective de l\'évaluation du problème du jour de vendredi 27 novembre (à la boulangerie) : deux procédures comparées, 5 min. Flash géométrie (3 min) : projette quatre quadrilatères (dont un carré posé sur la pointe) : « Combien d\'angles droits ? Lesquels ont leurs côtés égaux ? » Vérification à l\'équerre (préparation de jeudi).', 'Comparent leur procédure, répondent'],
        ['Consigne', '4 min', `Distribue les étiquettes cachées : « Votre binôme doit envoyer ces nombres à l'équipe d'en face. Chaque message a ${MSG.CM1.cases} cases (CM2 : ${MSG.CM2.cases}) ; un chiffre ou un signe par case. L'autre équipe doit pouvoir réécrire exactement votre nombre. » Fait essayer collectivement avec 2 + 3/10 : pourquoi « 2 + 3/10 » ne tient pas ?`, 'Lisent la consigne, regardent leurs étiquettes sans les montrer'],
        ['Écriture des messages', '8 min', 'Ne valide pas. Observe : qui écrit 347/100 (7 signes : trop long), qui invente un code (3u47), qui utilise la virgule. Relance : « Ton message se lira-t-il sans ton étiquette ? »', 'Écrivent leurs quatre messages, les échangent'],
        ['Décodage', '6 min', 'Les équipes décodent les messages reçus, puis se retrouvent et comparent avec l\'étiquette d\'origine.', 'Décodent, vérifient, repèrent les messages ratés'],
        ['Mise en commun', '10 min', 'Fait présenter un message réussi et un message raté (souvent 1 + 8/100 envoyé « 1,8 », CM2 4/10 + 6/1 000 envoyé « 0,46 »). Montre le tableau de numération : la virgule se place juste après le chiffre des unités ; le 1er chiffre après la virgule compte les dixièmes, le 2e les centièmes, le 3e les millièmes ; le zéro garde la place vide. Fait écrire 3 + 4/10 + 7/100 = 347/100 = 3,47. Institutionnalisation demain.', 'Présentent, contestent, placent les chiffres dans le tableau'],
        ['Bilan', '4 min', 'Note au tableau ce qu\'on a découvert. Question du jour : « 1,08 et 1,8 : est-ce le même nombre ? »', 'Recopient la question du jour, y répondent'],
      ],
      diff: [['Table d\'appui', 'deux étiquettes seulement (les deux premières) ; tableau de numération sous les yeux dès le début'], ['CM2', 'six cases, millièmes et zéros intercalés (1 + 7/1 000, 20 + 3/1 000)'], ['Pour aller plus loin', 'trouver le plus long nombre qu\'on peut envoyer en 5 cases ; écrire 12 + 5/100 avec la virgule et avec une seule fraction']],
      corrige: [
        'Rappels : vendredi 27 novembre, évaluation (à la boulangerie) : ★ 450 + 600 = 1 050 m, 1 550 − 1 050 = 500 m (il reste 500 m) ; ★★ 3 km = 3 000 m, 3 000 + 1 050 + 2 350 = 6 400 m, 10 km = 10 000 m, 10 000 − 6 400 = 3 600 m (le four à 260 °C est une donnée inutile) ; ★★★ 4,9 km = 4 900 m, 4 900 + 750 + 1 530 = 7 180 m, 12 000 − 7 180 = 4 820 m (l\'heure d\'ouverture est inutile).',
        `CM1 (${MSG.CM1.cases} cases) : ${listeCorr('CM1')}.`,
        `CM2 (${MSG.CM2.cases} cases) : ${listeCorr('CM2')}.`,
        'Fractions trop longues pour le message : 347/100 (7 signes), 108/100, 2 345/1 000 (9 signes). Codes acceptables s\'ils sont décodés (3u47) : on les garde comme preuve que la virgule joue le rôle du « u ».',
        'Question du jour : non. 1,08 = 1 + 8/100 ; 1,8 = 1 + 8/10 = 1 + 80/100 : 1,8 est plus grand.',
      ],
      note: 'Erreurs attendues : oublier le zéro (1,8 pour 1 + 8/100 ; 0,46 pour 4/10 + 6/1 000), écrire le dénominateur après la virgule (3,100), lire 14,5 comme « 14 virgule 5 centièmes ». Les garder pour la mise en commun : ce sont elles qui justifient les rangs. Lien avec la monnaie (problème du jour de la semaine : 18,90 €) seulement au bilan.',
    },
    {
      h: '11h10-11h45', dom: 'Lecture', titre: 'Lucy Lost : rappel des chapitres 11 à 14, puis chapitre 15 « Océan Atlantique, mai 1915 : Torpille ! Torpille ! » (pivot), temps 1 à 3',
      comp: 'Comprendre un texte littéraire et l\'interpréter (Goigoux et Cèbe, Lector et Lectrix) ; focus de la période : états mentaux des personnages',
      obj: 'Comprendre que le récit change de lieu, d\'époque et de narratrice (Merry, à bord du paquebot, en mai 1915) ; relier des indices de ce chapitre aux chapitres déjà lus ; justifier son avis au débat par une phrase du texte et sa page.',
      crit: ['l\'élève sait qui raconte, où et quand', 'chaque réponse du QCM est justifiée par une phrase et une page', 'au débat, l\'élève appuie son avis sur sa citation'],
      mat: 'Frise des deux histoires (affiche de la classe) ; textes adaptés du chapitre 15 (●, ●●, ●●●) : Lucy-Lost/1_Textes_adaptes/15_Lucy-Lost_chapitre.docx ; QCM N1, N2, N3 : Lucy-Lost/2_Comprehension/15_Lucy-Lost_chapitre.docx ; livre ; audio pour la table d\'appui ; carnet de chasse de la semaine (chapitre 15)',
      ref: 'Dossier Lucy Lost de la classe, version enseignant du chapitre 15 ; Giasson (liens entre les parties du récit) ; Goigoux et Cèbe ; Tauveron (débat interprétatif, le lecteur enquêteur)',
      fiche: 'Carnet de chasse (tous) ; QCM N1, N2, N3 (fichier séparé du dossier)',
      coop: 'Groupes hétérogènes de quatre avec rôles (lecteur, gardien des citations, secrétaire, porte-parole) pour le débat ; table d\'appui pour lire avec l\'enseignant',
      phases: [
        ['Temps 1 · rappel', '10 min', 'Rappel collectif des chapitres 11 à 14, lus à la maison : récit à plusieurs voix, un élève par chapitre, les autres complètent ; on complète la frise des deux histoires. Vérifie que chacun a compris (garde-fou : une lecture à la maison n\'est jamais un prérequis non vérifié) ; ceux qui n\'ont pas lu écoutent le rappel, puis le résumé illustré. Accueille les hypothèses sur le lien entre les deux histoires sans les confirmer.', 'Racontent, complètent la frise'],
        ['Temps 2 · lecture', '12 min', 'Annonce : « On quitte l\'île : quelqu\'un d\'autre raconte, ailleurs et à une autre date. Cherchez qui, où et quand. » Lecture du chapitre en entier en classe (pivot, garde-fou du cadrage). Table d\'appui : lecture magistrale ou audio, texte ● sous les yeux, ouverte à tous ; l\'élève choisit sa version, l\'enseignant conseille.', 'Lisent leur version ; notent qui, où, quand'],
        ['Chasse au mot', '2 min', chasse('Lundi') + ' Après la lecture, comme la semaine dernière : le carnet porte sur le chapitre 15.', 'Cherchent, notent le mot, la page et leurs critères'],
        ['Temps 3 · QCM', '5 min', 'QCM réduit aux questions clés (qui raconte, où, quand, les personnes à bord), dont la question à débat ; une réponse = une citation + une page. Le reste du QCM et les rituels ouvrent la séance de vendredi (temps 4).', 'Répondent seuls, puis comparent en binômes'],
        ['Débat', '6 min', 'Question du dossier : « Merry a-t-elle raison de crier à sa mère : « Ce sera ta faute » ? » Fait défendre chaque position par une citation ; ne tranche pas (la culpabilité de Merry reste une question ouverte) ; le secrétaire note les arguments pour vendredi.', 'Débattent à partir des désaccords'],
      ],
      corrige: ['Corrigés complets des QCM N1, N2, N3 et réponses attendues au débat : version enseignant du fichier 15_Lucy-Lost_chapitre.docx (non reproduite ici : texte protégé, hors du dépôt).', 'Chasse au mot (relevés vérifiés dans le chapitre 15, plan_P2) : CM1, un GN avec un adjectif au masculin pluriel : « les grands navires » ; CM2, un complément du nom introduit par « de » : « sa table de chevet », « ces nappes de brouillard ».'],
      note: 'Vigilance (version enseignant) : ne pas annoncer la suite ; laisser la culpabilité de Merry comme une question ouverte. Le torpillage du Lusitania (7 mai 1915) est un fait historique : accueillir ce que savent les élèves, rester sobre ; la fin du chapitre est très angoissante : penser aux élèves sensibles, dire que la lecture continue dès jeudi (lecture offerte du chapitre 16). Temps serré (chapitre long, 2 séances au dossier) : le rappel (10 min) est pris sur le temps 3 ; QCM complet et activités du temps 5 vendredi 14h15.',
    },
    {
      h: '11h45-12h00', dom: 'Anglais', titre: 'rituel et réactivation : Stick Man\'s family',
      comp: 'Comprendre, réagir et parler en interaction orale (CECRL A1)',
      obj: 'Réactiver le début de Stick Man (la famille de Stick Man, ce qu\'il fait le matin) et les possessifs his / her avant la suite du voyage demain.',
      crit: ['nomme les membres de la famille de Stick Man (wife, children)', 'deux phrases correctes à l\'oral avec his ou her'],
      mat: 'Album Stick Man (Julia Donaldson, illustrations Axel Scheffler) ; flashcards des personnages et des lieux de l\'album ; flashcards de la famille (mother, father, sister, brother) ; pas de fiche',
      ref: 'Ellis et Brewster (storybook approach : récupération espacée avant la suite de l\'album) ; phonologie de la période : th (mother, father, brother, three)',
      coop: 'Binômes : on se pose la question à tour de rôle, on s\'aide à dire',
      phases: [
        ['Rituel', '3 min', '« What day is it today? What\'s the weather like? What\'s the date? » (the thirtieth of November : th !)', 'Répondent'],
        ['Rappel de l\'album', '6 min', 'Montre trois doubles pages déjà lues, sans le texte : « Who is it? Where is he? » Fait redire les mots clés de l\'album déjà rencontrés.', 'Nomment, miment'],
        ['His / her', '6 min', 'Montre la famille de Stick Man : « This is Stick Man. This is his wife. These are his children. » Puis la femme : « This is her husband. » En binômes, avec les flashcards : l\'un montre, l\'autre dit une phrase avec his ou her.', '« This is his wife. »'],
      ],
      diff: [['CM2', 'ajouter un comparatif : « Stick Man is taller than his children. »'], ['Table d\'appui', 'phrase modèle écrite au tableau']],
      note: 'On n\'utilise que les images et les mots de l\'album déjà lus en classe (pas de texte de l\'album recopié sur une fiche : droits d\'auteur).',
    },
    {
      h: '13h30-14h15', dom: 'Sciences', titre: 'conducteurs : seulement les métaux ? question, hypothèses, protocole',
      comp: 'Matière, énergie : conducteurs et isolants, rôle des composants d\'un circuit ; pratiquer une démarche d\'investigation (nouveau programme CM1 ; CM2 : circuit électrique et énergie)',
      obj: 'Revenir sur la conclusion du 19 novembre (« les conducteurs sont presque tous en métal ») avec des objets qui la mettent à l\'épreuve ; écrire une hypothèse argumentée pour chaque objet et concevoir le protocole du testeur pour jeudi.',
      crit: ['une prévision écrite pour chaque objet, avec une raison', 'le protocole précise comment on touche l\'objet avec les pinces (à quel endroit) et qu\'on refait l\'essai', 'la question est reformulée : « Seuls les métaux laissent-ils passer le courant ? Un objet en métal le laisse-t-il toujours passer ? »'],
      mat: 'Instruments météo ; conclusion de jeudi dernier (pannes) à dicter ; un circuit testeur montré (pile 4,5 V, lampe, trois fils, deux pinces crocodiles) ; objets nouveaux à observer sans tester : mine de crayon à papier (crayon taillé des deux côtés), canette en aluminium peinte, trombone plastifié, trombone nu, papier aluminium, pièce de 1 centime, gomme ; fiche « Seulement les métaux ? » (gardée pour jeudi) ; cahier d\'expériences',
      ref: 'La main à la pâte, « Électricité cycle 3 » (étape conducteurs et isolants ; séquence citée le 23 novembre : https://fondation-lamap.org/sites/default/files/sequence_pdf/electricite-cycle-3.pdf) ; nouveau programme : protocole, reproductibilité, rôles tournants ; Astolfi et Peterfalvi (obstacle : « conducteur = métal »)',
      fiche: 'Tous (gardée pour jeudi)',
      coop: 'Groupes hétérogènes de quatre, rôles tournants (monteur, testeur, secrétaire, porte-parole) : changer les rôles de la semaine dernière',
      phases: [
        ['Relevé météo', '5 min', 'Les responsables lisent le thermomètre, le pluviomètre et la manche à air.', 'Notent sur la fiche de relevé de la classe'],
        ['Trace écrite', '10 min', 'Dicte la conclusion de jeudi dernier (circuits en panne), voir « Trace écrite ».', 'Copient dans le cahier d\'expériences, collent la fiche des schémas'],
        ['Situation et question', '8 min', 'Rappelle la conclusion du 19 novembre : « Les conducteurs sont presque tous en métal. » Montre les objets : « Presque ? Est-ce que seuls les métaux laissent passer le courant ? Et un objet en métal le laisse-t-il toujours passer ? » Fait observer, toucher la peinture de la canette, regarder la mine du crayon.', 'Observent, reformulent la question'],
        ['Hypothèses', '12 min', 'Distribue la fiche.', 'Écrivent seuls une prévision par objet, avec une raison, puis comparent en groupe'],
        ['Protocole', '10 min', '« Comment tester un objet ? » Fait écrire en groupe le protocole : on vérifie d\'abord que le testeur marche (pinces l\'une contre l\'autre : la lampe brille) ; on serre l\'objet entre les deux pinces ; on note brille / brille faiblement / ne brille pas ; on refait l\'essai à un autre endroit de l\'objet (canette : côté peint, puis bord du trou ; trombone plastifié : au milieu, puis au bout).', 'Rédigent le protocole sur le cahier d\'expériences'],
      ],
      diff: [['Table d\'appui', 'quatre objets (mine, canette, trombone plastifié, papier aluminium) ; amorce « Je pense que la lampe va briller parce que… »'], ['CM2', 'expliquer avec le mot énergie pourquoi la lampe brille plus faiblement avec la mine de crayon']],
      trace: ['Pour qu\'une lampe brille, il faut une boucle fermée : la pile, les fils et la lampe sont reliés sans interruption, d\'une borne de la pile à l\'autre, et la pile n\'est pas usée.', 'Une lampe dévissée, un fil coupé ou mal relié, un interrupteur ouvert ouvrent la boucle : la lampe ne brille pas.', 'On représente un circuit par un schéma normalisé (symboles de la pile, de la lampe, de l\'interrupteur, fils en traits droits).'],
      corrige: ['Résultats attendus jeudi : mine de crayon (graphite, pas un métal) : la lampe brille faiblement : conducteur ; canette : ne brille pas sur la peinture (la peinture est isolante), brille sur le métal nu (bord du trou, dessous gratté) ; trombone plastifié : ne brille pas au milieu (gaine isolante), brille si le métal du bout est à nu ; trombone nu, papier aluminium, pièce de 1 centime : brille ; gomme : ne brille pas.', 'Conclusion visée jeudi : presque tous les conducteurs de la classe sont des métaux, mais le graphite de la mine conduit aussi ; un objet en métal recouvert de peinture ou de plastique ne laisse pas passer le courant là où il est recouvert (c\'est le principe de la gaine du fil).'],
      note: 'Sécurité : piles uniquement, jamais de prise électrique ; ne jamais relier directement les deux bornes de la pile (court-circuit : la pile chauffe) ; mine de crayon : manipuler sans la casser. Choix de la soirée : le classement de base conducteurs / isolants a été fait le 19 novembre (12 objets) ; cette semaine, on met la conclusion à l\'épreuve avec des objets nouveaux plutôt que de refaire le même classement.',
    },
    {
      h: '14h15-14h30', dom: 'Orthographe', titre: 'le son [ɑ̃] (1/4) : le grand corpus, chercher et classer',
      comp: 'Orthographe lexicale : correspondances phonème-graphèmes, régularités de position ; écrire sans erreur les mots fréquents (programmes 2025, Éduscol)',
      obj: 'Classer librement, en groupe, un grand corpus de 48 mots (dont 3 intrus) et nommer chaque groupe de mots ; repérer les mots où l\'on voit en ou em sans entendre [ɑ̃] ; copier les dix mots de la semaine.',
      crit: ['chaque groupe de mots a un nom (une graphie)', 'le classement est justifié par ce qu\'on voit et ce qu\'on entend', 'les intrus sont mis à part avec une raison', 'copie flash : dix mots justes'],
      mat: 'Corpus de 48 mots en étiquettes, un jeu par groupe de quatre (fiche « Le grand corpus », à découper) ; feuille « Notre classement » ; répertoire orthographique ; affiche des dix mots (cachée, puis montrée 10 s pour la copie flash)',
      ref: 'Démarche inductive (Brissaud et Cogis : observer, classer, formuler, éprouver) ; Catach ; analyse de fréquence de la classe (gen_annee.py, S12) ; Connac (groupes hétérogènes)',
      fiche: 'Un jeu d\'étiquettes et une feuille de classement par groupe',
      coop: 'Groupes hétérogènes de quatre : chacun doit pouvoir justifier un groupe de mots à la mise en commun',
      phases: [
        ['Remémoration', '2 min', 'Dictée flash de trois mots de la semaine dernière : très, même, la lumière.', 'Écrivent, vérifient au répertoire'],
        ['Classement en groupes', '9 min', '« Classez ces mots comme vous voulez, puis donnez un nom à chaque groupe. Attention : trois mots ne vont avec aucun autre. » Ne donne ni le son ni les graphies. Relance : « Lisez-les à voix haute : qu\'est-ce qui est pareil ? Qu\'est-ce qui vient après le m ? »', 'Lisent, classent, collent ou recopient, nomment leurs groupes'],
        ['Premier partage', '2 min', 'Chaque groupe annonce le nom de ses groupes et ses intrus ; garde les feuilles pour demain (constats et trace).', 'Annoncent'],
        ['Copie flash', '2 min', 'Montre les dix mots 10 secondes, mot par mot, puis les cache : ' + O.dixMots.join(', ') + ' ; CM2 : + ' + O.cm2Plus.join(', ') + '.', 'Regardent, épellent dans leur tête, écrivent'],
      ],
      diff: [['Table d\'appui', 'les 24 premières étiquettes ; lecture à voix haute par l\'enseignant'], ['CM2', 'trouver les mots qui vont dans deux groupes et ce qui vient après em, am']],
      corrige: [
        `Classement attendu : en (${groupe('en').length} mots) : ${groupe('en').join(', ')} ; an (${groupe('an').length}) : ${groupe('an').join(', ')} ; em (${groupe('em').length}) : ${groupe('em').join(', ')} ; am (${groupe('am').length}) : ${groupe('am').join(', ')}.`,
        `Dans deux groupes : ${DEUX.join(', ')}.`,
        'Intrus : chien (en fait [ɛ̃]), femme (em fait [a]), ils parlent (-ent ne se prononce pas : verbe au pluriel).',
        'Constat à préparer pour demain : em, am toujours devant m, b, p (temps, longtemps, chambre, campagne, semblait, ensemble, jambes).',
        'Dix mots : ' + O.dixMots.join(', ') + ' ; CM2 : + ' + O.cm2Plus.join(', ') + ' ; élèves fragiles : les six premiers.',
      ],
      note: 'Pas d\'étiquette « ent » à part : -ent final de vent, argent, présent, moment se range avec en (on voit en, on entend [ɑ̃]) ; le contraste avec « ils parlent » est l\'objet de demain.',
    },
    {
      h: '14h30-14h45', dom: 'Conjugaison', titre: 'le présent : construire la colonne ⚠ (aller, faire, dire, pouvoir, vouloir)',
      comp: 'Maîtriser la morphologie verbale écrite du présent (programmes 2025)',
      obj: 'Mettre à l\'épreuve les trois colonnes du tableau du présent avec cinq verbes très fréquents, repérer les formes qui n\'y entrent pas et les écrire dans la colonne ⚠ (je vais, il va ; je peux, je veux ; vous faites, vous dites ; ils vont, ils font).',
      crit: ['l\'infinitif de chaque forme est retrouvé', 'pour chaque forme, l\'élève dit si elle entre dans une colonne, et laquelle', 'les formes ⚠ sont écrites sans erreur : vais, peux, veux (x), faites, dites, vont, font'],
      mat: 'Fiche « Le présent : la colonne ⚠ » ; tableau du présent de la classe (trois colonnes et colonne ⚠, à compléter) ; affiche des verbes de la période',
      ref: 'Gourdet : la plus grande récurrence construit la règle, les formes qui y échappent sont rangées à part ; tableau du présent de Pierre (3 colonnes et colonne ⚠)',
      fiche: 'Tous',
      coop: 'Binômes : on se met d\'accord sur la colonne avant la mise en commun',
      phases: [
        ['Observation', '5 min', 'Distribue la fiche. « Surlignez le verbe, écrivez son infinitif. Entre-t-il dans une de nos trois colonnes ? »', 'Surlignent, cherchent l\'infinitif, testent les colonnes'],
        ['Mise en commun', '6 min', 'Trie au tableau : je fais, tu fais, il fait, je dis, il dit entrent dans « tous les autres » (-s, -s, -t) ; aller n\'entre pas dans la colonne -er (je vais, tu vas, il va) ; pouvoir, vouloir prennent un x (je peux, tu veux) ; vous faites, vous dites ne finissent pas en -ez ; ils vont, ils font finissent en -ont. Fait écrire ces formes dans la colonne ⚠.', 'Classent, complètent le tableau de la classe'],
        ['Entraînement', '4 min', 'Exercice 3 de la fiche ; CM2 : exercice 4.', 'Écrivent, vérifient au tableau'],
      ],
      corrige: [
        'Ex. 1 : je vais (aller, ⚠) ; il dit (dire, -s -s -t) ; vous faites (faire, ⚠) ; vous dites (dire, ⚠) ; je peux (pouvoir, ⚠ x) ; il veut (vouloir, -t) ; ils font (faire, ⚠ -ont) ; ils vont (aller, ⚠ -ont) ; elles peuvent (pouvoir, -ent, radical peuv-) ; tu veux (vouloir, ⚠ x).',
        'Ex. 2 : aller : je vais, tu vas, il va, nous allons, vous allez, ils vont. faire : je fais, tu fais, il fait, nous faisons, vous faites, ils font. dire : je dis, tu dis, il dit, nous disons, vous dites, ils disent. pouvoir : je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent. vouloir : je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent.',
        'Ex. 3 : Je vais sur la grève. Vous faites un feu. Il dit la vérité. Nous pouvons nager. Tu veux du thé ? Ils vont à la pêche. Vous dites merci.',
        'Ex. 4 (CM2) : « vous disez » et « vous faisez » sont faux : vous dites, vous faites (comme vous êtes) ; mais vous prédisez (prédire) et vous contredisez : ⚠ seul dire (et redire) fait vous dites.',
      ],
      note: 'Le cadrage veut un corpus tiré d\'abord du roman : les formes de ces verbes relevées dans les chapitres déjà lus de Lucy Lost sont en attente (texte non disponible ici) ; les phrases de la fiche sont écrites par Claude, dans l\'univers du roman, et seront enrichies par celles que les élèves trouveront. Entraînement mardi 15h45.',
    },
    {
      h: '14h45-15h00', dom: 'EPS', titre: 'parcours athlétique : allure régulière',
      comp: 'Produire une performance optimale, mesurable à une échéance donnée : courir à allure régulière (programme d\'EPS cycle 3)',
      obj: 'Choisir son temps de tour cible et le tenir trois tours de suite, à 3 secondes près.',
      crit: ['trois temps de tour à moins de 3 s du temps cible', 'le temps cible est choisi à partir du temps de la semaine dernière'],
      mat: 'Plots, chronomètres, feuille des temps de tour (celle de la semaine dernière) ; pas de fiche',
      coop: 'Binômes coureur / observateur : l\'observateur annonce le temps de chaque tour, puis on échange',
      phases: [
        ['Échauffement', '3 min', 'Trottinement, montées de genoux.', 'S\'échauffent'],
        ['Parcours', '12 min', 'Chaque coureur annonce son temps cible (feuille de la semaine dernière) ; trois tours, rôles inversés.', 'Courent, comparent leur temps de tour au temps cible'],
      ],
      note: 'Si la météo ne le permet pas : activité calme en classe (étirements, jeu du miroir).',
    },
    {
      h: '15h00-16h00', dom: 'Géographie', titre: 'se déplacer (1) : comment nous déplaçons-nous chaque jour ? (enquête et plan)',
      comp: 'Se repérer dans l\'espace : lire un plan, localiser ; comprendre qu\'un espace est organisé ; raisonner, justifier (programme de géographie du cycle 3, thème « Se déplacer », commun aux deux niveaux cette année)',
      obj: 'Mener une enquête sur les déplacements de la classe pour venir à l\'école (mode, durée, distance), la représenter dans un tableau et un diagramme, la relier au plan de Moulins et expliquer pourquoi on ne se déplace pas tous de la même façon.',
      crit: ['l\'enquête de la classe est complète et le tableau juste (total = nombre d\'élèves présents)', 'son domicile (ou sa rue) et l\'école sont repérés sur le plan, sans donner son adresse', 'deux raisons des choix de déplacement sont données (distance, temps, coût, sécurité)'],
      mat: 'Fiche « Comment venons-nous à l\'école ? » ; plan de Moulins (un par groupe) et photographie aérienne du quartier de l\'école (Géoportail, geoportail.gouv.fr) ; gommettes ; affiche du tableau de la classe',
      ref: 'Éduscol, ressource CM2 « Se déplacer » (https://eduscol.education.fr/document/16768/download, lien vérifié le 29 novembre) ; démarche du programme : partir de l\'espace vécu, prélever des informations, mettre en relation ; lien avec les mathématiques (tableau et diagramme en barres)',
      fiche: 'CM1 et CM2 (question 6 pour les CM2)',
      coop: 'Groupes de quatre : chacun place son trajet sur le plan du groupe ; un secrétaire par groupe pour le tableau',
      phases: [
        ['Question de départ', '5 min', 'Pose la question : « Comment nous déplaçons-nous chaque jour ? » Fait dire où l\'on va chaque jour (école, courses, activités, travail des parents).', 'Proposent'],
        ['Enquête individuelle', '8 min', 'Fait remplir la partie 1 de la fiche : mode de transport, durée estimée, avec qui.', 'Répondent'],
        ['Tableau de la classe', '12 min', 'Recense à main levée, mode par mode ; le secrétaire de chaque groupe vérifie le total. Fait construire le diagramme en barres (une case = un élève).', 'Complètent le tableau et le diagramme'],
        ['Sur le plan', '20 min', 'Projette la photographie aérienne puis le plan : repérer l\'école, les rues principales, l\'arrêt de bus le plus proche, les pistes cyclables s\'il y en a. Chaque élève place une gommette près de chez lui (une rue, pas d\'adresse) et trace son trajet au crayon.', 'Repèrent, placent, tracent'],
        ['Mise en relation', '15 min', 'Fait comparer : ceux qui viennent à pied habitent-ils plus près ? Pourquoi certains viennent en voiture ou en bus ? Construit avec la classe les raisons : distance, temps, coût, sécurité, horaires des parents. Trace écrite vendredi.', 'Comparent, justifient avec le plan'],
      ],
      diff: [['Table d\'appui', 'plan simplifié du quartier, trajet tracé avec l\'enseignant'], ['CM2', 'question 6 : avantages et inconvénients de chaque mode (temps, coût, pollution, santé)']],
      corrige: ['Réponses dépendant de l\'enquête de la classe. Attendus : le total du tableau égale le nombre d\'élèves présents ; le mode le plus fréquent est lu sur le diagramme ; les élèves qui habitent près de l\'école viennent plus souvent à pied ou à vélo, ceux qui habitent loin en voiture ou en bus.', 'Question 5 : la distance, le temps, le coût, la sécurité, les horaires et le trajet des parents (travail).', 'Question 6 (CM2) : à pied, à vélo : gratuit, bon pour la santé, ne pollue pas, mais lent et limité aux trajets courts ; voiture : rapide, pratique, mais coûteuse, polluante, embouteillages ; bus : moins cher par personne, moins polluant par voyageur, mais horaires et arrêts imposés.', 'Trace (vendredi) : « Nous nous déplaçons chaque jour pour aller à l\'école, travailler, faire des achats. À Moulins, on se déplace à pied, à vélo, en voiture ou en bus. Le choix dépend de la distance, du temps et du coût. »'],
      note: 'Discrétion : pas d\'adresse exacte sur le plan ni sur la fiche (une rue ou un quartier suffit) ; un élève qui ne veut pas placer son domicile place l\'école seulement. La ressource Éduscol est celle du CM2 (ancien programme) ; le thème « Se déplacer » est aussi au programme du CM1 cette année. Séance 2 (P2 S7) : se déplacer en France.',
    },
  ],
  fiches: [
    {
      dom: "Production d'écrits", niv: 'Version aménagée', n1: true, titre: 'Ma phrase : « Ils tirèrent un trait. »', b: [
        { t: 'texte', x: '**Ils tirèrent un trait.**', fill: 'FFF2CC' },
        { t: 'consigne', n: 1, x: 'Je choisis le sens de ma phrase. Je coche.' },
        { t: 'p', x: ['☐  Ils tracent une ligne (sur le sable, sur une carte).', '☐  Ils décident d\'oublier quelque chose, d\'y renoncer.', '☐  Ils lancent une flèche avec un arc.'] },
        { t: 'consigne', n: 2, x: 'Je choisis un début.' },
        { t: 'p', x: ['☐  Depuis la rentrée, Léo et Sami ne se parlaient plus…', '☐  Sur la plage, les enfants préparaient une grande course…', '☐  Au château, le tournoi des archers allait commencer…', '☐  J\'invente mon début.'] },
        { t: 'consigne', n: 3, x: 'Des mots pour m\'aider.' },
        { t: 'texte', x: 'une ligne · un bâton · le sable · la craie · oublier · pardonner · se réconcilier · effacer · renoncer · l\'arc · la flèche · la cible · viser', fill: 'FFF8E7' },
        { t: 'consigne', n: 4, x: 'J\'écris mon histoire.' },
        { t: 'lignes', n: 6 },
      ],
    },
    {
      dom: 'Mathématiques', niv: 'CM1 et CM2', titre: 'Étiquettes à découper (une équipe par binôme)', b: [
        { t: 'p', x: 'À découper par l\'enseignant : chaque binôme reçoit, face cachée, les quatre étiquettes de son équipe (Rouge ou Bleue) et ne les montre pas à l\'autre équipe.' },
        ...['CM1', 'CM2'].flatMap(niv => [
          { t: 'consigne', x: `${niv} · ${MSG[niv].cases} cases par message` },
          { t: 'table', center: true, big: true, w: [2550, 2550, 2550, 2550], h: 900, rows: ['Rouge', 'Bleu'].map(eq => MSG[niv][eq].map((n, i) => `${lettre(eq, i)} : ${decomp(n)}`)) },
        ]),
      ],
    },
    ...['CM1', 'CM2'].map(niv => ({
      dom: 'Mathématiques', niv, titre: `Le message en ${MSG[niv].cases} cases`, b: [
        { t: 'p', x: `Je dois envoyer mes nombres à l'autre équipe. Chaque message a **${MSG[niv].cases} cases** : un chiffre ou un signe par case. L'autre équipe doit retrouver exactement mon nombre.` },
        { t: 'consigne', n: 1, x: 'Mes messages' },
        { t: 'table', head: ['Étiquette', 'Mon message (une case par signe)'], w: [2000, 8200], h: 800, rows: [1, 2, 3, 4].map(() => ['……', Array(MSG[niv].cases).fill('☐').join('   ')]) },
        { t: 'consigne', n: 2, x: 'Les messages que j\'ai reçus : j\'écris le nombre avec des fractions.' },
        { t: 'table', head: ['Message reçu', 'Le nombre avec des fractions', 'Juste ?'], w: [2800, 5600, 1800], h: 800, rows: [1, 2, 3, 4].map(() => ['', '', '']) },
        { t: 'consigne', n: 3, x: 'Un message a raté ? Explique pourquoi.' },
        { t: 'lignes', n: 2 },
        { t: 'consigne', n: 4, x: niv === 'CM1' ? '1,08 et 1,8 : est-ce le même nombre ? Explique.' : '0,406 et 0,46 : est-ce le même nombre ? Explique.' },
        { t: 'lignes', n: 2 },
      ],
    })),
    carnet,
    {
      dom: 'Sciences', niv: 'Tous', titre: 'Seulement les métaux ?', b: [
        { t: 'p', x: 'Le 19 novembre, nous avons écrit : « Les conducteurs sont presque tous en métal. » **Presque ?** Seuls les métaux laissent-ils passer le courant ? Un objet en métal le laisse-t-il toujours passer ?' },
        { t: 'table', head: ['Objet', 'En quoi est-il fait ?', 'Je pense que la lampe… parce que…', 'Résultat (jeudi)'], w: [2300, 2000, 3800, 2100], h: 760, rows: ['la mine du crayon', 'la canette peinte', 'le trombone plastifié', 'le trombone nu', 'le papier aluminium', 'la pièce de 1 centime', 'la gomme'].map(x => [x, '', '', '']) },
        { t: 'consigne', n: 1, x: 'Notre protocole : comment tester un objet avec le testeur ? Où mettre les pinces ?' },
        { t: 'lignes', n: 3 },
        { t: 'consigne', n: 2, x: 'Jeudi, notre conclusion :' },
        { t: 'lignes', n: 2 },
      ],
    },
    {
      dom: 'Orthographe', niv: 'Groupe', titre: 'Le grand corpus : 48 mots à découper', b: [
        { t: 'table', center: true, big: true, w: [2550, 2550, 2550, 2550], h: 560, rows: (() => { const r = []; for (let i = 0; i < ETIQ.length; i += 4) r.push(ETIQ.slice(i, i + 4)); return r; })() },
      ],
    },
    {
      dom: 'Orthographe', niv: 'Groupe', titre: 'Notre classement', b: [
        { t: 'consigne', n: 1, x: 'Classez les 48 mots comme vous le voulez. Donnez un nom à chacun de vos groupes de mots.' },
        { t: 'table', head: ['Nom du groupe', 'Les mots du groupe'], w: [2600, 7600], h: 1250, rows: Array.from({ length: 6 }, () => ['', '']) },
        { t: 'consigne', n: 2, x: 'Trois mots ne vont avec aucun autre. Écrivez-les et dites pourquoi.' },
        { t: 'lignes', n: 2 },
        { t: 'consigne', n: 3, x: 'Un mot va dans deux groupes ? Écrivez-le ici.' },
        { t: 'lignes', n: 1 },
      ],
    },
    {
      dom: 'Conjugaison', niv: 'Tous', titre: 'Le présent : la colonne ⚠', b: [
        { t: 'consigne', n: 1, x: 'Surligne le verbe. Écris son infinitif. Entre-t-il dans une colonne de notre tableau ? Laquelle ?' },
        { t: 'table', head: ['Phrase', 'Infinitif', 'Colonne : -e -es -e · -ds -ds -d · -s -s -t · ⚠'], w: [4600, 2000, 3600], h: 380, rows: [
          'Je vais sur la grève.', 'Il dit la vérité.', 'Vous faites du bruit.', 'Vous dites merci au docteur.',
          'Je peux nager jusqu\'au rocher.', 'Il veut retrouver son nom.', 'Ils font de la musique.', 'Ils vont à la pêche.', 'Elles peuvent attendre.', 'Tu veux du thé ?'].map(x => [x, '', '']) },
        { t: 'consigne', n: 2, x: 'Complète la colonne ⚠ de notre tableau : conjugue au présent.' },
        { t: 'table', head: ['aller', 'faire', 'dire', 'pouvoir', 'vouloir'], w: [2040, 2040, 2040, 2040, 2040], h: 360, rows: ['je', 'tu', 'il', 'nous', 'vous', 'ils'].map(p => Array(5).fill(p + ' ……………')) },
        { t: 'consigne', n: 3, x: 'Écris le verbe au présent.' },
        { t: 'calc', cols: 2, x: ['Je (aller) ……………… sur la grève.', 'Vous (faire) ……………… un feu.', 'Il (dire) ……………… la vérité.', 'Nous (pouvoir) ……………… nager.', 'Tu (vouloir) ……………… du thé ?', 'Ils (aller) ……………… à la pêche.', 'Vous (dire) ……………… merci.'] },
        { t: 'consigne', n: 4, x: 'CM2 : « vous disez », « vous faisez » : vrai ou faux ? Corrige et explique. Et avec prédire ?' },
        { t: 'lignes', n: 1 },
      ],
    },
    {
      dom: 'Géographie', niv: 'CM1 et CM2', titre: 'Comment venons-nous à l\'école ?', b: [
        { t: 'consigne', n: 1, x: 'Mon enquête. Je coche et je complète.' },
        { t: 'p', x: ['Pour venir à l\'école, je viens :  ☐ à pied   ☐ à vélo ou à trottinette   ☐ en voiture   ☐ en bus   ☐ autrement : ………………', 'Mon trajet dure environ : ……… minutes.        Je viens :  ☐ seul(e)   ☐ avec un adulte   ☐ avec d\'autres enfants'] },
        { t: 'consigne', n: 2, x: 'Le tableau de la classe' },
        { t: 'table', head: ['À pied', 'Vélo, trottinette', 'Voiture', 'Bus', 'Autrement', 'Total'], w: [1700, 1700, 1700, 1700, 1700, 1700], h: 600, rows: [['', '', '', '', '', '']] },
        { t: 'consigne', n: 3, x: 'Le diagramme en barres de la classe (une case = un élève)' },
        { t: 'cadre', h: 2600 },
        { t: 'consigne', n: 4, x: 'Quel mode de déplacement est le plus utilisé dans la classe ? Le moins utilisé ?' },
        { t: 'lignes', n: 2 },
        { t: 'consigne', n: 5, x: 'Avec le plan : pourquoi ne venons-nous pas tous à l\'école de la même façon ? Donne deux raisons.' },
        { t: 'lignes', n: 3 },
        { t: 'consigne', n: 6, x: 'CM2 : un avantage et un inconvénient de la voiture, puis du vélo.' },
        { t: 'lignes', n: 2 },
      ],
    },
  ],
  // pour verif_lundi.py
  _verif: { MSG, GRAPHIES, ETIQ },
};
