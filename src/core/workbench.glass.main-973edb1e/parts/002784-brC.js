function brC(t) {
  const e = F5n(145),
    {
      ownerAgentId: n,
      terminalId: i
    } = t,
    {
      groupId: r,
      tabId: s
    } = o$(),
    {
      workspace: o,
      resolvedAgentReference: a,
      isResizing: l,
      isPtyConnecting: c,
      selectionMenuSideChatAvailable: u
    } = _f(),
    d = a.header.source === "cloud" ? a.header.id : void 0,
    h = ji(o, dh);
  ji(o, dre);
  const p = gYe(o, d),
    f = p.retry,
    {
      reconnectWorkspace: g,
      isWorkspaceDisconnected: _
    } = OBi(o, a);
  let b;
  e[0] !== g || e[1] !== f || e[2] !== h ? (b = () => {
    (async () => (await Promise.all([f(), g({
      userInitiated: !0
    })]), await h.createTerminal()))();
  }, e[0] = g, e[1] = f, e[2] = h, e[3] = b) : b = e[3];
  const y = b,
    {
      editorPreferences: S,
      setEditorPreferences: k,
      sidebarExpanded: w,
      setSidebarExpanded: T
    } = pcc(r, "terminal");
  let I;
  e[4] !== S.terminalTreeWidth ? (I = WHv(S.terminalTreeWidth), e[4] = S.terminalTreeWidth, e[5] = I) : I = e[5];
  const A = I;
  let P;
  e[6] !== k ? (P = Ei => {
    k(Pn => ({
      ...Pn,
      terminalTreeWidth: WHv(Ei)
    }));
  }, e[6] = k, e[7] = P) : P = e[7];
  let M;
  e[8] !== P || e[9] !== A ? (M = {
    defaultWidth: Dcc,
    minWidth: Ncc,
    maxWidth: Lcc,
    direction: "left",
    controlledWidth: A,
    onResizeEnd: P
  }, e[8] = P, e[9] = A, e[10] = M) : M = e[10];
  const {
      width: N,
      isResizing: O,
      panelRef: U,
      handleProps: j
    } = j2t(M),
    {
      onMouseDown: $
    } = j,
    {
      terminalInstanceId: H,
      terminal: W,
      terminalIdentity: z,
      isActive: K
    } = prC(i),
    G = z?.openMode === "readonly",
    Y = !!W && !G,
    Q = grC(W, Y);
  drC(W, G);
  const [X, ee] = U5n(!1),
    [te, ie] = U5n(!1),
    [re, se] = U5n(""),
    [oe, le] = U5n(CHv),
    [ce, ae] = U5n(0),
    de = B5n(null),
    ue = B5n(null),
    pe = frC(W);
  mrC(W, ue, l || O, h, s);
  let me;
  e[11] !== K || e[12] !== W ? (me = () => {
    K && W && W.focusWhenReady(!0);
  }, e[11] = K, e[12] = W, e[13] = me) : me = e[13], du("focusInEditorRequested", me);
  let fe;
  e[14] !== W ? (fe = () => {
    W && W.focusWhenReady(!0);
  }, e[14] = W, e[15] = fe) : fe = e[15], Y1i(W ? fe : null);
  let ge;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (ge = () => {
    ae(wrC);
  }, e[16] = ge) : ge = e[16];
  const _e = ge;
  let Ee;
  e[17] !== W ? (Ee = () => {
    se(Ei => miC(W, Ei)), ee(!0), ae(krC);
  }, e[17] = W, e[18] = Ee) : Ee = e[18];
  const ye = Ee;
  let Te;
  e[19] !== W ? (Te = () => {
    ee(!1), ie(!1), biC(W), W?.focusWhenReady(!0);
  }, e[19] = W, e[20] = Te) : Te = e[20];
  const Ce = Te;
  let De;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (De = Ei => {
    le(Pn => ({
      ...Pn,
      [Ei]: !Pn[Ei]
    })), _e();
  }, e[21] = De) : De = e[21];
  const Re = De;
  let Me;
  e[22] !== oe || e[23] !== re || e[24] !== W ? (Me = () => {
    viC({
      terminal: W,
      query: re,
      options: oe
    });
  }, e[22] = oe, e[23] = re, e[24] = W, e[25] = Me) : Me = e[25];
  const Fe = Me;
  let we;
  e[26] !== oe || e[27] !== re || e[28] !== W ? (we = () => {
    _iC({
      terminal: W,
      query: re,
      options: oe
    });
  }, e[26] = oe, e[27] = re, e[28] = W, e[29] = we) : we = e[29];
  const $e = we;
  let Le;
  e[30] !== K || e[31] !== ye || e[32] !== W ? (Le = Ei => {
    !K || !W || W.instanceId !== Ei || ye();
  }, e[30] = K, e[31] = ye, e[32] = W, e[33] = Le) : Le = e[33], VQt(h.onDidRequestTerminalFind, Le);
  let qe;
  e[34] !== te || e[35] !== W?.xterm ? (qe = () => {
    te || W?.xterm?.clearActiveSearchDecoration();
  }, e[34] = te, e[35] = W?.xterm, e[36] = qe) : qe = e[36];
  let Ue;
  e[37] !== te || e[38] !== W ? (Ue = [te, W], e[37] = te, e[38] = W, e[39] = Ue) : Ue = e[39], bLs(qe, Ue);
  let Pe, Oe;
  e[40] !== oe || e[41] !== re || e[42] !== X || e[43] !== W ? (Pe = () => {
    X && giC({
      terminal: W,
      query: re,
      options: oe
    });
  }, Oe = [oe, re, X, W], e[40] = oe, e[41] = re, e[42] = X, e[43] = W, e[44] = Pe, e[45] = Oe) : (Pe = e[44], Oe = e[45]), bLs(Pe, Oe);
  let Je;
  e[46] === Symbol.for("react.memo_cache_sentinel") ? (Je = {
    activeMatchOrdinal: 0,
    matches: 0
  }, e[46] = Je) : Je = e[46];
  const it = B5n(Je);
  let rt;
  e[47] !== X || e[48] !== W?.xterm ? (rt = Ei => {
    const Pn = W?.xterm;
    if (!X || !Pn) return SrC;
    const An = Pn.onDidChangeFindResults(() => Ei());
    return () => An.dispose();
  }, e[47] = X, e[48] = W?.xterm, e[49] = rt) : rt = e[49];
  const Ke = rt;
  let nt;
  e[50] !== X || e[51] !== W ? (nt = () => {
    const Ei = fiC(X ? W : void 0),
      Pn = it.current;
    return Pn.activeMatchOrdinal === Ei.activeMatchOrdinal && Pn.matches === Ei.matches ? Pn : (it.current = Ei, Ei);
  }, e[50] = X, e[51] = W, e[52] = nt) : nt = e[52];
  const ct = yLs(Ke, nt);
  let ht;
  e[53] !== u || e[54] !== W || e[55] !== o ? (ht = {
    selectionMenuSideChatAvailable: u,
    workspace: o,
    terminal: W,
    terminalContainerRef: ue
  }, e[53] = u, e[54] = W, e[55] = o, e[56] = ht) : ht = e[56];
  const {
      ctxMenuPoint: xe,
      menuActions: lt,
      onCtxMenuOpenChange: He,
      onSelectTerminalMenuAction: Ne
    } = crC(ht),
    tt = _rC(),
    ot = X && W !== void 0;
  let gt;
  e[57] !== ce || e[58] !== ot ? (gt = piC({
    requestVersion: ce,
    visible: ot
  }), e[57] = ce, e[58] = ot, e[59] = gt) : gt = e[59], ZNs(de, gt);
  const pt = X && re && W?.xterm ? ct.activeMatchOrdinal : 0,
    mt = X && re && W?.xterm ? ct.matches : 0;
  let bt;
  e[60] !== pt || e[61] !== mt ? (bt = {
    activeMatchOrdinal: pt,
    matches: mt
  }, e[60] = pt, e[61] = mt, e[62] = bt) : bt = e[62];
  const It = bt;
  let Et;
  e[63] !== a || e[64] !== o ? (Et = {
    agentReference: a,
    workspace: o
  }, e[63] = a, e[64] = o, e[65] = Et) : Et = e[65];
  const Tt = ViC(Et),
    Gt = iHv(a);
  let jt;
  e[66] !== T ? (jt = () => {
    T(yrC);
  }, e[66] = T, e[67] = jt) : jt = e[67];
  const Ft = jt,
    Wt = w ? "Hide Terminal List" : "Show Terminal List";
  let nn;
  e[68] !== Wt ? (nn = ZX(to, {
    title: Wt
  }), e[68] = Wt, e[69] = nn) : nn = e[69];
  const tn = w ? "Hide terminal list" : "Show terminal list",
    gn = w ? "layout-sidebar-right-dock" : "layout-sidebar-right-undock";
  let Tn;
  e[70] !== Ft || e[71] !== w || e[72] !== tn || e[73] !== gn ? (Tn = ZX(co, {
    "aria-expanded": w,
    "aria-label": tn,
    icon: gn,
    onClick: Ft,
    size: "md",
    iconSize: "base"
  }), e[70] = Ft, e[71] = w, e[72] = tn, e[73] = gn, e[74] = Tn) : Tn = e[74];
  let In;
  e[75] !== nn || e[76] !== Tn ? (In = ZX(Cs, {
    content: nn,
    placement: "bottom",
    children: Tn
  }), e[75] = nn, e[76] = Tn, e[77] = In) : In = e[77];
  const en = In;
  let wn;
  e[78] !== $ || e[79] !== O || e[80] !== w || e[81] !== N || e[82] !== H || e[83] !== Tt || e[84] !== U ? (wn = w ? qBi("div", {
    "data-side": "right",
    ref: U,
    style: {
      width: N
    },
    className: "glass-78zum5 glass-dt5ytf glass-euugli glass-2lah0s glass-1n2onr6 glass-jbqb8w glass-e0pwq glass-19ypqd9 glass-1arpupx glass-b3r6kr",
    children: [ZX(JiC, {
      activeTerminalId: H,
      ...Tt
    }), ZX(mYe, {
      isResizing: O,
      label: "Resize terminal tree",
      onMouseDown: $,
      position: "left",
      width: N
    })]
  }) : null, e[78] = $, e[79] = O, e[80] = w, e[81] = N, e[82] = H, e[83] = Tt, e[84] = U, e[85] = wn) : wn = e[85];
  const fn = wn,
    xn = G || void 0;
  let di;
  e[86] !== Q || e[87] !== G || e[88] !== Y || e[89] !== W ? (di = W && G ? ZX("div", {
    role: "status",
    className: "glass-3nfvp2 glass-6s0dn4 glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-1wm8ruf glass-spwq11 glass-4b2ntj",
    children: D("glass.terminal.agentReadonlyBanner", "Agent is using this terminal. It's read-only.")
  }) : Y && Q ? ZX("div", {
    title: Q,
    className: "glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-11wthnw glass-1ja60sm glass-1wd3ewq",
    children: Q
  }) : null, e[86] = Q, e[87] = G, e[88] = Y, e[89] = W, e[90] = di) : di = e[90];
  let Vn;
  e[91] !== di ? (Vn = ZX("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-euugli glass-b3r6kr",
    children: di
  }), e[91] = di, e[92] = Vn) : Vn = e[92];
  let Ti;
  e[93] !== en ? (Ti = ZX("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-2lah0s",
    children: en
  }), e[93] = en, e[94] = Ti) : Ti = e[94];
  let hi;
  e[95] !== Vn || e[96] !== Ti ? (hi = qBi(oLs, {
    children: [Vn, Ti]
  }), e[95] = Vn, e[96] = Ti, e[97] = hi) : hi = e[97];
  let Ai;
  e[98] !== tt ? (Ai = {
    backgroundColor: tt
  }, e[98] = tt, e[99] = Ai) : Ai = e[99];
  let Ci;
  e[100] !== Ce || e[101] !== It || e[102] !== oe || e[103] !== re || e[104] !== Fe || e[105] !== $e || e[106] !== ot ? (Ci = ot && ZX(kiC, {
    activeMatchOrdinal: It.activeMatchOrdinal,
    matchCase: oe.matchCase,
    matches: It.matches,
    inputRef: de,
    onClose: Ce,
    onFindNext: Fe,
    onFindPrevious: $e,
    onFocusChange: ie,
    onQueryChange: se,
    onToggleMatchCase: () => Re("matchCase"),
    onToggleRegex: () => Re("regex"),
    onToggleWholeWord: () => Re("wholeWord"),
    query: re,
    regex: oe.regex,
    wholeWord: oe.wholeWord
  }), e[100] = Ce, e[101] = It, e[102] = oe, e[103] = re, e[104] = Fe, e[105] = $e, e[106] = ot, e[107] = Ci) : Ci = e[107];
  let un;
  e[108] !== y || e[109] !== _ || e[110] !== p.status || e[111] !== p.workerCursorServerUnavailableReason || e[112] !== n || e[113] !== W || e[114] !== pe ? (un = W ? ZX("div", {
    className: pi("glass-terminal-container", {
      0: {
        className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr glass-1n2onr6 glass-rtvcze"
      },
      1: {
        className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr glass-1n2onr6 glass-rtvcze glass-g01cxk"
      }
    }[!pe << 0].className),
    "data-terminal-ready": pe || void 0,
    "data-owner-agent-id": n,
    ref: ue
  }) : p.status === "forbidden" ? ZX(yp, {
    body: "You are not authorized to access this agent's terminal."
  }) : p.status === "private-worker" ? ZX(yp, {
    body: diC(p.workerCursorServerUnavailableReason)
  }) : p.status === "unreachable" || _ ? ZX(yp, {
    body: "The agent's machine may not be running. Send a message to restart.",
    cta: {
      label: "Retry",
      onClick: y
    }
  }) : ZX(e6, {
    ariaLabel: "Loading terminal"
  }), e[108] = y, e[109] = _, e[110] = p.status, e[111] = p.workerCursorServerUnavailableReason, e[112] = n, e[113] = W, e[114] = pe, e[115] = un) : un = e[115];
  let Ln;
  e[116] !== Ci || e[117] !== un ? (Ln = qBi("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-13ly8rp glass-1yxiud8 glass-1xlntvz glass-43mhey glass-ehausa glass-1n2onr6",
    children: [Ci, un]
  }), e[116] = Ci, e[117] = un, e[118] = Ln) : Ln = e[118];
  let Jn;
  e[119] !== Ai || e[120] !== Ln ? (Jn = ZX("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-1717udv",
    style: Ai,
    children: Ln
  }), e[119] = Ai, e[120] = Ln, e[121] = Jn) : Jn = e[121];
  let Pi;
  e[122] !== Jn || e[123] !== fn ? (Pi = qBi("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j",
    children: [Jn, fn]
  }), e[122] = Jn, e[123] = fn, e[124] = Pi) : Pi = e[124];
  let Mi;
  e[125] !== Gt || e[126] !== W ? (Mi = Gt && W !== void 0 && ZX(rHv, {}), e[125] = Gt, e[126] = W, e[127] = Mi) : Mi = e[127];
  let $n;
  e[128] !== c || e[129] !== W ? ($n = c && !W && ZX("div", {
    className: "glass-fc7y3v glass-1yxxptd glass-1bignsj glass-10l6tqk glass-10a8y8t glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-ehausa glass-byyjgo glass-19aaqeu"
  }), e[128] = c, e[129] = W, e[130] = $n) : $n = e[130];
  let Nn;
  e[131] !== xe || e[132] !== lt || e[133] !== He || e[134] !== Ne || e[135] !== W || e[136] !== o ? (Nn = W && ZX(ciC, {
    actions: lt,
    onOpenChange: He,
    onSelectAction: Ne,
    open: xe,
    workspace: o
  }), e[131] = xe, e[132] = lt, e[133] = He, e[134] = Ne, e[135] = W, e[136] = o, e[137] = Nn) : Nn = e[137];
  let Gn;
  return e[138] !== xn || e[139] !== hi || e[140] !== Pi || e[141] !== Mi || e[142] !== $n || e[143] !== Nn ? (Gn = qBi("div", {
    "data-component": "terminal-tab-content",
    "data-agent-controlled": xn,
    "data-list-side": "right",
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-5yr21d glass-1n2onr6 glass-b3r6kr",
    children: [hi, Pi, Mi, $n, Nn]
  }), e[138] = xn, e[139] = hi, e[140] = Pi, e[141] = Mi, e[142] = $n, e[143] = Nn, e[144] = Gn) : Gn = e[144], Gn;
}
function yrC(t) {
  return !t;
}
function SrC() {}
function krC(t) {
  return t + 1;
}
function wrC(t) {
  return t + 1;
}
var GHv,
  Dcc,
  Ncc,
  Lcc,
  j5n,
  zBi,
  CrC = L({
    "terminal-tab-content.react.js"() {
      "use strict";

      E(), gEe(), Rt(), CR(), Ve(), Lt(), L2(), Ylt(), Txt(), ume(), DF(), k1(), $2t(), FBi(), JNs(), Yn(), w_(), a3(), Wen(), fYe(), Xg(), aLs(), sHv(), gce(), mcc(), Tdt(), uiC(), hiC(), yiC(), TiC(), erC(), urC(), GHv = {
        terminalWrapperClassName: "glass-h8yej3 glass-5yr21d",
        xtermWrapperClassName: "glass-1n2onr6"
      }, Dcc = 220, Ncc = 180, Lcc = 460, j5n = new WeakMap(), zBi = {
        acquire(t) {
          const e = j5n.get(t);
          if (e) {
            e.refCount++;
            return;
          }
          j5n.set(t, {
            refCount: 1,
            savedDisableStdin: !1,
            applied: !1
          });
        },
        apply(t) {
          const e = j5n.get(t),
            n = t.xterm?.raw;
          !e || e.applied || !n || (e.savedDisableStdin = !!n.options.disableStdin, n.options.disableStdin = !0, e.applied = !0);
        },
        release(t) {
          const e = j5n.get(t);
          if (!e || --e.refCount > 0) return;
          j5n.delete(t);
          const n = t.xterm?.raw;
          !e.applied || !n || bnC(t) || (n.options.disableStdin = e.savedDisableStdin);
        }
      };
    }
  });
