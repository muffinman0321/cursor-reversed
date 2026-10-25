function HiC(t) {
  const e = Acc(25),
    {
      bcId: n,
      enabled: i,
      workspace: r
    } = t,
    s = Qe(Gen),
    o = ji(r, bVe),
    a = Qe($C),
    l = yFi(a),
    c = !!(i && n),
    [u, d] = vLs(null),
    [h, p] = vLs(0),
    f = UiC(void 0),
    g = u !== null && u.bcId === n ? u : null,
    _ = c && g !== null ? g.sessions : _Ls,
    b = c && (g === null || g.refreshKey !== h);
  let y;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (y = () => {
    p(WiC);
  }, e[0] = y) : y = e[0];
  const S = y;
  let k, w;
  e[1] !== n || e[2] !== c || e[3] !== h || e[4] !== s ? (k = () => {
    if (!c || !n) {
      f.current = void 0;
      return;
    }
    const W = h;
    let z = !1;
    return s.listSessions(n).then(K => {
      z || (d({
        bcId: n,
        refreshKey: W,
        sessions: K
      }), f.current = Date.now());
    }), () => {
      z = !0;
    };
  }, w = [n, c, h, s], e[1] = n, e[2] = c, e[3] = h, e[4] = s, e[5] = k, e[6] = w) : (k = e[5], w = e[6]), WBi(k, w);
  let T, I;
  e[7] !== n || e[8] !== i || e[9] !== s ? (T = () => {
    if (!i || !n) return;
    const W = s.onDidInvalidateSessions(z => {
      const {
        bcId: K
      } = z;
      K === n && S();
    });
    return () => W.dispose();
  }, I = [n, i, S, s], e[7] = n, e[8] = i, e[9] = s, e[10] = T, e[11] = I) : (T = e[10], I = e[11]), WBi(T, I);
  let A, P;
  e[12] !== n || e[13] !== o || e[14] !== i ? (A = () => {
    if (!i || !n) return;
    const W = o.onDidChangeTerminals(S);
    return () => W.dispose();
  }, P = [n, o, i, S], e[12] = n, e[13] = o, e[14] = i, e[15] = A, e[16] = P) : (A = e[15], P = e[16]), WBi(A, P), RDe(S, i && !!n && l ? LHv : null);
  let N;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (N = () => {
    qvv({
      lastFetchedAtMs: f.current,
      staleThresholdMs: OHv
    }) && S();
  }, e[17] = N) : N = e[17], zvv(a, N, i && !!n);
  let U;
  e: {
    if (!i) {
      let z;
      e[18] === Symbol.for("react.memo_cache_sentinel") ? (z = {
        userSessions: _Ls,
        agentSessions: _Ls
      }, e[18] = z) : z = e[18], U = z;
      break e;
    }
    let W;
    if (e[19] !== _) {
      const z = [],
        K = [];
      for (const G of _) G.kind === XVe.USER_MANUAL ? z.push(G) : K.push(G);
      W = {
        userSessions: z,
        agentSessions: K
      }, e[19] = _, e[20] = W;
    } else W = e[20];
    U = W;
  }
  const {
    userSessions: j,
    agentSessions: $
  } = U;
  let H;
  return e[21] !== $ || e[22] !== b || e[23] !== j ? (H = {
    userSessions: j,
    agentSessions: $,
    isLoading: b,
    refresh: S
  }, e[21] = $, e[22] = b, e[23] = j, e[24] = H) : H = e[24], H;
}
function WiC(t) {
  return t + 1;
}
var LHv,
  OHv,
  Rcc,
  _Ls,
  GiC = L({
    "use-tmux-sessions.react.js"() {
      "use strict";

      E(), ux(), L3i(), Ylt(), bs(), lRs(), PDe(), Yn(), HBi(), LHv = 6e4, OHv = 8e3, Rcc = "cloud_glass_shared_sessions", _Ls = [];
    }
  });
