// Ren logik uden DOM, så test.mjs kan køre den i node.
(function (g) {
  const PRIO = e => (e.fag === "FDA" ? { valgt: 3, fravalgt: 2, pensum: 1.2 } : { valgt: 2, fravalgt: 1.5, pensum: 1.2 })[e.status] || 1;

  // events: [{t, s: 0..1, w}] – nyeste vejer mest. Stærk kræver mindst 3 svar, så ét heldigt gæt ikke tæller.
  function styrke(events) {
    const ev = (events || []).slice(-10).reverse();
    if (!ev.length) return { niveau: "utestet", score: null, antal: 0 };
    let sum = 0, vægt = 0;
    ev.forEach((e, i) => { const v = e.w * 0.85 ** i; sum += e.s * v; vægt += v; });
    const score = sum / vægt, antal = events.length;
    const niveau = score < 0.45 ? "svag" : score < 0.8 ? "usikker" : antal >= 3 ? "staerk" : "start";
    return { niveau, score, antal };
  }

  // Højest = træn først
  const behov = (emne, st) => PRIO(emne) * (1 - (st.score === null ? 0.35 : st.antal < 3 ? Math.min(st.score, 0.75) : st.score));

  function bland(liste, rnd = Math.random) {
    const a = liste.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  // Vælg n quizspørgsmål pr. emne: usete først, så dem der sidst var forkerte, så ældste.
  function vaelg(quiz, emneIds, n, set, rnd) {
    const ud = [];
    for (const id of emneIds) {
      const rang = q => { const s = set[q.id]; return !s ? 0 : !s.ok ? 1 : 2; };
      ud.push(...bland(quiz.filter(q => q.emne === id), rnd)
        .sort((a, b) => rang(a) - rang(b) || ((set[a.id] || {}).t || 0) - ((set[b.id] || {}).t || 0)).slice(0, n));
    }
    return bland(ud, rnd).map(q => q.id);
  }
  g.Logik = { PRIO, styrke, behov, bland, vaelg };
})(typeof window === "undefined" ? globalThis : window);