import "./react-runtime/react/esm-compiler-runtime-production.js";
var TrC = L({
  "use-context-key-target.react.js"() {
    "use strict";

    E(), s0(), Yn();
  }
});
import { c as Occ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as ErC } from "./react-runtime/react/esm-index-production.js";
function Fcc(t) {
  const e = Qe(QD),
    n = Np(t, QD);
  if (t === void 0) return e;
  if (n === void 0) throw new Error("IGlassContextKeyService is not registered for the owner workspace");
  return n;
}
function vEe(t, e, n) {
  const i = Occ(6),
    r = Fcc(n?.ownerWorkspace),
    s = n?.enabled ?? !0;
  let o, a;
  i[0] !== t || i[1] !== r || i[2] !== s || i[3] !== e ? (o = l => {
    if (!s) return;
    const c = r.bindContextKey(t);
    c.set(e), l.add(On(() => c.reset()));
  }, a = [t, r, s, e], i[0] = t, i[1] = r, i[2] = s, i[3] = e, i[4] = o, i[5] = a) : (o = i[4], a = i[5]), cx(o, a);
}
function Bcc(t, e) {
  const n = Occ(9),
    i = Fcc(e?.ownerWorkspace),
    r = t.key;
  let s;
  n[0] !== r ? (s = new Set([r]), n[0] = r, n[1] = s) : s = n[1];
  const o = s,
    a = e?.fallback;
  let l;
  n[2] !== i || n[3] !== o ? (l = h => i.onDidChangeContext(p => {
    p.affectsSome(o) && h();
  }), n[2] = i, n[3] = o, n[4] = l) : l = n[4];
  const c = l;
  let u;
  return n[5] !== i || n[6] !== a || n[7] !== r ? (u = () => {
    const h = i.getContextKeyValue(r);
    return h !== void 0 ? h : a;
  }, n[5] = i, n[6] = a, n[7] = r, n[8] = u) : u = n[8], Lp(c, u);
}
function Ucc(t, e) {
  const n = Occ(5),
    i = Fcc(e?.ownerWorkspace),
    r = ErC(void 0);
  let s, o;
  n[0] !== t || n[1] !== i ? (s = l => {
    const c = i.bindContextKey(t);
    r.current = c, l.add(On(() => {
      r.current === c && (r.current = void 0), c.reset();
    }));
  }, o = [t, i], n[0] = t, n[1] = i, n[2] = s, n[3] = o) : (s = n[2], o = n[3]), P6n(s, o);
  let a;
  return n[4] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    reset: () => r.current?.reset(),
    set: l => r.current?.set(l)
  }, n[4] = a) : a = n[4], a;
}
var bYe = L({
    "use-context-key.react.js"() {
      "use strict";

      E(), Ve(), s0(), WA(), Yn(), w_(), TrC();
    }
  }),
  kLs,
  wLs,
  qHv = L({
    "local-port-router-service.js"() {
      "use strict";

      E(), qt(), Ve(), Un(), kt(), ume(), kLs = gl("localPortRouterService"), wLs = class extends at {
        constructor(t) {
          super(), this._onDidChangeLocalPort = this._register(new Ze()), this.onDidChangeLocalPort = this._onDidChangeLocalPort.event, this._register(t.onDidClaimServedPort(e => this.notifyPortChanged(e)));
        }
        onDidChangePort(t, e) {
          return this.onDidChangeLocalPort(n => {
            n === t && e();
          });
        }
        notifyPortChanged(t) {
          !Number.isInteger(t) || t <= 0 || this._onDidChangeLocalPort.fire(t);
        }
      }, wLs = Ae([F(0, FG)], wLs), Cn(kLs, wLs, 1, 1);
    }
  });
