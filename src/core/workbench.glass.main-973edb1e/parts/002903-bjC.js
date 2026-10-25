function bjC(t) {
  const e = l9s(42),
    {
      ref: n,
      agentId: i,
      open: r,
      onClose: s
    } = t,
    o = Qe(cK),
    {
      items: a,
      isAnnotating: l
    } = sZv(i),
    {
      revealableIds: c
    } = oZv(i);
  let u;
  e[0] !== a.length ? (u = nZv(a.length), e[0] = a.length, e[1] = u) : u = e[1];
  const d = u;
  let h;
  e[2] !== i || e[3] !== s || e[4] !== o ? (h = N => {
    s(), o.revealAnnotation(i, N);
  }, e[2] = i, e[3] = s, e[4] = o, e[5] = h) : h = e[5];
  const p = h;
  let f;
  e[6] !== i || e[7] !== a.length || e[8] !== s || e[9] !== o ? (f = N => {
    a.length === 1 && s(), o.dispatch(i, {
      type: "remove",
      ids: [N]
    });
  }, e[6] = i, e[7] = a.length, e[8] = s, e[9] = o, e[10] = f) : f = e[10];
  const g = f;
  let _;
  e[11] !== i || e[12] !== s || e[13] !== o ? (_ = () => {
    s(), o.clearCurrentPageAnnotations(i);
  }, e[11] = i, e[12] = s, e[13] = o, e[14] = _) : _ = e[14];
  const b = _,
    y = `${d} pending`,
    S = r ? "" : void 0,
    k = a.length === 1 ? "edit" : "edits";
  let w;
  e[15] !== a.length || e[16] !== k ? (w = aMt(Jt, {
    as: "span",
    rootStyle: lMt.count,
    size: "md",
    children: [a.length, " ", k]
  }), e[15] = a.length, e[16] = k, e[17] = w) : w = e[17];
  let T;
  e[18] !== b ? (T = IEe(Fn, {
    onClick: b,
    rootStyle: lMt.clear,
    size: "md",
    tone: "secondary",
    variant: "ghost",
    children: "Clear All"
  }), e[18] = b, e[19] = T) : T = e[19];
  let I;
  e[20] !== w || e[21] !== T ? (I = aMt("div", {
    className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-1qughib glass-ehausa glass-m7lytj glass-1l730wp",
    children: [w, T]
  }), e[20] = w, e[21] = T, e[22] = I) : I = e[22];
  let A;
  if (e[23] !== a || e[24] !== p || e[25] !== g || e[26] !== l || e[27] !== c) {
    let N;
    e[29] !== p || e[30] !== g || e[31] !== l || e[32] !== c ? (N = O => IEe(_jC, {
      annotation: O,
      onOpen: p,
      openBlockedReason: c.has(O.id) ? void 0 : l ? rg_ : ig_,
      onRemove: g
    }, O.id), e[29] = p, e[30] = g, e[31] = l, e[32] = c, e[33] = N) : N = e[33], A = a.map(N), e[23] = a, e[24] = p, e[25] = g, e[26] = l, e[27] = c, e[28] = A;
  } else A = e[28];
  let P;
  e[34] !== A ? (P = IEe(Uf, {
    direction: "vertical",
    scrollbarVisibility: "hover",
    children: IEe("div", {
      className: "glass-78zum5 glass-dt5ytf glass-12mrbbr glass-euugli glass-1iorvi4 glass-s9asl8",
      children: A
    })
  }), e[34] = A, e[35] = P) : P = e[35];
  let M;
  return e[36] !== n || e[37] !== I || e[38] !== P || e[39] !== y || e[40] !== S ? (M = aMt("div", {
    "aria-label": y,
    "data-design-annotation-queue": S,
    ref: n,
    className: "glass-78zum5 glass-dt5ytf glass-sp3ege",
    children: [I, P]
  }), e[36] = n, e[37] = I, e[38] = P, e[39] = y, e[40] = S, e[41] = M) : M = e[41], M;
}
function yjC(t) {
  const e = l9s(2),
    {
      render: n
    } = t;
  let i;
  return e[0] !== n ? (i = IEe(fR.Trigger, {
    render: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function SjC(t) {
  const e = l9s(20),
    {
      agentId: n,
      children: i,
      open: r,
      onOpenChange: s,
      editorPanel: o
    } = t,
    a = eL();
  let l;
  e[0] !== s ? (l = () => s(!1), e[0] = s, e[1] = l) : l = e[1];
  const c = l,
    u = yNs() === "dark",
    d = vjC(null);
  let h;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (h = () => d.current?.querySelector("[data-design-annotation-row] button") ?? !0, e[2] = h) : h = e[2];
  const p = h,
    f = o ?? a,
    g = u && Wcc;
  let _;
  e[3] !== g ? (_ = [g, gee.surface, lMt.surface], e[3] = g, e[4] = _) : _ = e[4];
  let b;
  e[5] !== n || e[6] !== c || e[7] !== r ? (b = IEe(bjC, {
    agentId: n,
    ref: d,
    onClose: c,
    open: r
  }), e[5] = n, e[6] = c, e[7] = r, e[8] = b) : b = e[8];
  let y;
  e[9] !== _ || e[10] !== b ? (y = IEe(fR.Popup, {
    "aria-label": "Annotation queue",
    initialFocus: p,
    offset: 8,
    placement: "bottom-end",
    positionerStyle: lMt.positioner,
    surfaceStyle: _,
    children: b
  }), e[9] = _, e[10] = b, e[11] = y) : y = e[11];
  let S;
  e[12] !== f || e[13] !== y ? (S = IEe(mF, {
    root: f,
    children: y
  }), e[12] = f, e[13] = y, e[14] = S) : S = e[14];
  let k;
  return e[15] !== i || e[16] !== s || e[17] !== r || e[18] !== S ? (k = aMt(fR.Root, {
    onOpenChange: s,
    open: r,
    children: [i, S]
  }), e[15] = i, e[16] = s, e[17] = r, e[18] = S, e[19] = k) : k = e[19], k;
}
var ng_,
  lMt,
  ig_,
  rg_,
  kjC = L({
    "design-annotation-queue-tray.react.js"() {
      "use strict";

      E(), Rt(), nf(), X$(), Yn(), hee(), xdt(), ILs(), K5n(), n8i(), ng_ = {
        "glass--default-marker": "glass--default-marker",
        $$css: !0
      }, lMt = {
        surface: {
          kzqmXN: "glass-1dz1jew",
          ks0D6T: "glass-558aus",
          kaIpWk: "glass-1pkpdue",
          $$css: !0
        },
        positioner: {
          kGVxlE: "glass-1gnnqk1",
          $$css: !0
        },
        count: {
          kMwMTN: "glass-19aaqeu",
          $$css: !0
        },
        rowCrop: {
          kmuXW: "glass-2lah0s",
          kzqmXN: "glass-vy4d1p",
          kZKoxP: "glass-lup9mm",
          kaIpWk: "glass-1e1y6u3",
          kVIFPx: "glass-l1xv1r",
          kGVxlE: "glass-1u4eccv",
          $$css: !0
        },
        comment: {
          kzQI83: "glass-1iyjqo2",
          k7Eaqz: "glass-euugli",
          kcqcaj: "glass-ss6m8b",
          $$css: !0
        },
        remove: {
          kmuXW: "glass-2lah0s",
          kSiTet: "glass-g01cxk glass-25t5g8 glass-7io9iq",
          k1ekBW: "glass-4ggda3",
          kIyJzY: "glass-gdialr",
          $$css: !0
        },
        clear: {
          kOIVth: "glass-11twubx",
          kZCmMZ: "glass-v853mj",
          kwRFfy: "glass-19bzwdx",
          $$css: !0
        }
      }, ig_ = "Turn on design mode in this note's browser tab to open it", rg_ = "No pin for this note is showing. Go to the tab and page where you took it to open it";
    }
  });
import { c as wjC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as CjC } from "./react-runtime/react/esm-index-production.js";
import { jsx as cMt, jsxs as sg_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function TjC(t) {
  const e = wjC(39),
    {
      agentId: n,
      count: i,
      hops: r,
      remind: s,
      onSend: o,
      open: a,
      queueDisabled: l,
      onOpenChange: c
    } = t,
    {
      sendBlocked: u
    } = oZv(n),
    d = u && og_[u];
  let h;
  e[0] !== i ? (h = nZv(i), e[0] = i, e[1] = h) : h = e[1];
  const p = h,
    f = d !== void 0,
    [g, _] = CjC(null);
  let b;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (b = W => {
    _(W?.closest(`.${n9n}`) ?? null);
  }, e[2] = b) : b = e[2];
  const y = b;
  let S;
  e[3] !== f || e[4] !== o ? (S = () => {
    f || o();
  }, e[3] = f, e[4] = o, e[5] = S) : S = e[5];
  const k = S,
    w = f ? "secondary" : "primary";
  let T;
  e[6] !== f || e[7] !== d ? (T = f ? d : cMt(to, {
    title: "Send design annotations to agent"
  }), e[6] = f, e[7] = d, e[8] = T) : T = e[8];
  const I = `Send ${p} to agent`;
  let A;
  e[9] !== i || e[10] !== r || e[11] !== s ? (A = cMt(fjC, {
    count: i,
    hops: r,
    remind: s
  }), e[9] = i, e[10] = r, e[11] = s, e[12] = A) : A = e[12];
  let P;
  e[13] !== f || e[14] !== k || e[15] !== d || e[16] !== I || e[17] !== A ? (P = sg_(Fn, {
    "aria-description": d,
    "aria-label": I,
    disabled: f,
    focusableWhenDisabled: !0,
    onClick: k,
    rootStyle: c9s.send,
    children: [A, "Send"]
  }), e[13] = f, e[14] = k, e[15] = d, e[16] = I, e[17] = A, e[18] = P) : P = e[18];
  let M;
  e[19] !== T || e[20] !== P ? (M = cMt(Cs, {
    content: T,
    placement: "bottom",
    children: P
  }), e[19] = T, e[20] = P, e[21] = M) : M = e[21];
  let N;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (N = cMt(to, {
    title: "Show pending annotations"
  }), e[22] = N) : N = e[22];
  const O = `${p} pending; show details`;
  let U;
  e[23] !== l || e[24] !== O ? (U = cMt(co, {
    "aria-label": O,
    disabled: l,
    icon: "chevron-down",
    iconSize: "xs",
    rootStyle: c9s.chevron
  }), e[23] = l, e[24] = O, e[25] = U) : U = e[25];
  let j;
  e[26] !== a || e[27] !== U ? (j = cMt(yjC, {
    render: cMt(Cs, {
      content: N,
      disabled: a,
      placement: "bottom",
      children: U
    })
  }), e[26] = a, e[27] = U, e[28] = j) : j = e[28];
  let $;
  e[29] !== j || e[30] !== w || e[31] !== M ? ($ = sg_(rUr, {
    "aria-label": "Send annotations",
    ref: y,
    rootStyle: c9s.group,
    rounded: !0,
    size: "md",
    variant: w,
    children: [M, j]
  }), e[29] = j, e[30] = w, e[31] = M, e[32] = $) : $ = e[32];
  let H;
  return e[33] !== n || e[34] !== g || e[35] !== c || e[36] !== a || e[37] !== $ ? (H = cMt(SjC, {
    agentId: n,
    editorPanel: g,
    onOpenChange: c,
    open: a,
    children: $
  }), e[33] = n, e[34] = g, e[35] = c, e[36] = a, e[37] = $, e[38] = H) : H = e[38], H;
}
var c9s,
  og_,
  EjC = L({
    "design-annotation-send-pill.react.js"() {
      "use strict";

      E(), Rt(), oMt(), gjC(), kjC(), n8i(), c9s = {
        group: {
          "--cursor-button-primary-background": "glass-17de009",
          "--cursor-button-primary-hover-background": "glass-108ilep",
          "--cursor-button-primary-active-background": "glass-198kumn",
          "--cursor-button-primary-foreground": "glass-1mjik2v",
          kmuXW: "glass-2lah0s",
          $$css: !0
        },
        send: {
          kOIVth: "glass-1jnr06f",
          kZCmMZ: "glass-135b78x",
          kwRFfy: "glass-f159sx",
          $$css: !0
        },
        chevron: {
          kzqmXN: "glass-17z2i9w",
          kg3NbH: "glass-1xijbu4",
          $$css: !0
        }
      }, og_ = {
        "no-composer": "Open this agent's chat to send",
        "composer-busy": "This agent's chat can't send notes right now"
      };
    }
  });
import { c as ag_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as i9n, jsxs as lg_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function IjC(t) {
  const e = ag_(10),
    {
      disabled: n,
      onEnter: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = i9n(xjC, {}), e[0] = r) : r = e[0];
  let s;
  e[1] !== n ? (s = !n && i9n(yf_, {}), e[1] = n, e[2] = s) : s = e[2];
  let o;
  e[3] !== n || e[4] !== i || e[5] !== s ? (o = lg_(Fn, {
    disabled: n,
    leadingIcon: "window-pointer-arrow",
    onClick: i,
    rootStyle: h1c.button,
    variant: "ghost",
    children: ["Annotate", s]
  }), e[3] = n, e[4] = i, e[5] = s, e[6] = o) : o = e[6];
  let a;
  return e[7] !== n || e[8] !== o ? (a = i9n(vB, {
    "aria-label": "Try Annotate",
    content: r,
    disabled: n,
    maxHeight: "none",
    placement: "bottom-end",
    children: o
  }), e[7] = n, e[8] = o, e[9] = a) : a = e[9], a;
}
function xjC() {
  const t = ag_(6),
    e = !awp();
  let n;
  t[0] !== e ? (n = i9n("video", {
    "aria-hidden": !0,
    autoPlay: e,
    loop: !0,
    muted: !0,
    playsInline: !0,
    src: cg_,
    className: "glass-1lliihq glass-h8yej3 glass-pi5jss glass-1qaq26d glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs"
  }), t[0] = e, t[1] = n) : n = t[1];
  let i, r;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (i = i9n(Jt, {
    as: "h2",
    size: "md",
    children: "Try Annotate"
  }), r = i9n(Jt, {
    as: "p",
    color: "secondary",
    rootStyle: h1c.description,
    size: "sm",
    children: "Point at anything on the page and tell the agent what to fix."
  }), t[2] = i, t[3] = r) : (i = t[2], r = t[3]);
  let s;
  return t[4] !== n ? (s = lg_("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx",
    children: [n, i, r]
  }), t[4] = n, t[5] = s) : s = t[5], s;
}
var cg_,
  h1c,
  AjC = L({
    "annotate-upsell-button.react.js"() {
      "use strict";

      E(), Rt(), Awn(), Yi(), Sf_(), cg_ = Gp.asBrowserUri("vs/glass/browser/media/annotate-demo.webm").toString(!0), h1c = {
        button: {
          kVAEAm: "glass-1n2onr6",
          kMwMTN: "glass-1lcnpwe",
          $$css: !0
        },
        description: {
          kN2L0X: "glass-1fzhlzt",
          $$css: !0
        }
      };
    }
  });
import { c as YUi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as ug_, useEffectEvent as p1c, useState as u9s } from "./react-runtime/react/esm-index-production.js";
import { jsx as tH, Fragment as RjC, jsxs as dg_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function hg_(t) {
  const e = YUi(10);
  let n, i, r, s;
  e[0] !== t ? ({
    browserId: n,
    isOnScreen: i,
    visible: s,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const o = s === void 0 ? !0 : s;
  let a;
  return e[5] !== n || e[6] !== i || e[7] !== r || e[8] !== o ? (a = n === void 0 ? tH(m1c, {
    ...r
  }) : tH(PjC, {
    ...r,
    browserId: n,
    isOnScreen: i,
    visible: o
  }), e[5] = n, e[6] = i, e[7] = r, e[8] = o, e[9] = a) : a = e[9], a;
}
function PjC(t) {
  const e = YUi(6);
  let n, i;
  e[0] !== t ? ({
    visible: i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  const r = yb("glass_design_mode_annotations", i);
  let s;
  return e[3] !== r || e[4] !== n ? (s = r ? tH(MjC, {
    ...n
  }) : tH(m1c, {
    ...n
  }), e[3] = r, e[4] = n, e[5] = s) : s = e[5], s;
}
function MjC(t) {
  const e = YUi(79);
  let n, i, r;
  e[0] !== t ? ({
    browserId: n,
    isOnScreen: i,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const {
      active: s,
      hintRowShowsExit: o,
      onActiveChange: a
    } = r,
    l = o === void 0 ? !1 : o,
    c = Qe(cK),
    {
      workspace: u
    } = _f(),
    d = ji(u, el),
    h = _Zv().header.id,
    p = L6s(n) ?? h,
    {
      items: f,
      isAnnotating: g
    } = sZv(p),
    _ = rZv(p);
  let b;
  if (e[4] !== n || e[5] !== _) {
    let ye;
    e[7] !== n ? (ye = Te => Te.browserId === n, e[7] = n, e[8] = ye) : ye = e[8], b = _.filter(ye), e[4] = n, e[5] = _, e[6] = b;
  } else b = e[6];
  const y = b,
    S = l && g,
    k = S ? f.length : y.length,
    w = Nuc(),
    [T] = CYe("annotateSendImmediately");
  let I;
  e[9] !== f ? (I = {
    notes: f,
    hops: 0
  }, e[9] = f, e[10] = I) : I = e[10];
  const [A, P] = u9s(I);
  if (A.notes !== f) {
    const ye = S && A.notes.length > 0 && f.length > A.notes.length && A.notes.every((Te, Ce) => Te.id === f[Ce].id) && f.slice(A.notes.length).some(Te => !kuc(Te.kind, T));
    P({
      notes: f,
      hops: A.hops + (ye ? 1 : 0)
    });
  }
  const M = kf_();
  let N;
  e[11] !== s || e[12] !== h ? (N = () => s ? {
    agentId: h
  } : null, e[11] = s, e[12] = h, e[13] = N) : N = e[13];
  const [O, U] = u9s(N);
  O !== null !== s && U(s ? {
    agentId: h
  } : null);
  let j;
  e[14] !== a ? (j = () => a(!1), e[14] = a, e[15] = j) : j = e[15];
  const $ = p1c(j);
  let H;
  e[16] !== i ? (H = () => i(), e[16] = i, e[17] = H) : H = e[17];
  const W = p1c(H),
    [z, K] = u9s(!1),
    [G, Y] = u9s(!1),
    Q = G ? "send" : "dismiss",
    X = S && k > 0;
  z && !X && !(l && !g) && K(!1);
  let te;
  e[18] !== n || e[19] !== c || e[20] !== $ || e[21] !== W || e[22] !== O ? (te = () => {
    if (O === null) return;
    const ye = c.registerDesignModeSession({
      agentId: O.agentId,
      browserId: n,
      exit: () => $(),
      isOnScreen: () => W()
    });
    return () => ye.dispose();
  }, e[18] = n, e[19] = c, e[20] = $, e[21] = W, e[22] = O, e[23] = te) : te = e[23];
  let ie;
  e[24] !== n || e[25] !== c || e[26] !== O ? (ie = [n, c, O], e[24] = n, e[25] = c, e[26] = O, e[27] = ie) : ie = e[27], ug_(te, ie);
  let re;
  e[28] !== h || e[29] !== n || e[30] !== c || e[31] !== i || e[32] !== d ? (re = ye => {
    const {
      agentId: Te,
      reason: Ce,
      noteCount: De
    } = ye;
    Te === h && c.getDesignModeSessionAgentId(n) === void 0 && i() && d.notify({
      severity: ii.Error,
      message: vqv(Ce, De),
      id: lm.designNoteNotSent,
      toastDurationMs: 6e3,
      closeNotificationOnToastDismiss: !0
    });
  }, e[28] = h, e[29] = n, e[30] = c, e[31] = i, e[32] = d, e[33] = re) : re = e[33];
  const se = p1c(re);
  let oe;
  e[34] !== c || e[35] !== se ? (oe = () => {
    const ye = c.onDidNotSendNote(Te => se(Te));
    return () => ye.dispose();
  }, e[34] = c, e[35] = se, e[36] = oe) : oe = e[36];
  let le;
  e[37] !== c ? (le = [c], e[37] = c, e[38] = le) : le = e[38], ug_(oe, le);
  const ce = !l && r.disabled === !0;
  let ae;
  e[39] !== l || e[40] !== a ? (ae = ye => {
    ye && (Y(!1), l || a(!0)), K(ye);
  }, e[39] = l, e[40] = a, e[41] = ae) : ae = e[41];
  const de = ae;
  let ue;
  e[42] !== S || e[43] !== w || e[44] !== p || e[45] !== y ? (ue = () => {
    K(!1), Y(!0), w(p, S ? void 0 : new Set(y.map(DjC))).then(ye => {
      ye || Y(!1);
    });
  }, e[42] = S, e[43] = w, e[44] = p, e[45] = y, e[46] = ue) : ue = e[46];
  const pe = ue;
  let me;
  if (k > 0) {
    const ye = z && X,
      Te = !s;
    let Ce;
    e[47] !== A.hops || e[48] !== de || e[49] !== pe || e[50] !== k || e[51] !== ce || e[52] !== p || e[53] !== ye || e[54] !== Te ? (Ce = {
      key: "send-pill",
      node: tH(TjC, {
        agentId: p,
        count: k,
        hops: A.hops,
        onOpenChange: de,
        onSend: pe,
        open: ye,
        queueDisabled: ce,
        remind: Te
      })
    }, e[47] = A.hops, e[48] = de, e[49] = pe, e[50] = k, e[51] = ce, e[52] = p, e[53] = ye, e[54] = Te, e[55] = Ce) : Ce = e[55], me = Ce;
  } else if (s && !l) {
    let ye;
    e[56] !== r ? (ye = {
      key: "design",
      node: tH(m1c, {
        ...r
      })
    }, e[56] = r, e[57] = ye) : ye = e[57], me = ye;
  } else if (!s) {
    let ye;
    e[58] !== a ? (ye = () => a(!0), e[58] = a, e[59] = ye) : ye = e[59];
    let Te;
    e[60] !== M || e[61] !== r.disabled || e[62] !== r.shortcut || e[63] !== ye ? (Te = {
      key: "entry",
      node: tH(NjC, {
        disabled: r.disabled,
        familiarity: M,
        onEnter: ye,
        shortcut: r.shortcut
      })
    }, e[60] = M, e[61] = r.disabled, e[62] = r.shortcut, e[63] = ye, e[64] = Te) : Te = e[64], me = Te;
  }
  let fe;
  e[65] === Symbol.for("react.memo_cache_sentinel") ? (fe = () => Y(!1), e[65] = fe) : fe = e[65];
  let be;
  e[66] !== me || e[67] !== Q ? (be = me && tH(iwt.div, {
    animate: "shown",
    custom: Q,
    exit: "exit",
    initial: "enter",
    variants: me.key === "send-pill" ? mg_ : pg_,
    className: "glass-78zum5 glass-2lah0s",
    children: me.node
  }, me.key), e[66] = me, e[67] = Q, e[68] = be) : be = e[68];
  let ge;
  e[69] !== Q || e[70] !== be ? (ge = tH(nwt, {
    custom: Q,
    initial: !1,
    mode: "wait",
    onExitComplete: fe,
    children: be
  }), e[69] = Q, e[70] = be, e[71] = ge) : ge = e[71];
  let _e;
  e[72] !== s || e[73] !== M || e[74] !== k ? (_e = (s || k > 0 || M !== "many") && tH(j5e, {
    "aria-hidden": !0,
    orientation: "vertical"
  }), e[72] = s, e[73] = M, e[74] = k, e[75] = _e) : _e = e[75];
  let Ee;
  return e[76] !== ge || e[77] !== _e ? (Ee = dg_(RjC, {
    children: [ge, _e]
  }), e[76] = ge, e[77] = _e, e[78] = Ee) : Ee = e[78], Ee;
}
function DjC(t) {
  return t.id;
}
function NjC(t) {
  const e = YUi(14),
    {
      disabled: n,
      familiarity: i,
      onEnter: r,
      shortcut: s
    } = t;
  if (i === "never") {
    let c;
    return e[0] !== n || e[1] !== r ? (c = tH(IjC, {
      disabled: n,
      onEnter: r
    }), e[0] = n, e[1] = r, e[2] = c) : c = e[2], c;
  }
  let o;
  e: switch (i) {
    case "few":
      {
        let c;
        e[3] !== n || e[4] !== r ? (c = tH(Fn, {
          disabled: n,
          leadingIcon: "window-pointer-arrow",
          onClick: r,
          rootStyle: fg_.annotateIdle,
          variant: "ghost",
          children: "Annotate"
        }), e[3] = n, e[4] = r, e[5] = c) : c = e[5], o = c;
        break e;
      }
    case "many":
      {
        let c;
        e[6] !== n || e[7] !== r ? (c = tH(co, {
          "aria-label": "Annotate",
          disabled: n,
          icon: "window-pointer-arrow",
          onClick: r,
          size: "md",
          iconSize: "base"
        }), e[6] = n, e[7] = r, e[8] = c) : c = e[8], o = c;
        break e;
      }
    default:
      return i;
  }
  let a;
  e[9] !== s ? (a = tH(to, {
    layout: "stacked",
    shortcut: s,
    subtitle: "Point at anything and tell the agent what to fix",
    title: "Annotate"
  }), e[9] = s, e[10] = a) : a = e[10];
  let l;
  return e[11] !== o || e[12] !== a ? (l = tH(Cs, {
    content: a,
    placement: "bottom",
    children: o
  }), e[11] = o, e[12] = a, e[13] = l) : l = e[13], l;
}
function m1c(t) {
  const e = YUi(23),
    {
      active: n,
      disabled: i,
      onActiveChange: r,
      shortcut: s
    } = t;
  let o;
  e[0] !== r ? (o = () => r(!0), e[0] = r, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== r ? (l = y => {
    y.stopPropagation(), r(!1);
  }, e[2] = r, e[3] = l) : l = e[3];
  const c = l;
  if (!n) {
    let y;
    e[4] !== s ? (y = tH(to, {
      shortcut: s,
      title: "Design Mode"
    }), e[4] = s, e[5] = y) : y = e[5];
    let S;
    e[6] !== i || e[7] !== a ? (S = tH(co, {
      "aria-label": "Enter design mode",
      disabled: i,
      icon: "pen-nib",
      onClick: a,
      size: "md",
      iconSize: "base"
    }), e[6] = i, e[7] = a, e[8] = S) : S = e[8];
    let k;
    return e[9] !== y || e[10] !== S ? (k = tH(Cs, {
      content: y,
      placement: "bottom",
      children: S
    }), e[9] = y, e[10] = S, e[11] = k) : k = e[11], k;
  }
  let u;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    0: {
      className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-1m1144u glass-exx8yu glass-g31tg3 glass-18d9i69 glass-yab65l glass-c8ce4q glass-j5toj7 glass-16ti9za glass-11hym3f glass-1vfi4vl glass-fsxvk7 glass-1wm8ruf glass-87ps6o"
    },
    1: {
      className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-1m1144u glass-exx8yu glass-g31tg3 glass-18d9i69 glass-yab65l glass-c8ce4q glass-j5toj7 glass-16ti9za glass-11hym3f glass-1vfi4vl glass-fsxvk7 glass-1wm8ruf glass-87ps6o glass-byyjgo glass-47corl"
    }
  }, e[12] = u) : u = e[12];
  const d = u[!!i << 0],
    h = i || void 0;
  let p, f;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (p = tH($t, {
    name: "pen-nib",
    size: "sm"
  }), f = tH("span", {
    className: "glass-o5v014",
    children: "Design"
  }), e[13] = p, e[14] = f) : (p = e[13], f = e[14]);
  let g;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (g = tH($t, {
    name: "close",
    size: 10
  }), e[15] = g) : g = e[15];
  let _;
  e[16] !== i || e[17] !== c ? (_ = tH("button", {
    className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-1pwdyn5 glass-1vatr1o glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-1xgkolo glass-19887o6 glass-1qlrwul glass-99hwvi glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-1b4hy2t glass-1ws9gjp glass-1tnzt7h glass-1pjslub glass-jbqb8w glass-ieyqxd glass-1heor9g glass-197sbye glass-1o7uuvo glass-1ypdohk glass-1e8aii2 glass-cf4x44 glass-f1rc6 glass-11udeeo",
    "aria-label": "Exit design mode",
    disabled: i,
    onClick: c,
    type: "button",
    children: g
  }), e[16] = i, e[17] = c, e[18] = _) : _ = e[18];
  let b;
  return e[19] !== d || e[20] !== h || e[21] !== _ ? (b = dg_("div", {
    ...d,
    "data-disabled": h,
    children: [p, f, _]
  }), e[19] = d, e[20] = h, e[21] = _, e[22] = b) : b = e[22], b;
}
var f1c,
  g1c,
  v1c,
  _1c,
  pg_,
  mg_,
  fg_,
  gg_ = L({
    "browser-design-mode-toggle.react.js"() {
      "use strict";

      E(), Rt(), pu(), Yn(), Y5n(), hee(), xc(), dy(), r7i(), EjC(), Adt(), n8i(), Luc(), Cf_(), AjC(), Xg(), O6s(), f1c = [.19, 1, .22, 1], g1c = {
        duration: .12,
        ease: f1c
      }, v1c = {
        opacity: 0,
        y: 4
      }, _1c = {
        opacity: 1,
        y: 0,
        transition: {
          duration: .16,
          ease: f1c
        }
      }, pg_ = {
        enter: v1c,
        shown: _1c,
        exit: {
          opacity: 0,
          pointerEvents: "none",
          transition: g1c
        }
      }, mg_ = {
        enter: v1c,
        shown: _1c,
        exit: t => ({
          opacity: 0,
          y: t === "send" ? -4 : 0,
          pointerEvents: "none",
          transition: g1c
        })
      }, fg_ = {
        annotateIdle: {
          kMwMTN: "glass-19aaqeu",
          $$css: !0
        }
      };
    }
  });
import { c as vg_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as LjC } from "./react-runtime/react/esm-index-production.js";
import { jsx as b1c, Fragment as OjC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function FjC(t) {
  const e = vg_(4);
  let n;
  e[0] !== t ? (n = bg_.map(r => b1c(BjC, {
    edge: r,
    ...t
  }, r)), e[0] = t, e[1] = n) : n = e[1];
  let i;
  return e[2] !== n ? (i = b1c(OjC, {
    children: n
  }), e[2] = n, e[3] = i) : i = e[3], i;
}
function BjC(t) {
  const e = vg_(16),
    {
      edge: n,
      height: i,
      onResize: r,
      onResizeEnd: s,
      scale: o,
      width: a
    } = t,
    l = LjC(null);
  let c;
  e[0] !== i || e[1] !== o || e[2] !== a ? (c = b => {
    b.button !== 0 || !b.isPrimary || l.current || (b.preventDefault(), b.currentTarget.setPointerCapture(b.pointerId), l.current = {
      pointerId: b.pointerId,
      clientX: b.clientX,
      clientY: b.clientY,
      width: a,
      height: i,
      scale: o,
      moved: !1
    });
  }, e[0] = i, e[1] = o, e[2] = a, e[3] = c) : c = e[3];
  const u = c;
  let d;
  e[4] !== n || e[5] !== r ? (d = b => {
    const y = l.current;
    if (!y || b.pointerId !== y.pointerId) return;
    const S = S1c[n],
      k = S.x * (b.clientX - y.clientX) * y1c / y.scale,
      w = S.y * (b.clientY - y.clientY) * y1c / y.scale;
    (k !== 0 || w !== 0) && (y.moved = !0), r({
      width: S.x === 0 ? void 0 : y.width + k,
      height: S.y === 0 ? void 0 : y.height + w
    });
  }, e[4] = n, e[5] = r, e[6] = d) : d = e[6];
  const h = d;
  let p;
  e[7] !== s ? (p = b => {
    const y = l.current;
    !y || b.pointerId !== y.pointerId || (l.current = null, b.currentTarget.hasPointerCapture(b.pointerId) && b.currentTarget.releasePointerCapture(b.pointerId), y.moved && s());
  }, e[7] = s, e[8] = p) : p = e[8];
  const f = p;
  let g;
  e[9] !== n ? (g = Ma(k1c.grip, k1c[n]), e[9] = n, e[10] = g) : g = e[10];
  let _;
  return e[11] !== u || e[12] !== f || e[13] !== h || e[14] !== g ? (_ = b1c("div", {
    ...g,
    "aria-hidden": !0,
    onLostPointerCapture: f,
    onPointerCancel: f,
    onPointerDown: u,
    onPointerMove: h,
    onPointerUp: f
  }), e[11] = u, e[12] = f, e[13] = h, e[14] = g, e[15] = _) : _ = e[15], _;
}
var _g_,
  y1c,
  S1c,
  bg_,
  k1c,
  yg_ = L({
    "browser-device-frame-handles.react.js"() {
      "use strict";

      E(), nf(), _g_ = 10, y1c = 2, S1c = {
        top: {
          x: 0,
          y: -1
        },
        right: {
          x: 1,
          y: 0
        },
        bottom: {
          x: 0,
          y: 1
        },
        left: {
          x: -1,
          y: 0
        },
        "top-left": {
          x: -1,
          y: -1
        },
        "top-right": {
          x: 1,
          y: -1
        },
        "bottom-right": {
          x: 1,
          y: 1
        },
        "bottom-left": {
          x: -1,
          y: 1
        }
      }, bg_ = Object.keys(S1c), k1c = {
        grip: {
          kVAEAm: "glass-10l6tqk",
          kY2c9j: "glass-1vjfegm",
          kFalU9: "glass-5ve5x3",
          k5JduY: "glass-1s928wv",
          kwXMNM: "glass-1j6awrg",
          ks3ayO: "glass-yhc2n1",
          kRicXK: "glass-1ywzrc5",
          kPNhGg: "glass-14v00bo",
          kGK3vK: "glass-177bam",
          kAcZsS: "glass-10qn0w8",
          $$css: !0
        },
        top: {
          k87sOh: "glass-1fur4o1",
          kbCHJM: "glass-u96u03",
          kCIrl2: "glass-3m8u43",
          kZKoxP: "glass-170jfvy",
          kkrTdU: "glass-1e5i8e3",
          kH8cDV: "glass-17cx49",
          kLxBhq: "glass-nbfe2x",
          k8Iv0R: "glass-1xrz1ek",
          k4zj60: "glass-3cntg4",
          $$css: !0
        },
        bottom: {
          krVfgx: "glass-qd3l62",
          kbCHJM: "glass-u96u03",
          kCIrl2: "glass-3m8u43",
          kZKoxP: "glass-170jfvy",
          kkrTdU: "glass-1e5i8e3",
          kH8cDV: "glass-17cx49",
          kLxBhq: "glass-nbfe2x",
          k3foIR: "glass-1m1drc7",
          k4zj60: "glass-3cntg4",
          $$css: !0
        },
        left: {
          kbCHJM: "glass-1ypnk07",
          k87sOh: "glass-13vifvy",
          krVfgx: "glass-1ey2m1c",
          kzqmXN: "glass-1fsd2vl",
          kkrTdU: "glass-7eptgl",
          k3foIR: "glass-1m1drc7",
          k8Iv0R: "glass-1xrz1ek",
          kLxBhq: "glass-nbfe2x",
          kkgrvl: "glass-13694x8",
          $$css: !0
        },
        right: {
          kCIrl2: "glass-n24pvi",
          k87sOh: "glass-13vifvy",
          krVfgx: "glass-1ey2m1c",
          kzqmXN: "glass-1fsd2vl",
          kkrTdU: "glass-7eptgl",
          k3foIR: "glass-1m1drc7",
          k8Iv0R: "glass-1xrz1ek",
          kH8cDV: "glass-17cx49",
          kkgrvl: "glass-13694x8",
          $$css: !0
        },
        "top-left": {
          k87sOh: "glass-1fur4o1",
          kbCHJM: "glass-1ypnk07",
          kzqmXN: "glass-1fsd2vl",
          kZKoxP: "glass-170jfvy",
          kkrTdU: "glass-16djdpl",
          kLxBhq: "glass-nbfe2x",
          k8Iv0R: "glass-1xrz1ek",
          kkgrvl: "glass-1p6hnwz",
          k4zj60: "glass-lhiwpz",
          $$css: !0
        },
        "top-right": {
          k87sOh: "glass-1fur4o1",
          kCIrl2: "glass-n24pvi",
          kzqmXN: "glass-1fsd2vl",
          kZKoxP: "glass-170jfvy",
          kkrTdU: "glass-1yl03ai",
          kH8cDV: "glass-17cx49",
          k8Iv0R: "glass-1xrz1ek",
          kkgrvl: "glass-1p6hnwz",
          k4zj60: "glass-lhiwpz",
          $$css: !0
        },
        "bottom-right": {
          krVfgx: "glass-qd3l62",
          kCIrl2: "glass-n24pvi",
          kzqmXN: "glass-1fsd2vl",
          kZKoxP: "glass-170jfvy",
          kkrTdU: "glass-16djdpl",
          kH8cDV: "glass-17cx49",
          k3foIR: "glass-1m1drc7",
          kkgrvl: "glass-1p6hnwz",
          k4zj60: "glass-lhiwpz",
          $$css: !0
        },
        "bottom-left": {
          krVfgx: "glass-qd3l62",
          kbCHJM: "glass-1ypnk07",
          kzqmXN: "glass-1fsd2vl",
          kZKoxP: "glass-170jfvy",
          kkrTdU: "glass-1yl03ai",
          kLxBhq: "glass-nbfe2x",
          k3foIR: "glass-1m1drc7",
          kkgrvl: "glass-1p6hnwz",
          k4zj60: "glass-lhiwpz",
          $$css: !0
        }
      };
    }
  });
function Sg_(t) {
  return `Mozilla/5.0 (${t}; CPU ${t === "iPhone" ? "iPhone OS" : "OS"} ${E1c} like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/${I1c} Mobile/15E148 Safari/604.1`;
}
function kg_(t) {
  return `Mozilla/5.0 (Linux; Android 16; ${t}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${T1c}.0.0.0 Mobile Safari/537.36`;
}
function d9s(t) {
  return A1c.find(e => e.id === t);
}
function w1c(t) {
  return t.width > t.height;
}
function wg_(t) {
  const e = d9s(t);
  return e !== void 0 && w1c(e);
}
function h9s({
  value: t,
  current: e
}) {
  return t === void 0 || !Number.isFinite(t) ? e : R1(Math.round(t), xg_, Ag_);
}
function Cg_(t) {
  return !wg_(t.deviceId);
}
function C1c(t) {
  return t.deviceId === r9n;
}
function UjC(t) {
  const e = P1c,
    n = {
      ...t,
      width: h9s({
        value: t.width,
        current: e.width
      }),
      height: h9s({
        value: t.height,
        current: e.height
      }),
      zoom: t.zoom === "fit" || R1c.includes(t.zoom) ? t.zoom : "fit"
    };
  return Tg_(n, {
    kind: "selectDevice",
    deviceId: t.deviceId
  });
}
function Tg_(t, e) {
  switch (e.kind) {
    case "selectDevice":
      {
        const n = d9s(e.deviceId);
        if (!n) return {
          ...t,
          deviceId: r9n
        };
        const i = !w1c(n) && w1c(t) !== wg_(t.deviceId);
        return {
          ...t,
          deviceId: n.id,
          width: i ? n.height : n.width,
          height: i ? n.width : n.height
        };
      }
    case "setSize":
      return C1c(t) ? {
        ...t,
        width: h9s({
          value: e.width,
          current: t.width
        }),
        height: h9s({
          value: e.height,
          current: t.height
        })
      } : t;
    case "rotate":
      return Cg_(t) ? {
        ...t,
        width: t.height,
        height: t.width
      } : t;
    case "setZoom":
      return {
        ...t,
        zoom: e.zoom
      };
  }
}
function jjC(t, e, {
  zoomFactor: n
}) {
  if (t.zoom !== "fit") return t.zoom;
  if (e.width <= 0 || e.height <= 0) return 1;
  const i = Math.min((e.width - M1c) / t.width, (e.height - M1c) / t.height, Pg_ / n);
  return Math.max(Rg_, Math.floor(i * 100 + 1e-9) / 100);
}
function $jC(t, e, {
  scale: n,
  inset: i
}) {
  return {
    width: Math.min(Math.round(t.width * n), Math.max(0, e.width - 2 * i)),
    height: Math.min(Math.round(t.height * n), Math.max(0, e.height - 2 * i))
  };
}
function HjC(t, {
  scale: e,
  zoomFactor: n
}) {
  const {
    deviceScaleFactor: i,
    mobile: r,
    userAgent: s
  } = d9s(t.deviceId) ?? Mg_;
  return {
    width: t.width,
    height: t.height,
    deviceScaleFactor: i,
    mobile: r,
    userAgent: s,
    scale: e * n
  };
}
var r9n,
  T1c,
  E1c,
  I1c,
  p9s,
  Eg_,
  x1c,
  Ig_,
  A1c,
  R1c,
  xg_,
  Ag_,
  P1c,
  M1c,
  Rg_,
  Pg_,
  Mg_,
  XUi = L({
    "browser-responsive-design-mode.js"() {
      "use strict";

      E(), aF(), r9n = "responsive", T1c = globalThis.navigator?.userAgent.match(/Chrome\/(\d+)/)?.[1] ?? "124", E1c = "26_0", I1c = E1c.replace("_", "."), p9s = Sg_("iPhone"), Eg_ = Sg_("iPad"), x1c = `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/${I1c} Safari/605.1.15`, Ig_ = `Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${T1c}.0.0.0 Mobile Safari/537.36`, A1c = [{
        id: "iphone-16e",
        label: "iPhone 16e",
        width: 390,
        height: 844,
        deviceScaleFactor: 3,
        mobile: !0,
        userAgent: p9s
      }, {
        id: "iphone-17",
        label: "iPhone 17",
        width: 402,
        height: 874,
        deviceScaleFactor: 3,
        mobile: !0,
        userAgent: p9s
      }, {
        id: "iphone-17-pro-max",
        label: "iPhone 17 Pro Max",
        width: 440,
        height: 956,
        deviceScaleFactor: 3,
        mobile: !0,
        userAgent: p9s
      }, {
        id: "pixel-10",
        label: "Pixel 10",
        width: 412,
        height: 923,
        deviceScaleFactor: 2.625,
        mobile: !0,
        userAgent: kg_("Pixel 10")
      }, {
        id: "galaxy-s25-ultra",
        label: "Galaxy S25 Ultra",
        width: 384,
        height: 832,
        deviceScaleFactor: 2.8125,
        mobile: !0,
        userAgent: kg_("SM-S938B")
      }, {
        id: "ipad-mini",
        label: "iPad mini",
        width: 744,
        height: 1133,
        deviceScaleFactor: 2,
        mobile: !0,
        userAgent: Eg_
      }, {
        id: "ipad-air-11",
        label: 'iPad Air 11"',
        width: 820,
        height: 1180,
        deviceScaleFactor: 2,
        mobile: !0,
        userAgent: x1c
      }, {
        id: "ipad-pro-13",
        label: 'iPad Pro 13"',
        width: 1032,
        height: 1376,
        deviceScaleFactor: 2,
        mobile: !0,
        userAgent: x1c
      }, {
        id: "laptop",
        label: "Laptop",
        width: 1366,
        height: 768,
        deviceScaleFactor: 0,
        mobile: !1
      }, {
        id: "desktop",
        label: "Desktop",
        width: 1920,
        height: 1080,
        deviceScaleFactor: 0,
        mobile: !1
      }], R1c = [.5, .75, 1, 1.25, 1.5], xg_ = 50, Ag_ = 9999, P1c = {
        deviceId: r9n,
        width: 412,
        height: 915,
        zoom: "fit"
      }, M1c = 24, Rg_ = .1, Pg_ = 10, Mg_ = {
        deviceScaleFactor: 2,
        mobile: !0,
        userAgent: Ig_
      };
    }
  });
import { c as WjC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as GjC } from "./react-runtime/react/esm-jsx-runtime-production.js";