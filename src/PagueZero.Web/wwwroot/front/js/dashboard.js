const AvisoDeConexao = {
 elemento: null,
 mostrar(texto) {
  if (!AvisoDeConexao.elemento) {
   const el = document.createElement("div");
   el.style.cssText = "position:fixed;left:50%;bottom:16px;transform:translateX(-50%);padding:10px 16px;border-radius:8px;background:#b3261e;color:#fff;font:14px sans-serif;z-index:99999";
   document.body.appendChild(el);
   AvisoDeConexao.elemento = el;
  }
  AvisoDeConexao.elemento.textContent = texto, AvisoDeConexao.elemento.hidden = !1;
 },
 ocultar() {
  AvisoDeConexao.elemento && (AvisoDeConexao.elemento.hidden = !0);
 }
}, ImportadorLocal = {
 chaves: { users: "folheto_users", notas: "folheto_notas", acessos: "folheto_acessos", relatorios: "folheto_relatorios" },
 ler(chave) {
  const bruto = localStorage.getItem(chave);
  if (null === bruto) return null;
  try {
   return JSON.parse(bruto);
  } catch (e) {
   return bruto;
  }
 },
 montarPacote() {
  const pacote = {};
  Object.entries(ImportadorLocal.chaves).forEach(([campo, chave]) => {
   const valor = ImportadorLocal.ler(chave);
   null !== valor && (pacote[campo] = valor);
  });
  return pacote;
 },
 async enviar() {
  const pacote = ImportadorLocal.montarPacote();
  if (!Object.keys(pacote).length) return;
  try {
   const resposta = await fetch("/api/importacao", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pacote)
   });
   resposta.ok && Object.values(ImportadorLocal.chaves).forEach(chave => localStorage.removeItem(chave));
  } catch (e) {
   console.warn("Falha ao importar dados locais:", e);
  }
 }
}, DataStore = {
 rotas: {
  folheto_users: "/api/users",
  folheto_notas: "/api/notas",
  folheto_acessos: "/api/acessos",
  folheto_relatorios: "/api/relatorios"
 },
 async get(key, fallback) {
  try {
   const resposta = await fetch(DataStore.rotas[key]);
   if (resposta.status === 404) return AvisoDeConexao.ocultar(), fallback;
   if (!resposta.ok) throw new Error(`Status ${resposta.status}`);
   return AvisoDeConexao.ocultar(), await resposta.json();
  } catch (e) {
   return console.warn("Falha ao ler do servidor:", e), AvisoDeConexao.mostrar("Sem conexão com o servidor."), fallback;
  }
 },
 async set(key, value) {
  try {
   const resposta = await fetch(DataStore.rotas[key], {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(value)
   });
   return resposta.ok ? AvisoDeConexao.ocultar() : AvisoDeConexao.mostrar("Não foi possível salvar no servidor."), resposta.ok;
  } catch (e) {
   return console.warn("Falha ao salvar no servidor:", e), AvisoDeConexao.mostrar("Sem conexão: alterações não salvas."), !1;
  }
 }
}, NOTES_KEY = "folheto_notas", USERS_KEY = "folheto_users", SESSION_KEY = "folheto_session", EDIT_ZOOM_OPTIONS = [ .9, 1, 1.15, 1.3, 1.5 ], EDIT_MENU_POS = [ "esquerda", "direita", "topo", "rodape" ], EDIT_MENU_SIZE = [ "expanded", "rail" ], EDIT_MENU_SIZE_L = [ "padrao", "expanded", "rail" ], EDIT_ACCENT_LEGACY = {
 azul: "#1266E0",
 verde: "#1C9346",
 amarelo: "#D9A404",
 laranja: "#E8710A",
 vermelho: "#D93025",
 rosa: "#E0368C",
 roxo: "#7B3FE4",
 marrom: "#8B5E34",
 cinza: "#6B7280"
}, EDIT_ACCENT_DARK_BY_BASE = {
 "#1266E0": "#0B4FB0",
 "#1C9346": "#147136",
 "#1E9E4B": "#147136",
 "#D9A404": "#A87F03",
 "#E8710A": "#B85809",
 "#D93025": "#A82720",
 "#E0368C": "#B02870",
 "#7B3FE4": "#5D2EB3",
 "#8B5E34": "#6B4726",
 "#6B7280": "#4B5563"
}, EDIT_ACCENT_DEFAULT = "#1C9346";

function isAccentValue(v) {
 return "mono" === v || /^#[0-9a-f]{6}$/i.test(v || "");
}

function darkenHex(hex) {
 const f = i => Math.max(0, Math.round(.78 * parseInt(hex.substr(i, 2), 16))).toString(16).padStart(2, "0");
 return ("#" + f(1) + f(3) + f(5)).toUpperCase();
}

function inkForAccent(hex) {
 const c = i => {
  const v = parseInt(hex.substr(i, 2), 16) / 255;
  return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4);
 }, L = void 0;
 return .2126 * c(1) + .7152 * c(3) + .0722 * c(5) > .5 ? "#16181C" : "#FFFFFF";
}

function hexParaRgb(hex) {
 const h = hex.replace("#", ""), r = void 0, g = void 0, b = void 0;
 return parseInt(h.substring(0, 2), 16) + ", " + parseInt(h.substring(2, 4), 16) + ", " + parseInt(h.substring(4, 6), 16);
}

let notesState = "", usersState = null, sessionState = null, lastMenuSection = "insights", previewMode = !1, currentSection = "insights";

function confirmarExclusao(texto) {
 return window.confirm(texto + "\n\nEssa ação não pode ser desfeita.");
}

function makeDismissable(overlay, close) {
 function onKey(e) {
  "Escape" === e.key && close();
 }
 return overlay.addEventListener("click", e => {
  e.target === overlay && close();
 }), document.addEventListener("keydown", onKey), () => document.removeEventListener("keydown", onKey);
}

const epNotesInput = document.getElementById("ep-notes"), epNotesFull = document.getElementById("ep-notes-full"), notasBoxEl = document.getElementById("notas-box"), epSearchInput = document.getElementById("ep-search-input"), epSearchCount = document.getElementById("ep-search-count"), ajustesShell = document.getElementById("ajustes-shell"), loginToggle = document.getElementById("login-toggle"), editPanel = document.getElementById("edit-panel"), epMenuItems = Array.from(document.querySelectorAll(".ep-menu-item")), epMiniBar = document.getElementById("ep-mini-bar"), epMiniSearchBtn = document.getElementById("ep-mini-search-btn"), epMiniSearchInput = document.getElementById("ep-mini-search-input"), epMiniSearchClose = document.getElementById("ep-mini-search-close"), epMiniCount = document.getElementById("ep-mini-count"), epFullscreen = document.getElementById("ep-fullscreen"), menuFab = document.getElementById("menu-fab"), epFsSections = Array.from(document.querySelectorAll(".ep-fs-section")), epFsInner = document.querySelector(".ep-fs-inner");

let insRange = "7d";

function nomeDoSistema() {
 return "Pague Zero";
}

function choiceButton(label, active, onClick) {
 const btn = document.createElement("button");
 return btn.type = "button", btn.className = "dp-choice" + (active ? " active" : ""), 
 btn.textContent = label, btn.addEventListener("click", onClick), btn;
}

const ACCESS_KEY = "folheto_acessos", INSIGHTS_RANGES = [ [ "24h", "24 horas" ], [ "7d", "7 dias" ], [ "mes", "1 mês" ], [ "ano", "1 ano" ] ], INSIGHTS_RANGE_DEFAULT = "7d";

let accessState = null;

const insRangeRow = document.getElementById("ins-range-row"), insDefaultRow = document.getElementById("ins-default-row"), insChart = document.getElementById("ins-chart"), insCardsEl = document.getElementById("ins-cards"), ins24hEl = document.getElementById("ins-24h"), ins7dEl = document.getElementById("ins-7d"), ins1mEl = document.getElementById("ins-1m"), ins1aEl = document.getElementById("ins-1a"), insShareBtn = document.getElementById("ins-share");

function updateInsightsCols() {
 if (!insCardsEl) return;
 const largura = insCardsEl.getBoundingClientRect().width;
 if (!largura) return;
 const MIN_CARD = 180, GAP = 12, cabem = Math.floor((largura + 12) / 192), cols = cabem >= 4 ? 4 : cabem >= 2 ? 2 : 1;
 insCardsEl.style.setProperty("--ins-cols", cols);
}

async function saveAccessState() {
 await DataStore.set(ACCESS_KEY, accessState);
}

async function loadAccessState() {
 accessState = await DataStore.get(ACCESS_KEY, []), Array.isArray(accessState) || (accessState = []);
}

async function registerAccess() {
 const now = Date.now(), limite = now - 63936e6;
 accessState = accessState.filter(t => "number" == typeof t && t > limite), accessState.push(now), 
 await saveAccessState();
}

function syncGearCap() {
 const box = epFullscreen.querySelector(".ep-fs-section.active .cab-config-empty");
 if (!box) return;
 if (document.body.classList.contains("fs-portrait")) return void (box.style.maxHeight = "");
 const cs = getComputedStyle(epFullscreen), zoom = parseFloat(getComputedStyle(epFsInner).zoom) || 1, topo = box.getBoundingClientRect().top - epFullscreen.getBoundingClientRect().top - epFullscreen.clientTop + epFullscreen.scrollTop, cap = epFullscreen.clientHeight - (parseFloat(cs.paddingBottom) || 0) - topo;
 box.style.maxHeight = Math.max(0, Math.floor(cap / zoom)) + "px";
}

let gearCapRaf = 0;

function syncCabRodHeights() {
 const painel = ajustesShell && ajustesShell.querySelector(".ep-settings-panels");
 painel && (painel.style.minHeight = ""), cancelAnimationFrame(gearCapRaf), gearCapRaf = requestAnimationFrame(syncGearCap);
}

const epTopbarAvatar = document.getElementById("ep-topbar-avatar"), epTopbarUsername = document.getElementById("ep-topbar-username"), epTopbarRole = document.getElementById("ep-topbar-role"), epTopbarLogout = document.getElementById("ep-topbar-logout"), editThemeLightBtn = document.getElementById("edit-theme-light-btn"), editThemeDarkBtn = document.getElementById("edit-theme-dark-btn"), editThemeGlassBtn = document.getElementById("edit-theme-glass-btn"), editZoomRow = document.getElementById("edit-zoom-row"), editMenuPosRow = document.getElementById("edit-menupos-row"), editMenuSizeRow = document.getElementById("edit-menusize-row"), editMenuPosRowL = document.getElementById("edit-menupos-row-l"), editMenuSizeRowL = document.getElementById("edit-menusize-row-l"), menuPosWrapL = document.getElementById("menupos-wrap-l"), menuAutoWrapL = document.getElementById("menuauto-wrap-l"), editMenuAutoMinBtnL = document.getElementById("edit-menuautomin-btn-l"), editAccentInput = document.getElementById("edit-accent-input"), editAccentBox = document.getElementById("edit-accent-box"), editAccentMono = document.getElementById("edit-accent-mono"), menuPosWrap = document.getElementById("menupos-wrap"), menuAutoWrap = document.getElementById("menuauto-wrap"), editMenuAutoMinBtn = document.getElementById("edit-menuautomin-btn"), settingsNavItems = Array.from(document.querySelectorAll(".ep-settings-nav-item")), settingsPanels = Array.from(document.querySelectorAll(".ep-settings-panel")), profileView = document.getElementById("profile-view"), profileViewAvatar = document.getElementById("profile-view-avatar"), profileViewName = document.getElementById("profile-view-name"), profileViewUsername = document.getElementById("profile-view-username"), profileEditBtn = document.getElementById("profile-edit-btn"), profileEditForm = document.getElementById("profile-edit-form"), profileCancelBtn = document.getElementById("profile-cancel-btn"), profileNameInput = document.getElementById("profile-name-input"), profileUsernameInput = document.getElementById("profile-username-input"), profilePasswordInput = document.getElementById("profile-password-input"), profileCurrentPasswordInput = document.getElementById("profile-current-password-input"), profileError = document.getElementById("profile-error"), profileSuccess = document.getElementById("profile-success"), profileSaveBtn = document.getElementById("profile-save-btn"), profilePhotoPreview = document.getElementById("profile-photo-preview"), profilePhotoBtn = document.getElementById("profile-photo-btn"), profilePhotoRemove = document.getElementById("profile-photo-remove"), profilePhotoInput = document.getElementById("profile-photo-input");

function updatePortraitMode() {
 const W = window.innerWidth, H = window.innerHeight, eraRetrato = document.body.classList.contains("portrait-mode");
 document.body.classList.toggle("portrait-mode", H >= W), updateFsFit(), eraRetrato !== H >= W ? applyMenuPrefs() : updateMenuSizeScope();
}

const FS_MIN_W = 760, FS_MAX_W = 1400;

