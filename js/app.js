/* 單頁說課網站：依 js/content.js 產生封面與九個章節、上方導覽、教學活動分頁、模擬器控制與教案預覽。 */
{
const C = window.CONTENT;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const CN = ["一", "二", "三", "四", "五"];
const SIM_SCALE = "1.25";
const SIM_VAR = "pos";   /* 開啟實驗室時預選的變因：球擺放的位置 */

/* ---------- 圖 ---------- */
/* 手繪線條裝飾（純裝飾，對螢幕閱讀器隱藏） */
const LINE = {
  a: `<svg viewBox="0 0 420 300" aria-hidden="true"><path d="M-10 230 C40 160 80 120 120 150 C160 180 150 280 110 270 C70 260 90 130 160 90 C230 50 250 170 220 200 C190 230 200 90 280 50 C330 25 380 10 420 -10"/></svg>`,
  b: `<svg viewBox="0 0 480 330" aria-hidden="true"><path d="M-10 320 C50 240 110 220 140 250 C175 285 140 320 120 300 C95 275 110 160 170 120 C230 80 270 160 300 190 C340 230 380 210 400 150 C420 90 440 60 470 40"/></svg>`,
  c: `<svg viewBox="0 0 380 260" aria-hidden="true"><path d="M20 10 C90 0 130 40 110 80 C90 120 20 110 30 70 C40 30 140 40 170 90 C200 140 150 190 120 170 C90 150 170 120 250 150 C300 170 340 200 370 230"/></svg>`
};
const deco = (...pos) => pos.map(p => `<span class="deco ${p}">${LINE[p.split("-")[0]]}</span>`).join("");

/* 新概念圖：球偏到氣流右側時被推回中央 */
const CONCEPT = `<svg viewBox="20 20 300 285" role="img" aria-label="球偏到向上氣流的右側，氣流貼著球的左側繞過，靠中央一側流速快、壓力小，紅色箭頭表示球被推回氣流中央">
  <defs><marker id="mb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#3B63E0"/></marker>
  <marker id="mr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#D93A3A"/></marker></defs>
  <rect x="150" y="262" width="60" height="38" rx="8" fill="#3B63E0"/>
  <text x="180" y="286" text-anchor="middle" font-size="13" fill="#fff" font-weight="700">出風口</text>
  <path d="M160 258 L160 40" stroke="#3B63E0" stroke-width="3" fill="none" marker-end="url(#mb)" opacity=".4"/>
  <path d="M180 258 C180 200 172 170 178 140 C186 105 212 95 214 60 L214 40" stroke="#3B63E0" stroke-width="4" fill="none" marker-end="url(#mb)"/>
  <path d="M196 258 C196 215 192 190 198 165 C204 140 236 120 238 90" stroke="#3B63E0" stroke-width="4" fill="none" marker-end="url(#mb)"/>
  <circle cx="236" cy="150" r="34" fill="#fff" stroke="#1F1F1F" stroke-width="3"/>
  <path d="M198 150 L150 150" stroke="#D93A3A" stroke-width="7" marker-end="url(#mr)"/>
  <text x="148" y="84" text-anchor="end" font-size="15" fill="#1F1F1F" font-weight="700">靠中央一側</text>
  <text x="148" y="104" text-anchor="end" font-size="15" fill="#3B63E0" font-weight="700">流速快、壓力小</text>
  <text x="140" y="190" text-anchor="end" font-size="15" fill="#D93A3A" font-weight="700">球被推回中央</text>
</svg>`;

/* ---------- 共用 ---------- */
/* 封面：火箭懸浮球教具示意圖（外型同模擬器） */
const rocket = k => `<svg viewBox="0 0 360 470" role="img" aria-label="火箭懸浮球教具示意圖：藍色火箭機身，頂端出風口向上吹出氣流，保麗龍球浮在氣流中，底座有電源開關">
  <defs><marker id="rk-${k}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#3B63E0"/></marker></defs>
  <g fill="none" stroke="#3B63E0" stroke-width="4" stroke-linecap="round" marker-end="url(#rk-${k})">
    <path d="M168 176 C160 140 136 112 138 70 C139 46 148 30 152 16"/>
    <path d="M192 176 C200 140 224 112 222 70 C221 46 212 30 208 16"/>
    <path d="M180 176 V150" opacity=".55"/>
  </g>
  <circle cx="180" cy="98" r="34" fill="#fff" stroke="#1F1F1F" stroke-width="4"/>
  <path d="M164 84 a20 20 0 0 1 14 -8" fill="none" stroke="#C9D5F6" stroke-width="5" stroke-linecap="round"/>
  <path d="M138 384 L110 384 L138 330 Z M222 384 L250 384 L222 330 Z" fill="#1E3A8A"/>
  <rect x="138" y="184" width="84" height="200" rx="22" ry="22" fill="#3B63E0"/>
  <rect x="138" y="360" width="84" height="24" fill="#3B63E0"/>
  <rect x="158" y="172" width="44" height="14" rx="7" fill="#0F1E45"/>
  <circle cx="180" cy="250" r="21" fill="#fff"/><circle cx="180" cy="250" r="15" fill="#93C5FD"/>
  <text x="180" y="330" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">火箭懸浮球</text>
  <line x1="40" y1="384" x2="320" y2="384" stroke="#1F1F1F" stroke-width="3" stroke-linecap="round"/>
  <rect x="136" y="400" width="88" height="34" rx="11" fill="#1E3A8A"/>
  <rect x="180" y="404" width="40" height="26" rx="8" fill="#22C55E"/>
  <text x="200" y="422" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">開</text>
  <text x="158" y="422" text-anchor="middle" font-size="13" font-weight="700" fill="#CBD5E1">電源</text>
  <g font-size="17" font-weight="700" fill="#1F1F1F">
    <path d="M216 92 H262" stroke="#555B66" stroke-width="2"/><text x="268" y="98">保麗龍球</text>
    <path d="M156 179 H96" stroke="#555B66" stroke-width="2"/><text x="90" y="185" text-anchor="end">出風口</text>
    <path d="M224 270 H262" stroke="#555B66" stroke-width="2"/><text x="268" y="276">機身</text>
    <path d="M226 417 H262" stroke="#555B66" stroke-width="2"/><text x="268" y="423">電源開關</text>
  </g>
</svg>`;
/* 教學活動示意圖（依組員提供的草圖重繪） */
const arrowDef = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="${c}"/></marker>`;
const FIG = {
  paper: `<svg viewBox="0 0 300 280" role="img" aria-label="兩張 A4 紙平行下垂，從兩張紙中間往下吹氣，預測紙會分開還是靠攏">
  <defs>${arrowDef("fp-b", "#3B63E0")}</defs>
  <rect x="92" y="40" width="30" height="10" rx="3" fill="#1E3A8A"/><rect x="178" y="40" width="30" height="10" rx="3" fill="#1E3A8A"/>
  <path d="M102 50Q98 140 104 232H114Q108 140 112 50Z" fill="#fff" stroke="#1F1F1F" stroke-width="3" stroke-linejoin="round"/>
  <path d="M198 50Q202 140 196 232H186Q192 140 188 50Z" fill="#fff" stroke="#1F1F1F" stroke-width="3" stroke-linejoin="round"/>
  <g stroke="#3B63E0" stroke-width="3.5" stroke-dasharray="8 6" fill="none" marker-end="url(#fp-b)"><path d="M141 40V200"/><path d="M159 40V200"/></g>
  <g font-size="30" font-weight="900" fill="#555B66" text-anchor="middle"><text x="62" y="150">?</text><text x="238" y="150">?</text></g>
  <g font-size="19" font-weight="700" text-anchor="middle">
    <text x="150" y="26" fill="#3B63E0">從中間吹氣</text>
    <text x="107" y="252" fill="#555B66">A4 紙</text><text x="193" y="252" fill="#555B66">A4 紙</text>
    <text x="150" y="276" fill="#1F1F1F">紙會分開，還是靠攏？</text>
  </g></svg>`,
  straw: `<svg viewBox="50 0 300 280" role="img" aria-label="可彎曲吸管向上吹氣，保麗龍球浮在吸管上方的氣流中；氣流向上，重力向下">
  <defs>${arrowDef("fa-b", "#3B63E0")}${arrowDef("fa-r", "#D93A3A")}</defs>
  <g stroke="#3B63E0" stroke-width="3" stroke-dasharray="7 6" fill="none"><path d="M234 148 224 124"/><path d="M241 148V124"/><path d="M248 148 258 124"/></g>
  <path d="M60 226H230V146H252V248H60Z" fill="#DCE5FB" stroke="#3B63E0" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="241" cy="92" r="30" fill="#fff" stroke="#1F1F1F" stroke-width="3.5"/>
  <path d="M241 56V18" stroke="#3B63E0" stroke-width="4" marker-end="url(#fa-b)"/>
  <path d="M241 98V136" stroke="#D93A3A" stroke-width="4" marker-end="url(#fa-r)"/>
  <g font-size="19" font-weight="700">
    <text x="258" y="34" fill="#3B63E0">向上氣流</text>
    <text x="262" y="128" fill="#D93A3A">重力</text>
    <path d="M206 92H160" stroke="#555B66" stroke-width="2"/><text x="154" y="98" text-anchor="end" fill="#1F1F1F">保麗龍球</text>
    <text x="60" y="272" fill="#1F1F1F">可彎曲吸管（吹氣）</text>
  </g></svg>`,
  device: `<svg viewBox="0 0 480 270" role="img" aria-label="火箭懸浮球裝置示意圖：機身內的馬達與明輪把氣流從出風口向上吹出，中間氣流快、壓力小，外面空氣幾乎不動、壓力大，把保麗龍球推回氣流中央">
  <defs>${arrowDef("fd-b", "#3B63E0")}${arrowDef("fd-r", "#D93A3A")}</defs>
  <rect x="194" y="36" width="92" height="134" fill="#EDF2FD"/>
  <g stroke="#3B63E0" stroke-width="3" stroke-dasharray="7 6" fill="none" marker-end="url(#fd-b)"><path d="M208 166V44"/><path d="M240 166V44"/><path d="M272 166V44"/></g>
  <circle cx="240" cy="104" r="38" fill="#fff" stroke="#1F1F1F" stroke-width="3.5"/>
  <text x="240" y="109" text-anchor="middle" font-size="14" font-weight="700" fill="#1F1F1F">保麗龍球</text>
  <path d="M190 262H158L190 206ZM290 262H322L290 206Z" fill="#1E3A8A"/>
  <rect x="190" y="170" width="100" height="92" rx="8" fill="#3B63E0"/>
  <rect x="200" y="180" width="80" height="6" rx="3" fill="#fff" opacity=".8"/>
  <rect x="222" y="196" width="36" height="38" rx="4" fill="#0F1E45"/>
  <text x="240" y="254" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">馬達與明輪</text>
  <path d="M54 104H192" stroke="#D93A3A" stroke-width="4" marker-end="url(#fd-r)"/>
  <path d="M426 104H288" stroke="#D93A3A" stroke-width="4" marker-end="url(#fd-r)"/>
  <g font-size="16" font-weight="700" text-anchor="middle">
    <text x="240" y="24" fill="#3B63E0">中間氣流快、壓力小</text>
    <text x="118" y="70" fill="#D93A3A">外面幾乎不動</text><text x="118" y="90" fill="#D93A3A">壓力大</text>
    <text x="362" y="70" fill="#D93A3A">外面幾乎不動</text><text x="362" y="90" fill="#D93A3A">壓力大</text>
  </g></svg>`,
  cups: `<svg viewBox="0 0 480 280" role="img" aria-label="不碰球挑戰示意圖：吸管在杯外斜向吹氣，杯外氣流快、壓力小，杯內氣流慢、壓力大，把杯底的乒乓球往上推出杯外">
  <defs>${arrowDef("fc-b", "#3B63E0")}${arrowDef("fc-r", "#D93A3A")}${arrowDef("fc-d", "#2D50C0")}${arrowDef("fc-g", "#8A93A6")}</defs>
  <path d="M200 130H330L316 250H214Z" fill="#F4F7FE" stroke="#1F1F1F" stroke-width="3" stroke-linejoin="round"/>
  <path d="M20 250H460" stroke="#1F1F1F" stroke-width="3" stroke-linecap="round"/>
  <rect x="0" y="-7" width="104" height="14" rx="3" transform="translate(146 4) rotate(56)" fill="#DCE5FB" stroke="#3B63E0" stroke-width="2.5"/>
  <g stroke="#3B63E0" stroke-width="3.5" fill="none" marker-end="url(#fc-b)"><path d="M210 96Q226 112 254 112H400"/><path d="M198 102Q214 124 254 124H400"/></g>
  <g stroke="#8A93A6" stroke-width="2.5" stroke-dasharray="3 5" fill="none" marker-end="url(#fc-g)"><path d="M118 132Q150 116 180 116"/><path d="M290 40Q262 50 240 80"/></g>
  <circle cx="265" cy="226" r="22" fill="#fff" stroke="#1F1F1F" stroke-width="3.5"/>
  <path d="M265 198V146" stroke="#D93A3A" stroke-width="4" marker-end="url(#fc-r)"/>
  <circle cx="420" cy="196" r="22" fill="#fff" stroke="#1F1F1F" stroke-width="2.5" stroke-dasharray="5 5" opacity=".55"/>
  <path d="M282 134C300 92 382 92 410 168" stroke="#2D50C0" stroke-width="3" stroke-dasharray="7 6" fill="none" marker-end="url(#fc-d)"/>
  <g font-size="16" font-weight="700">
    <text x="136" y="40" text-anchor="end" fill="#3B63E0">吸管在杯外吹氣</text>
    <text x="300" y="58" font-size="14" fill="#3B63E0">白努利定律</text><text x="300" y="80" fill="#3B63E0">杯外：氣流快、壓力小</text>
    <text x="196" y="176" text-anchor="end" fill="#D93A3A">杯內：氣流慢、壓力大</text><text x="196" y="196" text-anchor="end" fill="#D93A3A">把球往上推</text>
  </g>
  <g font-size="15" font-weight="700" fill="#555B66" text-anchor="middle"><text x="265" y="273">杯 1（起點）</text><text x="420" y="273">球被推出杯外</text></g>
  </svg>`
};
const head = (id, extra = "") => `<div class="hd"><h2 id="${id}-h">${esc(C.sections[id].title)}</h2>${extra}</div>`;
const section = (id, body, decos = "") => `<section class="sec" id="${id}" aria-labelledby="${id}-h">${decos}<div class="wrap">${body}</div></section>`;
const short = c => (C.codes[c] || "").replace(/。$/, "");

/* ---------- 封面 ---------- */
function s1() {
  const m = C.meta;
  return `<section class="sec cover" id="s1" aria-labelledby="s1-h">${deco("b-bl", "c-br")}<div class="wrap">
    <figure class="rocket">${rocket("c")}</figure>
    <div class="ct">
      <h1 id="s1-h">${esc(m.title)}</h1>
      <p class="sub">${esc(m.subtitle)}</p>
      <p class="course">${esc(m.course)}　${esc(m.group)}</p>
      <p class="mem">${m.members.map(esc).join("、")}</p>
      <p class="acts"><a class="btn main" href="${esc(C.resources.slides)}" target="_blank" rel="noopener">試教簡報</a></p>
    </div>
  </div></section>`;
}

/* ---------- 教案簡介 ---------- */
function s2() {
  const t = C.intro;
  return section("s2", `${head("s2")}
    <div class="intro">
      ${t.domains.map(d => `<div class="box"><span class="k">${esc(d[0])}</span><b>${esc(d[1])}</b></div>`).join("")}
      <div class="box"><span class="k">教學節數</span><b>${esc(t.lessons)}</b></div>
      <div class="box fill"><span class="k">實施年級</span><b>${esc(t.grade)}</b></div>
    </div>
    <div class="cg">
      <div class="box comp"><h3>核心素養<small>總綱</small></h3>
        <ul>${t.competencies.map(c => `<li><b><i>${esc(c[0])}</i>${esc(c[1])}</b><span>${esc(c[2])}</span></li>`).join("")}</ul></div>
      <div class="box gl"><h3>學習目標</h3>
        <ol>${C.goals.map((g, k) => `<li><i>目標${CN[k]}</i><span>${esc(g)}</span></li>`).join("")}</ol></div>
    </div>`, deco("a-tl"));
}

/* ---------- 先備知識與新概念 ---------- */
function s3() {
  return section("s3", `${head("s3")}
    <div class="pk">
      <div class="box old">
        <h3>舊經驗</h3>
        ${C.prior.map(g => `<div class="gr"><p class="when"><b>${esc(g.when)}</b><span>${esc(g.where)}</span></p>
          <ul>${g.items.map(it => `<li><b>${esc(it[0])}</b><span>${esc(it[1])}</span></li>`).join("")}</ul></div>`).join("")}
      </div>
      <span class="arr" aria-hidden="true"></span>
      <div class="box new">
        <h3>新概念<small>${esc(C.newConcept)}</small></h3>
        <div class="concept">
          <figure>${CONCEPT}<figcaption class="note"><span class="k-flow">藍色</span>＝氣流方向　<span class="k-push">紅色</span>＝壓力推擠方向</figcaption></figure>
          <div class="con">${C.concepts.map(c => `<div><h4>${esc(c.name)}</h4><p>${esc(c.text)}</p></div>`).join("")}</div>
        </div>
      </div>
    </div>`);
}

/* ---------- 課程設計架構圖 ---------- */
function s4() {
  return section("s4", `${head("s4")}
    <div class="poeband"><span>POE 探究</span></div>
    <ol class="path">${C.structure.map(s => `<li class="box${s.sim ? " fill" : ""}">
      <span class="k">第${CN[s.n - 1]}節</span><b>${esc(s.name)}</b><span class="stage">${esc(s.stage)}</span>
      <span class="ev">${esc(s.eval)}</span></li>`).join("")}</ol>
    <p class="note center">下方為各節形成性評量</p>`, deco("c-tl"));
}

/* ---------- 雙向細目表 ---------- */
function s5() {
  const mx = C.matrix;
  const rowCodes = r => r.split("、").map(x => x.startsWith("pa") ? "自 " + x : x);
  return section("s5", `${head("s5")}
    <table class="mx">
      <colgroup><col class="c0">${mx.cols.map(() => "<col>").join("")}</colgroup>
      <thead><tr><th scope="col" class="corner">學習表現 ＼ 學習內容</th>${mx.cols.map(c => `<th scope="col"><b>${esc(c)}</b><span>${esc(short(c))}</span></th>`).join("")}</tr></thead>
      <tbody>${mx.rows.map(r => `<tr><th scope="row"><b>${esc(r[0])}</b>${rowCodes(r[0]).map(c => `<span>${esc(short(c))}</span>`).join("")}</th>${r[1].map(v => v ? `<td class="on"><b>目標${CN[v - 1]}<small>活動${CN[v - 1]}</small></b><span>${esc(C.goals[v - 1])}</span></td>` : `<td class="off"></td>`).join("")}</tr>`).join("")}</tbody>
    </table>`);
}

/* ---------- 教學活動 ---------- */
const evList = l => `<span class="lbl">評量方式</span><ul class="ev">${l.assess.map(a => `<li><b>${esc(a[0])}</b><span>${esc(a[1])}</span></li>`).join("")}</ul>`;
const figBox = (l, hidden) => `<figure class="vid dev" data-pane="dev"${hidden ? " hidden" : ""}>${FIG[l.fig.key]}</figure>`;
function figCol(l, i) {
  if (l.fig2) return `<div class="figpair">${[l.fig2, l.fig].map(f => `<div><span class="lbl">${esc(f.label)}</span><figure class="vid dev">${FIG[f.key]}</figure></div>`).join("")}</div>`;
  if (!l.video) return `<span class="lbl">${esc(l.fig.label)}</span>${figBox(l)}`;
  return `<div class="vsw" role="group" aria-label="切換影片與示意圖"><button type="button" class="on" aria-pressed="true" data-vsw="vid">組裝示範影片</button><button type="button" aria-pressed="false" data-vsw="dev">${esc(l.fig.label)}</button></div>
        <div class="vid" data-pane="vid"><iframe src="https://www.youtube-nocookie.com/embed/${esc(l.video.id)}?rel=0&enablejsapi=1" title="${esc(l.video.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>${figBox(l, true)}`;
}
function lessonPanel(l, i) {
  return `<div class="panel" role="tabpanel" id="lp${i}" aria-labelledby="lt${i}"${i ? " hidden" : ""}>
    <div class="ph"><span class="chip">第${CN[i]}節・40 分鐘</span><span class="chip line">${esc(l.stage)}</span><h3>${esc(l.name)}</h3>
      ${l.sim ? `<a class="btn main" href="#s7">懸浮球實驗室 ↓</a>` : ""}</div>
    <div class="pg${l.fig ? " has-vid" : ""}">
      <div><span class="lbl">活動學習目標</span><ol class="ol">${l.goals.map((g, k) => `<li><i>${k + 1}</i><span>${esc(g)}</span></li>`).join("")}</ol>${l.fig ? evList(l) : ""}</div>
      ${l.fig ? `<div>${figCol(l, i)}</div>` : `<div>${evList(l)}</div>`}
    </div>
    <p class="tools"><b>教學設備</b>${l.tools.map(esc).join("、")}</p>
  </div>`;
}
function s6() {
  return section("s6", `${head("s6")}
    <div class="tabs" role="tablist" aria-label="選擇節次">${C.lessons.map((l, i) => `<button class="tab" role="tab" id="lt${i}" aria-controls="lp${i}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}" data-tab="${i}"><i>${i + 1}</i><b>${esc(l.name)}</b></button>`).join("")}</div>
    ${C.lessons.map(lessonPanel).join("")}`);
}

