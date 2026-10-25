function tHT(t) {
  const e = Hin(35),
    {
      agentWorkspace: n,
      backgroundShellItems: i,
      backgroundShellTitleById: r,
      onKillBackgroundShell: s,
      onOpenBackgroundShell: o,
      onOpenTerminal: a,
      rows: l
    } = t,
    c = l.length + i.length,
    u = K$T(c > 0),
    d = j2c(c);
  let h, p, f, g;
  if (e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== u || e[4] !== s || e[5] !== o || e[6] !== a || e[7] !== d.visibleCount || e[8] !== l || e[9] !== c) {
    const y = l.slice(0, d.visibleCount),
      S = i.slice(0, Math.max(0, d.visibleCount - l.length));
    let k;
    e[14] !== c ? (k = _in(c, {
      one: "Terminal",
      other: "Terminals"
    }), e[14] = c, e[15] = k) : k = e[15];
    const w = k;
    h = Z$T, p = w;
    let T;
    e[16] !== n || e[17] !== r || e[18] !== u || e[19] !== a ? (T = A => y1e(J$T, {
      agentWorkspace: n,
      backgroundShellTitleById: r,
      nowMs: u,
      onOpenTerminal: a,
      row: A
    }, A.terminalId), e[16] = n, e[17] = r, e[18] = u, e[19] = a, e[20] = T) : T = e[20], f = y.map(T);
    let I;
    e[21] !== u || e[22] !== s || e[23] !== o ? (I = A => y1e(eHT, {
      item: A,
      nowMs: u,
      onKillBackgroundShell: s,
      onOpenBackgroundShell: o
    }, `shell:${A.id}`), e[21] = u, e[22] = s, e[23] = o, e[24] = I) : I = e[24], g = S.map(I), e[0] = n, e[1] = i, e[2] = r, e[3] = u, e[4] = s, e[5] = o, e[6] = a, e[7] = d.visibleCount, e[8] = l, e[9] = c, e[10] = h, e[11] = p, e[12] = f, e[13] = g;
  } else h = e[10], p = e[11], f = e[12], g = e[13];
  let _;
  e[25] !== d.nextPageCount || e[26] !== d.showMore || e[27] !== d.visibleCount ? (_ = d.nextPageCount > 0 ? y1e(Sjs, {
    ariaLabel: `Show ${d.nextPageCount} more ${d.nextPageCount === 1 ? "terminal" : "terminals"}`,
    onShowMore: d.showMore,
    revealedCount: d.visibleCount
  }) : null, e[25] = d.nextPageCount, e[26] = d.showMore, e[27] = d.visibleCount, e[28] = _) : _ = e[28];
  let b;
  return e[29] !== h || e[30] !== p || e[31] !== f || e[32] !== g || e[33] !== _ ? (b = XDc(h, {
    title: p,
    children: [f, g, _]
  }), e[29] = h, e[30] = p, e[31] = f, e[32] = g, e[33] = _, e[34] = b) : b = e[34], b;
}
var x7n,
  nHT = L({
    "background-work-platter.react.js"() {
      "use strict";

      E(), gEe(), Rt(), UC(), XQt(), MP(), PDe(), Yn(), Wen(), kjs(), $Hi(), Ace(), x7n = {
        row: {
          "--agent-panel-background-work-elapsed-opacity": "glass-q7b91a glass-zcf47r",
          "--agent-panel-background-work-actions-pointer-events": "glass-183snha glass-5mly8l",
          kVAEAm: "glass-1n2onr6",
          kkrTdU: "glass-1ypdohk",
          kfSwDN: "glass-87ps6o",
          $$css: !0
        },
        rowMain: {
          kOIVth: "glass-11twubx",
          $$css: !0
        },
        rowLabel: {
          kzQI83: "glass-1c4vz4f",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-dl72j9",
          $$css: !0
        },
        elapsed: {
          kzQI83: "glass-1c4vz4f",
          kmuXW: "glass-2lah0s",
          kCS8Yb: "glass-dl72j9",
          k7Eaqz: "glass-euugli",
          kXHlph: "glass-6ikm8r",
          kORKVm: "glass-10wlt62",
          kg5iWk: "glass-lyipyv",
          khDVqt: "glass-uxw1ft",
          kcqcaj: "glass-ss6m8b",
          k1ekBW: "glass-19991ni",
          kIyJzY: "glass-7pq1vu",
          kAMwcw: "glass-wji4o3",
          kSiTet: "glass-1r8zzp3",
          $$css: !0
        },
        hoverActions: {
          kVAEAm: "glass-10l6tqk",
          kCIrl2: "glass-7zl9wm",
          kfzvcC: "glass-gwlbzj",
          $$css: !0
        }
      };
    }
  });