function updateFsFit() {
 const root = document.documentElement;
 if (!epFullscreen) return;
 const cs = getComputedStyle(epFullscreen), largDisp = epFullscreen.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0), altDisp = epFullscreen.clientHeight - (parseFloat(cs.paddingTop) || 0) - (parseFloat(cs.paddingBottom) || 0);
 if (largDisp <= 0 || altDisp <= 0) return;
 const eraRetrato = document.body.classList.contains("fs-portrait"), retrato = altDisp > largDisp;
 if (eraRetrato !== retrato) {
  document.body.classList.toggle("fs-portrait", retrato);
  requestAnimationFrame(() => {
   updateInsightsCols(), syncCabRodHeights();
  });
 }
 if (retrato) {
  root.style.setProperty("--fs-fit", "1"), root.style.removeProperty("--fs-w");
  return;
 }
 const esc = parseFloat(getComputedStyle(root).getPropertyValue("--ep-scale")) || 1, largLogica = Math.min(FS_MAX_W, Math.max(FS_MIN_W, largDisp / esc)), fit = Math.min(1, (largDisp - 1) / (largLogica * esc));
 root.style.setProperty("--fs-w", largLogica + "px"), root.style.setProperty("--fs-fit", String(fit));
}

function onResize() {
 updateFsFit(), updateInsightsCols(), updatePortraitMode(), syncCabRodHeights();
}

async function saveNotesState() {
 await DataStore.set(NOTES_KEY, notesState);
}

async function loadNotesState() {
 notesState = await DataStore.get(NOTES_KEY, ""), "string" != typeof notesState && (notesState = "");
}

async function saveUsersState() {
 return usersState.forEach(auditGarantirUid), auditNotificar("users"), await DataStore.set(USERS_KEY, usersState);
}

async function loadUsersState() {
 usersState = await DataStore.get(USERS_KEY, []), Array.isArray(usersState) || (usersState = []);
}

async function chamarAuth(rota, corpo) {
 try {
  const resposta = await fetch(`/api/auth/${rota}`, {
   method: "POST",
   headers: { "Content-Type": "application/json" },
   body: JSON.stringify(corpo)
  });
  const dados = await resposta.json().catch(() => ({}));
  return { ok: resposta.ok, dados };
 } catch (e) {
  return { ok: !1, dados: {} };
 }
}

async function confirmarSenhaAtual(senha) {
 return (await chamarAuth("confirmar-senha", { password: senha })).ok;
}

async function saveSessionState() {
 sessionState || await chamarAuth("logout", {});
}

async function loadSessionState() {
 try {
  const resposta = await fetch("/api/auth/sessao");
  sessionState = resposta.ok ? await resposta.json() : null;
 } catch (e) {
  sessionState = null;
 }
}

"undefined" != typeof ResizeObserver && epFullscreen && new ResizeObserver(updateFsFit).observe(epFullscreen);

const AUDIT_KEY = "folheto_relatorios", AUDIT_ESPERA_MS = 1500, AUDIT_LOCAIS = [ [ "ajustes", "Ajustes" ], [ "relatorios", "Relatórios" ], [ "insights", "Insights" ] ], AUDIT_ROT_LOCAL = {};

AUDIT_LOCAIS.forEach(([k, r]) => {
 AUDIT_ROT_LOCAL[k] = r;
});

let auditState = [], auditFalhou = !1, auditPronto = !1, auditUidAtor = null;

const auditSnaps = {}, auditPend = {}, auditTimers = {};