import { c as qBe } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as GBi, useState as qiC, useSyncExternalStore as Pcc } from "./react-runtime/react/esm-index-production.js";
import { jsx as B2, jsxs as _Ye } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ziC(t) {
  const e = qBe(23),
    {
      agentReference: n,
      workspace: i
    } = t,
    r = ji(i, dre),
    s = n.header.source === "cloud" ? n.header.id : void 0;
  let o;
  e[0] !== s ? (o = {
    bcId: s
  }, e[0] = s, e[1] = o) : o = e[1];
  const a = $iC(o);
  let l;
  e[2] !== s || e[3] !== a || e[4] !== i ? (l = {
    bcId: s,
    enabled: a,
    workspace: i
  }, e[2] = s, e[3] = a, e[4] = i, e[5] = l) : l = e[5];
  const {
    userSessions: c,
    agentSessions: u
  } = HiC(l);
  let d;
  e[6] !== r ? (d = S => {
    const k = r.onDidChangeInstances(S);
    return () => k.dispose();
  }, e[6] = r, e[7] = d) : d = e[7];
  const h = d;
  let p;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    key: "",
    set: new Set()
  }, e[8] = p) : p = e[8];
  const f = GBi(p);
  let g;
  e[9] !== s || e[10] !== r.instances ? (g = () => {
    const S = [];
    for (const T of r.instances) {
      if (T.isDisposed) continue;
      const I = N5n(T);
      I && I.tmuxBcId === s && S.push(I.tmuxSessionId);
    }
    S.sort();
    const k = S.join(",");
    if (f.current.key === k) return f.current.set;
    const w = new Set(S);
    return f.current = {
      key: k,
      set: w
    }, w;
  }, e[9] = s, e[10] = r.instances, e[11] = g) : g = e[11];
  const b = Pcc(h, g);
  let y;
  e: {
    let S;
    e[12] === Symbol.for("react.memo_cache_sentinel") ? (S = [], e[12] = S) : S = e[12];
    const k = S;
    if (!a) {
      let A;
      e[13] === Symbol.for("react.memo_cache_sentinel") ? (A = {
        agentVirtualTmuxRows: k,
        otherAgentVirtualTmuxRows: k
      }, e[13] = A) : A = e[13], y = A;
      break e;
    }
    let w;
    if (e[14] !== u || e[15] !== b) {
      w = [];
      for (const A of u) b.has(A.sessionId) || w.push({
        sessionId: A.sessionId,
        sessionName: A.sessionName || A.sessionId,
        sessionKind: A.kind,
        displayName: A.displayName,
        createdAtUnixMs: Number(A.createdAtUnixMs) || void 0
      });
      e[14] = u, e[15] = b, e[16] = w;
    } else w = e[16];
    let T;
    if (e[17] !== b || e[18] !== c) {
      T = [];
      for (const A of c) b.has(A.sessionId) || T.push({
        sessionId: A.sessionId,
        sessionName: A.sessionName || A.sessionId,
        sessionKind: A.kind,
        displayName: A.displayName,
        createdAtUnixMs: Number(A.createdAtUnixMs) || void 0
      });
      e[17] = b, e[18] = c, e[19] = T;
    } else T = e[19];
    let I;
    e[20] !== w || e[21] !== T ? (I = {
      agentVirtualTmuxRows: w,
      otherAgentVirtualTmuxRows: T
    }, e[20] = w, e[21] = T, e[22] = I) : I = e[22], y = I;
  }
  return y;
}
function ViC(t) {
  const e = qBe(20),
    {
      agentReference: n,
      beforeOpen: i,
      workspace: r
    } = t,
    s = ji(r, dh),
    o = Qe(Gen),
    a = n.header.source === "cloud" ? n.header.id : void 0;
  let l;
  e[0] !== n || e[1] !== r ? (l = {
    agentReference: n,
    workspace: r
  }, e[0] = n, e[1] = r, e[2] = l) : l = e[2];
  const {
    agentVirtualTmuxRows: c,
    otherAgentVirtualTmuxRows: u
  } = ziC(l);
  let d;
  e[3] !== s ? (d = k => {
    s.attachTmuxSession({
      sessionName: k.sessionName,
      sessionId: k.sessionId,
      sessionKind: k.sessionKind,
      displayName: k.displayName
    });
  }, e[3] = s, e[4] = d) : d = e[4];
  const h = d;
  let p;
  e[5] !== s ? (p = () => {
    s.createTerminal();
  }, e[5] = s, e[6] = p) : p = e[6];
  const f = p;
  let g;
  e[7] !== a || e[8] !== o ? (g = k => {
    a && o.killSession({
      bcId: a,
      sessionId: k.sessionId
    });
  }, e[7] = a, e[8] = o, e[9] = g) : g = e[9];
  const _ = g;
  let b;
  e[10] !== i || e[11] !== s ? (b = k => {
    const {
      terminalId: w
    } = k;
    i?.(), s.openPreviewTerminalTab({
      terminalId: w,
      workspaceGroupKey: s.getTerminalWorkspaceTarget().key
    });
  }, e[10] = i, e[11] = s, e[12] = b) : b = e[12];
  const y = b;
  let S;
  return e[13] !== c || e[14] !== h || e[15] !== f || e[16] !== _ || e[17] !== y || e[18] !== u ? (S = {
    agentVirtualTmuxRows: c,
    onAttachTmuxSession: h,
    onCreateTerminal: f,
    onKillTmuxSession: _,
    onOpenTerminal: y,
    otherAgentVirtualTmuxRows: u
  }, e[13] = c, e[14] = h, e[15] = f, e[16] = _, e[17] = y, e[18] = u, e[19] = S) : S = e[19], S;
}
function FHv(t) {
  const e = qBe(10),
    {
      ariaLabel: n,
      tone: i,
      icon: r,
      onClick: s,
      title: o
    } = t;
  let a;
  e[0] !== o ? (a = B2(to, {
    title: o
  }), e[0] = o, e[1] = a) : a = e[1];
  let l;
  e[2] !== n || e[3] !== r || e[4] !== s || e[5] !== i ? (l = B2(co, {
    "aria-label": n,
    tone: i,
    icon: r,
    onClick: s,
    size: "sm"
  }), e[2] = n, e[3] = r, e[4] = s, e[5] = i, e[6] = l) : l = e[6];
  let c;
  return e[7] !== a || e[8] !== l ? (c = B2(Cs, {
    content: a,
    children: l
  }), e[7] = a, e[8] = l, e[9] = c) : c = e[9], c;
}
function BHv(t) {
  const e = qBe(32),
    {
      active: n,
      actions: i,
      ariaLabel: r,
      elapsed: s,
      iconColor: o,
      iconName: a,
      label: l,
      onAuxClick: c,
      onSelect: u,
      tone: d,
      tooltip: h
    } = t,
    p = d === void 0 ? "default" : d;
  let f;
  e[0] !== u ? (f = P => {
    P.defaultPrevented || P.target instanceof Element && P.target.closest("button") !== null || u(P);
  }, e[0] = u, e[1] = f) : f = e[1];
  const g = f;
  let _;
  e[2] !== o || e[3] !== a ? (_ = B2(Tw.RowLeading, {
    children: B2($t, {
      "aria-hidden": "true",
      color: o,
      name: a
    })
  }), e[2] = o, e[3] = a, e[4] = _) : _ = e[4];
  let b;
  e[5] !== h ? (b = B2(to, {
    title: h
  }), e[5] = h, e[6] = b) : b = e[6];
  let y;
  e[7] !== l ? (y = B2("span", {
    children: l
  }), e[7] = l, e[8] = y) : y = e[8];
  let S;
  e[9] !== b || e[10] !== y ? (S = B2(Tw.RowTitle, {
    children: B2(Cs, {
      content: b,
      children: y
    })
  }), e[9] = b, e[10] = y, e[11] = S) : S = e[11];
  let k;
  e[12] !== r || e[13] !== u || e[14] !== _ || e[15] !== S ? (k = _Ye(Tw.RowButton, {
    "aria-label": r,
    onClick: u,
    children: [_, S]
  }), e[12] = r, e[13] = u, e[14] = _, e[15] = S, e[16] = k) : k = e[16];
  let w;
  e[17] !== s || e[18] !== p ? (w = s ? B2("span", {
    ...{
      0: {
        className: "glass-1wm8ruf glass-spwq11 glass-14s4slr glass-4b2ntj glass-uxw1ft"
      },
      1: {
        className: "glass-1wm8ruf glass-spwq11 glass-14s4slr glass-uxw1ft glass-1izesbo"
      }
    }[(p === "agent") << 0],
    children: s
  }) : null, e[17] = s, e[18] = p, e[19] = w) : w = e[19];
  let T;
  e[20] !== i || e[21] !== w ? (T = _Ye(Tw.RowActions, {
    children: [w, i]
  }), e[20] = i, e[21] = w, e[22] = T) : T = e[22];
  let I;
  e[23] !== n || e[24] !== k || e[25] !== T || e[26] !== p ? (I = _Ye(Tw.Row, {
    active: n,
    tone: p,
    children: [k, T]
  }), e[23] = n, e[24] = k, e[25] = T, e[26] = p, e[27] = I) : I = e[27];
  let A;
  return e[28] !== g || e[29] !== c || e[30] !== I ? (A = B2("div", {
    onAuxClick: c,
    onClick: g,
    className: "glass-euugli",
    children: I
  }), e[28] = g, e[29] = c, e[30] = I, e[31] = A) : A = e[31], A;
}
function UHv(t) {
  const e = qBe(78),
    {
      active: n,
      section: i,
      onOpenTerminal: r,
      ownerAgentId: s,
      terminalId: o
    } = t,
    {
      workspace: a
    } = _f(),
    l = ji(a, dre),
    c = Qe(r0),
    u = Qe(Gen),
    d = Qe(Jp),
    h = GBi(void 0),
    p = i !== "workspace";
  let f;
  e[0] !== p || e[1] !== o || e[2] !== l ? (f = p ? l.getInstanceFromId(o)?.createdAt : void 0, e[0] = p, e[1] = o, e[2] = l, e[3] = f) : f = e[3];
  const g = f;
  let _;
  e[4] !== o || e[5] !== l ? (_ = ye => {
    const Te = l.getInstanceFromId(o);
    if (!Te) return KiC;
    const Ce = BBi(Te, ye);
    return () => Ce.dispose();
  }, e[4] = o, e[5] = l, e[6] = _) : _ = e[6];
  const b = _;
  let y;
  e[7] !== o || e[8] !== l ? (y = () => {
    const ye = l.getInstanceFromId(o),
      Te = ye ?? {},
      Ce = `Terminal ${o}`,
      De = {
        label: L5n(ye?.staticTitle, Te, {
          fallbackLabel: Ce,
          truncatePath: !0
        }),
        tooltipLabel: EnC(ye?.staticTitle, Te, {
          fallbackLabel: Ce
        }),
        running: ye ? X$v(ye) : !1
      },
      Re = h.current;
    return Re !== void 0 && Re.label === De.label && Re.tooltipLabel === De.tooltipLabel && Re.running === De.running ? Re : (h.current = De, De);
  }, e[7] = o, e[8] = l, e[9] = y) : y = e[9];
  const S = y,
    {
      label: k,
      tooltipLabel: w,
      running: T
    } = Pcc(b, S),
    I = NHv(T ? g : void 0);
  let A;
  e[10] !== I || e[11] !== p || e[12] !== T ? (A = p ? T ? I : D("glass.terminal.list.done", "Done") : void 0, e[10] = I, e[11] = p, e[12] = T, e[13] = A) : A = e[13];
  const P = A;
  let M;
  e[14] !== r || e[15] !== o ? (M = ye => {
    r({
      terminalId: o,
      activation: ye
    });
  }, e[14] = r, e[15] = o, e[16] = M) : M = e[16];
  const N = M;
  let O;
  e[17] !== i || e[18] !== o || e[19] !== l || e[20] !== u ? (O = () => {
    const ye = l.getInstanceFromId(o);
    if (!ye) return;
    const Te = N5n(ye);
    Te && u.killSession({
      bcId: Te.tmuxBcId,
      sessionId: Te.tmuxSessionId
    }), i === "workspace" ? ye.dispose(MG.User) : ye.detachProcessAndDispose(MG.User);
  }, e[17] = i, e[18] = o, e[19] = l, e[20] = u, e[21] = O) : O = e[21];
  const U = O;
  let j;
  e[22] !== U || e[23] !== p || e[24] !== c || e[25] !== o || e[26] !== l ? (j = () => {
    const ye = l.getInstanceFromId(o);
    ye && RHv({
      kind: p ? "agent" : "workspace",
      instance: ye,
      prettyDialogService: c
    }).then(Te => {
      Te && U();
    });
  }, e[22] = U, e[23] = p, e[24] = c, e[25] = o, e[26] = l, e[27] = j) : j = e[27];
  const $ = j;
  let H;
  e[28] !== $ ? (H = ye => {
    ye.button === 1 && (ye.preventDefault(), $());
  }, e[28] = $, e[29] = H) : H = e[29];
  const W = H;
  let z;
  e[30] !== d || e[31] !== s ? (z = () => {
    s && d.setActiveAgentId(s);
  }, e[30] = d, e[31] = s, e[32] = z) : z = e[32];
  const K = z;
  let G;
  e[33] !== c || e[34] !== o || e[35] !== l ? (G = () => {
    const ye = l.getInstanceFromId(o);
    ye && c.input({
      title: D("glass.terminal.list.rename.title", "Rename Terminal"),
      message: D("glass.terminal.list.rename.message", "Enter a new name for this terminal."),
      inputs: [{
        value: ye.staticTitle ?? ye.title
      }],
      primaryButton: D("glass.terminal.list.rename.confirm", "Rename")
    }).then(Te => {
      const Ce = Te.values?.[0]?.trim();
      !Te.confirmed || !Ce || ye.rename(Ce);
    });
  }, e[33] = c, e[34] = o, e[35] = l, e[36] = G) : G = e[36];
  const Y = G,
    Q = p ? "Kill agent terminal" : "Close terminal",
    X = p ? "warning" : void 0,
    ee = p ? "trash" : "x",
    te = p ? "Kill Terminal" : "Close Terminal";
  let ie;
  e[37] !== $ || e[38] !== Q || e[39] !== X || e[40] !== ee || e[41] !== te ? (ie = B2(FHv, {
    ariaLabel: Q,
    tone: X,
    icon: ee,
    onClick: $,
    title: te
  }), e[37] = $, e[38] = Q, e[39] = X, e[40] = ee, e[41] = te, e[42] = ie) : ie = e[42];
  const re = p ? "yellow" : "tertiary",
    se = p ? "infinity" : U2t,
    oe = p ? "agent" : "default";
  let le;
  e[43] !== n || e[44] !== W || e[45] !== N || e[46] !== k || e[47] !== P || e[48] !== ie || e[49] !== re || e[50] !== se || e[51] !== oe || e[52] !== w ? (le = B2(BHv, {
    active: n,
    actions: ie,
    elapsed: P,
    iconColor: re,
    iconName: se,
    label: k,
    ariaLabel: w,
    onAuxClick: W,
    onSelect: N,
    tone: oe,
    tooltip: w
  }), e[43] = n, e[44] = W, e[45] = N, e[46] = k, e[47] = P, e[48] = ie, e[49] = re, e[50] = se, e[51] = oe, e[52] = w, e[53] = le) : le = e[53];
  const ce = le;
  let ae;
  e[54] !== ce ? (ae = B2(vl.Trigger, {
    children: ce
  }), e[54] = ce, e[55] = ae) : ae = e[55];
  const de = `Actions for ${w}`;
  let ue;
  e[56] === Symbol.for("react.memo_cache_sentinel") ? (ue = D("glass.terminal.list.rename", "Rename"), e[56] = ue) : ue = e[56];
  let pe;
  e[57] !== Y ? (pe = B2(vl.Item, {
    onSelect: Y,
    children: ue
  }), e[57] = Y, e[58] = pe) : pe = e[58];
  let me;
  e[59] !== K || e[60] !== s || e[61] !== i ? (me = i === "other-agent" && s ? B2(vl.Item, {
    onSelect: K,
    children: D("glass.terminal.list.openOtherAgent", "Open Agent")
  }) : null, e[59] = K, e[60] = s, e[61] = i, e[62] = me) : me = e[62];
  let fe;
  e[63] !== pe || e[64] !== me ? (fe = _Ye(vl.Section, {
    children: [pe, me]
  }), e[63] = pe, e[64] = me, e[65] = fe) : fe = e[65];
  let be;
  e[66] !== p ? (be = p ? D("glass.terminal.list.killTerminal", "Kill Terminal") : D("glass.terminal.list.closeTerminal", "Close Terminal"), e[66] = p, e[67] = be) : be = e[67];
  let ge;
  e[68] !== $ || e[69] !== be ? (ge = B2(vl.Section, {
    children: B2(vl.Item, {
      onSelect: $,
      children: be
    })
  }), e[68] = $, e[69] = be, e[70] = ge) : ge = e[70];
  let _e;
  e[71] !== de || e[72] !== fe || e[73] !== ge ? (_e = _Ye(vl.Content, {
    "aria-label": de,
    children: [fe, ge]
  }), e[71] = de, e[72] = fe, e[73] = ge, e[74] = _e) : _e = e[74];
  let Ee;
  return e[75] !== ae || e[76] !== _e ? (Ee = _Ye(vl, {
    children: [ae, _e]
  }), e[75] = ae, e[76] = _e, e[77] = Ee) : Ee = e[77], Ee;
}
function KiC() {}
function YiC(t) {
  const e = qBe(17),
    {
      onAttach: n,
      onKill: i,
      row: r
    } = t,
    s = NHv(r.createdAtUnixMs);
  let o;
  e[0] !== r.displayName || e[1] !== r.sessionName ? (o = r.displayName?.trim() || r.sessionName, e[0] = r.displayName, e[1] = r.sessionName, e[2] = o) : o = e[2];
  const a = o,
    l = `${a} \u2014 ${r.sessionName}`;
  let c;
  e[3] !== n || e[4] !== r ? (c = g => n(r, g), e[3] = n, e[4] = r, e[5] = c) : c = e[5];
  const u = c;
  let d;
  e[6] !== i || e[7] !== r ? (d = () => i(r), e[6] = i, e[7] = r, e[8] = d) : d = e[8];
  const h = d;
  let p;
  e[9] !== h ? (p = B2(FHv, {
    ariaLabel: "Kill tmux session",
    tone: "warning",
    icon: "trash",
    onClick: h,
    title: "Kill Terminal"
  }), e[9] = h, e[10] = p) : p = e[10];
  let f;
  return e[11] !== s || e[12] !== u || e[13] !== a || e[14] !== p || e[15] !== l ? (f = B2(BHv, {
    actions: p,
    elapsed: s,
    iconColor: "yellow",
    iconName: "infinity",
    ariaLabel: l,
    label: a,
    onSelect: u,
    tone: "agent",
    tooltip: l
  }), e[11] = s, e[12] = u, e[13] = a, e[14] = p, e[15] = l, e[16] = f) : f = e[16], f;
}
function XiC(t) {
  const e = qBe(9),
    {
      activeTerminalId: n,
      onOpenTerminal: i,
      rows: r
    } = t;
  if (r.length === 0) return null;
  let s;
  if (e[0] !== n || e[1] !== i || e[2] !== r) {
    let a;
    e[4] !== n || e[5] !== i ? (a = l => {
      const {
        terminalId: c
      } = l;
      return B2(UHv, {
        active: n === c,
        onOpenTerminal: i,
        section: "workspace",
        terminalId: c
      }, c);
    }, e[4] = n, e[5] = i, e[6] = a) : a = e[6], s = r.map(a), e[0] = n, e[1] = i, e[2] = r, e[3] = s;
  } else s = e[3];
  let o;
  return e[7] !== s ? (o = B2(Tw.Section, {
    "aria-label": "Workspace",
    children: s
  }), e[7] = s, e[8] = o) : o = e[8], o;
}
function QiC(t) {
  const e = qBe(13),
    {
      onCreateTerminal: n,
      workspaceTerminalCount: i
    } = t;
  let r;
  e: {
    const d = i;
    if (d === 0) {
      let p;
      e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = D("glass.terminal.list.workspaceSectionZero", "Terminals"), e[0] = p) : p = e[0], r = p;
      break e;
    }
    if (d === 1) {
      let p;
      e[1] === Symbol.for("react.memo_cache_sentinel") ? (p = D("glass.terminal.list.workspaceSectionOne", "1 Terminal"), e[1] = p) : p = e[1], r = p;
      break e;
    }
    let h;
    e[2] !== d ? (h = D("glass.terminal.list.workspaceSectionMany", "{0} Terminals", d), e[2] = d, e[3] = h) : h = e[3], r = h;
  }
  const s = r;
  let o;
  e[4] !== s ? (o = B2(Tw.HeaderTitle, {
    children: s
  }), e[4] = s, e[5] = o) : o = e[5];
  let a;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (a = B2(to, {
    title: D("glass.terminal.treeNewTerminal", "New Terminal")
  }), e[6] = a) : a = e[6];
  let l;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (l = D("glass.terminal.treeNewTerminal", "New Terminal"), e[7] = l) : l = e[7];
  let c;
  e[8] !== n ? (c = B2(Tw.HeaderActions, {
    children: B2(Cs, {
      content: a,
      placement: "bottom",
      children: B2(co, {
        "aria-label": l,
        icon: "plus",
        onClick: n,
        size: "sm"
      })
    })
  }), e[8] = n, e[9] = c) : c = e[9];
  let u;
  return e[10] !== o || e[11] !== c ? (u = B2(Tw.Header, {
    children: _Ye(Tw.HeaderRow, {
      children: [o, c]
    })
  }), e[10] = o, e[11] = c, e[12] = u) : u = e[12], u;
}
function jHv(t) {
  const e = qBe(21),
    {
      activeTerminalId: n,
      defaultCollapsed: i,
      label: r,
      onAttachTmuxSession: s,
      onKillTmuxSession: o,
      onOpenTerminal: a,
      rows: l,
      section: c,
      virtualTmuxRows: u
    } = t,
    [d, h] = qiC(i ?? !1);
  if (l.length === 0 && u.length === 0) return null;
  let p;
  if (e[0] !== n || e[1] !== a || e[2] !== l || e[3] !== c) {
    let _;
    e[5] !== n || e[6] !== a || e[7] !== c ? (_ = b => {
      const {
        terminalId: y,
        ownerAgentId: S
      } = b;
      return B2(UHv, {
        active: n === y,
        onOpenTerminal: a,
        ownerAgentId: S,
        section: c,
        terminalId: y
      }, y);
    }, e[5] = n, e[6] = a, e[7] = c, e[8] = _) : _ = e[8], p = l.map(_), e[0] = n, e[1] = a, e[2] = l, e[3] = c, e[4] = p;
  } else p = e[4];
  let f;
  if (e[9] !== s || e[10] !== o || e[11] !== u) {
    let _;
    e[13] !== s || e[14] !== o ? (_ = b => B2(YiC, {
      onAttach: s,
      onKill: o,
      row: b
    }, `virtual:${b.sessionId}`), e[13] = s, e[14] = o, e[15] = _) : _ = e[15], f = u.map(_), e[9] = s, e[10] = o, e[11] = u, e[12] = f;
  } else f = e[12];
  let g;
  return e[16] !== d || e[17] !== r || e[18] !== p || e[19] !== f ? (g = _Ye(Tw.CollapsibleGroup, {
    collapsed: d,
    label: r,
    onCollapsedChange: h,
    children: [p, f]
  }), e[16] = d, e[17] = r, e[18] = p, e[19] = f, e[20] = g) : g = e[20], g;
}
function ZiC() {
  const t = qBe(16),
    {
      resolvedAgentReference: e,
      workspace: n
    } = _f(),
    i = ji(n, dre),
    r = Qe(FG),
    s = ji(n, bVe),
    o = Qe(oa),
    a = Qe(Jp),
    l = ji(n, dh);
  let c;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    workspaceRows: [],
    agentRows: [],
    otherAgentRows: []
  }, t[0] = c) : c = t[0];
  const u = GBi(c),
    d = GBi("");
  let h;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (h = new Set(), t[1] = h) : h = t[1];
  const p = GBi(h);
  let f;
  t[2] !== s || t[3] !== a || t[4] !== r || t[5] !== l.manager || t[6] !== i ? (f = y => {
    const S = new Pt();
    return S.add(i.onDidChangeInstances(y)), S.add(i.onDidDisposeInstance(k => {
      p.current.add(k.instanceId), y();
    })), S.add(r.onDidChangeTerminalOwners(y)), S.add(s.onDidChangeTerminals(y)), S.add(a.onDidChangeActiveAgentId(y)), S.add({
      dispose: l.manager.subscribe("tabPushed", y)
    }), S.add({
      dispose: l.manager.subscribe("tabPropsChanged", y)
    }), S.add({
      dispose: l.manager.subscribe("tabClosed", y)
    }), () => S.dispose();
  }, t[2] = s, t[3] = a, t[4] = r, t[5] = l.manager, t[6] = i, t[7] = f) : f = t[7];
  const g = f;
  let _;
  return t[8] !== o || t[9] !== s || t[10] !== a || t[11] !== r || t[12] !== e || t[13] !== l || t[14] !== i ? (_ = () => {
    const y = p.current,
      S = y.size > 0 ? new Set() : null;
    for (const P of i.instances) S?.add(P.instanceId);
    if (S) for (const P of y) S.has(P) || y.delete(P);
    const k = a.getActiveAgentId() ?? e.header.id,
      w = l.getTerminalWorkspaceTarget().key,
      T = MiC(o, k, e.composerDataHandle.composerId),
      I = q$v({
        activeWorkspaceGroupKey: w,
        composerTerminalService: s,
        currentAgentId: k,
        currentComposerId: T,
        disposedTerminalIds: y,
        ownershipService: r,
        terminalService: i
      }),
      A = SnC(I);
    return A === d.current ? u.current : (d.current = A, u.current = I, I);
  }, t[8] = o, t[9] = s, t[10] = a, t[11] = r, t[12] = e, t[13] = l, t[14] = i, t[15] = _) : _ = t[15], Pcc(g, _);
}
function JiC(t) {
  const e = qBe(28),
    {
      activeTerminalId: n,
      agentVirtualTmuxRows: i,
      onAttachTmuxSession: r,
      onCreateTerminal: s,
      onKillTmuxSession: o,
      onOpenTerminal: a,
      otherAgentVirtualTmuxRows: l
    } = t,
    c = ZiC();
  let u;
  e[0] !== s || e[1] !== c.workspaceRows.length ? (u = B2(QiC, {
    onCreateTerminal: s,
    workspaceTerminalCount: c.workspaceRows.length
  }), e[0] = s, e[1] = c.workspaceRows.length, e[2] = u) : u = e[2];
  let d;
  e[3] !== n || e[4] !== a || e[5] !== c.workspaceRows ? (d = B2(XiC, {
    activeTerminalId: n,
    onOpenTerminal: a,
    rows: c.workspaceRows
  }), e[3] = n, e[4] = a, e[5] = c.workspaceRows, e[6] = d) : d = e[6];
  let h;
  e[7] !== n || e[8] !== i || e[9] !== r || e[10] !== o || e[11] !== a || e[12] !== c.agentRows ? (h = B2(jHv, {
    activeTerminalId: n,
    label: "Agents",
    onAttachTmuxSession: r,
    onKillTmuxSession: o,
    onOpenTerminal: a,
    rows: c.agentRows,
    section: "agent",
    virtualTmuxRows: i
  }), e[7] = n, e[8] = i, e[9] = r, e[10] = o, e[11] = a, e[12] = c.agentRows, e[13] = h) : h = e[13];
  let p;
  e[14] !== n || e[15] !== r || e[16] !== o || e[17] !== a || e[18] !== l || e[19] !== c.otherAgentRows ? (p = B2(jHv, {
    activeTerminalId: n,
    defaultCollapsed: !0,
    label: "Other Agents",
    onAttachTmuxSession: r,
    onKillTmuxSession: o,
    onOpenTerminal: a,
    rows: c.otherAgentRows,
    section: "other-agent",
    virtualTmuxRows: l
  }), e[14] = n, e[15] = r, e[16] = o, e[17] = a, e[18] = l, e[19] = c.otherAgentRows, e[20] = p) : p = e[20];
  let f;
  e[21] !== d || e[22] !== h || e[23] !== p ? (f = _Ye(Tw.Scroll, {
    children: [d, h, p]
  }), e[21] = d, e[22] = h, e[23] = p, e[24] = f) : f = e[24];
  let g;
  return e[25] !== u || e[26] !== f ? (g = _Ye(Tw, {
    "aria-label": "Terminal list",
    background: "transparent",
    children: [u, f]
  }), e[25] = u, e[26] = f, e[27] = g) : g = e[27], g;
}
var erC = L({
    "terminal-list.react.js"() {
      "use strict";

      E(), Rt(), gEe(), Ve(), Lt(), UC(), Ylt(), OE(), ul(), ume(), gv(), Yn(), a3(), HBi(), Wen(), DHv(), Xg(), DiC(), LBi(), BiC(), GiC();
    }
  }),
  dh,
  dx = L({
    "glass-tab-persistence-service.contract.js"() {
      "use strict";

      E(), kt(), Act(), dh = $Ve;
    }
  });
