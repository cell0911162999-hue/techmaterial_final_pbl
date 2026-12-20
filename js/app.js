/* 單頁說課網站：依 js/content.js 產生九個章節、上方導覽、教學活動分頁、模擬器控制與教案預覽。 */
{
const C = window.CONTENT;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const N = n => `<span class="num">${n}</span>`;
const CN = ["一", "二", "三", "四", "五"];
const SIM_SCALE = "1.25";

/* ---------- 圖 ---------- */
const SVG = {
  /* 主視覺：火箭懸浮球的氣流包住球 */
  hero: `<svg viewBox="0 0 520 640" role="img" aria-label="火箭懸浮球的出風口吹出向上的氣流，氣流貼著球面繞過去，把球留在氣流中">
    <defs><marker id="ha" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M1 1L8 5L1 9" fill="none" stroke="#2F64AD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker>
    <marker id="hs" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M1 1L8 5L1 9" fill="none" stroke="#83A69D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
    <circle cx="260" cy="250" r="214" fill="#F4E5BE"/>
    <g fill="none" stroke-linecap="round">
      <path d="M218 468 C196 380 124 312 122 236 C120 156 160 96 140 22" stroke="#83A69D" stroke-width="3" marker-end="url(#hs)"/>
      <path d="M302 468 C324 380 396 312 398 236 C400 156 360 96 380 22" stroke="#83A69D" stroke-width="3" marker-end="url(#hs)"/>
      <path d="M232 468 C222 384 168 324 166 250 C164 168 206 112 196 34" stroke="#2F64AD" stroke-width="4" opacity=".55" marker-end="url(#ha)"/>
      <path d="M288 468 C298 384 352 324 354 250 C356 168 314 112 324 34" stroke="#2F64AD" stroke-width="4" opacity=".55" marker-end="url(#ha)"/>
      <path d="M246 468 C246 390 196 336 194 250 C192 176 230 128 228 50" stroke="#2F64AD" stroke-width="5" marker-end="url(#ha)"/>
      <path d="M274 468 C274 390 324 336 326 250 C328 176 290 128 292 50" stroke="#2F64AD" stroke-width="5" marker-end="url(#ha)"/>
    </g>
    <circle cx="260" cy="250" r="62" fill="#FFFDF8" stroke="#8E5530" stroke-width="5"/>
    <circle cx="240" cy="228" r="14" fill="#F4E5BE"/>
    <path d="M196 600 L210 500 Q260 470 310 500 L324 600 Z" fill="#C98459"/>
    <rect x="236" y="466" width="48" height="22" rx="5" fill="#466A61"/>
    <circle cx="260" cy="540" r="16" fill="#FFFDF8" stroke="#8E5530" stroke-width="4"/>
    <path d="M196 600 L168 620 L170 576 Z M324 600 L352 620 L350 576 Z" fill="#466A61"/>
    <path d="M120 624 H400" stroke="#C98459" stroke-width="4" stroke-linecap="round"/>
  </svg>`,
  /* 新概念圖：球偏到氣流右側時被推回中央 */
  concept: `<svg viewBox="20 20 300 285" role="img" aria-label="球偏到向上氣流的右側，氣流貼著球的左側繞過，靠中央一側流速快、壓力小，紅色箭頭表示球被推回氣流中央">
    <defs><marker id="mb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2F64AD"/></marker>
    <marker id="mr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#B23A2E"/></marker></defs>
    <rect x="150" y="262" width="60" height="38" rx="6" fill="#466A61"/>
    <text x="180" y="286" text-anchor="middle" font-size="13" fill="#fff" font-weight="700">出風口</text>
    <path d="M160 258 L160 40" stroke="#2F64AD" stroke-width="3" fill="none" marker-end="url(#mb)" opacity=".5"/>
    <path d="M180 258 C180 200 172 170 178 140 C186 105 212 95 214 60 L214 40" stroke="#2F64AD" stroke-width="4" fill="none" marker-end="url(#mb)"/>
    <path d="M196 258 C196 215 192 190 198 165 C204 140 236 120 238 90" stroke="#2F64AD" stroke-width="4" fill="none" marker-end="url(#mb)"/>
    <circle cx="236" cy="150" r="34" fill="#F4E5BE" stroke="#8E5530" stroke-width="2"/>
    <path d="M198 150 L150 150" stroke="#B23A2E" stroke-width="7" marker-end="url(#mr)"/>
    <text x="148" y="84" text-anchor="end" font-size="15" fill="#38352E" font-weight="700">靠中央一側</text>
    <text x="148" y="104" text-anchor="end" font-size="15" fill="#2F64AD" font-weight="700">流速快、壓力小</text>
    <text x="140" y="190" text-anchor="end" font-size="15" fill="#B23A2E" font-weight="700">球被推回中央</text>
  </svg>`,
  /* 章節分隔：三條流線 */
  flow: (i) => `<svg class="flowline" viewBox="0 0 1200 48" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke-linecap="round" vector-effect="non-scaling-stroke">
    <path d="M0 ${24 + (i % 2 ? -6 : 6)} C 300 ${i % 2 ? 4 : 44}, 600 ${i % 2 ? 44 : 4}, 900 24 S 1150 ${i % 2 ? 10 : 38}, 1200 24" stroke="#83A69D" stroke-width="2.5" vector-effect="non-scaling-stroke"/>
    <path d="M0 30 C 320 ${i % 2 ? 12 : 48}, 640 ${i % 2 ? 48 : 10}, 940 30 S 1160 ${i % 2 ? 18 : 42}, 1200 30" stroke="#C98459" stroke-width="2.5" vector-effect="non-scaling-stroke"/>
    <path d="M0 18 C 280 ${i % 2 ? 0 : 36}, 560 ${i % 2 ? 36 : 0}, 860 18 S 1140 ${i % 2 ? 4 : 30}, 1200 18" stroke="#2F64AD" stroke-width="2" opacity=".45" vector-effect="non-scaling-stroke"/></g></svg>`
};

/* ---------- 共用片段 ---------- */
const head = (id, n) => {
  const s = C.sections[id];
  return `<div class="hd"><span class="n">${n}</span><div><span class="k">${esc(C.nav[n - 1][1])}</span><h2>${esc(s.title)}</h2></div>${s.lead ? `<p>${esc(s.lead)}</p>` : ""}</div>`;
};
const codeList = (codes, withText = true) => `<ul class="codes">${codes.map(c => `<li><b>${esc(c)}</b>${withText && C.codes[c] ? `<span>${esc(C.codes[c])}</span>` : ""}</li>`).join("")}</ul>`;
const section = (id, n, body, wheat) => `${n > 1 ? SVG.flow(n) : ""}<section class="sec${wheat ? " w" : ""}" id="${id}" aria-labelledby="${id}-h"><div class="wrap">${body.replace('<h2>', `<h2 id="${id}-h">`)}</div></section>`;

/* ---------- 1 課程定位 ---------- */
function s1() {
  const m = C.meta;
  return `<section class="sec hero" id="s1" aria-labelledby="s1-h"><div class="wrap"><div class="g">
    <div>
      <p class="eyebrow"><span>${esc(m.group)}・${esc(m.kind)}</span><span>${N("1")} 課程定位</span></p>
      <h1 id="s1-h">${esc(m.title)}</h1>
      <p class="sub">${esc(m.subtitle)}</p>
      <div class="cq"><span class="lbl">核心問題</span><b>${esc(m.coreQuestion)}</b></div>
      <p class="sum">${esc(m.summary)}</p>
      <div class="acts"><a class="btn main" href="#s2">課程設計架構圖 ↓</a><a class="btn" href="#s7">懸浮球實驗室</a></div>
      <dl class="facts">${m.facts.map(f => `<div><dt>${esc(f[0])}</dt><dd><b>${esc(f[1])}</b><span>${esc(f[2])}</span></dd></div>`).join("")}</dl>
      <p class="team">教學設計　<b>${m.members.map(esc).join("、")}</b></p>
    </div>
    <div class="pic">${SVG.hero}</div>
  </div></div></section>`;
}

/* ---------- 2 課程架構 ---------- */
function s2() {
  const st = C.structure;
  return section("s2", 2, `${head("s2", 2)}
    <div class="stats">
      <div>${N("5")}<span class="u">節課</span><span class="x">每節 40 分鐘</span></div>
      <div>${N("200")}<span class="u">分鐘</span><span class="x">國小六年級下學期</span></div>
      <div>${N(C.assessment.length)}<span class="u">項評量</span><span class="x">以學習表現作為評量標準</span></div>
    </div>
    <div class="path">
      <div class="poeband"><span>POE 探究 <i class="it">Predict · Observe · Explain</i></span></div><div class="gap"></div>
      ${st.map(s => `<article class="step${s.sim ? " sim" : ""}">
        <div class="top2">${N(s.n)}<span class="wk">第${CN[s.n - 1]}節</span></div>
        <h3>${esc(s.name)}</h3>
        <span class="chip ${s.poe ? "s" : "c"} stage">${esc(s.stage)}</span>
        ${s.en ? `<span class="en it">${esc(s.en)}</span>` : ""}
        ${s.sim ? `<a href="#s7">使用懸浮球實驗室 →</a>` : ""}
        <p class="ev"><b>形成性評量</b>${esc(s.eval)}</p>
      </article>`).join("")}
    </div>`, true);
}

/* ---------- 3 教學理念 ---------- */
function s3() {
  const roman = ["i", "ii", "iii"];
  return section("s3", 3, `${head("s3", 3)}
    <div class="ideas">${C.ideas.map((d, i) => `<article class="idea"><span class="num">${roman[i]}</span><h3>${esc(d.h)}</h3><p>${esc(d.p)}</p></article>`).join("")}</div>
    <p class="poe-line it">Predict · Observe · Explain <small>預測 → 觀察 → 解釋（POE 探究流程）</small></p>
    <div class="two">
      <div class="card"><h3>總綱核心素養</h3><ul class="comp">${C.competencies.map(c => `<li>${N(c[0])}<b>${esc(c[1])}</b><span>${esc(c[2])}</span></li>`).join("")}</ul></div>
      <div class="stack">
        <div class="card"><h3>跨領域統整</h3><p>${esc(C.crossDomain)}</p></div>
        <div class="card"><h3>教學設備</h3><div class="chips">${C.equipment.map(e => `<span class="chip">${esc(e)}</span>`).join("")}</div></div>
      </div>
    </div>`);
}

/* ---------- 4 先備知識與新概念 ---------- */
function s4() {
  const p = C.prior;
  return section("s4", 4, `${head("s4", 4)}
    <div class="bridge">
      <div class="card k"><h3>先備知識</h3><ul>${p.known.map(k => `<li>${esc(k)}</li>`).join("")}</ul></div>
      <span class="arr" aria-hidden="true">→</span>
      <div class="old"><span class="lbl">舊經驗的解釋</span><b>「${esc(p.oldExplanation)}」</b></div>
      <span class="arr" aria-hidden="true">→</span>
      <div class="card x"><h3>舊經驗無法解釋的現象</h3><ul>${p.puzzles.map(k => `<li>${esc(k)}</li>`).join("")}</ul></div>
    </div>
    <div class="concept">
      <figure>${SVG.concept}<figcaption class="note"><span class="k-flow">藍色</span>＝氣流方向　<span class="k-push">紅色</span>＝壓力推擠方向</figcaption></figure>
      <div class="con">${C.concepts.map(c => `<div><h3>${esc(c.name)}<span class="it">${esc(c.en)}</span></h3><p>${esc(c.text)}</p></div>`).join("")}
        <p class="note">${esc(C.conceptNote)}</p></div>
    </div>
    <details class="more"><summary>先備知識（教案原文）</summary>
      <div class="full">${p.full.map(g => `<div><h4>${esc(g.h)}</h4><ul>${g.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("")}</div>
    </details>`, true);
}

/* ---------- 5 學習目標 ---------- */
function s5() {
  const mx = C.matrix, short = c => (C.codes[c] || "").replace(/。$/, "");
  const rowText = r => r.split("、").map(x => x.startsWith("pa") ? "自 " + x : x).map(short).filter(Boolean)[0] || "";
  return section("s5", 5, `${head("s5", 5)}
    <div class="goals">${C.goals.map((g, i) => `<article class="goal"><span class="num">${i + 1}<small>目標</small></span><p>${esc(g)}</p><span class="note">活動${CN[i]}</span></article>`).join("")}</div>
    <h3 class="tbl-h">雙向細目表</h3>
    <div class="scroll"><table class="mx">
      <thead><tr><th scope="col">學習表現 ＼ 學習內容</th>${mx.cols.map(c => `<th scope="col"><b>${esc(c)}</b><span>${esc(short(c))}</span></th>`).join("")}</tr></thead>
      <tbody>${mx.rows.map(r => `<tr><th scope="row"><b>${esc(r[0])}</b><span>${esc(rowText(r[0]))}</span></th>${r[1].map(v => v ? `<td class="on"><b>${v}</b><span>目標 ${v}・活動${CN[v - 1]}</span></td>` : `<td class="off"><span class="note">—</span></td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>
    <div class="focus"><h3 class="tbl-h">學習重點</h3>${C.focus.map(f => `<div class="row"><b>${esc(f.domain)}</b>
      <div><h4>學習內容</h4>${codeList(f.content, false)}</div>
      <div><h4>學習表現</h4>${codeList(f.perf, false)}</div></div>`).join("")}
      <details class="more"><summary>課綱條目全文</summary><div class="full">${C.focus.map(f => `<div><h4>${esc(f.domain)}</h4>${codeList([...f.content, ...f.perf])}</div>`).join("")}</div></details></div>`);
}

/* ---------- 6 教學活動 ---------- */
function lessonPanel(l, i) {
  const total = l.steps.reduce((a, s) => a + s.min, 0);
  return `<div class="panel" role="tabpanel" id="lp${i}" aria-labelledby="lt${i}"${i ? " hidden" : ""}>
    <div class="ph">
      <div>
        <div class="meta"><span class="chip c">第${CN[i]}節・活動${CN[i]}</span><span class="chip ${i < 2 ? "s" : ""}">${esc(l.stage)}</span></div>
        <h3>${esc(l.name)}</h3><p class="sub">${esc(l.sub)}</p>
        <p class="brief">${esc(l.brief)}</p>
      </div>
      <div class="time"><span class="lbl">時間分配</span><div class="big">${N(total)}<b>分鐘</b></div>
        <div class="bar" role="img" aria-label="${l.steps.map(s => `${s.phase} ${s.min} 分鐘`).join("、")}">${l.steps.map((s, k) => `<i class="c${k}" style="flex:${s.min}"></i>`).join("")}</div>
        <ul class="legend">${l.steps.map((s, k) => `<li><i class="c${k}"></i><span>${esc(s.phase)}</span>${N(s.min + "′")}</li>`).join("")}</ul>
      </div>
    </div>
    <div class="pg">
      <div><span class="lbl">學習表現</span>${codeList(l.perf, false)}<span class="lbl">學習內容</span>${codeList(l.content, false)}</div>
      <div><span class="lbl">活動學習目標</span><ol class="ol">${l.goals.map((g, k) => `<li>${N(k + 1)}<span>${esc(g)}</span></li>`).join("")}</ol></div>
    </div>
    <div class="steps">
      <div>${l.steps.map((s, k) => `<div class="st"><div class="m">${N(String(k + 1).padStart(2, "0"))}<span class="c${k}">${s.min} 分鐘</span></div>
        <div><h4>${esc(s.name)}<small>【${esc(s.phase)}】</small></h4><ul>${s.items.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div></div>`).join("")}</div>
      <div class="aside">
        <div class="box q"><h4>關鍵提問</h4><ul>${l.questions.map(q => `<li>${esc(q)}</li>`).join("")}</ul></div>
        <div class="box"><h4>評量方式</h4><ul class="ev">${l.assess.map(a => `<li><b>${esc(a[0])}</b><span>${esc(a[1])}</span></li>`).join("")}</ul></div>
        <div class="box"><h4>教學設備</h4><div class="chips">${l.tools.map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div></div>
        ${l.sim ? `<a class="btn main" href="#s7">開啟懸浮球實驗室 ↓</a>` : ""}
      </div>
    </div>
  </div>`;
}
function s6() {
  return section("s6", 6, `${head("s6", 6)}
    <div class="tabs" role="tablist" aria-label="選擇節次">${C.lessons.map((l, i) => `<button class="tab" role="tab" id="lt${i}" aria-controls="lp${i}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}" data-tab="${i}">${N(i + 1)}<b>${esc(l.name)}</b><span>${esc(l.stage)}</span></button>`).join("")}</div>
    ${C.lessons.map(lessonPanel).join("")}`, true);
}

/* ---------- 7 實驗室 ---------- */
function s7() {
  const s = C.sim;
  return section("s7", 7, `${head("s7", 7)}
    <p class="simq"><small>第三節關鍵提問</small>${esc(s.question)}</p>
    <div class="simbar"><div class="chips"><span class="lbl" style="margin:0 .4rem 0 0">可操作變因</span>${s.vars.map(v => `<span class="chip">${esc(v)}</span>`).join("")}</div>
      <button class="btn" type="button" data-act="simfs">⛶ 全螢幕</button>
      <button class="btn" type="button" data-act="simreset">↺ 重新設定</button>
      <a class="btn" href="${esc(s.src)}?scale=${SIM_SCALE}" target="_blank" rel="noopener">↗ 另開新頁</a></div>
    <div class="simwrap" id="simwrap">
      <div class="fsx"><button class="btn" type="button" data-act="simreset">↺ 重新設定</button><button class="btn main" type="button" data-act="simfs">結束全螢幕</button></div>
      <iframe id="simframe" title="${esc(s.name)}模擬器" loading="lazy" src="${esc(s.src)}?scale=${SIM_SCALE}"></iframe>
    </div>`);
}

/* ---------- 8 評量方式 ---------- */
function s8() {
  return section("s8", 8, `${head("s8", 8)}
    <div class="rub">
      <div class="row hdr" aria-hidden="true"><span>項次</span><span>以學習表現作為評量標準</span><span>評量工具</span><span>具體評量方式</span></div>
      ${C.assessment.map((a, i) => `<article class="row">${N(i + 1)}
        <div>${codeList(a.perf, false)}<p class="note">對應學習內容　<b>${esc(a.content)}</b></p></div>
        <div class="tool"><b>${esc(a.tool)}</b><span>${esc(a.lesson)}</span></div>
        <p>${esc(a.basis)}</p></article>`).join("")}
    </div>`, true);
}

/* ---------- 9 教學附件 ---------- */
function s9() {
  const r = C.resources;
  return section("s9", 9, `${head("s9", 9)}
    <div class="att">
      <article class="card"><span class="tag">PDF・${r.planPages} 頁</span><h3>完整教案</h3>
        <p>雙向細目、教案概述、評量方式、課程設計架構圖、五個活動的步驟與附錄學習單。</p>
        <div class="acts"><a class="btn main" href="${esc(r.planPdf)}" download="火箭懸浮球_完整教案.pdf">下載 PDF</a><button class="btn" type="button" data-view="1">全螢幕預覽</button></div></article>
    </div>
    <h3 class="tbl-h ws-h">學習單<small>${r.worksheets.length} 份，取自教案附錄。${esc(r.worksheetNote)}</small></h3>
    <div class="ws">${r.worksheets.map(w => `<article class="card"><span class="tag">${esc(w.lesson)}・${w.pages} 頁</span>
      <h3>${esc(w.title)}</h3><p>${esc(w.sub)}</p>
      <div class="acts"><a class="btn main" href="${esc(w.file)}" download="${esc(w.lesson + "_" + w.title)}.pdf">下載</a><button class="btn" type="button" data-view="${w.page}">預覽</button></div></article>`).join("")}</div>
    <div class="refs"><h3 class="tbl-h">參考資料</h3><ol>${r.references.map((x, i) => `<li>${N(String(i + 1).padStart(2, "0"))}<span>${esc(x)}</span></li>`).join("")}</ol></div>`);
}

/* ---------- 導覽與頁尾 ---------- */
$("#top").innerHTML = `<div class="in"><a class="brand" href="#s1">${esc(C.meta.title)}</a>
  <nav class="nav" aria-label="章節">${C.nav.map((n, i) => `<a href="#${n[0]}" data-sec="${n[0]}">${N(i + 1)}${esc(n[1])}</a>`).join("")}</nav></div>`;
$("#main").innerHTML = [s1, s2, s3, s4, s5, s6, s7, s8, s9].map(f => f()).join("");
$("#foot").innerHTML = `<div class="in">
  <div><p class="use">${esc(C.meta.footerNote)}</p><p class="ttl">${esc(C.meta.title)}：${esc(C.meta.subtitle)}｜${esc(C.meta.group)} ${esc(C.meta.kind)}</p></div>
  <a class="btn" href="#s1">回到頂端 ↑</a>
  <p class="mem"><b>組員</b>${C.meta.members.map(m => `<span>${esc(m)}</span>`).join("")}</p></div>`;

/* 目前章節 */
const links = [...document.querySelectorAll(".nav a")];
const mark = id => links.forEach(a => {
  const on = a.dataset.sec === id;
  a.toggleAttribute("aria-current", on);
  if (on) { const n = a.parentNode, l = a.offsetLeft - n.offsetLeft; if (l < n.scrollLeft || l + a.offsetWidth > n.scrollLeft + n.clientWidth) n.scrollLeft = l - 16; }
});
const spy = new IntersectionObserver(es => {
  const v = es.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
  if (v) mark(v.target.id);
}, { rootMargin: "-30% 0px -60% 0px" });
document.querySelectorAll("main .sec").forEach(s => spy.observe(s));

/* 教學活動分頁 */
const tabs = [...document.querySelectorAll(".tab")];
function pick(i, focus) {
  tabs.forEach((t, k) => { t.setAttribute("aria-selected", k === i); t.tabIndex = k === i ? 0 : -1; $("#lp" + k).hidden = k !== i; });
  if (focus) tabs[i].focus();
}
$(".tabs").addEventListener("keydown", e => {
  const i = tabs.indexOf(document.activeElement); if (i < 0) return;
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); pick((i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length, true); }
});

/* 教案預覽 */
const viewer = $("#viewer");
function openViewer(page) {
  const r = C.resources;
  if (!viewer.dataset.built) {
    viewer.innerHTML = `<div class="vbar"><b>完整教案（${r.planPages} 頁）</b><a class="btn" href="${esc(r.planPdf)}" download="火箭懸浮球_完整教案.pdf">下載 PDF</a><button class="btn main" type="button" data-close>關閉</button></div>
      <div class="pages">${Array.from({ length: r.planPages }, (_, i) => `<figure id="pg${i + 1}"><img src="files/plan/p-${String(i + 1).padStart(2, "0")}.jpg" alt="教案第 ${i + 1} 頁" loading="lazy" width="1240" height="1752"><figcaption>第 ${i + 1} 頁</figcaption></figure>`).join("")}</div>`;
    viewer.dataset.built = 1;
  }
  viewer.showModal();
  const el = $("#pg" + page);
  viewer.scrollTop = el ? el.offsetTop - $(".vbar").offsetHeight - 8 : 0;
}

/* 模擬器 */
const frame = $("#simframe");
function toggleFs(el) {
  try {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
  } catch (e) {}
}

document.addEventListener("click", e => {
  const t = e.target.closest("button,a"); if (!t) return;
  if (t.dataset.tab) pick(+t.dataset.tab);
  else if (t.dataset.view) openViewer(+t.dataset.view);
  else if (t.hasAttribute("data-close")) viewer.close();
  else if (t.dataset.act === "simfs") toggleFs($("#simwrap"));
  else if (t.dataset.act === "simreset") { try { frame.contentDocument.getElementById("resetAll").click(); } catch (err) { frame.src = frame.src; } }
});
viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });


/* 字型載入後版面會變高：帶 #章節 開啟時重新對齊 */
if (location.hash.length > 1) {
  const go = () => { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView({ behavior: "instant" }); };
  go(); document.fonts.ready.then(go);
}
}