/* ---------- 實驗室 ---------- */
function s7() {
  const s = C.sim;
  return section("s7", `${head("s7", `<div class="simbar">
      <button class="btn main" type="button" data-act="simfs">⛶ 全螢幕</button>
      <button class="btn" type="button" data-act="simreset">↺ 重新設定</button>
      <a class="btn" href="${esc(s.src)}?scale=${SIM_SCALE}&var=${SIM_VAR}" target="_blank" rel="noopener">↗ 另開新頁</a></div>`)}
    <div class="simwrap" id="simwrap">
      <div class="fsx"><button class="btn" type="button" data-act="simreset">↺ 重新設定</button><button class="btn main" type="button" data-act="simfs">結束全螢幕</button></div>
      <iframe id="simframe" title="${esc(s.name)}模擬器" loading="lazy" src="${esc(s.src)}?scale=${SIM_SCALE}&embed=1&var=${SIM_VAR}"></iframe>
    </div>`);
}

/* ---------- 評量方式 ---------- */
function s8() {
  return section("s8", `${head("s8")}
    <table class="rub">
      <thead><tr><th scope="col">活動</th><th scope="col">學習表現</th><th scope="col">評量工具</th><th scope="col">具體評量方式</th></tr></thead>
      <tbody>${C.assessment.map(a => `<tr><th scope="row">${esc(a.lesson)}</th><td>${a.perf.map(c => `<b class="code">${esc(c)}</b>`).join("")}</td><td class="tool">${esc(a.tool)}</td><td>${esc(a.basis)}</td></tr>`).join("")}</tbody>
    </table>`, deco("c-br"));
}