function CLs(t, e) {
  $5n.set(t, e.source), e.showHint === !0 && TLs.add(t), $cc.fire(t);
}
function IrC(t) {
  return TLs.delete(t);
}
function zHv(t) {
  $5n.delete(t), TLs.delete(t);
}
function xrC(t) {
  return $5n.has(t);
}
function ArC(t) {
  const e = $5n.get(t);
  return $5n.delete(t), e;
}
function RrC(t, e) {
  return e ? ArC(t) : void 0;
}
function jcc(t) {
  qen.has(t) || (qen.add(t), VBi.fire());
}
function PrC(t) {
  return qen.has(t);
}
function MrC(t) {
  qen.delete(t) && VBi.fire();
}
function DrC() {
  qen.size !== 0 && (qen.clear(), VBi.fire());
}
function VHv(t, e) {
  const n = H5n.get(t) ?? 0;
  if (e) {
    H5n.set(t, n + 1), n === 0 && ELs.fire();
    return;
  }
  n !== 0 && (n === 1 ? (H5n.delete(t), ELs.fire()) : H5n.set(t, n - 1));
}
function NrC(t) {
  return (H5n.get(t) ?? 0) > 0;
}
var $5n,
  TLs,
  $cc,
  Hcc,
  qen,
  VBi,
  KHv,
  H5n,
  ELs,
  YHv,
  W5n = L({
    "design-mode-pill-coordination.js"() {
      "use strict";

      E(), qt(), $5n = new Map(), TLs = new Set(), $cc = new Ze(), Hcc = $cc.event, qen = new Set(), VBi = new Ze(), KHv = VBi.event, H5n = new Map(), ELs = new Ze(), YHv = ELs.event;
    }
  }),
  Wcc,
  Gcc,
  ILs = L({
    "design-annotation-tokens.stylex.js"() {
      "use strict";

      E(), Wcc = {
        "glass-1p9osan": "glass-12jiupv glass-1p9osan",
        $$css: !0
      }, Gcc = {
        chip: {
          k1xSpc: "glass-78zum5",
          kGNEyG: "glass-6s0dn4",
          kjj79g: "glass-l56j7k",
          kMzoRj: "glass-c342km",
          ksu8eU: "glass-ng3xce",
          kWkggS: "glass-1pj7kjj",
          kMwMTN: "glass-7gtcl5",
          k63SB2: "glass-1s688f",
          kcqcaj: "glass-ss6m8b",
          kLWn49: "glass-o5v014",
          kGVxlE: "glass-gji169",
          kkrTdU: "glass-1ypdohk",
          kfzvcC: "glass-67bb7w",
          kfSwDN: "glass-87ps6o",
          $$css: !0
        }
      };
    }
  });
