var R$v,
  P$v,
  YtC = L({
    "side-chat-tab-icon.react.js"() {
      "use strict";

      E(), Rt(), CL(), bdt(), RR(), R$v = {
        icon: {
          kmuXW: "glass-2lah0s",
          $$css: !0
        }
      }, P$v = VtC(function (e) {
        const n = ztC(5),
          {
            tab: i
          } = e,
          r = cre();
        let s;
        if (n[0] !== r || n[1] !== i.props.agentId) {
          const l = typeof i.props.agentId == "string" ? i.props.agentId.trim() : "",
            c = l ? r.getAgentHeader(l) : void 0;
          s = l ? tqw({
            agentId: l,
            isSideChat: c !== void 0 && y1(c),
            header: c
          }) : "chat-bubble", n[0] = r, n[1] = i.props.agentId, n[2] = s;
        } else s = n[2];
        const o = s;
        let a;
        return n[3] !== o ? (a = KtC($t, {
          name: o,
          rootStyle: R$v.icon,
          size: "base"
        }), n[3] = o, n[4] = a) : a = n[4], a;
      });
    }
  }),
  U2t,
  LBi = L({
    "terminal-icon.js"() {
      "use strict";

      E(), U2t = "terminal-rectangle";
    }
  }),
  M$v,
  XtC = L({
    "terminal-tab-content.schema.js"() {
      "use strict";

      E(), Ng(), M$v = {
        customLabel: Ko.string().optional(),
        ownerAgentId: Ko.string().optional(),
        terminalPersistenceId: Ko.string().optional(),
        terminalId: Ko.number().optional(),
        preview: Ko.boolean().optional(),
        workspaceGroupKey: Ko.string().optional(),
        agentControlled: Ko.boolean().optional()
      };
    }
  }),
  D$v,
  N$v,
  QtC = L({
    "vnc-tab-content.schema.js"() {
      "use strict";

      E(), Ng(), D$v = {
        bcId: Ge.string().optional()
      }, N$v = {
        bcId: Ge.string(),
        label: Ge.string().optional(),
        ownerAgentId: Ge.string().optional()
      };
    }
  }),
  L$v,
  ZtC = L({
    "voice-call-transcript-tab-content.schema.js"() {
      "use strict";

      E(), Ng(), L$v = {
        agentId: Ge.string(),
        callId: Ge.string(),
        ownerAgentId: Ge.string()
      };
    }
  }),
  dre,
  YNs,
  scc,
  XNs,
  gEe = L({
    "glass-terminal-service-proxy.js"() {
      "use strict";

      E(), Un(), kt(), xv(), xv(), dre = Qn("glassTerminalService"), YNs = class {
        constructor(t) {
          this._terminalService = t;
        }
        get instances() {
          return this._terminalService.instances;
        }
        get activeInstance() {
          return this._terminalService.activeInstance;
        }
        get connectionState() {
          return this._terminalService.connectionState;
        }
        get whenConnected() {
          return this._terminalService.whenConnected;
        }
        get onDidCreateInstance() {
          return this._terminalService.onDidCreateInstance;
        }
        get onDidDisposeInstance() {
          return this._terminalService.onDidDisposeInstance;
        }
        get onDidChangeInstances() {
          return this._terminalService.onDidChangeInstances;
        }
        get onAnyInstanceTitleChange() {
          return this._terminalService.onAnyInstanceTitleChange;
        }
        createTerminal(t) {
          return this._terminalService.createTerminal(t);
        }
        getInstanceFromId(t) {
          return this._terminalService.getInstanceFromId(t);
        }
        setActiveInstance(t) {
          this._terminalService.setActiveInstance(t);
        }
      }, YNs = Ae([F(0, uy)], YNs), Cn(dre, YNs, 1), scc = Qn("glassTerminalConfigurationService"), XNs = class {
        constructor(t) {
          this._terminalConfigurationService = t;
        }
        get config() {
          return this._terminalConfigurationService.config;
        }
      }, XNs = Ae([F(0, IJ)], XNs), Cn(scc, XNs, 1);
    }
  });