function auditNovoUid() {
 return "u" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function auditGarantirUid(u) {
 u && !u.uid && (u.uid = auditNovoUid());
}

function auditHash(s) {
 let h = 2166136261;
 for (let i = 0; i < s.length; i++) h ^= s.charCodeAt(i), h = Math.imul(h, 16777619);
 return (h >>> 0).toString(36);
}

function auditCompacto(v) {
 if ("string" == typeof v) return v.length > 300 ? "#h" + v.length + ":" + auditHash(v) : v;
 if (Array.isArray(v)) return v.map(auditCompacto);
 if (v && "object" == typeof v) {
  const o = {};
  return Object.keys(v).forEach(k => {
   o[k] = auditCompacto(v[k]);
  }), o;
 }
 return v;
}

function auditEhToken(v) {
 return "string" == typeof v && /^#(h\d+:|p:)/.test(v);
}

function auditNorm(v) {
 return null == v || "" === v ? null : v;
}

function auditCurto(v, max) {
 const s = String(v), m = max || 40;
 return s.length > m ? s.slice(0, m) + "…" : s;
}

function auditFmt(v, mapa, max) {
 return null === (v = auditNorm(v)) ? "vazio" : "boolean" == typeof v ? v ? "ligado" : "desligado" : mapa && Object.prototype.hasOwnProperty.call(mapa, String(v)) ? mapa[String(v)] : "number" == typeof v ? String(v) : '"' + auditCurto(v, max) + '"';
}

function auditCampos(a, b, rot, semValor, mapas, ignorarResto) {
 a = a || {}, b = b || {};
 const chaves = Object.keys(rot);
 ignorarResto || new Set(Object.keys(a).concat(Object.keys(b))).forEach(k => {
  k in rot || chaves.push(k);
 });
 const partes = [];
 return chaves.forEach(k => {
  const va = auditNorm(a[k]), vb = auditNorm(b[k]);
  if (JSON.stringify(va) === JSON.stringify(vb)) return;
  const nome = rot[k] || k, objeto = va && "object" == typeof va || vb && "object" == typeof vb;
  semValor && semValor.has(k) || objeto || auditEhToken(va) || auditEhToken(vb) ? partes.push(nome) : partes.push(nome + ": " + auditFmt(va, mapas && mapas[k]) + " → " + auditFmt(vb, mapas && mapas[k]));
 }), partes;
}

const AUDIT_ROT_PERFIL = {
 nome: "nome",
 username: "usuário",
 password: "senha",
 foto: "foto de perfil",
 role: "função"
}, AUDIT_ROT_PREF = {
 editTheme: "tema do editor",
 editGlass: "translúcido",
 editZoom: "tamanho da interface",
 editAccent: "cor do editor",
 editAccentHex: "cor personalizada do editor",
 menuPos: "posição do menu (retrato)",
 menuPosL: "posição do menu (paisagem)",
 menuSize: "tamanho do menu (retrato)",
 menuSizeL: "tamanho do menu (paisagem)",
 menuAutoMin: "minimizar ao clicar fora (retrato)",
 menuAutoMinL: "minimizar ao clicar fora (paisagem)",
 insightsRange: "período padrão do gráfico"
};

function auditSnapUsers() {
 const m = {}, ordem = [];
 return (Array.isArray(usersState) ? usersState : []).forEach(u => {
  if (!u.uid) return;
  ordem.push(u.uid);
  const campos = {};
  Object.keys(AUDIT_ROT_PERFIL).forEach(k => {
   campos[k] = "password" === k ? "#p:" + auditHash(String(u.password || "")) : auditCompacto(u[k]);
  }), Object.keys(AUDIT_ROT_PREF).forEach(k => {
   campos[k] = auditCompacto(u[k]);
  }), m[u.uid] = campos;
 }), {
  m: m,
  ordem: ordem
 };
}

function auditSnap(chave) {
 return "users" === chave ? auditSnapUsers() : null;
}

function auditDiffUsers(a, b, ator) {
 const out = [], mapaRole = {
  role: {
   admin: "Administrador",
   master: "Admin mestre"
  }
 }, nomeU = c => '"' + auditCurto(c.nome || c.username, 40) + '" (@' + auditCurto(c.username, 30) + ")";
 return b.ordem.forEach(uid => {
  a.m[uid] || out.push({
   tipo: "perfil",
   local: "ajustes",
   sub: "Contas",
   acao: "Criou a conta " + nomeU(b.m[uid]) + " — função: " + auditFmt(b.m[uid].role, mapaRole.role)
  });
 }), a.ordem.forEach(uid => {
  b.m[uid] || out.push({
   tipo: "perfil",
   local: "ajustes",
   sub: "Contas",
   acao: "Excluiu a conta " + nomeU(a.m[uid])
  });
 }), b.ordem.forEach(uid => {
  if (!a.m[uid]) return;
  const propria = uid === ator.uid, ident = auditCampos(a.m[uid], b.m[uid], AUDIT_ROT_PERFIL, new Set([ "foto", "password" ]), mapaRole, !0);
  ident.length && out.push({
   tipo: "perfil",
   local: "ajustes",
   sub: propria ? "Perfil" : "Contas",
   acao: (propria ? "Editou o próprio perfil" : "Editou a conta " + nomeU(b.m[uid])) + " — " + ident.join("; ")
  });
  const prefs = auditCampos(a.m[uid], b.m[uid], AUDIT_ROT_PREF, null, {
   editTheme: {
    light: "claro",
    dark: "escuro",
    glass: "translúcido"
   }
  }, !0);
  if (prefs.length) {
   const soPeriodo = 1 === prefs.length && 0 === prefs[0].indexOf(AUDIT_ROT_PREF.insightsRange);
   out.push({
    tipo: "sistema",
    local: "ajustes",
    sub: soPeriodo ? "Insights" : "Aparência",
    acao: "Alterou as preferências do editor" + (propria ? "" : " de " + nomeU(b.m[uid])) + " — " + prefs.join("; ")
   });
  }
 }), out;
}

function auditDiff(chave, a, b, ator) {
 return "users" === chave ? auditDiffUsers(a, b, ator) : [];
}

function auditAtor() {
 if (!sessionState || !Array.isArray(usersState)) return null;
 let u = usersState.find(x => x.username === sessionState.username);
 return !u && auditUidAtor && (u = usersState.find(x => x.uid === auditUidAtor)), 
 u ? (auditGarantirUid(u), auditUidAtor = u.uid, {
  uid: u.uid,
  nome: u.nome || u.username,
  user: u.username
 }) : null;
}

function auditTrocarSessao() {
 auditFlushTudo(), auditUidAtor = null;
}

function auditNotificar(chave) {
 if (!auditPronto) return;
 const ator = auditAtor();
 if (!ator) return;
 let p = auditPend[chave];
 p && p.ator.uid !== ator.uid && (auditFlush(chave), p = null), auditPend[chave] = {
  ator: p ? p.ator : ator,
  t: Date.now()
 }, clearTimeout(auditTimers[chave]), auditTimers[chave] = setTimeout(() => auditFlush(chave), AUDIT_ESPERA_MS);
}

function auditFlush(chave) {
 clearTimeout(auditTimers[chave]);
 const p = auditPend[chave];
 if (!p) return;
 delete auditPend[chave];
 let itens = [];
 try {
  const atual = auditSnap(chave), antes = auditSnaps[chave];
  auditSnaps[chave] = atual, antes && (itens = auditDiff(chave, antes, atual, p.ator));
 } catch (e) {
  return void console.warn("Relatórios: falha ao comparar", chave, e);
 }
 itens.length && (itens.forEach(it => {
  auditState.push({
   t: p.t,
   u: p.ator.uid,
   n: p.ator.nome,
   s: p.ator.user,
   k: it.tipo || "sistema",
   l: it.local,
   d: it.sub || "",
   a: it.acao
  });
 }), auditGravar(), "relatorios" === currentSection && renderRelatorios());
}

function auditFlushTudo() {
 Object.keys(auditPend).forEach(auditFlush);
}

async function auditGravar() {
 auditFalhou = !await DataStore.set(AUDIT_KEY, auditState), relAvisoEl && (relAvisoEl.hidden = !auditFalhou);
}

async function auditInit() {
 auditState = await DataStore.get(AUDIT_KEY, []), Array.isArray(auditState) || (auditState = []), 
 [ "users" ].forEach(k => {
  auditSnaps[k] = auditSnap(k);
 }), auditPronto = !0;
}

document.addEventListener("visibilitychange", () => {
 "hidden" === document.visibilityState && auditFlushTudo();
}), window.addEventListener("pagehide", auditFlushTudo), window.addEventListener("beforeunload", auditFlushTudo);

const relFiltersEl = document.getElementById("rel-filters"), relTodosBtn = document.getElementById("rel-todos"), relLocaisEl = document.getElementById("rel-locais"), relTbody = document.getElementById("rel-tbody"), relCountEl = document.getElementById("rel-count"), relMaisBtn = document.getElementById("rel-mais"), relAvisoEl = document.getElementById("rel-aviso"), relTableScrollEl = document.getElementById("rel-table-scroll"), relFiltro = {
 locais: new Set,
 data: ""
}, REL_PASSO = 100;

let relLimite = 100;

function relEhMestre() {
 return !!sessionState && "master" === sessionState.role;
}

function relDataTxt(ms) {
 const d = new Date(ms), p = n => String(n).padStart(2, "0");
 return p(d.getDate()) + "/" + p(d.getMonth() + 1) + "/" + d.getFullYear() + " " + p(d.getHours()) + ":" + p(d.getMinutes()) + ":" + p(d.getSeconds());
}

function relCriaItem(grupo, chave, texto, extra) {
 const b = document.createElement("button");
 b.type = "button", b.className = "rel-item", b.dataset.relGrupo = grupo, b.dataset.relChave = chave;
 const box = document.createElement("span");
 box.className = "rel-box", box.setAttribute("aria-hidden", "true");
 const t = document.createElement("span");
 if (t.className = "rel-item-txt", t.textContent = texto, extra) {
  const s = document.createElement("small");
  s.textContent = " " + extra, t.appendChild(s);
 }
 return b.appendChild(box), b.appendChild(t), b;
}

function relMontaListas() {
 relLocaisEl.textContent = "", AUDIT_LOCAIS.forEach(([k, r]) => relLocaisEl.appendChild(relCriaItem("locais", k, r)));
}

function relSincroniza() {
 relFiltersEl.querySelectorAll("[data-rel-grupo]").forEach(b => {
  const on = relFiltro[b.dataset.relGrupo].has(b.dataset.relChave);
  b.classList.toggle("active", on), b.setAttribute("aria-pressed", String(on));
 });
 const nenhum = !relFiltro.locais.size && !relFiltro.data;
 relDataInput && (relDataInput.value = relFiltro.data), relTodosBtn.classList.toggle("active", nenhum), 
 relTodosBtn.setAttribute("aria-pressed", String(nenhum));
}

function relDiaChave(ms) {
 const d = new Date(ms), p = n => String(n).padStart(2, "0");
 return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
}

const relDataInput = document.getElementById("rel-data");

function relLinhas() {
 const mestre = relEhMestre(), f = relFiltro, linhas = [];
 return auditState.forEach((e, i) => {
  e && ("perfil" !== e.k || mestre) && (f.locais.size && !f.locais.has(e.l) || f.data && relDiaChave(e.t) !== f.data || linhas.push({
   e: e,
   i: i
  }));
 }), linhas.sort((x, y) => y.e.t - x.e.t || y.i - x.i), linhas;
}

function relCelula(tr, classe) {
 const td = document.createElement("td");
 return classe && (td.className = classe), tr.appendChild(td), td;
}

function relDesenha() {
 const linhas = relLinhas(), vazio = !linhas.length;
 if (relTbody.textContent = "", vazio) {
  const mestre = relEhMestre(), visiveis = auditState.filter(e => e && ("perfil" !== e.k || mestre)).length;
  relCountEl.textContent = visiveis ? "Nenhum registro com esses filtros." : "Ainda não há registros. As ações feitas no sistema aparecem aqui.";
 } else {
  relCountEl.textContent = linhas.length + (1 === linhas.length ? " registro" : " registros");
  const frag = document.createDocumentFragment();
  linhas.slice(0, relLimite).forEach(({e: e}) => {
   const tr = document.createElement("tr");
   relCelula(tr, "rel-data").textContent = relDataTxt(e.t);
   const tdU = relCelula(tr);
   if (tdU.textContent = e.n || e.s || "—", e.s) {
    const s = document.createElement("small");
    s.textContent = "@" + e.s, tdU.appendChild(s);
   }
   const tdA = relCelula(tr, "rel-acao");
   if (tdA.textContent = e.a, "perfil" === e.k) {
    const tag = document.createElement("span");
    tag.className = "rel-tag", tag.textContent = "Perfil", tdA.appendChild(tag);
   }
   relCelula(tr, "rel-local").textContent = (AUDIT_ROT_LOCAL[e.l] || e.l) + (e.d ? " › " + e.d : ""), 
   frag.appendChild(tr);
  }), relTbody.appendChild(frag);
 }
 relTableScrollEl && (relTableScrollEl.hidden = !1), syncCabRodHeights(), relMaisBtn.hidden = linhas.length <= relLimite, 
 relAvisoEl && (relAvisoEl.hidden = !auditFalhou);
}

function renderRelatorios() {
 relTbody && (relMontaListas(), relSincroniza(), relDesenha());
}

function openLoginModal() {
 const overlay = document.createElement("div");
 overlay.className = "modal-overlay";
 const box = document.createElement("div");
 function close() {
  cleanupDismiss(), overlay.remove();
 }
 box.className = "modal-box", overlay.appendChild(box);
 const cleanupDismiss = makeDismissable(overlay, close), closeX = document.createElement("button");
 closeX.className = "modal-close", closeX.type = "button", closeX.textContent = "✕", 
 closeX.setAttribute("aria-label", "Fechar"), closeX.addEventListener("click", close), 
 box.appendChild(closeX);
 const h3 = document.createElement("h3");
 h3.textContent = "Entrar", box.appendChild(h3);
 const userLabel = document.createElement("label");
 userLabel.className = "inline", userLabel.style.marginTop = "0", userLabel.textContent = "Usuário", 
 box.appendChild(userLabel);
 const userInput = document.createElement("input");
 userInput.type = "text", userInput.className = "dp-text-input", userInput.autocomplete = "username", 
 box.appendChild(userInput);
 const passLabel = document.createElement("label");
 passLabel.className = "inline", passLabel.textContent = "Senha", box.appendChild(passLabel);
 const passInput = document.createElement("input");
 passInput.type = "password", passInput.className = "dp-text-input", passInput.autocomplete = "current-password", 
 box.appendChild(passInput);
 const errorMsg = document.createElement("p");
 errorMsg.className = "login-error", errorMsg.textContent = "Usuário ou senha incorretos.", 
 box.appendChild(errorMsg);
 const hint = document.createElement("p");
 hint.className = "login-hint", hint.textContent = "", 
 box.appendChild(hint);
 const nomeLabel = document.createElement("label");
 nomeLabel.className = "inline", nomeLabel.textContent = "Nome", nomeLabel.hidden = !0;
 const nomeInput = document.createElement("input");
 nomeInput.type = "text", nomeInput.className = "dp-text-input", nomeInput.autocomplete = "name", 
 nomeInput.hidden = !0;
 const confLabel = document.createElement("label");
 confLabel.className = "inline", confLabel.textContent = "Confirmar senha", confLabel.hidden = !0;
 const confInput = document.createElement("input");
 confInput.type = "password", confInput.className = "dp-text-input", confInput.autocomplete = "new-password", 
 confInput.hidden = !0, box.insertBefore(nomeLabel, userLabel), box.insertBefore(nomeInput, userLabel), 
 box.insertBefore(confLabel, errorMsg), box.insertBefore(confInput, errorMsg);
 const actions = document.createElement("div");
 actions.className = "modal-actions";
 const enterBtn = document.createElement("button");
 enterBtn.className = "btn-primary", enterBtn.type = "button", enterBtn.textContent = "Entrar";
 const cancelBtn = document.createElement("button");
 cancelBtn.className = "btn-secondary", cancelBtn.type = "button", cancelBtn.textContent = "Cancelar", 
 cancelBtn.addEventListener("click", close);
 let criando = !1;
 const modoBtn = document.createElement("button");
 function setModo(criar) {
  criando = criar, h3.textContent = criar ? "Criar conta" : "Entrar", enterBtn.textContent = criar ? "Criar conta" : "Entrar", 
  modoBtn.textContent = criar ? "Já tenho conta" : "Criar conta", nomeLabel.hidden = nomeInput.hidden = confLabel.hidden = confInput.hidden = !criar, 
  passInput.autocomplete = criar ? "new-password" : "current-password", errorMsg.classList.remove("visible"), 
  hint.hidden = !0, (criar ? nomeInput : userInput).focus();
 }
 async function tryCreate() {
  const nome = nomeInput.value.trim(), u = userInput.value.trim(), p = passInput.value;
  const erro = !u || !p ? "Preencha usuário e senha." : p !== confInput.value ? "As senhas não conferem." : "";
  if (erro) return errorMsg.textContent = erro, void errorMsg.classList.add("visible");
  const resposta = await chamarAuth("registrar", { nome, username: u, password: p });
  if (!resposta.ok) return errorMsg.textContent = resposta.dados.erro || "Não foi possível criar a conta.", 
  void errorMsg.classList.add("visible");
  auditTrocarSessao(), close(), location.reload();
 }
 async function tryLogin() {
  if (criando) return tryCreate();
  errorMsg.textContent = "Usuário ou senha incorretos.";
  const resposta = await chamarAuth("login", { username: userInput.value.trim(), password: passInput.value });
  if (!resposta.ok) return void errorMsg.classList.add("visible");
  await ImportadorLocal.enviar(), auditTrocarSessao(), close(), location.reload();
 }
 modoBtn.type = "button", modoBtn.className = "btn-secondary", modoBtn.style.marginTop = "12px", 
 enterBtn.addEventListener("click", tryLogin), passInput.addEventListener("keydown", e => {
  "Enter" === e.key && tryLogin();
 }), confInput.addEventListener("keydown", e => {
  "Enter" === e.key && tryLogin();
 }), modoBtn.addEventListener("click", () => setModo(!criando)), actions.appendChild(enterBtn), 
 actions.appendChild(cancelBtn), box.appendChild(actions), box.appendChild(modoBtn), 
 document.body.appendChild(overlay), setModo(!1);
}

function applyEditPermissions() {
 document.body.classList.toggle("can-edit", !!sessionState && !previewMode);
}

function setPreviewMode(on) {
 previewMode = on, document.body.classList.toggle("preview-mode", previewMode), applyEditPermissions();
}

relDataInput && (relDataInput.addEventListener("click", () => {
 if (relDataInput.showPicker) try {
  relDataInput.showPicker();
 } catch (err) {}
}), relDataInput.addEventListener("change", () => {
 relFiltro.data = relDataInput.value, relLimite = 100, relSincroniza(), relDesenha();
})), relFiltersEl.addEventListener("click", e => {
 const b = e.target.closest("button");
 if (b) {
  if (b === relTodosBtn) relFiltro.locais.clear(), relFiltro.data = ""; else {
   if (!b.dataset.relGrupo) return;
   {
    const conj = relFiltro[b.dataset.relGrupo], chave = b.dataset.relChave;
    conj.has(chave) ? conj.delete(chave) : conj.add(chave);
   }
  }
  relLimite = 100, relSincroniza(), relDesenha();
 }
}), relMaisBtn.addEventListener("click", () => {
 relLimite += 100, relDesenha();
});

let notasVoltarPara = "ajustes";

function selectSection(name) {
 "contas" !== name || sessionState && "master" === sessionState.role || (name = "ajustes"), 
 "notas" === name && "notas" !== currentSection && "preview" !== currentSection && (notasVoltarPara = currentSection), 
 resetSearch(), currentSection = name, "preview" !== name && (lastMenuSection = name), 
 epMenuItems.forEach(btn => btn.classList.toggle("active", btn.dataset.section === name)), 
 document.body.classList.toggle("ep-notas-aberta", "notas" === name);
 const _nt = document.getElementById("ep-notes");
 _nt && (_nt.inert = "notas" === name);
 const _nx = document.getElementById("ep-notes-expand");
 if (_nx && (_nx.setAttribute("aria-label", "notas" === name ? "Minimizar notas" : "Ampliar notas em tela cheia"), 
 _nx.title = "notas" === name ? "Minimizar notas" : "Ampliar notas"), "preview" === name) return epFullscreen.classList.add("hidden"), 
 void setPreviewMode(!0);
 setPreviewMode(!1), epFullscreen.classList.remove("hidden"), epFsSections.forEach(sec => sec.classList.toggle("active", sec.dataset.section === name)), 
 "relatorios" === name && (auditFlushTudo(), renderRelatorios(), syncCabRodHeights()), 
 "insights" === name && renderInsights(), "notas" === name && (epNotesFull && (epNotesFull.value = notesState), 
 notasAtualizarVazio()), "ajustes" === name && (garantirGuiaAjustes(), syncCabRodHeights());
}

function garantirGuiaAjustes() {
 if (settingsPanels.some(pn => pn.classList.contains("active"))) return;
 const primeira = settingsNavItems[0];
 primeira && selectSettingsPanel(primeira.dataset.settingsPanel);
}

if (menuFab && menuFab.addEventListener("click", () => selectSection(lastMenuSection || "ajustes")), 
window.ResizeObserver) {
 const gearRO = new ResizeObserver(() => syncCabRodHeights());
 gearRO.observe(epFullscreen), gearRO.observe(epFsInner);
}

function selectSettingsPanel(name) {
 settingsNavItems.forEach(btn => btn.classList.toggle("active", btn.dataset.settingsPanel === name)), 
 settingsPanels.forEach(panel => panel.classList.toggle("active", panel.dataset.settingsPanel === name)), 
 syncCabRodHeights();
}

settingsNavItems.forEach(btn => {
 btn.addEventListener("click", () => {
  selectSettingsPanel(btn.dataset.settingsPanel), "panel-perfil" === btn.dataset.settingsPanel && !document.body.classList.contains("fs-portrait") && profileEditForm.hidden && profileEditBtn.click();
 });
});

let menuSize = "expanded", menuForcedRail = !1;

function setMenuSize(size) {
 menuSize = size, document.body.classList.toggle("ep-menu-expanded", "expanded" === size), 
 document.body.classList.toggle("ep-menu-mini", "mini" === size), "mini" !== size && epMiniBar && (epMiniBar.classList.remove("searching"), 
 epMiniSearchBtn && epMiniSearchBtn.setAttribute("aria-expanded", "false")), schedulePositionMiniBar();
}

function positionMiniBar() {
 if (!epMiniBar || !editPanel) return;
 epMiniBar.style.left = "", epMiniBar.style.right = "", epMiniBar.style.top = "", 
 epMiniBar.style.bottom = "";
 const cls = document.body.classList, segue = void 0;
 if (!cls.contains("ep-msize-on") || !cls.contains("logged-in") || cls.contains("preview-mode") || cls.contains("ep-menu-expanded") || cls.contains("ep-menu-mini") || epMiniBar.classList.contains("searching")) return;
 const gap = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sidebar-gap")) || 12, painel = editPanel.getBoundingClientRect();
 if (0 === painel.width && 0 === painel.height) return;
 const mini = epMiniBar.getBoundingClientRect();
 (cls.contains("ep-pos-top") || cls.contains("ep-pos-bottom")) && (epMiniBar.style.bottom = "auto", 
 epMiniBar.style.top = painel.top + painel.height / 2 - mini.height / 2 + "px", epMiniBar.style.left = Math.max(8, painel.left - mini.width - gap) + "px");
}

function schedulePositionMiniBar() {
 requestAnimationFrame(positionMiniBar), setTimeout(positionMiniBar, 320);
}

window.addEventListener("resize", schedulePositionMiniBar), editPanel && editPanel.addEventListener("transitionend", e => {
 "transform" === e.propertyName && positionMiniBar();
});

const RAIL_EDGE = 6, RAIL_FIT_MIN = .1;

let railProbe = null;

function railInsets() {
 railProbe || (railProbe = document.createElement("div"), railProbe.setAttribute("aria-hidden", "true"), 
 railProbe.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)", 
 document.body.appendChild(railProbe));
 const cs = getComputedStyle(railProbe);
 return {
  t: parseFloat(cs.paddingTop) || 0,
  r: parseFloat(cs.paddingRight) || 0,
  b: parseFloat(cs.paddingBottom) || 0,
  l: parseFloat(cs.paddingLeft) || 0
 };
}