import { c as LrC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as OrC, useRef as xLs, useState as FrC } from "./react-runtime/react/esm-index-production.js";
import { jsx as qcc, jsxs as BrC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function UrC({
  width: t,
  height: e
}, n) {
  const i = XHv / 2,
    r = i,
    s = i,
    o = t - i,
    a = e - i,
    l = (r + o) / 2,
    c = Math.max(0, Math.min(o - r, a - s) / 2),
    u = b => Math.max(0, Math.min(b, c)),
    d = u(n.topLeft),
    h = u(n.topRight),
    p = u(n.bottomRight),
    f = u(n.bottomLeft),
    g = [`M ${l} ${s}`, `H ${o - h}`, `A ${h} ${h} 0 0 1 ${o} ${s + h}`, `V ${a - p}`, `A ${p} ${p} 0 0 1 ${o - p} ${a}`, `H ${l}`].join(" "),
    _ = [`M ${l} ${s}`, `H ${r + d}`, `A ${d} ${d} 0 0 0 ${r} ${s + d}`, `V ${a - f}`, `A ${f} ${f} 0 0 0 ${r + f} ${a}`, `H ${l}`].join(" ");
  return {
    right: g,
    left: _
  };
}
function jrC(t) {
  const e = Qr(t);
  for (let n = t.parentElement; n; n = n.parentElement) {
    const i = e.getComputedStyle(n);
    if (![i.overflow, i.overflowX, i.overflowY].some(o => o === "hidden" || o === "clip")) continue;
    if ([i.borderTopLeftRadius, i.borderTopRightRadius, i.borderBottomRightRadius, i.borderBottomLeftRadius].some(o => Number.parseFloat(o) > 0)) return n;
  }
  return null;
}
function $rC(t) {
  const e = Qr(t).getComputedStyle(t);
  return {
    rect: t.getBoundingClientRect(),
    radii: {
      topLeft: Number.parseFloat(e.borderTopLeftRadius),
      topRight: Number.parseFloat(e.borderTopRightRadius),
      bottomRight: Number.parseFloat(e.borderBottomRightRadius),
      bottomLeft: Number.parseFloat(e.borderBottomLeftRadius)
    }
  };
}
function HrC(t) {
  const e = t.closest('[data-component="root"]');
  return e?.getAttribute("data-system") !== "mac" || e.hasAttribute("data-fullscreen") ? null : {
    rect: e.getBoundingClientRect(),
    radii: {
      topLeft: KBi,
      topRight: KBi,
      bottomRight: KBi,
      bottomLeft: KBi
    }
  };
}
function WrC(t, e) {
  const n = (i, r) => {
    let s = QHv;
    for (const o of e) {
      const [a, l] = r(o.rect);
      a >= -1 && a <= zcc && l >= -1 && l <= zcc && (s = Math.max(s, o.radii[i] - Math.max(a, l, 0)));
    }
    return s;
  };
  return {
    topLeft: n("topLeft", i => [t.left - i.left, t.top - i.top]),
    topRight: n("topRight", i => [i.right - t.right, t.top - i.top]),
    bottomRight: n("bottomRight", i => [i.right - t.right, i.bottom - t.bottom]),
    bottomLeft: n("bottomLeft", i => [t.left - i.left, i.bottom - t.bottom])
  };
}
function GrC(t) {
  const e = LrC(17),
    {
      active: n
    } = t,
    [i, r] = FrC(n);
  n && !i && r(!0);
  const s = xLs(null),
    o = xLs(null),
    a = xLs(null),
    l = xLs(null);
  let c, u;
  e[0] !== i ? (c = () => {
    const T = s.current,
      I = o.current,
      A = a.current,
      P = l.current;
    if (!i || !T || !I || !A || !P) return;
    const M = jrC(T),
      N = () => {
        const U = T.getBoundingClientRect(),
          {
            width: j,
            height: $
          } = U;
        if (j <= 0 || $ <= 0) {
          A.removeAttribute("d"), P.removeAttribute("d");
          return;
        }
        const H = [M && $rC(M), HrC(T)].filter(qrC),
          W = UrC({
            width: j,
            height: $
          }, WrC(U, H));
        I.setAttribute("viewBox", `0 0 ${j} ${$}`), A.setAttribute("d", W.right), P.setAttribute("d", W.left);
      };
    N();
    const O = new ResizeObserver(N);
    return O.observe(T), () => O.disconnect();
  }, u = [i], e[0] = i, e[1] = c, e[2] = u) : (c = e[1], u = e[2]), OrC(c, u);
  let d;
  e[3] !== n ? (d = () => {
    n || r(!1);
  }, e[3] = n, e[4] = d) : d = e[4];
  const h = d;
  if (!i) return null;
  let p;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    0: {
      className: "glass-1lliihq glass-h8yej3 glass-5yr21d glass-1rea2x4 glass-tsvl71 glass-1debuo4 glass-1u6ievf glass-1a5igra glass-2zeg4r"
    },
    1: {
      className: "glass-1lliihq glass-h8yej3 glass-5yr21d glass-1rea2x4 glass-tsvl71 glass-1debuo4 glass-1u6ievf glass-1a5igra glass-r5qcrs"
    }
  }, e[5] = p) : p = e[5];
  const f = p[!!n << 0];
  let g;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    0: {
      className: "glass-bh8q5q glass-1bvbybl glass-vlca1e glass-1owpc8m glass-1f6yumg glass-nq1ati glass-1b0o3cz glass-q57n9 glass-1u6ievf glass-186goii glass-1aquc0h glass-fbpl4g"
    },
    1: {
      className: "glass-bh8q5q glass-1bvbybl glass-vlca1e glass-1owpc8m glass-1f6yumg glass-nq1ati glass-1b0o3cz glass-q57n9 glass-1u6ievf glass-1903pym glass-1aquc0h glass-l8t4ro"
    }
  }, e[6] = g) : g = e[6];
  const _ = g[!!n << 0];
  let b;
  e[7] !== _ ? (b = qcc("path", {
    pathLength: 1,
    ref: a,
    ..._
  }), e[7] = _, e[8] = b) : b = e[8];
  let y;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (y = {
    0: {
      className: "glass-bh8q5q glass-1bvbybl glass-vlca1e glass-1owpc8m glass-1f6yumg glass-nq1ati glass-1b0o3cz glass-q57n9 glass-1u6ievf glass-186goii glass-1aquc0h glass-fbpl4g"
    },
    1: {
      className: "glass-bh8q5q glass-1bvbybl glass-vlca1e glass-1owpc8m glass-1f6yumg glass-nq1ati glass-1b0o3cz glass-q57n9 glass-1u6ievf glass-1903pym glass-1aquc0h glass-l8t4ro"
    }
  }, e[9] = y) : y = e[9];
  const S = y[!!n << 0];
  let k;
  e[10] !== S ? (k = qcc("path", {
    pathLength: 1,
    ref: l,
    ...S
  }), e[10] = S, e[11] = k) : k = e[11];
  let w;
  return e[12] !== h || e[13] !== k || e[14] !== f || e[15] !== b ? (w = qcc("div", {
    "aria-hidden": "true",
    ref: s,
    className: "glass-10l6tqk glass-10a8y8t glass-47corl glass-1n327nk",
    children: BrC("svg", {
      onAnimationEnd: h,
      ref: o,
      ...f,
      children: [b, k]
    })
  }), e[12] = h, e[13] = k, e[14] = f, e[15] = b, e[16] = w) : w = e[16], w;
}
function qrC(t) {
  return t !== null;
}
var XHv,
  QHv,
  KBi,
  zcc,
  zrC = L({
    "design-mode-frame-ring.react.js"() {
      "use strict";

      E(), qn(), XHv = 2, QHv = 6, KBi = 16, zcc = 4;
    }
  });
