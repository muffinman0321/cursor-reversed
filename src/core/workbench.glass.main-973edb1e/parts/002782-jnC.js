function jnC(t, e) {
  switch (e) {
    case "terminal":
      return t.terminalTreeExpanded;
    case "diff":
      return t.diffTreeSidebarExpanded;
    case "pr":
      return t.prTreeSidebarExpanded;
    default:
      return e;
  }
}
function $nC(t) {
  return (t.editorPanelFullscreen ? t.fullscreenExpanded : t.paneExpanded) ?? t.fallbackExpanded;
}
var HnC = L({
  "editor-panel-pane-sidebars.js"() {
    "use strict";

    E(), F_();
  }
});
import { c as WnC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function GnC(t) {
  return typeof t.action == "function" ? t.action(t.previous) : t.action;
}
function pcc(t, e) {
  const n = WnC(29),
    {
      workspace: i
    } = _f(),
    r = JS(),
    s = WM(r, qnC);
  let o;
  n[0] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    key: Uh.EDITOR_PREFERENCES,
    defaultValue: jle,
    decode: pye
  }, n[0] = o) : o = n[0];
  const [a, l] = bN(o);
  let c;
  n[1] !== t || n[2] !== e ? (c = BnC({
    groupId: t,
    kind: e
  }), n[1] = t, n[2] = e, n[3] = c) : c = n[3];
  let u;
  n[4] !== i || n[5] !== c ? (u = {
    key: c,
    storageMode: "workspaceScope",
    workspace: i,
    defaultValue: void 0,
    decode: oHv
  }, n[4] = i, n[5] = c, n[6] = u) : u = n[6];
  const [d, h] = bN(u);
  let p;
  n[7] !== e ? (p = UnC(e), n[7] = e, n[8] = p) : p = n[8];
  let f;
  n[9] !== i || n[10] !== p ? (f = {
    key: p,
    storageMode: "workspaceScope",
    workspace: i,
    defaultValue: void 0,
    decode: oHv
  }, n[9] = i, n[10] = p, n[11] = f) : f = n[11];
  const [g, _] = bN(f);
  let b, y;
  n[12] !== s || n[13] !== a || n[14] !== g || n[15] !== d || n[16] !== e ? (b = jnC(a, e), y = $nC({
    paneExpanded: d,
    fullscreenExpanded: g,
    fallbackExpanded: b,
    editorPanelFullscreen: s
  }), n[12] = s, n[13] = a, n[14] = g, n[15] = d, n[16] = e, n[17] = b, n[18] = y) : (b = n[17], y = n[18]);
  const S = y;
  let k;
  n[19] !== s || n[20] !== b || n[21] !== _ || n[22] !== h ? (k = I => {
    (s ? _ : h)(P => GnC({
      action: I,
      previous: P ?? b
    }));
  }, n[19] = s, n[20] = b, n[21] = _, n[22] = h, n[23] = k) : k = n[23];
  const w = k;
  let T;
  return n[24] !== a || n[25] !== l || n[26] !== w || n[27] !== S ? (T = {
    editorPreferences: a,
    setEditorPreferences: l,
    sidebarExpanded: S,
    setSidebarExpanded: w
  }, n[24] = a, n[25] = l, n[26] = w, n[27] = S, n[28] = T) : T = n[28], T;
}
function qnC(t) {
  return t.editorPanelFullscreen;
}
var mcc = L({
  "use-editor-panel-pane-sidebar.react.js"() {
    "use strict";

    E(), F_(), HF(), F0(), fme(), Xg(), HnC();
  }
});
function aHv(t) {
  const e = t instanceof Error ? t.message : Ts.from(t).message;
  return uHv.exec(e)?.[1];
}
function lHv(t) {
  const e = aHv(t);
  return e !== void 0 && cHv.has(e);
}
var cHv,
  uHv,
  dHv = L({
    "machine-preparing-error.js"() {
      "use strict";

      E(), Gd(), cHv = new Set(["NO_POD_INFO_YET", "NO_VM_CONNECTION_INFO_YET", "EXEC_DAEMON_NOT_READY", "POD_REPLACEMENT_IN_PROGRESS"]), uHv = /cursorServerUrlReason=([A-Z_]+)/;
    }
  });
function znC() {
  for (const t of lLs) t();
}
function fcc(t) {
  return O5n.get(t)?.status;
}
function VnC(t) {
  return O5n.get(t)?.workerDesktopAvailable;
}
function KnC(t) {
  return O5n.get(t)?.workerCursorServerUnavailableReason;
}
function hHv(t) {
  return lLs.add(t), () => {
    lLs.delete(t);
  };
}
function gcc(t, e, n, i) {
  const r = O5n.get(t);
  r?.status === e && r.workerDesktopAvailable === n && r.workerCursorServerUnavailableReason === i || (O5n.set(t, {
    status: e,
    workerDesktopAvailable: n,
    workerCursorServerUnavailableReason: i
  }), znC());
}
var O5n,
  lLs,
  pHv = L({
    "machine-reachability-cache.js"() {
      "use strict";

      E(), O5n = new Map(), lLs = new Set();
    }
  });