function fitRailMenu() {
 if (!editPanel) return;
 const root = document.documentElement, cls = document.body.classList, ativo = void 0, setVars = (fit, shift) => {
  root.style.setProperty("--rail-fit", String(fit)), root.style.setProperty("--rail-shift", shift + "px");
 };
 if (!cls.contains("ep-msize-on") || !cls.contains("logged-in") || cls.contains("preview-mode") || cls.contains("ep-menu-expanded") || cls.contains("ep-menu-mini")) return void setVars(1, 0);
 setVars(1, 0);
 const horizontal = cls.contains("ep-pos-top") || cls.contains("ep-pos-bottom"), nat = horizontal ? editPanel.offsetWidth : editPanel.offsetHeight;
 if (!nat) return;
 const gap = parseFloat(getComputedStyle(root).getPropertyValue("--sidebar-gap")) || 12, ins = railInsets(), total = horizontal ? window.innerWidth : window.innerHeight, BORDA = 2;
 let miniVisivel = !1, miniRect = null, a, b;
 if (epMiniBar && "none" !== getComputedStyle(epMiniBar).display && (miniRect = epMiniBar.getBoundingClientRect(), 
 miniVisivel = miniRect.width > 0 && (!horizontal || !epMiniBar.classList.contains("searching"))), 
 horizontal) {
  const extra = miniVisivel ? miniRect.width + gap : 0;
  a = gap + ins.l + extra, b = gap + ins.r;
 } else a = gap + 66 + ins.t, b = gap + 66 + ins.b;
 let fit = 1, shift = 0;
 if (nat > total - a - b) {
  horizontal ? (a = 6 + ins.l + (miniVisivel ? miniRect.width + 6 : 0), b = 6 + ins.r) : (a = 6 + ins.t, 
  b = 6 + ins.b, miniVisivel && (b = Math.max(b, total - miniRect.top + 6)));
  const avail = Math.max(40, total - a - b);
  nat > avail && (fit = Math.max(.1, (avail - 2) / (nat - 2))), shift = (a - b) / 2;
 } else shift = (a - b) / 2, horizontal || (shift = 0);
 fit = Math.round(1e3 * fit) / 1e3, setVars(fit, Math.round(10 * shift) / 10), schedulePositionMiniBar();
}

let railFitRaf = 0;

function scheduleFitRailMenu() {
 railFitRaf || (railFitRaf = requestAnimationFrame(() => {
  railFitRaf = 0, fitRailMenu();
 }));
}

if (window.addEventListener("resize", scheduleFitRailMenu), window.addEventListener("orientationchange", scheduleFitRailMenu), 
window.visualViewport && window.visualViewport.addEventListener("resize", scheduleFitRailMenu), 
new MutationObserver(scheduleFitRailMenu).observe(document.body, {
 attributes: !0,
 attributeFilter: [ "class" ]
}), epMiniBar && new MutationObserver(scheduleFitRailMenu).observe(epMiniBar, {
 attributes: !0,
 attributeFilter: [ "class" ]
}), editPanel && "ResizeObserver" in window) {
 const roRail = new ResizeObserver(scheduleFitRailMenu);
 roRail.observe(editPanel), editPanel.querySelectorAll(".ep-menu, .ep-side-header").forEach(el => roRail.observe(el));
}

function currentUser() {
 return sessionState ? usersState.find(u => u.username === sessionState.username) : null;
}

function menuIsPortrait() {
 return document.body.classList.contains("portrait-mode");
}

function configuredMenuSizeRaw() {
 const user = currentUser();
 return menuIsPortrait() ? user && EDIT_MENU_SIZE.includes(user.menuSize) ? user.menuSize : "expanded" : user && EDIT_MENU_SIZE_L.includes(user.menuSizeL) ? user.menuSizeL : "padrao";
}

function configuredMenuSize() {
 if (menuForcedRail) return "rail";
 const v = configuredMenuSizeRaw();
 return "padrao" === v ? "rail" : v;
}

function isMenuSizingActive() {
 return !!menuForcedRail || !!menuIsPortrait() || "padrao" !== configuredMenuSizeRaw();
}

function updateMenuSizeScope() {
 document.body.classList.toggle("ep-msize-on", isMenuSizingActive());
}

function configuredMenuAutoMin() {
 const user = currentUser();
 return !user || (menuIsPortrait() ? !1 !== user.menuAutoMin : !1 !== user.menuAutoMinL);
}

function resetMenuSize() {
 setMenuSize(configuredMenuSize());
}

function expandEditMenu() {
 resetMenuSize();
}

function collapseEditMenu() {
 "expanded" === configuredMenuSize() && setMenuSize("mini");
}

scheduleFitRailMenu(), setMenuSize(menuSize), epMenuItems.forEach(btn => {
 btn.addEventListener("click", () => {
  selectSection(btn.dataset.section), collapseEditMenu();
 });
});

let menuReabertoEm = 0;

document.addEventListener("pointerdown", e => {
 if (document.body.classList.contains("ep-msize-on") && document.body.classList.contains("logged-in") && !document.body.classList.contains("preview-mode") && epMiniBar && epMiniBar.contains(e.target)) {
  const dentroDaBusca = void 0;
  e.target.closest(".ep-mini-field") || e.target.closest("#ep-mini-search-btn") || e.target.closest("#ep-mini-search-close") || e.target.closest("#ep-mini-search-deco") || e.target.closest("#ep-mini-open-btn") || (menuReabertoEm = Date.now(), 
  resetMenuSize());
 }
});

const epMiniOpenBtn = document.getElementById("ep-mini-open-btn");

epMiniOpenBtn && epMiniOpenBtn.addEventListener("click", () => {
 "mini" === menuSize ? (menuReabertoEm = Date.now(), resetMenuSize()) : setMenuSize("mini");
});

const EP_CLIQUE_DENTRO = "#edit-panel, #ep-mini-bar, #menu-fab, #appearance-section, #menu-ajustes-section, #tour-layer, .modal-overlay, .modal-box, .doc-viewer-overlay, .photopea-overlay";

function updateAuthUI() {
 const loggedIn = !!sessionState;
 document.body.classList.toggle("logged-in", loggedIn), loginToggle.style.display = loggedIn ? "none" : "", 
 editPanel.classList.toggle("visible", loggedIn), loggedIn ? (epTopbarUsername.textContent = sessionState.username, 
 epTopbarRole.textContent = "master" === sessionState.role ? "Admin mestre" : "Administrador", 
 renderProfileSection(), renderInsightsDefaultRow(), applyEditTheme(), selectSection(currentSection)) : (expandEditMenu(), 
 setPreviewMode(!1), epFullscreen.classList.add("hidden"), applyEditTheme()), applyEditPermissions();
}

function applyEditTheme() {
 const user = sessionState ? usersState.find(u => u.username === sessionState.username) : null, modo = user && user.editTheme || "light", vidro = !(!user || !user.editGlass);
 document.body.classList.toggle("edit-dark-mode", "dark" === modo), document.body.classList.toggle("edit-translucent-mode", vidro), 
 editThemeLightBtn && editThemeDarkBtn && (editThemeLightBtn.classList.toggle("active", "light" === modo), 
 editThemeDarkBtn.classList.toggle("active", "dark" === modo)), editThemeGlassBtn && editThemeGlassBtn.setAttribute("aria-checked", vidro ? "true" : "false");
 const zoom = user && EDIT_ZOOM_OPTIONS.includes(user.editZoom) ? user.editZoom : 1;
 document.documentElement.style.setProperty("--ep-scale", String(zoom)), updateFsFit(), 
 editZoomRow && editZoomRow.querySelectorAll(".dp-choice").forEach(btn => {
  btn.classList.toggle("active", Number(btn.dataset.zoom) === zoom);
 }), applyAccentColors(user), applyMenuPrefs();
}

function applyAccentColors(user) {
 const modo = user && user.editTheme || "light", val = user && isAccentValue(user.editAccent) ? user.editAccent : "#1C9346";
 let accentBase, accentDark, accentInk;
 "mono" === val ? "dark" === modo ? (accentBase = "#FFFFFF", accentDark = "#D8D8D8", 
 accentInk = "#16181C") : (accentBase = "#16181C", accentDark = "#000000", accentInk = "#FFFFFF") : (accentBase = val.toUpperCase(), 
 accentDark = EDIT_ACCENT_DARK_BY_BASE[accentBase] || darkenHex(accentBase), accentInk = inkForAccent(accentBase));
 const root = document.documentElement.style;
 root.setProperty("--color-accent", accentBase), root.setProperty("--color-accent-dark", accentDark), 
 root.setProperty("--color-accent-ink", accentInk), root.setProperty("--color-accent-rgb", hexParaRgb(accentBase)), 
 root.setProperty("--color-accent-dark-rgb", hexParaRgb(accentDark));
 const hex = user && isAccentValue(user.editAccentHex) && "mono" !== user.editAccentHex ? user.editAccentHex : "mono" !== val ? val : "#1C9346";
 editAccentInput && (editAccentInput.value = hex.toLowerCase()), editAccentBox && editAccentBox.classList.toggle("active", "mono" !== val), 
 editAccentMono && (editAccentMono.classList.toggle("active", "mono" === val), editAccentMono.setAttribute("aria-pressed", "mono" === val ? "true" : "false"));
}

function applyMenuPrefs() {
 const user = currentUser(), port = menuIsPortrait(), sizeP = user && EDIT_MENU_SIZE.includes(user.menuSize) ? user.menuSize : "expanded", sizeL = user && EDIT_MENU_SIZE_L.includes(user.menuSizeL) ? user.menuSizeL : "padrao", posP = user && EDIT_MENU_POS.includes(user.menuPos) ? user.menuPos : "direita", posL = user && EDIT_MENU_POS.includes(user.menuPosL) ? user.menuPosL : "direita", autoP = !(user && !1 === user.menuAutoMin), autoL = !(user && !1 === user.menuAutoMinL), marca = (row, attr, val) => {
  row && row.querySelectorAll(".dp-choice").forEach(btn => btn.classList.toggle("active", btn.dataset[attr] === val));
 };
 marca(editMenuPosRow, "pos", posP), marca(editMenuPosRowL, "pos", posL), marca(editMenuSizeRow, "size", sizeP), 
 marca(editMenuSizeRowL, "size", sizeL), editMenuAutoMinBtn && editMenuAutoMinBtn.setAttribute("aria-checked", autoP ? "true" : "false"), 
 editMenuAutoMinBtnL && editMenuAutoMinBtnL.setAttribute("aria-checked", autoL ? "true" : "false"), 
 menuPosWrap && (menuPosWrap.style.display = "rail" === sizeP ? "" : "none"), menuAutoWrap && (menuAutoWrap.style.display = "rail" === sizeP ? "" : "none"), 
 menuPosWrapL && (menuPosWrapL.style.display = "rail" === sizeL ? "" : "none"), menuAutoWrapL && (menuAutoWrapL.style.display = "rail" === sizeL ? "" : "none");
 const pos = port ? posP : posL;
 document.body.classList.toggle("ep-pos-right", "direita" === pos), document.body.classList.toggle("ep-pos-top", "topo" === pos), 
 document.body.classList.toggle("ep-pos-bottom", "rodape" === pos), updateMenuSizeScope(), 
 setMenuSize(configuredMenuSize()), document.body.classList.toggle("ep-menu-automin", port ? autoP : autoL), 
 schedulePositionMiniBar();
}

async function setEditThemeMode(modo) {
 if (!sessionState) return;
 const user = usersState.find(u => u.username === sessionState.username);
 user && (user.editTheme = modo, user.darkMode = "dark" === modo, await saveUsersState(), 
 applyEditTheme());
}

async function toggleEditGlass() {
 if (!sessionState) return;
 const user = usersState.find(u => u.username === sessionState.username);
 user && (user.editGlass = !user.editGlass, await saveUsersState(), applyEditTheme());
}

async function setEditZoom(valor) {
 if (!sessionState || !EDIT_ZOOM_OPTIONS.includes(valor)) return;
 const user = usersState.find(u => u.username === sessionState.username);
 user && (user.editZoom = valor, await saveUsersState(), applyEditTheme());
}

async function setEditAccent(valor, salvar) {
 if (!sessionState || !isAccentValue(valor)) return;
 const user = currentUser();
 user && (user.editAccent = valor, "mono" !== valor && (user.editAccentHex = valor), 
 applyAccentColors(user), !1 !== salvar && await saveUsersState());
}