import { c as trC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as nrC, useState as irC } from "./react-runtime/react/esm-index-production.js";
function rrC({
  container: t,
  instanceMenu: e,
  terminal: n,
  getRightClickBehavior: i,
  onContextMenu: r
}) {
  const s = new Pt();
  let o = !1;
  return s.add(si(t, "mousedown", async a => {
    const l = await n.handleMouseEvent(a, e);
    typeof l == "object" && l.cancelContextMenu && (o = !0);
  }, {
    capture: !0
  })), s.add(si(t, "contextmenu", a => {
    const l = i();
    if (l === "nothing" && !a.shiftKey) {
      a.preventDefault(), a.stopImmediatePropagation(), o = !1;
      return;
    }
    if (a.shiftKey) {
      o = !1;
      return;
    }
    if (o || l === "copyPaste" || l === "paste") {
      o = !1;
      return;
    }
    a.preventDefault(), a.stopImmediatePropagation(), queueMicrotask(() => {
      t.focus(), o = !1, r(a, {
        x: a.clientX,
        y: a.clientY
      });
    });
  }, {
    capture: !0
  })), s;
}
function Mcc(t, e, n, i) {
  return {
    id: t,
    label: e,
    tooltip: "",
    class: i?.class,
    enabled: i?.enabled ?? !0,
    run: n
  };
}
function srC(t, e) {
  const n = [];
  for (const s of t) if (s.id !== "workbench.action.terminal.split") {
    if (s.id === "workbench.action.terminal.new") {
      n.push(Mcc(s.id, jg.new, async () => {
        await e();
      }, {
        class: s.class,
        enabled: s.enabled
      }));
      continue;
    }
    n.push(s);
  }
  const i = [];
  let r = !0;
  for (const s of n) {
    if (s instanceof Qh) {
      r || (i.push(s), r = !0);
      continue;
    }
    i.push(s), r = !1;
  }
  for (; i.at(-1) instanceof Qh;) i.pop();
  return i;
}
function orC(t, e) {
  return srC(Pbn(t.getActions({
    shouldForwardArgs: !0
  })), e);
}
async function arC(t, e, n) {
  n.setActiveInstance(e);
  const i = new Gbs(),
    r = [new oDn(e)];
  try {
    await i.run(t, r);
  } finally {
    i.dispose();
  }
}
function lrC(t, e) {
  const n = [Mcc(mle, "Add to Chat", async () => {
    await t.executeCommand(mle);
  })];
  return e && n.push(Mcc(XZt, "Add to Side Chat", async () => {
    await t.executeCommand(XZt);
  })), n;
}
function crC(t) {
  const e = trC(26),
    {
      workspace: n,
      terminal: i,
      terminalContainerRef: r,
      selectionMenuSideChatAvailable: s
    } = t,
    o = ji(n, iu),
    a = ji(n, QD),
    l = ji(n, Db),
    c = ji(n, dre),
    u = ji(n, dh),
    d = ji(n, scc),
    [h, p] = irC(null);
  let f;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (f = j => {
    j || p(null);
  }, e[0] = f) : f = e[0];
  const g = f;
  let _;
  e[1] !== h?.terminal || e[2] !== c ? (_ = j => {
    const $ = h?.terminal;
    $ && (p(null), arC(j, $, c));
  }, e[1] = h?.terminal, e[2] = c, e[3] = _) : _ = e[3];
  const b = _,
    y = h?.terminal === i ? h : null;
  let S;
  e[4] !== s ? (S = {
    sideChatAvailable: s
  }, e[4] = s, e[5] = S) : S = e[5];
  const {
    showAskInSideChat: k
  } = wjv(S);
  let w;
  e[6] !== o || e[7] !== k ? (w = lrC(o, k), e[6] = o, e[7] = k, e[8] = w) : w = e[8];
  const T = w;
  let I;
  e[9] !== y?.actions || e[10] !== T ? (I = () => {
    const j = y?.actions ?? [];
    return T.length === 0 ? j : [...T, new Qh(), ...j];
  }, e[9] = y?.actions, e[10] = T, e[11] = I) : I = e[11], y?.actions;
  let A;
  e[12] !== I ? (A = I(), e[12] = I, e[13] = A) : A = e[13];
  const P = A;
  h && h.terminal !== i && p(null);
  let M, N;
  e[14] !== a || e[15] !== l || e[16] !== u || e[17] !== i || e[18] !== d || e[19] !== r ? (M = () => {
    const j = r.current;
    if (!j || !i) return;
    const $ = new Pt(),
      H = $.add(a.createMenu(l, Nt.TerminalInstanceContext));
    return $.add(rrC({
      container: j,
      instanceMenu: H,
      terminal: i,
      getRightClickBehavior: () => d.config.rightClickBehavior,
      onContextMenu: (W, z) => {
        const K = orC(H, () => u.createTerminal());
        p({
          point: z,
          actions: K,
          terminal: i
        });
      }
    })), () => $.dispose();
  }, N = [a, l, u, i, d, r], e[14] = a, e[15] = l, e[16] = u, e[17] = i, e[18] = d, e[19] = r, e[20] = M, e[21] = N) : (M = e[20], N = e[21]), nrC(M, N);
  const O = y?.point ?? null;
  let U;
  return e[22] !== P || e[23] !== b || e[24] !== O ? (U = {
    ctxMenuPoint: O,
    menuActions: P,
    onCtxMenuOpenChange: g,
    onSelectTerminalMenuAction: b
  }, e[22] = P, e[23] = b, e[24] = O, e[25] = U) : U = e[25], U;
}
var urC = L({
    "use-terminal-context-menu.react.js"() {
      "use strict";

      E(), gEe(), qn(), gu(), Ve(), RC(), ss(), s0(), aDn(), cye(), Bm(), Yn(), Dp(), dx(), Cjv();
    }
  }),
  $Hv = {};
