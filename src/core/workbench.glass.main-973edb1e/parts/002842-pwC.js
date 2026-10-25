function pwC(t) {
  return t.uriString;
}
var Vn_,
  kPt,
  Kn_,
  mfc,
  T5s,
  Yn_,
  E5s = L({
    "use-palette-files.react.js"() {
      "use strict";

      E(), jYe(), CR(), Ns(), Xn(), fo(), Ve(), vJ(), hu(), Yi(), Rr(), Sn(), kt(), vv(), Sd(), qcs(), zNi(), sAi(), x2(), Yn(), WA(), w_(), Vn_ = 16, kPt = [], Kn_ = [], mfc = {
        query: "",
        items: kPt
      }, T5s = {
        bcId: void 0,
        query: "",
        items: kPt
      }, Yn_ = {
        isEqual: lwC
      };
    }
  });
function Xn_(t) {
  if (!lS(t) || !Nlt(t)) return !1;
  const {
    workspaceIdentifier: e
  } = t;
  return !(e.id === eI.id || bA(e) || _b(e));
}
function ffc(...t) {
  const e = new Map();
  for (const n of t) for (const i of n) Xn_(i) && e.set(i.workspaceIdentifier.id, i);
  return [...e.values()];
}
function mwC(t, e, n, i) {
  const r = new Set(),
    s = [],
    o = a => {
      if (!a || !Xn_(a)) return;
      const l = a.workspaceIdentifier.id;
      r.has(l) || (r.add(l), s.push(a));
    };
  for (const a of t) o(a);
  for (const a of e) o(a);
  for (const a of n.values()) o(zfs(a));
  return s.slice(0, i);
}
function fwC(t, ...e) {
  const n = [];
  for (const i of t.values()) {
    const r = zfs(i);
    r && n.push(r);
  }
  return ffc(...e, n);
}
function gwC(t) {
  return t?.some(e => e.type === qr.HUMAN) ?? !1;
}
function vwC(t) {
  return t.hasWorkspaceProject && !gwC(t.conversationHeaders) ? "handoff-to-workspace" : "open-in-current-agent";
}
function _wC(t, e, n, i) {
  const r = Ta(t),
    s = i ? [i.sidebarWorkspaceProjects, i.recentlyOpenedWorkspaceProjects] : void 0,
    o = Gv0(t, e, n, s?.some(u => u.length > 0) ? {
      preferProjectTiers: s
    } : void 0),
    a = o ? n.get(o.workspaceIdentifier.id) : void 0,
    l = o ? qv0(t, o, a) : void 0,
    c = t.fsPath;
  return {
    uriString: t.toString(),
    label: r,
    description: l,
    workspaceProject: o,
    keywords: [r, l ?? "", o?.name ?? "", c, "file", "open", "recent"].filter(u => u.length > 0)
  };
}
var Qn_ = L({
  "palette-workspace-attribution.js"() {
    "use strict";

    E(), ju(), Rr(), Sd(), O_(), APi(), i1();
  }
});
import { c as bwC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as ywC, useState as Zn_ } from "./react-runtime/react/esm-index-production.js";
function SwC(t, e) {
  if (t.size !== e.size) return !1;
  const n = e.entries();
  for (const [i, r] of t) {
    const s = n.next();
    if (s.done || s.value[0] !== i || s.value[1] !== r) return !1;
  }
  return n.next().done === !0;
}
function kwC(t) {
  const e = bwC(33),
    n = jh(LP),
    i = jh(SU),
    r = jh(a_),
    s = jh(tg),
    o = zu(n?.recentlyOpenedWorkspaceProjects ?? vfc),
    a = zu(n?.sidebarProjects ?? vfc);
  let l;
  e[0] !== s ? (l = () => s ? Iwl(s) : Jn_, e[0] = s, e[1] = l) : l = e[1];
  const c = l;
  let u;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    isEqual: SwC
  }, e[2] = u) : u = e[2];
  const d = Lp(s?.onDidChangeMetadata, c, u);
  let h;
  e[3] !== d || e[4] !== o || e[5] !== a ? (h = mwC(o, a.filter(lS), d, gfc), e[3] = d, e[4] = o, e[5] = a, e[6] = h) : h = e[6];
  const p = h;
  let f;
  e[7] !== d || e[8] !== o || e[9] !== a ? (f = fwC(d, o, a.filter(lS)), e[7] = d, e[8] = o, e[9] = a, e[10] = f) : f = e[10];
  const g = f;
  let _;
  e[11] !== a ? (_ = ffc(a.filter(lS)), e[11] = a, e[12] = _) : _ = e[12];
  const b = _;
  let y;
  e[13] !== o ? (y = ffc(o), e[13] = o, e[14] = y) : y = e[14];
  const S = y;
  let k;
  e[15] !== S || e[16] !== b ? (k = {
    sidebarWorkspaceProjects: b,
    recentlyOpenedWorkspaceProjects: S
  }, e[15] = S, e[16] = b, e[17] = k) : k = e[17];
  const w = k;
  let T;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (T = [], e[18] = T) : T = e[18];
  const [I, A] = Zn_(T),
    P = !!(t && i),
    [M, N] = Zn_(P);
  M !== P && (N(P), I.length > 0 && A([]));
  let O, U;
  e[19] !== w || e[20] !== r || e[21] !== P || e[22] !== d || e[23] !== g || e[24] !== i ? (O = () => {
    if (!P || !i) return;
    let H = !1;
    return i.getRecentlyOpened().then(async W => {
      if (H) return;
      const z = W.files.slice(0, gfc).map(G => _wC(G.fileUri, g, d, w)),
        K = r ? await qn_(r, z) : z;
      H || A(K);
    }).catch(() => {
      H || A([]);
    }), () => {
      H = !0;
    };
  }, U = [P, i, r, g, w, d], e[19] = w, e[20] = r, e[21] = P, e[22] = d, e[23] = g, e[24] = i, e[25] = O, e[26] = U) : (O = e[25], U = e[26]), ywC(O, U);
  let j;
  e[27] !== P || e[28] !== I ? (j = P ? I : [], e[27] = P, e[28] = I, e[29] = j) : j = e[29];
  let $;
  return e[30] !== p || e[31] !== j ? ($ = {
    recentFiles: j,
    recentWorkspaces: p
  }, e[30] = p, e[31] = j, e[32] = $) : $ = e[32], $;
}
var gfc,
  Jn_,
  vfc,
  wwC = L({
    "use-palette-launchpad.react.js"() {
      "use strict";

      E(), O_(), APi(), Bh(), vv(), ire(), JG(), Qn_(), E5s(), kd(), Yn(), w_(), gfc = 12, Jn_ = new Map(), vfc = {
        value: [],
        onChange: () => ({
          dispose: () => {}
        })
      };
    }
  });