function VrC(t) {
  return t.textEditing ? "text-editing" : t.region === "drawing" ? "region-drawing" : t.commentOpen && t.region === "framed" ? t.markupToolHeld ? "region-markup" : "region-selected" : t.commentOpen && t.strokeDraft ? "stroke-selected" : t.commentOpen ? t.textSelected ? "text-selected" : "element-selected" : t.annotationOpen ? t.markupToolHeld ? "region-markup" : "annotation-open" : "idle";
}
function ZHv(t, e = vr ? "mac" : "other") {
  return t === "region-markup" && e === "mac" ? JHv : eWv[t];
}
var YBi,
  JHv,
  eWv,
  tWv = L({
    "design-mode-hints.js"() {
      "use strict";

      E(), Ri(), YBi = [{
        key: "Esc"
      }, " to cancel"], JHv = [{
        key: "\u2318Z"
      }, " to undo \xB7 ", {
        key: "Esc"
      }, " to stop"], eWv = {
        idle: [{
          key: "Click"
        }, " to select or ", {
          key: "drag"
        }, " to create an area \xB7 ", {
          key: "\u2191\u2193"
        }, " to adjust"],
        "region-drawing": YBi,
        "region-selected": YBi,
        "region-markup": [{
          key: "Ctrl+Z"
        }, " to undo \xB7 ", {
          key: "Esc"
        }, " to stop"],
        "element-selected": YBi,
        "text-selected": [{
          key: "Double-click"
        }, " to edit text \xB7 ", {
          key: "Esc"
        }, " to cancel"],
        "stroke-selected": YBi,
        "text-editing": [{
          key: "Return"
        }, " to save \xB7 ", {
          key: "Esc"
        }, " to cancel"],
        "annotation-open": [{
          key: "Return"
        }, " to save \xB7 ", {
          key: "Esc"
        }, " to close"]
      };
    }
  });
