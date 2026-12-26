"use strict";
const { styrke, behov, bland, vaelg } = Logik;
const D = window.DATA, $ = document.getElementById("indhold");
const FAG = { FDA: "Forretningsdesign og analytics", METODE: "Projekt og metode", SU: "Systemudvikling", SWA: "Softwarearkitektur", INFRA: "IT-infrastruktur" };
const NIVEAU = { svag: "Svag", usikker: "Usikker", start: "God start", staerk: "Stærk", utestet: "Ikke testet" };
const STATUS = { valgt: "Valgt i rapporten", fravalgt: "Fravalgt i rapporten", pensum: "Kun pensum" };
const TYPE = { "forklar": "Forklar", "korrekt?": "Gjorde I det korrekt?", "fordele-ulemper": "Fordele og ulemper", "opfølgning": "Hvad kunne følge op?", "fravalg": "Hvorfor fravalgt?", "kobling": "Sammenhæng", "kritisk": "Kritisk" };
const kortnavn = e => e.titel.split(/ – |: | \(/)[0];
const emne = id => D.emner.find(e => e.id === id);
const quizQ = new Map(D.quiz.map(q => [q.id, q])), eksQ = new Map(D.eksamen.map(q => [q.id, q]));
const RF = "10-roede-flag";
const TEST = D.emner.filter(e => !e.kunMundtlig); // casen, problemformulering og ståsted er ikke metoder, så de er kun med i del 3
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- fremgang (localStorage) ---------- */
const NØGLE = "eksamenstraener-v1";
let S = { events: {}, set: {}, eks: {}, session: null, proeve: null };
try { S = Object.assign(S, JSON.parse(localStorage.getItem(NØGLE) || "{}")); } catch (e) { console.warn("Kunne ikke læse gemt fremgang", e); }
let gemFejl = false;
const gem = () => { try { localStorage.setItem(NØGLE, JSON.stringify(S)); gemFejl = false; } catch (e) { gemFejl = true; } };
const log = (emneId, s, w = 1) => { const l = (S.events[emneId] ||= []); l.push({ t: Date.now(), s, w }); if (l.length > 40) l.shift(); };
const st = id => styrke(S.events[id]);
const efterBehov = liste => liste.slice().sort((a, b) => behov(b, st(b.id)) - behov(a, st(a.id)));

/* ---------- små byggeklodser ---------- */
const liste = (a, tag = "ul") => a && a.length ? `<${tag}>${a.map(x => `<li>${esc(x)}</li>`).join("")}</${tag}>` : "";
const niv = id => { const s = st(id); return `<span class="niv ${s.niveau}">${NIVEAU[s.niveau]}${s.antal < 3 ? "" : ` ${Math.round(s.score * 100)} %`}</span>`; };
const knap = (tekst, akt, kl = "") => `<button type="button" class="${kl}" data-akt="${esc(akt)}">${esc(tekst)}</button>`;
const antal = (n, en, fl) => `${n} ${n === 1 ? en : fl}`;

function styrkekort() {
  return Object.keys(FAG).map(f => {
    const es = TEST.filter(e => e.fag === f); if (!es.length) return "";
    return `<section class="fagrk"><h3>${FAG[f]}</h3><ul class="kort">${es.map(e =>
      `<li><a class="felt ${st(e.id).niveau} ${e.status}" href="#/emne/${e.id}" title="${esc(e.titel)}. ${STATUS[e.status]}">${esc(kortnavn(e))}<span class="skjult"> (${NIVEAU[st(e.id).niveau]})</span></a></li>`).join("")}</ul></section>`;
  }).join("") + `<p class="forklaring">${Object.entries(NIVEAU).map(([k, v]) => `<span class="felt ${k}">${v}</span>`).join(" ")} <span>Fed skrift: valgt i jeres rapport. God start: alt rigtigt indtil nu. Efter tre svar kan emnet blive stærkt.</span></p>`;
}

/* ---------- sider ---------- */
const sider = {
  "": () => {
    const testet = TEST.filter(e => st(e.id).antal).length;
    const top = efterBehov(TEST).slice(0, 6), se = S.session;
    return `<h1>${testet ? "Her står du nu" : "Find ud af, hvad du allerede kan"}</h1>
    <p class="led">${testet ? `Du er testet i ${testet} af ${TEST.length} emner. Farverne viser, hvor du skal lægge din indsats.` : `Start med testen. Den går alle ${TEST.length} emner igennem og farver kortet herunder, så du kan se, hvor du skal bruge tiden.`}</p>
    <p class="handling">${se ? `<a class="knap" href="#/koer">Fortsæt, hvor du slap (${se.i} af ${se.ids.length})</a>` : `<a class="knap" href="#/test">${testet ? "Tag en ny test" : "Start testen"}</a>`}
    ${testet ? `<a class="knap let" href="#/traen">Træn det svageste</a>` : ""}</p>
    ${testet ? `<h2>Træn disse først</h2><ol class="raek">${top.map(emneRk).join("")}</ol>` : ""}
    <h2>Styrkekort</h2>${styrkekort()}
    ${D.materiale.some(m => m.slug === RF) ? `<h2>Svage punkter i jeres rapport</h2><p>Alt det, censor kan stikke i, med ærlige svar. Øverst står det, I skal aftale i gruppen inden eksamen.</p><p><a class="knap let" href="#/materiale/${RF}">Læs de røde flag</a></p>` : ""}
    ${testet ? `<p>${knap("Nulstil al fremgang", "nulstil", "let lille")}</p>` : ""}`;
  },
  test: () => {
    const n = f => TEST.filter(f).length;
    return `<h1>Del 1: Test dig selv</h1>
    <p class="led">Multiple choice. Du får først facit og forklaringer til sidst. Vælg "Ved ikke" frem for at gætte, så bliver kortet ærligt.</p>
    <form id="testform"><fieldset><legend>Hvad vil du testes i?</legend>
      ${[["alt", `Alle emner`, n(() => 1)], ["valgt", "Kun det, vi har brugt i rapporten", n(e => e.status === "valgt")], ...Object.entries(FAG).map(([k, v]) => [k, v, n(e => e.fag === k)]), ["fravalgt", "Kun fravalgte metoder", n(e => e.status === "fravalgt")]]
        .map(([v, t, a], i) => `<label><input type="radio" name="omf" value="${v}" ${i ? "" : "checked"}> ${t} <span class="dæmp">${antal(a, "emne", "emner")}</span></label>`).join("")}</fieldset>
    <fieldset><legend>Hvor grundigt?</legend>
      ${[[1, "Hurtigt: 1 spørgsmål pr. emne"], [2, "Normalt: 2 spørgsmål pr. emne"], [4, "Grundigt: 4 spørgsmål pr. emne"]].map(([v, t], i) => `<label><input type="radio" name="n" value="${v}" ${i === 1 ? "checked" : ""}> ${t}</label>`).join("")}</fieldset>
    <button>Start testen</button></form>`;
  },
  koer: () => S.session ? koerSide() : `<h1>Ingen test i gang</h1><p><a class="knap" href="#/test">Start en test</a></p>`,
  resultat: () => {
    const r = S.sidste; if (!r) return sider.test();
    const rigtige = r.ids.filter((id, i) => quizQ.get(id) && r.svar[i] === quizQ.get(id).svar).length;
    const pr = {}; r.ids.forEach((id, i) => { const q = quizQ.get(id); if (!q) return; const p = (pr[q.emne] ||= { r: 0, n: 0 }); p.n++; if (r.svar[i] === q.svar) p.r++; });
    const fejl = r.ids.map((id, i) => [quizQ.get(id), r.svar[i]]).filter(([q, s]) => q && s !== q.svar);
    return `<h1>${rigtige} af ${r.ids.length} rigtige</h1>
    <p class="handling"><a class="knap" href="#/traen">Gå til træning</a> <a class="knap let" href="#/test">Tag en ny test</a></p>
    <h2>Resultat pr. emne</h2><p class="dæmp">Tallet er denne test. Farven bygger på alle dine svar i emnet, og der skal tre til, før det kan blive stærkt.</p><ul class="raek">${Object.entries(pr).sort((a, b) => a[1].r / a[1].n - b[1].r / b[1].n).map(([id, p]) => `<li><a href="#/emne/${id}">${esc(emne(id).titel)}</a><span>${p.r} af ${p.n} ${p.n === 1 ? "rigtigt" : "rigtige"}</span>${niv(id)}</li>`).join("")}</ul>
    ${fejl.length ? `<h2>Det gik galt her</h2>${fejl.map(([q, s]) => `<article class="gennemgang"><p class="dæmp"><a href="#/emne/${q.emne}">${esc(emne(q.emne).titel)}</a></p><h3>${esc(q.q)}</h3>
      <p><b>Dit svar:</b> ${s < 0 ? "Ved ikke" : esc(q.valg[s])}</p><p><b>Rigtigt:</b> ${esc(q.valg[q.svar])}</p><p>${esc(q.forklaring)}</p></article>`).join("")}` : ""}`;
  },
  traen: () => `<h1>Del 2: Bliv bedre til det svage</h1>
    <p class="led">Listen er sorteret efter, hvor du får mest ud af tiden: dine svage emner først, og det, I selv har brugt i rapporten, vejer tungest.</p>
    <p class="handling">${knap("Træn mine svageste emner nu", "mix")}</p>
    <ol class="raek">${efterBehov(TEST).map(emneRk).join("")}</ol>`,
  emne: (id, fane = "laer") => {
    const e = emne(id); if (!e) return `<h1>Emnet findes ikke</h1><p><a href="#/opslag">Se alle emner</a></p>`;
    const nq = D.quiz.filter(q => q.emne === id).length, ne = D.eksamen.filter(q => q.emne === id).length;
    const f = { laer: "Lær", kort: `Begreber (${(e.begreber || []).length})`, ...(nq ? { quiz: `Quiz (${nq})` } : {}), mundtlig: `Eksamensspørgsmål (${ne})` };
    return `<p class="dæmp">${FAG[e.fag]}, ${STATUS[e.status].toLowerCase()}</p><h1>${esc(e.titel)}</h1><p>${niv(id)}</p>
    <nav class="faner" aria-label="Emnets dele">${Object.entries(f).map(([k, t]) => `<a href="#/emne/${id}/${k}" ${k === fane ? 'aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
    ${fane === "kort" ? flashSide(e) : fane === "quiz" ? `<p class="led">Du får svar og forklaring med det samme. Forkerte spørgsmål kommer igen, til de sidder.</p>${knap("Start quiz", "quiz:" + id)}` : fane === "mundtlig" ? D.eksamen.filter(q => q.emne === id).map(mundtligLink).join("") || "<p>Ingen spørgsmål til emnet.</p>" : laerSide(e)}`;
  },
  eksamen: (fag = "alle", type = "alle") => {
    const l = D.eksamen.filter(q => (fag === "alle" || emne(q.emne).fag === fag) && (type === "alle" || q.type === type));
    const valg = (nu, obj, lav) => Object.entries(obj).map(([k, v]) => `<option value="${lav(k)}" ${k === nu ? "selected" : ""}>${v}</option>`).join("");
    return `<h1>Del 3: Eksamensspørgsmål</h1>
    <p class="led">Svar højt, som om eksaminator sidder overfor. Vis derefter svaret, og sæt kryds ved de punkter, du fik med.</p>
    <p class="handling">${knap("Træk et spørgsmål", `traek:${fag}:${type}`)} ${knap("Prøveeksamen med 8 spørgsmål", "proeve", "let")}</p>
    <p class="filtre"><label>Fag <select data-gaa>${valg(fag, { alle: "Alle fag", ...FAG }, k => `#/eksamen/${k}/${encodeURIComponent(type)}`)}</select></label>
    <label>Type <select data-gaa>${valg(type, { alle: "Alle typer", ...TYPE }, k => `#/eksamen/${fag}/${encodeURIComponent(k)}`)}</select></label> <span class="dæmp">${antal(l.length, "spørgsmål", "spørgsmål")}</span></p>
    ${l.map(mundtligLink).join("")}`;
  },
  spm: id => {
    const q = eksQ.get(id); if (!q) return sider.eksamen();
    const p = S.proeve && S.proeve.ids[S.proeve.i] === id ? S.proeve : null;
    return `${p ? `<p class="dæmp">Prøveeksamen, spørgsmål ${p.i + 1} af ${p.ids.length}</p>` : ""}
    <blockquote class="spoergsmaal"><h1>${esc(q.q)}</h1></blockquote>
    <p class="dæmp"><a href="#/emne/${q.emne}">${esc(emne(q.emne).titel)}</a>, ${esc((TYPE[q.type] || q.type).toLowerCase())}${q.kilde ? `. Fra ${esc(q.kilde)}` : ""}</p>
    <p class="handling"><button type="button" data-akt="vis" id="visknap">Vis svar</button> <span id="ur" class="ur" role="timer">0:00</span></p>
    <div id="svar" hidden>
      <h2>Fik du det med?</h2><form id="noegle">${q.noegle.map((n, i) => `<label><input type="checkbox" name="k" value="${i}"> ${esc(n)}</label>`).join("")}
      <button>${p ? "Gem og gå til næste" : "Gem min vurdering"}</button></form>
      <h2>Sådan kan du svare</h2><p class="tale">${esc(q.modelsvar)}</p>
      ${q.faelde ? `<p class="obs"><b>Pas på:</b> ${esc(q.faelde)}</p>` : ""}
      ${(q.opfoelgning || []).length ? `<h2>Det kan de spørge videre om</h2>${q.opfoelgning.map(o => `<details><summary>${esc(o.q)}</summary><p>${esc(o.a)}</p></details>`).join("")}` : ""}
      ${(emne(q.emne).billeder || []).length ? `<h2>Jeres model</h2>${billeder(emne(q.emne))}` : ""}
    </div>`;
  },
  proeveslut: () => {
    const p = S.sidsteProeve; if (!p) return sider.eksamen();
    const snit = p.score.reduce((a, b) => a + b, 0) / p.score.length;
    return `<h1>Du ramte ${Math.round(snit * 100)} % af nøglepunkterne</h1><ul class="raek">${p.ids.map((id, i) => eksQ.get(id) ? `<li><a href="#/spm/${id}">${esc(eksQ.get(id).q)}</a><span>${Math.round(p.score[i] * 100)} %</span></li>` : "").join("")}</ul>
    <p class="handling">${knap("Ny prøveeksamen", "proeve")} <a class="knap let" href="#/traen">Gå til træning</a></p>`;
  },
  opslag: () => `<h1>Opslag</h1><p class="led">Alle emner, metoder og begreber.</p>
    <label class="soeg">Søg <input type="search" id="soeg" placeholder="fx gateway, idempotens, TOWS" autocomplete="off"></label><div id="fund">${opslagListe("")}</div>`,
  materiale: slug => {
    const m = D.materiale.find(x => x.slug === slug);
    if (m) return `<p><a href="#/materiale">Alt materiale</a></p><article class="md">${m.html}</article>`;
    return `<h1>Materiale</h1><p class="led">Rapporten og hele pensum skrevet om, så det kan læses uden at åbne originalerne.</p>
    <ul class="raek">${D.materiale.map(x => `<li><a href="#/materiale/${x.slug}">${esc(x.titel)}</a><span class="dæmp">ca. ${Math.max(1, Math.round(x.ord / 200))} min.</span></li>`).join("")}
    <li><a href="#/tjekliste">Tjekliste over alle filer</a><span class="dæmp">${antal(D.tjekliste.length, "post", "poster")}</span></li></ul>`;
  },
  tjekliste: () => {
    const g = {}; D.tjekliste.forEach(t => (g[t.fil.startsWith("http") ? "Links i pensum" : t.fil.split("/").slice(0, 2).join(" / ")] ||= []).push(t));
    const tal = {}; D.tjekliste.forEach(t => tal[t.status] = (tal[t.status] || 0) + 1);
    return `<h1>Tjekliste over materialet</h1><p class="led">${Object.entries(tal).map(([k, v]) => `${v} ${k}`).join(", ")}.</p>
    ${Object.entries(g).map(([k, l]) => `<details><summary>${esc(k)} (${l.length})</summary><div class="rul tjek"><table><thead><tr><th>Fil</th><th>Status</th><th>Indhold</th><th>Mangler og løsning</th></tr></thead><tbody>${l.map(t =>
      `<tr><td>${esc(t.fil.startsWith("http") ? t.fil : t.fil.split("/").slice(2).join("/") || t.fil)}</td><td>${esc(t.status)}</td><td>${esc(t.indhold)}</td><td>${esc([t.mangler, t.loest].filter(Boolean).join(" Løst: "))}</td></tr>`).join("")}</tbody></table></div></details>`).join("")}`;
  }
};

const emneRk = e => `<li><a href="#/emne/${e.id}">${esc(e.titel)}</a><span class="dæmp">${STATUS[e.status]}</span>${niv(e.id)}</li>`;
const mundtligLink = q => { const s = S.eks[q.id]; return `<a class="mund" href="#/spm/${q.id}"><span>${esc(q.q)}</span><span class="dæmp">${esc(emne(q.emne).titel)}, ${esc((TYPE[q.type] || q.type).toLowerCase())}${q.kilde ? ", fra undervisningen" : ""}${s ? `, sidst ${Math.round(s.s * 100)} %` : ""}</span></a>`; };
const billeder = e => (e.billeder || []).map(b => `<a class="billede" href="billeder/${encodeURIComponent(b)}" target="_blank"><img src="billeder/${encodeURIComponent(b)}" alt="${esc(e.titel)}: bilag fra rapporten" loading="lazy"><span>Åbn i fuld størrelse</span></a>`).join("");

function laerSide(e) {
  const v = e.vores, f = e.fravalg, h = (t, x) => x ? `<h2>${t}</h2>${x}` : "";
  return `<p class="tale">${esc(e.kort)}</p>
  ${h("Hvad er det?", `<p>${esc(e.hvad)}</p>`)}${h("Hvad bruges det til?", `<p>${esc(e.bruges_til)}</p>`)}${h("Sådan gør man", liste(e.saadan, "ol"))}
  ${e.eksempel ? h("Eksempel", `<p>${esc(e.eksempel)}</p>`) : ""}
  <div class="to">${(e.fordele || []).length ? `<section><h2>Fordele</h2>${liste(e.fordele)}</section>` : ""}${(e.ulemper || []).length ? `<section><h2>Ulemper</h2>${liste(e.ulemper)}</section>` : ""}</div>
  ${v ? `<section class="vores"><h2>Sådan brugte I det</h2><p class="dæmp">${esc(v.hvor)}</p><p>${esc(v.gjorde)}</p>${billeder(e)}
    ${(v.korrekt || []).length ? `<h3>Det gjorde I rigtigt</h3>${liste(v.korrekt)}` : ""}
    ${(v.kritik || []).length ? `<h3>Her kan I blive presset</h3>${v.kritik.map(k => `<details><summary>${esc(k.punkt)}</summary><p>${esc(k.forsvar)}</p></details>`).join("")}` : ""}</section>` : billeder(e)}
  ${f ? `<section class="vores"><h2>Derfor valgte I den fra</h2><p>${esc(f.hvorfor)}</p><h3>Det kunne den have givet</h3><p>${esc(f.kunne_have_givet)}</p><h3>Hvornår er den det rigtige valg?</h3><p>${esc(f.hvornaar)}</p></section>` : ""}
  ${h("Hvad kan følge op?", (e.foelger_op || []).length ? `<ul>${e.foelger_op.map(o => `<li>${o.id && emne(o.id) ? `<a href="#/emne/${o.id}">${esc(emne(o.id).titel)}</a>: ` : ""}${esc(o.tekst)}</li>`).join("")}</ul>` : "")}
  ${h("Begreber", `<dl>${(e.begreber || []).map(b => `<dt>${esc(b.term)}</dt><dd>${esc(b.def)}</dd>`).join("")}</dl>`)}
  ${(e.kilder || []).length ? `<details><summary>Kilder</summary>${liste(e.kilder)}</details>` : ""}
  <p class="handling">${e.kunMundtlig ? "" : `<a class="knap" href="#/emne/${e.id}/quiz">Tag quizzen</a>`} <a class="knap let" href="#/emne/${e.id}/mundtlig">Øv eksamensspørgsmål</a></p>`;
}

let flash = null;
function flashSide(e) {
  if (!flash || flash.id !== e.id) flash = { id: e.id, kø: bland(e.begreber || []), vend: false, i: 0, n: (e.begreber || []).length };
  if (!flash.kø.length) { flash = null; return `<p class="led">Du kom igennem alle begreberne.</p><p class="handling">${knap("Tag dem igen", "flash:igen")} <a class="knap let" href="#/emne/${e.id}/quiz">Gå til quiz</a></p>`; }
  const b = flash.kø[0];
  return `<p class="dæmp">${flash.kø.length} tilbage</p><button type="button" class="flash" data-akt="flash:vend" aria-live="polite"><b>${esc(b.term)}</b>${flash.vend ? `<span>${esc(b.def)}</span>` : `<span class="dæmp">Forklar det højt, og vend kortet</span>`}</button>
  ${flash.vend ? `<p class="handling">${knap("Kunne det", "flash:ja")} ${knap("Kunne det ikke", "flash:nej", "let")}</p>` : ""}`;
}

/* ---------- quizmotor ---------- */
function start(ids, mode) { if (!ids.length) return; S.session = { ids, mode, i: 0, svar: [], orden: ids.map(() => bland([0, 1, 2, 3])), vist: false, n: ids.length }; gem(); gaa("#/koer"); }
function koerSide() {
  const s = S.session, q = quizQ.get(s.ids[s.i]);
  if (!q) { s.ids.splice(s.i, 1); s.orden.splice(s.i, 1); if (s.i >= s.ids.length) return slut(), sider.resultat(); return koerSide(); }
  const valgt = s.svar[s.i];
  return `<div class="maaler" role="progressbar" aria-label="Fremgang" aria-valuemin="0" aria-valuemax="${s.ids.length}" aria-valuenow="${s.i}"><i style="width:${s.i / s.ids.length * 100}%"></i></div>
  <p class="dæmp">Spørgsmål ${s.i + 1} af ${s.ids.length}, <b>${esc(kortnavn(emne(q.emne)))}</b></p><h1 class="q">${esc(q.q)}</h1>
  <div class="valg">${s.orden[s.i].map((o, n) => `<button type="button" data-akt="svar:${o}" ${s.vist ? "disabled" : ""} class="${s.vist ? (o === q.svar ? "ret" : o === valgt ? "fejl" : "") : ""}"><kbd>${n + 1}</kbd><span>${esc(q.valg[o])}${s.vist && o === q.svar ? " <b>(rigtigt)</b>" : s.vist && o === valgt ? " <b>(dit svar)</b>" : ""}</span></button>`).join("")}
  ${s.vist ? "" : `<button type="button" class="let" data-akt="svar:-1"><kbd>0</kbd><span>Ved ikke</span></button>`}</div>
  ${s.vist ? `<div class="facit" role="status"><b>${valgt === q.svar ? "Rigtigt." : "Ikke rigtigt."}</b> ${esc(q.forklaring)}${q.kilde ? `<p class="dæmp">Kilde: ${esc(q.kilde)}</p>` : ""}</div><p class="handling">${knap("Næste", "naeste")} <a class="knap let" href="#/emne/${q.emne}">Læs om ${esc(kortnavn(emne(q.emne)))}</a></p>` : ""}
  <p>${knap(s.mode === "test" ? "Afslut testen nu" : "Stop træningen", "stop", "let lille")}</p>`;
}
function svar(v) {
  const s = S.session; if (!s || s.vist) return; const q = quizQ.get(s.ids[s.i]), ok = v === q.svar;
  s.svar[s.i] = v; S.set[q.id] = { ok, t: Date.now() }; log(q.emne, ok ? 1 : 0);
  if (s.mode === "test") { s.i++; if (s.i >= s.ids.length) return slut(); }
  else { s.vist = true; if (!ok && s.ids.length < s.n * 3) { const p = Math.min(s.i + 4, s.ids.length); s.ids.splice(p, 0, q.id); s.orden.splice(p, 0, bland([0, 1, 2, 3])); } }
  gem(); vis();
}
function slut() { const s = S.session, n = s.svar.length; S.session = null; S.sidste = { ids: s.ids.slice(0, n), svar: s.svar }; gem(); gaa(n ? "#/resultat" : "#/"); }

/* ---------- handlinger ---------- */
const gaa = h => { if (location.hash === h) vis(); else location.hash = h; };
function handling(a) {
  const [k, x, y] = a.split(":");
  if (k === "svar") svar(+x);
  else if (k === "naeste") { const s = S.session; s.i++; s.vist = false; if (s.i >= s.ids.length) return slut(); gem(); vis(); }
  else if (k === "stop") slut();
  else if (k === "quiz") start(vaelg(D.quiz, [x], 12, S.set), "traen");
  else if (k === "mix") start(vaelg(D.quiz, efterBehov(TEST).slice(0, 6).map(e => e.id), 3, S.set), "traen");
  else if (k === "flash") {
    if (x === "vend") flash.vend = !flash.vend;
    else if (x === "ja" || x === "nej") { const b = flash.kø.shift(); if (x === "nej") flash.kø.push(b); log(flash.id, x === "ja" ? 1 : 0, 0.4); flash.vend = false; gem(); }
    vis();
  }
  else if (k === "vis") { document.getElementById("svar").hidden = false; document.getElementById("visknap").hidden = true; clearInterval(ur); }
  else if (k === "traek") {
    const l = D.eksamen.filter(q => (x === "alle" || emne(q.emne).fag === x) && (y === "alle" || q.type === y) && "#/spm/" + q.id !== location.hash);
    // Usete først, derefter dem med lavest score
    const b = bland(l).sort((p, q) => (S.eks[p.id] ? S.eks[p.id].s + 1 : 0) - (S.eks[q.id] ? S.eks[q.id].s + 1 : 0));
    if (b[0]) gaa("#/spm/" + b[0].id);
  }
  else if (k === "proeve") {
    const tag = (f, n) => bland(D.eksamen.filter(f)).slice(0, n), fag = q => emne(q.emne).fag, stat = q => emne(q.emne).status;
    const ids = [...tag(q => fag(q) === "FDA" && stat(q) === "valgt", 3), ...tag(q => fag(q) === "FDA" && stat(q) === "fravalgt", 1), ...tag(q => fag(q) === "SU", 1), ...tag(q => fag(q) === "SWA", 1), ...tag(q => fag(q) === "INFRA", 1), ...tag(q => fag(q) === "METODE", 1)].map(q => q.id);
    S.proeve = { ids, i: 0, score: [] }; gem(); gaa("#/spm/" + ids[0]);
  }
  else if (k === "nulstil" && confirm("Vil du slette alle svar og starte forfra?")) { S = { events: {}, set: {}, eks: {}, session: null, proeve: null }; gem(); vis(); }
}
document.addEventListener("click", e => { const b = e.target.closest("[data-akt]"); if (b) handling(b.dataset.akt); });
document.addEventListener("change", e => { if (e.target.matches("[data-gaa]")) location.hash = e.target.value; });
document.addEventListener("input", e => { if (e.target.id === "soeg") document.getElementById("fund").innerHTML = opslagListe(e.target.value); });
document.addEventListener("submit", e => {
  e.preventDefault(); const f = new FormData(e.target);
  if (e.target.id === "testform") {
    const o = f.get("omf"), es = TEST.filter(x => o === "alt" || x.status === o || x.fag === o);
    start(vaelg(D.quiz, es.map(x => x.id), +f.get("n"), S.set), "test");
  } else if (e.target.id === "noegle") {
    const id = location.hash.split("/")[2], q = eksQ.get(id), s = f.getAll("k").length / q.noegle.length;
    S.eks[id] = { s, t: Date.now() }; log(q.emne, s, 1.5);
    const p = S.proeve;
    if (p && p.ids[p.i] === id) { p.score.push(s); p.i++; if (p.i >= p.ids.length) { S.sidsteProeve = p; S.proeve = null; gem(); return gaa("#/proeveslut"); } gem(); return gaa("#/spm/" + p.ids[p.i]); }
    gem(); e.target.querySelector("button").outerHTML = `<p role="status"><b>Gemt: ${Math.round(s * 100)} %.</b></p><p class="handling">${knap("Træk et nyt spørgsmål", "traek:alle:alle")} <a class="knap let" href="#/emne/${q.emne}">Læs op på emnet</a></p>`;
  }
});
document.addEventListener("keydown", e => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.target.matches("input,select,textarea")) return;
  if (location.hash === "#/koer" && S.session && /^[0-4]$/.test(e.key) && !S.session.vist) svar(e.key === "0" ? -1 : S.session.orden[S.session.i][e.key - 1]);
  else if (location.hash === "#/koer" && S.session && S.session.vist && e.key === "Enter" && !e.target.closest("a,button")) handling("naeste");
});

function opslagListe(s) {
  const t = s.trim().toLowerCase();
  if (!t) return Object.keys(FAG).map(f => `<h2>${FAG[f]}</h2><ul class="raek">${D.emner.filter(e => e.fag === f).map(emneRk).join("")}</ul>`).join("");
  const es = D.emner.filter(e => JSON.stringify(e).toLowerCase().includes(t)).sort((a, b) => b.titel.toLowerCase().includes(t) - a.titel.toLowerCase().includes(t));
  const bs = D.emner.flatMap(e => (e.begreber || []).filter(b => b.term.toLowerCase().includes(t)).map(b => [e, b]));
  if (!es.length) return `<p>Intet fundet. Prøv et kortere ord eller det engelske begreb.</p>`;
  return `${bs.length ? `<h2>Begreber</h2><dl>${bs.map(([e, b]) => `<dt>${esc(b.term)} <a class="dæmp" href="#/emne/${e.id}">${esc(e.titel)}</a></dt><dd>${esc(b.def)}</dd>`).join("")}</dl>` : ""}<h2>Emner, der nævner det</h2><ul class="raek">${es.map(emneRk).join("")}</ul>`;
}

/* ---------- visning ---------- */
const MENU = [["", "Overblik"], ["test", "1. Test"], ["traen", "2. Træning"], ["eksamen", "3. Eksamensspørgsmål"], ["opslag", "Opslag"], ["materiale", "Materiale"]];
const HØRER = { koer: "test", resultat: "test", emne: "traen", spm: "eksamen", proeveslut: "eksamen", tjekliste: "materiale" };
let ur, sidstHash = null;
function vis() {
  const [side = "", ...arg] = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
  if (side === "indhold") return;
  clearInterval(ur);
  if (side !== "emne" || arg[1] !== "kort") flash = null;
  $.innerHTML = (gemFejl ? `<p class="obs">Din fremgang kan ikke gemmes i denne browser. Åbn siden i Chrome i et almindeligt vindue.</p>` : "") + (sider[side] || sider[""])(...arg);
  const akt = side === "koer" && S.session && S.session.mode === "traen" ? "traen" : HØRER[side] || side;
  document.getElementById("nav").innerHTML = MENU.map(([k, t]) => `<a href="#/${k}" ${k === akt ? 'aria-current="page"' : ""}>${t}</a>`).join("");
  document.title = ($.querySelector("h1")?.textContent || "Overblik") + " – Eksamenstræner";
  if (location.hash !== sidstHash || side === "koer") { scrollTo(0, 0); if (sidstHash !== null) $.focus({ preventScroll: true }); }
  sidstHash = location.hash;
  if (side === "spm") { const t0 = Date.now(); ur = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000), el = document.getElementById("ur"); if (el) el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; }, 1000); }
}
addEventListener("hashchange", vis);
vis();