async function setMenuPos(valor, paisagem) {
 if (!sessionState || !EDIT_MENU_POS.includes(valor)) return;
 const user = currentUser();
 user && (user[paisagem ? "menuPosL" : "menuPos"] = valor, await saveUsersState(), 
 applyEditTheme());
}

async function setMenuSizePref(valor, paisagem) {
 if (!sessionState || !(paisagem ? EDIT_MENU_SIZE_L : EDIT_MENU_SIZE).includes(valor)) return;
 const user = currentUser();
 user && (user[paisagem ? "menuSizeL" : "menuSize"] = valor, await saveUsersState(), 
 applyEditTheme());
}

async function toggleMenuAutoMin(paisagem) {
 if (!sessionState) return;
 const user = currentUser();
 if (!user) return;
 const campo = paisagem ? "menuAutoMinL" : "menuAutoMin";
 user[campo] = !1 === user[campo], await saveUsersState(), applyEditTheme();
}

function profileInitials(nome, username) {
 const base = (nome || username || "").trim();
 if (!base) return "?";
 const partes = base.split(/\s+/).filter(Boolean);
 return partes.length >= 2 ? (partes[0][0] + partes[1][0]).toUpperCase() : base.slice(0, 2).toUpperCase();
}

function paintAvatar(el, foto, iniciais) {
 el && (foto ? (el.textContent = "", el.style.backgroundImage = 'url("' + foto + '")', 
 el.classList.add("has-photo")) : (el.style.backgroundImage = "", el.classList.remove("has-photo"), 
 el.textContent = iniciais));
}

function avatarFromFile(file, tamanho = 256) {
 const ehPng = !(!file || "image/png" !== file.type);
 return new Promise((resolve, reject) => {
  const reader = new FileReader;
  reader.onload = e => {
   const img = new Image;
   img.onload = () => {
    const lado = Math.min(img.width, img.height);
    if (!lado) return void reject(new Error("imagem vazia"));
    const out = Math.min(tamanho, lado), canvas = document.createElement("canvas");
    canvas.width = out, canvas.height = out;
    const ctx = canvas.getContext("2d");
    ehPng || (ctx.fillStyle = "#FFFFFF", ctx.fillRect(0, 0, out, out)), ctx.drawImage(img, (img.width - lado) / 2, (img.height - lado) / 2, lado, lado, 0, 0, out, out), 
    resolve(ehPng ? canvas.toDataURL("image/png") : canvas.toDataURL("image/jpeg", .85));
   }, img.onerror = () => reject(new Error("imagem inválida")), img.src = e.target.result;
  }, reader.onerror = () => reject(new Error("falha ao ler o arquivo")), reader.readAsDataURL(file);
 });
}

let profilePhotoDraft;

function updateProfilePhotoUI() {
 const userObj = currentUser();
 if (!userObj) return;
 const foto = void 0 !== profilePhotoDraft ? profilePhotoDraft : userObj.foto;
 paintAvatar(profilePhotoPreview, foto, profileInitials(userObj.nome, userObj.username)), 
 profilePhotoBtn.textContent = foto ? "Alterar foto" : "Adicionar foto", profilePhotoRemove.hidden = !foto;
}

function closeProfileEdit() {
 if (profileError.classList.remove("visible"), profileSuccess.classList.remove("visible"), 
 !document.body.classList.contains("fs-portrait")) return profileView.hidden = !0, 
 profileEditForm.hidden = !1, updateProfilePhotoUI(), void syncCabRodHeights();
 profileEditForm.hidden = !0, profileView.hidden = !1;
}

function renderProfileSection() {
 if (!sessionState) return;
 const userObj = usersState.find(u => u.username === sessionState.username);
 if (!userObj) return;
 const iniciais = profileInitials(userObj.nome, userObj.username);
 paintAvatar(profileViewAvatar, userObj.foto, iniciais), paintAvatar(epTopbarAvatar, userObj.foto, iniciais), 
 profilePhotoDraft = void 0, profilePhotoInput && (profilePhotoInput.value = ""), 
 updateProfilePhotoUI(), profileViewName.textContent = userObj.nome || userObj.username, 
 profileViewUsername.textContent = "@" + userObj.username, profileNameInput.value = userObj.nome || userObj.username, 
 profileUsernameInput.value = userObj.username, profilePasswordInput.value = "", 
 profileCurrentPasswordInput.value = "", closeProfileEdit();
}

document.addEventListener("click", e => {
 const cls = document.body.classList;
 if (menuForcedRail) return;
 if (!cls.contains("ep-msize-on") || !cls.contains("logged-in") || cls.contains("preview-mode")) return;
 if ("rail" !== menuSize) return;
 if ("rail" !== configuredMenuSize() || !configuredMenuAutoMin()) return;
 if (Date.now() - menuReabertoEm < 500) return;
 const alvo = e.target;
 alvo instanceof Element && alvo.isConnected && (alvo.closest(EP_CLIQUE_DENTRO) || setMenuSize("mini"));
}), epTopbarLogout.addEventListener("click", async () => {
 confirm("Deseja realmente sair?") && (auditTrocarSessao(), sessionState = null, 
 await saveSessionState(), updateAuthUI());
}), loginToggle.addEventListener("click", openLoginModal), editAccentInput && (editAccentInput.addEventListener("input", () => setEditAccent(editAccentInput.value, !1)), 
editAccentInput.addEventListener("change", () => setEditAccent(editAccentInput.value, !0)), 
editAccentInput.addEventListener("click", () => {
 const u = currentUser();
 u && "mono" === u.editAccent && setEditAccent(u.editAccentHex || "#1C9346", !0);
})), editAccentMono && editAccentMono.addEventListener("click", () => setEditAccent("mono", !0)), 
[ [ editMenuPosRow, !1 ], [ editMenuPosRowL, !0 ] ].forEach(([row, land]) => {
 row && row.addEventListener("click", e => {
  const btn = e.target.closest(".dp-choice");
  btn && setMenuPos(btn.dataset.pos, land);
 });
}), [ [ editMenuSizeRow, !1 ], [ editMenuSizeRowL, !0 ] ].forEach(([row, land]) => {
 row && row.addEventListener("click", e => {
  const btn = e.target.closest(".dp-choice");
  btn && setMenuSizePref(btn.dataset.size, land);
 });
}), editMenuAutoMinBtn && editMenuAutoMinBtn.addEventListener("click", () => toggleMenuAutoMin(!1)), 
editMenuAutoMinBtnL && editMenuAutoMinBtnL.addEventListener("click", () => toggleMenuAutoMin(!0)), 
editZoomRow && editZoomRow.addEventListener("click", e => {
 const btn = e.target.closest(".dp-choice");
 btn && setEditZoom(Number(btn.dataset.zoom));
}), editThemeLightBtn && editThemeLightBtn.addEventListener("click", () => setEditThemeMode("light")), 
editThemeDarkBtn && editThemeDarkBtn.addEventListener("click", () => setEditThemeMode("dark")), 
editThemeGlassBtn && editThemeGlassBtn.addEventListener("click", toggleEditGlass);

const profileDeleteBtn = document.getElementById("profile-delete-btn");

function searchTarget() {
 return previewMode ? document.getElementById("app-frame") : "todas" === searchScope ? epFullscreen : epFsSections.find(sec => sec.classList.contains("active")) || null;
}

function setSearchCount(texto) {
 epSearchCount && (epSearchCount.textContent = texto), epMiniCount && (epMiniCount.textContent = texto);
}

function clearSearchHighlights() {
 document.querySelectorAll("mark.ep-hl").forEach(m => {
  const pai = m.parentNode;
  pai && (pai.replaceChild(document.createTextNode(m.textContent), m), pai.normalize());
 });
}

