/* =====================================================================
   MOTOR DE LA APLICACIÓN — navegación, progreso, buscador, quizzes,
   tarjetas de memoria, ejercicios de relacionar y certificado.
   ===================================================================== */

(function(){
  "use strict";

  const DATA_REFS = { GLOSARIO, SIGLAS, NORMATIVA_GENERAL, NORMATIVA_CALIDAD, FINAL_EXAM };
  const resolveRef = v => typeof v === "string" ? DATA_REFS[v] : v;
  const shuffle = arr => { const a = arr.slice(); for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $all = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  const STORE_KEY = "pncs_curso_progreso_v1";
  const CERT_KEY = "pncs_curso_certificado_v1";

  const state = {
    current: null,
    completed: {},
  };

  function loadProgress(){
    try{ const raw = localStorage.getItem(STORE_KEY); state.completed = raw ? JSON.parse(raw) : {}; }
    catch(e){ state.completed = {}; }
  }
  function saveProgress(){ localStorage.setItem(STORE_KEY, JSON.stringify(state.completed)); }
  function markComplete(id, val){
    state.completed[id] = (val===undefined) ? true : val;
    saveProgress(); renderNav(); updateProgressRing();
  }

  function updateProgressRing(){
    const total = CHAPTERS.length;
    const done = CHAPTERS.filter(c=>state.completed[c.id]).length;
    const pct = total ? Math.round((done/total)*100) : 0;
    const ring = $("#ringFill");
    ring.style.strokeDashoffset = String(100 - pct);
    $("#progressLabel").textContent = pct + "%";
    $("#globalProgress").title = `Tu avance: ${done} de ${total} capítulos (${pct}%)`;
  }

  function showToast(msg){
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(()=>t.classList.remove("show"), 2600);
  }

  /* ---------------------------------------------------------------
     RENDER: navegación lateral
     --------------------------------------------------------------- */
  function renderNav(){
    const el = $("#chapterNav");
    el.innerHTML = CHAPTERS.map(ch => `
      <button class="nav-item ${ch.id===state.current ? "active":""} ${state.completed[ch.id] ? "done":""}" data-nav="${ch.id}">
        <span class="nav-badge">${state.completed[ch.id] ? "✓" : ch.num}</span>
        <span class="label">${ch.icon} ${ch.title}<small class="sub">${ch.tags ? ch.tags.join(" · ") : ""}</small></span>
      </button>`).join("");
  }

  /* ---------------------------------------------------------------
     RENDER: secciones (dispatcher por tipo)
     --------------------------------------------------------------- */
  function renderSection(section, ctx){
    switch(section.type){
      case "html": return renderHtml(section);
      case "accordion": return renderAccordion(section, ctx);
      case "timeline": return renderTimeline(section);
      case "flashcards": return renderFlashcards(section, ctx);
      case "table": return renderTable(section);
      case "stats": return renderStats(section);
      case "bars": return renderBars(section);
      case "matching": return renderMatching(section, ctx);
      case "eje-lineas": return renderEjeLineas(section, ctx);
      case "scenario": return renderScenario(section, ctx);
      case "final-quiz": return renderQuizSection(resolveRef(section.items), { final:true });
      case "certificate": return renderCertificateSection();
      default: return "";
    }
  }

  function renderHtml(s){
    return `<div class="section">${s.heading?`<h2>${s.heading}</h2>`:""}${s.body}</div>`;
  }

  function renderAccordion(s, ctx){
    const uid = ctx.uid();
    const items = s.items.map((it,i)=>`
      <div class="accordion-item" data-acc="${uid}-${i}">
        <button class="accordion-header" data-acc-toggle="${uid}-${i}">
          <span>${it.eyebrow?`<span class="eyebrow">${it.eyebrow}</span>`:""}${it.title}</span>
          <span class="chev">▾</span>
        </button>
        <div class="accordion-body"><div class="accordion-body-inner">${it.body}</div></div>
      </div>`).join("");
    return `<div class="section">${s.heading?`<h2>${s.heading}</h2>`:""}${items}</div>`;
  }

  function renderTimeline(s){
    const items = resolveRef(s.items);
    const rows = items.map(it => `
      <div class="timeline-item">
        <div class="t-year">${it.year}</div>
        <div class="t-name">${it.name}</div>
        <p>${it.desc}</p>
      </div>`).join("");
    return `<div class="section"><h2>${s.heading}</h2><div class="timeline">${rows}</div></div>`;
  }

  function renderFlashcards(s, ctx){
    const items = resolveRef(s.items);
    const uid = ctx.uid();
    const cards = items.map((it,i)=>`
      <div class="flashcard" data-flip="${uid}-${i}">
        <div class="flashcard-inner">
          <div class="flash-face flash-front"><span>${it.term}</span><small>Toque para ver la definición</small></div>
          <div class="flash-face flash-back">${it.def}</div>
        </div>
      </div>`).join("");
    return `<div class="section"><h2>${s.heading}</h2><div class="flash-grid">${cards}</div></div>`;
  }

  function renderTable(s){
    const rows = resolveRef(s.rows);
    const head = `<tr>${s.headers.map(h=>`<th>${h}</th>`).join("")}</tr>`;
    const body = rows.map(r => `<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("");
    return `<div class="section"><h2>${s.heading}</h2><div class="table-wrap"><table>${head}${body}</table></div></div>`;
  }

  function renderStats(s){
    if (s.asCards){
      const cards = s.items.map(it=>`<div class="card"><h3>${it.label}</h3><p>${it.desc}</p></div>`).join("");
      return `<div class="section"><h2>${s.heading}</h2><div class="grid cols-3">${cards}</div></div>`;
    }
    const cards = s.items.map(it=>`<div class="stat-card"><div class="num">${it.value}</div><div class="lbl">${it.label}</div></div>`).join("");
    return `<div class="section"><h2>${s.heading}</h2><div class="grid cols-2">${cards}</div></div>`;
  }

  function renderBars(s){
    const rows = s.items.map(it=>{
      const pct = Math.min(100, (it.value/it.max)*100);
      return `<div class="bar-row">
        <span>${it.label}${it.series?` <small style="color:var(--tinta-500)">(${it.series})</small>`:""}</span>
        <span class="bar-track"><span class="bar-fill ${s.gold?"gold":""}" style="width:${pct}%"></span></span>
        <span><b>${it.value}${s.suffix||"%"}</b></span>
      </div>`;
    }).join("");
    return `<div class="section"><h2>${s.heading}</h2>${s.note?`<p style="color:var(--tinta-500);font-size:.88rem;">${s.note}</p>`:""}<div class="barchart">${rows}</div></div>`;
  }

  function renderMatching(s, ctx){
    const uid = ctx.uid();
    const left = s.pairs.map((p,i)=>({id:i, text:p.left}));
    const right = shuffle(s.pairs.map((p,i)=>({id:i, text:p.right})));
    const leftHtml = left.map(it=>`<button class="match-chip" data-match="${uid}" data-side="left" data-id="${it.id}">${it.text}</button>`).join("");
    const rightHtml = right.map(it=>`<button class="match-chip" data-match="${uid}" data-side="right" data-id="${it.id}">${it.text}</button>`).join("");
    return `<div class="section"><h2>${s.heading}</h2>
      <p style="color:var(--tinta-500);font-size:.88rem;">${s.instructions||""}</p>
      <div class="match-wrap" data-matchwrap="${uid}" data-total="${s.pairs.length}" data-matched="0">
        <div class="match-col"><h4>Concepto</h4>${leftHtml}</div>
        <div class="match-col"><h4>Idea central</h4>${rightHtml}</div>
      </div>
      <div class="quiz-feedback ok" data-matchdone="${uid}" style="display:none;margin-top:14px;">🎉 ¡Completó el ejercicio! Relacionó correctamente todos los elementos.</div>
      </div>`;
  }

  function renderEjeLineas(s, ctx){
    const uid = ctx.uid();
    const items = s.eje.lineas.map((ln,i)=>`
      <div class="accordion-item ${i===0?"open":""}" data-acc="${uid}-${i}">
        <button class="accordion-header" data-acc-toggle="${uid}-${i}">
          <span><span class="eyebrow">Línea operativa ${ln.codigo}</span>${ln.titulo}</span>
          <span class="chev">▾</span>
        </button>
        <div class="accordion-body"><div class="accordion-body-inner">
          <p>${ln.desc}</p>
          <h4 style="margin:14px 0 4px;color:var(--verde-800);">Acciones específicas</h4>
          ${ln.acciones.map(a=>`
            <div class="action-item">
              <div class="action-letter">${a.letra}</div>
              <div><div>${a.texto}</div><span class="resp"><b>Corresponsables:</b> ${a.resp}</span></div>
            </div>`).join("")}
        </div></div>
      </div>`).join("");
    // primer item abierto por defecto vía clase "open" ya añadida arriba
    return `<div class="section"><h2>Líneas operativas del Eje ${s.eje.numero}</h2>${items}</div>`;
  }

  function renderScenario(s, ctx){
    const uid = ctx.uid();
    return `<div class="section">
      <div class="scenario" data-scenario="${uid}">
        <span class="role-badge">${s.icon||"🧩"} ${s.role}</span>
        <p><b>Situación:</b> ${s.prompt}</p>
        ${s.guide?`<p style="font-size:.85rem;color:var(--tinta-500);">💡 Pista: ${s.guide}</p>`:""}
        <textarea data-scenario-input="${uid}" placeholder="Escriba aquí su respuesta o reflexión..."></textarea>
        <div>
          <button class="btn outline reveal-btn" data-scenario-reveal="${uid}">Ver respuesta orientadora</button>
        </div>
        <div class="model-answer" data-scenario-model="${uid}"><b>Respuesta orientadora (basada en la PNCS):</b> ${s.model}</div>
      </div>
    </div>`;
  }

  /* ---------------------------------------------------------------
     QUIZ (por capítulo y examen final)
     --------------------------------------------------------------- */
  function renderQuizSection(questions, opts){
    opts = opts || {};
    const blocks = questions.map((q,i)=>`
      <div class="quiz-block" data-correct="${q.correct}">
        <div class="quiz-q">${i+1}. ${q.q}</div>
        <div class="quiz-options">
          ${q.options.map((op,oi)=>`<button class="quiz-option" data-idx="${oi}">${op}</button>`).join("")}
        </div>
        <div class="quiz-explain" hidden>${q.explain||""}</div>
        <div class="quiz-feedback" style="display:none;"></div>
      </div>`).join("");
    const cls = opts.final ? "quiz-section quiz-final" : "quiz-section";
    return `<div class="section"><h2>${opts.final ? "📝 Examen final (" + questions.length + " preguntas)" : "✅ Ponga a prueba lo aprendido"}</h2>
      <div class="${cls}" data-quiz-total="${questions.length}">${blocks}</div>
      <div class="quiz-score" data-quiz-score style="display:none;"></div>
    </div>`;
  }

  function handleQuizAnswer(btn){
    const block = btn.closest(".quiz-block");
    if (!block || block.dataset.state) return;
    const correctIdx = Number(block.dataset.correct);
    const chosenIdx = Number(btn.dataset.idx);
    const opts = $all(".quiz-option", block);
    opts.forEach(o=>o.disabled = true);
    opts[correctIdx].classList.add("correct");
    const isCorrect = chosenIdx===correctIdx;
    if (!isCorrect) btn.classList.add("incorrect");
    block.dataset.state = isCorrect ? "correct" : "incorrect";
    const fb = block.querySelector(".quiz-feedback");
    const explain = block.querySelector(".quiz-explain").textContent;
    fb.textContent = (isCorrect ? "✅ ¡Correcto! " : "❌ No es correcto. ") + explain;
    fb.className = "quiz-feedback " + (isCorrect ? "ok" : "bad");
    fb.style.display = "block";
    checkQuizCompletion(block.closest(".quiz-section"));
  }

  function checkQuizCompletion(section){
    if (!section) return;
    const blocks = $all(".quiz-block", section);
    const answered = blocks.filter(b=>b.dataset.state);
    if (answered.length < blocks.length) return;
    const correct = blocks.filter(b=>b.dataset.state==="correct").length;
    const total = blocks.length;
    const pct = Math.round((correct/total)*100);
    const scoreEl = section.parentElement.querySelector("[data-quiz-score]");
    if (scoreEl){
      scoreEl.style.display = "block";
      scoreEl.innerHTML = `<div class="big">${correct}/${total}</div><div>${pct}% de respuestas correctas</div>`;
    }
    if (section.classList.contains("quiz-final")){
      localStorage.setItem(CERT_KEY_SCORE, String(pct));
      refreshCertificateGate();
      if (pct>=70) showToast("🎉 ¡Aprobó el examen final! Ya puede generar su certificado.");
    } else {
      const chId = state.current;
      markComplete(chId, true);
      showToast("Capítulo marcado como completado ✓");
    }
  }

  const CERT_KEY_SCORE = "pncs_curso_final_score_v1";

  /* ---------------------------------------------------------------
     CERTIFICADO
     --------------------------------------------------------------- */
  function renderCertificateSection(){
    return `<div class="section" id="certSection">
      <h2>🏅 Certificado de participación</h2>
      <div id="certGate"></div>
    </div>`;
  }

  function refreshCertificateGate(){
    const gate = $("#certGate");
    if (!gate) return;
    const score = Number(localStorage.getItem(CERT_KEY_SCORE) || 0);
    if (score < 70){
      gate.innerHTML = `<div class="callout warn"><p>Debe obtener al menos <b>70%</b> de respuestas correctas en el examen final para generar su certificado. ${score>0?`Su puntaje actual es ${score}%. ¡Puede intentarlo de nuevo revisando los capítulos!`:"Responda el examen final arriba para desbloquearlo."}</p></div>`;
      return;
    }
    const savedName = localStorage.getItem(CERT_KEY) || "";
    gate.innerHTML = `
      <div class="callout"><p>✅ Aprobó el examen final con ${score}%. Escriba su nombre completo para generar el certificado.</p></div>
      <div style="max-width:520px;margin:0 auto 20px;display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
        <input type="text" id="certNameInput" value="${savedName ? savedName.replace(/"/g,"") : ""}" placeholder="Nombre completo" style="flex:1;min-width:220px;padding:10px 14px;border-radius:10px;border:1.5px solid var(--linea);font-family:inherit;">
        <button class="btn gold" id="certGenBtn">Generar certificado</button>
      </div>
      <div class="certificate" id="certificateBox" style="display:${savedName?"block":"none"};max-width:640px;margin:0 auto;">
        <div class="seal"></div>
        <h2>Certificado de Apropiación del Conocimiento</h2>
        <p>Se certifica que</p>
        <div class="name" id="certName">&nbsp;</div>
        <p>completó el curso interactivo <b>&ldquo;Política Nacional de Calidad en Salud 2026&ndash;2035&rdquo;</b><br>con base en la Resolución 1058 de 2026 del Ministerio de Salud y Protección Social, con un puntaje de ${score}% en la evaluación final.</p>
        <p class="date" id="certDate"></p>
      </div>
      <div id="certActions" style="margin-top:16px;display:flex;gap:10px;justify-content:center;">
        <button class="btn outline" id="certPrintBtn" style="display:${savedName?"inline-flex":"none"};">🖨️ Imprimir / Guardar como PDF</button>
      </div>`;
    if (savedName) paintCertificate(savedName, score);
  }

  function paintCertificate(name, score){
    const nameEl = $("#certName");
    const dateEl = $("#certDate");
    if (!nameEl) return;
    nameEl.textContent = name;
    const today = new Date();
    dateEl.textContent = "Expedido el " + today.toLocaleDateString("es-CO", { year:"numeric", month:"long", day:"numeric" });
    $("#certificateBox").style.display = "block";
    $("#certPrintBtn").style.display = "inline-flex";
  }

  /* ---------------------------------------------------------------
     RENDER: capítulo completo
     --------------------------------------------------------------- */
  function renderChapter(id){
    const chapter = CHAPTERS.find(c=>c.id===id) || CHAPTERS[0];
    state.current = chapter.id;
    let counter = 0;
    const ctx = { uid: () => `${chapter.id}-${counter++}` };

    const idx = CHAPTERS.indexOf(chapter);
    const prev = CHAPTERS[idx-1];
    const next = CHAPTERS[idx+1];

    const sectionsHtml = chapter.sections.map(s => renderSection(s, ctx)).join("");
    const quizHtml = chapter.quiz ? renderQuizSection(chapter.quiz, { final:false }) : "";

    const html = `
      <div class="chapter-hero">
        <div class="chapter-kicker">${chapter.icon} Capítulo ${chapter.num}</div>
        <h1>${chapter.title}</h1>
        <p>${chapter.subtitle}</p>
        <div class="chapter-meta">${(chapter.tags||[]).map(t=>`<span class="pill">${t}</span>`).join("")}${state.completed[chapter.id]?`<span class="pill gold">✓ Completado</span>`:""}</div>
      </div>
      ${sectionsHtml}
      ${quizHtml}
      <div class="chapter-nav-buttons">
        <div>${prev?`<button class="btn outline" data-nav="${prev.id}">← ${prev.title}</button>`:"<span></span>"}</div>
        <button class="btn" data-mark-complete="${chapter.id}">${state.completed[chapter.id]?"✓ Completado (clic para desmarcar)":"Marcar capítulo como completado"}</button>
        <div>${next?`<button class="btn outline" data-nav="${next.id}">${next.title} →</button>`:"<span></span>"}</div>
      </div>`;

    $("#chapterContent").innerHTML = html;
    if (chapter.id === "evaluacion-final") refreshCertificateGate();
    window.scrollTo({top:0, behavior:"instant" in window.scrollTo ? "instant" : "auto"});
    $("#main-content").scrollTop = 0;
    renderNav();
    closeSidebarMobile();
  }

  function goTo(id){
    if (location.hash.replace("#","") === id) { renderChapter(id); }
    else { location.hash = id; }
  }

  /* ---------------------------------------------------------------
     BUSCADOR
     --------------------------------------------------------------- */
  function runSearch(term){
    const q = term.trim().toLowerCase();
    const results = $("#searchResults");
    if (!q){ results.innerHTML = ""; return; }
    const hits = [];
    GLOSARIO.forEach(g => { if (g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q)) hits.push({ type:"Glosario", term:g.term, snippet:g.def }); });
    SIGLAS.forEach(([sig,full]) => { if (sig.toLowerCase().includes(q) || full.toLowerCase().includes(q)) hits.push({ type:"Sigla", term:sig, snippet:full }); });
    NORMATIVA_GENERAL.concat(NORMATIVA_CALIDAD).forEach(n => { if (n.name.toLowerCase().includes(q) || n.desc.toLowerCase().includes(q)) hits.push({ type:"Norma", term:n.name, snippet:n.desc }); });
    if (!hits.length){ results.innerHTML = `<div class="search-hint">Sin resultados para &ldquo;${term}&rdquo;. Intente con otro término (ej. RIIS, APS, humanización, tutelas).</div>`; return; }
    results.innerHTML = hits.slice(0,25).map(h=>`<div class="search-result"><span class="tag gold">${h.type}</span> <b>${h.term}</b><br>${h.snippet}</div>`).join("");
  }

  /* ---------------------------------------------------------------
     EVENTOS (delegación global)
     --------------------------------------------------------------- */
  function bindEvents(){
    document.body.addEventListener("click", e=>{
      const nav = e.target.closest("[data-nav]");
      if (nav){ e.preventDefault(); goTo(nav.dataset.nav); return; }

      const goto = e.target.closest("[data-goto]");
      if (goto){ e.preventDefault(); goTo(goto.dataset.goto); return; }

      const acc = e.target.closest("[data-acc-toggle]");
      if (acc){
        const item = acc.closest(".accordion-item");
        item.classList.toggle("open");
        return;
      }

      const flip = e.target.closest("[data-flip]");
      if (flip){ flip.classList.toggle("flipped"); return; }

      const optBtn = e.target.closest(".quiz-option");
      if (optBtn){ handleQuizAnswer(optBtn); return; }

      const matchChip = e.target.closest(".match-chip");
      if (matchChip){ handleMatchClick(matchChip); return; }

      const revealBtn = e.target.closest("[data-scenario-reveal]");
      if (revealBtn){
        const id = revealBtn.dataset.scenarioReveal;
        const model = document.querySelector(`[data-scenario-model="${id}"]`);
        const showing = model.classList.toggle("show");
        revealBtn.textContent = showing ? "Ocultar respuesta orientadora" : "Ver respuesta orientadora";
        return;
      }

      const markBtn = e.target.closest("[data-mark-complete]");
      if (markBtn){
        const id = markBtn.dataset.markComplete;
        markComplete(id, !state.completed[id]);
        renderChapter(id);
        return;
      }

      const certGen = e.target.closest("#certGenBtn");
      if (certGen){
        const val = $("#certNameInput").value.trim();
        if (!val){ showToast("Escriba su nombre para generar el certificado."); return; }
        localStorage.setItem(CERT_KEY, val);
        const score = Number(localStorage.getItem(CERT_KEY_SCORE) || 0);
        paintCertificate(val, score);
        showToast("🏅 ¡Certificado generado!");
        return;
      }
      const certPrint = e.target.closest("#certPrintBtn");
      if (certPrint){ window.print(); return; }
    });

    // Sidebar móvil
    $("#menuToggle").addEventListener("click", ()=>{
      $("#sidebar").classList.toggle("open");
      $("#sidebarOverlay").classList.toggle("show");
    });
    $("#sidebarOverlay").addEventListener("click", closeSidebarMobile);

    // Reset progreso
    $("#resetProgress").addEventListener("click", ()=>{
      if (confirm("¿Reiniciar todo su avance en el curso? Esta acción no se puede deshacer.")){
        localStorage.removeItem(STORE_KEY);
        localStorage.removeItem(CERT_KEY_SCORE);
        localStorage.removeItem(CERT_KEY);
        state.completed = {};
        renderNav(); updateProgressRing();
        renderChapter(state.current);
        showToast("Avance reiniciado.");
      }
    });

    // Buscador
    $("#searchToggle").addEventListener("click", ()=>{
      $("#searchPanel").hidden = false;
      $("#searchInput").value = "";
      $("#searchResults").innerHTML = "";
      $("#searchInput").focus();
    });
    $("#searchClose").addEventListener("click", ()=>{ $("#searchPanel").hidden = true; });
    $("#searchPanel").addEventListener("click", e=>{ if (e.target.id==="searchPanel") $("#searchPanel").hidden = true; });
    $("#searchInput").addEventListener("input", e=>runSearch(e.target.value));
    document.addEventListener("keydown", e=>{
      if (e.key==="/" && document.activeElement.tagName!=="INPUT" && document.activeElement.tagName!=="TEXTAREA"){
        e.preventDefault(); $("#searchToggle").click();
      }
      if (e.key==="Escape"){ $("#searchPanel").hidden = true; }
    });

    window.addEventListener("hashchange", ()=>{
      const id = location.hash.replace("#","") || CHAPTERS[0].id;
      renderChapter(id);
    });
  }

  function handleMatchClick(chip){
    if (chip.classList.contains("matched")) return;
    const wrap = chip.closest(".match-wrap");
    const side = chip.dataset.side;
    if (side==="left"){
      $all(".match-chip[data-side='left']", wrap).forEach(c=>c.classList.remove("selected"));
      chip.classList.add("selected");
      wrap.dataset.selected = chip.dataset.id;
      return;
    }
    // side === right
    if (wrap.dataset.selected===undefined || wrap.dataset.selected==="") return;
    const selectedLeft = wrap.querySelector(`.match-chip[data-side='left'].selected`);
    if (!selectedLeft) return;
    if (String(chip.dataset.id) === String(selectedLeft.dataset.id)){
      chip.classList.add("matched"); chip.classList.remove("selected");
      selectedLeft.classList.add("matched"); selectedLeft.classList.remove("selected");
      wrap.dataset.selected = "";
      const matched = Number(wrap.dataset.matched||0) + 1;
      wrap.dataset.matched = matched;
      if (matched === Number(wrap.dataset.total)){
        const uid = wrap.dataset.matchwrap;
        const done = document.querySelector(`[data-matchdone="${uid}"]`);
        if (done) done.style.display = "block";
        showToast("🎯 ¡Excelente! Relacionó todos los conceptos correctamente.");
      }
    } else {
      chip.classList.add("wrong"); selectedLeft.classList.add("wrong");
      setTimeout(()=>{
        chip.classList.remove("wrong"); selectedLeft.classList.remove("wrong");
        selectedLeft.classList.remove("selected");
        wrap.dataset.selected = "";
      }, 420);
    }
  }

  function closeSidebarMobile(){
    $("#sidebar").classList.remove("open");
    $("#sidebarOverlay").classList.remove("show");
  }

  /* ---------------------------------------------------------------
     INIT
     --------------------------------------------------------------- */
  function init(){
    loadProgress();
    bindEvents();
    renderNav();
    updateProgressRing();
    const startId = location.hash.replace("#","") || CHAPTERS[0].id;
    renderChapter(startId);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