/* ---------- 教學附件 ---------- */
function s9() {
  const r = C.resources;
  return section("s9", `${head("s9")}
    <div class="att">
      <div class="box fill plan"><b>試教簡報</b><span>Canva・另開新頁</span>
        <div class="acts"><a class="btn inv" href="${esc(r.slides)}" target="_blank" rel="noopener">開啟</a></div></div>
      <div class="box fill plan"><b>完整教案</b><span>PDF・${r.planPages} 頁</span>
        <div class="acts"><a class="btn inv" href="${esc(r.planPdf)}" download="火箭懸浮球_完整教案.pdf">下載</a><button class="btn inv line" type="button" data-view="plan">預覽</button></div></div>
      ${r.worksheets.map((w, k) => `<div class="box"><span class="k">${esc(w.lesson)}</span><b>${esc(w.title)}</b>
        <div class="acts"><a class="btn main" href="${esc(w.file)}" download="${esc(w.lesson + "_" + w.title)}.pdf">下載</a><button class="btn" type="button" data-view="${k}">預覽</button></div></div>`).join("")}
    </div>
    <p class="note center">${esc(r.worksheetNote)}</p>
    <ol class="refs">${r.references.map(x => `<li>${esc(x)}</li>`).join("")}</ol>`, deco("a-tl"));
}

