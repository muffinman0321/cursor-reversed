function CIe(t) {
  const e = t?.trim();
  return e && e.length > 0 ? e : void 0;
}
function Djb(t) {
  return CIe(t.headerSubagentParentId) ?? CIe(t.subagentInfoParentComposerId);
}
function Njb(t, e) {
  const n = CIe(t),
    i = CIe(e);
  return !n || n === wG && i ? i : n;
}
function FqI(t) {
  const e = CIe(t.composerId);
  if (!e) return {
    composerIds: [],
    headerTitles: []
  };
  const n = [],
    i = [],
    r = new Set();
  for (let c = e; c && !r.has(c);) {
    r.add(c);
    const u = t.lookupComposer(c);
    n.push(c), i.push(CIe(u?.headerTitle)), c = CIe(u?.parentComposerId);
  }
  const s = n.reverse(),
    o = i.reverse(),
    a = CIe(t.preferredRootComposerId);
  if (!a || s.length === 0) return {
    composerIds: s,
    headerTitles: o
  };
  const l = s.indexOf(a);
  return l >= 0 ? {
    composerIds: s.slice(l),
    headerTitles: o.slice(l)
  } : {
    composerIds: [a, ...s],
    headerTitles: [CIe(t.lookupComposer(a)?.headerTitle), ...o]
  };
}
function BqI(t, e) {
  if (e) return CIe(t.getComposerTitle(e));
}
function UqI(t, e) {
  const n = e?.trim();
  if (n) for (const i of Object.values(t?.data.conversationMap ?? {})) {
    const r = i?.toolFormerData;
    if (r?.tool !== St.TASK_V2 || r.additionalData?.subagentComposerId !== n) continue;
    const s = r.toolCall?.tool.case === "taskToolCall" ? r.toolCall.tool.value.args : void 0,
      o = (r.params?.description ?? s?.description)?.trim();
    if (o) return xUr(o) ?? o;
  }
}
function jqI(t) {
  const e = OqI(28),
    {
      composerDataHandle: n,
      title: i,
      onSelectAgent: r
    } = t,
    s = Qe(no),
    o = Qe(ep),
    a = Qe(oa),
    l = zl(n, $qI),
    c = n?.composerId ?? l.rootComposerId,
    u = l.selectedConversationComposerId,
    d = u && u !== c ? u : void 0;
  let h;
  e[0] !== a || e[1] !== d ? (h = d !== void 0 && !y1(a.getAgentHeader(d) ?? {}) ? d : void 0, e[0] = a, e[1] = d, e[2] = h) : h = e[2];
  const p = h,
    f = p ? void 0 : l.rootSubagentInfoParentComposerId;
  let g;
  e[3] !== p ? (g = A => UqI(A, p), e[3] = p, e[4] = g) : g = e[4];
  const _ = zl(n, g);
  let b;
  e[5] !== a || e[6] !== c || e[7] !== f || e[8] !== p ? (b = A => {
    const P = p ?? c;
    return P ? FqI({
      composerId: P,
      lookupComposer: M => {
        const N = M === c ? f : void 0,
          O = a.getAgentHeader(M);
        if (O) return {
          headerTitle: O.name.value,
          parentComposerId: Djb({
            headerSubagentParentId: O.subagentParentId,
            subagentInfoParentComposerId: N
          })
        };
        if (wc(M)) return ult(a, M, U => ({
          headerTitle: U.header.name.value,
          parentComposerId: Djb({
            headerSubagentParentId: U.header.subagentParentId,
            subagentInfoParentComposerId: N
          })
        }));
      },
      preferredRootComposerId: p ? c : void 0
    }) : {
      composerIds: [],
      headerTitles: []
    };
  }, e[5] = a, e[6] = c, e[7] = f, e[8] = p, e[9] = b) : b = e[9];
  const y = zl(a.agents, b);
  let S;
  e[10] !== i ? (S = CIe(i), e[10] = i, e[11] = S) : S = e[11];
  const k = S;
  let w;
  e[12] !== n || e[13] !== s || e[14] !== o || e[15] !== r || e[16] !== c || e[17] !== p ? (w = A => {
    if (p && n) {
      const P = A === c ? void 0 : A;
      s.updateComposerDataSetStore(n, M => M("selectedSubComposerId", P)), s.setLastFocusedComposerId(P ?? c ?? n.composerId);
      return;
    }
    if (r) {
      r(A);
      return;
    }
    o.openComposer(A);
  }, e[12] = n, e[13] = s, e[14] = o, e[15] = r, e[16] = c, e[17] = p, e[18] = w) : w = e[18];
  const T = w;
  let I;
  if (e[19] !== y.composerIds || e[20] !== y.headerTitles || e[21] !== s || e[22] !== k || e[23] !== T || e[24] !== c || e[25] !== p || e[26] !== _) {
    const A = [];
    if (y.composerIds.length >= 2) {
      for (let P = 0; P < y.composerIds.length; P = P + 1, P) {
        const M = y.composerIds[P],
          N = M === p ? _ : void 0,
          O = Njb(y.headerTitles[P], N) ?? Njb(BqI(s, M), N) ?? (M === c ? k : void 0);
        O && A.push({
          composerId: M,
          title: O
        });
      }
      for (let P = 0; P < A.length - 1; P = P + 1, P) {
        const M = A[P].composerId;
        A[P] = {
          ...A[P],
          onClick: () => T(M)
        };
      }
    }
    I = {
      breadcrumbs: A
    }, e[19] = y.composerIds, e[20] = y.headerTitles, e[21] = s, e[22] = k, e[23] = T, e[24] = c, e[25] = p, e[26] = _, e[27] = I;
  } else I = e[27];
  return I;
}
function $qI(t) {
  const e = t?.data;
  return {
    rootComposerId: e?.composerId,
    selectedConversationComposerId: CIe(e?.selectedSubComposerId),
    rootSubagentInfoParentComposerId: CIe(e?.subagentInfo?.parentComposerId)
  };
}
import { jsx as q1e, Fragment as HqI, jsxs as RZi } from "./react-runtime/react/esm-jsx-runtime-production.js";
var WqI = "Draft",
  feo = {
    crumbButton: {
      k7Eaqz: "glass-euugli",
      kmuXW: "glass-s83m0k",
      kOIVth: "glass-ehausa",
      $$css: !0
    },
    crumbLabel: {
      k7Eaqz: "glass-euugli",
      kVQacm: "glass-b3r6kr",
      kg5iWk: "glass-lyipyv",
      khDVqt: "glass-uxw1ft",
      $$css: !0
    },
    environmentLabel: {
      k7Eaqz: "glass-euugli",
      kVQacm: "glass-b3r6kr",
      kg5iWk: "glass-lyipyv",
      khDVqt: "glass-uxw1ft",
      kSiTet: "glass-190dgpg",
      kGuDYH: "glass-1k6wstc",
      kLWn49: "glass-o5v014",
      $$css: !0
    }
  };
