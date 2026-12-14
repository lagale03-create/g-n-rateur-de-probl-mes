/** npx tsx scripts/cahier_series.ts <semaine> <graine> <fichierSortie.docx>
 * Variante de cahier.ts : un seul fichier avec les DEUX problèmes du jour 1 (séries du lundi et du mardi),
 * pour un jour où la classe fait les deux séries (mêmes problèmes, même graine que cahier.ts : sorties identiques).
 */
import { writeFileSync } from "node:fs";
import { genererSemaine, type Semaine } from "../src/core/semaine";
import { semaineProg } from "../src/data/progression";
import { schemaParId } from "../src/data/schemas";
import { contextesPour } from "../src/data/contextes";
import { semaineEnBuffer } from "../src/export/docx";

const num = Number(process.argv[2]);
const graine = process.argv[3];
const fichier = process.argv[4];
const prog = semaineProg(num);
const sem = genererSemaine({
  numero: num, titre: prog.titre, graine, nbProblemes: 2, contextes: contextesPour(prog.theme),
  schemas: prog.schemas.map(schemaParId), principal: prog.principal ? schemaParId(prog.principal) : undefined,
});
const s: Semaine = {
  ...sem, niveaux: Object.fromEntries(Object.entries(sem.niveaux).map(([k, ns]: [string, any]) => [k, { jour1: ns.jour1.slice(0, 2), jour2: [], evaluation: undefined }])) as Semaine["niveaux"],
};
writeFileSync(fichier, await semaineEnBuffer(s, { corrige: false }));
console.log("ok", prog.titre, fichier);
