/* 說課網站主程式：畫面渲染、導覽、字級與模式切換、補充層、模擬器控制。
   內容一律來自 js/content.js。 */
{
const C = window.CONTENT;
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = {
  get(k, d) { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};
const isDeck = !!$("#deck");
const partName = id => C.parts.find(p => p.id === id).name;

/* ---------- 字級（一般 100%／說課 125%／大型投影 150%） ---------- */
const SCALES = [["1", "一般"], ["1.25", "說課"], ["1.5", "投影"]];
let scale = store.get("etf-scale", "1.25");
if (!SCALES.some(s => s[0] === scale)) scale = "1.25";
function applyScale(v) {
  scale = v; store.set("etf-scale", v);
  document.documentElement.style.setProperty("--scale", v);
  document.querySelectorAll("[data-scale]").forEach(b => b.setAttribute("aria-pressed", b.dataset.scale === v));
  /* Chromium 不會在根字級改變時重新評估以 rem 為單位的容器查詢：暫時取消容器再恢復，強制重排 */
  const cs = document.querySelectorAll(".app,.slide,.tl");
  cs.forEach(c => c.style.containerType = "normal");
  void document.body.offsetWidth;
  cs.forEach(c => c.style.containerType = "");
  syncSimScale();
}
function syncSimScale() {
  const f = $("#simframe");
  try { f && f.contentDocument && f.contentDocument.documentElement.style.setProperty("--ss", scale); } catch (e) {}
}
const scaleCtl = `<span class="lbl" id="scale-l">字級</span><span class="seg" role="group" aria-labelledby="scale-l">${SCALES.map(s => `<button type="button" data-scale="${s[0]}" aria-pressed="false" title="${Math.round(s[0] * 100)}%">${s[1]}</button>`).join("")}</span>`;

/* ---------- 上方導覽 ---------- */
function topNav(active) {
  const first = id => C.slides.findIndex(s => s.part === id);
  return `<a class="brand" href="index.html#s1">${esc(C.meta.title)}</a>
  <nav class="parts" aria-label="說課章節">${C.parts.map((p, i) => `<a href="index.html#${C.slides[first(p.id)].id}" data-part="${p.id}"${active === p.id ? ' aria-current="true"' : ""}><small>${String(i + 1).padStart(2, "0")}</small><span class="long">${esc(p.name)}</span><span class="short" aria-hidden="true">${esc(p.short)}</span></a>`).join("")}</nav>
  <a class="sub" href="resources.html"${active === "res" ? ' aria-current="page"' : ""}>教案與教材</a>`;
}

/* ---------- 圖 ---------- */
const SVG = {
  cover: `<svg viewBox="0 0 300 380" role="img" aria-label="火箭懸浮球吹出向上的氣流，球懸浮在氣流中">
    <defs><marker id="ca" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2F64AD"/></marker></defs>
    <ellipse cx="150" cy="356" rx="110" ry="10" fill="#E2D6C2"/>
    <path d="M150 238 C150 200 140 170 142 150 C146 120 120 108 122 70 L124 30" stroke="#2F64AD" stroke-width="4" fill="none" marker-end="url(#ca)" opacity=".85"/>
    <path d="M150 238 C150 200 160 170 158 150 C154 120 180 108 178 70 L176 30" stroke="#2F64AD" stroke-width="4" fill="none" marker-end="url(#ca)" opacity=".85"/>
    <path d="M136 238 C130 200 112 180 104 140 L98 70" stroke="#2F64AD" stroke-width="3" fill="none" marker-end="url(#ca)" opacity=".4"/>
    <path d="M164 238 C170 200 188 180 196 140 L202 70" stroke="#2F64AD" stroke-width="3" fill="none" marker-end="url(#ca)" opacity=".4"/>
    <circle cx="150" cy="132" r="30" fill="#F4E5BE" stroke="#8E5530" stroke-width="2.5"/>
    <path d="M110 350 L118 300 L92 350Z M190 350 L182 300 L208 350Z" fill="#C98459"/>
    <rect x="112" y="244" width="76" height="106" rx="14" fill="#83A69D"/>
    <rect x="134" y="234" width="32" height="14" rx="5" fill="#466A61"/>
    <circle cx="150" cy="290" r="16" fill="#FAF6ED"/><circle cx="150" cy="290" r="10" fill="#C9DCD6"/>
  </svg>`,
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
  ball: `<svg viewBox="0 0 120 80" aria-hidden="true"><rect x="52" y="64" width="16" height="14" rx="2" fill="#466A61"/><path d="M60 62V12" stroke="#2F64AD" stroke-width="3"/><circle cx="64" cy="30" r="11" fill="#F4E5BE" stroke="#8E5530" stroke-width="1.5"/><path d="M50 30h-14" stroke="#B23A2E" stroke-width="3"/></svg>`,
  cup: `<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M44 30 L50 76 H70 L76 30" fill="none" stroke="#8E5530" stroke-width="2.5"/><circle cx="60" cy="42" r="7" fill="#fff" stroke="#38352E" stroke-width="1.5"/><path d="M14 24 H100" stroke="#2F64AD" stroke-width="3"/><path d="M60 33 V10" stroke="#B23A2E" stroke-width="3"/></svg>`,
  wing: `<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M10 30 C30 12 80 12 110 30 Z" fill="#F4E5BE" stroke="#8E5530" stroke-width="1.5"/><path d="M60 22 V2" stroke="#B23A2E" stroke-width="3"/><path d="M10 56 H110 C80 74 30 74 10 56Z" fill="#E4ECE9" stroke="#466A61" stroke-width="1.5"/><path d="M60 66 V80" stroke="#B23A2E" stroke-width="3"/></svg>`
};

/* ---------- 各類畫面 ---------- */
const M = C.meta;
const R = {
  cover: () => `<div class="cover"><div>
      <h1>${esc(M.title)}</h1><p class="st">${esc(M.subtitle)}</p>
      <div class="cq"><small>核心問題</small>${esc(M.coreQuestion)}</div>
      <ul class="facts">${M.facts.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
      <p class="team">${esc(M.course)}｜${esc(M.group)}　${M.members.map(esc).join("・")}</p>
    </div><div class="pic">${SVG.cover}</div></div>`,
  bridge: s => `<h2>${esc(s.title)}</h2>
    <div class="bridge">
      <div class="col k"><h3>學生已經會</h3><ul>${C.prior.known.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
      <div class="arr" aria-hidden="true">→</div>
      <div class="col m"><small>舊解釋</small>「${esc(C.prior.oldExplanation)}」</div>
      <div class="arr" aria-hidden="true">→</div>
      <div class="col x"><h3>解釋不了的現象</h3><ul>${C.prior.puzzles.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
    </div>
    <p class="note">${esc(C.prior.source)}　<button class="btn more" type="button" data-open="prior">先備知識完整版</button></p>`,
  concept: s => `<h2>${esc(s.title)}</h2>
    <div class="concept"><figure class="fig">${SVG.concept}<figcaption class="note"><span class="k-flow">藍色</span>＝氣流方向　<span class="k-push">紅色</span>＝壓力推擠方向</figcaption></figure>
      <div class="con">${C.concepts.map(c => `<div><h3>${esc(c.name)}</h3><p>${esc(c.text)}</p></div>`).join("")}
      <p class="note">${esc(C.conceptNote)}</p></div></div>`,
  journey: s => `<div class="hrow"><h2>${esc(s.title)}</h2>
    <p class="poe">POE 探究：第一節預測、第二節觀察與解釋｜點選任一節看細節</p></div>
    <div class="tl">${C.lessons.map((l, i) => `<button type="button" class="row${l.sim ? " sim" : ""}" data-lesson="${i}">
      <span class="n">${i + 1}</span><em>${esc(l.stage)}</em><b>${esc(l.name)}</b>
      <span class="tk">${esc(l.task)}</span><span class="ev">${esc(l.evidence)}</span></button>`).join("")}</div>`,
  sim: () => `<div class="simhd"><h2>${esc(C.sim.name)}｜${esc(C.sim.lesson)}</h2><p class="simq">${esc(C.sim.question)}</p></div>
    <div class="simwrap" id="simwrap">
      <iframe id="simframe" title="${esc(C.sim.name)}模擬器" loading="lazy" src="${esc(C.sim.src)}?scale=${esc(scale)}"></iframe>
      <div class="tools"><span class="purpose">${esc(C.sim.purpose)}</span>
        <button class="btn" type="button" id="simfs">⛶ 全螢幕</button>
        <button class="btn" type="button" id="simreset">↺ 重新設定</button>
        <button class="btn" type="button" id="simback">← 返回說課位置</button>
        <a class="btn" href="${esc(C.sim.src)}" target="_blank" rel="noopener">↗ 另開新頁</a></div>
    </div>`,
  apply: s => `<h2>${esc(s.title)}</h2>
    <div class="apps">${C.applications.map(a => `<div>${SVG[a.icon]}<p>${esc(a.text)}</p><em>${esc(a.lesson)}</em></div>`).join("")}</div>
    <p class="note">${esc(C.lifeExamples)}</p>
    <div class="ans"><small>回到核心問題</small>${esc(C.closing)}</div>`
};

/* ---------- 補充層對話框 ---------- */
function lessonDialog(i) {
  const l = C.lessons[i];
  return `<header><h2><small>第 ${i + 1} 節｜${esc(l.stage)}</small>${esc(l.name)}</h2><button class="btn" type="button" data-close>關閉</button></header>
  <div class="body">
    <p class="dq">${esc(l.question)}</p>
    <ol class="flow">${l.flow.map(f => `<li>${esc(f)}</li>`).join("")}</ol>
    <dl class="kv">
      ${l.findings ? `<dt>全班歸納</dt><dd>${l.findings.map(esc).join("・")}</dd>` : ""}
      ${l.misconception ? `<dt>常見迷思</dt><dd>${esc(l.misconception)}</dd>` : ""}
      <dt>工具與策略</dt><dd>${esc(l.tools)}</dd>
      <dt>預期能力</dt><dd>${esc(l.ability)}</dd>
      <dt>學習證據</dt><dd>${esc(l.evidence)}</dd>
    </dl>
    <details><summary>本節學習目標</summary><ol>${l.goals.map(g => `<li>${esc(g)}</li>`).join("")}</ol></details>
    ${l.sim ? `<button class="btn main" type="button" data-gosim>開啟懸浮球實驗室 →</button>` : ""}
  </div>`;
}
function priorDialog() {
  return `<header><h2><small>補充層</small>先備知識完整版</h2><button class="btn" type="button" data-close>關閉</button></header>
  <div class="body">${C.prior.full.map(g => `<section><h3>${esc(g.h)}</h3><ul>${g.items.map(t => `<li>${esc(t)}</li>`).join("")}</ul></section>`).join("")}</div>`;
}

/* ---------- 共用：上方導覽與字級 ---------- */
$("#top").innerHTML = topNav(isDeck ? null : "res");

if (isDeck) {
  const deck = $("#deck"), app = $("#app");
  const S = C.slides;
  deck.innerHTML = S.map((s, i) => `<section class="slide${s.type === "sim" ? " simslide" : ""}" id="${s.id}" aria-roledescription="說課畫面" aria-label="${i + 1} / ${S.length}">${R[s.type](s)}</section>`).join("");
  $("#bottom").innerHTML = `${scaleCtl}
    <span class="lbl" id="mode-l">模式</span><span class="seg" role="group" aria-labelledby="mode-l"><button type="button" data-mode="present" aria-pressed="false">說課</button><button type="button" data-mode="browse" aria-pressed="false">瀏覽</button></span>
    <button class="btn" type="button" id="fs" title="全螢幕（F）" aria-label="全螢幕">⛶<span class="t"> 全螢幕</span></button>
    <span class="spacer"></span>
    <span class="progress" aria-live="polite"><span id="where"></span><span class="pips" id="pips"></span></span>
    <button class="btn" type="button" id="prev" aria-label="上一個畫面">←</button>
    <button class="btn main" type="button" id="next" aria-label="下一個畫面">→</button>`;

  app.insertAdjacentHTML("beforeend", `<button class="btn morehint" type="button" id="more" hidden title="本畫面下方還有內容（↓）">↓ 下方還有內容</button>`);
  let cur = 0, returnTo = null, mode = store.get("etf-mode", "present");
  const simIdx = S.findIndex(s => s.type === "sim");
  const idxOf = id => S.findIndex(s => s.id === id);

  function paint() {
    const s = S[cur];
    deck.querySelectorAll(".slide").forEach((el, i) => el.classList.toggle("on", i === cur));
    $("#where").innerHTML = `<b>${esc(s.partLabel || partName(s.part))}</b> ${cur + 1} / ${S.length}`;
    $("#pips").innerHTML = S.map((_, i) => `<i class="${i === cur ? "on" : ""}"></i>`).join("");
    document.querySelectorAll(".parts a").forEach(a => a.toggleAttribute("aria-current", a.dataset.part === s.part && !s.partLabel));
    $("#prev").disabled = cur === 0; $("#next").disabled = cur === S.length - 1;
    $("#simback").textContent = returnTo != null && returnTo !== simIdx ? `← 返回說課位置（${returnTo + 1}）` : "← 返回五節課流程";
  }
  function show(i, opt = {}) {
    i = Math.max(0, Math.min(S.length - 1, i));
    if (i === simIdx && cur !== simIdx && !opt.back) returnTo = cur;
    cur = i; paint();
    if (location.hash !== "#" + S[i].id) history.replaceState(null, "", "#" + S[i].id);
    if (mode === "browse" && !opt.fromScroll) $("#" + S[i].id).scrollIntoView({ block: "start" });
    else if (mode === "present") deck.scrollTop = 0;
    checkMore();
  }
  /* 說課模式：畫面內容超出時提示可往下捲動（不縮小字級） */
  function checkMore() {
    const over = mode === "present" && deck.scrollHeight - deck.clientHeight - deck.scrollTop > 8;
    const m = $("#more"); m.hidden = !over;
    if (over) m.style.bottom = $("#bottom").offsetHeight + 12 + "px";
  }
  deck.addEventListener("scroll", checkMore, { passive: true });
  addEventListener("resize", checkMore);
  function setMode(m) {
    mode = m; store.set("etf-mode", m);
    app.classList.toggle("present", m === "present"); app.classList.toggle("browse", m === "browse");
    document.querySelectorAll("[data-mode]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === m));
    show(cur);
  }

  /* 瀏覽模式：捲動時更新進度 */
  const seen = new IntersectionObserver(es => {
    if (mode !== "browse") return;
    const v = es.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
    if (v) { cur = idxOf(v.target.id); paint(); history.replaceState(null, "", "#" + v.target.id); }
  }, { root: deck, rootMargin: "0px 0px -60% 0px" });
  deck.querySelectorAll(".slide").forEach(el => seen.observe(el));

  /* 對話框 */
  const dlg = $("#dlg");
  function openDlg(html) { $("#dlgbody").innerHTML = html; dlg.showModal(); }
  dlg.addEventListener("click", e => {
    if (e.target === dlg || e.target.closest("[data-close]")) dlg.close();
    if (e.target.closest("[data-gosim]")) { dlg.close(); show(simIdx); }
  });

  document.addEventListener("click", e => {
    const t = e.target.closest("button,a"); if (!t) return;
    if (t.dataset.scale) { applyScale(t.dataset.scale); syncSimScale(); checkMore(); }
    else if (t.dataset.mode) setMode(t.dataset.mode);
    else if (t.dataset.lesson) openDlg(lessonDialog(+t.dataset.lesson));
    else if (t.dataset.open === "prior") openDlg(priorDialog());
    else if (t.id === "prev") show(cur - 1);
    else if (t.id === "next") show(cur + 1);
    else if (t.id === "fs") toggleFs(document.documentElement);
    else if (t.id === "more") deck.scrollBy({ top: deck.clientHeight * .6 });
    else if (t.id === "simfs") toggleFs($("#simwrap"));
    else if (t.id === "simreset") { try { $("#simframe").contentDocument.getElementById("resetAll").click(); } catch (err) { $("#simframe").src = $("#simframe").src; } }
    else if (t.id === "simback") show(returnTo != null && returnTo !== simIdx ? returnTo : idxOf("s4"), { back: true });
    else if (t.closest(".parts") && t.hash) { e.preventDefault(); show(idxOf(t.hash.slice(1))); }
  });
  function toggleFs(el) {
    const p = document.fullscreenElement ? document.exitFullscreen() : el.requestFullscreen && el.requestFullscreen();
    if (p && p.catch) p.catch(() => {});
  }
  document.addEventListener("keydown", e => {
    if (dlg.open || e.altKey || e.ctrlKey || e.metaKey || e.target.closest("input,textarea,select,[contenteditable]")) return;
    const k = e.key;
    if (k === "ArrowRight" || k === "PageDown") { e.preventDefault(); show(cur + 1); }
    else if (k === "ArrowLeft" || k === "PageUp") { e.preventDefault(); show(cur - 1); }
    else if ((k === "ArrowDown" || k === "ArrowUp") && mode === "present") { e.preventDefault(); deck.scrollBy({ top: (k === "ArrowDown" ? 1 : -1) * deck.clientHeight * .6 }); }
    else if (k === "Home") { e.preventDefault(); show(0); }
    else if (k === "End") { e.preventDefault(); show(S.length - 1); }
    else if (k === "f" || k === "F") toggleFs(document.documentElement);
  });
  addEventListener("hashchange", () => { const i = idxOf(location.hash.slice(1)); if (i >= 0 && i !== cur) show(i); });
  $("#simframe").addEventListener("load", syncSimScale);

  applyScale(scale);
  cur = Math.max(0, idxOf(location.hash.slice(1)));
  setMode(mode === "browse" ? "browse" : "present");
} else {
  /* ---------- 教案與教材頁 ---------- */
  const X = C.resources;
  const pages = Array.from({ length: X.planPages }, (_, i) => `files/plan/p-${String(i + 1).padStart(2, "0")}.jpg`);
  $("#page").innerHTML = `
  <section class="sec" id="plan"><h1>完整教案與教材</h1>
    <p>說課只呈現重點，完整的教學設計、活動步驟與學習單都在教案文件中。</p>
    <div class="files">
      <div class="file"><b>完整教案</b><span class="note">PDF・${X.planPages} 頁・含附錄學習單</span>
        <div class="acts"><a class="btn main" href="${X.planPdf}" download="風中不落的球_完整教案.pdf">下載 PDF</a><button class="btn" type="button" id="viewfs">全螢幕預覽</button></div></div>
      <div class="file pending"><b>學習單（4 份）</b><span class="note">定稿檔案待提供。目前版本收錄在完整教案第 ${X.worksheetPages} 頁</span>
        <div class="acts"><a class="btn" href="#p16">跳到教案附錄</a></div></div>
      <div class="file"><b>互動模擬器</b><span class="note">${esc(C.sim.name)}・第三節使用・可下載 PDF 實驗紀錄單</span>
        <div class="acts"><a class="btn" href="${esc(C.sim.src)}" target="_blank" rel="noopener">開啟模擬器 ↗</a></div></div>
    </div>
    <div class="viewer" id="viewer" aria-label="完整教案逐頁預覽">${pages.map((p, i) => `<img id="p${i + 1}" src="${p}" loading="lazy" alt="完整教案第 ${i + 1} 頁" width="1240" height="1754">`).join("")}</div>
  </section>
  <section class="sec" id="curriculum"><h2>課綱對應（雙向細目）</h2>
    <div class="tbl"><table><thead><tr><th>活動</th><th>學習表現</th><th>學習內容</th></tr></thead><tbody>
    ${X.mapping.map(m => `<tr><td>${m[0]}</td><td>${m[1].map(c => `<b>${c}</b> ${esc(X.codes[c])}`).join("<br>")}</td><td>${m[2].map(c => `<b>${c}</b> ${esc(X.codes[c])}`).join("<br>")}</td></tr>`).join("")}
    </tbody></table></div>
    <h2>核心素養</h2>
    <div class="tbl"><table><tbody>${X.competencies.map(c => `<tr><th scope="row">${esc(c[0])}</th><td>${esc(c[1])}</td></tr>`).join("")}</tbody></table></div>
  </section>
  <section class="sec" id="assessment"><h2>評量方式</h2>
    <div class="tbl"><table><thead><tr><th>評量工具</th><th>具體評量方式</th></tr></thead><tbody>
    ${X.assessment.map(a => `<tr><td>${esc(a[0])}</td><td>${esc(a[1])}</td></tr>`).join("")}</tbody></table></div>
  </section>
  <section class="sec" id="refs"><h2>參考資料</h2><ul class="refs">${X.references.map(r => `<li>${esc(r)}</li>`).join("")}</ul></section>`;
  $("#bottom").innerHTML = `${scaleCtl}<span class="spacer"></span><a class="btn main" href="index.html#s1">回到說課 →</a>`;
  document.addEventListener("click", e => {
    const t = e.target.closest("button"); if (!t) return;
    if (t.dataset.scale) applyScale(t.dataset.scale);
    if (t.id === "viewfs") { const v = $("#viewer"), p = document.fullscreenElement ? document.exitFullscreen() : v.requestFullscreen && v.requestFullscreen(); if (p && p.catch) p.catch(() => {}); }
  });
  applyScale(scale);
}
}