function GqI(t) {
  const e = _jb(47),
    {
      agentHeader: n,
      environmentIcon: i,
      composerDataHandle: r,
      onRename: s,
      renameRequested: o,
      onRenameRequestHandled: a,
      onSelectAgent: l,
      chrome: c
    } = t,
    u = JBn(n) ? s : void 0,
    d = zu(n.name),
    h = n.source === "draft" && d === WqI ? wG : d || wG;
  let p;
  e[0] !== r || e[1] !== l || e[2] !== h ? (p = {
    composerDataHandle: r,
    onSelectAgent: l,
    title: h
  }, e[0] = r, e[1] = l, e[2] = h, e[3] = p) : p = e[3];
  const {
      breadcrumbs: f
    } = jqI(p),
    g = Qe(oa),
    _ = Qe(tg);
  let b;
  if (e[4] !== n || e[5] !== g || e[6] !== f || e[7] !== _) {
    let H;
    e[9] !== n || e[10] !== g || e[11] !== _ ? (H = W => {
      const z = W.composerId === n.id ? n : g.getAgentHeader(W.composerId);
      if (!z) return {
        header: void 0,
        crumb: {
          id: W.composerId,
          onClick: W.onClick,
          title: W.title
        }
      };
      const K = gKe({
        header: z,
        isRemote: !!N0(_, z.environment.value),
        workspaceMetadataService: _
      });
      return {
        header: z,
        crumb: {
          environmentIcon: K.icon ?? "laptop",
          environmentLabel: K.inlineLabel,
          id: W.composerId,
          onClick: W.onClick,
          title: W.title
        }
      };
    }, e[9] = n, e[10] = g, e[11] = _, e[12] = H) : H = e[12], b = f.map(H), e[4] = n, e[5] = g, e[6] = f, e[7] = _, e[8] = b;
  } else b = e[8];
  const y = b;
  let S, k;
  e[13] !== y ? ([S, ...k] = y, e[13] = y, e[14] = S, e[15] = k) : (S = e[14], k = e[15]);
  const w = S !== void 0 && k.length > 0,
    T = Gm(w ? S.header?.isArchived : n.isArchived) ?? !1,
    I = Mjb()?.get(w ? S.crumb.id : n.id);
  let A;
  e[16] !== I ? (A = I === void 0 ? void 0 : q1e(deo, {
    label: I
  }), e[16] = I, e[17] = A) : A = e[17];
  const P = A;
  let M;
  e[18] !== T ? (M = T ? q1e("span", {
    "aria-label": "archived",
    role: "img",
    className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4 glass-mpze1h",
    children: q1e($t, {
      color: "tertiary",
      name: "archive",
      size: "sm"
    })
  }) : null, e[18] = T, e[19] = M) : M = e[19];
  const N = M;
  if (!w) {
    let H;
    return e[20] !== n || e[21] !== N || e[22] !== c || e[23] !== i || e[24] !== a || e[25] !== u || e[26] !== o || e[27] !== P || e[28] !== h ? (H = q1e(oeo, {
      ...c,
      crumbs: N,
      hoverCardHeader: n,
      onRename: u,
      onRenameRequestHandled: a,
      renameRequested: o,
      suffix: P,
      suffixIcon: i,
      title: h
    }), e[20] = n, e[21] = N, e[22] = c, e[23] = i, e[24] = a, e[25] = u, e[26] = o, e[27] = P, e[28] = h, e[29] = H) : H = e[29], H;
  }
  let O;
  e[30] !== k ? (O = q1e(zqI, {
    crumbs: k.map(qqI)
  }), e[30] = k, e[31] = O) : O = e[31];
  let U;
  e[32] !== N || e[33] !== O ? (U = RZi(HqI, {
    children: [N, O]
  }), e[32] = N, e[33] = O, e[34] = U) : U = e[34];
  const j = S.crumb.id === n.id ? void 0 : h;
  let $;
  return e[35] !== c || e[36] !== a || e[37] !== u || e[38] !== o || e[39] !== S.crumb.environmentIcon || e[40] !== S.crumb.onClick || e[41] !== S.crumb.title || e[42] !== S.header || e[43] !== P || e[44] !== U || e[45] !== j ? ($ = q1e(oeo, {
    ...c,
    crumbs: U,
    hoverCardHeader: S.header,
    onActivate: S.crumb.onClick,
    onRename: u,
    onRenameRequestHandled: a,
    renameRequested: o,
    renameTitle: j,
    suffix: P,
    suffixIcon: S.crumb.environmentIcon,
    title: S.crumb.title
  }), e[35] = c, e[36] = a, e[37] = u, e[38] = o, e[39] = S.crumb.environmentIcon, e[40] = S.crumb.onClick, e[41] = S.crumb.title, e[42] = S.header, e[43] = P, e[44] = U, e[45] = j, e[46] = $) : $ = e[46], $;
}
function qqI(t) {
  return t.crumb;
}
function zqI(t) {
  const e = _jb(4),
    {
      crumbs: n
    } = t;
  let i;
  e[0] !== n ? (i = n.map(VqI), e[0] = n, e[1] = i) : i = e[1];
  let r;
  return e[2] !== i ? (r = q1e("span", {
    className: "glass-78zum5 glass-euugli glass-1c4vz4f glass-s83m0k glass-6s0dn4",
    children: i
  }), e[2] = i, e[3] = r) : r = e[3], r;
}
function VqI(t) {
  const e = t.environmentIcon === void 0 ? null : RZi("span", {
    className: "glass-3nfvp2 glass-euugli glass-s83m0k glass-6s0dn4 glass-11twubx",
    children: [q1e($t, {
      color: "tertiary",
      name: t.environmentIcon,
      size: "sm"
    }), t.environmentLabel ? q1e(Jt, {
      color: "tertiary",
      rootStyle: feo.environmentLabel,
      children: t.environmentLabel
    }) : null]
  });
  return RZi("span", {
    className: "glass-3nfvp2 glass-euugli glass-s83m0k glass-6s0dn4 glass-11twubx",
    children: [q1e($t, {
      color: "tertiary",
      name: "chevron-right",
      size: 12
    }), t.onClick ? RZi(Fn, {
      align: "left",
      onClick: t.onClick,
      rootStyle: feo.crumbButton,
      size: "md",
      tone: "secondary",
      variant: "text",
      children: [q1e(Jt, {
        rootStyle: feo.crumbLabel,
        children: q1e("span", {
          children: t.title
        })
      }), e]
    }) : RZi("span", {
      className: "glass-3nfvp2 glass-euugli glass-s83m0k glass-6s0dn4 glass-ehausa",
      children: [q1e(Jt, {
        color: "secondary",
        rootStyle: feo.crumbLabel,
        children: q1e("span", {
          children: t.title
        })
      }), e]
    })]
  }, t.id);
}
CBi();
import { jsx as KqI } from "./react-runtime/react/esm-jsx-runtime-production.js";
function fru(t) {
  const e = fqI(9),
    {
      header: n,
      isActive: i,
      activeAgentReference: r,
      onRename: s,
      renameRequested: o,
      onRenameRequestHandled: a,
      onSelectAgent: l,
      chrome: c
    } = t,
    u = tq(r || !i ? void 0 : n.id),
    d = u.kind === "ready" ? u.agentReference.composerDataHandle : void 0,
    h = z7v(n),
    p = GHs(n),
    f = r?.composerDataHandle ?? d,
    g = p ? void 0 : s;
  let _;
  return e[0] !== c || e[1] !== h || e[2] !== n || e[3] !== a || e[4] !== l || e[5] !== o || e[6] !== f || e[7] !== g ? (_ = KqI(GqI, {
    agentHeader: n,
    chrome: c,
    composerDataHandle: f,
    environmentIcon: h,
    onRename: g,
    onRenameRequestHandled: a,
    onSelectAgent: l,
    renameRequested: o
  }), e[0] = c, e[1] = h, e[2] = n, e[3] = a, e[4] = l, e[5] = o, e[6] = f, e[7] = g, e[8] = _) : _ = e[8], _;
}
E(), Rt(), AJt(), QOi(), ul(), vb(), gv(), Ug(), zd(), Bh(), Bm(), o6(), Uk(), kd(), Yn(), tOs(), Oie();
import { c as jon } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as YqI, useContext as XqI, useEffect as geo, useRef as QqI, useState as W8e, useSyncExternalStore as JQe } from "./react-runtime/react/esm-index-production.js";
E(), Ve(), Un(), kt(), ul(), oS();
var gru = gl("glassStagedTileService"),
  vru = class extends at {
    constructor(t) {
      super(), this._agentRepositoryService = t, this._cache = new Map(), this._pending = new Map(), this._generation = new Map();
    }
    async loadOrCreateDraft(t, e) {
      const n = this.getCachedDraft(t);
      if (n) return n;
      const i = this._pending.get(t);
      if (i) return i;
      const r = (this._generation.get(t) ?? 0) + 1;
      this._generation.set(t, r);
      const s = this._agentRepositoryService.getOrCreateTileDraft(t, {
        targetEnvironment: e?.targetEnvironment
      }).then(o => {
        if (this._pending.delete(t), this._generation.get(t) !== r) {
          o.dispose();
          return;
        }
        return this._cache.set(t, o), o;
      }).catch(() => {
        this._pending.delete(t);
      });
      return this._pending.set(t, s), s;
    }
    getCachedDraft(t) {
      return lN(t) ? this._agentRepositoryService.getEmptyStateDraft() : this._cache.get(t);
    }
    releaseDraft(t) {
      this._generation.set(t, (this._generation.get(t) ?? 0) + 1), this._cache.get(t)?.dispose(), this._cache.delete(t), this._pending.delete(t);
    }
    async disposeDraft(t) {
      this.releaseDraft(t);
      const e = this._agentRepositoryService.getAgentHeader(t);
      e?.source === "draft" && !lN(e.id) && (await this._agentRepositoryService.archiveAgent(t).catch(() => {}));
    }
    async sweepOrphans(t) {
      const e = [...this._cache.keys()].filter(n => !t.has(n));
      for (const n of e) await this.disposeDraft(n);
    }
    dispose() {
      for (const t of this._cache.values()) t.dispose();
      this._cache.clear(), this._pending.clear(), super.dispose();
    }
  };