import { c as CwC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as TwC } from "./react-runtime/react/esm-index-production.js";
function EwC() {
  const t = CwC(7);
  let e;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = [I5s], t[0] = e) : e = t[0];
  const [n, i] = TwC(e),
    r = n[n.length - 1] ?? I5s,
    s = n.length > 1;
  let o;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (o = p => {
    i(f => [...f, p]);
  }, t[1] = o) : o = t[1];
  const a = o;
  let l;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (l = () => {
    i(IwC);
  }, t[2] = l) : l = t[2];
  const c = l;
  let u;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (u = () => {
    i([I5s]);
  }, t[3] = u) : u = t[3];
  const d = u;
  let h;
  return t[4] !== s || t[5] !== r ? (h = {
    currentStep: r,
    canGoBack: s,
    push: a,
    pop: c,
    reset: d
  }, t[4] = s, t[5] = r, t[6] = h) : h = t[6], h;
}
function IwC(t) {
  return t.length > 1 ? t.slice(0, -1) : t;
}
var I5s,
  xwC = L({
    "use-palette-navigation.react.js"() {
      "use strict";

      E(), I5s = {
        id: "root"
      };
    }
  });
import { c as AwC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function RwC(t) {
  const e = AwC(14);
  let n;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (n = {
    key: Uh.PALETTE_RECENTS,
    defaultValue: []
  }, e[0] = n) : n = e[0];
  const [i, r] = bN(n);
  let s;
  e[1] !== r ? (s = f => {
    r(g => {
      const _ = g.filter(b => b !== f);
      return [f, ..._].slice(0, ei_);
    });
  }, e[1] = r, e[2] = s) : s = e[2];
  const o = s;
  let a;
  if (e[3] !== t) {
    a = new Map();
    for (const f of t) a.set(f.commandId, f);
    e[3] = t, e[4] = a;
  } else a = e[4];
  const l = a;
  let c;
  if (e[5] !== l || e[6] !== i) {
    c = [];
    for (const f of i) {
      const g = l.get(f);
      if (g && c.push(g), c.length >= ti_) break;
    }
    e[5] = l, e[6] = i, e[7] = c;
  } else c = e[7];
  const u = c;
  let d;
  e[8] !== u ? (d = new Set(u.map(PwC)), e[8] = u, e[9] = d) : d = e[9];
  const h = d;
  let p;
  return e[10] !== h || e[11] !== u || e[12] !== o ? (p = {
    recents: u,
    recentIds: h,
    recordRecent: o
  }, e[10] = h, e[11] = u, e[12] = o, e[13] = p) : p = e[13], p;
}
function PwC(t) {
  return t.commandId;
}
var ei_,
  ti_,
  MwC = L({
    "use-palette-recent-actions.react.js"() {
      "use strict";

      E(), F_(), HF(), ei_ = 20, ti_ = 5;
    }
  });
import { useState as ni_ } from "./react-runtime/react/esm-index-production.js";
function DwC(t) {
  const {
      open: e,
      filterMode: n,
      onOpen: i,
      onFilterModeChange: r
    } = t,
    [s, o] = ni_(e),
    [a, l] = ni_(n);
  (s !== e || a !== n) && (o(e), l(n), e && !s ? i() : e && n !== a && r());
}
var NwC = L({
  "use-reset-palette-state-on-open-or-filter-change.react.js"() {
    "use strict";

    E();
  }
});
function ii_(t, e) {
  return e.simplifiedTabs === !0 && ai_.includes(t) ? !0 : e.projectsEnabled !== !0 && t === "projects";
}
function E8i(t, e) {
  return ii_(t, e) ? "all" : t;
}
function ri_(t, e = {}) {
  return !t && e.projectsEnabled === !0 && e.simplifiedTabs !== !0 ? _fc : _fc.filter(n => t && oi_.includes(n) ? !1 : !ii_(n, e));
}
function x5s(t) {
  return t.isProject === !0;
}
function si_(t, e, n, i = {}) {
  const r = ri_(n, i),
    s = Math.max(0, r.indexOf(t));
  return r[(s + e + r.length) % r.length];
}
function LwC(t) {
  if (!(t.metaKey || t.altKey || t.shiftKey)) {
    if (!t.ctrlKey) switch (t.key) {
      case "ArrowRight":
        return 1;
      case "ArrowLeft":
        return -1;
      default:
        return;
    }
    if (t.isMacintosh) switch (t.key.toLowerCase()) {
      case "f":
        return 1;
      case "b":
        return -1;
      default:
        return;
    }
  }
}
function OwC(t, e, n, i = {}) {
  if (t.isComposing || t.searchValue !== "" || !t.targetIsSearchInput || t.nestedViewOpen) return;
  const r = LwC(t);
  return r === void 0 ? void 0 : si_(e, r, n, i);
}
function A5s(t) {
  return t.isProjectThread === !0 || t.isSideChat === !0;
}
function FwC(t) {
  return t.isSideChat === !0 ? li_ : void 0;
}
function BwC(t, e) {
  return t.isSideChat === !0 ? void 0 : e;
}
var _fc,
  oi_,
  ai_,
  li_,
  wPt = L({
    "palette.js"() {
      "use strict";

      E(), _fc = ["all", "projects", "agents", "files", "actions", "settings"], oi_ = ["projects", "agents", "files"], ai_ = ["projects", "actions", "settings"], li_ = "Side chat";
    }
  });
function UwC(t) {
  const e = t.trim();
  if (e.length === 36) return j_d(e) ? e : void 0;
  if (e.length >= 39 && iNo(e)) return e;
}
function ci_(t, e) {
  const n = t.toLowerCase(),
    i = e.toLowerCase();
  return n === i ? !0 : n.length === i.length + 3 ? n === `bc-${i}` : i.length === n.length + 3 ? i === `bc-${n}` : !1;
}
function jwC(t, e) {
  if (e === void 0 || t.length === 0) return t;
  const n = t.findIndex(i => ci_(i.chat.id, e));
  return n <= 0 ? t : [t[n], ...t.slice(0, n), ...t.slice(n + 1)];
}
function ui_(t) {
  if (t === vi_) return R5s;
  const e = t.normalize("NFKC").match(bfc) ?? [],
    n = new Set();
  for (const i of e) {
    if (n.size >= mi_) break;
    n.add(i.slice(0, fi_).toLocaleLowerCase());
  }
  return vi_ = t, R5s = [...n], R5s;
}
function $wC(t, e) {
  if (e.length === 0) return [];
  let n;
  const i = t.toLocaleLowerCase(),
    r = [];
  for (const a of e) {
    let l = !1,
      c = 0;
    for (; c < i.length;) {
      const d = i.indexOf(a, c);
      if (d < 0) break;
      r.push({
        start: d,
        end: d + a.length
      }), l = !0, c = d + a.length;
    }
    if (l) continue;
    n ??= Array.from(t.matchAll(bfc));
    let u;
    for (const d of n) {
      if (d.index === void 0) continue;
      const h = rC.scoreSingle(d[0], a);
      h > (u?.score ?? 0) && (u = {
        start: d.index,
        end: d.index + d[0].length,
        score: h
      });
    }
    u !== void 0 && r.push({
      start: u.start,
      end: u.end
    });
  }
  const s = r.sort((a, l) => a.start - l.start || a.end - l.end),
    o = [];
  for (const a of s) {
    if (o.length >= gi_) break;
    const l = o[o.length - 1];
    (l === void 0 || a.start >= l.end) && o.push(a);
  }
  return o;
}
function di_(t, e) {
  if (!e) return {
    agents: 100,
    skills: I8i,
    groupedActions: Number.MAX_SAFE_INTEGER,
    workspaceActions: Number.MAX_SAFE_INTEGER,
    workspaceTargets: Number.MAX_SAFE_INTEGER,
    indexedSearchEnabled: !1
  };
  const n = t.trim().length;
  return n <= 1 ? {
    agents: 20,
    skills: 8,
    groupedActions: 16,
    workspaceActions: 8,
    workspaceTargets: 4,
    indexedSearchEnabled: n === 1
  } : n === 2 ? {
    agents: 32,
    skills: 16,
    groupedActions: 30,
    workspaceActions: 12,
    workspaceTargets: 6,
    indexedSearchEnabled: !0
  } : n <= 4 ? {
    agents: 40,
    skills: 20,
    groupedActions: 35,
    workspaceActions: 14,
    workspaceTargets: 6,
    indexedSearchEnabled: !0
  } : {
    agents: 100,
    skills: I8i,
    groupedActions: 75,
    workspaceActions: 25,
    workspaceTargets: 12,
    indexedSearchEnabled: !0
  };
}
function HwC(t, e, n) {
  if (e.length !== t.length) return e.includes(n);
  for (let i = e.indexOf(n); i >= 0; i = e.indexOf(n, i + 1)) {
    if (i === 0) return !0;
    const r = t.charAt(i - 1);
    if (!yi_.test(r) || Si_.test(r) && ki_.test(t.charAt(i))) return !0;
  }
  return !1;
}
function hi_(t, e, n) {
  if (t !== void 0 && t.trim().toLocaleLowerCase() === n.toLocaleLowerCase()) return 1;
  const i = bi_.exec(n)?.[1];
  return e === void 0 || i === void 0 ? 0 : e === i ? 1 : e.startsWith(i) ? .9 : 0;
}
function WwC(t, e) {
  const n = e.trim();
  if (t === void 0 || n.length === 0) return;
  const i = sV(t.trim());
  return i !== void 0 && hi_(t, i, n) > 0 ? `#${i}` : void 0;
}
function GwC(t, e, n, i) {
  const r = i.trim();
  if (r.length === 0) return 0;
  const s = hi_(e, n, r);
  if (s > 0) return s;
  const o = ui_(r);
  if (o.length === 0) return 0;
  const a = t.toLocaleLowerCase();
  return o.every(l => HwC(t, a, l)) ? rC.scoreSingle(t, r) || _i_ : 0;
}
function qwC(t, e) {
  return t.score !== e.score ? t.score > e.score ? t : e : t.matchKind !== e.matchKind ? Sfc[t.matchKind] < Sfc[e.matchKind] ? t : e : t.recency >= e.recency ? t : e;
}
function pi_(t, e) {
  return t.matchScope !== e.matchScope ? yfc[t.matchScope] - yfc[e.matchScope] : t.score !== e.score ? e.score - t.score : t.chat.lastUpdatedAt !== e.chat.lastUpdatedAt ? e.chat.lastUpdatedAt - t.chat.lastUpdatedAt : t.chat.name.localeCompare(e.chat.name);
}
function zwC({
  candidates: t,
  providerResults: e,
  indexedLocalResultsAuthoritative: n,
  searchActive: i,
  limit: r
}) {
  const s = new Map();
  for (const l of e) {
    const c = s.get(l.conversationId);
    s.set(l.conversationId, c === void 0 ? l : qwC(l, c));
  }
  const o = [];
  for (const l of t) {
    if (!i) {
      l.chat.isArchived !== !0 && !A5s(l.chat) && o.push({
        chat: l.chat,
        keywords: l.keywords,
        rankingSource: "recency",
        matchScope: "name",
        score: l.nameScore
      });
      continue;
    }
    const c = s.get(l.chat.id),
      u = l.nameScore > 0,
      h = (!n || l.chat.source !== "local") && l.metadataScore > 0;
    if (!h && c === void 0) continue;
    const p = c?.matchKind === "title" ? void 0 : c;
    o.push({
      chat: l.chat,
      keywords: l.keywords,
      rankingSource: h ? "metadata" : "indexed",
      matchScope: u ? "name" : c === void 0 ? "metadata" : "transcript",
      score: u ? l.nameScore : c?.score ?? l.metadataScore,
      title: c?.title,
      titleHighlights: c?.titleHighlights,
      snippet: p?.snippet,
      snippetHighlights: p?.snippetHighlights
    });
  }
  return i ? o.sort(pi_).slice(0, r) : o.sort((l, c) => l.chat.lastUpdatedAt !== c.chat.lastUpdatedAt ? c.chat.lastUpdatedAt - l.chat.lastUpdatedAt : l.chat.name.localeCompare(c.chat.name)).slice(0, r).sort(pi_);
}
var I8i,
  bfc,
  mi_,
  fi_,
  gi_,
  vi_,
  R5s,
  _i_,
  bi_,
  yi_,
  Si_,
  ki_,
  yfc,
  Sfc,
  P5s = L({
    "palette-conversation-search.js"() {
      "use strict";

      E(), _a(), Rt(), zo(), wPt(), I8i = 50, bfc = /[\p{L}\p{N}_-]+/gu, mi_ = 12, fi_ = 64, gi_ = 4, R5s = [], _i_ = .7, bi_ = /^#?(\d+)$/, yi_ = /[\p{L}\p{N}]/u, Si_ = /[\p{Ll}\p{N}]/u, ki_ = /\p{Lu}/u, yfc = {
        name: 0,
        transcript: 1,
        metadata: 2
      }, Sfc = {
        title: 0,
        body: 1,
        branch: 2
      };
    }
  });