function escapeRegExp(t) {
 return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function runSearch(termo) {
 clearSearchHighlights();
 const alvo = searchTarget(), termoLimpo = (termo || "").trim();
 if (!alvo || termoLimpo.length < 2) return void setSearchCount(1 === termoLimpo.length ? "Digite ao menos 2 letras." : "");
 const re = new RegExp(escapeRegExp(termoLimpo), "gi"), proibidos = new Set([ "SCRIPT", "STYLE", "INPUT", "TEXTAREA", "SELECT", "MARK", "OPTION" ]), alvos = [], walker = document.createTreeWalker(alvo, NodeFilter.SHOW_TEXT, {
  acceptNode(node) {
   if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
   const pai = node.parentElement;
   return !pai || proibidos.has(pai.tagName) || pai.closest(".ep-search") ? NodeFilter.FILTER_REJECT : (re.lastIndex = 0, 
   re.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT);
  }
 });
 for (;walker.nextNode(); ) alvos.push(walker.currentNode);
 let total = 0;
 alvos.forEach(node => {
  const texto = node.nodeValue, frag = document.createDocumentFragment();
  let ultimo = 0, m;
  for (re.lastIndex = 0; null !== (m = re.exec(texto)); ) {
   m.index > ultimo && frag.appendChild(document.createTextNode(texto.slice(ultimo, m.index)));
   const mark = document.createElement("mark");
   mark.className = "ep-hl" + (0 === total ? " current" : ""), mark.textContent = m[0], 
   frag.appendChild(mark), ultimo = m.index + m[0].length, total++, 0 === m[0].length && re.lastIndex++;
  }
  ultimo < texto.length && frag.appendChild(document.createTextNode(texto.slice(ultimo))), 
  node.parentNode.replaceChild(frag, node);
 }), setSearchCount(0 === total ? "Nada encontrado " + scopeRotulo() + "." : total + (1 === total ? " resultado" : " resultados"));
 const primeiro = document.querySelector("mark.ep-hl.current");
 primeiro && primeiro.scrollIntoView({
  block: "center",
  behavior: "smooth"
 });
}

profileDeleteBtn.addEventListener("click", async () => {
 const u = currentUser();
 if (!u || !confirm('Excluir a sua conta "' + u.username + '"? Essa ação não pode ser desfeita.')) return;
 const idx = usersState.indexOf(u);
 idx < 0 || (usersState.splice(idx, 1), await saveUsersState(), auditTrocarSessao(), 
 sessionState = null, await saveSessionState(), updateAuthUI());
}), profileEditBtn.addEventListener("click", () => {
 profileError.classList.remove("visible"), profileSuccess.classList.remove("visible"), 
 profileView.hidden = !0, profileEditForm.hidden = !1, updateProfilePhotoUI(), profileNameInput.focus(), 
 syncCabRodHeights();
}), profilePhotoBtn.addEventListener("click", () => profilePhotoInput.click()), 
profilePhotoInput.addEventListener("change", async () => {
 const file = profilePhotoInput.files[0];
 if (file) {
  if (profileError.classList.remove("visible"), !file.type.startsWith("image/")) return profileError.textContent = "Escolha um arquivo de imagem (JPG, PNG, WebP...).", 
  profileError.classList.add("visible"), void (profilePhotoInput.value = "");
  try {
   profilePhotoDraft = await avatarFromFile(file), updateProfilePhotoUI();
  } catch (err) {
   profileError.textContent = "Não foi possível ler essa imagem. Tente outra.", profileError.classList.add("visible");
  }
  profilePhotoInput.value = "";
 }
}), profilePhotoRemove.addEventListener("click", () => {
 confirmarExclusao("Remover a foto de perfil?") && (profilePhotoDraft = null, updateProfilePhotoUI());
}), profileCancelBtn.addEventListener("click", () => {
 renderProfileSection();
}), profileSaveBtn.addEventListener("click", async () => {
 if (!sessionState) return;
 profileError.classList.remove("visible"), profileSuccess.classList.remove("visible");
 const userObj = usersState.find(u => u.username === sessionState.username);
 if (!userObj) return;
 const newNome = profileNameInput.value.trim(), newUsername = profileUsernameInput.value.trim(), newPassword = profilePasswordInput.value, currentPassword = profileCurrentPasswordInput.value;
 if (!newNome) return profileError.textContent = "O nome não pode ficar em branco.", 
 void profileError.classList.add("visible");
 if (!newUsername) return profileError.textContent = "O usuário não pode ficar em branco.", 
 void profileError.classList.add("visible");
 const clash = void 0;
 if (usersState.find(u => u.username === newUsername && u.username !== sessionState.username)) return profileError.textContent = "Já existe uma conta com esse nome de usuário.", 
 void profileError.classList.add("visible");
 if (!currentPassword) return profileError.textContent = "Digite sua senha atual pra confirmar a alteração.", 
 void profileError.classList.add("visible");
 if (!await confirmarSenhaAtual(currentPassword)) return profileError.textContent = "Senha atual incorreta.", 
 void profileError.classList.add("visible");
 const fotoAntes = userObj.foto || null;
 userObj.nome = newNome, userObj.username = newUsername, newPassword && (userObj.password = newPassword), 
 void 0 !== profilePhotoDraft && (userObj.foto = profilePhotoDraft), sessionState.username = newUsername;
 let fotoFalhou = !1;
 await saveUsersState() || void 0 === profilePhotoDraft || (userObj.foto = fotoAntes, 
 fotoFalhou = !0, await saveUsersState()), await saveSessionState(), epTopbarUsername.textContent = sessionState.username;
 const iniciaisSalvas = profileInitials(userObj.nome, userObj.username);
 if (paintAvatar(profileViewAvatar, userObj.foto, iniciaisSalvas), paintAvatar(epTopbarAvatar, userObj.foto, iniciaisSalvas), 
 profileViewName.textContent = userObj.nome, profileViewUsername.textContent = "@" + userObj.username, 
 profilePhotoDraft = void 0, updateProfilePhotoUI(), fotoFalhou) return profileError.textContent = "O restante do perfil foi salvo, mas a foto não coube no armazenamento do navegador. Tente uma imagem menor ou remova outras imagens do site.", 
 void profileError.classList.add("visible");
 profileSuccess.classList.add("visible"), setTimeout(closeProfileEdit, 900);
});

let searchTimer = null, searchScope = "aba";

const epSearchScopeBtn = document.getElementById("ep-search-scope");

function scopeRotulo(maiuscula) {
 const texto = "todas" === searchScope ? "em todas as abas" : "na aba";
 return maiuscula ? texto.charAt(0).toUpperCase() + texto.slice(1) : texto;
}

function updateSearchScopeUI() {
 if (!epSearchInput || !epSearchScopeBtn) return;
 epSearchInput.placeholder = "Buscar " + scopeRotulo(), epMiniSearchInput && (epMiniSearchInput.placeholder = "Buscar " + scopeRotulo());
 const fixado = "aba" === searchScope;
 epSearchScopeBtn.title = fixado ? "Fixado: buscando só na aba aberta" : "Solto: buscando em todas as abas", 
 epSearchScopeBtn.setAttribute("aria-label", fixado ? "Alfinete fixado — clique para buscar em todas as abas" : "Alfinete solto — clique para buscar só na aba aberta"), 
 epSearchScopeBtn.setAttribute("aria-pressed", fixado ? "true" : "false"), epSearchScopeBtn.classList.toggle("scope-unpinned", !fixado);
}

epSearchScopeBtn && epSearchScopeBtn.addEventListener("click", () => {
 searchScope = "todas" === searchScope ? "aba" : "todas", updateSearchScopeUI(), 
 epSearchInput && epSearchInput.value.trim() && runSearch(epSearchInput.value);
});

let notesTimer = null;

function notasAtualizarVazio() {
 notasBoxEl && notasBoxEl.classList.toggle("vazio", !String(notesState || "").trim());
}

function notesDigitou(origem, outra) {
 notesState = origem.value, outra && (outra.value = notesState), notasAtualizarVazio(), 
 clearTimeout(notesTimer), notesTimer = setTimeout(saveNotesState, 300);
}

const epNotesExpandBtn = document.getElementById("ep-notes-expand");

function resetSearch() {
 clearSearchHighlights(), epSearchInput && (epSearchInput.value = ""), epMiniSearchInput && (epMiniSearchInput.value = ""), 
 setSearchCount("");
}

function openMiniSearch() {
 epMiniBar && (epMiniBar.classList.add("searching"), epMiniSearchBtn.setAttribute("aria-expanded", "true"), 
 epMiniSearchInput.value = epSearchInput ? epSearchInput.value : "", epMiniSearchInput.focus(), 
 positionMiniBar());
}

function closeMiniSearch(limpar) {
 epMiniBar && (epMiniBar.classList.remove("searching"), epMiniSearchBtn.setAttribute("aria-expanded", "false"), 
 limpar && resetSearch(), schedulePositionMiniBar());
}

function updateMiniBarOffset() {
 const vv = window.visualViewport;
 if (!vv || !epMiniBar) return;
 const off = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
 epMiniBar.style.setProperty("--kb-offset", off + "px");
}

epNotesExpandBtn && epNotesExpandBtn.addEventListener("click", () => selectSection("notas" === currentSection ? notasVoltarPara : "notas")), 
epNotesInput && epNotesInput.addEventListener("input", () => notesDigitou(epNotesInput, epNotesFull)), 
epNotesFull && epNotesFull.addEventListener("input", () => notesDigitou(epNotesFull, epNotesInput)), 
epSearchInput && (epSearchInput.addEventListener("input", () => {
 clearTimeout(searchTimer);
 const termo = epSearchInput.value;
 epMiniSearchInput && (epMiniSearchInput.value = termo), searchTimer = setTimeout(() => runSearch(termo), 180);
}), epSearchInput.addEventListener("keydown", e => {
 "Escape" === e.key && (epSearchInput.value = "", epMiniSearchInput && (epMiniSearchInput.value = ""), 
 runSearch("")), "Enter" === e.key && (clearTimeout(searchTimer), runSearch(epSearchInput.value));
})), window.visualViewport && (window.visualViewport.addEventListener("resize", updateMiniBarOffset), 
window.visualViewport.addEventListener("scroll", updateMiniBarOffset));

const epRailSearch = document.getElementById("ep-rail-search");

function contarDesde(ms) {
 const limite = Date.now() - ms;
 return accessState.filter(t => t >= limite).length;
}

epRailSearch && epRailSearch.addEventListener("click", () => {
 openMiniSearch();
}), epMiniSearchBtn && (epMiniSearchBtn.addEventListener("click", () => {
 epMiniBar.classList.contains("searching") ? epMiniSearchInput.focus() : openMiniSearch();
}), epMiniSearchClose.addEventListener("click", () => closeMiniSearch(!0)), epMiniSearchInput.addEventListener("input", () => {
 clearTimeout(searchTimer);
 const termo = epMiniSearchInput.value;
 epSearchInput && (epSearchInput.value = termo), searchTimer = setTimeout(() => runSearch(termo), 180);
}), epMiniSearchInput.addEventListener("keydown", e => {
 "Escape" === e.key && closeMiniSearch(!0), "Enter" === e.key && (clearTimeout(searchTimer), 
 runSearch(epMiniSearchInput.value), epMiniSearchInput.blur());
})), document.addEventListener("click", e => {
 if (!epMiniBar || !epMiniBar.classList.contains("searching")) return;
 const alvo = e.target;
 alvo instanceof Element && alvo.isConnected && (alvo.closest("#ep-mini-search-btn, #ep-mini-search-deco, .ep-mini-field, #ep-rail-search") || closeMiniSearch(!1));
});

const DIA_MS = 864e5, INSIGHTS_PERIODOS = [ {
 id: "24h",
 rotulo: "Últimas 24 horas",
 anterior: "24 horas anteriores",
 ms: DIA_MS
}, {
 id: "7d",
 rotulo: "Últimos 7 dias",
 anterior: "Semana anterior",
 ms: 7 * DIA_MS
}, {
 id: "1m",
 rotulo: "Último mês",
 anterior: "Mês anterior",
 ms: 30 * DIA_MS
}, {
 id: "1a",
 rotulo: "Último ano",
 anterior: "Ano anterior",
 ms: 365 * DIA_MS
} ];

function compararPeriodo(ms) {
 const agora = Date.now(), atual = accessState.filter(t => t >= agora - ms).length, anterior = accessState.filter(t => t >= agora - 2 * ms && t < agora - ms).length, estado = atual > anterior ? "up" : atual < anterior ? "down" : "eq";
 let variacao = "—";
 if (anterior > 0) {
  const pct = Math.round((atual - anterior) / anterior * 100);
  variacao = (pct > 0 ? "+" : "") + pct + "%";
 } else 0 === atual && (variacao = "0%");
 return {
  atual: atual,
  anterior: anterior,
  estado: estado,
  variacao: variacao
 };
}

const INSIGHTS_SETA_TRACO = '<polyline points="3,16.5 8.5,10.5 12.5,14 21,4.5"/><polyline points="15,4.5 21,4.5 21,10.5"/>', INSIGHTS_SETAS = {
 up: INSIGHTS_SETA_TRACO,
 down: '<g transform="scale(1,-1) translate(0,-24)">' + INSIGHTS_SETA_TRACO + "</g>",
 eq: '<path d="M5 9h14M5 15h14"/>'
};

function preencherTendencia(el, periodo) {
 if (!el) return;
 const c = compararPeriodo(periodo.ms), txt = {
  up: "Mais acessos",
  down: "Menos acessos",
  eq: "Mesmo número de acessos"
 }[c.estado];
 el.className = "ins-trend " + c.estado, el.innerHTML = '<svg viewBox="0 0 24 24">' + INSIGHTS_SETAS[c.estado] + "</svg>", 
 el.title = txt + " que no período anterior (" + periodo.anterior.toLowerCase() + "): " + c.atual + " contra " + c.anterior + ("—" !== c.variacao ? " (" + c.variacao + ")" : "");
}

const INS_TREND_ANIM_IDS = [ "ins-trend-24h", "ins-trend-7d", "ins-trend-1m", "ins-trend-1a" ], INS_TREND_ANIM_MS = 2e3;

let insTrendAnimIndex = 0;

function insTrendAnimStep() {
 const id = INS_TREND_ANIM_IDS[insTrendAnimIndex % INS_TREND_ANIM_IDS.length];
 insTrendAnimIndex++;
 const el = document.getElementById(id);
 el && (el.classList.remove("ins-anim"), el.offsetWidth, el.classList.add("ins-anim")), 
 setTimeout(insTrendAnimStep, 2e3);
}

insTrendAnimStep();

const PASTA_ICON_ANIM_MS = 2e3;

let pastaIconAnimIndex = 0;

function pastaIconAnimStep() {
 const icones = Array.from(document.querySelectorAll(".pasta-ico:not(.pasta-card-ico)")).filter(el => el.getClientRects().length > 0);
 let espera = 800;
 if (icones.length) {
  const idx = pastaIconAnimIndex % icones.length;
  pastaIconAnimIndex++, icones.forEach((el, i) => {
   i === idx ? (el.classList.remove("cab-anim"), el.offsetWidth, el.classList.add("cab-anim")) : el.classList.remove("cab-anim");
  }), espera = Number(icones[idx].dataset.animMs) || 2e3;
 }
 setTimeout(pastaIconAnimStep, espera);
}

function seriesInsightsDetalhada() {
 const agora = new Date, pontos = [];
 if ("24h" === insRange) {
  for (let i = 23; i >= 0; i--) {
   const d = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate(), agora.getHours() - i), ini = d.getTime(), fim = ini + 36e5;
   pontos.push({
    data: d,
    valor: accessState.filter(t => t >= ini && t < fim).length
   });
  }
  return pontos;
 }
 if ("7d" === insRange) {
  for (let i = 6; i >= 0; i--) {
   const d = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() - i), ini = d.getTime(), fim = ini + 864e5;
   pontos.push({
    data: d,
    valor: accessState.filter(t => t >= ini && t < fim).length
   });
  }
  return pontos;
 }
 if ("mes" === insRange) for (let i = 29; i >= 0; i--) {
  const d = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() - i), ini = d.getTime(), fim = ini + 864e5;
  pontos.push({
   data: d,
   valor: accessState.filter(t => t >= ini && t < fim).length
  });
 } else for (let i = 11; i >= 0; i--) {
  const d = new Date(agora.getFullYear(), agora.getMonth() - i, 1), ini = d.getTime(), fim = new Date(d.getFullYear(), d.getMonth() + 1, 1).getTime();
  pontos.push({
   data: d,
   valor: accessState.filter(t => t >= ini && t < fim).length
  });
 }
 return pontos;
}

function seriesInsights() {
 const meses = [ "jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez" ];
 function rotulo(p, i, arr) {
  const ultimos = arr.length - 1 - i;
  return "24h" === insRange ? ultimos % 3 == 0 ? p.data.getHours() + "h" : "" : "7d" === insRange ? p.data.getDate() + "/" + (p.data.getMonth() + 1) : "mes" === insRange ? ultimos % 3 == 0 ? String(p.data.getDate()) : "" : meses[p.data.getMonth()];
 }
 return seriesInsightsDetalhada().map((p, i, arr) => ({
  label: rotulo(p, i, arr),
  valor: p.valor
 }));
}

function formatarDataRelatorio(d) {
 const dd0 = String(d.getDate()).padStart(2, "0"), mm0 = String(d.getMonth() + 1).padStart(2, "0");
 if ("24h" === insRange) return `${dd0}/${mm0} ${String(d.getHours()).padStart(2, "0")}:00`;
 if ("7d" === insRange) return `${dd0}/${mm0}/${d.getFullYear()}`;
 if ("mes" === insRange) {
  const dd = void 0, mm = void 0;
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
 }
 const meses = void 0;
 return `${[ "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro" ][d.getMonth()]}/${d.getFullYear()}`;
}