/* ---------- 導覽與頁尾 ---------- */
$("#top").innerHTML = `<div class="in"><a class="brand" href="#s1">${esc(C.meta.title)}</a>
  <nav class="nav" aria-label="章節">${C.nav.map(n => `<a href="#${n[0]}" data-sec="${n[0]}">${esc(n[1])}</a>`).join("")}</nav></div>`;
$("#main").innerHTML = [s1, s2, s3, s4, s5, s6, s7, s8, s9].map(f => f()).join("");
$("#foot").innerHTML = `<div class="in">
  <p class="use">${esc(C.meta.footerNote)}</p>
  <p class="mem"><b>組員</b>${C.meta.members.map(m => `<span>${esc(m)}</span>`).join("")}</p>
  <a class="btn" href="#s1">回到頂端 ↑</a></div>`;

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
/* 第二節：影片／裝置示意圖切換 */
document.querySelectorAll(".vsw").forEach(g => g.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const box = g.parentNode;
  g.querySelectorAll("button").forEach(x => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
  box.querySelectorAll("[data-pane]").forEach(p => { p.hidden = p.dataset.pane !== b.dataset.vsw; });
  if (b.dataset.vsw !== "vid") box.querySelector("iframe")?.contentWindow?.postMessage('{"event":"command","func":"pauseVideo","args":""}', "*");
}));
$(".tabs").addEventListener("keydown", e => {
  const i = tabs.indexOf(document.activeElement); if (i < 0) return;
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); pick((i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length, true); }
});