function VwC(t, e, n = {}) {
  if (!t) return HFn;
  const i = g => rC.scoreSingle(g, t),
    r = g => {
      let _ = 0;
      for (const b of g) {
        const y = i(b);
        y > _ && (_ = y);
      }
      return _;
    };
  let s = 0;
  for (const g of e.commands) {
    const _ = rC.scoreSingle(g.title, t, g.keywords);
    _ > s && (s = _);
  }
  const o = r(e.models),
    a = r(e.skills),
    l = r(e.agents),
    c = r(e.projects ?? []),
    u = r(e.canvases),
    d = r(e.files),
    h = n.projectsAboveAgents ?? !1,
    p = new Map([["flattened-commands", s], ["workspace", 0], ["models", o], ["sidebar", 0], ["skills", a], ["projects", c], ["agents", h ? Math.max(l, c) : l], ["canvases", u], ["recent-files", d], ["searched-files", d * .95]]),
    f = HFn.filter(g => !h || g !== "projects").sort((g, _) => {
      const b = (p.get(_) ?? 0) - (p.get(g) ?? 0);
      return b !== 0 ? b : HFn.indexOf(g) - HFn.indexOf(_);
    });
  if (l > 0 && a > 0) {
    const g = f.indexOf("skills"),
      _ = f.indexOf("agents");
    g < _ && (e.canvases.length === 0 ? (f.splice(g, 1), f.splice(f.indexOf("agents") + 1, 0, "skills")) : (f.splice(_, 1), f.splice(g, 0, "agents")));
  }
  return h && f.splice(f.indexOf("agents"), 0, "projects"), f;
}
var HFn,
  KwC = L({
    "palette-section-ranking.js"() {
      "use strict";

      E(), Rt(), HFn = ["flattened-commands", "workspace", "models", "sidebar", "projects", "agents", "canvases", "skills", "recent-files", "searched-files"];
    }
  });
