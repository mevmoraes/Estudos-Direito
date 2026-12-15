/* Estudos de Direito — aplicação (sem dependências externas, 100% no navegador)
 * Persistência: IndexedDB (principal) + localStorage (cópia de segurança). Nada é enviado a servidores.
 */
(function () {
  "use strict";

  /* ───────────────────────── Dados ───────────────────────── */
  const B = window.EST_BANCO, REFS = window.EST_REFS || {};
  const QS = B.questoes;
  const MAPA = Object.fromEntries(QS.map(q => [q.id, q]));
  const pontua = q => q && (q.status === "validado" || q.status === "fundamentado");
  const PONT = QS.filter(pontua);
  const ROT_STATUS = {
    validado: ["Gabarito validado", "ok"], fundamentado: ["Sem gabarito oficial · resposta fundamentada", "alerta"],
    pendente: ["Pendente de validação · não pontua", "alerta"], incompleta: ["Questão incompleta na foto", "erro"]
  };
  const ROT_DIF = { 1: "Fácil", 2: "Média", 3: "Difícil" };
  const CAUSAS = {
    norma: "Possível desconhecimento da norma", confusao: "Confusão entre conceitos", interpretacao: "Interpretação do enunciado ou da alternativa",
    competencia: "Confusão entre competências", atencao: "Possível erro de atenção", memorizacao: "Dificuldade de memorização",
    aplicacao: "Dificuldade de aplicação prática", indefinido: "Sem evidência suficiente"
  };

  /* ───────────────────────── Utilidades ───────────────────────── */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const semTags = s => String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const pct = (a, n) => n ? (100 * a / n) : null;
  const fPct = v => v == null ? "—" : (Math.round(v * 10) / 10).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + "%";
  const fData = ts => new Date(ts).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
  const fDataHora = ts => new Date(ts).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
  const fDur = ms => { const s = Math.round(ms / 1000); return s < 60 ? s + " s" : Math.floor(s / 60) + " min " + String(s % 60).padStart(2, "0") + " s"; };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const DIA = 864e5;
  function embaralhar(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function norm(s) { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  let avisoT;
  function avisar(msg) { const el = $("#aviso"); el.textContent = msg; el.hidden = false; clearTimeout(avisoT); avisoT = setTimeout(() => el.hidden = true, 3200); }

  /* ───────────────────────── Estado e persistência ───────────────────────── */
  const VERSAO_ESTADO = 1, CHAVE_LS = "estudos-direito:estado:v1";
  const CONFIG_PADRAO = { elevado: 85, bom: 70, desenv: 50, minTent: 5, intErro: 1, intA1: 3, intA2: 7, intA3: 21 };
  function estadoVazio() { return { v: VERSAO_ESTADO, criado: Date.now(), tentativas: [], sessoes: [], marcas: {}, config: Object.assign({}, CONFIG_PADRAO), ativa: null }; }
  /* Migração: novas versões só ACRESCENTAM campos; o histórico nunca é apagado em atualizações. */
  function migrar(e) {
    const base = estadoVazio();
    if (!e || typeof e !== "object") return base;
    e.v = VERSAO_ESTADO;
    e.tentativas = Array.isArray(e.tentativas) ? e.tentativas.filter(t => t && t.q && typeof t.ts === "number") : [];
    e.sessoes = Array.isArray(e.sessoes) ? e.sessoes : [];
    e.marcas = e.marcas && typeof e.marcas === "object" ? e.marcas : {};
    e.config = Object.assign({}, CONFIG_PADRAO, e.config || {});
    e.criado = e.criado || Date.now();
    if (!("ativa" in e)) e.ativa = null;
    return e;
  }
  let S = estadoVazio(), db = null, armazenamento = "memória";
  function abrirDB() {
    return new Promise(res => {
      try {
        const r = indexedDB.open("estudos-direito", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("kv");
        r.onsuccess = () => res(r.result); r.onerror = () => res(null); r.onblocked = () => res(null);
      } catch (e) { res(null); }
    });
  }
  function idbGet(k) { return new Promise(res => { try { const r = db.transaction("kv").objectStore("kv").get(k); r.onsuccess = () => res(r.result); r.onerror = () => res(undefined); } catch (e) { res(undefined); } }); }
  function idbSet(k, v) { return new Promise(res => { try { const tx = db.transaction("kv", "readwrite"); tx.objectStore("kv").put(v, k); tx.oncomplete = () => res(true); tx.onerror = () => res(false); } catch (e) { res(false); } }); }
  async function carregar() {
    db = await abrirDB();
    let doIdb = db ? await idbGet("estado") : undefined, doLs;
    try { doLs = JSON.parse(localStorage.getItem(CHAVE_LS) || "null"); } catch (e) { doLs = null; }
    /* usa a cópia mais completa (protege contra perda de um dos dois armazenamentos) */
    const n = e => (e && Array.isArray(e.tentativas)) ? e.tentativas.length : -1;
    const escolhido = n(doIdb) >= n(doLs) ? doIdb : doLs;
    S = migrar(escolhido);
    armazenamento = db ? "IndexedDB + cópia local" : "localStorage";
    if (navigator.storage && navigator.storage.persist) { try { navigator.storage.persist(); } catch (e) { } }
  }
  let salvarT;
  function salvar(imediato) {
    cache = null;
    const grava = () => { const copia = JSON.parse(JSON.stringify(S)); if (db) idbSet("estado", copia); try { localStorage.setItem(CHAVE_LS, JSON.stringify(copia)); } catch (e) { } };
    clearTimeout(salvarT);
    if (imediato) grava(); else salvarT = setTimeout(grava, 150);
  }
  window.addEventListener("pagehide", () => { acumulaTempo(); salvar(true); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) { acumulaTempo(); salvar(true); } else if (S.ativa) S.ativa.tQ = Date.now(); });

  /* ───────────────────────── Estatísticas ───────────────────────── */
  let cache = null;
  function hipoteseErro(t, anteriores, q) {
    const alt = (q.alternativas || []).find(a => a.l === t.alt);
    const palavras = semTags(q.enunciado).split(" ").length + (q.alternativas || []).reduce((s, a) => s + semTags(a.t).split(" ").length, 0);
    if (t.ms && t.ms < Math.max(4000, palavras * 110)) return { k: "atencao", ev: "respondida em " + fDur(t.ms) + ", menos tempo do que a leitura completa exigiria" };
    if (anteriores.some(a => a.ok)) return { k: "memorizacao", ev: "já havia acertado esta questão antes" };
    if (alt && alt.c && B.confusoes[alt.c]) {
      const c = B.confusoes[alt.c];
      const k = { conceito: "confusao", norma: "norma", competencia: "competencia", interpretacao: "interpretacao", aplicacao: "aplicacao" }[c.tipo] || "indefinido";
      return { k, ev: "alternativa marcada explora: " + c.rotulo, conf: alt.c };
    }
    if (q.natureza === "caso") return { k: "aplicacao", ev: "questão de caso prático" };
    return { k: "indefinido", ev: "" };
  }
  function calc() {
    if (cache) return cache;
    const T = S.tentativas.filter(t => pontua(MAPA[t.q])).slice().sort((a, b) => a.ts - b.ts);
    const porQ = {};
    for (const t of T) { const o = porQ[t.q] || (porQ[t.q] = { id: t.q, tent: [], ac: 0, er: 0 }); o.tent.push(t); t.ok ? o.ac++ : o.er++; }
    const erros = [];
    for (const o of Object.values(porQ)) {
      o.primeira = o.tent[0]; o.ultima = o.tent[o.tent.length - 1];
      o.regressao = false; let viuOk = false;
      o.tent.forEach((t, i) => { if (!t.ok) { if (viuOk) o.regressao = true; erros.push(Object.assign({ t }, hipoteseErro(t, o.tent.slice(0, i), MAPA[t.q]))); } else viuOk = true; });
      o.seguidos = 0; for (let i = o.tent.length - 1; i >= 0 && o.tent[i].ok; i--) o.seguidos++;
    }
    const ac = T.filter(t => t.ok).length, lista = Object.values(porQ);
    const prim = lista.map(o => o.primeira), post = T.filter(t => porQ[t.q].primeira !== t);
    const geral = {
      n: T.length, ac, er: T.length - ac, distintas: lista.length, naoResp: PONT.length - lista.length,
      prim: prim.length, primAc: prim.filter(t => t.ok).length, post: post.length, postAc: post.filter(t => t.ok).length,
      ineditos: lista.filter(o => o.primeira.ok).length, aposRep: lista.filter(o => !o.primeira.ok && o.tent.some(t => t.ok)).length,
      nuncaAcertou: lista.filter(o => !o.tent.some(t => t.ok)).length
    };
    /* por tema e subtema */
    const grupos = {};
    for (const q of PONT) {
      for (const [chave, nivel, nome, pai] of [[q.tema, 0, q.tema, null], [q.tema + " › " + q.subtema, 1, q.subtema, q.tema]]) {
        const g = grupos[chave] || (grupos[chave] = { chave, nivel, nome, pai, total: 0, resp: 0, n: 0, ac: 0, prim: 0, primAc: 0, ids: [], tent: [] });
        g.total++; g.ids.push(q.id);
        const o = porQ[q.id]; if (o) { g.resp++; g.n += o.tent.length; g.ac += o.ac; g.prim++; if (o.primeira.ok) g.primAc++; g.tent.push(...o.tent); }
      }
    }
    for (const g of Object.values(grupos)) { g.er = g.n - g.ac; g.pct = pct(g.ac, g.n); Object.assign(g, classificar(g.pct, g.n)); g.tent.sort((a, b) => a.ts - b.ts); }
    /* padrões de confusão */
    const conf = {};
    for (const e of erros) if (e.conf) { const c = conf[e.conf] || (conf[e.conf] = { k: e.conf, n: 0, qs: new Set() }); c.n++; c.qs.add(e.t.q); }
    /* alternativas incorretas mais marcadas */
    const altErr = {};
    for (const e of erros) { const k = e.t.q + "|" + e.t.alt; (altErr[k] || (altErr[k] = { q: e.t.q, alt: e.t.alt, n: 0 })).n++; }
    const causas = {}; for (const e of erros) causas[e.k] = (causas[e.k] || 0) + 1;
    cache = { T, porQ, geral, grupos, erros, conf, altErr: Object.values(altErr).sort((a, b) => b.n - a.n), causas };
    return cache;
  }
  function classificar(p, n) {
    const c = S.config;
    if (!n) return { classe: "nao", rotClasse: "Não avaliado", prov: false };
    const [classe, rotClasse] = p >= c.elevado ? ["elevado", "Domínio elevado"] : p >= c.bom ? ["bom", "Bom desempenho"] : p >= c.desenv ? ["desenv", "Em desenvolvimento"] : ["reforco", "Necessita de reforço"];
    return { classe, rotClasse, prov: n < c.minTent };
  }
  const seloClasse = g => `<span class="sel ${{ elevado: "ok", bom: "marca", desenv: "alerta", reforco: "erro", nao: "" }[g.classe]}" ${g.prov ? `data-dica="Menos de ${S.config.minTent} respostas: classificação provisória"` : ""}>${g.rotClasse}${g.prov ? " · provisório" : ""}</span>`;

  /* Revisão inteligente: pontuação de prioridade por questão */
  function filaRevisao() {
    const { porQ, grupos } = calc(), c = S.config, agora = Date.now(), fila = [];
    for (const q of PONT) {
      const o = porQ[q.id], m = S.marcas[q.id] || {}, motivos = []; let p = 0, principal = false;
      if (o) {
        if (!o.ultima.ok) { p += 50; motivos.push(["Errou na última tentativa", "erro"]); principal = true; }
        if (o.er >= 2) { p += 30 + 10 * (o.er - 2); motivos.push(["Errou " + o.er + " vezes", "erro"]); }
        if (o.regressao) { p += 12; motivos.push(["Acertou antes e errou depois", "alerta"]); }
        const dias = (agora - o.ultima.ts) / DIA;
        const intervalo = !o.ultima.ok ? c.intErro : o.seguidos >= 3 ? c.intA3 : o.seguidos === 2 ? c.intA2 : c.intA1;
        if (dias >= intervalo) { p += 15; motivos.push(["Revisão vencida (há " + Math.floor(dias) + " dia" + (Math.floor(dias) === 1 ? "" : "s") + ")", "alerta"]); principal = true; }
        if (o.ultima.ok && o.ac === 1) { p += 8; motivos.push(["Acertou só uma vez", ""]); }
        const g = grupos[q.tema + " › " + q.subtema];
        if (g && g.n >= 2 && g.pct < c.desenv) { p += 15; motivos.push(["Assunto com baixo aproveitamento", "alerta"]); }
      }
      if (m.dificil) { p += 20; motivos.push(["Marcada como difícil", "marca"]); principal = true; }
      if (m.revisar) { p += 20; motivos.push(["Marcada para revisar", "marca"]); principal = true; }
      if (p > 0) fila.push({ q, p, motivos, principal });
    }
    return fila.sort((a, b) => b.p - a.p);
  }

  /* ───────────────────────── Sessões ───────────────────────── */
  function iniciarSessao(ids, modo, rotulo) {
    ids = ids.filter(id => pontua(MAPA[id]));
    if (!ids.length) { avisar("Nenhuma questão disponível para esta seleção."); return; }
    if (S.ativa && !S.ativa.fim) {
      const temResp = Object.values(S.ativa.resp).some(r => r.alt);
      if (S.ativa.modo === "simulado") { if (temResp && !confirm("Há um simulado em andamento. Iniciar outra sessão descarta as respostas dele, que ainda não foram registradas. Continuar?")) return; }
      else finalizarSessao(); /* no modo estudo as respostas confirmadas já estão salvas; fecha a sessão anterior */
    }
    S.ativa = { id: uid(), modo, rotulo: rotulo || "", ids, i: 0, resp: {}, tempo: {}, inicio: Date.now(), tQ: Date.now(), fim: null };
    salvar(); ir("resolver");
  }
  function acumulaTempo() {
    const a = S.ativa; if (!a || a.fim || !a.tQ) return;
    const id = a.ids[a.i], r = a.resp[id];
    if (!(r && r.conf)) a.tempo[id] = (a.tempo[id] || 0) + Math.min(Date.now() - a.tQ, 20 * 60000);
    a.tQ = Date.now();
  }
  function registrar(a, id, alt, ts) {
    const q = MAPA[id], ok = alt === q.correta;
    S.tentativas.push({ q: id, alt, ok, ts, ms: Math.round(a.tempo[id] || 0), sessao: a.id, modo: a.modo });
    return ok;
  }
  function finalizarSessao() {
    const a = S.ativa; if (!a || a.fim) return;
    acumulaTempo(); a.fim = Date.now();
    if (a.modo === "simulado") for (const id of a.ids) { const r = a.resp[id]; if (r && r.alt) { r.ok = registrar(a, id, r.alt, a.fim); r.conf = true; } }
    const resp = a.ids.filter(id => a.resp[id] && a.resp[id].conf);
    if (resp.length) S.sessoes.push({ id: a.id, modo: a.modo, rotulo: a.rotulo, inicio: a.inicio, fim: a.fim, total: a.ids.length, respondidas: resp.length, acertos: resp.filter(id => a.resp[id].ok).length, ids: a.ids });
    salvar(true);
  }

  /* ───────────────────────── Roteador ───────────────────────── */
  const ROTAS = { painel: vPainel, banco: vBanco, resolver: vResolver, resultado: vResultado, desempenho: vDesempenho, revisao: vRevisao, dados: vDados, q: vConsulta };
  function ir(r) { if (location.hash === "#/" + r) render(); else location.hash = "#/" + r; }
  function rotaAtual() { const p = location.hash.replace(/^#\/?/, "").split("/"); return { nome: ROTAS[p[0]] ? p[0] : "painel", arg: p[1] }; }
  function render() {
    const { nome, arg } = rotaAtual();
    if (nome !== "resolver") { acumulaTempo(); }
    $$("#nav a").forEach(a => a.classList.toggle("ativo", a.dataset.rota === nome || (a.dataset.rota === "banco" && (nome === "resolver" || nome === "q" || nome === "resultado"))));
    const tela = $("#tela"); tela.innerHTML = ROTAS[nome](arg) || "";
    (LIGAR[nome] || (() => { }))(tela, arg);
    if (nome !== "resolver" || !manterRolagem) window.scrollTo(0, 0);
    manterRolagem = false;
  }
  let manterRolagem = false;
  const LIGAR = {};
  window.addEventListener("hashchange", render);

  /* ───────────────────────── Gráficos (SVG) ───────────────────────── */
  function grafLinha(pontos, rotY) {
    /* pontos: [{x: rótulo, y: 0..100, dica}] — um único eixo, série única */
    if (!pontos.length) return "";
    const W = 640, H = 220, ml = 34, mr = 46, mt = 12, mb = 26, w = W - ml - mr, h = H - mt - mb;
    const X = i => ml + (pontos.length === 1 ? w / 2 : w * i / (pontos.length - 1)), Y = v => mt + h * (1 - v / 100);
    const grade = [0, 25, 50, 75, 100].map(v => `<line class="eixo" x1="${ml}" x2="${W - mr}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${ml - 6}" y="${Y(v) + 4}" text-anchor="end">${v}%</text>`).join("");
    const caminho = pontos.map((p, i) => (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(p.y).toFixed(1)).join(" ");
    const passo = Math.ceil(pontos.length / 8);
    const marcas = pontos.map((p, i) => `<circle cx="${X(i)}" cy="${Y(p.y)}" r="4.5" fill="var(--serie1)" stroke="var(--sup)" stroke-width="2"/><circle cx="${X(i)}" cy="${Y(p.y)}" r="14" fill="transparent" tabindex="0" data-dica="${esc(p.dica)}"/>` +
      ((i % passo === 0 || i === pontos.length - 1) ? `<text x="${X(i)}" y="${H - 8}" text-anchor="middle">${esc(p.x)}</text>` : "")).join("");
    const u = pontos[pontos.length - 1];
    return `<div class="viz"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(rotY)}">${grade}<path d="${caminho}" fill="none" stroke="var(--serie1)" stroke-width="2" stroke-linejoin="round"/>${marcas}<text class="rot-val" x="${X(pontos.length - 1) + 9}" y="${Y(u.y) + 4}">${fPct(u.y)}</text></svg></div>`;
  }
  function grafColunas(itens, rot) {
    if (!itens.length) return "";
    const W = 640, H = 220, ml = 34, mr = 10, mt = 18, mb = 26, w = W - ml - mr, h = H - mt - mb, bw = Math.min(46, w / itens.length - 6);
    const Y = v => mt + h * (1 - v / 100);
    const grade = [0, 50, 100].map(v => `<line class="eixo" x1="${ml}" x2="${W - mr}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${ml - 6}" y="${Y(v) + 4}" text-anchor="end">${v}%</text>`).join("");
    const cols = itens.map((p, i) => {
      const cx = ml + w * (i + .5) / itens.length, y = Y(p.y), alt = Math.max(mt + h - y, 1.5);
      return `<path d="M${cx - bw / 2} ${mt + h} v${-(alt - 4 > 0 ? alt - 4 : 0)} q0 -4 4 -4 h${bw - 8} q4 0 4 4 v${alt - 4 > 0 ? alt - 4 : 0} z" fill="var(--serie1)" tabindex="0" data-dica="${esc(p.dica)}"/>` +
        (itens.length <= 10 ? `<text class="rot-val" x="${cx}" y="${y - 5}" text-anchor="middle">${Math.round(p.y)}%</text>` : "") + `<text x="${cx}" y="${H - 8}" text-anchor="middle">${esc(p.x)}</text>`;
    }).join("");
    return `<div class="viz"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(rot)}">${grade}${cols}</svg></div>`;
  }
  function barrasH(itens) { /* [{rot, v(0..100|null), txt, dica, s2}] */
    return `<div class="hb">` + itens.map(p => `<span>${esc(p.rot)}</span><span class="tr" data-dica="${esc(p.dica || "")}" tabindex="0"><i class="${p.s2 ? "s2" : ""}" style="width:${p.v == null ? 0 : p.v}%"></i></span><span class="v">${p.txt}</span>`).join("") + `</div>`;
  }

  /* ───────────────────────── Blocos de questão ───────────────────────── */
  const seloStatus = q => { const [t, c] = ROT_STATUS[q.status]; return `<span class="sel ${c}">${t}</span>`; };
  function seloSituacao(q) {
    const o = calc().porQ[q.id];
    if (!pontua(q)) return "";
    if (!o) return `<span class="sel">Não respondida</span>`;
    return o.ultima.ok ? `<span class="sel ok">✓ Acertou${o.er ? " (após erro)" : ""}</span>` : `<span class="sel erro">✕ Errou${o.er > 1 ? " " + o.er + "×" : ""}</span>`;
  }
  function htmlMeta(q) {
    const f = B.fontes[q.prova], m = S.marcas[q.id] || {};
    return `<div class="meta"><span class="sel marca">${q.id}</span><span class="sel" data-dica="${esc(f.nome)}">Prova ${q.prova} · questão ${q.numero}</span><span class="sel">${esc(q.tema)} › ${esc(q.subtema)}</span><span class="sel">${ROT_DIF[q.dificuldade]}</span>${q.status !== "validado" ? seloStatus(q) : ""}${m.dificil ? `<span class="sel alerta">Difícil</span>` : ""}${m.revisar ? `<span class="sel alerta">Revisar depois</span>` : ""}</div>`;
  }
  function htmlEnunciado(q) {
    let h = "";
    if (q.contextoDe && MAPA[q.contextoDe]) { const c = MAPA[q.contextoDe]; h += `<details class="contexto" open><summary>Texto da questão anterior (${c.id}), a que este enunciado se refere</summary><div>${c.enunciado}</div></details>`; }
    h += `<div class="enunciado"><b>${q.numero}.</b> ${q.enunciado}</div>`;
    if (q.legenda) h += `<p class="mini" style="margin-top:-8px">${esc(q.legenda)}</p>`;
    if (q.obsTranscricao) h += `<p class="nota" style="margin-bottom:14px"><b>Sobre a transcrição:</b> ${esc(q.obsTranscricao)}</p>`;
    return h;
  }
  function htmlAlternativas(q, o) {
    /* o: {sel, revelar, bloqueado, hip} */
    return `<div class="alts" role="radiogroup" aria-label="Alternativas">` + (q.alternativas || []).map(a => {
      let cls = "alt", coment = "";
      if (o.revelar) {
        const certa = a.l === q.correta;
        if (certa) cls += " certa"; else if (a.l === o.sel) cls += " errada";
        if (a.x) coment = `<div class="coment"><span class="tag ${certa ? "" : "e"}">${certa ? "✓ Correta." : "✕ Incorreta."}</span> ${a.x}${a.l === o.sel && !certa && a.c && B.confusoes[a.c] ? `<br><span class="mini">Esta alternativa explora a diferença: <b>${esc(B.confusoes[a.c].rotulo)}</b>.</span>` : ""}</div>`;
      } else if (o.consulta) {
        if (a.l === o.hip) cls += " sel-atual";
        if (a.x) coment = `<div class="coment">${a.l === o.hip ? `<span class="tag">Hipótese de resposta (não validada).</span> ` : ""}${a.x}</div>`;
      } else if (a.l === o.sel) cls += " sel-atual";
      return `<button type="button" class="${cls}" role="radio" aria-checked="${a.l === o.sel}" data-alt="${a.l}" ${o.bloqueado ? "disabled" : ""}><span class="letra">${a.l}</span><span>${a.t}${coment}</span></button>`;
    }).join("") + `</div>`;
  }
  function htmlRefs(q) {
    const rs = (q.refs || []).map(k => REFS[k]).filter(Boolean);
    if (!rs.length && !(q.refsPendentes || []).length) return "";
    return `<h3>Fundamentação legal</h3>` + rs.map(r => `<div class="ref"><div class="cab-ref"><span class="norma">${esc(r.norma)}</span><span class="disp">${esc(r.disp)}</span></div><blockquote>${esc(r.texto)}</blockquote>${r.obs ? `<div class="obs">${esc(r.obs)}</div>` : ""}<div class="obs"><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Abrir a fonte ↗</a> · ${r.conferido ? "texto conferido em 15/12/2026" : "<b>citação pendente de validação</b>"}</div></div>`).join("") +
      ((q.refsPendentes || []).length ? `<p class="nota" style="margin-top:8px"><b>Referências pendentes de validação:</b> ${q.refsPendentes.map(esc).join(" · ")}</p>` : "");
  }
  function htmlGabarito(q) {
    const c = q.comentario || {}, o = q.origem || {};
    const bloco = (t, v, cls) => v ? `<h3>${t}</h3><div class="caixa ${cls || ""} txt">${v}</div>` : "";
    return `<div class="gab">
      ${c.aviso ? `<p class="nota" style="margin-top:14px">${esc(c.aviso)}</p>` : ""}
      ${c.exp ? `<h3>Explicação</h3><div class="txt">${c.exp}</div>` : ""}
      ${bloco("Pegadinha", c.peg, "peg")}${bloco("Conceitos que precisam ser diferenciados", c.dif)}${bloco("Dica para memorizar", c.dica)}${bloco("Exemplo prático", c.ex)}${bloco("Normas e observações relacionadas", c.rel)}
      ${htmlRefs(q)}
      <h3>Origem da questão</h3>
      <p class="sub">${esc(B.fontes[q.prova].nome)} — questão ${q.numero}${o.pagina ? ", página " + esc(o.pagina) : ""}.<br>Arquivo: <code>${esc(o.arquivo)}</code>${(o.duplicatas || []).length ? `<br>Também aparece em: ${o.duplicatas.map(d => `<code>${esc(d)}</code>`).join(", ")} (duplicata)` : ""}${(q.similares || []).length ? `<br>Questão semelhante no banco: ${q.similares.join(", ")}` : ""}${q.gabaritoOrigem ? `<br>Gabarito: ${esc(q.gabaritoOrigem)}` : ""}</p>
    </div>`;
  }
  function botoesMarca(q) {
    const m = S.marcas[q.id] || {};
    return `<button type="button" class="btn peq ${m.dificil ? "ligado" : ""}" data-marca="dificil" aria-pressed="${!!m.dificil}">${m.dificil ? "★ Marcada como difícil" : "☆ Marcar como difícil"}</button>
            <button type="button" class="btn peq ${m.revisar ? "ligado" : ""}" data-marca="revisar" aria-pressed="${!!m.revisar}">${m.revisar ? "⚑ Vou revisar depois" : "⚐ Revisar depois"}</button>`;
  }
  function alternarMarca(id, k) { const m = S.marcas[id] || (S.marcas[id] = {}); m[k] = !m[k]; if (!m.dificil && !m.revisar) delete S.marcas[id]; salvar(); }

  /* ───────────────────────── Painel ───────────────────────── */
  function vPainel() {
    const { geral: g, grupos } = calc(), fila = filaRevisao().filter(f => f.principal);
    const sess = S.sessoes.slice().sort((a, b) => a.fim - b.fim);
    const ult = sess.slice(-5).reverse();
    const temas = Object.values(grupos).filter(x => x.nivel === 0);
    const naoPont = QS.length - PONT.length;
    return `<div class="cab"><div><h1>Olá, ${esc(B.estudante)}</h1><p>Seu painel de estudos de ${esc(PONT[0] ? PONT[0].disciplina : "Direito")}.</p></div>
      <div class="acoes">${S.ativa && !S.ativa.fim ? `<a class="btn pri" href="#/resolver">Continuar sessão (${Object.values(S.ativa.resp).filter(r => r.alt).length}/${S.ativa.ids.length})</a>` : `<button class="btn pri" data-acao="estudar">Estudar agora</button>`}<button class="btn" data-acao="simulado">Fazer simulado</button></div></div>
    <div class="grade kpis">
      <div class="kpi"><div class="rot">Questões disponíveis</div><div class="val num">${PONT.length}</div><div class="det">${naoPont ? `+ ${naoPont} só para consulta` : "todas pontuam"}</div></div>
      <div class="kpi"><div class="rot">Já respondidas</div><div class="val num">${g.distintas}</div><div class="det">${g.n} tentativa${g.n === 1 ? "" : "s"} no total</div></div>
      <div class="kpi"><div class="rot">Ainda não respondidas</div><div class="val num">${g.naoResp}</div><div class="det">${fPct(pct(g.distintas, PONT.length))} do banco visto</div></div>
      <div class="kpi ok"><div class="rot">Taxa de acerto</div><div class="val num">${fPct(pct(g.ac, g.n))}</div><div class="det">${g.ac} acerto${g.ac === 1 ? "" : "s"}</div></div>
      <div class="kpi erro"><div class="rot">Taxa de erro</div><div class="val num">${fPct(pct(g.er, g.n))}</div><div class="det">${g.er} erro${g.er === 1 ? "" : "s"}</div></div>
      <div class="kpi"><div class="rot">Para revisar</div><div class="val num">${fila.length}</div><div class="det"><a href="#/revisao">abrir Minha Revisão</a></div></div>
    </div>
    <div class="grade g2" style="margin-top:16px">
      <div class="cartao"><h2>Evolução por sessão</h2>${sess.length ? `<p class="sub">Taxa de acerto em cada sessão concluída.</p>` + grafLinha(sess.slice(-20).map((s, i) => ({ x: fData(s.fim), y: pct(s.acertos, s.respondidas), dica: `${fDataHora(s.fim)} · ${s.modo} · ${s.acertos}/${s.respondidas} (${fPct(pct(s.acertos, s.respondidas))})` })), "Taxa de acerto por sessão") : `<div class="vazio"><b>Nenhuma sessão concluída ainda</b>Responda algumas questões para ver sua evolução aqui.</div>`}</div>
      <div class="cartao"><h2>Últimos estudos</h2>${ult.length ? `<ul class="limpa">` + ult.map(s => `<li><span><b>${{ estudo: "Estudo", simulado: "Simulado", revisao: "Revisão" }[s.modo]}</b>${s.rotulo ? " · " + esc(s.rotulo) : ""}<br><span class="mini">${fDataHora(s.fim)} · ${fDur(s.fim - s.inicio)}</span></span><span class="sel ${pct(s.acertos, s.respondidas) >= S.config.bom ? "ok" : pct(s.acertos, s.respondidas) >= S.config.desenv ? "alerta" : "erro"} num">${s.acertos}/${s.respondidas} · ${fPct(pct(s.acertos, s.respondidas))}</span></li>`).join("") + `</ul>` : `<div class="vazio">Suas últimas sessões aparecem aqui.</div>`}</div>
    </div>
    <div class="cartao" style="margin-top:16px"><h2>Desempenho por tema</h2>
      ${g.n ? barrasH(temas.map(t => ({ rot: t.nome, v: t.pct, txt: fPct(t.pct), dica: t.n ? `${t.ac} acertos em ${t.n} tentativas · ${t.resp}/${t.total} questões vistas` : "Ainda não avaliado" }))) + `<p class="mini" style="margin-top:10px">Detalhes por assunto e padrões de erro em <a href="#/desempenho">Diagnóstico</a>.</p>` : `<div class="vazio"><b>Ainda sem respostas</b>O banco tem ${temas.length} temas: ${temas.map(t => esc(t.nome) + " (" + t.total + ")").join(", ")}.</div>`}
    </div>`;
  }
  LIGAR.painel = el => {
    const b1 = $("[data-acao=estudar]", el), b2 = $("[data-acao=simulado]", el);
    const { porQ } = calc();
    if (b1) b1.onclick = () => { const novas = PONT.filter(q => !porQ[q.id]).map(q => q.id); iniciarSessao(novas.length ? novas : PONT.map(q => q.id), "estudo", novas.length ? "Questões novas" : "Todas as questões"); };
    if (b2) b2.onclick = () => iniciarSessao(embaralhar(PONT.map(q => q.id)), "simulado", "Simulado geral");
  };

  /* ───────────────────────── Banco de questões ───────────────────────── */
  const F = { busca: "", prova: "", tema: "", sub: "", dif: "", sit: "", ordem: "original", qtd: "" };
  function filtradas() {
    const { porQ } = calc(), b = norm(F.busca);
    return QS.filter(q => {
      if (F.prova && q.prova !== F.prova) return false;
      if (F.tema && q.tema !== F.tema) return false;
      if (F.sub && q.subtema !== F.sub) return false;
      if (F.dif && String(q.dificuldade) !== F.dif) return false;
      const o = porQ[q.id], m = S.marcas[q.id] || {};
      if (F.sit === "nao" && (!pontua(q) || o)) return false;
      if (F.sit === "erradas" && !(o && !o.ultima.ok)) return false;
      if (F.sit === "acertadas" && !(o && o.ultima.ok)) return false;
      if (F.sit === "respondidas" && !o) return false;
      if (F.sit === "marcadas" && !(m.dificil || m.revisar)) return false;
      if (F.sit === "consulta" && pontua(q)) return false;
      if (b) { const txt = norm(q.id + " " + semTags(q.enunciado) + " " + (q.alternativas || []).map(a => semTags(a.t)).join(" ") + " " + (q.itens || []).map(a => semTags(a.t)).join(" ") + " " + q.tema + " " + q.subtema + " " + q.assunto); if (!b.split(/\s+/).every(p => txt.includes(p))) return false; }
      return true;
    });
  }
  function vBanco() {
    const temas = [...new Set(QS.map(q => q.tema))].sort(), subs = [...new Set(QS.filter(q => !F.tema || q.tema === F.tema).map(q => q.subtema))].sort();
    const op = (v, t, atual) => `<option value="${esc(v)}" ${String(atual) === String(v) ? "selected" : ""}>${esc(t)}</option>`;
    return `<div class="cab"><div><h1>Banco de questões</h1><p>${QS.length} registros: ${PONT.length} questões para resolver e ${QS.length - PONT.length} apenas para consulta (pendentes de validação ou incompletas nas fotos).</p></div></div>
    <div class="cartao"><div class="filtros">
      <label class="campo largo">Pesquisar por palavra-chave<input type="search" id="f-busca" value="${esc(F.busca)}" placeholder="ex.: denunciação, amicus, litisconsórcio unitário"></label>
      <label class="campo">Prova<select id="f-prova">${op("", "Todas", F.prova)}${Object.keys(B.fontes).map(k => op(k, "Prova " + k, F.prova)).join("")}</select></label>
      <label class="campo">Tema<select id="f-tema">${op("", "Todos", F.tema)}${temas.map(t => op(t, t, F.tema)).join("")}</select></label>
      <label class="campo">Assunto<select id="f-sub">${op("", "Todos", F.sub)}${subs.map(t => op(t, t, F.sub)).join("")}</select></label>
      <label class="campo">Dificuldade<select id="f-dif">${op("", "Todas", F.dif)}${[1, 2, 3].map(d => op(d, ROT_DIF[d], F.dif)).join("")}</select></label>
      <label class="campo">Situação<select id="f-sit">${[["", "Todas"], ["nao", "Não respondidas"], ["respondidas", "Já respondidas"], ["erradas", "Erradas (última tentativa)"], ["acertadas", "Acertadas (última tentativa)"], ["marcadas", "Marcadas (difícil / revisar)"], ["consulta", "Só para consulta (pendentes e incompletas)"]].map(([v, t]) => op(v, t, F.sit)).join("")}</select></label>
    </div></div>
    <div id="banco-lista" style="margin-top:16px"></div>`;
  }
  function pintaLista(el) {
    const lista = filtradas(), resolv = lista.filter(pontua);
    $("#banco-lista", el).innerHTML = `<div class="cartao" style="margin-bottom:14px"><div class="sessao-linha"><div><b class="num">${lista.length}</b> questão(ões) encontradas · <span class="num">${resolv.length}</span> podem ser resolvidas</div>
      <div class="acoes"><label class="campo" style="flex-direction:row;align-items:center;gap:6px">Ordem<select id="f-ordem"><option value="original" ${F.ordem === "original" ? "selected" : ""}>Original</option><option value="aleatoria" ${F.ordem === "aleatoria" ? "selected" : ""}>Aleatória</option></select></label>
      <label class="campo" style="flex-direction:row;align-items:center;gap:6px">Quantidade<input type="number" id="f-qtd" min="1" max="${resolv.length}" value="${esc(F.qtd)}" placeholder="todas" style="width:86px"></label>
      <button class="btn pri" data-ini="estudo" ${resolv.length ? "" : "disabled"}>Modo estudo</button><button class="btn" data-ini="simulado" ${resolv.length ? "" : "disabled"}>Modo simulado</button></div></div>
      <p class="mini" style="margin:10px 0 0"><b>Estudo:</b> gabarito comentado logo após cada resposta. <b>Simulado:</b> respostas e comentários só ao final.</p></div>` +
      (lista.length ? lista.map(q => `<button type="button" class="q-item" data-q="${q.id}"><div class="topo"><span class="cod">${q.id}</span><span class="sel">Prova ${q.prova} · q. ${q.numero}</span><span class="sel">${ROT_DIF[q.dificuldade]}</span>${seloSituacao(q)}${q.status !== "validado" ? seloStatus(q) : ""}${(S.marcas[q.id] || {}).dificil ? `<span class="sel alerta">★ Difícil</span>` : ""}${(S.marcas[q.id] || {}).revisar ? `<span class="sel alerta">⚑ Revisar</span>` : ""}</div><div class="txt">${esc(semTags(q.enunciado).slice(0, 260))}</div><div class="tema">${esc(q.tema)} › ${esc(q.subtema)} › ${esc(q.assunto)}</div></button>`).join("") : `<div class="cartao vazio"><b>Nenhuma questão corresponde aos filtros</b>Ajuste a pesquisa ou limpe os filtros.</div>`);
    $("#f-ordem", el).onchange = e => F.ordem = e.target.value;
    $("#f-qtd", el).oninput = e => F.qtd = e.target.value;
    $$("[data-ini]", el).forEach(b => b.onclick = () => {
      let ids = resolv.map(q => q.id); if (F.ordem === "aleatoria") ids = embaralhar(ids);
      const n = parseInt(F.qtd, 10); if (n > 0) ids = ids.slice(0, n);
      iniciarSessao(ids, b.dataset.ini, [F.tema, F.sub, F.sit && "filtro: " + F.sit].filter(Boolean).join(" · ") || "Banco de questões");
    });
    $$(".q-item", el).forEach(b => b.onclick = () => { const q = MAPA[b.dataset.q]; if (pontua(q)) iniciarSessao([q.id], "estudo", "Questão " + q.id); else ir("q/" + q.id); });
  }
  LIGAR.banco = el => {
    const liga = (id, k, refaz) => { $(id, el).addEventListener(k === "busca" ? "input" : "change", e => { F[k] = e.target.value; if (k === "tema") F.sub = ""; refaz ? render() : pintaLista(el); }); };
    liga("#f-busca", "busca"); liga("#f-prova", "prova"); liga("#f-tema", "tema", true); liga("#f-sub", "sub"); liga("#f-dif", "dif"); liga("#f-sit", "sit");
    pintaLista(el);
  };

  /* ───────────────────────── Consulta (pendentes / incompletas) ───────────────────────── */
  function vConsulta(id) {
    const q = MAPA[id]; if (!q) return `<div class="cartao vazio"><b>Questão não encontrada</b><a href="#/banco">Voltar ao banco</a></div>`;
    const corpo = q.tipo === "discursiva"
      ? (q.itens || []).map(it => `<div class="cartao" style="margin-top:10px"><p><b>${it.l})</b> ${it.t}</p><details class="dobra"><summary>Ver análise (hipótese, sem gabarito)</summary><p style="margin-top:8px"><span class="sel alerta">Hipótese: ${esc(it.hip)}</span></p><p>${it.x}</p></details></div>`).join("")
      : (q.alternativas || []).length ? htmlAlternativas(q, { consulta: q.status === "pendente", hip: q.hipotese, bloqueado: true }) : "";
    return `<p><a href="#/banco">← Voltar ao banco</a></p><div class="cartao questao">${htmlMeta(q)}
      <p class="nota"><b>${q.status === "incompleta" ? "Questão incompleta — não pode ser resolvida." : "Questão pendente de validação — disponível apenas para consulta, não entra nas estatísticas."}</b><br>${esc(q.motivo || "")}</p>
      <div style="height:14px"></div>${htmlEnunciado(q)}${corpo}
      ${q.status === "pendente" ? htmlGabarito(q) : `<div class="gab"><h3>Origem da questão</h3><p class="sub">${esc(B.fontes[q.prova].nome)} — questão ${q.numero}${q.origem.pagina ? ", página " + esc(q.origem.pagina) : ""}.<br>Arquivo: <code>${esc(q.origem.arquivo)}</code>${(q.similares || []).length ? `<br>Questão semelhante e completa no banco: ${q.similares.map(s => `<b>${s}</b>`).join(", ")}` : ""}</p></div>`}
    </div>`;
  }

  /* ───────────────────────── Resolução ───────────────────────── */
  function vResolver() {
    const a = S.ativa;
    if (!a) return `<div class="cartao vazio"><b>Nenhuma sessão em andamento</b>Escolha questões no <a href="#/banco">Banco de questões</a> ou em <a href="#/revisao">Minha Revisão</a>.</div>`;
    if (a.fim) return vResultado();
    const id = a.ids[a.i], q = MAPA[id], r = a.resp[id] || {}, sim = a.modo === "simulado";
    const nResp = a.ids.filter(x => a.resp[x] && a.resp[x].alt).length, revelar = !sim && r.conf;
    const mapa = a.ids.map((x, i) => { const rx = a.resp[x] || {}; const c = (!sim && rx.conf) ? (rx.ok ? "ok" : "erro") : rx.alt ? "resp" : ""; return `<button type="button" class="${c} ${i === a.i ? "atual" : ""}" data-ir="${i}" aria-label="Questão ${i + 1}">${i + 1}</button>`; }).join("");
    return `<div class="sessao-topo"><div class="sessao-linha"><div><span class="sel marca">${{ estudo: "Modo estudo", simulado: "Modo simulado", revisao: "Revisão" }[a.modo]}</span> <b class="num">Questão ${a.i + 1} de ${a.ids.length}</b> <span class="mini num">· ${nResp} respondida${nResp === 1 ? "" : "s"}${sim ? ` · <span id="relogio">${fDur(Date.now() - a.inicio)}</span>` : ""}</span></div>
      <div class="acoes"><button class="btn peq ${sim ? "pri" : ""}" data-acao="finalizar">${sim ? "Finalizar simulado" : "Encerrar sessão"}</button></div></div>
      <div class="progresso"><i style="width:${100 * nResp / a.ids.length}%"></i></div></div>
    <div class="cartao questao">${htmlMeta(q)}${htmlEnunciado(q)}
      ${htmlAlternativas(q, { sel: r.alt, revelar, bloqueado: revelar })}
      ${revelar ? `<div class="resultado ${r.ok ? "ok" : "erro"}" role="status"><span class="ico-r" aria-hidden="true">${r.ok ? "✓" : "✕"}</span><span>${r.ok ? "Resposta correta" : "Resposta incorreta"}<small>Você marcou <b>${r.alt.toUpperCase()}</b> · alternativa correta: <b>${q.correta.toUpperCase()}</b>${a.tempo[id] ? " · tempo: " + fDur(a.tempo[id]) : ""}</small></span></div>${htmlGabarito(q)}` : ""}
      <div class="q-acoes"><div class="acoes">${botoesMarca(q)}</div>
        <div class="acoes"><button class="btn" data-acao="ant" ${a.i === 0 ? "disabled" : ""}>← Anterior</button>
        ${!sim && !r.conf ? `<button class="btn pri" data-acao="confirmar" ${r.alt ? "" : "disabled"}>Confirmar resposta</button>` : ""}
        ${a.i < a.ids.length - 1 ? `<button class="btn ${sim || r.conf ? "pri" : ""}" data-acao="prox">Próxima →</button>` : (sim || r.conf ? `<button class="btn pri" data-acao="finalizar">${sim ? "Finalizar simulado" : "Ver resultado"}</button>` : "")}</div></div>
    </div>
    <details class="cartao dobra" style="margin-top:14px" ${a.ids.length <= 30 ? "open" : ""}><summary>Mapa das questões</summary><div class="mapa">${mapa}</div>${sim ? `<p class="mini" style="margin-top:8px">No simulado, as respostas corretas só aparecem depois de finalizar.</p>` : ""}</details>`;
  }
  let relogioT;
  LIGAR.resolver = el => {
    const a = S.ativa; clearInterval(relogioT);
    if (!a) return; if (a.fim) return LIGAR.resultado(el);
    a.tQ = Date.now();
    const id = a.ids[a.i], sim = a.modo === "simulado";
    if (sim) relogioT = setInterval(() => { const r = $("#relogio"); if (r) r.textContent = fDur(Date.now() - a.inicio); else clearInterval(relogioT); }, 1000);
    const mover = i => { acumulaTempo(); a.i = Math.max(0, Math.min(a.ids.length - 1, i)); salvar(); render(); };
    $$(".alt:not([disabled])", el).forEach(b => b.onclick = () => { const r = a.resp[id] || (a.resp[id] = {}); r.alt = (sim && r.alt === b.dataset.alt) ? null : b.dataset.alt; salvar(); manterRolagem = true; render(); });
    $$("[data-marca]", el).forEach(b => b.onclick = () => { alternarMarca(id, b.dataset.marca); manterRolagem = true; render(); });
    $$("[data-ir]", el).forEach(b => b.onclick = () => mover(+b.dataset.ir));
    const ac = { ant: () => mover(a.i - 1), prox: () => mover(a.i + 1),
      confirmar: () => { const r = a.resp[id]; if (!r || !r.alt) return; acumulaTempo(); r.ok = registrar(a, id, r.alt, Date.now()); r.conf = true; salvar(true); manterRolagem = true; render(); const res = $(".resultado"); if (res) res.scrollIntoView({ behavior: "smooth", block: "center" }); },
      finalizar: () => {
        const semResp = a.ids.filter(x => !(a.resp[x] && a.resp[x].alt)).length;
        if (sim && semResp && !confirm(`Ainda há ${semResp} questão(ões) sem resposta. Elas ficarão em branco e não contam no resultado. Finalizar mesmo assim?`)) return;
        if (!sim && !a.ids.some(x => a.resp[x] && a.resp[x].conf)) { S.ativa = null; salvar(); ir("banco"); return; }
        finalizarSessao(); ir("resultado");
      } };
    $$("[data-acao]", el).forEach(b => b.onclick = ac[b.dataset.acao]);
  };
  document.addEventListener("keydown", e => {
    if (rotaAtual().nome !== "resolver" || !S.ativa || S.ativa.fim || e.ctrlKey || e.metaKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    const k = e.key.toLowerCase(), b = k.length === 1 ? $(`.alt[data-alt="${k}"]:not([disabled])`) : null;
    if (b) { b.click(); e.preventDefault(); }
    else if (e.key === "ArrowRight") { const x = $("[data-acao=prox]"); if (x) x.click(); }
    else if (e.key === "ArrowLeft") { const x = $("[data-acao=ant]:not([disabled])"); if (x) x.click(); }
    else if (e.key === "Enter" && e.target.tagName !== "BUTTON" && e.target.tagName !== "A") { const x = $("[data-acao=confirmar]:not([disabled])"); if (x) x.click(); }
  });

  /* ───────────────────────── Resultado ───────────────────────── */
  function vResultado() {
    const a = S.ativa; if (!a || !a.fim) return vResolver();
    const resp = a.ids.filter(id => a.resp[id] && a.resp[id].conf), ac = resp.filter(id => a.resp[id].ok).length, branco = a.ids.length - resp.length;
    const porTema = {}; for (const id of resp) { const t = MAPA[id].tema, o = porTema[t] || (porTema[t] = { n: 0, ac: 0 }); o.n++; if (a.resp[id].ok) o.ac++; }
    return `<div class="cab"><div><h1>Resultado ${a.modo === "simulado" ? "do simulado" : "da sessão"}</h1><p>${fDataHora(a.fim)} · duração ${fDur(a.fim - a.inicio)}${a.rotulo ? " · " + esc(a.rotulo) : ""}</p></div>
      <div class="acoes"><button class="btn pri" data-acao="refazer-erros" ${resp.length - ac ? "" : "disabled"}>Refazer as que errei</button><a class="btn" href="#/desempenho">Ver diagnóstico</a><button class="btn" data-acao="fechar">Fechar</button></div></div>
    <div class="grade kpis">
      <div class="kpi"><div class="rot">Aproveitamento</div><div class="val num">${fPct(pct(ac, resp.length))}</div><div class="det">${ac} de ${resp.length} respondidas</div></div>
      <div class="kpi ok"><div class="rot">Acertos</div><div class="val num">${ac}</div></div>
      <div class="kpi erro"><div class="rot">Erros</div><div class="val num">${resp.length - ac}</div></div>
      <div class="kpi"><div class="rot">Em branco</div><div class="val num">${branco}</div><div class="det">não contam nas estatísticas</div></div>
    </div>
    ${Object.keys(porTema).length > 1 ? `<div class="cartao" style="margin-top:16px"><h2>Por tema nesta sessão</h2>${barrasH(Object.entries(porTema).map(([t, o]) => ({ rot: t, v: pct(o.ac, o.n), txt: o.ac + "/" + o.n, dica: fPct(pct(o.ac, o.n)) })))}</div>` : ""}
    <h2 style="margin:22px 0 10px">Gabarito comentado</h2>
    ${a.ids.map((id, i) => { const q = MAPA[id], r = a.resp[id] || {}; return `<details class="cartao dobra" style="margin-top:10px" ${a.ids.length === 1 ? "open" : ""}><summary><span class="sel ${r.conf ? (r.ok ? "ok" : "erro") : ""}">${r.conf ? (r.ok ? "✓ Acertou" : "✕ Errou") : "Em branco"}</span> <b>${i + 1}.</b> ${q.id} — ${esc(semTags(q.enunciado).slice(0, 90))}… <span class="mini">${r.conf ? "marcou " + r.alt.toUpperCase() + " · correta " + q.correta.toUpperCase() : "correta " + q.correta.toUpperCase()}</span></summary>
      <div class="questao" style="margin-top:12px">${htmlMeta(q)}${htmlEnunciado(q)}${htmlAlternativas(q, { sel: r.conf ? r.alt : null, revelar: true, bloqueado: true })}${htmlGabarito(q)}</div></details>`; }).join("")}`;
  }
  LIGAR.resultado = el => {
    const a = S.ativa; if (!a) return; if (!a.fim) return LIGAR.resolver(el);
    const b1 = $("[data-acao=refazer-erros]", el), b2 = $("[data-acao=fechar]", el);
    if (b1) b1.onclick = () => { const ids = a.ids.filter(id => a.resp[id] && a.resp[id].conf && !a.resp[id].ok); S.ativa = null; iniciarSessao(ids, "revisao", "Erros da sessão anterior"); };
    if (b2) b2.onclick = () => { S.ativa = null; salvar(); ir("painel"); };
  };

  /* ───────────────────────── Minha Revisão ───────────────────────── */
  function vRevisao() {
    const fila = filaRevisao(), princ = fila.filter(f => f.principal), { grupos } = calc();
    const subs = Object.values(grupos).filter(g => g.nivel === 1);
    return `<div class="cab"><div><h1>Minha Revisão</h1><p>Lista montada a partir do seu histórico: erros, erros repetidos, assuntos fracos, questões marcadas e revisões vencidas por intervalo.</p></div>
      <div class="acoes"><button class="btn pri" data-rev="todas" ${princ.length ? "" : "disabled"}>Revisar agora (${Math.min(princ.length, 20)})</button></div></div>
    ${fila.length ? `<div class="cartao"><h2>Fila de prioridade <span class="mini">· ${princ.length} precisam de reforço${fila.length - princ.length ? `, ${fila.length - princ.length} de baixa prioridade` : ""}</span></h2>
      <ul class="limpa">${fila.slice(0, 40).map(f => `<li><span style="flex:1;min-width:220px"><b>${f.q.id}</b> · ${esc(f.q.subtema)}<br><span class="mini">${esc(semTags(f.q.enunciado).slice(0, 110))}…</span><span class="motivos">${f.motivos.map(([t, c]) => `<span class="sel ${c}">${esc(t)}</span>`).join("")}</span></span><button class="btn peq" data-rev-q="${f.q.id}">Refazer</button></li>`).join("")}</ul></div>`
      : `<div class="cartao vazio"><b>Nada para revisar por enquanto</b>A fila é preenchida quando você erra questões, marca alguma como difícil ou quando vence o intervalo de revisão.</div>`}
    <div class="cartao"><h2>Revisão por tema ou assunto</h2><p class="sub">Refaça todas as questões de um assunto, mesmo as já acertadas.</p>
      <ul class="limpa">${subs.map(g => `<li><span><b>${esc(g.nome)}</b> <span class="mini">· ${esc(g.pai)} · ${g.total} questão(ões)</span><br>${seloClasse(g)} <span class="mini num">${g.n ? fPct(g.pct) + " em " + g.n + " tentativa(s)" : ""}</span></span><button class="btn peq" data-rev-sub="${esc(g.chave)}">Revisar assunto</button></li>`).join("")}</ul></div>`;
  }
  LIGAR.revisao = el => {
    const fila = filaRevisao(), { grupos } = calc();
    const b = $("[data-rev=todas]", el); if (b) b.onclick = () => iniciarSessao(fila.filter(f => f.principal).slice(0, 20).map(f => f.q.id), "revisao", "Minha Revisão");
    $$("[data-rev-q]", el).forEach(x => x.onclick = () => iniciarSessao([x.dataset.revQ], "revisao", "Questão " + x.dataset.revQ));
    $$("[data-rev-sub]", el).forEach(x => x.onclick = () => iniciarSessao(grupos[x.dataset.revSub].ids, "revisao", grupos[x.dataset.revSub].nome));
  };

  /* ───────────────────────── Diagnóstico ───────────────────────── */
  function vDesempenho() {
    const C = calc(), g = C.geral, cfg = S.config;
    if (!g.n) return `<div class="cab"><div><h1>Diagnóstico de aprendizagem</h1></div></div><div class="cartao vazio"><b>Ainda não há respostas registradas</b>Resolva algumas questões e este painel mostrará seus pontos fortes, os assuntos que precisam de reforço e os padrões de erro.<br><br><a class="btn pri" href="#/banco">Ir para o banco de questões</a></div>`;
    const grupos = Object.values(C.grupos), temas = grupos.filter(x => x.nivel === 0);
    /* evolução */
    const sess = S.sessoes.slice().sort((a, b) => a.fim - b.fim);
    const semanas = {}; for (const t of C.T) { const d = new Date(t.ts); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); const k = d.getTime(); const o = semanas[k] || (semanas[k] = { n: 0, ac: 0 }); o.n++; if (t.ok) o.ac++; }
    const sem = Object.entries(semanas).sort((a, b) => a[0] - b[0]).slice(-12);
    /* assuntos que começaram com dificuldade */
    const evol = grupos.filter(x => x.nivel === 1 && x.tent.length >= 4).map(x => { const m = Math.floor(x.tent.length / 2), a = x.tent.slice(0, m), b = x.tent.slice(m); return { g: x, antes: pct(a.filter(t => t.ok).length, a.length), depois: pct(b.filter(t => t.ok).length, b.length), na: a.length, nb: b.length }; }).filter(x => x.antes < cfg.bom);
    /* recorrentes */
    const lista = Object.values(C.porQ);
    const repetidas = lista.filter(o => o.er >= 2).sort((a, b) => b.er - a.er), regress = lista.filter(o => o.regressao);
    const maisErros = grupos.filter(x => x.nivel === 1 && x.er > 0).sort((a, b) => b.er - a.er).slice(0, 5);
    const maiorPct = grupos.filter(x => x.nivel === 1 && x.n >= 2 && x.er > 0).sort((a, b) => a.pct - b.pct).slice(0, 5);
    const conf = Object.values(C.conf).sort((a, b) => b.n - a.n);
    const totalErros = C.erros.length;
    const tabela = temas.map(t => `<tr class="grupo"><td>${esc(t.nome)}</td><td class="n">${t.resp}/${t.total}</td><td class="n">${t.n}</td><td class="n">${t.ac}</td><td class="n">${t.er}</td><td class="n">${fPct(t.pct)}</td><td class="n">${fPct(pct(t.primAc, t.prim))}</td><td>${seloClasse(t)}</td></tr>` +
      grupos.filter(s => s.nivel === 1 && s.pai === t.nome).map(s => `<tr class="subl"><td>${esc(s.nome)}</td><td class="n">${s.resp}/${s.total}</td><td class="n">${s.n}</td><td class="n">${s.ac}</td><td class="n">${s.er}</td><td class="n">${fPct(s.pct)}</td><td class="n">${fPct(pct(s.primAc, s.prim))}</td><td>${seloClasse(s)}</td></tr>`).join("")).join("");
    const qLink = id => `<b>${id}</b> · ${esc(MAPA[id].subtema)}`;
    return `<div class="cab"><div><h1>Diagnóstico de aprendizagem</h1><p>O que você já domina, o que está confundindo e onde precisa reforçar. As causas dos erros são <b>hipóteses</b> baseadas no seu histórico, não diagnósticos definitivos.</p></div></div>
    <div class="grade kpis">
      <div class="kpi"><div class="rot">Questões respondidas</div><div class="val num">${g.distintas}</div><div class="det">de ${PONT.length} · ${g.naoResp} não respondidas</div></div>
      <div class="kpi"><div class="rot">Tentativas</div><div class="val num">${g.n}</div><div class="det">${S.sessoes.length} sessão(ões)</div></div>
      <div class="kpi ok"><div class="rot">Acertos</div><div class="val num">${g.ac}</div><div class="det">${fPct(pct(g.ac, g.n))}</div></div>
      <div class="kpi erro"><div class="rot">Erros</div><div class="val num">${g.er}</div><div class="det">${fPct(pct(g.er, g.n))}</div></div>
      <div class="kpi"><div class="rot">Acerto na 1ª tentativa</div><div class="val num">${fPct(pct(g.primAc, g.prim))}</div><div class="det">domínio real, sem repetição</div></div>
    </div>

    <div class="cartao" style="margin-top:16px"><h2>Desempenho por tema e assunto</h2>
      <div class="rolagem"><table class="tab"><thead><tr><th>Tema / assunto</th><th class="n">Questões vistas</th><th class="n">Tentativas</th><th class="n">Acertos</th><th class="n">Erros</th><th class="n">Aproveit.</th><th class="n">1ª tentativa</th><th>Classificação</th></tr></thead><tbody>${tabela}</tbody></table></div>
      <p class="mini" style="margin-top:10px">Faixas atuais: domínio elevado ≥ ${cfg.elevado}% · bom ≥ ${cfg.bom}% · em desenvolvimento ≥ ${cfg.desenv}% · abaixo disso, necessita de reforço. Com menos de ${cfg.minTent} tentativas a classificação aparece como provisória. Ajuste em <a href="#/dados">Dados › Configurações</a>.</p></div>

    <div class="grade g2" style="margin-top:16px">
      <div class="cartao"><h2>Taxa de acerto por sessão</h2>${sess.length ? grafLinha(sess.slice(-20).map(s => ({ x: fData(s.fim), y: pct(s.acertos, s.respondidas), dica: `${fDataHora(s.fim)} · ${s.modo} · ${s.acertos}/${s.respondidas}` })), "Taxa de acerto por sessão") : `<div class="vazio">Conclua uma sessão para ver este gráfico.</div>`}</div>
      <div class="cartao"><h2>Evolução semanal</h2><p class="sub">Taxa de acerto de todas as tentativas de cada semana (início na segunda-feira).</p>${grafColunas(sem.map(([k, o]) => ({ x: fData(+k), y: pct(o.ac, o.n), dica: `Semana de ${fData(+k)}: ${o.ac}/${o.n} (${fPct(pct(o.ac, o.n))})` })), "Evolução semanal da taxa de acerto")}</div>
    </div>

    <div class="grade g2" style="margin-top:16px">
      <div class="cartao"><h2>Primeira tentativa × tentativas posteriores</h2><p class="sub">Acertar depois de já ter visto a resposta não é o mesmo que dominar o conteúdo.</p>
        <div class="legenda"><span><i style="background:var(--serie1)"></i>1ª tentativa</span><span><i style="background:var(--serie2)"></i>Repetições</span></div>
        ${barrasH([{ rot: "1ª tentativa", v: pct(g.primAc, g.prim), txt: fPct(pct(g.primAc, g.prim)), dica: `${g.primAc} acertos em ${g.prim} questões` }, { rot: "Tentativas posteriores", v: pct(g.postAc, g.post), txt: fPct(pct(g.postAc, g.post)), dica: g.post ? `${g.postAc} acertos em ${g.post} repetições` : "Nenhuma repetição ainda", s2: true }])}
        <ul class="limpa" style="margin-top:10px"><li><span>Acertos inéditos (de primeira)</span><b class="num">${g.ineditos}</b></li><li><span>Acertos obtidos só após repetição</span><b class="num">${g.aposRep}</b></li><li><span>Questões respondidas e ainda nunca acertadas</span><b class="num">${g.nuncaAcertou}</b></li></ul></div>
      <div class="cartao"><h2>Assuntos que começaram com dificuldade</h2><p class="sub">Compara a primeira metade das tentativas de cada assunto com a segunda.</p>
        ${evol.length ? `<div class="rolagem"><table class="tab"><thead><tr><th>Assunto</th><th class="n">Antes</th><th class="n">Depois</th><th>Tendência</th></tr></thead><tbody>${evol.map(x => `<tr><td>${esc(x.g.nome)}</td><td class="n">${fPct(x.antes)} <span class="mini">(${x.na})</span></td><td class="n">${fPct(x.depois)} <span class="mini">(${x.nb})</span></td><td>${x.depois > x.antes + 5 ? `<span class="sel ok">↑ Melhorando</span>` : x.depois < x.antes - 5 ? `<span class="sel erro">↓ Piorando</span>` : `<span class="sel">→ Estável</span>`}</td></tr>`).join("")}</tbody></table></div>` : `<div class="vazio">Aparecem aqui os assuntos com pelo menos 4 tentativas e início abaixo de ${cfg.bom}%.</div>`}</div>
    </div>

    <div class="cartao" style="margin-top:16px"><h2>Padrões de confusão entre conceitos</h2>
      <p class="sub">Cada alternativa errada do banco foi associada à distinção que ela explora. Quando erros em questões <b>diferentes</b> apontam para a mesma distinção, ela aparece aqui.</p>
      ${conf.length ? conf.map(c => { const d = B.confusoes[c.k], forte = c.n >= 3 && c.qs.size >= 2, medio = c.n >= 2; return `<div class="padrao"><div class="tit"><span>${esc(d.rotulo)}</span><span class="sel ${forte ? "erro" : medio ? "alerta" : ""}">${forte ? "Padrão recorrente" : medio ? "Indício" : "Hipótese inicial"} · ${c.n} erro${c.n === 1 ? "" : "s"} em ${c.qs.size} questão(ões)</span></div><p><b>O que revisar:</b> ${esc(d.revisar)}</p><div class="acoes"><button class="btn peq" data-conf="${c.k}">Treinar esta distinção</button><span class="mini">Questões: ${[...c.qs].join(", ")}</span></div>${forte ? "" : `<p class="mini" style="margin:8px 0 0">Poucos dados: trate como hipótese até que se repita.</p>`}</div>`; }).join("") : `<div class="vazio">Nenhum padrão identificado até agora.</div>`}</div>

    <div class="grade g2" style="margin-top:16px">
      <div class="cartao"><h2>Hipóteses sobre a causa dos erros</h2><p class="sub">Distribuição dos ${totalErros} erro(s) pela evidência disponível em cada um.</p>
        ${totalErros ? barrasH(Object.entries(C.causas).sort((a, b) => b[1] - a[1]).map(([k, n]) => ({ rot: CAUSAS[k], v: 100 * n / totalErros, txt: String(n), dica: `${n} de ${totalErros} erros` }))) + `<p class="mini" style="margin-top:10px"><b>Como é inferido:</b> resposta rápida demais para a leitura → atenção; erro em questão já acertada → memorização; alternativa marcada associada a uma distinção conceitual, a um dispositivo legal ou a competências → confusão/norma/competência; generalizações (“sempre”, “somente”) → interpretação; caso prático sem outra evidência → aplicação. São indícios, não certezas.</p>` : `<div class="vazio">Nenhum erro registrado.</div>`}</div>
      <div class="cartao"><h2>Alternativas incorretas mais marcadas</h2>
        ${C.altErr.length ? `<ul class="limpa">${C.altErr.slice(0, 8).map(x => { const q = MAPA[x.q], a = q.alternativas.find(y => y.l === x.alt) || {}; return `<li><span style="flex:1;min-width:200px"><b>${x.q}</b> · alternativa <b>${esc(x.alt.toUpperCase())}</b>${a.c && B.confusoes[a.c] ? ` <span class="sel">${esc(B.confusoes[a.c].rotulo)}</span>` : ""}<br><span class="mini">${esc(semTags(a.t).slice(0, 120))}…</span></span><span class="sel erro num">${x.n}×</span></li>`; }).join("")}</ul>` : `<div class="vazio">Nenhum erro registrado.</div>`}</div>
    </div>

    <div class="grade g2" style="margin-top:16px">
      <div class="cartao"><h2>Assuntos com mais erros</h2><h3 class="sub" style="margin:4px 0">Em quantidade</h3>${maisErros.length ? `<ul class="limpa">${maisErros.map(x => `<li><span>${esc(x.nome)}</span><span class="num"><b>${x.er}</b> erro${x.er === 1 ? "" : "s"} em ${x.n}</span></li>`).join("")}</ul>` : `<div class="vazio">Sem erros.</div>`}
        <h3 class="sub" style="margin:14px 0 4px">Em percentual (mín. 2 tentativas)</h3>${maiorPct.length ? `<ul class="limpa">${maiorPct.map(x => `<li><span>${esc(x.nome)}</span><span class="num"><b>${fPct(100 - x.pct)}</b> de erro · ${x.n} tentativas</span></li>`).join("")}</ul>` : `<div class="vazio">Dados insuficientes.</div>`}</div>
      <div class="cartao"><h2>Questões que merecem atenção</h2><h3 class="sub" style="margin:4px 0">Erradas mais de uma vez</h3>${repetidas.length ? `<ul class="limpa">${repetidas.slice(0, 6).map(o => `<li><span>${qLink(o.id)}</span><span class="sel erro num">${o.er} erros em ${o.tent.length}</span></li>`).join("")}</ul>` : `<div class="vazio">Nenhuma.</div>`}
        <h3 class="sub" style="margin:14px 0 4px">Acertou antes e errou depois</h3>${regress.length ? `<ul class="limpa">${regress.slice(0, 6).map(o => `<li><span>${qLink(o.id)}</span><span class="sel alerta">${o.tent.map(t => t.ok ? "✓" : "✕").join(" ")}</span></li>`).join("")}</ul><p class="mini">Indica fixação instável: o conteúdo foi compreendido, mas não consolidado.</p>` : `<div class="vazio">Nenhuma.</div>`}</div>
    </div>`;
  }
  LIGAR.desempenho = el => $$("[data-conf]", el).forEach(b => b.onclick = () => iniciarSessao(PONT.filter(q => q.alternativas.some(a => a.c === b.dataset.conf)).map(q => q.id), "revisao", B.confusoes[b.dataset.conf].rotulo));

  /* ───────────────────────── Dados, configurações e cobertura ───────────────────────── */
  function baixar(nome, texto, tipo) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([texto], { type: tipo })); a.download = nome; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
  function exportarJSON() { baixar("estudos-direito-historico-" + new Date().toISOString().slice(0, 10) + ".json", JSON.stringify({ app: "estudos-direito", exportadoEm: new Date().toISOString(), banco: B.versao, estado: S }, null, 2), "application/json"); }
  function exportarCSV() {
    const lin = [["data_hora", "questao", "prova", "numero", "tema", "assunto", "alternativa_marcada", "alternativa_correta", "resultado", "tempo_segundos", "modo", "sessao"]];
    for (const t of S.tentativas.slice().sort((a, b) => a.ts - b.ts)) { const q = MAPA[t.q] || {}; lin.push([new Date(t.ts).toISOString(), t.q, q.prova || "", q.numero || "", q.tema || "", q.subtema || "", t.alt, q.correta || "", t.ok ? "acerto" : "erro", t.ms ? Math.round(t.ms / 1000) : "", t.modo || "", t.sessao || ""]); }
    baixar("estudos-direito-tentativas-" + new Date().toISOString().slice(0, 10) + ".csv", "﻿" + lin.map(l => l.map(c => '"' + String(c).replace(/"/g, '""') + '"').join(";")).join("\r\n"), "text/csv;charset=utf-8");
  }
  function importar(texto) {
    let d; try { d = JSON.parse(texto); } catch (e) { throw new Error("O arquivo não é um JSON válido."); }
    const e = d && d.estado ? d.estado : d;
    if (!e || !Array.isArray(e.tentativas)) throw new Error("O arquivo não contém um histórico exportado por esta plataforma.");
    const novo = migrar(JSON.parse(JSON.stringify(e)));
    const chave = t => t.q + "|" + t.ts + "|" + t.alt, tem = new Set(S.tentativas.map(chave)); let nT = 0, nS = 0;
    for (const t of novo.tentativas) if (!tem.has(chave(t)) && /^[a-z]$/.test(String(t.alt))) { S.tentativas.push({ q: String(t.q), alt: t.alt, ok: !!t.ok, ts: +t.ts, ms: +t.ms || 0, sessao: String(t.sessao || ""), modo: String(t.modo || "") }); tem.add(chave(t)); nT++; }
    const temS = new Set(S.sessoes.map(s => s.id));
    for (const s of novo.sessoes) if (s && s.id && !temS.has(s.id)) { S.sessoes.push(s); nS++; }
    for (const [k, m] of Object.entries(novo.marcas)) if (MAPA[k] && m) { const a = S.marcas[k] || (S.marcas[k] = {}); if (m.dificil) a.dificil = true; if (m.revisar) a.revisar = true; }
    salvar(true); return { nT, nS };
  }
  function cobertura() {
    const por = s => QS.filter(q => q.status === s), comCom = PONT.filter(q => q.comentario && q.comentario.exp && q.alternativas.every(a => a.x));
    const comRef = PONT.filter(q => (q.refs || []).length), refsUsadas = [...new Set(QS.flatMap(q => q.refs || []))], refsPend = refsUsadas.filter(k => REFS[k] && !REFS[k].conferido);
    return { arquivos: B.arquivos.length, ident: QS.length, disp: PONT.length, val: por("validado").length, fund: por("fundamentado"), pend: por("pendente"), inc: por("incompleta"), comCom: comCom.length, semCom: PONT.filter(q => !comCom.includes(q)), comRef: comRef.length, semRef: PONT.filter(q => !comRef.includes(q)), refsUsadas: refsUsadas.length, refsPend, refsPendQ: QS.filter(q => (q.refsPendentes || []).length), dup: QS.filter(q => ((q.origem || {}).duplicatas || []).length || (q.similares || []).length) };
  }
  function vDados() {
    const c = S.config, k = cobertura(), g = calc().geral;
    const num = (id, rot, v, min, max) => `<label class="campo">${rot}<input type="number" id="${id}" value="${v}" min="${min}" max="${max}"></label>`;
    const li = (qs, f) => qs.length ? `<ul class="limpa">${qs.map(q => `<li><span><a href="#/q/${q.id}"><b>${q.id}</b></a> · Prova ${q.prova}, questão ${q.numero} · ${esc(q.subtema)}${f ? `<br><span class="mini">${esc(f(q))}</span>` : ""}</span></li>`).join("")}</ul>` : `<p class="sub">Nenhuma.</p>`;
    return `<div class="cab"><div><h1>Dados e configurações</h1><p>Seu histórico fica guardado <b>somente neste navegador</b> (${armazenamento}). Nada é enviado para a internet nem para o GitHub.</p></div></div>
    <div class="grade g2">
      <div class="cartao"><h2>Histórico</h2><p class="sub">${g.n} tentativa(s) em ${S.sessoes.length} sessão(ões)${S.tentativas.length ? " · desde " + fData(Math.min(...S.tentativas.map(t => t.ts))) : ""}.</p>
        <div class="acoes" style="margin-bottom:10px"><button class="btn pri" data-acao="exp-json">Exportar histórico (JSON)</button><button class="btn" data-acao="exp-csv">Exportar tentativas (CSV)</button></div>
        <div class="acoes"><label class="btn">Importar histórico (JSON)<input type="file" id="arq" accept=".json,application/json" hidden></label><button class="btn perigo" data-acao="apagar">Apagar todo o histórico</button></div>
        <p class="nota info" style="margin-top:12px">Para trocar de aparelho ou de navegador: exporte o JSON aqui e importe no outro. A importação <b>soma</b> ao que já existe, sem duplicar. Limpar os dados de navegação do navegador apaga o histórico — exporte uma cópia de vez em quando.</p></div>
      <div class="cartao"><h2>Configurações do diagnóstico</h2>
        <div class="filtros">${num("c-elevado", "Domínio elevado a partir de (%)", c.elevado, 1, 100)}${num("c-bom", "Bom desempenho a partir de (%)", c.bom, 1, 100)}${num("c-desenv", "Em desenvolvimento a partir de (%)", c.desenv, 0, 100)}${num("c-minTent", "Mínimo de tentativas para classificar", c.minTent, 1, 50)}</div>
        <h3 style="margin:14px 0 8px">Intervalos de revisão (dias)</h3>
        <div class="filtros">${num("c-intErro", "Após errar", c.intErro, 0, 365)}${num("c-intA1", "Após 1 acerto seguido", c.intA1, 0, 365)}${num("c-intA2", "Após 2 acertos seguidos", c.intA2, 0, 365)}${num("c-intA3", "Após 3 ou mais", c.intA3, 0, 365)}</div>
        <div class="acoes" style="margin-top:12px"><button class="btn pri" data-acao="salvar-cfg">Salvar configurações</button><button class="btn" data-acao="padrao-cfg">Restaurar padrão</button></div></div>
    </div>
    <div class="cartao" style="margin-top:16px"><h2>Relatório de cobertura do banco <span class="mini">· versão ${esc(B.versao)}</span></h2>
      <div class="grade kpis">
        <div class="kpi"><div class="rot">Arquivos analisados</div><div class="val num">${k.arquivos}</div></div>
        <div class="kpi"><div class="rot">Questões identificadas</div><div class="val num">${k.ident}</div></div>
        <div class="kpi"><div class="rot">Disponíveis para resolver</div><div class="val num">${k.disp}</div></div>
        <div class="kpi ok"><div class="rot">Gabarito validado</div><div class="val num">${k.val}</div><div class="det">+ ${k.fund.length} fundamentadas sem gabarito oficial</div></div>
        <div class="kpi"><div class="rot">Com comentário completo</div><div class="val num">${k.comCom}</div><div class="det">de ${k.disp}</div></div>
        <div class="kpi"><div class="rot">Com referência normativa</div><div class="val num">${k.comRef}</div><div class="det">${k.refsUsadas} dispositivos citados</div></div>
      </div>
      <h3 style="margin:18px 0 6px">Arquivos do repositório</h3>
      <div class="rolagem"><table class="tab"><thead><tr><th>Arquivo</th><th>Tipo</th><th>Conteúdo</th><th>Registros</th></tr></thead><tbody>${B.arquivos.map(a => `<tr><td><code>${esc(a.arquivo)}</code></td><td>${esc(a.tipo)}</td><td>${esc(a.conteudo)}</td><td>${esc(a.questoes)}</td></tr>`).join("")}</tbody></table></div>
      <h3 style="margin:18px 0 6px">Provas identificadas</h3>
      <div class="rolagem"><table class="tab"><thead><tr><th>Prova</th><th class="n">Questões na prova</th><th class="n">Encontradas nas fotos</th><th class="n">Resolvíveis</th><th>Observação</th></tr></thead><tbody>${Object.entries(B.fontes).map(([id, f]) => { const qs = QS.filter(q => q.prova === id); return `<tr><td><b>${id}</b> — ${esc(f.nome)}</td><td class="n">${f.questoesNaProva}</td><td class="n">${qs.length}</td><td class="n">${qs.filter(pontua).length}</td><td class="mini">${esc(f.descricao)}</td></tr>`; }).join("")}</tbody></table></div>
      <h3 style="margin:18px 0 6px">Sem gabarito oficial, com resposta fundamentada (pontuam, sinalizadas)</h3>${li(k.fund)}
      <h3 style="margin:18px 0 6px">Pendentes de validação (não pontuam)</h3>${li(k.pend, q => q.motivo)}
      <h3 style="margin:18px 0 6px">Incompletas nas fotos (não podem ser resolvidas)</h3>${li(k.inc, q => q.motivo)}
      <h3 style="margin:18px 0 6px">Questões resolvíveis sem comentário completo</h3>${li(k.semCom)}
      <h3 style="margin:18px 0 6px">Questões resolvíveis sem referência normativa</h3>${li(k.semRef)}
      <h3 style="margin:18px 0 6px">Referências pendentes de validação</h3>${k.refsPend.length || k.refsPendQ.length ? `<ul class="limpa">${k.refsPend.map(r => `<li>${esc(REFS[r].norma)} — ${esc(REFS[r].disp)}</li>`).join("")}${k.refsPendQ.map(q => `<li><span><a href="#/banco"><b>${q.id}</b></a>: ${q.refsPendentes.map(esc).join(" · ")}</span></li>`).join("")}</ul>` : `<p class="sub">Nenhuma.</p>`}
      <h3 style="margin:18px 0 6px">Duplicidades e semelhanças sinalizadas</h3>${li(k.dup, q => [((q.origem || {}).duplicatas || []).length ? "também em: " + q.origem.duplicatas.join(", ") : "", (q.similares || []).length ? "semelhante a: " + q.similares.join(", ") : ""].filter(Boolean).join(" · "))}
    </div>`;
  }
  LIGAR.dados = el => {
    const ac = {
      "exp-json": exportarJSON, "exp-csv": exportarCSV,
      apagar: () => { if (confirm("Apagar TODO o histórico de respostas deste navegador? Esta ação não pode ser desfeita. Exporte uma cópia antes, se quiser guardar.") && confirm("Confirma a exclusão definitiva do histórico?")) { const cfg = S.config; S = estadoVazio(); S.config = cfg; salvar(true); avisar("Histórico apagado."); render(); } },
      "salvar-cfg": () => { const v = {}; for (const k of Object.keys(CONFIG_PADRAO)) { const n = parseFloat($("#c-" + k, el).value); if (isNaN(n) || n < 0) return avisar("Preencha todos os campos com números válidos."); v[k] = n; } if (!(v.elevado > v.bom && v.bom > v.desenv)) return avisar("As faixas precisam ser decrescentes: elevado > bom > em desenvolvimento."); S.config = v; salvar(true); avisar("Configurações salvas."); render(); },
      "padrao-cfg": () => { S.config = Object.assign({}, CONFIG_PADRAO); salvar(true); avisar("Padrões restaurados."); render(); }
    };
    $$("[data-acao]", el).forEach(b => b.onclick = ac[b.dataset.acao]);
    $("#arq", el).onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { try { const x = importar(String(r.result)); avisar(`Importação concluída: ${x.nT} tentativa(s) e ${x.nS} sessão(ões) novas.`); render(); } catch (err) { alert("Não foi possível importar: " + err.message); } }; r.readAsText(f); };
  };

  /* ───────────────────────── Dicas flutuantes ───────────────────────── */
  const dica = $("#dica");
  function mostraDica(e) { const t = e.target.closest && e.target.closest("[data-dica]"); if (!t || !t.dataset.dica) { dica.hidden = true; return; } dica.textContent = t.dataset.dica; dica.hidden = false; const r = t.getBoundingClientRect(), w = dica.offsetWidth; dica.style.left = Math.max(6, Math.min(innerWidth - w - 6, r.left + r.width / 2 - w / 2)) + "px"; dica.style.top = Math.max(6, r.top - dica.offsetHeight - 8) + "px"; }
  document.addEventListener("mouseover", mostraDica); document.addEventListener("focusin", mostraDica); document.addEventListener("click", mostraDica);
  document.addEventListener("scroll", () => dica.hidden = true, true);

  /* ───────────────────────── Início ───────────────────────── */
  window.EST_APP = { calc, filaRevisao, cobertura, get estado() { return S; }, importar };
  carregar().then(() => { if (!location.hash) location.hash = "#/painel"; render(); });
})();
