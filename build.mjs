// Samler data/*.json, materialekort/*.md og tjeklister til data.js og kontrollerer indholdet.
// Kør: node build.mjs            (kræver kun Node)
import { readFileSync as læs, readdirSync, writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { md } from "./md.mjs";
process.chdir(fileURLToPath(new URL(".", import.meta.url)));
const fejl = [], adv = [], hash = s => createHash("sha1").update(s).digest("hex").slice(0, 10);
const FAG = ["FDA", "METODE", "SU", "SWA", "INFRA"], ST = ["valgt", "fravalgt", "pensum"], TY = ["forklar", "korrekt?", "fordele-ulemper", "opfølgning", "fravalg", "kobling", "kritisk"];
const D = { emner: [], quiz: [], eksamen: [], materiale: [], tjekliste: [] };
const tekst = (o, ks, hvor) => ks.forEach(k => { if (typeof o[k] !== "string" || !o[k].trim()) fejl.push(`${hvor}: mangler tekst i "${k}"`); });

for (const f of readdirSync("data").filter(f => f.endsWith(".json")).sort()) {
  let j; try { j = JSON.parse(læs("data/" + f, "utf8")); } catch (e) { fejl.push(`${f}: ugyldig JSON: ${e.message}`); continue; }
  for (const e of j.emner || []) {
    const h = `${f} emne ${e.id}`; tekst(e, ["id", "titel", "kort", "hvad", "bruges_til"], h);
    if (!FAG.includes(e.fag)) fejl.push(`${h}: fag ${e.fag}`); if (!ST.includes(e.status)) fejl.push(`${h}: status ${e.status}`);
    if (D.emner.some(x => x.id === e.id)) fejl.push(`${h}: findes to gange`);
    if ((e.status === "valgt") !== !!e.vores) fejl.push(`${h}: status ${e.status} passer ikke med "vores"`);
    if ((e.status === "fravalgt") !== !!e.fravalg) fejl.push(`${h}: status ${e.status} passer ikke med "fravalg"`);
    if (e.vores) tekst(e.vores, ["hvor", "gjorde"], h); if (e.fravalg) tekst(e.fravalg, ["hvorfor", "kunne_have_givet", "hvornaar"], h);
    (e.vores?.kritik || []).forEach(k => tekst(k, ["punkt", "forsvar"], h)); (e.begreber || []).forEach(b => tekst(b, ["term", "def"], h));
    (e.foelger_op || []).forEach(o => tekst(o, ["tekst"], h));
    for (const k of ["saadan", "fordele", "ulemper", "kilder"]) if (!Array.isArray(e[k])) fejl.push(`${h}: ${k} skal være en liste`); else if (e[k].some(x => typeof x !== "string")) fejl.push(`${h}: ${k} skal kun have tekster`);
    if ((e.begreber || []).length < 4) adv.push(`${h}: kun ${(e.begreber || []).length} begreber`);
    (e.billeder || []).forEach(b => existsSync("billeder/" + b) || fejl.push(`${h}: billedet ${b} findes ikke`)); D.emner.push(e);
  }
  for (const q of j.quiz || []) {
    const h = `${f} quiz "${String(q.q).slice(0, 50)}"`; tekst(q, ["emne", "q", "forklaring"], h);
    if (!Array.isArray(q.valg) || q.valg.length !== 4 || new Set(q.valg).size !== 4) { fejl.push(`${h}: skal have 4 forskellige valg`); continue; }
    if (!Number.isInteger(q.svar) || q.svar < 0 || q.svar > 3) fejl.push(`${h}: svar ${q.svar}`);
    if (/\b(ovenstående|svar [abcd])\b/i.test(q.valg.join(" "))) fejl.push(`${h}: henviser til andre svar, men de blandes`);
    // Spørgsmål vises blandet, så hvert skal kunne forstås alene: ingen koder, bilagsnumre, bare "canvasset" eller vi/vores.
    const ren = q.q.replace(/'[^']*'/g, ""); // citater må gerne sige "vi"
    const uklar = ren.match(/\b(?:[SWOT]\d|F\d+|I\d+|Bilag \d+|feature \d+|BMC|BME|VPC|VSA)\b|\b(?:vi|vores)(?![\wæøå])/i)
      || (!/[A-ZÆØÅ]{2}|Canvas|Whys|Kræmmergaard/.test(ren) && ren.match(/(?<![-\wæøå])(?:canvasset|matricen|metoden|modellen)(?![\wæøå])/i));
    if (uklar) adv.push(`${h}: kan ikke forstås alene ("${uklar[0]}")`);
    q.id = "q" + hash(q.emne + q.q); if (D.quiz.some(x => x.id === q.id)) fejl.push(`${h}: findes to gange`); D.quiz.push(q);
  }
  for (const q of j.eksamen || []) {
    const h = `${f} eksamen "${String(q.q).slice(0, 50)}"`; tekst(q, ["emne", "q", "modelsvar"], h);
    if (!TY.includes(q.type)) fejl.push(`${h}: type ${q.type}`); if (!Array.isArray(q.noegle) || q.noegle.length < 3) fejl.push(`${h}: mindst 3 nøglepunkter`);
    (q.opfoelgning || []).forEach(o => tekst(o, ["q", "a"], h));
    const o = q.modelsvar.split(/\s+/).length; if (o < 70 || o > 230) adv.push(`${h}: modelsvar på ${o} ord`);
    q.id = "e" + hash(q.emne + q.q); if (D.eksamen.some(x => x.id === q.id)) fejl.push(`${h}: findes to gange`); D.eksamen.push(q);
  }
}
const ids = new Set(D.emner.map(e => e.id));
D.quiz.concat(D.eksamen).forEach(q => ids.has(q.emne) || fejl.push(`ukendt emne ${q.emne}: ${q.q.slice(0, 50)}`));
D.emner.forEach(e => { (e.foelger_op || []).forEach(o => o.id && !ids.has(o.id) && fejl.push(`${e.id}: følger op på ukendt ${o.id}`));
  const n = D.quiz.filter(q => q.emne === e.id).length, m = D.eksamen.filter(q => q.emne === e.id).length; if (e.kunMundtlig ? n : n < 4) fejl.push(`${e.id}: ${n} quizspørgsmål`); if (!m) fejl.push(`${e.id}: ingen eksamensspørgsmål`); });
const orden = e => FAG.indexOf(e.fag) * 10 + ST.indexOf(e.status); D.emner = D.emner.map((e, i) => [e, i]).sort((a, b) => orden(a[0]) - orden(b[0]) || a[1] - b[1]).map(x => x[0]);

for (const f of readdirSync("materialekort").filter(f => f.endsWith(".md")).sort()) {
  const t = læs("materialekort/" + f, "utf8"); D.materiale.push({ slug: f.replace(".md", ""), titel: (t.match(/^# (.+)$/m) || [, f])[1], ord: t.split(/\s+/).length, html: md(t) });
}
for (const f of existsSync("materialekort/tjekliste") ? readdirSync("materialekort/tjekliste").filter(f => f.endsWith(".json")) : [])
  D.tjekliste.push(...JSON.parse(læs("materialekort/tjekliste/" + f, "utf8")).map(({ fil, sider, status, metode, indhold, mangler, loest }) => ({ fil, sider, status, metode, indhold, mangler, loest })));

// Kvalitet: er det rigtige svar for tit det længste, eller ligger det skævt?
const længst = D.quiz.filter(q => q.valg.every((v, i) => i === q.svar || v.length < q.valg[q.svar].length)).length;
console.log(`${D.emner.length} emner, ${D.quiz.length} quizspørgsmål, ${D.eksamen.length} eksamensspørgsmål, ${D.materiale.length} materialekort, ${D.tjekliste.length} på tjeklisten`);
console.log(`Rigtigt svar er længst i ${Math.round(100 * længst / (D.quiz.length || 1))} % (tilfældigt = 25 %). Niveauer: ${[1, 2, 3].map(n => D.quiz.filter(q => q.niveau === n).length).join("/")}`);
adv.forEach(a => console.log("obs:", a));
if (fejl.length) { console.error(`\n${fejl.length} FEJL:\n` + fejl.join("\n")); process.exitCode = 1; }
writeFileSync("data.js", "window.DATA=" + JSON.stringify(D).replace(/</g, "\\u003c") + ";\n");