import { c as YwC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as XwC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function QwC(t) {
  const e = YwC(2),
    {
      onClick: n
    } = t,
    i = ZwC;
  let r;
  return e[0] !== n ? (r = XwC(co, {
    "aria-label": "Go back",
    icon: "arrow-left",
    onClick: n,
    onMouseDown: i,
    tabIndex: -1
  }), e[0] = n, e[1] = r) : r = e[1], r;
}
function ZwC(t) {
  t.preventDefault();
}
var JwC = L({
  "glass-palette-back-button.react.js"() {
    "use strict";

    E(), Rt();
  }
});
function eCC({
  trackedGitRepoUrls: t,
  cloudAgentRepoUrls: e,
  workspaceFolderRepoUrl: n,
  rootMetadataRemote: i,
  recentProjectRepoUrls: r
}) {
  return tCC([t, e, n === void 0 ? [] : [n], i === void 0 ? [] : [i]]) ?? nCC(r);
}
function wi_(t) {
  const e = new Map();
  for (const i of t) {
    const r = i.trim();
    if (r.length === 0) continue;
    const s = EM(r);
    s.length !== 0 && (e.has(s) || e.set(s, r));
  }
  const [n] = e.values();
  return e.size === 1 ? n : void 0;
}
function tCC(t) {
  for (const e of t) {
    const n = wi_(e);
    if (n !== void 0) return n;
  }
}
function nCC(t) {
  for (const e of t) {
    const n = e.trim();
    if (n.length > 0) return n;
  }
}
function iCC(t) {
  return lI(t.trim())?.canonicalUrl;
}
function kfc(t) {
  const e = t.trim();
  if (e.length === 0) return;
  const n = sV(e);
  if (n !== void 0) return n;
  const i = Ci_.exec(e),
    r = i?.[1] !== void 0,
    s = i?.[2];
  if (s === void 0 || !r && s.length < Ti_) return;
  const o = Number(s);
  return Number.isSafeInteger(o) && o > 0 ? String(o) : void 0;
}
function rCC(t) {
  const {
    number: e,
    query: n,
    title: i
  } = t;
  return [e, `#${e}`, `PR ${e}`, `PR #${e}`, i ?? "", n.trim()];
}
function sCC(t) {
  const e = t?.trim();
  return e === void 0 || e.length === 0 ? void 0 : e;
}
function wfc(t) {
  const e = lI(t.url),
    n = vCe(t.url);
  if (e === void 0 || n === void 0) return;
  const i = ap(n);
  if (i.length !== 0) return {
    id: i,
    number: e.prNumber,
    title: sCC(t.title),
    url: n
  };
}
function Cfc(t, e, n) {
  const i = wfc(n);
  if (i === void 0) return;
  const r = e.get(i.id);
  if (r === void 0) {
    e.set(i.id, t.length), t.push(i);
    return;
  }
  const s = t[r];
  s !== void 0 && s.title === void 0 && i.title !== void 0 && (t[r] = {
    ...s,
    title: i.title
  });
}
function oCC({
  repoUrl: t,
  number: e
}) {
  const n = gts(t);
  if (n !== void 0) return `https://github.com/${n.owner}/${n.repo}/pull/${e}`;
  const i = aXa(t);
  if (i === void 0) return;
  const r = S0k(i.hostname);
  return r === void 0 ? void 0 : XXa({
    identityHost: r,
    owner: i.owner,
    repo: i.name,
    prNumber: e
  });
}
function aCC({
  query: t,
  chatPullRequestUrls: e,
  catalogPullRequests: n,
  tabPullRequests: i,
  defaultRepoUrl: r
}) {
  const s = kfc(t);
  if (s === void 0) return [];
  const o = [],
    a = new Map();
  for (const h of e) Cfc(o, a, {
    url: h
  });
  for (const h of n) Cfc(o, a, h);
  for (const h of i) Cfc(o, a, h);
  const l = iCC(t);
  if (l !== void 0) {
    const h = wfc({
      url: l
    });
    if (h === void 0) return [];
    const p = o.find(f => f.id === h.id);
    return p === void 0 ? [h] : [p];
  }
  const c = o.filter(h => h.number === s);
  if (r === void 0) return c;
  const u = oCC({
      repoUrl: r,
      number: s
    }),
    d = u === void 0 ? void 0 : wfc({
      url: u
    });
  return d === void 0 || c.some(h => h.id === d.id) ? c : [d, ...c];
}
var Ci_,
  Ti_,
  Ei_ = L({
    "palette-pull-request-search.js"() {
      "use strict";

      E(), zo(), nS(), Ci_ = /^(?:(pr\s*#\s*|pr\s+|#\s*))?([0-9]+)$/i, Ti_ = 4;
    }
  });
import { c as lCC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Ii_, useEffectEvent as cCC, useState as uCC } from "./react-runtime/react/esm-index-production.js";
function dCC(t) {
  return t.getWorkspace().folders.filter(e => e.uri.scheme === Mt.file).map(e => e.uri.fsPath);
}
function hCC(t, e) {
  return t.length === e.length && t.every((n, i) => n === e[i]);
}
function pCC(t) {
  const e = lCC(66),
    {
      open: n,
      query: i,
      chatItems: r,
      fileScope: s,
      recentProjects: o
    } = t,
    {
      workspace: a
    } = ox(),
    {
      numericId: l
    } = fN();
  let c;
  e[0] !== i ? (c = kfc(i), e[0] = i, e[1] = c) : c = e[1];
  const d = n && c !== void 0,
    h = Qe(Jp),
    p = Qe(oa),
    f = Qe(J_),
    g = Qe(ob),
    _ = Qe(tg),
    b = Np(s.editorWorkspace, dh);
  let y;
  e[2] !== d || e[3] !== h ? (y = () => d ? h.getActiveAgentId() : void 0, e[2] = d, e[3] = h, e[4] = y) : y = e[4];
  const S = y,
    k = Lp(d ? h.onDidChangeActiveAgentId : void 0, S),
    w = Gm(d ? p.agents : void 0);
  let T;
  e[5] !== k || e[6] !== w ? (T = w?.find(Re => Re.id === k), e[5] = k, e[6] = w, e[7] = T) : T = e[7];
  const A = G$(T);
  let P;
  e[8] !== d || e[9] !== f ? (P = () => d ? dCC(f) : [], e[8] = d, e[9] = f, e[10] = P) : P = e[10];
  const M = P;
  let N;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (N = {
    isEqual: hCC
  }, e[11] = N) : N = e[11];
  const O = Lp(d ? f.onDidChangeWorkspaceFolders : void 0, M, N);
  let U;
  e[12] !== d || e[13] !== g ? (U = () => d && g.hasGitContextProvider(), e[12] = d, e[13] = g, e[14] = U) : U = e[14];
  const j = U,
    $ = Lp(d ? g.onDidChangeGitContextProvider : void 0, j);
  let H;
  e[15] !== d || e[16] !== $ || e[17] !== O ? (H = !d || !$ || O.length === 0 ? "idle" : O.join("\0"), e[15] = d, e[16] = $, e[17] = O, e[18] = H) : H = e[18];
  const W = H;
  let z;
  e[19] !== W ? (z = () => ({
    key: W,
    repoUrl: void 0,
    resolved: W === "idle"
  }), e[19] = W, e[20] = z) : z = e[20];
  const [K, G] = uCC(z);
  K.key !== W && G({
    key: W,
    repoUrl: void 0,
    resolved: W === "idle"
  });
  const Y = K.key === W ? K.repoUrl : void 0,
    Q = K.key === W ? K.resolved : W === "idle";
  let X, ee;
  e[21] !== g || e[22] !== O || e[23] !== W ? (ee = () => {
    if (W === "idle") return;
    let Re = !1;
    return Promise.all(O.map(Me => g.getGitUpstreamURL(Me).then(bCC, _CC))).then(Me => {
      Re || G(Fe => Fe.key !== W ? Fe : {
        key: W,
        repoUrl: wi_(Me),
        resolved: !0
      });
    }), () => {
      Re = !0;
    };
  }, X = [g, O, W], e[21] = g, e[22] = O, e[23] = W, e[24] = X, e[25] = ee) : (X = e[24], ee = e[25]), Ii_(ee, X);
  let te;
  e[26] !== d || e[27] !== _ || e[28] !== a.workspaceIdentifier ? (te = () => {
    if (!d) return;
    const Re = _.getMetadata(a.workspaceIdentifier);
    return oZl(Re?.trackedGitRepos.map(vCC) ?? []);
  }, e[26] = d, e[27] = _, e[28] = a.workspaceIdentifier, e[29] = te) : te = e[29];
  const ie = te,
    re = Lp(d ? _.onDidChangeMetadata : void 0, ie),
    se = Gm(d && b !== void 0 ? b.perBranchPrTabDescriptors : void 0) ?? xi_;
  let oe;
  e: {
    if (!d) {
      oe = void 0;
      break e;
    }
    let Re;
    e[30] !== s.cloudAgentRepoUrls || e[31] !== o || e[32] !== re || e[33] !== A.repoUrls || e[34] !== Q || e[35] !== Y ? (Re = eCC({
      trackedGitRepoUrls: A.repoUrls,
      cloudAgentRepoUrls: s.cloudAgentRepoUrls,
      workspaceFolderRepoUrl: Y,
      rootMetadataRemote: re,
      recentProjectRepoUrls: Q ? (o ?? []).flatMap(gCC) : []
    }), e[30] = s.cloudAgentRepoUrls, e[31] = o, e[32] = re, e[33] = A.repoUrls, e[34] = Q, e[35] = Y, e[36] = Re) : Re = e[36], oe = Re;
  }
  const le = oe;
  let ce;
  e[37] !== le || e[38] !== l ? (ce = {
    repoUrl: le,
    cursorUserId: l
  }, e[37] = le, e[38] = l, e[39] = ce) : ce = e[39];
  const ae = _Wl(ce);
  let de;
  e[40] !== ae ? (de = () => {
    ae.requestItems();
  }, e[40] = ae, e[41] = de) : de = e[41];
  const ue = cCC(de),
    pe = le ?? "";
  let me;
  e[42] !== d || e[43] !== pe || e[44] !== ue ? (me = () => {
    d && pe.length >= 0 && ue();
  }, e[42] = d, e[43] = pe, e[44] = ue, e[45] = me) : me = e[45];
  let fe;
  e[46] !== d || e[47] !== pe ? (fe = [d, pe], e[46] = d, e[47] = pe, e[48] = fe) : fe = e[48], Ii_(me, fe);
  let be;
  e[49] !== d || e[50] !== ae.items || e[51] !== r || e[52] !== le || e[53] !== i || e[54] !== se ? (be = d ? aCC({
    query: i,
    chatPullRequestUrls: (r ?? []).flatMap(fCC),
    catalogPullRequests: ae.items,
    tabPullRequests: se.map(mCC),
    defaultRepoUrl: le
  }) : [], e[49] = d, e[50] = ae.items, e[51] = r, e[52] = le, e[53] = i, e[54] = se, e[55] = be) : be = e[55];
  const ge = be;
  let _e;
  e: {
    if (!d) {
      _e = Ai_;
      break e;
    }
    let Re;
    if (e[56] !== ae.items || e[57] !== se) {
      Re = new Map();
      for (const Me of ae.items) Me.status !== void 0 && Re.set(ap(Me.url), Me.status);
      for (const Me of se) {
        const Fe = Me.kind === "entry" && Me.status !== void 0 ? lVe(Me.status) : void 0;
        Fe !== void 0 && Re.set(ap(Me.prUrl), Fe);
      }
      e[56] = ae.items, e[57] = se, e[58] = Re;
    } else Re = e[58];
    _e = Re;
  }
  const Ee = _e,
    ye = b !== void 0;
  let Te;
  e[59] !== b ? (Te = Re => {
    b !== void 0 && b.showPullRequestTab(Re, {
      preview: !0
    });
  }, e[59] = b, e[60] = Te) : Te = e[60];
  const Ce = Te;
  let De;
  return e[61] !== ye || e[62] !== ge || e[63] !== Ce || e[64] !== Ee ? (De = {
    canOpenPullRequest: ye,
    items: ge,
    statusById: Ee,
    showPullRequest: Ce
  }, e[61] = ye, e[62] = ge, e[63] = Ce, e[64] = Ee, e[65] = De) : De = e[65], De;
}
function mCC(t) {
  return {
    title: t.prTitle,
    url: t.prUrl
  };
}
function fCC(t) {
  return t.prUrl === void 0 ? [] : [t.prUrl];
}
function gCC(t) {
  return t.repoUrls ?? [];
}
function vCC(t) {
  return {
    name: t.repoPath,
    fetchUrl: t.repoUrl,
    pushUrl: t.originRepoUrl
  };
}
function _CC() {
  return "";
}
function bCC(t) {
  return t === void 0 ? "" : cg(t);
}
var xi_,
  Ai_,
  yCC = L({
    "use-palette-pull-requests.react.js"() {
      "use strict";

      E(), Yi(), S_(), Sd(), ul(), nS(), gv(), i7(), j1(), aZl(), Bh(), yWl(), dx(), Ei_(), HM(), GG(), kd(), Yn(), w_(), r6(), xi_ = [], Ai_ = new Map();
    }
  }),
  h7e,
  x8i = L({
    "palette-row-text-styles.js"() {
      "use strict";

      E(), h7e = {
        line: {
          k1xSpc: "glass-78zum5",
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          k7Eaqz: "glass-euugli",
          kGNEyG: "glass-1pha0wt",
          kOIVth: "glass-ehausa",
          $$css: !0
        },
        detail: {
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          k7Eaqz: "glass-euugli",
          $$css: !0
        }
      };
    }
  });
import { c as Tfc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Ctn, Fragment as SCC, jsxs as Ri_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function kCC(t) {
  const e = Tfc(16),
    {
      withClose: n,
      open: i,
      query: r,
      chatItems: s,
      fileScope: o,
      recentProjects: a,
      emptyWhenNoItems: l
    } = t;
  let c;
  e[0] !== s || e[1] !== o || e[2] !== i || e[3] !== r || e[4] !== a ? (c = {
    open: i,
    query: r,
    chatItems: s,
    fileScope: o,
    recentProjects: a
  }, e[0] = s, e[1] = o, e[2] = i, e[3] = r, e[4] = a, e[5] = c) : c = e[5];
  const {
    canOpenPullRequest: u,
    items: d,
    showPullRequest: h,
    statusById: p
  } = pCC(c);
  let f;
  e[6] !== u || e[7] !== d || e[8] !== r || e[9] !== h || e[10] !== p || e[11] !== n ? (f = d.length === 0 ? null : Ctn(Rp.Section, {
    heading: "Pull Requests",
    children: d.map(b => Ctn(CCC, {
      item: b,
      onSelect: u ? n(() => h(b.url)) : wCC,
      query: r,
      statusIcon: IAt(p.get(b.id))
    }, b.id))
  }), e[6] = u, e[7] = d, e[8] = r, e[9] = h, e[10] = p, e[11] = n, e[12] = f) : f = e[12];
  const g = d.length === 0 ? l : null;
  let _;
  return e[13] !== f || e[14] !== g ? (_ = Ri_(SCC, {
    children: [f, g]
  }), e[13] = f, e[14] = g, e[15] = _) : _ = e[15], _;
}
function wCC() {}
function CCC(t) {
  const e = Tfc(21),
    {
      item: n,
      onSelect: i,
      query: r,
      statusIcon: s
    } = t;
  let o;
  e[0] !== n.number || e[1] !== n.title || e[2] !== r ? (o = rCC({
    number: n.number,
    query: r,
    title: n.title
  }), e[0] = n.number, e[1] = n.title, e[2] = r, e[3] = o) : o = e[3];
  const a = s?.color,
    l = s?.name ?? "git-pull-request";
  let c;
  e[4] !== a || e[5] !== l ? (c = Ctn($t, {
    color: a,
    name: l,
    size: "base"
  }), e[4] = a, e[5] = l, e[6] = c) : c = e[6];
  const u = `pull-request-${n.id}`;
  let d;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (d = Ma(h7e.line), e[7] = d) : d = e[7];
  const h = `PR #${n.number}`;
  let p;
  e[8] !== h ? (p = Ctn(Jt, {
    size: "md",
    children: h
  }), e[8] = h, e[9] = p) : p = e[9];
  let f;
  e[10] !== n.title ? (f = n.title === void 0 ? null : Ctn(Jt, {
    className: Ma(h7e.detail).className,
    color: "tertiary",
    size: "md",
    truncate: !0,
    children: n.title
  }), e[10] = n.title, e[11] = f) : f = e[11];
  let g;
  e[12] !== p || e[13] !== f ? (g = Ri_("div", {
    ...d,
    children: [p, f]
  }), e[12] = p, e[13] = f, e[14] = g) : g = e[14];
  let _;
  return e[15] !== i || e[16] !== o || e[17] !== g || e[18] !== c || e[19] !== u ? (_ = Ctn(Rp.Item, {
    keywords: o,
    leading: c,
    onSelect: i,
    value: u,
    children: g
  }), e[15] = i, e[16] = o, e[17] = g, e[18] = c, e[19] = u, e[20] = _) : _ = e[20], _;
}
function TCC(t) {
  const e = Tfc(8),
    {
      withClose: n,
      open: i,
      query: r,
      chatItems: s,
      fileScope: o,
      recentProjects: a,
      emptyWhenNoItems: l
    } = t;
  if (kfc(r) === void 0) return l ?? null;
  let c;
  return e[0] !== s || e[1] !== l || e[2] !== o || e[3] !== i || e[4] !== r || e[5] !== a || e[6] !== n ? (c = Ctn(kCC, {
    chatItems: s,
    emptyWhenNoItems: l,
    fileScope: o,
    open: i,
    query: r,
    recentProjects: a,
    withClose: n
  }), e[0] = s, e[1] = l, e[2] = o, e[3] = i, e[4] = r, e[5] = a, e[6] = n, e[7] = c) : c = e[7], c;
}
var ECC = L({
    "glass-palette-pull-request-section.react.js"() {
      "use strict";

      E(), Rt(), nf(), yCC(), wKe(), Ei_(), x8i();
    }
  }),
  Ttn,
  Pi_ = L({
    "glass-palette-surface-styles.js"() {
      "use strict";

      E(), Ttn = {
        surface: {
          kWkggS: "glass-81cskf glass-vnyd7k glass-9yvj25",
          kaIpWk: "glass-1828qc5",
          k6WDB: "glass-1jh03n0 glass-1p8n2a2 glass-14hm74v",
          keRtuK: "glass-1wkhr77 glass-f0dajl glass-iccrwd",
          $$css: !0
        },
        content: {
          kWkggS: "glass-jbqb8w",
          kInvED: "glass-1wfwxd8 glass-vr1dqx",
          kjBf7l: "glass-1uczgqu glass-3teovq",
          k3XXqK: "glass-1t137rt glass-815t2r",
          kMeerF: "glass-1k57tk5 glass-cthrzx",
          $$css: !0
        },
        elevation: {
          kGVxlE: "glass-lygxiq",
          $$css: !0
        }
      };
    }
  });
import { c as ICC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as A8i, jsxs as Mi_, Fragment as xCC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ACC(t) {
  t?.scrollIntoView({
    block: "nearest",
    inline: "nearest",
    behavior: "instant"
  });
}
function RCC(t) {
  const e = ICC(36),
    {
      filterMode: n,
      onFilterModeChange: i,
      fromSettings: r,
      projectsEnabled: s,
      simplifiedTabs: o,
      arrowKeysChangeFilter: a
    } = t,
    l = r === void 0 ? !1 : r,
    c = a === void 0 ? !1 : a;
  let u, d, h, p, f, g, _, b, y, S;
  if (e[0] !== n || e[1] !== l || e[2] !== i || e[3] !== s || e[4] !== o) {
    const A = ri_(l, {
        projectsEnabled: s,
        simplifiedTabs: o
      }),
      P = MCC;
    d = lC.Root, b = n, y = i, S = P, h = "lg", u = lC.List, p = !0, f = "Filter results", g = "scroll";
    let M;
    e[15] !== n || e[16] !== o ? (M = N => A8i(lC.Item, {
      value: N,
      ref: N === n ? ACC : void 0,
      onMouseDown: PCC,
      children: (o ? Ni_[N] : void 0) ?? Di_[N]
    }, N), e[15] = n, e[16] = o, e[17] = M) : M = e[17], _ = A.map(M), e[0] = n, e[1] = l, e[2] = i, e[3] = s, e[4] = o, e[5] = u, e[6] = d, e[7] = h, e[8] = p, e[9] = f, e[10] = g, e[11] = _, e[12] = b, e[13] = y, e[14] = S;
  } else u = e[5], d = e[6], h = e[7], p = e[8], f = e[9], g = e[10], _ = e[11], b = e[12], y = e[13], S = e[14];
  let k;
  e[18] !== u || e[19] !== p || e[20] !== f || e[21] !== g || e[22] !== _ ? (k = A8i(u, {
    activateOnFocus: p,
    "aria-label": f,
    overflow: g,
    children: _
  }), e[18] = u, e[19] = p, e[20] = f, e[21] = g, e[22] = _, e[23] = k) : k = e[23];
  let w;
  e[24] !== d || e[25] !== h || e[26] !== k || e[27] !== b || e[28] !== y || e[29] !== S ? (w = A8i(d, {
    value: b,
    onValueChange: y,
    onKeyDown: S,
    size: h,
    children: k
  }), e[24] = d, e[25] = h, e[26] = k, e[27] = b, e[28] = y, e[29] = S, e[30] = w) : w = e[30];
  let T;
  e[31] !== c ? (T = c ? Mi_("span", {
    className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-11twubx glass-wbqysy glass-d7ltep",
    "aria-hidden": "true",
    children: [A8i(yWe, {
      shortcut: "\u2190",
      size: "sm"
    }), A8i(yWe, {
      shortcut: "\u2192",
      size: "sm"
    })]
  }) : null, e[31] = c, e[32] = T) : T = e[32];
  let I;
  return e[33] !== w || e[34] !== T ? (I = Mi_(xCC, {
    children: [w, T]
  }), e[33] = w, e[34] = T, e[35] = I) : I = e[35], I;
}
function PCC(t) {
  return t.preventDefault();
}
function MCC(t) {
  e: switch (t.key) {
    case "ArrowUp":
    case "ArrowDown":
    case "PageUp":
    case "PageDown":
      {
        t.preventDefault(), t.stopPropagation();
        break e;
      }
    case "ArrowLeft":
    case "ArrowRight":
    case "Home":
    case "End":
      {
        t.stopPropagation();
        break e;
      }
    default:
  }
}
var Di_,
  Ni_,
  DCC = L({
    "glass-palette-toolbar.react.js"() {
      "use strict";

      E(), Rt(), wPt(), Di_ = {
        all: "All",
        projects: "Projects",
        agents: "Agents",
        files: "Files",
        actions: "Actions",
        settings: "Settings"
      }, Ni_ = {
        agents: "Chats"
      };
    }
  });
import { c as Efc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as M5s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Li_(t) {
  const e = Efc(2),
    {
      children: n
    } = t;
  if (Tvs() !== null) return n;
  let r;
  return e[0] !== n ? (r = M5s(mMn, {
    children: n
  }), e[0] = n, e[1] = r) : r = e[1], r;
}
function Ifc(t) {
  const e = Efc(2),
    {
      lastUpdatedAt: n
    } = t;
  let i;
  return e[0] !== n ? (i = M5s(Li_, {
    children: M5s(NCC, {
      lastUpdatedAt: n
    })
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function NCC(t) {
  const e = Efc(5),
    {
      lastUpdatedAt: n
    } = t,
    i = cN();
  let r;
  e[0] !== n || e[1] !== i ? (r = dZt(n, i), e[0] = n, e[1] = i, e[2] = r) : r = e[2];
  const s = r;
  let o;
  return e[3] !== s ? (o = M5s(Jt, {
    color: "tertiary",
    numeric: !0,
    size: "sm",
    children: s
  }), e[3] = s, e[4] = o) : o = e[4], o;
}
var D5s = L({
  "palette-age-label.react.js"() {
    "use strict";

    E(), Rt(), MP(), hZt();
  }
});