vru = Ae([F(0, oa)], vru), Cn(gru, vru, 1, 1), QFs(), E(), qn(), nce();
var Ljb = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t),
  Ojb = t => {
    throw TypeError(t);
  },
  ZqI = (t, e, n) => {
    if (e != null) {
      typeof e != "object" && typeof e != "function" && Ojb("Object expected");
      var i, r;
      n && (i = e[Ljb("asyncDispose")]), i === void 0 && (i = e[Ljb("dispose")], n && (r = i)), typeof i != "function" && Ojb("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), t.push([n, i, e]);
    } else n && t.push([n]);
    return e;
  },
  JqI = (t, e, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
        return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
      },
      r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = t.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
        } catch (l) {
          r(l);
        }
        if (n) throw e;
      };
    return s();
  },
  PZi = new Map();
function ezI(t, e) {
  return PZi.set(t, e), () => {
    PZi.get(t) === e && PZi.delete(t);
  };
}
function _ru(t, e, n) {
  e.setFocusedPanel(t), Fjb(t, e, n);
}
function Fjb(t, e, n) {
  if (e.runWithoutPointerFocus(() => {
    for (const [a, l] of PZi) a !== t && l.blur();
  }), t === null) return;
  const i = e.getPanelData(t);
  if (i?.kind === "agent") {
    var r = [];
    try {
      e.runWithoutPointerFocus(() => {
        const c = globalThis.document?.activeElement;
        Vc(c) && c.blur();
      });
      const l = ZqI(r, n.getAgent(i.agentId))?.composerDataHandle.composerId;
      l && requestAnimationFrame(() => {
        e.focusedPanelId === t && but(l)?.focus();
      });
      return;
    } catch (a) {
      var s = a,
        o = !0;
    } finally {
      JqI(r, s, o);
    }
  }
  i?.kind === "empty" && queueMicrotask(() => PZi.get(t)?.focus());
}
mm(), mee(), E(), pu();
import { c as tzI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as nzI, useContext as izI } from "./react-runtime/react/esm-index-production.js";
E(), EL(), q$(), bi(), jm(), OM(), OYt(), ul(), Ss(), Yn();
import { c as rzI } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), bi(), qt(), Ve(), Un(), kt(), Ug(), ux();
var z1e = gl("glassChatPopoutService"),
  szI = {
    width: 720,
    height: 760
  },
  bru = class extends at {
    constructor(t, e) {
      super(), this._auxiliaryWindowService = t, this._hostService = e, this._onDidOpenChatPopout = this._register(new Ze()), this.onDidOpenChatPopout = this._onDidOpenChatPopout.event, this._entries = new Map(), this._pendingOpenings = new Map();
    }
    dispose() {
      for (const [t, e] of this._entries) this._disposeEntry(t, e, {
        closeWindow: !0
      });
      super.dispose();
    }
    async openChatPopout(t) {
      if (this._bringPopoutToFront(t)) return;
      const e = this._pendingOpenings.get(t);
      if (e) {
        await e, this._bringPopoutToFront(t);
        return;
      }
      const n = this._doOpenChatPopout(t).finally(() => {
        this._pendingOpenings.delete(t);
      });
      this._pendingOpenings.set(t, n), await n;
    }
    retargetChatPopout(t, e) {
      if (t === e) return this.focusChatPopout(e);
      const n = this._entries.get(t);
      if (!n) return !1;
      if (n.auxiliaryWindow.window.closed) return this._disposeEntry(t, n, {
        closeWindow: !1
      }), !1;
      const i = this._entries.get(e);
      return i && i !== n ? (this._focusWindow(i.auxiliaryWindow), this._disposeEntry(t, n, {
        closeWindow: !0
      }), !0) : (this._entries.delete(t), this._entries.set(e, n), n.agentIdReactive.set(e), this._focusWindow(n.auxiliaryWindow), !0);
    }
    focusChatPopout(t) {
      const e = this._entries.get(t);
      return !e || e.auxiliaryWindow.window.closed ? !1 : (this._focusWindow(e.auxiliaryWindow), !0);
    }
    closeChatPopout(t) {
      const e = this._entries.get(t);
      e && this._disposeEntry(t, e, {
        closeWindow: !0
      });
    }
    getAgentIdForWindow(t) {
      return this._findEntryByWindow(t)?.agentId;
    }
    closePopoutByWindow(t) {
      const e = this._findEntryByWindow(t);
      return e ? (this._disposeEntry(e.agentId, e.entry, {
        closeWindow: !0
      }), !0) : !1;
    }
    getOpenChatPopoutCount() {
      let t = 0;
      for (const e of this._entries.values()) e.auxiliaryWindow.window.closed || t++;
      return t;
    }
    _findEntryByWindow(t) {
      for (const [e, n] of this._entries) if (n.auxiliaryWindow.window === t) return {
        agentId: n.agentIdReactive.value,
        entry: n
      };
    }
    async _doOpenChatPopout(t) {
      const e = await this._auxiliaryWindowService.open({
        mode: pQe.Normal,
        bounds: szI,
        eagerStyles: !0
      });
      if (this._store.isDisposed) {
        e.dispose();
        return;
      }
      e.window.document.title = "";
      const n = new Pt(),
        i = new Pt(),
        r = new aa(t),
        s = {
          agentIdReactive: r,
          auxiliaryWindow: e,
          lifecycleDisposables: n,
          mountDisposables: i
        };
      this._entries.set(t, s), n.add(e.onUnload(() => {
        this._disposeEntry(s.agentIdReactive.value, s, {
          closeWindow: !1
        });
      })), this._onDidOpenChatPopout.fire({
        agentId: t,
        agentIdReactive: r,
        auxiliaryWindow: e,
        disposables: i
      }), this._focusWindow(e);
    }
    _bringPopoutToFront(t) {
      const e = this._entries.get(t);
      return e ? e.auxiliaryWindow.window.closed ? (this._disposeEntry(t, e, {
        closeWindow: !1
      }), !1) : (this._focusWindow(e.auxiliaryWindow), this._hostService.focus(e.auxiliaryWindow.window, {
        force: !0
      }).catch(Sr), !0) : !1;
    }
    _focusWindow(t) {
      t.window.focus();
    }
    _disposeEntry(t, e, n) {
      this._entries.get(t) === e && (this._entries.delete(t), e.lifecycleDisposables.dispose(), e.mountDisposables.dispose(), n.closeWindow && !e.auxiliaryWindow.window.closed && e.auxiliaryWindow.window.close(), e.auxiliaryWindow.dispose());
    }
  };