import { c as JtC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as enC, useRef as O$v } from "./react-runtime/react/esm-index-production.js";
function F$v(t, e) {
  const n = JtC(14),
    i = e === void 0 ? "col-resize" : e,
    r = O$v(null),
    s = O$v(null);
  let o;
  n[0] === Symbol.for("react.memo_cache_sentinel") ? (o = () => {
    s.current?.(), s.current = null;
  }, n[0] = o) : o = n[0];
  const a = o;
  let l, c;
  n[1] !== i || n[2] !== t ? (l = () => {
    const w = t.current?.ownerDocument ?? document,
      T = w.createElement("div");
    return T.style.cssText = `position:fixed;inset:0;z-index:var(--ui-portal-layer-z-index-tooltip,100000);cursor:${i};background:transparent;display:none;`, w.body.appendChild(T), r.current = T, () => {
      a(), T.remove(), r.current = null;
    };
  }, c = [i, a, t], n[1] = i, n[2] = t, n[3] = l, n[4] = c) : (l = n[3], c = n[4]), enC(l, c);
  let u;
  n[5] === Symbol.for("react.memo_cache_sentinel") ? (u = w => {
    r.current?.ownerDocument.querySelectorAll("webview").forEach(T => {
      T.style.pointerEvents = w;
    });
  }, n[5] = u) : u = n[5];
  const d = u;
  let h;
  n[6] === Symbol.for("react.memo_cache_sentinel") ? (h = () => {
    r.current && (r.current.style.display = "none"), d("");
  }, n[6] = h) : h = n[6];
  const p = h;
  let f;
  n[7] !== i ? (f = () => {
    if (a(), i !== "grabbing") return;
    const w = r.current?.ownerDocument ?? document,
      T = w.defaultView ?? window,
      I = () => {
        p(), a();
      },
      A = M => {
        (M.key === "Escape" || M.code === "Escape") && I();
      },
      P = () => {
        w.hidden && I();
      };
    T.addEventListener("blur", I), w.addEventListener("visibilitychange", P), w.addEventListener("pointerup", I), w.addEventListener("pointercancel", I), w.addEventListener("keydown", A, !0), s.current = () => {
      T.removeEventListener("blur", I), w.removeEventListener("visibilitychange", P), w.removeEventListener("pointerup", I), w.removeEventListener("pointercancel", I), w.removeEventListener("keydown", A, !0);
    };
  }, n[7] = i, n[8] = f) : f = n[8];
  const g = f;
  let _;
  n[9] !== g ? (_ = () => {
    r.current && (r.current.style.display = "block"), d("none"), g();
  }, n[9] = g, n[10] = _) : _ = n[10];
  const b = _;
  let y;
  n[11] === Symbol.for("react.memo_cache_sentinel") ? (y = () => {
    p(), a();
  }, n[11] = y) : y = n[11];
  const S = y;
  let k;
  return n[12] !== b ? (k = {
    engage: b,
    release: S
  }, n[12] = b, n[13] = k) : k = n[13], k;
}
var B$v = L({
  "use-drag-overlay.react.js"() {
    "use strict";

    E();
  }
});
import { c as tnC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as U$v, useEffectEvent as nnC, useRef as occ, useState as j$v } from "./react-runtime/react/esm-index-production.js";
function j2t(t) {
  const e = tnC(37),
    {
      defaultWidth: n,
      minWidth: i,
      maxWidth: r,
      direction: s,
      controlledWidth: o,
      onResize: a,
      onResizeStart: l,
      onResizeEnd: c,
      onResizeCancel: u,
      onReset: d,
      onDragFrame: h
    } = t,
    p = o !== void 0,
    [f, g] = j$v(n),
    [_, b] = j$v(!1),
    y = p ? o : f,
    S = occ(!1),
    k = occ(null),
    w = occ(null),
    {
      engage: T,
      release: I
    } = F$v(k);
  let A, P;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (A = () => () => {
    w.current?.();
  }, P = [], e[0] = A, e[1] = P) : (A = e[0], P = e[1]), U$v(A, P);
  let M;
  e[2] !== r || e[3] !== i || e[4] !== y ? (M = () => {
    if (S.current) return;
    const G = R1(y, i, r);
    G !== y && (g(G), k.current && (k.current.style.width = `${G}px`));
  }, e[2] = r, e[3] = i, e[4] = y, e[5] = M) : M = e[5];
  const N = nnC(M);
  let O;
  e[6] !== N || e[7] !== p ? (O = () => {
    if (p) return;
    const G = () => {
      N();
    };
    return window.addEventListener("resize", G), () => window.removeEventListener("resize", G);
  }, e[6] = N, e[7] = p, e[8] = O) : O = e[8];
  let U;
  e[9] !== p ? (U = [p], e[9] = p, e[10] = U) : U = e[10], U$v(O, U);
  let j;
  e[11] !== s || e[12] !== T || e[13] !== p || e[14] !== r || e[15] !== i || e[16] !== h || e[17] !== a || e[18] !== u || e[19] !== c || e[20] !== l || e[21] !== I || e[22] !== y ? (j = G => {
    G.preventDefault(), w.current?.();
    const Y = G.currentTarget.ownerDocument,
      Q = Y.defaultView ?? window,
      X = G.clientX,
      ee = y,
      te = s === "left" ? -1 : 1,
      ie = u !== void 0;
    let re = ee,
      se = ee,
      oe = !1,
      le = !1;
    const ce = () => {
        oe || (oe = !0, b(!0), S.current = !0, T(), l?.(ee), p && a && !h && a(ee));
      },
      ae = fe => {
        if (!oe && fe.clientX === X) return;
        ce();
        const be = (fe.clientX - X) * te,
          ge = ee + be;
        if (p) {
          const _e = R1(ge, i, r);
          re = _e, !h && k.current && (k.current.style.width = `${_e}px`), _e !== se && (se = _e, h ? h(_e, k.current) : a?.(_e));
        } else {
          const _e = R1(ge, i, r);
          re = _e, g(_e), k.current && (k.current.style.width = `${_e}px`);
        }
      },
      de = fe => {
        le || (le = !0, Y.removeEventListener("mousemove", ae), Y.removeEventListener("mouseup", ue), Y.removeEventListener("keydown", me, !0), Q.removeEventListener("blur", pe), I(), w.current = null, oe && (p ? fe ? c?.(re) : (k.current && (k.current.style.width = `${ee}px`), h || a?.(ee), u?.(ee)) : fe ? g(re) : (g(ee), k.current && (k.current.style.width = `${ee}px`))), S.current = !1, b(!1));
      },
      ue = () => de(!0),
      pe = () => de(!ie),
      me = fe => {
        fe.key === "Escape" && (fe.preventDefault(), fe.stopPropagation(), de(!1));
      };
    Y.addEventListener("mousemove", ae), Y.addEventListener("mouseup", ue), Y.addEventListener("keydown", me, !0), Q.addEventListener("blur", pe), w.current = () => de(!ie);
  }, e[11] = s, e[12] = T, e[13] = p, e[14] = r, e[15] = i, e[16] = h, e[17] = a, e[18] = u, e[19] = c, e[20] = l, e[21] = I, e[22] = y, e[23] = j) : j = e[23];
  const $ = j;
  let H;
  e[24] !== n || e[25] !== p || e[26] !== r || e[27] !== i || e[28] !== d ? (H = () => {
    if (w.current?.(), p) {
      d?.();
      return;
    }
    const G = R1(n, i, r);
    g(G), k.current && (k.current.style.width = `${G}px`);
  }, e[24] = n, e[25] = p, e[26] = r, e[27] = i, e[28] = d, e[29] = H) : H = e[29];
  const W = H;
  let z;
  e[30] !== W || e[31] !== $ ? (z = {
    onMouseDown: $,
    onDoubleClick: W
  }, e[30] = W, e[31] = $, e[32] = z) : z = e[32];
  let K;
  return e[33] !== _ || e[34] !== z || e[35] !== y ? (K = {
    width: y,
    isResizing: _,
    panelRef: k,
    handleProps: z
  }, e[33] = _, e[34] = z, e[35] = y, e[36] = K) : K = e[36], K;
}
var $2t = L({
  "use-horizontal-resize.react.js"() {
    "use strict";

    E(), aF(), B$v();
  }
});
import { c as inC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function OBi(t, e) {
  const n = inC(25),
    i = ji(t, _ie),
    r = zu(i.connectionState),
    s = zu(i.failureMessage);
  let o;
  if (n[0] !== i.connectionState || n[1] !== i.onDidChangeCanCancelConnecting) {
    let k;
    n[3] !== i.connectionState ? (k = w => i.connectionState.onChange(() => w()), n[3] = i.connectionState, n[4] = k) : k = n[4], o = sn.any(i.onDidChangeCanCancelConnecting, k), n[0] = i.connectionState, n[1] = i.onDidChangeCanCancelConnecting, n[2] = o;
  } else o = n[2];
  const a = o;
  let l;
  n[5] !== i.canCancelConnecting ? (l = () => i.canCancelConnecting, n[5] = i.canCancelConnecting, n[6] = l) : l = n[6];
  const u = Lp(a, l);
  let d;
  n[7] !== e || n[8] !== i ? (d = async k => {
    await Promise.all([e.triggerReconnect(), i.repairConnection({
      ...k,
      skipCheapRetry: !0,
      forceAuthorityRepair: !0
    })]);
  }, n[7] = e, n[8] = i, n[9] = d) : d = n[9];
  const h = d;
  let p;
  n[10] !== e || n[11] !== i ? (p = () => i.beginAutomaticReconnect({
    key: e,
    run: () => e.triggerReconnect()
  }), n[10] = e, n[11] = i, n[12] = p) : p = n[12];
  const f = p;
  let g;
  n[13] !== i ? (g = () => {
    i.cancelConnecting();
  }, n[13] = i, n[14] = g) : g = n[14];
  const _ = g,
    b = r === "preparing" || r === "reconnecting" || r === "repairing",
    y = r === "disconnected";
  let S;
  return n[15] !== f || n[16] !== u || n[17] !== _ || n[18] !== s || n[19] !== h || n[20] !== b || n[21] !== y || n[22] !== i.automaticReconnectInBackground || n[23] !== r ? (S = {
    automaticReconnectInBackground: i.automaticReconnectInBackground,
    canCancelConnecting: u,
    isWorkspaceConnecting: b,
    isWorkspaceDisconnected: y,
    failureMessage: s,
    cancelConnectingWorkspace: _,
    reconnectWorkspace: h,
    beginAutomaticReconnect: f,
    workspaceConnectionState: r
  }, n[15] = f, n[16] = u, n[17] = _, n[18] = s, n[19] = h, n[20] = b, n[21] = y, n[22] = i.automaticReconnectInBackground, n[23] = r, n[24] = S) : S = n[24], S;
}
var FBi = L({
  "use-remote-workspace-connection.react.js"() {
    "use strict";

    E(), qt(), Wpe(), kd(), w_(), Yn();
  }
});
import { c as $$v } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as rnC, useLayoutEffect as snC } from "./react-runtime/react/esm-index-production.js";
function acc(t) {
  return t.nodeType === 1;
}
function onC(t) {
  const e = t;
  return typeof e.focus == "function" && typeof e.getDropTargetElement == "function";
}
function QNs(t, e) {
  Rl.developmentTooling && console.warn(`[${t}] ${e}`);
}
function H$v(t) {
  const e = acc(t) ? t : t.getDropTargetElement();
  return e === null || !e.isConnected ? null : e.ownerDocument?.defaultView ?? null;
}
function lcc(t, e) {
  t.refForm && QNs(t.hookName, `Ref target resolved to null at ${e} time; the action was skipped. Ref targets are sampled, so a conditionally mounted or swapped node is invisible. Hold the element in state via a callback ref and pass the element as the target instead.`);
}
function anC(t) {
  const e = t.resolve();
  if (e === null) {
    lcc(t, "fire");
    return;
  }
  t.act(e);
}
function lnC(t) {
  if (t.tier === "layout" || t.tier === "post") return anC(t), null;
  const e = t.resolve();
  if (e === null) return lcc(t, "schedule"), null;
  const n = H$v(e);
  if (n === null) return QNs(t.hookName, `Skipped a "${t.tier}" schedule: the target's anchor node is disconnected or has no owner window, so no scheduling window can be derived. Deferred tiers never fall back to the main window.`), null;
  const i = {
      fired: !1,
      dispose: () => {}
    },
    r = s => {
      const o = () => {
        const a = t.resolve();
        if (a === null) {
          i.fired = !0, lcc(t, "fire");
          return;
        }
        const l = H$v(a);
        if (l === null) {
          i.fired = !0, QNs(t.hookName, `Skipped a "${t.tier}" action at fire time: the live target's anchor is disconnected or has no owner window.`);
          return;
        }
        if (l !== s) {
          r(l);
          return;
        }
        i.fired = !0, t.act(a);
      };
      if (t.tier === "frame") {
        const a = sT(s, o);
        i.dispose = () => a.dispose();
      } else {
        const a = s.setTimeout(o, t.delayMs);
        i.dispose = () => s.clearTimeout(a);
      }
    };
  return r(n), i;
}
function cnC(t, e, n, i) {
  const r = $$v(44),
    {
      enabled: s,
      on: o,
      tier: a,
      delayMs: l
    } = i,
    c = s === void 0 ? !0 : s;
  let u;
  r[0] !== o ? (u = o === void 0 ? [] : o, r[0] = o, r[1] = u) : u = r[1];
  const d = u,
    h = a === void 0 ? "post" : a,
    p = jo(n),
    f = jo(typeof e == "function" ? e : null),
    g = typeof e == "function" ? null : e ?? null;
  let _, b;
  r[2] !== g ? (_ = null, b = null, g !== null && (acc(g) || onC(g) ? _ = g : b = g), r[2] = g, r[3] = _, r[4] = b) : (_ = r[3], b = r[4]);
  let y;
  r[5] !== p || r[6] !== l || r[7] !== _ || r[8] !== f || r[9] !== t || r[10] !== b || r[11] !== h ? (y = () => lnC({
    hookName: t,
    tier: h,
    delayMs: l,
    refForm: b !== null,
    resolve: () => _ ?? b?.current ?? f.current?.() ?? null,
    act: M => p.current(M)
  }), r[5] = p, r[6] = l, r[7] = _, r[8] = f, r[9] = t, r[10] = b, r[11] = h, r[12] = y) : y = r[12];
  const S = y;
  let k;
  r[13] !== t || r[14] !== h ? (k = M => {
    if (M !== null) return () => {
      M.fired || QNs(t, `A pending "${h}" schedule was disposed before it fired (enabled retraction, \`on\` churn, or unmount while pending). Deferred-tier \`enabled\`/\`on\` must derive from committed state; verify this cancellation is intended.`), M.dispose();
    };
  }, r[13] = t, r[14] = h, r[15] = k) : k = r[15];
  const w = k;
  let T;
  r[16] !== S || r[17] !== c || r[18] !== h || r[19] !== w ? (T = () => {
    if (!(h !== "layout" || !c)) return w(S());
  }, r[16] = S, r[17] = c, r[18] = h, r[19] = w, r[20] = T) : T = r[20];
  let I;
  r[21] !== p || r[22] !== l || r[23] !== _ || r[24] !== c || r[25] !== f || r[26] !== d || r[27] !== b || r[28] !== h ? (I = [c, _, b, h, l, p, f, ...d], r[21] = p, r[22] = l, r[23] = _, r[24] = c, r[25] = f, r[26] = d, r[27] = b, r[28] = h, r[29] = I) : I = r[29], snC(T, I);
  let A;
  r[30] !== S || r[31] !== c || r[32] !== h || r[33] !== w ? (A = () => {
    if (!(h === "layout" || !c)) return w(S());
  }, r[30] = S, r[31] = c, r[32] = h, r[33] = w, r[34] = A) : A = r[34];
  let P;
  r[35] !== p || r[36] !== l || r[37] !== _ || r[38] !== c || r[39] !== f || r[40] !== d || r[41] !== b || r[42] !== h ? (P = [c, _, b, h, l, p, f, ...d], r[35] = p, r[36] = l, r[37] = _, r[38] = c, r[39] = f, r[40] = d, r[41] = b, r[42] = h, r[43] = P) : P = r[43], rnC(A, P);
}
function unC(t) {
  return "setSelectionRange" in t ? t : null;
}
function dnC(t, e) {
  const n = unC(t);
  if (n !== null) {
    if (e === "all") {
      n.select();
      return;
    }
    if (e === "end") {
      const i = n.value.length;
      n.setSelectionRange(i, i);
      return;
    }
    n.setSelectionRange(e.start, e.end);
  }
}
function hnC(t, e) {
  if (acc(t)) {
    t.focus({
      preventScroll: e.preventScroll
    }), e.select !== void 0 && dnC(t, e.select);
    return;
  }
  t.focus(e.focusOptions);
}
function ZNs(t, e) {
  const n = $$v(4);
  let i;
  n[0] !== e ? (i = e === void 0 ? {} : e, n[0] = e, n[1] = i) : i = n[1];
  const r = i;
  let s;
  n[2] !== r ? (s = o => hnC(o, r), n[2] = r, n[3] = s) : s = n[3], cnC("useScheduledFocus", t, s, r);
}
var JNs = L({
  "use-scheduled-focus.react.js"() {
    "use strict";

    E(), Rt(), qn(), ym();
  }
});
function pnC(t) {
  const e = t.shellLaunchConfig.cwd;
  if (typeof e == "string") return e;
  if (e) return e.fsPath;
}
function ccc(t) {
  const e = pnC(t);
  if (e) {
    const n = HCi(e);
    if (n) return n;
  }
  try {
    return dDn(t.resource).workspaceId;
  } catch {
    return;
  }
}
function mnC(t, e) {
  if (e === void 0) return !0;
  const n = ccc(t);
  return n === void 0 ? !1 : n === e;
}
function fnC(t) {
  const e = t.replace(/\\/g, "/");
  return e.length > 1 ? e.replace(/\/+$/, "") : e;
}
function gnC(t) {
  if (t.length <= nLs) return t;
  const e = t.split("/").filter(Boolean);
  if (e.length === 0) return `...${t.slice(-(nLs - 3))}`;
  let n = e.at(-1);
  for (let i = e.length - 2; i >= 0; i--) {
    const r = `${e[i]}/${n}`;
    if (`.../${r}`.length > nLs) break;
    n = r;
  }
  return `.../${n}`;
}
function W$v(t) {
  return t.shellLaunchConfig.isFeatureTerminal === !0 || t.reconnectionProperties?.data?.agentOwned === !0;
}
function eLs(t) {
  return !t.shellLaunchConfig.hideFromUser && !W$v(t);
}
function G$v(t) {
  const e = t.reconnectionProperties?.data,
    n = e?.conversationId?.trim();
  return e?.agentOwned === !0 && n ? n : void 0;
}
function ucc(t) {
  const e = t.reconnectionProperties?.data;
  return e?.agentOwned === !0 && e.backgroundShellId !== void 0 ? String(e.backgroundShellId) : void 0;
}
function vnC(t) {
  return t.shellLaunchConfig.hideFromUser === !0 && ucc(t) === void 0;
}
function _nC(t) {
  return ["-u", "-f", t.tmuxConfigPath, "new-session", "-A", "-s", t.sessionName, ";", "set-option", "-w", "window-size", "largest"];
}
function N5n(t) {
  const e = t.reconnectionProperties?.data,
    n = e?.tmuxSessionId?.trim(),
    i = e?.tmuxBcId?.trim();
  if (!(!n || !i)) return {
    tmuxSessionId: n,
    tmuxSessionName: e?.tmuxSessionName?.trim() || n,
    tmuxSessionKind: e?.tmuxSessionKind ?? XVe.UNSPECIFIED,
    tmuxBcId: i
  };
}
function Hen(t, e) {
  const n = e.composerTerminalService.getComposerIdForTerminal(t);
  if (n) return {
    isBindable: !0,
    isVisibleInTabBar: !1,
    kind: "composer-ai",
    openMode: "readonly",
    ownerId: n
  };
  const i = G$v(t);
  if (i) return {
    isBindable: !0,
    isVisibleInTabBar: !1,
    kind: "agent-exec",
    openMode: "readonly",
    ownerId: e.ownershipService.getTerminalOwner(t.instanceId) ?? i
  };
  const r = N5n(t);
  return r && eLs(t) ? {
    isBindable: !0,
    isVisibleInTabBar: !0,
    kind: r.tmuxSessionKind !== XVe.USER_MANUAL ? "tmux-shared-agent" : "tmux-shared",
    openMode: "readwrite",
    ownerId: e.ownershipService.getTerminalOwner(t.instanceId)
  } : eLs(t) ? {
    isBindable: !0,
    isVisibleInTabBar: !0,
    kind: "user",
    openMode: "readwrite",
    ownerId: e.ownershipService.getTerminalOwner(t.instanceId)
  } : !W$v(t) && t.shellLaunchConfig.hideFromUser === !0 && N5n(t) === void 0 ? {
    isBindable: !0,
    isVisibleInTabBar: !1,
    kind: "user",
    openMode: "readwrite",
    ownerId: e.ownershipService.getTerminalOwner(t.instanceId)
  } : {
    isBindable: !1,
    isVisibleInTabBar: !1,
    kind: "hidden",
    openMode: "readwrite"
  };
}
function bnC(t) {
  return t.exitCode !== void 0 || t.statusList.statuses.some(e => e.id === "disconnected");
}
function ynC(t, e) {
  const n = Hen(t, e);
  switch (n.kind) {
    case "user":
    case "tmux-shared":
      {
        const i = mnC(t, e.activeWorkspaceGroupKey);
        return {
          ...n,
          isTreeVisible: !t.shellLaunchConfig.hideFromUser && i,
          ownerAgentId: n.ownerId,
          section: "workspace"
        };
      }
    case "tmux-shared-agent":
      return {
        ...n,
        isTreeVisible: !0,
        ownerAgentId: e.currentAgentId,
        section: "agent"
      };
    case "composer-ai":
      return {
        ...n,
        isTreeVisible: !1,
        section: "agent"
      };
    case "agent-exec":
      {
        const i = n.ownerId !== void 0 && (n.ownerId === e.currentComposerId || n.ownerId === e.currentAgentId);
        return {
          ...n,
          isTreeVisible: !vnC(t),
          ownerAgentId: i ? e.currentAgentId : n.ownerId,
          section: i ? "agent" : "other-agent"
        };
      }
    case "hidden":
      return {
        ...n,
        isTreeVisible: !1,
        section: "workspace"
      };
    default:
      return n.kind;
  }
}
function q$v(t) {
  const {
      terminalService: e,
      disposedTerminalIds: n,
      currentAgentId: i,
      currentComposerId: r,
      activeWorkspaceGroupKey: s,
      composerTerminalService: o,
      ownershipService: a
    } = t,
    l = [],
    c = [],
    u = [],
    d = {
      activeWorkspaceGroupKey: s,
      composerTerminalService: o,
      currentAgentId: i,
      currentComposerId: r,
      ownershipService: a
    };
  for (const h of e.instances) {
    if (h.isDisposed || n.has(h.instanceId)) continue;
    const p = ynC(h, d);
    if (!p.isTreeVisible) continue;
    const f = {
      section: p.section,
      terminalId: h.instanceId,
      ...(p.ownerAgentId !== void 0 ? {
        ownerAgentId: p.ownerAgentId
      } : {})
    };
    switch (p.section) {
      case "workspace":
        l.push(f);
        break;
      case "agent":
        c.push(f);
        break;
      case "other-agent":
        u.push(f);
        break;
      default:
        return p.section;
    }
  }
  return {
    workspaceRows: l,
    agentRows: c,
    otherAgentRows: u
  };
}
function SnC(t) {
  const e = n => n.map(i => `${i.section}:${i.terminalId}:${i.ownerAgentId ?? ""}`).join(",");
  return `${e(t.workspaceRows)}|${e(t.agentRows)}|${e(t.otherAgentRows)}`;
}
function z$v(t, e, n) {
  const i = Hen(t, e);
  switch (i.kind) {
    case "user":
    case "tmux-shared":
      return i.ownerId;
    case "tmux-shared-agent":
    case "composer-ai":
    case "agent-exec":
      return n;
    case "hidden":
      return;
    default:
      return i.kind;
  }
}
function V$v(t) {
  const e = t.cwd ?? t.initialCwd;
  if (!e) return;
  const n = t.userHome ? tbe(e, t.userHome) : e;
  return fnC(n);
}
function K$v(t) {
  return t.title?.trim() || t.processName?.trim() || void 0;
}
function knC(t) {
  const e = t.processName?.trim();
  return e || t.title?.trim() || void 0;
}
function Y$v(t) {
  return t.capabilities?.get(2);
}
function wnC(t) {
  let e = iLs.get(t);
  return e || (e = {
    initialized: !1,
    pendingCandidate: void 0,
    visibleCandidate: void 0
  }, iLs.set(t, e)), e;
}
function tLs(t) {
  const e = Y$v(t),
    n = e?.executingCommand?.trim();
  return n && e?.executingCommandConfidence === "high" ? n : e ? n ? K$v(t) : void 0 : t.hasChildProcesses ? K$v(t) : void 0;
}
function CnC(t) {
  const e = tLs(t);
  if (!e) return;
  const n = iLs.get(t);
  return !n || n.visibleCandidate === e ? e : void 0;
}
function X$v(t) {
  return tLs(t) !== void 0;
}
function TnC(t, e = {}) {
  const n = CnC(t);
  if (n) return n;
  const i = knC(t);
  if (i) return i;
  const r = V$v(t);
  return r ? e.truncatePath ? gnC(r) : r : e.fallbackLabel ?? "Terminal";
}
function L5n(t, e, n = {}) {
  return t?.trim() || TnC(e, n);
}
function EnC(t, e, n = {}) {
  const i = L5n(t, e, n),
    r = V$v(e);
  return r ? `${i} \u2014 ${r}` : i;
}
function BBi(t, e) {
  const n = new Pt(),
    i = n.add(new ei()),
    r = n.add(new ei()),
    s = wnC(t),
    o = n.add(new Wu(() => {
      const d = tLs(t);
      d && s.pendingCandidate === d && (s.visibleCandidate = d, e());
    }, Q$v)),
    a = (d = !1) => {
      const h = tLs(t);
      if (d && !s.initialized) {
        s.initialized = !0, s.pendingCandidate = void 0, s.visibleCandidate = h;
        return;
      }
      if (!h) {
        o.cancel(), s.pendingCandidate = void 0, s.visibleCandidate = void 0, e();
        return;
      }
      if (s.visibleCandidate === h) {
        s.pendingCandidate = void 0;
        return;
      }
      s.pendingCandidate !== h && (s.pendingCandidate = h, s.visibleCandidate = void 0, e()), o.schedule();
    },
    l = () => {
      const d = t.capabilities.get(0) ?? t.capabilities.get(1);
      i.value = d?.onDidChangeCwd(() => e());
    },
    c = () => {
      const d = Y$v(t);
      if (!d) {
        o.cancel(), r.clear();
        return;
      }
      const h = new Pt();
      h.add(d.onCommandStarted(() => a())), h.add(d.onCommandFinished(() => a())), r.value = h;
    };
  a(!0), l(), c(), n.add(t.onTitleChanged(() => a())), n.add(t.onDidChangeHasChildProcesses(() => a()));
  const u = d => {
    Z$v.has(d) && (l(), c(), a());
  };
  return n.add(t.capabilities.onDidAddCapabilityType(u)), n.add(t.capabilities.onDidRemoveCapabilityType(u)), n;
}
function InC(t) {
  return t.instances.filter(eLs);
}
var nLs,
  Q$v,
  Z$v,
  iLs,
  Wen = L({
    "terminal.js"() {
      "use strict";

      E(), zo(), L3i(), Xn(), jx(), Ve(), Ixt(), nLs = 20, Q$v = 75, Z$v = new Set([0, 1, 2]), iLs = new WeakMap();
    }
  });