function nWv(t, e, n, i = r => r) {
  return t * i(.5 - e * (.5 - n));
}
function iWv(t, e, n) {
  let i = ALs(1, e / n);
  return ALs(1, t + (ALs(1, 1 - i) - t) * (i * .275));
}
function KrC(t) {
  return [-t[0], -t[1]];
}
function yYe(t, e) {
  return [t[0] + e[0], t[1] + e[1]];
}
function rWv(t, e, n) {
  return t[0] = e[0] + n[0], t[1] = e[1] + n[1], t;
}
function W2t(t, e) {
  return [t[0] - e[0], t[1] - e[1]];
}
function Vcc(t, e, n) {
  return t[0] = e[0] - n[0], t[1] = e[1] - n[1], t;
}
function G2t(t, e) {
  return [t[0] * e, t[1] * e];
}
function Kcc(t, e, n) {
  return t[0] = e[0] * n, t[1] = e[1] * n, t;
}
function YrC(t, e) {
  return [t[0] / e, t[1] / e];
}
function sWv(t) {
  return [t[1], -t[0]];
}
function Ycc(t, e) {
  let n = e[0];
  return t[0] = e[1], t[1] = -n, t;
}
function oWv(t, e) {
  return t[0] * e[0] + t[1] * e[1];
}
function XrC(t, e) {
  return t[0] === e[0] && t[1] === e[1];
}
function QrC(t) {
  return Math.hypot(t[0], t[1]);
}
function aWv(t, e) {
  let n = t[0] - e[0],
    i = t[1] - e[1];
  return n * n + i * i;
}
function lWv(t) {
  return YrC(t, QrC(t));
}
function ZrC(t, e) {
  return Math.hypot(t[1] - e[1], t[0] - e[0]);
}
function Xcc(t, e, n) {
  let i = Math.sin(n),
    r = Math.cos(n),
    s = t[0] - e[0],
    o = t[1] - e[1],
    a = s * r - o * i,
    l = s * i + o * r;
  return [a + e[0], l + e[1]];
}
function cWv(t, e, n, i) {
  let r = Math.sin(i),
    s = Math.cos(i),
    o = e[0] - n[0],
    a = e[1] - n[1],
    l = o * s - a * r,
    c = o * r + a * s;
  return t[0] = l + n[0], t[1] = c + n[1], t;
}
function uWv(t, e, n) {
  return yYe(t, G2t(W2t(e, t), n));
}
function JrC(t, e, n, i) {
  let r = n[0] - e[0],
    s = n[1] - e[1];
  return t[0] = e[0] + r * i, t[1] = e[1] + s * i, t;
}
function dWv(t, e, n) {
  return yYe(t, G2t(e, n));
}
function esC(t, e) {
  let n = dWv(t, lWv(sWv(W2t(t, yYe(t, [1, 1])))), -e),
    i = [],
    r = 1 / 13;
  for (let s = r; s <= 1; s += r) i.push(Xcc(n, t, G5n * 2 * s));
  return i;
}
function tsC(t, e, n) {
  let i = [],
    r = 1 / n;
  for (let s = r; s <= 1; s += r) i.push(Xcc(e, t, G5n * s));
  return i;
}
function nsC(t, e, n) {
  let i = W2t(e, n),
    r = G2t(i, .5),
    s = G2t(i, .51);
  return [W2t(t, r), W2t(t, s), yYe(t, s), yYe(t, r)];
}
function isC(t, e, n, i) {
  let r = [],
    s = dWv(t, e, n),
    o = 1 / i;
  for (let a = o; a < 1; a += o) r.push(Xcc(s, t, G5n * 3 * a));
  return r;
}
function rsC(t, e, n) {
  return [yYe(t, G2t(e, n)), yYe(t, G2t(e, n * .99)), W2t(t, G2t(e, n * .99)), W2t(t, G2t(e, n))];
}
function hWv(t, e, n) {
  return t === !1 || t === void 0 ? 0 : t === !0 ? Math.max(e, n) : t;
}
function ssC(t, e, n) {
  return t.slice(0, 10).reduce((i, r) => {
    let s = r.pressure;
    return e && (s = iWv(i, r.distance, n)), (i + s) / 2;
  }, t[0].pressure);
}
function osC(t, e = {}) {
  let {
      size: n = 16,
      smoothing: i = .5,
      thinning: r = .5,
      simulatePressure: s = !0,
      easing: o = W => W,
      start: a = {},
      end: l = {},
      last: c = !1
    } = e,
    {
      cap: u = !0,
      easing: d = W => W * (2 - W)
    } = a,
    {
      cap: h = !0,
      easing: p = W => --W * W * W + 1
    } = l;
  if (t.length === 0 || n <= 0) return [];
  let f = t[t.length - 1].runningLength,
    g = hWv(a.taper, n, f),
    _ = hWv(l.taper, n, f),
    b = (n * i) ** 2,
    y = [],
    S = [],
    k = ssC(t, s, n),
    w = nWv(n, r, t[t.length - 1].pressure, o),
    T,
    I = t[0].vector,
    A = t[0].point,
    P = A,
    M = A,
    N = P,
    O = !1;
  for (let W = 0; W < t.length; W++) {
    let {
        pressure: z
      } = t[W],
      {
        point: K,
        vector: G,
        distance: Y,
        runningLength: Q
      } = t[W],
      X = W === t.length - 1;
    if (!X && f - Q < 3) continue;
    r ? (s && (z = iWv(k, Y, n)), w = nWv(n, r, z, o)) : w = n / 2, T === void 0 && (T = w);
    let ee = Q < g ? d(Q / g) : 1,
      te = f - Q < _ ? p((f - Q) / _) : 1;
    w = Math.max(.01, w * Math.min(ee, te));
    let ie = (X ? t[W] : t[W + 1]).vector,
      re = X ? 1 : oWv(G, ie),
      se = oWv(G, I) < 0 && !O,
      oe = re !== null && re < 0;
    if (se || oe) {
      Ycc(fee, I), Kcc(fee, fee, w);
      for (let le = 0; le <= 1; le += .07692307692307693) Vcc(Edt, K, fee), cWv(Edt, Edt, K, G5n * le), M = [Edt[0], Edt[1]], y.push(M), rWv(Idt, K, fee), cWv(Idt, Idt, K, G5n * -le), N = [Idt[0], Idt[1]], S.push(N);
      A = M, P = N, oe && (O = !0);
      continue;
    }
    if (O = !1, X) {
      Ycc(fee, G), Kcc(fee, fee, w), y.push(W2t(K, fee)), S.push(yYe(K, fee));
      continue;
    }
    JrC(fee, ie, G, re), Ycc(fee, fee), Kcc(fee, fee, w), Vcc(Edt, K, fee), M = [Edt[0], Edt[1]], (W <= 1 || aWv(A, M) > b) && (y.push(M), A = M), rWv(Idt, K, fee), N = [Idt[0], Idt[1]], (W <= 1 || aWv(P, N) > b) && (S.push(N), P = N), k = z, I = G;
  }
  let U = [t[0].point[0], t[0].point[1]],
    j = t.length > 1 ? [t[t.length - 1].point[0], t[t.length - 1].point[1]] : yYe(t[0].point, [1, 1]),
    $ = [],
    H = [];
  if (t.length === 1) {
    if (!(g || _) || c) return esC(U, T || w);
  } else {
    g || _ && t.length === 1 || (u ? $.push(...tsC(U, S[0], 13)) : $.push(...nsC(U, y[0], S[0])));
    let W = sWv(KrC(t[t.length - 1].vector));
    _ || g && t.length === 1 ? H.push(j) : h ? H.push(...isC(j, W, w, 29)) : H.push(...rsC(j, W, w));
  }
  return y.concat(H, S.reverse(), $);
}
function pWv(t) {
  return t != null && t >= 0;
}
function asC(t, e = {}) {
  let {
    streamline: n = .5,
    size: i = 16,
    last: r = !1
  } = e;
  if (t.length === 0) return [];
  let s = .15 + (1 - n) * .85,
    o = Array.isArray(t[0]) ? t : t.map(({
      x: h,
      y: p,
      pressure: f = Qcc
    }) => [h, p, f]);
  if (o.length === 2) {
    let h = o[1];
    o = o.slice(0, -1);
    for (let p = 1; p < 5; p++) o.push(uWv(o[0], h, p / 4));
  }
  o.length === 1 && (o = [...o, [...yYe(o[0], Zcc), ...o[0].slice(2)]]);
  let a = [{
      point: [o[0][0], o[0][1]],
      pressure: pWv(o[0][2]) ? o[0][2] : .25,
      vector: [...Zcc],
      distance: 0,
      runningLength: 0
    }],
    l = !1,
    c = 0,
    u = a[0],
    d = o.length - 1;
  for (let h = 1; h < o.length; h++) {
    let p = r && h === d ? [o[h][0], o[h][1]] : uWv(u.point, o[h], s);
    if (XrC(u.point, p)) continue;
    let f = ZrC(p, u.point);
    if (c += f, h < d && !l) {
      if (c < i) continue;
      l = !0;
    }
    Vcc(Jcc, u.point, p), u = {
      point: p,
      pressure: pWv(o[h][2]) ? o[h][2] : Qcc,
      vector: lWv(Jcc),
      distance: f,
      runningLength: c
    }, a.push(u);
  }
  return a[0].vector = a[1]?.vector || [0, 0], a;
}
function lsC(t, e = {}) {
  return osC(asC(t, e), e);
}
var mWv,
  G5n,
  Qcc,
  Zcc,
  ALs,
  fee,
  Edt,
  Idt,
  Jcc,
  csC = L({
    "index.mjs"() {
      E(), {
        PI: mWv
      } = Math, G5n = mWv + 1e-4, Qcc = .5, Zcc = [1, 1], {
        min: ALs
      } = Math, fee = [0, 0], Edt = [0, 0], Idt = [0, 0], Jcc = [0, 0];
    }
  });