bru = Ae([F(0, Yjc), F(1, $C)], bru), Cn(z1e, bru, 2, 1), S1(), Dp(), vv(), Cu(), xc(), E(), Lt(), Bg(), xc(), dy(), E(), ju(), og(), Lu(), KI();
function ozI(t, e) {
  return {
    bubbleId: t.bubbleId,
    type: e?.type ?? t.type,
    bubble: e,
    tool: e?.toolFormerData?.tool ?? t.grouping?.toolFormerTool,
    capabilityType: e?.capabilityType ?? t.grouping?.capabilityType
  };
}
function azI(t) {
  if (t === void 0) return "Tool call";
  switch (t) {
    case St.TASK:
    case St.TASK_V2:
      return "New agent";
    case St.AWAIT_TASK:
      return "Await agent";
  }
  const e = St[t];
  return typeof e != "string" ? "Tool call" : e.toLowerCase().split("_").map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(" ");
}
function lzI(t) {
  const e = t.match(/`+/g)?.reduce((n, i) => Math.max(n, i.length), 0);
  return "`".repeat(Math.max(3, (e ?? 0) + 1));
}
var Bjb = "<agent_notification>",
  czI = "</agent_notification>",
  yru = "<user_visible_high_level_summary>",
  Sru = "</user_visible_high_level_summary>",
  uzI = "<response>",
  dzI = "</response>",
  hzI = /^([a-zA-Z_][a-zA-Z0-9_-]*)\s*:\s*(.*)$/;
function eZe(t) {
  const e = t?.trim();
  return e && e.length > 0 ? e : void 0;
}
function veo(t, e, n) {
  const i = t.indexOf(e);
  if (i === -1) return;
  const r = t.indexOf(n, i + e.length);
  if (r === -1 || r < i) return;
  const s = t.slice(i + e.length, r).trim();
  return s.length > 0 ? s : void 0;
}
function pzI(t) {
  const e = t.trim(),
    n = e.indexOf(Bjb);
  if (n === -1) return null;
  const i = e.lastIndexOf(czI);
  if (i === -1 || i < n) return null;
  const r = e.slice(n + Bjb.length, i).trim();
  if (r.length === 0) return null;
  const s = new Map();
  let o;
  for (const d of r.split(/\r?\n/)) {
    const h = d.match(hzI);
    if (h) {
      const [, g, _] = h;
      o = g.toLowerCase(), s.set(o, _.trim());
      continue;
    }
    if (!o) continue;
    const p = s.get(o) ?? "",
      f = d.trimEnd();
    s.set(o, p.length === 0 ? f : `${p}
${f}`);
  }
  const a = s.get("response"),
    l = s.get("result"),
    c = veo(a ?? "", uzI, dzI) ?? (() => {
      const d = a?.trim();
      return d && d.length > 0 ? d : void 0;
    })(),
    u = veo(a ?? "", yru, Sru) ?? veo(l ?? "", yru, Sru) ?? veo(r, yru, Sru);
  return u && s.set("user_visible_high_level_summary", u), {
    rawText: t,
    agentId: s.get("agent_id"),
    responseBody: c,
    status: s.get("status"),
    title: s.get("title"),
    result: u ?? c ?? l,
    userVisibleHighLevelSummary: u,
    fields: s
  };
}
function mzI(t) {
  const e = eZe(t.title),
    n = eZe(t.status);
  for (const [i, r] of t.fields.entries()) {
    if (i === "agent_id" || i === "response" || i === "status" || i === "title" || i === "user_visible_high_level_summary") continue;
    const s = eZe(r);
    if (s) return s;
  }
  if (!e && !n) return eZe(t.rawText);
}
function fzI(t) {
  const e = eZe(t.title),
    n = eZe(t.userVisibleHighLevelSummary) ?? eZe(t.responseBody) ?? mzI(t),
    i = eZe(t.status);
  if (e && n) return e === n ? e : `${e}

${n}`;
  if (n) return n;
  if (e && i) return `${e}
${i}`;
  if (e) return e;
  if (i) return i;
  for (const r of t.fields.values()) {
    const s = eZe(r);
    if (s) return s;
  }
  return eZe(t.rawText);
}
function gzI(t) {
  if (t.failedToLoad === !0) return "Unable to load this message.";
  if (t.text?.trim()) return t.text ?? "";
  const n = t.richText?.trim();
  return n ? Sts(n) ?? n : "";
}
function vzI(t) {
  const e = t.thinking?.text?.trim();
  return t.capabilityType === lo.THINKING || !!(e && e.length > 0);
}
function _zI(t) {
  return t.capabilityType === lo.TOOL_FORMER || t.tool !== void 0;
}
function bzI(t) {
  const {
    bubble: e
  } = t;
  if (!e || e.isPlaceholder === !0) return "";
  if (_zI(t)) {
    const i = azI(t.tool),
      r = t.tool !== void 0 ? `Tool ${i}` : "Tool",
      s = e.toolFormerData?.rawArgs?.trim() ?? "";
    if (!s) return `### ${r}

`;
    const o = lzI(s);
    return `### ${r}

${o}
${s}
${o}

`;
  }
  if (t.type === qr.AI && vzI(e)) return "";
  const n = gzI(e).trim();
  if (!n) return "";
  if (e.failedToLoad !== !0) {
    const i = pzI(n);
    if (i) {
      const r = fzI(i)?.trim();
      return r ? `## Assistant

${r}

` : "";
    }
  }
  switch (t.type) {
    case qr.HUMAN:
      return n === "\u2026" ? "" : `## User

${n}

`;
    case qr.AI:
      return `## Assistant

${n}

`;
    default:
      return "";
  }
}
function yzI(t) {
  const e = t.fullConversationHeadersOnly ?? [],
    n = t.conversationMap,
    i = [],
    r = t.name?.trim();
  r && i.push(`# ${r}

`);
  for (let s = 0, o = e.length; s < o; s++) {
    const a = e[s],
      l = bzI(ozI(a, n[a.bubbleId]));
    l && i.push(l);
  }
  return i.join("").trimEnd();
}
async function Ujb(t, e) {
  t.header.source === "local" && (await e.executeCommand(ZGt, t.composerDataHandle.composerId));
}
async function jjb(t, e, n) {
  const i = (t.composerDataHandle.data.fullConversationHeadersOnly ?? []).map(s => s.bubbleId);
  await t.ensureConversationBodies(i);
  const r = yzI(t.composerDataHandle.data);
  if (!r.trim()) {
    n.notify({
      severity: ii.Info,
      message: D("glass.agentPanel.copyMessagesEmpty", "No messages to copy"),
      id: lm.copyMessagesEmpty
    });
    return;
  }
  await e.writeText(r), n.notify({
    severity: ii.Info,
    message: D("glass.agentPanel.copyMessagesCopied", "Copied messages to clipboard"),
    id: lm.copyMessages
  });
}
d1e(), E(), jx(), ta(), mAn(), xc();
var SzI = "glass-export-chat-progress:",
  kzI = "Exporting chat. You can keep using Cursor in the meantime.",
  wzI = 3e3;
function kru(t) {
  return t === "local" || t === "cloud";
}
function wru(t) {
  switch (t) {
    case "local":
    case "cloud":
      return "";
    case "draft":
      return "Draft agents cannot be exported";
    case "claude-code":
      return "Claude Code sessions cannot be exported";
    default:
      return `Cannot export agent with unknown source: ${String(t)}`;
  }
}
function CzI(t) {
  return `Failed to export chat: ${t instanceof Error ? t.message : "Unknown error"}`;
}
function $jb(t, e) {
  const n = t === void 0 ? "Chat exported" : `Chat exported to ${t}`,
    i = e?.promptQuality;
  if (i === void 0) return n;
  const r = i.invocationCount === 1 ? "model request" : "model requests";
  return `${n} with ${i.invocationCount} captured ${r}`;
}
async function Cru(t, e, n) {
  const {
      notificationService: i,
      pathService: r
    } = n,
    s = Iat(e),
    o = await Txb(s, {
      fileDialogService: n.fileDialogService,
      pathService: r
    });
  if (!o) return;
  const a = i.notify({
    id: `${SzI}${xi()}`,
    severity: ii.Info,
    message: kzI,
    progress: {
      infinite: !0
    },
    sticky: !0,
    closeNotificationOnToastDismiss: !0
  });
  let l = !1;
  const c = a.onDidClose(() => {
      l = !0;
    }),
    u = () => {
      l || a.close();
    },
    d = (f, g) => {
      u(), i.notify({
        severity: f,
        message: g,
        toastDurationMs: wzI,
        closeNotificationOnToastDismiss: !0
      });
    },
    h = f => {
      d(ii.Error, CzI(f));
    },
    p = f => {
      d(ii.Success, f);
    };
  try {
    let f;
    try {
      f = (await t(o)) ?? void 0;
    } catch (g) {
      throw h(g), g;
    }
    try {
      const g = await r.userHome({
          preferLocal: !0
        }),
        _ = tbe(o.fsPath, g.fsPath);
      p($jb(_, f));
    } catch {
      p($jb(void 0, f));
    }
  } finally {
    c.dispose();
  }
}
function TzI(t, e) {
  const n = rzI(36),
    {
      onSelectAgent: i,
      openInNewWindowEnabled: r
    } = e,
    s = Qe(oa),
    o = Qe(qh),
    a = Qe(S7),
    l = Qe(a_),
    c = Qe(Lc),
    u = Qe(el),
    d = Qe(r9),
    h = Qe(iu),
    p = Qe(Sb),
    f = Qe(Zr),
    g = Qe(z1e);
  let _;
  n[0] !== t || n[1] !== s || n[2] !== u || n[3] !== i || n[4] !== o ? (_ = () => {
    if (!t || !e7n(t.header)) return;
    const N = t.header.id;
    (async () => {
      try {
        const O = await s.duplicateAgent(N);
        await Promise.resolve().then(() => i(O.header.id)).finally(() => O.dispose());
      } catch (O) {
        const U = O,
          j = Bkl(U);
        if (j !== void 0) {
          i(j);
          return;
        }
        if (Ra(U)) return;
        o.error("composer", "AgentPanel: failed to duplicate agent", U instanceof Error ? U : void 0, {
          sourceAgentId: N
        }), u.error("Failed to fork agent. Please try again.");
      }
    })();
  }, n[0] = t, n[1] = s, n[2] = u, n[3] = i, n[4] = o, n[5] = _) : _ = n[5];
  const b = _;
  let y;
  n[6] !== t || n[7] !== s || n[8] !== a || n[9] !== l || n[10] !== c || n[11] !== u || n[12] !== d ? (y = async () => {
    if (t) {
      if (!kru(t.header.source)) {
        t.header.source !== "draft" && u.error(wru(t.header.source));
        return;
      }
      try {
        await Cru(N => s.writeAgentExport(t.header.id, N, l), Iat(t.header.name.value), {
          fileDialogService: a,
          notificationService: u,
          pathService: d
        });
      } catch (N) {
        const O = N;
        c.error("[AgentPanel] Failed to export chat:", O);
      }
    }
  }, n[6] = t, n[7] = s, n[8] = a, n[9] = l, n[10] = c, n[11] = u, n[12] = d, n[13] = y) : y = n[13];
  const S = y;
  let k;
  n[14] !== t || n[15] !== h ? (k = async () => {
    t && (await Ujb(t, h));
  }, n[14] = t, n[15] = h, n[16] = k) : k = n[16];
  const w = k;
  let T;
  n[17] !== t || n[18] !== s || n[19] !== p || n[20] !== c || n[21] !== u ? (T = async () => {
    if (!t) return;
    const N = t.header.id;
    try {
      await dlt(s, N, O => jjb(O, p, u));
    } catch (O) {
      const U = O;
      c.error("[AgentPanel] Failed to copy agent transcript:", U);
    }
  }, n[17] = t, n[18] = s, n[19] = p, n[20] = c, n[21] = u, n[22] = T) : T = n[22];
  const I = T;
  let A;
  n[23] !== t || n[24] !== f || n[25] !== g || n[26] !== c || n[27] !== r ? (A = N => {
    !r || !t || (f.trackEvent("agent_layout.open_agent_in_new_window_clicked", {
      source: N?.source ?? "agent_header",
      ...(N?.keybinding !== void 0 ? {
        keybinding: N.keybinding
      } : {})
    }), g.openChatPopout(t.header.id).catch(O => {
      c.error("[AgentPanel] Failed to open chat in new window:", O);
    }));
  }, n[23] = t, n[24] = f, n[25] = g, n[26] = c, n[27] = r, n[28] = A) : A = n[28];
  const P = A;
  let M;
  return n[29] !== I || n[30] !== b || n[31] !== S || n[32] !== P || n[33] !== w || n[34] !== r ? (M = {
    duplicate: b,
    exportChat: S,
    shareChat: w,
    copyMessages: I,
    openInNewWindow: P,
    openInNewWindowEnabled: r
  }, n[29] = I, n[30] = b, n[31] = S, n[32] = P, n[33] = w, n[34] = r, n[35] = M) : M = n[35], M;
}
import { jsx as EzI } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Hjb = nzI(void 0);
function IzI(t) {
  const e = tzI(6),
    {
      onSelectAgent: n,
      children: i
    } = t,
    r = _l("glass.enable_open_agent_in_window");
  let s;
  e[0] !== n || e[1] !== r ? (s = {
    onSelectAgent: n,
    openInNewWindowEnabled: r
  }, e[0] = n, e[1] = r, e[2] = s) : s = e[2];
  const o = s;
  let a;
  return e[3] !== i || e[4] !== o ? (a = EzI(Hjb.Provider, {
    value: o,
    children: i
  }), e[3] = i, e[4] = o, e[5] = a) : a = e[5], a;
}
function Wjb(t) {
  const e = xzI();
  return TzI(t, e);
}
function xzI() {
  const t = izI(Hjb);
  if (t === void 0) throw new Error("useAgentActions must be used within an AgentActionsProvider");
  return t;
}
E(), Rt(), zo(), CR(), g_(), xS(), Hl(), ME(), nce(), IRt(), KI(), O_(), oS(), Ug(), Ss(), I2(), yR(), zd(), Bh(), VHi(), DY_(), pdc(), CL(), o6(), gJv(), t5s(), n7e(), FUi(), t1e(), k1(), Fj_(), Hzv(), Qzv(), YTe(), d8i(), pu(), yRt(), k$_(), dyc(), HM(), MUi(), tjs();
import { useCallback as CT, useEffect as uNe, useLayoutEffect as Tru, useMemo as kH, useRef as $mt, useState as MZi, useSyncExternalStore as AzI } from "./react-runtime/react/esm-index-production.js";
E(), S_(), O_(), DBe(), BBe(), eee(), mm();
function RzI(t) {
  return t?.skipAgentVisit !== !0;
}
function Gjb(t) {
  return t?.markAgentReadOnOpen === !0;
}
function PzI(t, e) {
  return (t.text?.trim().length ?? 0) > 0 || (t.richText?.trim().length ?? 0) > 0 ? !0 : e?.includeSelectedMedia === !1 ? !1 : t.selectedMediaCount > 0;
}
function Eru(t, e) {
  const n = t.composerDataHandle.data;
  return PzI({
    text: n.text,
    richText: n.richText,
    selectedMediaCount: (n.context?.selectedImages?.length ?? 0) + (n.context?.selectedVideos?.length ?? 0)
  }, e);
}
function MzI(t) {
  return tEe(t.sourceMode, {
    multitaskEnabled: t.multitaskModeEnabled
  });
}
function DzI(t) {
  return t.pendingPrompt !== void 0 ? !0 : Eru(t.emptyStateDraft);
}
function NzI(t) {
  return t.transientHeaderGapAgentId !== void 0 && t.transientHeaderGapAgentId === t.selectedAgentId;
}
function LzI(t) {
  return !t.selectedAgent || t.transientHeaderGapAgentId !== t.selectedAgent.agentId ? !1 : t.hasSelectedAgentHeader || t.selectedAgent.status === "loaded";
}
function OzI(t, e, n) {
  return !t || e ? !1 : t.status === "loaded" ? !0 : n;
}
function FzI(t, e, n) {
  return !t || t.status === "loaded" || t.status === "error" ? !1 : OzI(t, e, n);
}
function BzI(t) {
  return t === "configuration";
}
function UzI(t, e, n) {
  e !== "configuration" && t.setEditorPanelVisibilityForAgent(n, !1), t.syncEditorPanelVisibilityForAgent(n);
}
function jzI(t, e) {
  const n = e ? t.getSnapshot().editorPanelVisible : void 0;
  t.syncEditorPanelVisibilityForAgent(void 0), n !== void 0 && t.getSnapshot().editorPanelVisible !== n && t.setEditorPanelVisibility({
    source: "transient",
    visible: n
  });
}
function $zI(t, e, n, i) {
  if (n === "configuration" || n === "main-bot" || !t) return e;
  switch (t.status) {
    case "loaded":
      return t.reference;
    case "loading":
      return i(t.agentId)?.environment.value.id === e.header.environment.value.id ? e : void 0;
    case "error":
      return;
    default:
      return t;
  }
}
function qjb({
  editorPanelType: t,
  resolvedAgentReference: e,
  resolvedAgentEnvironment: n,
  isAgentLoading: i,
  isComposerWorktreeMissing: r
}) {
  return t === "none" ? !0 : t === "main-bot" || i || !e ? !1 : r ? !0 : e.header.source === "draft" && _b(n);
}
function zjb(t) {
  return t.find(e => e.source === "local" && !Sme(e)) ?? t.find(e => !Sme(e)) ?? t[0];
}
function Vjb(t, e, n) {
  if (t.size !== 0) for (const i of e) {
    if (i.remoteAuthority !== void 0 || hVe(i) || HRt(i.workspaceIdentifier, n)) continue;
    if ((i.repoUrls ?? []).some(s => t.has(tf(s)))) return i;
  }
}
function Kjb(t, e, n) {
  const i = n?.removedRecentProjects ?? [];
  if (t.type === "new") {
    if (t.environment.noRepoCloud === !0 || n?.recentlyOpenedWorkspaceProjects === void 0) return t;
    const r = new Set([...(n.repoUrls ?? []), t.environment.id].map(o => tf(o)).filter(o => o.length > 0)),
      s = Vjb(r, n.recentlyOpenedWorkspaceProjects, i);
    return s ? {
      type: "existing",
      environment: s.workspaceIdentifier
    } : t;
  }
  if (t.type === "existing") {
    if (_b(t.environment)) {
      const l = (n?.repoUrls ?? t.repoUrls ?? []).map(c => c.trim()).filter(c => c.length > 0);
      return {
        type: "existing",
        environment: e,
        ...(l.length > 0 ? {
          repoUrls: l
        } : {})
      };
    }
    const r = ZJ(t.environment),
      s = HRt(t.environment, i);
    if (!r && !s) return t;
    const o = new Set((n?.repoUrls ?? []).map(l => tf(l)).filter(l => l.length > 0)),
      a = n?.recentlyOpenedWorkspaceProjects !== void 0 ? Vjb(o, n.recentlyOpenedWorkspaceProjects, i) : void 0;
    return a ? {
      type: "existing",
      environment: a.workspaceIdentifier
    } : r ? {
      type: "existing",
      environment: e
    } : t;
  }
  return t;
}
A$_(), s2c(), GPt(), E(), z7n(), xc(), dy(), m7(), Yn();
import { c as HzI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as WzI, useRef as GzI } from "./react-runtime/react/esm-index-production.js";
function qzI(t) {
  t.notify({
    severity: ii.Success,
    message: kHg,
    id: lm.newProjectOriginReady,
    toastDurationMs: 6e3,
    closeNotificationOnToastDismiss: !0
  });
}