import { c as iHT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as yz_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function rHT(t) {
  const e = iHT(15),
    {
      expanded: n,
      isRunning: i,
      onClick: r,
      terminalCount: s
    } = t,
    o = i === void 0 ? !1 : i;
  if (s === 0) return null;
  const a = String(s);
  let l;
  e[0] !== a ? (l = D("glass.agentPanel.terminalTabPill.open", "Open terminals ({0})", a), e[0] = a, e[1] = l) : l = e[1];
  const c = l;
  let u;
  e[2] !== s ? (u = s === 1 ? D("glass.agentPanel.terminalTabPill.noun", "Terminal") : D("glass.agentPanel.terminalTabPill.nounPlural", "Terminals"), e[2] = s, e[3] = u) : u = e[3];
  const d = u;
  let h;
  e[4] !== o ? (h = o ? yz_(swe, {
    rootStyle: Sz_.pillLoadingIcon,
    shape: "sine_3x3",
    size: "xs",
    syncAnimationInstanceKey: "glass-terminal-tab-pill-loader"
  }) : void 0, e[4] = o, e[5] = h) : h = e[5];
  let p;
  e[6] !== s ? (p = enT(s), e[6] = s, e[7] = p) : p = e[7];
  let f;
  return e[8] !== n || e[9] !== d || e[10] !== r || e[11] !== h || e[12] !== p || e[13] !== c ? (f = yz_(eXe, {
    "aria-expanded": n,
    "aria-label": c,
    className: "agent-panel-composer-pill",
    color: "primary",
    "data-component": "glass-terminal-tab-pill",
    leadingContent: h,
    onClick: r,
    selected: n,
    supplemental: p,
    title: c,
    variant: "ghost",
    children: d
  }), e[8] = n, e[9] = d, e[10] = r, e[11] = h, e[12] = p, e[13] = c, e[14] = f) : f = e[14], f;
}
var Sz_,
  sHT = L({
    "glass-terminal-tab-pill.react.js"() {
      "use strict";

      E(), Rt(), Lt(), NMt(), tXe(), Sz_ = {
        pillLoadingIcon: {
          kMwMTN: "glass-1lbmi28",
          $$css: !0
        }
      };
    }
  });
import { jsx as kz_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function oHT({
  actions: t,
  agentWorkspace: e,
  model: n
}) {
  return ({
    close: i
  }) => kz_(tHT, {
    agentWorkspace: e,
    backgroundShellItems: n.backgroundShellItems,
    backgroundShellTitleById: n.backgroundShellTitleById,
    onKillBackgroundShell: t.killBackgroundShell,
    onOpenBackgroundShell: r => {
      t.openBackgroundShell(r), i();
    },
    onOpenTerminal: r => {
      t.openTerminal(r), i();
    },
    rows: n.terminalRows
  });
}
function aHT({
  actions: t,
  agentWorkspace: e,
  eventKey: n,
  isRunning: i,
  model: r
}) {
  const s = oHT({
      actions: t,
      agentWorkspace: e,
      model: r
    }),
    o = {
      available: r.count > 0,
      content: s,
      eventKey: n,
      id: "background-work-platter",
      presentation: {
        anchor: ({
          expanded: a,
          toggle: l
        }) => kz_(rHT, {
          expanded: a,
          isRunning: i,
          onClick: l,
          terminalCount: r.count
        }),
        autoOpen: !1,
        type: "anchored"
      }
    };
  return {
    count: r.count,
    descriptor: o,
    isRunning: i
  };
}
var lHT = L({
  "background-work-surface-hosts.react.js"() {
    "use strict";

    E(), nHT(), sHT();
  }
});
import { c as cHT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function uHT(t) {
  const e = cHT(25),
    {
      agentReference: n,
      agentWorkspace: i,
      onOpenTerminal: r,
      scopeKey: s
    } = t,
    o = F$T(i, n),
    a = Np(i, dre),
    l = $y(i, WD),
    c = R2c(l);
  let u;
  e[0] !== o ? (u = o.map(dHT).join(","), e[0] = o, e[1] = u) : u = e[1];
  const d = u;
  let h;
  if (e[2] !== a || e[3] !== d) {
    e: {
      const M = new Set();
      if (!a && d === "") {
        h = M;
        break e;
      }
      for (const N of a?.instances ?? []) {
        const O = ucc(N);
        O !== void 0 && M.add(O);
      }
      h = M;
    }
    e[2] = a, e[3] = d, e[4] = h;
  } else h = e[4];
  const p = h,
    f = n?.composerDataHandle.composerId;
  let g;
  e[5] !== c || e[6] !== p || e[7] !== f || e[8] !== o ? (g = W$T({
    backgroundWorkItems: c,
    composerId: f,
    representedBackgroundShellIds: p,
    terminalRows: o
  }), e[5] = c, e[6] = p, e[7] = f, e[8] = o, e[9] = g) : g = e[9];
  const _ = g,
    y = j$T(i, o) || _.backgroundShellItems.length > 0;
  let S;
  e[10] !== _.stableIds || e[11] !== s ? (S = {
    prefix: "terminals",
    scopeKey: s,
    stableIds: _.stableIds
  }, e[10] = _.stableIds, e[11] = s, e[12] = S) : S = e[12];
  const k = tE(S);
  let w;
  e[13] !== l ? (w = M => {
    l !== void 0 && l.killBackgroundWork(M);
  }, e[13] = l, e[14] = w) : w = e[14];
  const T = w;
  let I;
  e[15] !== l ? (I = M => {
    l !== void 0 && l.openBackgroundShell(M.id);
  }, e[15] = l, e[16] = I) : I = e[16];
  const A = I;
  let P;
  return e[17] !== i || e[18] !== k || e[19] !== y || e[20] !== T || e[21] !== _ || e[22] !== r || e[23] !== A ? (P = aHT({
    actions: {
      killBackgroundShell: T,
      openBackgroundShell: A,
      openTerminal: r
    },
    agentWorkspace: i,
    eventKey: k,
    isRunning: y,
    model: _
  }), e[17] = i, e[18] = k, e[19] = y, e[20] = T, e[21] = _, e[22] = r, e[23] = A, e[24] = P) : P = e[24], P;
}
function dHT(t) {
  return `${t.section}:${t.terminalId}`;
}
var hHT = L({
  "use-background-work-surface.react.js"() {
    "use strict";

    E(), MO(), H$T(), Yn(), gEe(), Wen(), tQ(), G$T(), lHT(), w7_();
  }
});
function pHT(t) {
  let e = t,
    n = 0;
  const i = new Set(),
    r = () => {
      for (const s of [...i]) s();
    };
  return {
    get: () => e,
    subscribe: s => (i.add(s), () => {
      i.delete(s);
    }),
    set: s => {
      s !== e && (e = s, r());
    },
    replaceSilently: s => {
      e = s, n += 1;
    },
    epoch: () => n,
    notify: r
  };
}
var mHT = L({
  "editor-text-store.js"() {
    "use strict";

    E();
  }
});
import { c as fHT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as gHT, useState as vHT, useSyncExternalStore as wz_ } from "./react-runtime/react/esm-index-production.js";
function _HT(t) {
  const e = fHT(15),
    [n] = vHT(bHT);
  let i;
  e[0] !== n ? (i = () => {
    n.replaceSilently("");
  }, e[0] = n, e[1] = i) : i = e[1], _2c(t, i);
  const r = wz_(n.subscribe, n.epoch);
  let s, o;
  e[2] !== r || e[3] !== n ? (s = () => {
    r > 0 && n.notify();
  }, o = [r, n], e[2] = r, e[3] = n, e[4] = s, e[5] = o) : (s = e[4], o = e[5]), gHT(s, o);
  let a;
  e[6] !== r || e[7] !== n ? (a = h => {
    n.epoch() === r && n.set(h);
  }, e[6] = r, e[7] = n, e[8] = a) : a = e[8];
  const l = a;
  let c;
  e[9] !== n ? (c = () => n.get().trim() === "", e[9] = n, e[10] = c) : c = e[10];
  const u = wz_(n.subscribe, c);
  let d;
  return e[11] !== l || e[12] !== u || e[13] !== n ? (d = {
    isEmpty: u,
    textStore: n,
    handleTextChange: l
  }, e[11] = l, e[12] = u, e[13] = n, e[14] = d) : d = e[14], d;
}
function bHT() {
  return pHT("");
}
var yHT = L({
  "use-followup-chrome-editor-text.react.js"() {
    "use strict";

    E(), mHT(), b2c();
  }
});
import { c as SHT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function kHT(t) {
  const e = SHT(27),
    {
      agentReference: n,
      recentProjects: i,
      includeGitRepoProjects: r
    } = t,
    s = Qe($1),
    o = Qe(tg),
    {
      repoUrls: a
    } = G$(n?.header);
  let l;
  e[0] !== s || e[1] !== r ? (l = {
    allowCachedGitRepoProjects: r,
    cloudEnvService: s,
    includeGitRepoProjects: r
  }, e[0] = s, e[1] = r, e[2] = l) : l = e[2];
  const {
    resolvedCloudProjects: c
  } = e1e(l);
  let u;
  e: {
    if (!n) {
      u = void 0;
      break e;
    }
    let w;
    e[3] !== n.header.targetEnvironment || e[4] !== a || e[5] !== c || e[6] !== o ? (w = jX(n.header.targetEnvironment, c, o, a), e[3] = n.header.targetEnvironment, e[4] = a, e[5] = c, e[6] = o, e[7] = w) : w = e[7], u = w;
  }
  const d = u;
  let h;
  e[8] !== i || e[9] !== c || e[10] !== d ? (h = {
    selectedTarget: d,
    cloudProjects: c,
    recentProjects: i
  }, e[8] = i, e[9] = c, e[10] = d, e[11] = h) : h = e[11];
  const {
    runInCloudTarget: p
  } = rVv(h);
  let f;
  e[12] !== n || e[13] !== p ? (f = p !== void 0 && n !== void 0 ? jAt(p, n.header) : p, e[12] = n, e[13] = p, e[14] = f) : f = e[14];
  const g = f,
    {
      cloudAvailability: _
    } = lyc(d);
  let b;
  e[15] !== _ || e[16] !== g ? (b = a4v({
    cloudAvailability: _,
    runInCloudTarget: g
  }), e[15] = _, e[16] = g, e[17] = b) : b = e[17];
  const y = b;
  let S;
  e[18] !== _ ? (S = poc(_), e[18] = _, e[19] = S) : S = e[19];
  let k;
  return e[20] !== _ || e[21] !== y || e[22] !== c || e[23] !== g || e[24] !== d || e[25] !== S ? (k = {
    resolvedCloudProjects: c,
    selectedTarget: d,
    runInCloudTarget: g,
    cloudAvailability: _,
    exposedCloudEntrypointTarget: y,
    hasCloudEntrypointGithubRemote: S
  }, e[20] = _, e[21] = y, e[22] = c, e[23] = g, e[24] = d, e[25] = S, e[26] = k) : k = e[26], k;
}
var wHT = L({
  "use-followup-cloud-entrypoints.react.js"() {
    "use strict";

    E(), xS(), Bh(), FUi(), t1e(), v7i(), GG(), Yn(), k2t(), mm();
  }
});
import { c as Cz_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Tz_({
  bubbleId: t,
  toolCallId: e,
  bubbleData: n
}) {
  const i = n.params;
  if (!i) return null;
  const r = n.additionalData,
    s = r?.currentSelections ?? xz_,
    o = r?.freeformTexts ?? Az_,
    a = r?.freeformRichTexts ?? Rz_;
  return {
    toolCallId: e,
    bubbleId: t,
    params: i,
    interactionQueryId: r?.interactionQueryId,
    initialSelections: s,
    initialFreeformTexts: o,
    initialFreeformRichTexts: a
  };
}
function CHT(t) {
  const e = t.data.capabilities?.find(n => n.type === lo.TOOL_FORMER);
  if (e instanceof GOn) return e;
}
function uHs(t) {
  const e = CHT(t);
  if (!e) return;
  const n = Object.values(e.pendingDecisions().pendingDecisions).reverse().find(r => r.blocking && r.clientSideTool === St.ASK_QUESTION);
  if (!n) return;
  const i = KPf(e, n.toolCallId);
  return i ? Tz_(i) : null;
}
function THT(t) {
  if (!t) return null;
  const e = uHs(t);
  if (e !== void 0) return e;
  const n = ERi(t);
  return n ? Tz_(n) : null;
}
function Ez_(t) {
  t[g4];
}
function EHT(t) {
  const e = [],
    n = t.data.conversationMap;
  if (!n) return e;
  const i = l => {
      const c = n[l]?.toolFormerData;
      if (c?.tool !== St.TASK_V2) return;
      const d = c.additionalData?.subagentComposerId?.trim();
      d && e.push(d);
      const h = c.toolCallId?.trim();
      h && e.push(`${lIt}${h}`);
    },
    r = t.data.fullConversationHeadersOnly ?? [];
  Ez_(r);
  const s = Jc(r),
    o = Jc(n);
  for (let l = 0, c = s.length; l < c; l++) {
    const u = s[l],
      d = u?.bubbleId;
    if (!d) continue;
    const h = u.grouping?.toolFormerTool,
      p = h === St.TASK_V2,
      f = h !== void 0 && !p,
      g = h === void 0 && u.grouping?.toolDisplayComputed === !0;
    f || g || !(p || o[d]?.toolFormerData?.tool === St.TASK_V2) || i(d);
  }
  Reflect.ownKeys(n);
  let a;
  for (const l of Object.keys(o)) o[l]?.toolFormerData?.tool === St.TASK_V2 && (a ??= new Set(s.map(u => u?.bubbleId)), !a.has(l) && i(l));
  return e;
}
function IHT(t, e, n = !1) {
  if (!e) return;
  const i = new Set([e]),
    r = [e];
  let s = 0;
  for (; r.length > 0;) {
    const o = r.shift(),
      a = t.getHandleIfLoadedReactive(o);
    if (!a) continue;
    if (s += 1, s > Pz_) return;
    if (o !== e && !(n && wc(o))) {
      const d = uHs(a);
      if (d != null) return o;
    }
    const c = a.data.subagentComposerIds,
      u = [];
    if (c && c.length > 0) {
      Ez_(c);
      for (const d of Jc(c)) u.push(d);
    }
    u.push(...EHT(a));
    for (const d of u) {
      if (i.size >= Mz_) break;
      const h = d.trim();
      h.length === 0 || i.has(h) || (i.add(h), r.push(h));
    }
  }
}
function xHT(t) {
  const e = Cz_(30),
    {
      composerDataService: n,
      composerChatService: i,
      surfaceAgentId: r,
      enabled: s,
      skipCloudDescendants: o
    } = t,
    a = o === void 0 ? !1 : o;
  let l;
  e[0] !== s || e[1] !== a || e[2] !== r ? (l = w => s ? IHT(w, r, a) : void 0, e[0] = s, e[1] = a, e[2] = r, e[3] = l) : l = e[3];
  const c = O2(n, l);
  let u;
  e[4] !== c ? (u = w => {
    if (c === void 0) return null;
    const T = w.getHandleIfLoadedReactive(c);
    return T ? uHs(T) ?? null : null;
  }, e[4] = c, e[5] = u) : u = e[5];
  const d = zl(n, u);
  let h;
  e[6] !== d || e[7] !== c ? (h = w => c === void 0 || d === null ? void 0 : J2n(w, c)?.name?.trim() || void 0, e[6] = d, e[7] = c, e[8] = h) : h = e[8];
  const p = zl(n, h);
  let f;
  e[9] !== n || e[10] !== d || e[11] !== c ? (f = (w, T, I) => {
    if (!c || !d) return;
    const A = n.getHandleIfLoaded(c);
    A && Ovl(A, d, {
      selections: w,
      freeformTexts: T,
      freeformRichTexts: I
    });
  }, e[9] = n, e[10] = d, e[11] = c, e[12] = f) : f = e[12];
  const g = f;
  let _;
  e[13] !== i || e[14] !== n || e[15] !== d || e[16] !== c ? (_ = async (w, T, I) => {
    if (!c || !d) return !1;
    const A = n.getHandleIfLoaded(c);
    return A ? YPf({
      handle: A,
      composerChatService: i,
      questionnaire: d,
      draft: {
        selections: w,
        freeformTexts: T,
        freeformRichTexts: I
      },
      persistDecision: () => n.manuallyPersistComposerOrThrow(c)
    }) : !1;
  }, e[13] = i, e[14] = n, e[15] = d, e[16] = c, e[17] = _) : _ = e[17];
  const b = _;
  let y;
  e[18] !== i || e[19] !== n || e[20] !== d || e[21] !== c ? (y = async () => {
    if (!c || !d) return;
    const w = n.getHandleIfLoaded(c);
    w && (await XPf({
      handle: w,
      composerChatService: i,
      questionnaire: d,
      persistDecision: () => n.manuallyPersistComposerOrThrow(c)
    }));
  }, e[18] = i, e[19] = n, e[20] = d, e[21] = c, e[22] = y) : y = e[22];
  const S = y;
  let k;
  return e[23] !== d || e[24] !== g || e[25] !== S || e[26] !== c || e[27] !== p || e[28] !== b ? (k = {
    pendingQuestionnaire: d,
    saveDraft: g,
    submit: b,
    skip: S,
    sourceAgentId: c,
    sourceAgentName: p
  }, e[23] = d, e[24] = g, e[25] = S, e[26] = c, e[27] = p, e[28] = b, e[29] = k) : k = e[29], k;
}
function AHT(t) {
  return t ? uHs(t) ?? null : null;
}
function Iz_(t) {
  const e = Cz_(14),
    {
      agentReference: n,
      liveDecisionOnly: i
    } = t,
    r = i === void 0 ? !1 : i,
    s = zl(n?.composerDataHandle, r ? AHT : THT);
  let o;
  e[0] !== n || e[1] !== s ? (o = (p, f, g) => {
    !n || !s || n.savePendingQuestionnaireDraft(s, {
      selections: p,
      freeformTexts: f,
      freeformRichTexts: g
    });
  }, e[0] = n, e[1] = s, e[2] = o) : o = e[2];
  const a = o;
  let l;
  e[3] !== n || e[4] !== s ? (l = async (p, f, g) => !n || !s ? !1 : n.submitPendingQuestionnaire(s, {
    selections: p,
    freeformTexts: f,
    freeformRichTexts: g
  }), e[3] = n, e[4] = s, e[5] = l) : l = e[5];
  const c = l;
  let u;
  e[6] !== n || e[7] !== s ? (u = async () => {
    !n || !s || (await n.skipPendingQuestionnaire(s));
  }, e[6] = n, e[7] = s, e[8] = u) : u = e[8];
  const d = u;
  let h;
  return e[9] !== s || e[10] !== a || e[11] !== d || e[12] !== c ? (h = {
    pendingQuestionnaire: s,
    saveDraft: a,
    submit: c,
    skip: d
  }, e[9] = s, e[10] = a, e[11] = d, e[12] = c, e[13] = h) : h = e[13], h;
}
var xz_,
  Az_,
  Rz_,
  Pz_,
  Mz_,
  RHT = L({
    "use-pending-questionnaire.react.js"() {
      "use strict";

      E(), _i(), D1(), og(), Lu(), mp(), fZl(), cIt(), Lps(), XKt(), zf(), xz_ = {}, Az_ = {}, Rz_ = {}, Pz_ = 32, Mz_ = 256;
    }
  });
import { c as Dz_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as PHT } from "./react-runtime/react/esm-index-production.js";
function MHT(t) {
  return t.state.pendingQuestionnaire !== null;
}
function DHT(t, e) {
  const {
      picked: n,
      surface: i,
      descendant: r,
      cloud: s
    } = t,
    a = (e ? [n, i, r, ...s] : [i, n, r, ...s]).find(MHT);
  return a === void 0 ? {
    state: i.state,
    sourceAgentName: void 0,
    sourceAgentId: void 0
  } : {
    state: a.state,
    sourceAgentName: a.sourceAgentName,
    sourceAgentId: a.sourceAgentId
  };
}
function NHT(t, e) {
  const n = t.map(s => s !== null && e.includes(s) ? s : null),
    i = e.filter(s => !n.includes(s)),
    r = n.map(s => s ?? i.shift() ?? null);
  return r.every((s, o) => s === t[o]) ? t : r;
}
function dHs(t) {
  const e = Dz_(11),
    n = tq(t ?? void 0),
    i = n.kind === "ready" ? n.agentReference : void 0;
  let r;
  e[0] !== t ? (r = t !== null && !wc(t), e[0] = t, e[1] = r) : r = e[1];
  let s;
  e[2] !== i || e[3] !== r ? (s = {
    agentReference: i,
    liveDecisionOnly: r
  }, e[2] = i, e[3] = r, e[4] = s) : s = e[4];
  const o = Iz_(s),
    a = Gm(i?.header.name);
  let l;
  e[5] !== a ? (l = a?.trim() || void 0, e[5] = a, e[6] = l) : l = e[6];
  const c = t ?? void 0;
  let u;
  return e[7] !== o || e[8] !== l || e[9] !== c ? (u = {
    state: o,
    sourceAgentName: l,
    sourceAgentId: c
  }, e[7] = o, e[8] = l, e[9] = c, e[10] = u) : u = e[10], u;
}
function LHT(t) {
  const e = Dz_(22),
    {
      agentReference: n,
      composerChatService: i,
      composerDataService: r,
      pickedChildId: s,
      previewOpen: o,
      waitingCloudChildIds: a
    } = t;
  let l;
  e[0] !== n ? (l = {
    agentReference: n
  }, e[0] = n, e[1] = l) : l = e[1];
  const c = Iz_(l),
    u = dHs(s),
    d = yb("glass_cloud_child_question_answered_in_child", a.length > 0),
    h = n?.header.id,
    p = c.pendingQuestionnaire === null && u.state.pendingQuestionnaire === null;
  let f;
  e[2] !== d || e[3] !== i || e[4] !== r || e[5] !== h || e[6] !== p ? (f = {
    composerDataService: r,
    composerChatService: i,
    surfaceAgentId: h,
    enabled: p,
    skipCloudDescendants: d
  }, e[2] = d, e[3] = i, e[4] = r, e[5] = h, e[6] = p, e[7] = f) : f = e[7];
  const g = xHT(f),
    [_, b] = PHT(Lz_);
  let y;
  e[8] !== d || e[9] !== a ? (y = d ? [] : a, e[8] = d, e[9] = a, e[10] = y) : y = e[10];
  let S;
  e[11] !== _ || e[12] !== y ? (S = NHT(_, y), e[11] = _, e[12] = y, e[13] = S) : S = e[13];
  const k = S;
  k !== _ && b(k);
  const w = dHs(k[0]),
    T = dHs(k[1]),
    I = dHs(k[2]);
  let A;
  if (e[14] !== g || e[15] !== u || e[16] !== o || e[17] !== c || e[18] !== w || e[19] !== T || e[20] !== I) {
    const P = [w, T, I];
    A = DHT({
      picked: u,
      surface: {
        state: c,
        sourceAgentName: void 0,
        sourceAgentId: void 0
      },
      descendant: {
        state: g,
        sourceAgentName: g.sourceAgentName,
        sourceAgentId: g.sourceAgentId
      },
      cloud: P
    }, o), e[14] = g, e[15] = u, e[16] = o, e[17] = c, e[18] = w, e[19] = T, e[20] = I, e[21] = A;
  } else A = e[21];
  return A;
}
var Nz_,
  Lz_,
  OHT = L({
    "use-questionnaire-source.react.js"() {
      "use strict";

      E(), mp(), pu(), RHT(), kd(), mee(), Nz_ = 3, Lz_ = Array.from({
        length: Nz_
      }, () => null);
    }
  });
async function FHT({
  experimentRefreshService: t,
  experimentService: e,
  identity: n,
  timeoutMs: i
}) {
  return (await UHT({
    experimentRefreshService: t,
    identity: n,
    timeoutMs: i
  })) && e.checkFeatureGate(hHs, {
    disableExposureLog: !0
  }) ? "modal" : "direct";
}
async function BHT({
  resolveFlow: t,
  openModal: e,
  releaseStartGuard: n,
  startDirect: i
}) {
  if ((await t()) === "modal") {
    n(), e();
    return;
  }
  await i();
}
function UHT({
  experimentRefreshService: t,
  identity: e,
  timeoutMs: n
}) {
  return t.isInitializedForIdentity(e) ? Promise.resolve(!0) : new Promise(i => {
    const r = new Pt(),
      s = o => {
        r.isDisposed || (r.dispose(), i(o));
      };
    r.add(t.onDidRefreshStatsigIdentity(() => {
      t.isInitializedForIdentity(e) && s(!0);
    })), r.add($l(() => s(!1), n)), Promise.all([t.whenStartupRefreshComplete(), t.whenAuthChangeRefreshComplete()]).then(() => s(t.isInitializedForIdentity(e)));
  });
}
var hHs,
  Oz_,
  Fz_ = L({
    "env-setup-pill-start-flow.js"() {
      "use strict";

      E(), Xn(), Ve(), hHs = "env_setup_new_flow_web", Oz_ = 3e3;
    }
  });
function jHT(t, e) {
  if (t === void 0) return e;
  if (e !== "unresolved") {
    if (CDt.delete(t), CDt.set(t, e), CDt.size > jz_) {
      const n = CDt.keys().next().value;
      n !== void 0 && CDt.delete(n);
    }
    return e;
  }
  return CDt.get(t) ?? e;
}
function $HT() {
  CDt.clear();
}
function HHT(t) {
  const e = t.environmentJson;
  return e !== void 0 && e.trim().length > 0 ? Bes(e) ? "configured" : "unconfigured" : t.environmentJsonEffectivelyEmpty ? "unconfigured" : "configured";
}
function WHT({
  version: t,
  settled: e
}) {
  return t !== void 0 ? HHT(t) : e ? void 0 : "unresolved";
}
function GHT(t) {
  if (t == null) return "unresolved";
  const e = t.environmentJson;
  return Bz_(t) || e === void 0 || e.trim().length === 0 || Bes(e) ? "configured" : "unconfigured";
}
function qHT({
  selectedBranchName: t,
  defaultBranchName: e
}) {
  return t === void 0 || t === e ? "HEAD" : t;
}
function zHT(t) {
  return t === void 0 ? "unresolved" : t === null ? "unconfigured" : Bes(t) ? "configured" : "unconfigured";
}
function Bz_(t) {
  const e = t.repoConfig,
    n = e?.environmentJsonLocation;
  return e === void 0 || n === void 0 || n.path.trim().length === 0 ? !1 : Vot(e.repos.map(i => i.repoUrl)).has(EM(n.repoUrl));
}
function VHT(t) {
  const e = new Map();
  for (const n of t) {
    const i = n.publicId.trim();
    i.length > 0 && n.environmentJson !== void 0 && !Bz_(n) && e.set(i, n.environmentJson);
  }
  return e;
}
function KHT({
  cloudProjects: t,
  environmentJsonByPublicId: e
}) {
  return e.size === 0 ? t : t.map(n => {
    if (n.type === "gitRepo") return n;
    const i = d4e(n);
    if (i === void 0) return n;
    const r = e.get(i);
    return r === void 0 ? n : {
      ...n,
      environmentJson: r
    };
  });
}
function YHT(t) {
  return typeof t != "string" || t.trim().length === 0 ? !1 : !Bes(t);
}
function Uz_({
  cloudProjects: t,
  selectedTargetRepoUrl: e,
  githubMirrorRepoUrl: n,
  mirrorGithubNodeId: i
}) {
  const r = t.filter(o => o.type !== "gitRepo" && !YHT(o.environmentJson)),
    s = Mps(e, r, {
      githubMirrorRepoUrl: n,
      mirrorGithubNodeId: i
    });
  return s !== void 0 && s.type !== "gitRepo";
}
function XHT({
  cloudProjects: t,
  cloudProjectsLoading: e,
  repoUrl: n,
  mirrorMatch: i,
  environmentJsonByPublicId: r
}) {
  return e || i.isGithubMirrorPending || r === void 0 ? "unresolved" : Uz_({
    cloudProjects: KHT({
      cloudProjects: t,
      environmentJsonByPublicId: r
    }),
    selectedTargetRepoUrl: n,
    githubMirrorRepoUrl: i.githubMirrorRepoUrl,
    mirrorGithubNodeId: i.mirrorGithubNodeId
  }) ? "configured" : "unconfigured";
}
function QHT({
  sessionVersion: t,
  boundEnvironment: e,
  savedEnvironment: n,
  repoEnvironmentFile: i
}) {
  return t !== void 0 ? t : e !== void 0 ? e : n === "configured" || i === "configured" ? "configured" : n === "unresolved" || i === "unresolved" ? "unresolved" : "unconfigured";
}
var jz_,
  CDt,
  pHs = L({
    "cloud-environment-presence.js"() {
      "use strict";

      E(), zo(), n7(), fV(), jz_ = 128, CDt = new Map();
    }
  });
import { c as ZHT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function JHT(t) {
  const e = ZHT(11),
    {
      repoUrl: n,
      githubMirrorRepoUrl: i,
      enabled: r
    } = t;
  let s;
  e[0] !== n ? (s = n.trim(), e[0] = n, e[1] = s) : s = e[1];
  const o = s,
    a = r && o.length > 0;
  let l;
  e[2] !== i || e[3] !== a || e[4] !== o ? (l = a ? [o, i ?? ""] : [], e[2] = i, e[3] = a, e[4] = o, e[5] = l) : l = e[5];
  let c;
  e[6] !== a || e[7] !== l ? (c = {
    includeEnvironmentJson: !0,
    filterRepoUrls: l,
    enabled: a
  }, e[6] = a, e[7] = l, e[8] = c) : c = e[8];
  const d = Gsc(c).data?.environments;
  let h;
  e: {
    if (!a) {
      h = $z_;
      break e;
    }
    let p;
    e[9] !== d ? (p = d === void 0 ? void 0 : VHT(d), e[9] = d, e[10] = p) : p = e[10], h = p;
  }
  return h;
}
var $z_,
  eWT = L({
    "use-fetched-environment-json-by-public-id.react.js"() {
      "use strict";

      E(), vdt(), pHs(), $z_ = new Map();
    }
  });
import { c as tWT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Hz_(t) {
  const e = tWT(19),
    {
      enabled: n,
      repoUrl: i,
      repoEnvironmentFileRefName: r,
      cloudProjects: s,
      cloudProjectsLoading: o,
      mirrorMatch: a,
      sessionBcId: l,
      boundEnvironmentPublicId: c
    } = t;
  let u;
  e[0] !== n ? (u = {
    enabled: n
  }, e[0] = n, e[1] = u) : u = e[1];
  const d = _3s(l, u),
    h = l === void 0 ? void 0 : WHT({
      version: d.data,
      settled: d.dataUpdatedAt > 0 || gVt(d.error)
    }),
    p = n && h === void 0 && c !== void 0;
  let f;
  e[2] !== c || e[3] !== p ? (f = {
    publicId: c,
    includeEnvironmentJson: !0,
    enabled: p
  }, e[2] = c, e[3] = p, e[4] = f) : f = e[4];
  const g = uFv(f),
    _ = c === void 0 ? void 0 : GHT(g.data),
    b = n && h === void 0 && c === void 0;
  let y;
  e[5] !== s || e[6] !== a.githubMirrorRepoUrl || e[7] !== a.mirrorGithubNodeId || e[8] !== b || e[9] !== i ? (y = b && Uz_({
    cloudProjects: s,
    selectedTargetRepoUrl: i,
    githubMirrorRepoUrl: a.githubMirrorRepoUrl,
    mirrorGithubNodeId: a.mirrorGithubNodeId
  }), e[5] = s, e[6] = a.githubMirrorRepoUrl, e[7] = a.mirrorGithubNodeId, e[8] = b, e[9] = i, e[10] = y) : y = e[10];
  let S;
  e[11] !== a.githubMirrorRepoUrl || e[12] !== i || e[13] !== y ? (S = {
    repoUrl: i,
    githubMirrorRepoUrl: a.githubMirrorRepoUrl,
    enabled: y
  }, e[11] = a.githubMirrorRepoUrl, e[12] = i, e[13] = y, e[14] = S) : S = e[14];
  const k = JHT(S),
    w = XHT({
      cloudProjects: s,
      cloudProjectsLoading: o,
      repoUrl: i,
      mirrorMatch: a,
      environmentJsonByPublicId: k
    }),
    T = b && w === "unconfigured";
  let I;
  e[15] !== r || e[16] !== i || e[17] !== T ? (I = {
    repoUrl: i,
    ref: r,
    enabled: T
  }, e[15] = r, e[16] = i, e[17] = T, e[18] = I) : I = e[18];
  const A = CGw(I);
  return n ? jHT(l, QHT({
    sessionVersion: h,
    boundEnvironment: _,
    savedEnvironment: w,
    repoEnvironmentFile: zHT(A.data)
  })) : "unresolved";
}
var Wz_ = L({
    "use-cloud-environment-presence.react.js"() {
      "use strict";

      E(), pf(), vdt(), pHs(), eWT();
    }
  }),
  Gz_,
  qz_,
  zz_,
  Vz_,
  nWT = L({
    "agent-demos-setup-constants.js"() {
      "use strict";

      E(), Gz_ = "Please set up the development environment for this codebase. Run the application(s) and demonstrate that the environment is working.", qz_ = "Continue setup", zz_ = "Get started", Vz_ = "Loading\u2026";
    }
  });
import { normalizeRepoUrlForEnvironmentIdentity as iWT } from "./workbench.anysphere-ui-automations.js";
function QDc({
  cloudTargetOnly: t = !1,
  cloudAgentsEligible: e,
  cloudAvailability: n,
  environmentPresence: i,
  selectedTarget: r,
  selectedTargetRepoUrl: s,
  repoKind: o
}) {
  return t && (r === void 0 || !eFn(r)) || QJt(r) || PNn(s, o) ? !1 : e && n.status === "available" && s.trim().length > 0 && i === "unconfigured";
}
function rWT(t) {
  return t.status === Io.ERROR || t.status === Io.EXPIRED;
}
function sWT({
  composers: t,
  normalizedSelectedRepoUrl: e,
  setupRepoUrls: n,
  selectedBranch: i,
  getHasSnapshot: r,
  githubMirrorRepoUrl: s,
  nowMs: o,
  maxResumeAgeMs: a = G1r
}) {
  return gWw({
    composers: t,
    normalizedSelectedRepoUrl: e,
    setupRepoUrls: n,
    singleRepoCandidateUrls: qes({
      primaryRepoUrl: e,
      githubMirrorRepoUrl: s
    }),
    selectedBranch: i,
    normalizeRepoUrl: iWT,
    isFailed: rWT,
    getHasSnapshot: r ?? (() => {}),
    nowMs: o,
    maxResumeAgeMs: a
  });
}
function oWT(t) {
  return t4s({
    type: "environment",
    environment: t
  });
}
var ZDc = L({
  "empty-state-agent-demos-setup-pill-utils.js"() {
    "use strict";

    E(), _a(), _2t(), zo(), Hu(), pBe(), Y2t(), Htn(), SL();
  }
});
import { useCallback as mHs, useEffect as aWT, useMemo as lWT, useRef as Kz_, useState as cWT } from "./react-runtime/react/esm-index-production.js";
function Yz_({
  repoUrl: t,
  repoUrls: e,
  enabled: n,
  selectedBranch: i,
  githubMirrorRepoUrl: r
}) {
  const s = DR(jyd, $yd),
    o = ze1(s),
    a = cre(),
    l = Qe(Lc),
    c = Qe(Om),
    u = cg(t),
    d = EGw({
      enabled: n
    }),
    h = d.data,
    {
      getHasSnapshot: p
    } = xGw(h ?? [], {
      enabled: n
    }),
    f = cN(),
    g = lWT(() => sWT({
      composers: h ?? [],
      normalizedSelectedRepoUrl: u,
      setupRepoUrls: e,
      selectedBranch: i,
      getHasSnapshot: p,
      githubMirrorRepoUrl: r,
      nowMs: f,
      maxResumeAgeMs: o
    })?.bcId, [h, u, e, i, p, r, o, f]),
    _ = n && d.isPending,
    [b, y] = cWT(!1),
    S = _ ? Vz_ : g ? qz_ : zz_,
    k = Kz_(!1),
    w = mHs(() => {
      k.current = !1, y(!1);
    }, []),
    T = Kz_(void 0);
  aWT(() => {
    const M = T.current;
    M !== void 0 && h?.some(N => N.bcId === M) && (T.current = void 0, w());
  }, [h, w]);
  const I = mHs(async (M, N) => {
      if (!k.current) {
        k.current = !0, y(!0);
        try {
          await M();
        } catch (O) {
          w(), Ra(O) || N?.(O);
        }
      }
    }, [w]),
    A = mHs(async ({
      repoUrl: M,
      repoUrls: N,
      userInstructions: O,
      extraOptions: U,
      runStartedMetadata: j
    }) => {
      const $ = U?.onCreateAccepted,
        H = U?.onCreateFailed,
        W = U?.onCreateCancelled,
        z = new df(),
        K = U?.cloudAgentName?.trim() || ie1(M);
      return {
        ref: await a.createAgent(re1(Gz_, O), MHg(N ?? [M]), {
          autoBranch: !0,
          modelConfig: c.getModelConfig("background-composer"),
          ...U,
          cloudAgentName: K,
          setupRun: {
            agentName: K,
            dontAllowReadingEnvironmentJsonFromDatabase: !0,
            environmentJsonOverride: "{}",
            runStartedMetadata: j
          },
          onCreateAccepted: Y => {
            try {
              $?.(Y), T.current = Y, TGw(), z.complete(void 0);
            } catch (Q) {
              throw z.error(Q), Q;
            }
          },
          onCreateFailed: Y => {
            try {
              H?.(Y);
            } finally {
              z.error(new Error("Environment setup agent creation failed"));
            }
          },
          onCreateCancelled: Y => {
            try {
              W?.(Y);
            } finally {
              z.cancel();
            }
          }
        }),
        accepted: z.p
      };
    }, [a, c]),
    P = mHs(async ({
      agentId: M,
      logTag: N,
      onResolved: O
    }) => {
      const U = await gin({
        agentRepositoryService: a,
        logService: l,
        agentId: M,
        logTag: N
      });
      U !== void 0 && O(U);
    }, [a, l]);
  return {
    existingSetupAgentId: g,
    isResolvingSetupComposers: _,
    isStarting: b,
    tooltipActionLabel: S,
    runExclusiveStart: I,
    releaseStartGuard: w,
    createEnvSetupAgent: A,
    continueEnvSetupRun: P
  };
}
var Xz_ = L({
  "use-glass-env-setup-run.react.js"() {
    "use strict";

    E(), _a(), zo(), Xn(), bi(), qf(), CL(), y7(), MP(), vdt(), Yn(), Cu(), Mee(), mm(), nWT(), ZDc();
  }
});
import { useCallback as uWT, useEffect as dWT, useLayoutEffect as hWT, useRef as pWT, useState as mWT } from "./react-runtime/react/esm-index-production.js";
function fWT({
  authId: t,
  repoUrl: e
}) {
  const n = cg(e);
  if (!(t.length === 0 || n.length === 0)) return KTt(`${Uh.RUNNING_SESSION_CLOUD_SETUP_CTA_LAST_ACTION_AT_MS}/${encodeURIComponent(n)}`, t);
}
function gWT({
  authId: t,
  repoUrl: e,
  storageService: n
}) {
  "use no memo";

  const i = fWT({
      authId: t,
      repoUrl: e
    }),
    [r, s] = KJ({
      storageService: n,
      key: i,
      scope: qo.PROFILE,
      target: qg.MACHINE,
      defaultValue: 0,
      acceptExternal: !0
    }),
    o = pWT(i);
  hWT(() => {
    o.current = i;
  }, [i]);
  const [a, l] = mWT(() => Date.now());
  dWT(() => {
    if (!Number.isFinite(r) || r <= 0) return;
    const u = r + LDc - Date.now();
    if (u <= 0) return;
    const d = Ut.setTimeout(() => l(Date.now()), u);
    return () => Ut.clearTimeout(d);
  }, [r]);
  const c = uWT(() => {
    const u = Date.now();
    i === o.current ? s(u) : i !== void 0 && n.store(i, JSON.stringify(u), qo.PROFILE, qg.MACHINE);
  }, [s, i, n]);
  return {
    isCoolingDown: !NjT({
      lastActionAtMs: r,
      nowMs: a
    }),
    lastActionAtMs: r,
    recordAction: c
  };
}
var vWT = L({
  "use-running-session-cloud-setup-cooldown.react.js"() {
    "use strict";

    E(), zo(), Ns(), $Te(), yVt(), F_(), fu(), ODc();
  }
});
import { c as Qz_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as A7n, useEffect as JDc, useMemo as _WT, useRef as bWT, useState as yWT } from "./react-runtime/react/esm-index-production.js";