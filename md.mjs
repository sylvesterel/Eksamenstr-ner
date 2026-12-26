// ponytail: lille markdown-delmængde (overskrifter, lister, tabeller, kode, citat, fed/kursiv/links). Skift til "marked", hvis kortene får brug for mere.
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const inline = s => esc(s).split(/(`[^`]+`)/).map(d => /^`[^`]+`$/.test(d) ? `<code>${d.slice(1, -1)}</code>` : d
  .replace(/&lt;br\s*\/?&gt;/g, "<br>").replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>')
  .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^\w*])\*([^*\s][^*]*?)\*(?!\w)/g, "$1<i>$2</i>")).join("");
const celler = l => l.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, "|"));
const LI = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;
export function md(t) {
  const L = t.replace(/\r/g, "").split("\n"), ud = []; let i = 0;
  const blok = l => /^(#{1,6} |```|>|\s*([-*_])(\s*\2){2,}\s*$)/.test(l) || LI.test(l) || (l.includes("|") && /^\s*\|/.test(l));
  function liste(ind) {
    const tag = /\d/.test(L[i].match(LI)[2]) ? "ol" : "ul", nr = parseInt(L[i].match(LI)[2]); let h = `<${tag}${nr > 1 ? ` start="${nr}"` : ""}>`;
    while (i < L.length) {
      const m = L[i].match(LI); if (!m || m[1].length < ind) break;
      if (m[1].length > ind) { h = h.replace(/<\/li>$/, "") + liste(m[1].length) + "</li>"; continue; }
      if (/\d/.test(m[2]) !== (tag === "ol")) break;
      let x = m[3]; i++;
      while (i < L.length && L[i].trim() && !blok(L[i])) x += " " + L[i++].trim();
      h += `<li>${inline(x.replace(/^\[ \] /, "☐ ").replace(/^\[x\] /i, "☑ "))}</li>`;
      let j = i; while (j < L.length && !L[j].trim()) j++; if (j > i && L[j] && LI.test(L[j]) && L[j].match(LI)[1].length >= ind) i = j;
    }
    return h + `</${tag}>`;
  }
  while (i < L.length) {
    const l = L[i]; let m;
    if (!l.trim()) i++;
    else if (/^\s*```/.test(l)) { const k = []; i++; while (i < L.length && !/^\s*```/.test(L[i])) k.push(L[i++]); i++; ud.push(`<pre><code>${esc(k.join("\n"))}</code></pre>`); }
    else if ((m = l.match(/^(#{1,6}) (.*)$/))) { ud.push(`<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`); i++; }
    else if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(l)) i++;
    else if (/^>/.test(l)) { const k = []; while (i < L.length && /^>/.test(L[i])) k.push(L[i++].replace(/^> ?/, "")); ud.push(`<blockquote>${md(k.join("\n"))}</blockquote>`); }
    else if (/^\s*\|/.test(l)) {
      const r = []; while (i < L.length && /^\s*\|/.test(L[i])) r.push(L[i++]);
      const hoved = r[1] && /^[\s|:-]+$/.test(r[1]), k = hoved ? r.slice(2) : r;
      ud.push(`<div class="rul"><table>${hoved ? `<thead><tr>${celler(r[0]).map(c => `<th>${inline(c)}</th>`).join("")}</tr></thead>` : ""}<tbody>${k.map(x => `<tr>${celler(x).map(c => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
    }
    else if (LI.test(l)) ud.push(liste(l.match(LI)[1].length));
    else { let x = l.trim(); i++; while (i < L.length && L[i].trim() && !blok(L[i])) x += " " + L[i++].trim(); ud.push(`<p>${inline(x)}</p>`); }
  }
  return ud.join("\n");
}