function gerarRelatorioPDF() {
 const lib = window.jspdf && window.jspdf.jsPDF;
 if (!lib) return void alert("Não foi possível carregar a biblioteca de PDF (é preciso estar conectado à internet nesse momento). Tente novamente.");
 const doc = new lib, faixas = {
  "24h": "Acessos por hora — últimas 24 horas",
  "7d": "Acessos por dia — últimos 7 dias",
  mes: "Acessos por dia — últimos 30 dias",
  ano: "Acessos por mês — últimos 12 meses"
 }, faixa = faixas[insRange] || faixas.mes;
 doc.setFontSize(16), doc.text("Relatório de acessos — " + nomeDoSistema(), 14, 18), 
 doc.setFontSize(11), doc.setTextColor(90), doc.text("Gerado em " + (new Date).toLocaleString("pt-BR"), 14, 26);
 const uRel = currentUser(), nomeRel = uRel ? (uRel.nome || "").trim() || uRel.username : "";
 if (uRel) {
  const userRel = uRel.nome && uRel.nome.trim() && uRel.nome.trim() !== uRel.username ? nomeRel + " (@" + uRel.username + ")" : "@" + uRel.username;
  doc.text("Usuário: " + userRel, 14, 32);
 }
 doc.setTextColor(0);
 const COR = {
  up: [ 28, 147, 70 ],
  down: [ 217, 48, 37 ],
  eq: [ 230, 167, 0 ]
 }, ROTULO = {
  up: "Maior",
  down: "Menor",
  eq: "Igual"
 }, comps = INSIGHTS_PERIODOS.map(per => Object.assign({
  per: per
 }, compararPeriodo(per.ms)));
 doc.setFontSize(12), doc.text("Comparação com o período anterior", 14, 44), doc.autoTable({
  startY: 48,
  head: [ [ "Período", "Acessos", "Período anterior", "Acessos no anterior", "Variação", "Situação" ] ],
  body: comps.map(c => [ c.per.rotulo, String(c.atual), c.per.anterior, String(c.anterior), c.variacao, ROTULO[c.estado] ]),
  styles: {
   fontSize: 10,
   valign: "middle"
  },
  headStyles: {
   fillColor: [ 28, 147, 70 ]
  },
  didParseCell: d => {
   if ("body" === d.section && 5 === d.column.index) {
    const st = comps[d.row.index].estado;
    d.cell.styles.textColor = COR[st], d.cell.styles.fontStyle = "bold", d.cell.styles.cellPadding = {
     top: 2,
     right: 2,
     bottom: 2,
     left: 9
    };
   }
  },
  didDrawCell: d => {
   if ("body" !== d.section || 5 !== d.column.index) return;
   const st = comps[d.row.index].estado, cx = d.cell.x + 4.6, cy = d.cell.y + d.cell.height / 2;
   doc.setFillColor(COR[st][0], COR[st][1], COR[st][2]), "up" === st ? doc.triangle(cx, cy - 2, cx - 2, cy + 1.6, cx + 2, cy + 1.6, "F") : "down" === st ? doc.triangle(cx, cy + 2, cx - 2, cy - 1.6, cx + 2, cy - 1.6, "F") : (doc.rect(cx - 2, cy - 1.5, 4, .9, "F"), 
   doc.rect(cx - 2, cy + .6, 4, .9, "F"));
  }
 });
 const linhas = seriesInsightsDetalhada().map(p => [ formatarDataRelatorio(p.data), String(p.valor) ]), colunas = void 0, cabecalho = [ {
  "24h": "Hora",
  "7d": "Dia",
  mes: "Dia",
  ano: "Mês"
 }[insRange] || "Dia", "Acessos" ], yGeral = doc.lastAutoTable.finalY + 12;
 doc.setFontSize(12), doc.setTextColor(0), doc.text(faixa, 14, yGeral), doc.autoTable({
  startY: yGeral + 4,
  head: [ cabecalho ],
  body: linhas,
  styles: {
   fontSize: 10
  },
  headStyles: {
   fillColor: [ 28, 147, 70 ]
  }
 }), doc.save("relatorio-acessos-" + insRange + ".pdf");
}

function applyInsightsDefaultRange() {
 const user = currentUser(), padrao = user && INSIGHTS_RANGES.some(([v]) => v === user.insightsRange) ? user.insightsRange : "7d";
 insRange = padrao;
}

function renderInsightsDefaultRow() {
 if (!insDefaultRow) return;
 const user = currentUser(), padrao = user ? user.insightsRange : "7d";
 insDefaultRow.innerHTML = "", INSIGHTS_RANGES.forEach(([valor, rotulo]) => {
  insDefaultRow.appendChild(choiceButton(rotulo, padrao === valor, () => setInsightsDefaultRange(valor)));
 });
}

async function setInsightsDefaultRange(valor) {
 const user = currentUser();
 user && INSIGHTS_RANGES.some(([v]) => v === valor) && (user.insightsRange = valor, 
 await saveUsersState(), insRange = valor, renderInsightsDefaultRow(), renderInsights());
}

function renderInsights() {
 if (!insChart) return;
 updateInsightsCols(), ins24hEl.textContent = contarDesde(864e5), ins7dEl.textContent = contarDesde(6048e5), 
 ins1mEl && (ins1mEl.textContent = contarDesde(2592e6)), ins1aEl && (ins1aEl.textContent = contarDesde(31536e6)), 
 INSIGHTS_PERIODOS.forEach(per => preencherTendencia(document.getElementById("ins-trend-" + per.id), per)), 
 insRangeRow.innerHTML = "", INSIGHTS_RANGES.forEach(([valor, rotulo]) => {
  insRangeRow.appendChild(choiceButton(rotulo, insRange === valor, () => {
   insRange = valor, renderInsights();
  }));
 });
 const pontos = seriesInsights(), maximo = Math.max(1, ...pontos.map(p => p.valor)), n = pontos.length, W = 1e3, H = 300, padT = 14, padB = 10, coords = void 0, dLinha = pontos.map((p, i) => {
  const x = void 0, y = void 0;
  return [ n <= 1 ? 500 : i * W / (n - 1), 14 + 276 * (1 - p.valor / maximo) ];
 }).map(([x, y], i) => (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1)).join(" "), dArea = dLinha + " L " + W + " " + H + " L 0 " + H + " Z", svgNS = "http://www.w3.org/2000/svg";
 insChart.innerHTML = "";
 const svg = document.createElementNS(svgNS, "svg");
 svg.setAttribute("class", "ins-svg"), svg.setAttribute("viewBox", "0 0 1000 " + H), 
 svg.setAttribute("preserveAspectRatio", "none"), svg.setAttribute("aria-hidden", "true");
 const area = document.createElementNS(svgNS, "path");
 area.setAttribute("class", "ins-area"), area.setAttribute("d", dArea), svg.appendChild(area);
 const linha = document.createElementNS(svgNS, "path");
 linha.setAttribute("class", "ins-line"), linha.setAttribute("d", dLinha), linha.setAttribute("vector-effect", "non-scaling-stroke"), 
 svg.appendChild(linha), insChart.appendChild(svg);
 const labels = document.createElement("div");
 labels.className = "ins-labels", pontos.forEach(p => {
  const sp = document.createElement("span");
  sp.textContent = p.label || "", sp.title = p.valor + " acesso(s)", labels.appendChild(sp);
 }), insChart.appendChild(labels);
}

pastaIconAnimStep(), insShareBtn && insShareBtn.addEventListener("click", gerarRelatorioPDF);

