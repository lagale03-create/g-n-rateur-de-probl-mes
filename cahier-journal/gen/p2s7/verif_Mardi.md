# Mardi 15 décembre 2026 (P2 S7) : vérifications

Préparé le lundi 14 décembre au soir (tâche planifiée), 16h31 heure de Paris. Jour de classe confirmé : zone A, vacances de Noël du samedi 19 décembre 2026 au lundi 4 janvier 2027, aucun férié le 15 décembre.

- Bilan de Pierre du 14 décembre appliqué (bilans/2026-12-14_P2S7_lundi.md).
- Problème du jour : les deux séries telles que générées (graine CJ-P2S7, semaine 14) dans un seul fichier, `npx tsx scripts/cahier_series.ts 14 CJ-P2S7 cahier-journal/gen/p2s7/Mardi_deux_series.docx` ; régénération de contrôle de `scripts/cahier.ts` : resume.json identique à l'existant. Toutes les étapes recalculées (euros en fractions exactes, durées en minutes) : aucune erreur.
- `python3 src/p2s7/verif_mardi.py` : 184 contrôles, 0 erreur (corpus de GN présents dans plan_P2.md, chapitres ≤ 20, sans complément du nom, natures des déterminants ; accords ; groupes on/om ; conjugaisons verbecc ; problème du jour ; horaires et durées des phases). `verif_lundi.py` (maths reprises de lundi) : 229 contrôles, 0 erreur.
- PDF : séances 13 pages, fiches 13 pages (récapitulatif + 12 fiches, une par page), problème du jour 5 pages ; pas de page blanche, pas de « undefined ».
- Décisions : phrase de dictée changée (« Les pêcheurs sont partis en mer sur leur bateau. ») pour ne pas annoncer le ch. 25 ; corpus de grammaire des ch. 2 à 20 au lieu de 20-21 ; anglais déplacé à 14h40, EPS 50 min, arts 35 min pour loger la seconde série du problème du jour.

## Mise à jour du lundi 14 décembre au soir (orthographe lexicale)
- Orthographe de 13h30 refaite à la demande de Pierre : son [ɑ̃] en, em (fiche 10, non faite en S6) au lieu de [ɔ̃], sur son modèle (sons/MODELE.md) ; dix mots de la fiche 10. Planning de la semaine (son, objectifs, lignes orthographe et dictée réflexive) aligné.
- `python3 src/p2s7/verif_mardi.py` : 246 contrôles, 0 erreur (dont : chaque mot du texte et de la liste dans sa colonne, aucun mot du texte oublié).