function YnC(t) {
  return t?.desktop?.available === !0;
}
function mHv(t) {
  const e = t?.desktop;
  return e?.available === !0 && e.wsUrl && e.sessionId && e.sessionSecret ? {
    wsUrl: e.wsUrl,
    sessionId: e.sessionId,
    sessionSecret: e.sessionSecret,
    controlAllowed: e.controlAllowed === !0
  } : null;
}
function XnC(t) {
  return t.isLoading ? t.machine === null || t.worker === void 0 : !1;
}
function fHv(t) {
  if (!t) return {};
  const e = t.reference;
  return e?.case === "pod" ? {
    pod: e.value
  } : e?.case === "worker" ? {
    worker: e.value
  } : t.pod ? {
    pod: t.pod
  } : t.worker ? {
    worker: t.worker
  } : {};
}
function QnC(t) {
  return !t?.podId || !t.tenantId || !t.cluster || !t.networkToken ? null : {
    podId: t.podId,
    tenantId: t.tenantId,
    cluster: t.cluster,
    networkToken: t.networkToken
  };
}
var vcc = L({
  "machine-reference.js"() {
    "use strict";

    E();
  }
});
import { c as gHv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as _cc, useSyncExternalStore as cLs } from "./react-runtime/react/esm-index-production.js";
function ZnC(t) {
  switch (Ts.from(t).code) {
    case tr.Unauthenticated:
    case tr.PermissionDenied:
      return "auth";
    case tr.NotFound:
    case tr.Unimplemented:
      return "unreachable";
    default:
      return "transient";
  }
}
function bcc(t) {
  return hHv(t);
}
function JnC(t) {
  const e = Rss(() => t());
  return () => e.dispose();
}
function eiC(t) {
  const e = t.machine ?? null,
    n = $af(e),
    {
      worker: i
    } = fHv(e);
  return {
    kind: n,
    status: n === "worker-without-cursor-server" ? "private-worker" : "reachable",
    workerDesktopAvailable: i ? YnC(i) : void 0,
    workerCursorServerUnavailableReason: i?.cursorServer?.unavailableReason,
    workerWorkspaceRootPath: Haf(e)
  };
}
function uLs(t, e) {
  const n = dLs.get(e);
  if (n) return n;
  const i = (async () => {
    for (let r = 0;; r++) try {
      const o = await (await t.backgroundComposerClient()).getMachine({
          bcId: e
        }),
        {
          kind: a,
          status: l,
          workerDesktopAvailable: c,
          workerCursorServerUnavailableReason: u,
          workerWorkspaceRootPath: d
        } = eiC(o);
      a !== "unknown" && Ass(e, a), Waf(e, d), gcc(e, l, c, u);
      return;
    } catch (s) {
      if (lHv(s)) {
        gcc(e, "preparing");
        return;
      }
      const o = ZnC(s);
      if (o === "transient" && r < _Hv) {
        await new Promise(a => setTimeout(a, bHv));
        continue;
      }
      gcc(e, o === "auth" ? "forbidden" : "unreachable");
      return;
    }
  })().finally(() => {
    dLs.delete(e);
  });
  return dLs.set(e, i), i;
}
function gYe(t, e, n) {
  const i = gHv(37),
    r = n?.enabled ?? !0,
    s = n?.watchWorkerDesktop ?? !1,
    o = n?.recheckUnreachableOn,
    a = Np(t, Ql);
  let l;
  e: {
    if (e) {
      l = e;
      break e;
    }
    if (!t) {
      l = void 0;
      break e;
    }
    const U = t.workspaceIdentifier,
      $ = (Kl(U) ? U.uri : Eh(U) ? U.configPath : void 0)?.authority;
    let H;
    i[0] !== $ ? (H = pF($), i[0] = $, i[1] = H) : H = i[1], l = H;
  }
  const c = l;
  let u;
  i[2] !== c ? (u = () => c ? fcc(c) : void 0, i[2] = c, i[3] = u) : u = i[3];
  const d = u,
    h = cLs(bcc, d, d);
  let p;
  i[4] !== c ? (p = () => c ? VnC(c) : void 0, i[4] = c, i[5] = p) : p = i[5];
  const f = p,
    g = cLs(bcc, f, f);
  let _;
  i[6] !== c ? (_ = () => c ? KnC(c) : void 0, i[6] = c, i[7] = _) : _ = i[7];
  const b = _,
    y = cLs(bcc, b, b);
  let S, k;
  i[8] !== a || i[9] !== c || i[10] !== r ? (S = () => {
    !r || !c || !a || uLs(a, c).catch(riC);
  }, k = [a, c, r], i[8] = a, i[9] = c, i[10] = r, i[11] = S, i[12] = k) : (S = i[11], k = i[12]), _cc(S, k);
  let w, T;
  i[13] !== a || i[14] !== c || i[15] !== r || i[16] !== o ? (w = () => {
    !r || !c || !a || o === void 0 || fcc(c) !== "unreachable" || uLs(a, c).catch(iiC);
  }, T = [a, c, r, o], i[13] = a, i[14] = c, i[15] = r, i[16] = o, i[17] = w, i[18] = T) : (w = i[17], T = i[18]), _cc(w, T);
  let I, A;
  i[19] !== a || i[20] !== c || i[21] !== h || i[22] !== r || i[23] !== s || i[24] !== g ? (I = () => {
    const j = h === "preparing" ? yHv : h === "forbidden" || s && (h === "unreachable" || h === "private-worker" || h === "reachable" && g === !1) ? SHv : void 0;
    if (!r || !c || !a || j === void 0) return;
    const $ = setInterval(() => {
      uLs(a, c).catch(niC);
    }, j);
    return () => {
      clearInterval($);
    };
  }, A = [a, c, h, r, s, g], i[19] = a, i[20] = c, i[21] = h, i[22] = r, i[23] = s, i[24] = g, i[25] = I, i[26] = A) : (I = i[25], A = i[26]), _cc(I, A);
  let P;
  i[27] !== a || i[28] !== c ? (P = () => !c || !a ? Promise.resolve() : uLs(a, c).catch(tiC), i[27] = a, i[28] = c, i[29] = P) : P = i[29];
  const M = P;
  if (!r || !c || !a) {
    let U;
    return i[30] !== M ? (U = {
      status: "loading",
      workerDesktopAvailable: void 0,
      workerCursorServerUnavailableReason: void 0,
      retry: M
    }, i[30] = M, i[31] = U) : U = i[31], U;
  }
  const N = h ?? "loading";
  let O;
  return i[32] !== M || i[33] !== N || i[34] !== y || i[35] !== g ? (O = {
    status: N,
    workerDesktopAvailable: g,
    workerCursorServerUnavailableReason: y,
    retry: M
  }, i[32] = M, i[33] = N, i[34] = y, i[35] = g, i[36] = O) : O = i[36], O;
}
function tiC() {}
function niC() {}
function iiC() {}
function riC() {}
function vHv(t) {
  const e = gHv(2);
  let n;
  e[0] !== t ? (n = () => t === void 0 ? void 0 : cAn(t), e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  return cLs(JnC, i, i);
}
var _Hv,
  bHv,
  yHv,
  SHv,
  dLs,
  Tdt = L({
    "use-machine-reachability.react.js"() {
      "use strict";

      E(), Gd(), mp(), Sd(), fVt(), jc(), Yn(), dHv(), pHv(), vcc(), _Hv = 2, bHv = 3e3, yHv = 15e3, SHv = 6e4, dLs = new Map();
    }
  }),
  GM,
  kI,
  ycc,
  kHv,
  hLs,
  UBi,
  pLs,
  mLs,
  jBi,
  vYe,
  fLs,
  $Bi,
  Scc,
  kcc,
  Xx = L({
    "glass-menu-dimensions.js"() {
      "use strict";

      E(), GM = 220, kI = 420, ycc = 280, kHv = 360, hLs = 420, UBi = 300, pLs = 340, mLs = 380, jBi = 480, vYe = 260, fLs = 360, $Bi = 400, Scc = 400, kcc = 200;
    }
  });
import { c as siC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as H2t, jsxs as oiC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function aiC(t, e) {
  if (!(t.id === "workbench.action.terminal.new" || t.id === "workbench.action.terminal.clear" || t.id === "workbench.action.terminal.switchTerminal")) return e.lookupKeybinding(t.id)?.getLabel() ?? void 0;
}
function liC({
  action: t,
  key: e,
  keyPrefix: n,
  keybindingService: i,
  onSelectAction: r
}) {
  if (t instanceof yz) return oiC(vl.SubMenu, {
    children: [H2t(vl.SubMenuTrigger, {
      children: t.label
    }), H2t(vl.SubMenuContent, {
      "aria-label": t.label,
      maxWidth: kI,
      minWidth: GM,
      children: H2t(wHv, {
        actions: t.actions,
        keyPrefix: `${n}-sub`,
        keybindingService: i,
        onSelectAction: r
      })
    })]
  }, e);
  const s = aiC(t, i);
  return H2t(vl.Item, {
    disabled: !t.enabled,
    label: t.label,
    onSelect: () => {
      t.enabled && r(t);
    },
    trailing: s,
    children: t.label
  }, e);
}
function wHv({
  actions: t,
  keyPrefix: e,
  keybindingService: n,
  onSelectAction: i
}) {
  const r = [];
  let s = [];
  const o = () => {
    s.length !== 0 && (r.push(H2t(vl.Section, {
      children: s
    }, `${e}-sec-${r.length}`)), s = []);
  };
  for (const [a, l] of t.entries()) {
    if (l instanceof Qh) {
      o();
      continue;
    }
    s.push(liC({
      action: l,
      key: `${e}-a-${a}-${l.id}`,
      keyPrefix: e,
      keybindingService: n,
      onSelectAction: i
    }));
  }
  return o(), r;
}
function ciC(t) {
  const e = siC(8),
    {
      workspace: n,
      open: i,
      onOpenChange: r,
      actions: s,
      onSelectAction: o
    } = t,
    a = ji(n, Pye);
  let l;
  e[0] !== s || e[1] !== a || e[2] !== o ? (l = H2t(vl.Content, {
    "aria-label": "Terminal actions",
    maxHeight: "100dvh",
    maxWidth: kI,
    minWidth: GM,
    children: H2t(wHv, {
      actions: s,
      keyPrefix: "term-ctx",
      keybindingService: a,
      onSelectAction: o
    })
  }), e[0] = s, e[1] = a, e[2] = o, e[3] = l) : l = e[3];
  let c;
  return e[4] !== r || e[5] !== i || e[6] !== l ? (c = H2t(vl, {
    onOpenChange: r,
    open: i,
    children: l
  }), e[4] = r, e[5] = i, e[6] = l, e[7] = c) : c = e[7], c;
}
var uiC = L({
  "glass-terminal-context-menu.react.js"() {
    "use strict";

    E(), Rt(), gu(), SDe(), Xx(), Yn();
  }
});
function diC(t) {
  switch (t) {
    case "operator_opt_out":
      return "To use the terminal, restart the worker with the --connect-workspace flag";
    case "worker_not_linux":
      return "Terminal is only available on Linux workers";
    case "worker_disconnected":
      return "This agent's worker is offline. Start it to use the terminal.";
    default:
      return "Terminal is not available for self-hosted workers";
  }
}
var hiC = L({
  "private-worker-terminal-message.js"() {
    "use strict";

    E();
  }
});
function piC({
  requestVersion: t,
  visible: e
}) {
  return {
    enabled: e && t > 0,
    on: [t],
    select: "all",
    tier: "frame"
  };
}
function miC(t, e) {
  const n = t?.selection;
  return !n || n.includes(`
`) ? e : n;
}
function wcc(t, e) {
  return {
    caseSensitive: t.matchCase,
    wholeWord: t.wholeWord,
    regex: t.regex,
    incremental: e
  };
}
function fiC(t) {
  const e = t?.xterm?.findResult;
  return e ? {
    activeMatchOrdinal: e.resultIndex + 1,
    matches: e.resultCount
  } : {
    activeMatchOrdinal: 0,
    matches: 0
  };
}
async function giC(t) {
  const {
      terminal: e,
      query: n,
      options: i
    } = t,
    r = e?.xterm;
  if (r) {
    if (!n) {
      r.clearSearchDecorations();
      return;
    }
    await r.findPrevious(n, wcc(i, !0));
  }
}
async function viC(t) {
  const {
    terminal: e,
    query: n,
    options: i
  } = t;
  n && (await e?.xterm?.findNext(n, wcc(i, !1)));
}
async function _iC(t) {
  const {
    terminal: e,
    query: n,
    options: i
  } = t;
  n && (await e?.xterm?.findPrevious(n, wcc(i, !1)));
}
function biC(t) {
  t?.xterm?.clearSearchDecorations();
}
var CHv,
  yiC = L({
    "terminal-find.js"() {
      "use strict";

      E(), CHv = {
        matchCase: !1,
        wholeWord: !1,
        regex: !1
      };
    }
  });
import { c as SiC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Ccc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function kiC(t) {
  const e = SiC(32),
    {
      activeMatchOrdinal: n,
      inputRef: i,
      matches: r,
      matchCase: s,
      wholeWord: o,
      regex: a,
      query: l,
      onClose: c,
      onFindNext: u,
      onFindPrevious: d,
      onFocusChange: h,
      onQueryChange: p,
      onToggleMatchCase: f,
      onToggleWholeWord: g,
      onToggleRegex: _
    } = t;
  let b;
  e[0] !== c || e[1] !== u || e[2] !== d || e[3] !== f || e[4] !== _ || e[5] !== g ? (b = O => {
    if (O.key === "Enter") {
      O.preventDefault(), O.stopPropagation(), O.shiftKey ? d() : u();
      return;
    }
    if (O.key === "Escape") {
      O.preventDefault(), O.stopPropagation(), c();
      return;
    }
    if (!(!O.altKey || O.ctrlKey || O.shiftKey || O.metaKey)) e: switch (O.code) {
      case "KeyC":
        {
          O.preventDefault(), O.stopPropagation(), f();
          break e;
        }
      case "KeyW":
        {
          O.preventDefault(), O.stopPropagation(), g();
          break e;
        }
      case "KeyR":
        O.preventDefault(), O.stopPropagation(), _();
    }
  }, e[0] = c, e[1] = u, e[2] = d, e[3] = f, e[4] = _, e[5] = g, e[6] = b) : b = e[6];
  const y = b;
  let S;
  e: {
    if (!l) {
      S = " ";
      break e;
    }
    if (r === 0) {
      S = "No results";
      break e;
    }
    S = `${n} of ${r}`;
  }
  const k = S;
  let w;
  e[7] !== s || e[8] !== f ? (w = {
    label: "Aa",
    ariaLabel: "Match case",
    active: s,
    onClick: f
  }, e[7] = s, e[8] = f, e[9] = w) : w = e[9];
  let T;
  e[10] !== g || e[11] !== o ? (T = {
    label: "ab",
    ariaLabel: "Whole word",
    active: o,
    onClick: g
  }, e[10] = g, e[11] = o, e[12] = T) : T = e[12];
  let I;
  e[13] !== _ || e[14] !== a ? (I = {
    label: ".*",
    ariaLabel: "Use regular expression",
    active: a,
    onClick: _
  }, e[13] = _, e[14] = a, e[15] = I) : I = e[15];
  let A;
  e[16] !== w || e[17] !== T || e[18] !== I ? (A = [w, T, I].map(wiC), e[16] = w, e[17] = T, e[18] = I, e[19] = A) : A = e[19];
  const P = A,
    M = !l || r === 0;
  let N;
  return e[20] !== k || e[21] !== y || e[22] !== i || e[23] !== c || e[24] !== u || e[25] !== d || e[26] !== h || e[27] !== p || e[28] !== l || e[29] !== M || e[30] !== P ? (N = Ccc("div", {
    "data-component": "glass-terminal-find-bar",
    className: "glass-10l6tqk glass-e6tamo glass-a6qrhg glass-oegz02 glass-qsyp3g glass-18b33ah glass-67bb7w",
    children: Ccc(TWt, {
      countStyle: THv.count,
      extraControls: P,
      inputAriaLabel: "Find in terminal",
      inputRef: i,
      matchCountLabel: k,
      navigationDisabled: M,
      onClose: c,
      onFocusChange: h,
      onKeyDown: y,
      onNext: u,
      onPrevious: d,
      onQueryChange: p,
      placeholder: "Find",
      query: l
    })
  }), e[20] = k, e[21] = y, e[22] = i, e[23] = c, e[24] = u, e[25] = d, e[26] = h, e[27] = p, e[28] = l, e[29] = M, e[30] = P, e[31] = N) : N = e[31], N;
}
function wiC(t) {
  return Ccc("button", {
    "aria-label": t.ariaLabel,
    "aria-pressed": t.active,
    "data-active": t.active || void 0,
    onClick: t.onClick,
    onMouseDown: CiC,
    type: "button",
    ...{
      0: {
        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-1264ykn glass-1fgtraw glass-exx8yu glass-g31tg3 glass-18d9i69 glass-43mhey glass-mkeg23 glass-1y0btm7 glass-9r1u3d glass-1043rbw glass-jbqb8w glass-qjnua1 glass-4b2ntj glass-7gh5u8 glass-1wm8ruf glass-ss6m8b glass-1ypdohk glass-4xl6zf glass-9v5kkp glass-8uuyvi glass-wlpgjh"
      },
      1: {
        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-1264ykn glass-1fgtraw glass-exx8yu glass-g31tg3 glass-18d9i69 glass-43mhey glass-mkeg23 glass-1y0btm7 glass-1043rbw glass-1wm8ruf glass-ss6m8b glass-1ypdohk glass-4xl6zf glass-9v5kkp glass-8uuyvi glass-wlpgjh glass-flfp0o glass-qjnua1 glass-qz0629 glass-1wd3ewq glass-7gh5u8"
      }
    }[!!t.active << 0],
    children: t.label
  }, t.ariaLabel);
}
function CiC(t) {
  return t.preventDefault();
}
var THv,
  TiC = L({
    "terminal-find-bar.react.js"() {
      "use strict";

      E(), Rt(), THv = {
        count: {
          k7Eaqz: "glass-zhpm5q",
          k1xSpc: "glass-3nfvp2",
          kjj79g: "glass-13a6bvl",
          kcqcaj: "glass-ss6m8b",
          $$css: !0
        }
      };
    }
  });
function EiC(t) {
  let e = null,
    n = null,
    i = null,
    r = null,
    s = !1;
  const o = new Map();
  let a = 0;
  function l() {
    return `req-${++a}-${Date.now()}`;
  }
  function c() {
    if (s) return Promise.reject(new Error("WebSocket transport disposed"));
    if (e?.readyState === WebSocket.OPEN) return Promise.resolve(e);
    if (i) return i;
    const g = new Promise((_, b) => {
      r = b;
      const y = t.connectTimeout ?? 1e4,
        S = setTimeout(() => {
          i === g && (i = null, r = null), n === w && (n = null);
          try {
            w.close();
          } catch {}
          b(new Error("WebSocket connection timeout"));
        }, y);
      let k = t.baseUrl;
      if (t.authToken) {
        const T = new URL(k);
        T.searchParams.set("token", t.authToken), k = T.toString();
      }
      const w = new WebSocket(k);
      n = w, w.onopen = () => {
        if (clearTimeout(S), n === w && (n = null), s) {
          try {
            w.close();
          } catch {}
          i === g && (i = null, r = null), b(new Error("WebSocket transport disposed"));
          return;
        }
        e = w, i === g && (i = null, r = null), _(w);
      }, w.onerror = () => {
        clearTimeout(S), n === w && (n = null), i === g && (i = null, r = null), b(new Error("WebSocket connection failed"));
      }, w.onclose = T => {
        e === w && (e = null);
        const A = i === g;
        A && (i = null, r = null), n === w && (n = null), A && (clearTimeout(S), b(new Error(`WebSocket closed: ${T.code} ${T.reason}`)));
        for (const [P, M] of o) M.socket === w && (M.reject(new Error(`WebSocket closed: ${T.code} ${T.reason}`)), o.delete(P));
      }, w.onmessage = T => {
        try {
          const I = JSON.parse(T.data),
            A = o.get(I.requestId);
          A && A.onMessage(I);
        } catch {}
      };
    });
    return i = g, g;
  }
  function u(g, _) {
    if (g.readyState !== WebSocket.OPEN) throw new Error("WebSocket not connected");
    g.send(JSON.stringify(_));
  }
  function d(g, _ = !1) {
    const y = {
      "content-type": _ ? "application/connect+proto" : "application/proto",
      "connect-protocol-version": "1"
    };
    return g && (g instanceof Headers ? g : new Headers(g)).forEach((k, w) => {
      y[w] = k;
    }), t.authToken && (y.authorization = `Bearer ${t.authToken}`), y;
  }
  function h(g) {
    return e2(Ar.wrap(g));
  }
  function p(g) {
    return P3(g).buffer;
  }
  return {
    transport: {
      async unary(g, _, b, y, S, k) {
        const w = await c(),
          T = l(),
          I = `/${g.typeName}/${_.name}`,
          P = new _.I(k).toBinary(),
          M = h(P);
        return new Promise((N, O) => {
          let U = new Headers(),
            j = new Headers(),
            $ = null,
            H = 200,
            W,
            z;
          const K = () => {
              o.delete(T), W !== void 0 && (clearTimeout(W), W = void 0), z && b && (b.removeEventListener("abort", z), z = void 0);
            },
            G = () => {
              if (w.readyState === WebSocket.OPEN) try {
                w.send(JSON.stringify({
                  type: 2,
                  requestId: T
                }));
              } catch {}
            },
            Y = ee => {
              K(), G(), O(ee);
            },
            Q = {
              socket: w,
              reject: ee => {
                K(), O(ee);
              },
              onMessage: ee => {
                switch (ee.type) {
                  case 4:
                    {
                      U = new Headers(), H = ee.status;
                      for (const [te, ie] of Object.entries(ee.headers)) U.set(te, ie);
                      break;
                    }
                  case 3:
                    {
                      $ = p(ee.body);
                      break;
                    }
                  case 5:
                    {
                      K(), j = new Headers();
                      for (const [te, ie] of Object.entries(ee.trailers)) j.set(te, ie);
                      if (H >= 200 && H < 300 && $) {
                        const te = _.O.fromBinary($);
                        N({
                          stream: !1,
                          service: g,
                          method: _,
                          header: U,
                          trailer: j,
                          message: te
                        });
                      } else {
                        const te = j.get("grpc-message") || "Request failed";
                        O(new Error(`${H}: ${te}`));
                      }
                      break;
                    }
                  case 6:
                    {
                      K(), O(new Error(`${ee.code}: ${ee.message}`));
                      break;
                    }
                }
              }
            };
          if (o.set(T, Q), b) {
            if (b.aborted) {
              Y(new Error("Request aborted"));
              return;
            }
            z = () => {
              Y(new Error("Request aborted"));
            }, b.addEventListener("abort", z);
          }
          y !== void 0 && y > 0 && (W = setTimeout(() => {
            Y(new Error(`Request timed out after ${y}ms`));
          }, y));
          const X = {
            type: 1,
            requestId: T,
            path: I,
            method: "POST",
            headers: d(S),
            body: M
          };
          try {
            u(w, X);
          } catch (ee) {
            K(), O(ee instanceof Error ? ee : new Error(String(ee)));
          }
        });
      },
      async stream(g, _, b, y, S, k) {
        throw new Error("Glass WebSocket Connect transport: server streaming not implemented (Glass tmux integration only uses unary RPCs)");
      }
    },
    dispose: () => {
      if (s) return;
      s = !0;
      const g = e,
        _ = n,
        b = r;
      e = null, n = null, i = null, r = null;
      for (const [y, S] of o) S.reject(new Error("WebSocket transport disposed")), o.delete(y);
      b && b(new Error("WebSocket transport disposed"));
      for (const y of [g, _]) if (y) try {
        y.close();
      } catch {}
    }
  };
}
var IiC = L({
  "glass-connect-ws-transport.js"() {
    "use strict";

    E(), za();
  }
});
function xiC(t) {
  const e = t.machine?.reference;
  if (e?.case === "pod") return e.value;
  if (t.machine?.pod) return t.machine.pod;
}
function AiC(t) {
  if (!(!t?.podId || !t.tenantId || !t.cluster || !t.networkToken || !t.ptyAuthToken)) return {
    podId: t.podId,
    tenantId: t.tenantId,
    cluster: t.cluster,
    networkToken: t.networkToken,
    ptyAuthToken: t.ptyAuthToken
  };
}
function RiC(t) {
  const e = t.podId.replace(/^pod-/, ""),
    n = new URL(`wss://${t.tenantId}-pod-${e}-${EHv}.${t.cluster}.${IHv}:443/`);
  return n.searchParams.set("network_token", t.networkToken), n.toString();
}
function PiC(t) {
  return `${t.tenantId}|${t.podId}|${t.cluster}|${t.ptyAuthToken}`;
}
var EHv,
  IHv,
  xHv,
  Tcc,
  Ecc,
  AHv,
  Gen,
  gLs,
  HBi = L({
    "glass-tmux-session-service.js"() {
      "use strict";

      E(), Gd(), sug(), L3i(), qt(), Ve(), Un(), kt(), jc(), Cu(), IiC(), EHv = 26054, IHv = "cursorvm.com", xHv = 300 * 1e3, Tcc = "/exec-daemon/tmux", Ecc = "/exec-daemon/tmux.portal.conf", AHv = "glass-tmux:", Gen = gl("glassTmuxSessionService"), gLs = class extends at {
        constructor(t, e) {
          super(), this._aiService = t, this._logService = e, this._podInfoCache = new Map(), this._inFlightPodInfo = new Map(), this._connections = new Map(), this._onDidInvalidateSessions = this._register(new Ze()), this.onDidInvalidateSessions = this._onDidInvalidateSessions.event;
        }
        async getPodInfo(t) {
          const e = this._podInfoCache.get(t);
          if (e && Date.now() - e.fetchedAtMs < xHv) return e.podInfo;
          const n = this._inFlightPodInfo.get(t);
          if (n) return n;
          const i = this._fetchPodInfo(t);
          this._inFlightPodInfo.set(t, i);
          try {
            const r = await i;
            return r ? this._podInfoCache.set(t, {
              fetchedAtMs: Date.now(),
              podInfo: r
            }) : this._podInfoCache.delete(t), r;
          } finally {
            this._inFlightPodInfo.delete(t);
          }
        }
        async _fetchPodInfo(t) {
          try {
            const n = await (await this._aiService.backgroundComposerClient()).getMachine({
              bcId: t
            });
            return AiC(xiC(n));
          } catch (e) {
            this._logService.warn(`[glass-tmux] getMachine failed for bcId=${t}`, e);
            return;
          }
        }
        async _getClient(t) {
          const e = await this.getPodInfo(t);
          if (!e) return;
          const n = PiC(e),
            i = this._connections.get(t);
          if (i && i.podInfoKey === n) return {
            client: i.client,
            pod: e
          };
          i && i.handle.dispose();
          const r = EiC({
              baseUrl: RiC(e),
              authToken: e.ptyAuthToken
            }),
            s = lJa(q2l, r.transport);
          return this._connections.set(t, {
            podInfoKey: n,
            client: s,
            handle: r
          }), {
            client: s,
            pod: e
          };
        }
        async listSessions(t) {
          const e = await this._getClient(t);
          if (!e) return [];
          try {
            return (await e.client.listSessions({})).sessions ?? [];
          } catch (n) {
            return this._logService.warn(`[glass-tmux] ListSessions failed for bcId=${t}`, n), [];
          }
        }
        async createSession(t, e) {
          const n = await this._getClient(t);
          if (n) try {
            const i = await n.client.createSession({
              ...e,
              kind: e.kind ?? XVe.USER_MANUAL
            });
            return this._onDidInvalidateSessions.fire({
              bcId: t
            }), i.session ? i.session : void 0;
          } catch (i) {
            this._logService.warn(`[glass-tmux] CreateSession failed for bcId=${t}`, i);
            return;
          }
        }
        async killSession({
          bcId: t,
          sessionId: e
        }) {
          const n = await this._getClient(t);
          if (n) try {
            await n.client.killSession({
              sessionId: e
            }), this._onDidInvalidateSessions.fire({
              bcId: t
            });
          } catch (i) {
            this._logService.warn(`[glass-tmux] KillSession failed for bcId=${t} sessionId=${e}`, i);
          }
        }
        invalidate(t) {
          this._podInfoCache.delete(t);
          const e = this._connections.get(t);
          e && (e.handle.dispose(), this._connections.delete(t)), this._onDidInvalidateSessions.fire({
            bcId: t
          });
        }
        dispose() {
          for (const t of this._connections.values()) t.handle.dispose();
          this._connections.clear(), super.dispose();
        }
      }, gLs = Ae([F(0, Ql), F(1, Lc)], gLs), Cn(Gen, gLs, 1, 1);
    }
  });
async function RHv(t) {
  switch (t.kind) {
    case "agent":
      return (await t.prettyDialogService.openDialog({
        title: D("glass.terminal.confirmCloseAgent.title", "Stop Agent Terminal?"),
        message: D("glass.terminal.confirmCloseAgent.message", "This is an agent's background terminal. Closing it will stop any process currently running in it."),
        primaryButton: {
          id: Icc,
          label: D("glass.terminal.confirmCloseAgent.close", "Stop Terminal")
        },
        cancelButton: {
          id: "cancel",
          label: D("glass.terminal.confirmCloseAgent.cancel", "Cancel")
        },
        dialogKey: PHv,
        shouldShowDontAskAgain: !0,
        dontAskAgainLabel: D("glass.terminal.dontAskAgain", "Don't ask again")
      })) === Icc;
    case "workspace":
      return t.instance.hasChildProcesses ? (await t.prettyDialogService.openDialog({
        title: D("glass.terminal.confirmCloseBusy.title", "Close Terminal?"),
        message: D("glass.terminal.confirmCloseBusy.message", "This terminal has a running process. Closing it will terminate the process."),
        primaryButton: {
          id: xcc,
          label: D("glass.terminal.confirmCloseBusy.close", "Close Terminal")
        },
        cancelButton: {
          id: "cancel",
          label: D("glass.terminal.confirmCloseBusy.cancel", "Cancel")
        },
        dialogKey: MHv,
        shouldShowDontAskAgain: !0,
        dontAskAgainLabel: D("glass.terminal.dontAskAgain", "Don't ask again")
      })) === xcc : !0;
    default:
      return t.kind;
  }
}
var PHv,
  MHv,
  Icc,
  xcc,
  DHv = L({
    "terminal-close-confirmation.js"() {
      "use strict";

      E(), Lt(), PHv = "glass.terminal.confirmCloseAgentTerminal", MHv = "glass.terminal.confirmCloseBusyTerminal", Icc = "close-agent-terminal", xcc = "close-busy-terminal";
    }
  });
function MiC(t, e, n) {
  return e ? FKt(t, e, i => i.composerId) ?? n : n;
}
var DiC = L({
  "resolve-live-composer-id.js"() {
    "use strict";

    E(), OM();
  }
});
import { c as NiC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as LiC } from "./react-runtime/react/esm-index-production.js";
function OiC(t, e) {
  const n = Math.floor((e - t) / 1e3);
  if (n < 60) return `${n}s`;
  const i = Math.floor(n / 60);
  if (i < 60) return `${i}m`;
  const r = Math.floor(i / 60),
    s = i % 60;
  return s > 0 ? `${r}h ${s}m` : `${r}h`;
}
function NHv(t) {
  const e = NiC(4),
    n = cN(),
    i = t !== void 0,
    [r, s] = LiC(FiC);
  let o;
  if (e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = () => s(Date.now()), e[0] = o) : o = e[0], RDe(o, i ? 1e3 : null), t === void 0) return "";
  const a = Math.max(n, r);
  let l;
  return e[1] !== t || e[2] !== a ? (l = OiC(t, a), e[1] = t, e[2] = a, e[3] = l) : l = e[3], l;
}
function FiC() {
  return Date.now();
}
var BiC = L({
  "use-ticking-elapsed.react.js"() {
    "use strict";

    E(), MP(), PDe();
  }
});
import { c as Acc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as WBi, useRef as UiC, useState as vLs } from "./react-runtime/react/esm-index-production.js";
function jiC() {
  const t = Acc(5),
    e = Qe(Pr);
  let n;
  t[0] !== e ? (n = () => e.checkFeatureGate(Rcc, {
    disableExposureLog: !1
  }), t[0] = e, t[1] = n) : n = t[1];
  const [i, r] = vLs(n);
  let s, o;
  return t[2] !== e ? (s = () => {
    const a = () => {
      r(e.checkFeatureGate(Rcc, {
        disableExposureLog: !1
      }));
    };
    a();
    const l = e.onDidChangeGates(a);
    return () => l.dispose();
  }, o = [e], t[2] = e, t[3] = s, t[4] = o) : (s = t[3], o = t[4]), WBi(s, o), i;
}
function $iC(t) {
  const e = Acc(5),
    {
      bcId: n
    } = t,
    i = jiC(),
    r = Qe(Gen),
    s = !!(i && n),
    [o, a] = vLs(void 0),
    l = s && o !== void 0 && o.bcId === n && o.present;
  let c, u;
  return e[0] !== n || e[1] !== s || e[2] !== r ? (c = () => {
    if (!s || !n) return;
    let d = !1;
    return r.getPodInfo(n).then(h => {
      d || a({
        bcId: n,
        present: !!h
      });
    }), () => {
      d = !0;
    };
  }, u = [n, s, r], e[0] = n, e[1] = s, e[2] = r, e[3] = c, e[4] = u) : (c = e[3], u = e[4]), WBi(c, u), l;
}