import { c as xnC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as AnC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mYe(t) {
  const e = xnC(16),
    {
      position: n,
      isResizing: i,
      width: r,
      onMouseDown: s,
      onPointerDown: o,
      onKeyDown: a,
      onDoubleClick: l,
      label: c,
      tabIndex: u,
      hoverTint: d,
      gutter: h
    } = t,
    p = c === void 0 ? "Resize panel" : c,
    f = u === void 0 ? -1 : u,
    g = d === void 0 ? !0 : d,
    _ = h === void 0 ? !1 : h;
  let b;
  e[0] !== _ || e[1] !== g || e[2] !== n ? (b = Ma(dcc.root, n === "left" && rLs.left, n === "right" && rLs.right, n === "top" && rLs.top, !g && dcc.noHoverTint, _ && sLs.base, _ && n === "left" && sLs.left, _ && n === "right" && sLs.right), e[0] = _, e[1] = g, e[2] = n, e[3] = b) : b = e[3];
  const y = n === "top" ? "horizontal" : "vertical",
    S = i || void 0;
  let k;
  return e[4] !== p || e[5] !== l || e[6] !== a || e[7] !== s || e[8] !== o || e[9] !== n || e[10] !== b || e[11] !== y || e[12] !== S || e[13] !== f || e[14] !== r ? (k = AnC("hr", {
    ...b,
    "aria-label": p,
    "aria-orientation": y,
    "aria-valuenow": r,
    "data-component": "resize-handle",
    "data-position": n,
    "data-resizing": S,
    onDoubleClick: l,
    onKeyDown: a,
    onMouseDown: s,
    onPointerDown: o,
    tabIndex: f
  }), e[4] = p, e[5] = l, e[6] = a, e[7] = s, e[8] = o, e[9] = n, e[10] = b, e[11] = y, e[12] = S, e[13] = f, e[14] = r, e[15] = k) : k = e[15], k;
}
var dcc,
  rLs,
  sLs,
  fYe = L({
    "resize-handle.react.js"() {
      "use strict";

      E(), nf(), dcc = {
        root: {
          kVAEAm: "glass-10l6tqk",
          k87sOh: "glass-13vifvy",
          krVfgx: "glass-1ey2m1c",
          kzqmXN: "glass-jwey39",
          keoZOQ: "glass-dj266r",
          km5ZXQ: "glass-1yf7rl7",
          k1K539: "glass-at24cr",
          koQZXg: "glass-j3b58b",
          kPef9Z: "glass-1ejq31n",
          kSWEuD: "glass-11pwa6s",
          kfdmCh: "glass-1sy0etr",
          k4WBpm: "glass-1b16gh4",
          kkrTdU: "glass-icojor",
          kY2c9j: "glass-4yvwfc",
          k5JduY: "glass-1s928wv",
          kwXMNM: "glass-1j6awrg",
          k3foIR: "glass-1m1drc7",
          k8Iv0R: "glass-1xrz1ek",
          kkgrvl: "glass-10trgul",
          kGK3vK: "glass-177bam",
          k3eQLK: "glass-1bg6m5z",
          $$css: !0
        },
        noHoverTint: {
          kGK3vK: "glass-2ylx5l",
          k3eQLK: "glass-1bg6m5z",
          $$css: !0
        }
      }, rLs = {
        left: {
          kbCHJM: "glass-u96u03",
          kH8cDV: "glass-17cx49",
          $$css: !0
        },
        right: {
          kCIrl2: "glass-3m8u43",
          kLxBhq: "glass-nbfe2x",
          $$css: !0
        },
        top: {
          k87sOh: "glass-13vifvy",
          kCIrl2: "glass-3m8u43",
          krVfgx: "glass-dd4er5",
          kbCHJM: "glass-u96u03",
          kzqmXN: "glass-14atkfc",
          kZKoxP: "glass-wbbb81",
          kkrTdU: "glass-yozgr7",
          k3foIR: "glass-1m1drc7",
          kLxBhq: "glass-nbfe2x",
          k8Iv0R: "glass-1w25hq6",
          kH8cDV: "glass-17cx49",
          kkgrvl: "glass-183bm9d",
          k4zj60: "glass-1d1o5dh",
          $$css: !0
        }
      }, sLs = {
        base: {
          kzqmXN: "glass-758uuj",
          k7Eaqz: "glass-t981lc",
          kH8cDV: "glass-afj46s",
          kLxBhq: "glass-fvt7w0",
          $$css: !0
        },
        left: {
          kbCHJM: "glass-1ckaaeb",
          $$css: !0
        },
        right: {
          kCIrl2: "glass-1jiamnh",
          $$css: !0
        }
      };
    }
  });
import { c as RnC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as PnC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function oLs(t) {
  const e = RnC(6),
    {
      children: n,
      gap: i,
      rootStyle: r
    } = t,
    s = i === void 0 ? "default" : i;
  let o;
  e[0] !== s || e[1] !== r ? (o = Ma(J$v.root, eHv[s], r), e[0] = s, e[1] = r, e[2] = o) : o = e[2];
  let a;
  return e[3] !== n || e[4] !== o ? (a = PnC("div", {
    ...o,
    children: n
  }), e[3] = n, e[4] = o, e[5] = a) : a = e[5], a;
}
var J$v,
  eHv,
  aLs = L({
    "editor-panel-tab-header-row.react.js"() {
      "use strict";

      E(), nf(), J$v = {
        root: {
          k1xSpc: "glass-78zum5",
          kGNEyG: "glass-6s0dn4",
          kjj79g: "glass-1qughib",
          kZKoxP: "glass-1amy1kp",
          kmuXW: "glass-2lah0s",
          kB7OPa: "glass-9f619",
          kLKAdn: "glass-exx8yu",
          kpe85a: "glass-1ytqjkd",
          kGO01o: "glass-18d9i69",
          kE3dHu: "glass-yab65l",
          kWkggS: "glass-jbqb8w",
          kEafiO: "glass-178xt8z",
          kPef9Z: "glass-13fuv20",
          kLZC3w: "glass-1aeic0j",
          kt9PQ7: "glass-so031l",
          kfdmCh: "glass-1q0q8m5",
          kL6WhQ: "glass-17fyfba",
          $$css: !0
        }
      }, eHv = {
        default: {
          kOIVth: "glass-11twubx",
          $$css: !0
        },
        wide: {
          kOIVth: "glass-pkkfsy",
          $$css: !0
        }
      };
    }
  }),
  tHv,
  MnC = L({
    "environment-setup-session-ux.js"() {
      "use strict";

      E(), tHv = "Changes made here aren't saved automatically. Ask the agent to take a new snapshot to add them to your environment.";
    }
  });
import { c as nHv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as hcc, jsxs as DnC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function iHv(t) {
  const e = nHv(3),
    n = i5n();
  let i;
  return e[0] !== t || e[1] !== n ? (i = n && Ien(t), e[0] = t, e[1] = n, e[2] = i) : i = e[2], i;
}
function rHv() {
  const t = nHv(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = DnC("div", {
    "data-component": "environment-snapshot-helper-banner",
    className: "glass-78zum5 glass-6s0dn4 glass-2lah0s glass-pkkfsy glass-1m31zm8 glass-1lqmthn glass-178xt8z glass-13fuv20 glass-1aeic0j",
    children: [hcc("span", {
      "aria-hidden": !0,
      className: "glass-2lah0s glass-19aaqeu",
      children: hcc($t, {
        name: "info",
        size: "sm"
      })
    }), hcc("p", {
      className: "glass-1ghz6dp glass-1wm8ruf glass-spwq11 glass-19aaqeu",
      children: tHv
    })]
  }), t[0] = e) : e = t[0], e;
}
var sHv = L({
  "environment-snapshot-helper-banner.react.js"() {
    "use strict";

    E(), Rt(), r5n(), MnC(), x2t();
  }
});
import { c as NnC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function bN(t) {
  const e = NnC(14),
    {
      key: n,
      defaultValue: i,
      forceWorkspaceScope: r,
      storageMode: s,
      workspace: o,
      acceptExternal: a,
      readLatestOnWrite: l,
      decode: c,
      target: u
    } = t,
    d = r === void 0 ? !1 : r,
    h = a === void 0 ? !1 : a,
    {
      workspace: p
    } = ox(),
    f = log(n),
    g = s === "workspaceScope",
    _ = s === "application",
    b = d || g ? qo.WORKSPACE : qo.APPLICATION;
  let y;
  e: {
    if (_) {
      y = n.length > 0 ? n : void 0;
      break e;
    }
    if (g) {
      y = o ? n : void 0;
      break e;
    }
    if (f) {
      let A;
      e[0] !== n || e[1] !== o ? (A = o ? i3i(n, o.workspaceIdentifier.id) : void 0, e[0] = n, e[1] = o, e[2] = A) : A = e[2], y = A;
      break e;
    }
    const T = n;
    let I;
    e[3] !== T ? (I = i3i(T), e[3] = T, e[4] = I) : I = e[4], y = I;
  }
  const S = y,
    k = Np(f || g ? o : p, Vu);
  let w;
  return e[5] !== h || e[6] !== c || e[7] !== i || e[8] !== l || e[9] !== S || e[10] !== b || e[11] !== k || e[12] !== u ? (w = {
    storageService: k,
    key: S,
    scope: b,
    defaultValue: i,
    acceptExternal: h,
    readLatestOnWrite: l,
    decode: c,
    target: u
  }, e[5] = h, e[6] = c, e[7] = i, e[8] = l, e[9] = S, e[10] = b, e[11] = k, e[12] = u, e[13] = w) : w = e[13], KJ(w);
}
var HF = L({
  "use-glass-persistent-state.react.js"() {
    "use strict";

    E(), $Te(), F_(), fu(), Yn(), r6();
  }
});
import { c as LnC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as OnC, useSyncExternalStore as FnC } from "./react-runtime/react/esm-index-production.js";
function JS() {
  return Qe(Mw);
}
function WM(t, e) {
  const n = LnC(6);
  let i;
  n[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    value: void 0,
    initialized: !1
  }, n[0] = i) : i = n[0];
  const r = OnC(i);
  let s;
  n[1] !== t ? (s = c => {
    const u = t.onDidChange(c);
    return () => u.dispose();
  }, n[1] = t, n[2] = s) : s = n[2];
  const o = s;
  let a;
  return n[3] !== t || n[4] !== e ? (a = () => {
    const c = e(t.getSnapshot());
    return r.current.initialized && bW(r.current.value, c) ? r.current.value : (r.current = {
      value: c,
      initialized: !0
    }, c);
  }, n[3] = t, n[4] = e, n[5] = a) : a = n[5], FnC(o, a);
}
var F0 = L({
  "use-layout-service.react.js"() {
    "use strict";

    E(), x8(), Oie(), Yn();
  }
});
function BnC(t) {
  return `${Uh.EDITOR_PANEL_PANE_SIDEBAR}/pane/${encodeURIComponent(t.groupId)}/${t.kind}`;
}
function UnC(t) {
  return `${Uh.EDITOR_PANEL_PANE_SIDEBAR}/fullscreen/${t}`;
}
function oHv(t) {
  return typeof t == "boolean" ? t : void 0;
}