/* 教案預覽 */
const viewer = $("#viewer");
/* 預覽：完整教案顯示全部頁面；學習單只顯示自己的頁面 */
function openViewer(key) {
  const r = C.resources, w = key === "plan" ? null : r.worksheets[+key];
  const from = w ? w.page : 1, count = w ? w.pages : r.planPages;
  const title = w ? `${w.lesson}　${w.title}` : `完整教案（${r.planPages} 頁）`;
  const file = w ? w.file : r.planPdf, name = w ? `${w.lesson}_${w.title}.pdf` : "火箭懸浮球_完整教案.pdf";
  viewer.innerHTML = `<div class="vbar"><b>${esc(title)}</b><a class="btn" href="${esc(file)}" download="${esc(name)}">下載 PDF</a><button class="btn main" type="button" data-close>關閉</button></div>
    <div class="pages">${Array.from({ length: count }, (_, i) => { const n = from + i; return `<figure id="pg${n}"><img src="files/plan/p-${String(n).padStart(2, "0")}.jpg" alt="${esc(w ? w.title : "教案")}第 ${w ? i + 1 : n} 頁" loading="lazy" width="1240" height="1752">${count > 1 ? `<figcaption>第 ${w ? i + 1 : n} 頁</figcaption>` : ""}</figure>`; }).join("")}</div>`;
  viewer.showModal();
  viewer.scrollTop = 0;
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
  else if (t.dataset.view) openViewer(t.dataset.view);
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