fa($Hv, {
  TerminalTabContent: () => brC
});
import { c as F5n } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as bLs, useLayoutEffect as HHv, useRef as B5n, useState as U5n, useSyncExternalStore as yLs } from "./react-runtime/react/esm-index-production.js";
import { jsx as ZX, jsxs as qBi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function WHv(t) {
  return Number.isFinite(t) ? Math.min(Lcc, Math.max(Ncc, t)) : Dcc;
}
function drC(t, e) {
  const n = F5n(4);
  let i, r;
  n[0] !== e || n[1] !== t ? (i = () => {
    if (!t || !e) return;
    let s = !1;
    return zBi.acquire(t), zBi.apply(t), t.processReady.then(() => {
      s || zBi.apply(t);
    }, hrC), () => {
      s = !0, zBi.release(t);
    };
  }, r = [e, t], n[0] = e, n[1] = t, n[2] = i, n[3] = r) : (i = n[2], r = n[3]), bLs(i, r);
}
function hrC() {}
function prC(t) {
  const e = F5n(17),
    {
      workspace: n,
      isPtyConnecting: i
    } = _f(),
    {
      isActive: r
    } = o$(),
    s = ji(n, dre),
    o = ji(n, bVe),
    a = Qe(FG);
  let l;
  e[0] !== s ? (l = S => {
    const k = s.onDidChangeInstances(S);
    return () => {
      k.dispose();
    };
  }, e[0] = s, e[1] = l) : l = e[1];
  const c = l;
  let u;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    terminalInstanceId: void 0,
    terminal: void 0
  }, e[2] = u) : u = e[2];
  const d = B5n(u);
  let h;
  e[3] !== r || e[4] !== i || e[5] !== t || e[6] !== s ? (h = () => {
    const S = t,
      k = r && !i && typeof S == "number" ? s.getInstanceFromId(S) : void 0,
      w = d.current;
    if (w.terminalInstanceId === S && w.terminal === k) return w;
    const T = {
      terminalInstanceId: S,
      terminal: k
    };
    return d.current = T, T;
  }, e[3] = r, e[4] = i, e[5] = t, e[6] = s, e[7] = h) : h = e[7];
  const p = h,
    {
      terminalInstanceId: f,
      terminal: g
    } = yLs(c, p);
  let _;
  e[8] !== o || e[9] !== a || e[10] !== g ? (_ = g ? Hen(g, {
    composerTerminalService: o,
    ownershipService: a
  }) : void 0, e[8] = o, e[9] = a, e[10] = g, e[11] = _) : _ = e[11];
  const b = _;
  let y;
  return e[12] !== r || e[13] !== b || e[14] !== f || e[15] !== g ? (y = {
    terminalInstanceId: f,
    terminal: g,
    terminalIdentity: b,
    isActive: r
  }, e[12] = r, e[13] = b, e[14] = f, e[15] = g, e[16] = y) : y = e[16], y;
}
function mrC(t, e, n, i, r) {
  const s = B5n(n);
  HHv(() => {
    const o = e.current;
    if (!o || !t) return;
    const a = i.shouldTabTakeFocusOnMount(r),
      l = () => {
        const {
          width: d,
          height: h
        } = o.getBoundingClientRect();
        d > 0 && h > 0 && t.layout({
          width: d,
          height: h
        });
      };
    t.attachToElement(o, {
      decorationsVisible: !1,
      enablePromptBar: !1,
      enableAddToChat: !0,
      styleSlots: GHv
    }), t.setVisible(!0), a && t.focusWhenReady(!0);
    const c = new ResizeObserver(() => {
      s.current || l();
    });
    c.observe(o);
    const u = new Pt();
    return H1(() => {
      H1(() => {
        try {
          l(), a && t.focusWhenReady(!0);
        } finally {
          u.dispose();
        }
      }, u);
    }, u), () => {
      u.dispose(), c.disconnect(), t.setVisible(!1), t.detachFromElement();
    };
  }, [t, e, i, r]), bLs(() => {
    const o = s.current;
    if (s.current = n, o && !n) {
      const a = e.current;
      if (a && t) {
        const {
          width: l,
          height: c
        } = a.getBoundingClientRect();
        l > 0 && c > 0 && t.layout({
          width: l,
          height: c
        });
      }
    }
  }, [n, t, e]);
}
function SLs(t) {
  const e = t?.xterm?.raw;
  if (!e) return !1;
  const n = e.buffer.active,
    i = Math.min(n.length, n.viewportY + e.rows);
  for (let r = n.viewportY; r < i; r++) if (n.getLine(r)?.translateToString(!0)) return !0;
  return n.cursorX > 0 || n.cursorY > 0;
}
function frC(t) {
  const e = F5n(5);
  let n;
  e[0] !== t ? (n = () => SLs(t) ? t : void 0, e[0] = t, e[1] = n) : n = e[1];
  const [i, r] = U5n(n);
  t && SLs(t) && i !== t && r(t);
  let s, o;
  return e[2] !== t ? (s = () => {
    if (!t || SLs(t)) return;
    let a = !1;
    const l = new ei(),
      c = () => {
        a || l.value || (l.value = H1(() => {
          l.clear(), a || r(t);
        }));
      },
      u = t.onDidData(c),
      d = t.onExit(c),
      h = setTimeout(c, 1e3);
    return SLs(t) && c(), () => {
      a = !0, l.dispose(), clearTimeout(h), u.dispose(), d.dispose();
    };
  }, o = [t], e[2] = t, e[3] = s, e[4] = o) : (s = e[3], o = e[4]), HHv(s, o), t !== void 0 && i === t;
}
function grC(t, e) {
  const n = F5n(6),
    i = B5n(void 0);
  let r;
  n[0] !== e || n[1] !== t ? (r = l => {
    if (!t || !e) return vrC;
    const c = BBi(t, l);
    return () => c.dispose();
  }, n[0] = e, n[1] = t, n[2] = r) : r = n[2];
  const s = r;
  let o;
  return n[3] !== e || n[4] !== t ? (o = () => {
    if (!t || !e) return "";
    const l = D("glass.terminal.headerProcessFallback", "Terminal"),
      c = L5n(t.staticTitle, t, {
        fallbackLabel: l,
        truncatePath: !0
      }),
      u = i.current;
    return u !== void 0 && u.label === c ? u.label : (i.current = {
      label: c
    }, c);
  }, n[3] = e, n[4] = t, n[5] = o) : o = n[5], yLs(s, o);
}
function vrC() {}
function _rC() {
  const t = F5n(4);
  _f();
  const e = Qe(M$);
  let n;
  t[0] !== e ? (n = r => {
    const s = e.onDidColorThemeChange(r);
    return () => s.dispose();
  }, t[0] = e, t[1] = n) : n = t[1];
  let i;
  return t[2] !== e ? (i = () => {
    const r = e.getColorTheme();
    return (r.getColor(qbs) ?? r.getColor(pct))?.toString();
  }, t[2] = e, t[3] = i) : i = t[3], yLs(n, i);
}