function RLs(t, e) {
  return t.left === e.left && t.top === e.top && t.width === e.width && t.height === e.height;
}
function PLs(t, e) {
  return {
    left: Math.min(t.x, e.x),
    top: Math.min(t.y, e.y),
    width: Math.abs(e.x - t.x),
    height: Math.abs(e.y - t.y)
  };
}
function usC({
  center: t,
  corner: e
}) {
  return PLs({
    x: 2 * t.x - e.x,
    y: 2 * t.y - e.y
  }, e);
}
function fWv(t, e) {
  return {
    left: t.left + e.x,
    top: t.top + e.y,
    width: t.width,
    height: t.height
  };
}
function MLs(t, e) {
  return {
    x: t.x + e.x,
    y: t.y + e.y
  };
}
function gWv(t, e) {
  const n = Math.abs(e.x - t.x),
    i = Math.abs(e.y - t.y);
  return n < nuc && i < nuc ? null : n >= i ? "x" : "y";
}
function vWv({
  anchor: t,
  pointer: e,
  keys: n,
  shiftLock: i
}) {
  const r = n.alt ? usC({
    center: t,
    corner: e
  }) : PLs(t, e);
  if (!n.shiftArmed) return {
    rect: r,
    shiftLock: null
  };
  const s = i ?? {
      pointer: e,
      frozen: r,
      travelAxis: null
    },
    o = s.travelAxis ?? gWv(s.pointer, e),
    {
      frozen: a
    } = s,
    l = {
      ...s,
      travelAxis: o
    };
  switch (o) {
    case "x":
      return {
        rect: {
          left: r.left,
          top: a.top,
          width: r.width,
          height: a.height
        },
        shiftLock: l
      };
    case "y":
      return {
        rect: {
          left: a.left,
          top: r.top,
          width: a.width,
          height: r.height
        },
        shiftLock: l
      };
    case null:
      return {
        rect: a,
        shiftLock: l
      };
  }
}