const PASTA_ICON_DEFS = {
 cap: '<g class="pi pi-cap"><path d="M12 4.5 2.5 9.5 12 14.5 21.5 9.5z"/><path d="M6.5 12v4.3c0 1.3 2.5 2.7 5.5 2.7s5.5-1.4 5.5-2.7V12"/></g><g class="pi pi-tassel"><path d="M21.5 9.5v5.6"/><circle class="pi-fill" cx="21.5" cy="16.4" r="1.1"/></g>',
 heart: '<g class="pi pi-beat"><path d="M12 20.3C5.2 15.4 3 12 3 8.7 3 6.2 4.9 4.5 7.2 4.5c1.9 0 3.5 1 4.8 2.9 1.3-1.9 2.9-2.9 4.8-2.9C19.1 4.5 21 6.2 21 8.7c0 3.3-2.2 6.7-9 11.6z"/><path d="M6.6 11.2h3l1.5-2.6 2.2 5 1.4-2.4h2.7"/></g>',
 magnifier: '<g class="pi pi-scan"><circle cx="10.5" cy="10.5" r="6.3"/><path d="M15.3 15.3 20.5 20.5"/><path d="M8 9.7a2.9 2.9 0 0 1 2.2-2"/></g>',
 paw: '<path d="M12 12.4c-2.8 0-5.3 2.7-5.3 4.9 0 1.6 1.2 2.3 2.7 2.3 1 0 1.5-.4 2.6-.4s1.6.4 2.6.4c1.5 0 2.7-.7 2.7-2.3 0-2.2-2.5-4.9-5.3-4.9z"/><ellipse class="pi pi-toe pi-t1" cx="5" cy="10.6" rx="1.7" ry="2.2"/><ellipse class="pi pi-toe pi-t2" cx="9" cy="6.2" rx="1.8" ry="2.4"/><ellipse class="pi pi-toe pi-t3" cx="15" cy="6.2" rx="1.8" ry="2.4"/><ellipse class="pi pi-toe pi-t4" cx="19" cy="10.6" rx="1.7" ry="2.2"/>',
 briefcase: '<path class="pi pi-handle" d="M9 7.5V6.2c0-.9.7-1.7 1.7-1.7h2.6c1 0 1.7.8 1.7 1.7v1.3"/><rect x="3" y="7.5" width="18" height="12.5" rx="2.2"/><path d="M3 13h18"/><path d="M10.6 13v1.8h2.8V13"/>',
 chat: '<path d="M5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5h-7L7.6 19.8c-.5.4-1.1.1-1.1-.5V16h-1A1.5 1.5 0 0 1 4 14.5v-9A1.5 1.5 0 0 1 5.5 4z"/><circle class="pi pi-fill pi-dot pi-d1" cx="8.5" cy="10" r="1.15"/><circle class="pi pi-fill pi-dot pi-d2" cx="12" cy="10" r="1.15"/><circle class="pi pi-fill pi-dot pi-d3" cx="15.5" cy="10" r="1.15"/>',
 leaf: '<g class="pi pi-sway"><path d="M5 19C5 10.8 9.6 5.5 19.5 5c.3 9.6-4.4 14.6-11.7 14.6-.9 0-2-.2-2.8-.6z"/><path d="M5 19c2.4-4.2 5.4-7.3 9.6-9.6"/></g>',
 gavel: '<g class="pi pi-gavel"><rect x="9.5" y="5" width="10" height="5" rx="1.2" transform="rotate(45 14.5 7.5)"/><path d="M12.6 9.4 4.6 17.4"/></g><path d="M12 20.5h9"/>',
 palette: '<path d="M12 3.5c-5 0-9 3.7-9 8.4s3.9 8.6 8.2 8.6c1.6 0 2.3-.9 2.3-1.9 0-1.6-1.4-1.9-1.4-3.1 0-1 .8-1.7 1.9-1.7H16c2.8 0 5-1.9 5-4.5 0-3.5-4-5.8-9-5.8z"/><circle class="pi pi-fill pi-pt pi-p1" cx="7.6" cy="11.2" r="1.15"/><circle class="pi pi-fill pi-pt pi-p2" cx="10" cy="7.4" r="1.15"/><circle class="pi pi-fill pi-pt pi-p3" cx="14.6" cy="7.4" r="1.15"/>',
 family: '<circle cx="7.6" cy="7.6" r="2.7"/><path d="M2.6 20v-1.4a4.4 4.4 0 0 1 4.4-4.4h1.2a4.4 4.4 0 0 1 4.4 4.4V20"/><g class="pi pi-hop"><circle cx="18" cy="11.6" r="2"/><path d="M15 20v-.9a3 3 0 0 1 3-3 3 3 0 0 1 3 3V20"/></g>',
 doccheck: '<path d="M7 3h7l4.5 4.5V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v4.5h4.5"/><path class="pi pi-check" pathLength="10" d="M9.2 14.6l2.1 2.1 3.9-4.3"/>',
 calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.4"/><path d="M8 3v4M16 3v4M3.5 10h17"/><circle class="pi pi-fill pi-cal" cx="12" cy="15" r="1.5"/>',
 music: '<g class="pi pi-note"><path d="M9 17.5V5.8l10-2v11.7"/><path d="M9 9.6l10-2"/><circle cx="6.6" cy="17.6" r="2.4"/><circle cx="16.6" cy="15.6" r="2.4"/></g>',
 hardhat: '<g class="pi pi-hat"><path d="M4.5 15v-2.4a7.5 7.5 0 0 1 15 0V15"/><path d="M10 5.3v5.2M14 5.3v5.2"/></g><path d="M2.5 15h19v2.6a.9.9 0 0 1-.9.9H3.4a.9.9 0 0 1-.9-.9z"/>',
 bus: '<g class="pi pi-drive"><rect x="4" y="3.5" width="16" height="14" rx="2.6"/><path d="M4 10.5h16M12 3.5v7"/><path d="M7.6 14.2h.01M16.4 14.2h.01"/><path d="M6.5 17.5v2M17.5 17.5v2"/></g>',
 trophy: '<g class="pi pi-cup"><path d="M7.5 4h9v5.4a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 6H4.6v1.4a3 3 0 0 0 2.9 3M16.5 6h2.9v1.4a3 3 0 0 1-2.9 3"/><path d="M12 13.9v3.6"/></g><path d="M8.5 20.5h7M9.5 17.5h5"/>',
 coin: '<g class="pi pi-flip"><circle cx="12" cy="12" r="8.6"/><path d="M12 6.6v10.8M14.9 9.4c-.4-1-1.4-1.6-2.9-1.6-1.7 0-2.9.8-2.9 2 0 3 5.8 1.2 5.8 4.2 0 1.2-1.3 2-2.9 2-1.5 0-2.6-.6-3-1.7"/></g>',
 pin: '<g class="pi pi-hop2"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></g>',
 drop: '<g class="pi pi-wobble"><path d="M12 3.5s6 6.2 6 10.6a6 6 0 0 1-12 0C6 9.7 12 3.5 12 3.5z"/><path d="M9.2 14.2a3 3 0 0 0 2.3 2.8"/></g>',
 shield: '<path d="M12 3l7.5 2.8v5.5c0 4.6-3.2 8.2-7.5 9.7-4.3-1.5-7.5-5.1-7.5-9.7V5.8z"/><path class="pi pi-check" pathLength="10" d="M8.8 12.2l2.4 2.4 4.2-4.6"/>',
 sprout: '<path d="M12 21v-9"/><path d="M6 21h12"/><g class="pi pi-grow"><path d="M12 12.2c0-3.6-2.4-5.8-6.6-5.8 0 3.8 2.4 5.8 6.6 5.8z"/><path d="M12 14.2c0-3.1 2.1-5.1 6.3-5.1 0 3.4-2.2 5.1-6.3 5.1z"/></g>',
 bulb: '<path d="M9.4 17.6h5.2M10.4 20.6h3.2"/><path d="M12 3.4a5.6 5.6 0 0 0-3.5 10c.6.5 1 1.2 1 2v.2h5v-.2c0-.8.4-1.5 1-2A5.6 5.6 0 0 0 12 3.4z"/><g class="pi pi-rays"><path d="M3.2 8.4h-1.4M22.2 8.4h-1.4M5.3 3.6 4.3 2.6M18.7 3.6l1-1M12 1.2V.2"/></g>',
 pencil: '<path class="pi pi-pen" d="M14.8 3.5l5.7 5.7L9.3 20.4H3.6v-5.7z"/><path class="pi pi-pen pi-fill pi-ptip" d="M3.6 18.1L5.9 20.4H3.6z"/><path class="pi pi-ink" pathLength="1" d="M2.00 21.60C1.96 21.59 1.85 21.59 1.79 21.56C1.72 21.53 1.65 21.48 1.59 21.43C1.53 21.37 1.48 21.30 1.43 21.22C1.39 21.14 1.35 21.04 1.33 20.94C1.31 20.84 1.30 20.73 1.30 20.61C1.30 20.49 1.31 20.37 1.34 20.24C1.37 20.11 1.42 19.98 1.48 19.85C1.53 19.72 1.61 19.59 1.69 19.46C1.78 19.33 1.88 19.21 2.00 19.09C2.11 18.97 2.24 18.86 2.38 18.76C2.52 18.66 2.67 18.56 2.83 18.48C2.99 18.40 3.17 18.33 3.34 18.27C3.52 18.22 3.70 18.17 3.89 18.14C4.07 18.11 4.26 18.10 4.45 18.10C4.64 18.10 4.83 18.11 5.01 18.14C5.20 18.17 5.38 18.22 5.56 18.27C5.74 18.33 5.91 18.40 6.07 18.48C6.23 18.56 6.38 18.66 6.52 18.76C6.66 18.86 6.79 18.97 6.90 19.09C7.02 19.21 7.12 19.33 7.21 19.46C7.29 19.59 7.37 19.72 7.43 19.85C7.48 19.98 7.53 20.11 7.56 20.24C7.59 20.37 7.60 20.49 7.60 20.61C7.60 20.73 7.59 20.84 7.57 20.94C7.55 21.04 7.51 21.14 7.47 21.22C7.42 21.30 7.37 21.37 7.31 21.43C7.25 21.48 7.18 21.53 7.12 21.56C7.05 21.59 6.97 21.60 6.90 21.60C6.83 21.60 6.75 21.59 6.69 21.56C6.62 21.53 6.55 21.48 6.49 21.43C6.43 21.37 6.38 21.30 6.33 21.22C6.29 21.14 6.26 21.04 6.23 20.94C6.21 20.84 6.20 20.73 6.20 20.61C6.20 20.49 6.22 20.37 6.24 20.24C6.27 20.11 6.32 19.98 6.38 19.85C6.43 19.72 6.51 19.59 6.60 19.46C6.68 19.33 6.78 19.21 6.90 19.09C7.01 18.97 7.14 18.86 7.28 18.76C7.42 18.66 7.58 18.56 7.74 18.48C7.89 18.40 8.07 18.33 8.24 18.27C8.42 18.22 8.60 18.17 8.79 18.14C8.97 18.11 9.16 18.10 9.35 18.10C9.54 18.10 9.73 18.11 9.92 18.14C10.10 18.17 10.29 18.22 10.46 18.27C10.64 18.33 10.81 18.40 10.97 18.48C11.13 18.56 11.28 18.66 11.42 18.76C11.56 18.86 11.69 18.97 11.80 19.09C11.92 19.21 12.02 19.33 12.11 19.46C12.19 19.59 12.27 19.72 12.33 19.85C12.38 19.98 12.43 20.11 12.46 20.24C12.49 20.37 12.50 20.49 12.50 20.61C12.51 20.73 12.49 20.84 12.47 20.94C12.45 21.04 12.41 21.14 12.37 21.22C12.32 21.30 12.27 21.37 12.21 21.43C12.15 21.48 12.08 21.53 12.02 21.56C11.95 21.59 11.84 21.59 11.80 21.60"/>',
 doc: '<path d="M7 3h7l4.5 4.5V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v4.5h4.5"/><path class="pi pi-line pi-l1" d="M9.2 12.2h5.6"/><path class="pi pi-line pi-l2" d="M9.2 15h5.6"/><path class="pi pi-line pi-l3" d="M9.2 17.8h3.4"/>',
 donate: '<g class="pi pi-offer"><path d="M2.5 14.2v6.3h2.8l2.6.9c.5.2 1 .2 1.5.2h5c1.2 0 2.3-.4 3.2-1.2l4.2-3.7a1.7 1.7 0 0 0-2.3-2.5l-3.3 2.6"/><path d="M2.5 14.2h2.3l3-1.4c.6-.3 1.2-.4 1.9-.4h3.1c1 0 1.8.8 1.8 1.7s-.8 1.7-1.8 1.7H10.5"/></g><path class="pi pi-give" d="M12 10.3C8.6 8.1 7.4 6.4 7.4 4.9c0-1.2.9-2.1 2.1-2.1 1 0 1.8.5 2.5 1.5.7-1 1.5-1.5 2.5-1.5 1.2 0 2.1.9 2.1 2.1 0 1.5-1.2 3.2-4.6 5.4z"/><path class="pi pi-fill pi-spark pi-s1" d="M19.8 1.9c.28 1.6.55 1.87 2.15 2.15-1.6.28-1.87.55-2.15 2.15-.28-1.6-.55-1.87-2.15-2.15 1.6-.28 1.87-.55 2.15-2.15z"/><path class="pi pi-fill pi-spark pi-s2" d="M4 3.1c.2 1.1.36 1.26 1.46 1.46-1.1.2-1.26.36-1.46 1.46-.2-1.1-.36-1.26-1.46-1.46 1.1-.2 1.26-.36 1.46-1.46z"/>',
 cart: '<g class="pi pi-cart"><path d="M2.5 3.5h2.4l2.1 11.2c.1.7.7 1.2 1.4 1.2h8.6c.7 0 1.3-.5 1.5-1.2L20 7.4H5.6"/><rect class="pi pi-item" x="10.2" y="9.4" width="4.6" height="4.4" rx="1"/><g class="pi pi-wheel" stroke-width="1.1"><circle cx="9" cy="20.1" r="1.8"/><path d="M9 18.9v2.4"/></g><g class="pi pi-wheel" stroke-width="1.1"><circle cx="16.5" cy="20.1" r="1.8"/><path d="M16.5 18.9v2.4"/></g></g><path class="pi pi-speed pi-sp1" d="M1.2 8.6h2.4"/><path class="pi pi-speed pi-sp2" d="M1.2 12.1h2.9"/>',
 newuser: '<g class="pi pi-person"><circle cx="9" cy="7.6" r="3.4"/><path d="M2.5 20.5v-1.4a4.9 4.9 0 0 1 4.9-4.9h3.2a4.9 4.9 0 0 1 4.9 4.9v1.4"/></g><circle class="pi pi-ripple" cx="19.2" cy="10.4" r="3.6" stroke-width=".9"/><path class="pi pi-plus" d="M19.2 7.4v6M16.2 10.4h6"/>'
}, PASTA_ICON_RULES = [ [ "donate", /doac|doar\b|doe\b|solidari|voluntari|caridad|filantrop|vaquinha|arrecadacao solidaria/ ], [ "cart", /carrinho|\bloja|e-?commerce|\bshop|compra online|\bvendas?\b|\bprodutos?\b|marketplace/ ], [ "newuser", /novo cadastro|novos cadastros|novo usuario|nova conta|criar conta|cadastre|cadastro de (usuario|cidadao|contribuinte|cliente|morador|pessoa|servidor)|primeiro acesso/ ], [ "paw", /castra|animal|animais|\bpets?\b|cachorr|\bgatos?\b|canil|zoonose|veterin|adocao/ ], [ "music", /\bshows?\b|music|festival|banda|concerto|carnaval|sarau/ ], [ "heart", /saude|vacin|hospital|\bubs\b|medic|farmac|ambulat|\bsamu\b|dengue|enferm|odont|dentist|\bsus\b|epidemi/ ], [ "cap", /educa|escol|ensino|\balunos?\b|estudan|professor|docente|creche|matricul|merenda|universi|bibliotec/ ], [ "magnifier", /transparenc|prestacao de contas|contas publicas|orcament|despesa|receita|dados abertos|acesso a informacao|auditoria|\bcontrole\b/ ], [ "gavel", /licita|pregao|compras|contrat|dispensa|registro de preco/ ], [ "doccheck", /edital|editais|concurs|selecao|seletivo|chamamento|inscric|homolog/ ], [ "briefcase", /vaga|emprego|trabalh|oportunidade|estagi|\bsine\b|curriculo/ ], [ "chat", /ouvidor|contato|\bfale\b|sugest|reclama|denunc|atendiment|\bsic\b|protocolo|cidadao/ ], [ "leaf", /meio ambiente|ambient|recicl|coleta|\blixo|residu|arvore|\bverde|natureza|sustent|parque|limpeza|varric|\bpoda/ ], [ "palette", /\bcultur|\barte\b|\bartes\b|museu|teatro|patrimonio|cinema|danca|historia|folclor|artesan/ ], [ "family", /assistencia|social|\bcras\b|\bcreas\b|bolsa|cadunico|cad unico|familia|acolh|vulnerab|\bidos|crianca|mulher|juventude|inclusao|deficien|cidadania/ ], [ "hardhat", /\bobras?\b|infraestrutura|pavimenta|asfalt|construc|reforma|calcament|urbanis|engenharia|habitac|moradia|drenagem|manutencao/ ], [ "bus", /transporte|onibus|transito|mobilidade|trafego|tarifa|frota|estacionament|rotativo|viario|\bdetran\b/ ], [ "trophy", /esporte|esportiv|lazer|atlet|futebol|torneio|campeonato|olimpiad|ginasio|quadra|competic/ ], [ "coin", /fazenda|tribut|imposto|iptu|\biss\b|arrecad|financ|divida|nota fiscal|\bnfs\b|alvara|\btaxas?\b/ ], [ "pin", /turism|roteiro|\bmapa|localiz|endereco/ ], [ "drop", /\bagua(s)?\b|saneament|esgoto|abastec|\bsaae\b|hidric|\brio\b|chuva|enchente/ ], [ "shield", /segur|defesa civil|guarda|policia|bombeir|emergenc|protecao/ ], [ "sprout", /agricult|rural|produtor|agropecu|pecuaria|\bcampo\b|horta|\bfeira|safra|plantio|cultivo/ ], [ "bulb", /ilumin|energia|eletric|\bluz\b|lampada|\bled\b/ ], [ "calendar", /event|agenda|calendar|programacao|festa|feriado|comemora|\bdatas?\b/ ], [ "doc", /noticia|imprensa|comunic|diario oficial|jornal|publicac|decreto|\blei\b|\bleis\b|legisla|portaria|\batas?\b|relatorio|document|certidao|formulario|requerimento|oficio|boletim|edicao|arquivo/ ] ];

function normalizarNomeDePasta(nome) {
 return String(nome || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function chaveDoIconeDaPasta(nome) {
 const n = normalizarNomeDePasta(nome);
 for (const [chave, re] of PASTA_ICON_RULES) if (re.test(n)) return chave;
 return null;
}

function folderIconSVG() {
 const cid = "pastaFolderClip" + folderIconSeq++;
 return '<svg viewBox="0 0 24 24"><defs><clipPath id="' + cid + '"><polygon points="0,0 24,0 24,7.5 10.8,7.5 9,5.5 0,5.5"/></clipPath></defs><g clip-path="url(#' + cid + ')"><g class="cab-icon-sheet"><rect x="5.4" y="6" width="13.2" height="9" rx="1" fill="currentColor"/></g></g><path d="M3 7.2A1.7 1.7 0 0 1 4.7 5.5h4.3l1.8 2h8.5A1.7 1.7 0 0 1 21 9.2v7.6A1.7 1.7 0 0 1 19.3 18.5H4.7A1.7 1.7 0 0 1 3 16.8z"/></svg>';
}

!async function init() {
 await loadAccessState(), await loadNotesState(), await loadSessionState(), sessionState && await loadUsersState(), 
 applyInsightsDefaultRange(), await registerAccess(), epNotesInput && (epNotesInput.value = notesState), 
 epNotesFull && (epNotesFull.value = notesState), notasAtualizarVazio(), updateSearchScopeUI(), 
 updatePortraitMode(), updateInsightsCols(), renderInsights(), updateAuthUI(), await auditInit(), 
 window.addEventListener("resize", onResize);
}();
