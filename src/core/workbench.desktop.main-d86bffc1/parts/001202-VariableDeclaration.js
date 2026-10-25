var wnu,
  h3i,
  p3i,
  Cnu,
  Tnu,
  Enu,
  Inu,
  V2s,
  xnu = W({
    "StepGroupSummaryView.js"() {
      "use strict";

      I(), Ac(), yN(), M2s(), U2s(), lnu(), M_e(), fnu(), xX(), Ezf(), yh(), P_e(), RM(), wnu = {
        base: {
          $$css: !0
        }
      }, h3i = {
        base: {
          kMwMTN: "ui-1heor9g",
          $$css: !0
        },
        collapsibleHeaderInset: {
          kZCmMZ: "ui-1arelyf",
          kwRFfy: "ui-6926ek",
          $$css: !0
        },
        loading: {
          kMwMTN: "ui-1heor9g",
          kvCCvv: "ui-2hkbg",
          kCBiRr: "ui-1dn2el2",
          $$css: !0
        }
      }, p3i = {
        base: {
          kLKAdn: "ui-9ugnww",
          kkrTdU: "ui-1ypdohk",
          $$css: !0
        },
        scrollable: {
          kMwMTN: "ui-1heor9g",
          $$css: !0
        },
        scrollableViewportMask: {
          kX1K2I: "ui-1kr6vls",
          kAExgp: "ui-u29vvf",
          $$css: !0
        }
      }, Cnu = {
        base: {
          kMwMTN: "ui-1heor9g",
          $$css: !0
        }
      }, Tnu = {
        base: {
          k1xSpc: "ui-3nfvp2",
          kOIVth: "ui-11twubx",
          koQZXg: "ui-v5sl7z",
          kcqcaj: "ui-ss6m8b",
          $$css: !0
        }
      }, Enu = {
        base: {
          kMwMTN: "ui-t1zr94",
          $$css: !0
        }
      }, Inu = {
        base: {
          kMwMTN: "ui-r243le",
          $$css: !0
        }
      }, V2s = 144;
    }
  });
import { jsxs as Bzf, jsx as m3i } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useMemo as Uzf, useRef as $zf } from "./react-runtime/react/esm-index-production.js";
function Anu({
  steps: e,
  loading: t = !1,
  showSimulatedThinking: n = !1,
  simulatedThinkingMessage: i,
  simulatedThinkingDetails: r,
  showLoadingPreview: s,
  showFileChangeStats: o = !0,
  options: a,
  stepGap: c = 6,
  renderStep: l
}) {
  const {
    conversationDensity: u
  } = HE();
  let p = Uzf(() => ujf(e, a), [e, a]);
  const g = $zf(p);
  p.length > 0 ? g.current = p : t && g.current.length > 0 && (p = g.current);
  const f = p.length - 1,
    v = p[f],
    b = v?.type === "group" || v?.type === "browser-group" || v?.type === "waiting-group",
    y = n && b,
    w = n && !b;
  return Bzf("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: c,
      "--step-gap": `${c}px`,
      "--ui-collapsible-content-gap": `${c}px`,
      "--conversation-font-size": "var(--conversation-tool-font-size)",
      "--card-border-color": "var(--cursor-stroke-secondary)",
      "--conversation-surface-border-radius": "var(--cursor-radius-xl)"
    },
    children: [p.map((E, x) => {
      if (E.type === "group" || E.type === "browser-group" || E.type === "waiting-group") {
        const M = t && x === f;
        return m3i(Nzf, {
          group: E.group,
          loading: M,
          showFileChangeStats: o,
          showSimulatedThinking: y && x === f,
          simulatedThinkingMessage: i,
          simulatedThinkingDetails: r,
          showLoadingPreview: s,
          renderStep: l
        }, `group-${E.startIndex}`);
      }
      const A = E;
      return m3i("div", {
        style: {
          paddingInline: cnu(A.step, u)
        },
        children: l(A.step, A.stepIndex)
      }, `step-${A.stepIndex}`);
    }), w && m3i("div", {
      style: {
        paddingInline: Gyt
      },
      children: m3i(R2s, {
        message: i,
        details: r
      })
    })]
  });
}
var Rnu = W({
  "GroupedSteps.js"() {
    "use strict";

    I(), yN(), M2s(), xnu(), Byt(), lnu();
  }
});
function Hzf(e) {
  if (e) return e.startsWith("data:") ? e : `data:image/png;base64,${e}`;
}
var Wzf = W({
  "generate-image-display.js"() {
    "use strict";

    I();
  }
});
function Mnu(e) {
  if (!e) return !1;
  const t = e.trim();
  return !(t.length === 0 || !/^\s*ls(\s|$)/i.test(t) || Dnu.test(t) || /\$\(|`/.test(t) || /[><]/.test(t));
}
var Dnu,
  Pnu = W({
    "ls-command-detection.js"() {
      "use strict";

      I(), Dnu = /[|;&]|&&|\|\|/;
    }
  });
import { jsx as jyt, jsxs as q2s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Lnu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Gzf, useRef as jzf, useEffect as Vzf } from "./react-runtime/react/esm-index-production.js";
function qzf(e) {
  const t = Lnu(26),
    {
      winnerLabel: n,
      onSubmit: i,
      onSkip: r
    } = e,
    [s, o] = Gzf(""),
    a = jzf(null);
  let c, l;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = () => {
    const D = requestAnimationFrame(() => a.current?.focus());
    return () => cancelAnimationFrame(D);
  }, l = [], t[0] = c, t[1] = l) : (c = t[0], l = t[1]), Vzf(c, l);
  let u;
  t[2] !== i || t[3] !== s ? (u = () => i(s.trim()), t[2] = i, t[3] = s, t[4] = u) : u = t[4];
  const h = u;
  let p;
  t[5] !== r || t[6] !== h ? (p = D => {
    D.key === "Enter" && !D.shiftKey ? (D.preventDefault(), h()) : D.key === "Escape" && (D.preventDefault(), r());
  }, t[5] = r, t[6] = h, t[7] = p) : p = t[7];
  const g = p,
    f = `\u2713 ${n} \u2014 what made it better?`;
  let v;
  t[8] !== f ? (v = jyt("span", {
    className: "ui-euugli",
    children: f
  }), t[8] = f, t[9] = v) : v = t[9];
  let b;
  t[10] !== r ? (b = jyt(rp, {
    "aria-label": "Skip comment",
    icon: "close",
    onClick: r,
    size: "sm"
  }), t[10] = r, t[11] = b) : b = t[11];
  let y;
  t[12] !== v || t[13] !== b ? (y = q2s("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-1qughib ui-ehausa ui-1wd3ewq ui-k50ysn",
    children: [v, b]
  }), t[12] = v, t[13] = b, t[14] = y) : y = t[14];
  let w;
  t[15] === Symbol.for("react.memo_cache_sentinel") ? (w = D => o(D.target.value), t[15] = w) : w = t[15];
  let E;
  t[16] !== g || t[17] !== s ? (E = jyt(m_, {
    layout: "textarea",
    size: "md",
    children: jyt(m_.Textarea, {
      ref: a,
      "aria-label": "Comparison comment",
      maxRows: 4,
      minRows: 1,
      onChange: w,
      onKeyDown: g,
      placeholder: "Optional \u2014 tell us why\u2026",
      value: s
    })
  }), t[16] = g, t[17] = s, t[18] = E) : E = t[18];
  let x;
  t[19] === Symbol.for("react.memo_cache_sentinel") ? (x = jyt("span", {
    className: "ui-4b2ntj ui-y5h43f ui-37zpob",
    children: "Enter to send \xB7 Esc to skip"
  }), t[19] = x) : x = t[19];
  let A;
  t[20] !== h ? (A = q2s("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-1qughib ui-ehausa",
    children: [x, jyt(Sr, {
      onClick: h,
      size: "sm",
      variant: "primary",
      children: "Send"
    })]
  }), t[20] = h, t[21] = A) : A = t[21];
  let M;
  return t[22] !== E || t[23] !== A || t[24] !== y ? (M = q2s("div", {
    className: "ui-78zum5 ui-dt5ytf ui-ehausa ui-9f619 ui-h8yej3 ui-19snzy6 ui-1dp6rp6 ui-jcel0y ui-1aquc0h ui-6pf86u ui-1yruv16",
    "data-response-comparison-comment-editor": !0,
    children: [y, E, A]
  }), t[22] = E, t[23] = A, t[24] = y, t[25] = M) : M = t[25], M;
}
function zzf() {
  const e = Lnu(1);
  let t;
  return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = jyt("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-pkkfsy ui-19snzy6 ui-13ly8rp ui-1xlntvz ui-4b2ntj ui-1qlqyl8 ui-1m7cyho ui-1aquc0h ui-6pf86u ui-1yruv16",
    "data-response-comparison-thanks": !0,
    children: "\u2713 Thanks for the feedback"
  }), e[0] = t) : t = e[0], t;
}
var Kzf = W({
  "ResponseComparisonComment.js"() {
    "use strict";

    I(), Sde(), pF(), pw();
  }
});
import { jsxs as Vyt, jsx as sL, Fragment as Yzf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Xzf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as Zzf, useState as qyt, useRef as tJe, useLayoutEffect as Qzf, useEffect as nJe } from "./react-runtime/react/esm-index-production.js";
function Jzf(e) {
  if (!e.isIntersecting) return !1;
  const t = e.boundingClientRect.height,
    n = e.intersectionRect.height;
  if (t <= 0 || n <= 0) return e.intersectionRatio >= K2s;
  const i = e.rootBounds?.height ?? 0;
  return i > 0 && t > i ? n / i >= Fnu : e.intersectionRatio >= K2s;
}
function g3i(e, t) {
  return e === "parent-first" ? t === "a" ? "parent" : "alternate" : t === "a" ? "alternate" : "parent";
}
function eKf(e, t) {
  return g3i(e, "a") === t ? "a" : "b";
}
function tKf(e, t) {
  return t <= 1 || e < t / 2 ? "a" : "b";
}
function nKf(e) {
  const t = Xzf(143),
    {
      parentResponse: n,
      alternateResponse: i,
      displayOrder: r,
      session: s,
      scrollRoot: o,
      onSelected: a,
      onPresented: c,
      onOutcome: l,
      commentPromptEnabled: u,
      onCommentSubmitted: h,
      onCommentFlowDone: p
    } = e,
    {
      phase: g,
      selected: f
    } = Zzf(s.subscribe, s.getSnapshot, s.getSnapshot),
    [v, b] = qyt("none");
  let y;
  t[0] !== s ? (y = () => s.getViewState().activePosition, t[0] = s, t[1] = y) : y = t[1];
  const [w, E] = qyt(y),
    [x, A] = qyt(),
    M = x?.position === w && x.isVisible,
    [D, L] = qyt(!0),
    [O, F] = qyt(!0),
    [H, B] = qyt(!1),
    [G, j] = qyt("hidden"),
    q = tJe(null),
    z = tJe(null),
    Y = tJe(null),
    Z = tJe(void 0),
    X = tJe(!1),
    K = tJe(void 0),
    Q = tJe(void 0),
    te = tJe(!1),
    ee = pu(c),
    ne = pu(l);
  let oe, ce;
  t[2] !== r || t[3] !== f || t[4] !== s ? (oe = () => {
    const wr = Y.current;
    if (wr === null) return;
    const gs = s.getViewState(),
      Er = f === void 0 ? gs.activePosition : eKf(r, f);
    wr.scrollLeft = Er === "b" ? wr.scrollWidth - wr.clientWidth : 0, s.updateViewState({
      activePosition: Er
    }), E(Er);
  }, ce = [r, f, s], t[2] = r, t[3] = f, t[4] = s, t[5] = oe, t[6] = ce) : (oe = t[5], ce = t[6]), Qzf(oe, ce);
  let le, ue;
  t[7] !== w || t[8] !== o ? (le = () => {
    const wr = w === "a" ? q.current : z.current;
    if (A({
      position: w,
      isVisible: !1
    }), wr === null) return;
    const gs = (o ?? wr).ownerDocument.defaultView ?? window,
      Er = new gs.IntersectionObserver(so => {
        const ss = so[0];
        A({
          position: w,
          isVisible: ss !== void 0 && Jzf(ss)
        });
      }, {
        root: o ?? null,
        threshold: Bnu
      });
    return Er.observe(wr), () => Er.disconnect();
  }, ue = [w, o], t[7] = w, t[8] = o, t[9] = le, t[10] = ue) : (le = t[9], ue = t[10]), nJe(le, ue);
  let de;
  t[11] !== o?.ownerDocument ? (de = () => {
    const wr = o?.ownerDocument ?? document,
      gs = wr.defaultView ?? window,
      Er = () => {
        L(wr.visibilityState === "visible");
      },
      so = () => {
        F(wr.hasFocus());
      };
    return Er(), so(), wr.addEventListener("visibilitychange", Er), gs.addEventListener("focus", so), gs.addEventListener("blur", so), () => {
      wr.removeEventListener("visibilitychange", Er), gs.removeEventListener("focus", so), gs.removeEventListener("blur", so);
    };
  }, t[11] = o?.ownerDocument, t[12] = de) : de = t[12];
  let pe;
  t[13] !== o ? (pe = [o], t[13] = o, t[14] = pe) : pe = t[14], nJe(de, pe);
  let fe;
  t[15] !== s ? (fe = () => {
    const wr = Q.current;
    if (Q.current = void 0, wr !== void 0) {
      const gs = Math.max(0, wr.ownerWindow.performance.now() - wr.startedAt),
        Er = s.getSnapshot();
      wr.candidate === "parent" ? s.update({
        parentDwellMs: Er.parentDwellMs + gs
      }) : s.update({
        alternateDwellMs: Er.alternateDwellMs + gs
      });
    }
    return s.getSnapshot();
  }, t[15] = s, t[16] = fe) : fe = t[16];
  const me = fe;
  let Ce;
  t[17] !== me ? (Ce = () => {
    const wr = Q.current;
    wr !== void 0 && (me(), Q.current = {
      candidate: wr.candidate,
      startedAt: wr.ownerWindow.performance.now(),
      ownerWindow: wr.ownerWindow
    });
  }, t[17] = me, t[18] = Ce) : Ce = t[18];
  const ye = Ce;
  let ke, Re;
  t[19] !== ne || t[20] !== s ? (ke = () => {
    s.setOutcomeHandler(wr => ne.current?.(wr));
  }, Re = [ne, s], t[19] = ne, t[20] = s, t[21] = ke, t[22] = Re) : (ke = t[21], Re = t[22]), nJe(ke, Re);
  let Ne, Ke;
  t[23] !== me || t[24] !== ye || t[25] !== s ? (Ne = () => (s.setBeforeOutcomeFinalize(ye), () => {
    me(), s.setBeforeOutcomeFinalize(void 0);
  }), Ke = [me, ye, s], t[23] = me, t[24] = ye, t[25] = s, t[26] = Ne, t[27] = Ke) : (Ne = t[26], Ke = t[27]), nJe(Ne, Ke);
  let qe, je;
  t[28] !== M || t[29] !== ee || t[30] !== g ? (qe = () => {
    g === "complete" && M && !te.current && (te.current = !0, ee.current?.());
  }, je = [M, ee, g], t[28] = M, t[29] = ee, t[30] = g, t[31] = qe, t[32] = je) : (qe = t[31], je = t[32]), nJe(qe, je);
  let it;
  t[33] !== w || t[34] !== r || t[35] !== me || t[36] !== D || t[37] !== H || t[38] !== M || t[39] !== O || t[40] !== g || t[41] !== o?.ownerDocument || t[42] !== f ? (it = () => {
    if (me(), g !== "complete" || f !== void 0 || !M || !D || !O || H) return;
    const wr = o?.ownerDocument.defaultView ?? window;
    return Q.current = {
      candidate: g3i(r, w),
      startedAt: wr.performance.now(),
      ownerWindow: wr
    }, () => {
      me();
    };
  }, t[33] = w, t[34] = r, t[35] = me, t[36] = D, t[37] = H, t[38] = M, t[39] = O, t[40] = g, t[41] = o?.ownerDocument, t[42] = f, t[43] = it) : it = t[43];
  let Ge;
  t[44] !== w || t[45] !== r || t[46] !== me || t[47] !== D || t[48] !== H || t[49] !== M || t[50] !== O || t[51] !== g || t[52] !== o || t[53] !== f ? (Ge = [w, r, me, M, D, H, O, g, o, f], t[44] = w, t[45] = r, t[46] = me, t[47] = D, t[48] = H, t[49] = M, t[50] = O, t[51] = g, t[52] = o, t[53] = f, t[54] = Ge) : Ge = t[54], nJe(it, Ge);
  let Xe, Be;
  t[55] !== s ? (Xe = () => {
    const wr = Y.current;
    if (wr === null) return;
    const gs = wr.ownerDocument.defaultView ?? window,
      Er = () => {
        if (X.current) return;
        const ss = wr.scrollWidth - wr.clientWidth,
          ra = tKf(wr.scrollLeft, ss);
        E(ra), s.updateViewState({
          activePosition: ra
        }), ss <= 1 ? b("none") : wr.scrollLeft <= 1 ? b("start") : wr.scrollLeft >= ss - 1 ? b("end") : wr.scrollLeft < ss / 2 ? b("middle-start") : b("middle-end");
      };
    K.current = Er, Er(), wr.addEventListener("scroll", Er, {
      passive: !0
    });
    const so = new gs.ResizeObserver(Er);
    return so.observe(wr), () => {
      wr.removeEventListener("scroll", Er), so.disconnect(), K.current = void 0;
    };
  }, Be = [s], t[55] = s, t[56] = Xe, t[57] = Be) : (Xe = t[56], Be = t[57]), nJe(Xe, Be);
  let dt;
  t[58] === Symbol.for("react.memo_cache_sentinel") ? (dt = wr => {
    const gs = Y.current,
      Er = Z.current;
    wr !== void 0 && Er !== void 0 && wr !== Er.pointerId || (Z.current = void 0, gs !== null && Er?.active && (gs.hasPointerCapture(Er.pointerId) && gs.releasePointerCapture(Er.pointerId), gs.style.scrollSnapType = ""), X.current = !1, B(!1), K.current?.());
  }, t[58] = dt) : dt = t[58];
  const et = dt;
  let Qe, lt;
  t[59] === Symbol.for("react.memo_cache_sentinel") ? (Qe = () => {
    const wr = Y.current;
    if (wr === null) return;
    const gs = wr.ownerDocument.defaultView ?? window,
      Er = ss => {
        et(ss.pointerId);
      },
      so = () => {
        et();
      };
    return gs.addEventListener("pointerup", Er), gs.addEventListener("pointercancel", Er), gs.addEventListener("blur", so), () => {
      gs.removeEventListener("pointerup", Er), gs.removeEventListener("pointercancel", Er), gs.removeEventListener("blur", so), et();
    };
  }, lt = [et], t[59] = Qe, t[60] = lt) : (Qe = t[59], lt = t[60]), nJe(Qe, lt);
  let xe;
  t[61] === Symbol.for("react.memo_cache_sentinel") ? (xe = wr => {
    const gs = Y.current;
    gs === null || Z.current !== void 0 || wr.pointerType !== "mouse" || wr.button !== 0 || wr.target instanceof Element && wr.target.closest(Onu) !== null || (Z.current = {
      pointerId: wr.pointerId,
      startX: wr.clientX,
      startScroll: gs.scrollLeft,
      active: !1
    });
  }, t[61] = xe) : xe = t[61];
  const rt = xe;
  let Ue;
  t[62] === Symbol.for("react.memo_cache_sentinel") ? (Ue = wr => {
    const gs = Y.current,
      Er = Z.current;
    if (gs === null || Er === void 0 || wr.pointerId !== Er.pointerId) return;
    if ((wr.buttons & 1) === 0) {
      et(wr.pointerId);
      return;
    }
    const so = wr.clientX - Er.startX;
    if (!Er.active) {
      if (Math.abs(so) < Nnu) return;
      Er.active = !0, X.current = !0, gs.style.scrollSnapType = "none", gs.setPointerCapture(Er.pointerId), B(!0);
    }
    gs.scrollLeft = Er.startScroll - so;
  }, t[62] = Ue) : Ue = t[62];
  const mt = Ue;
  let at;
  t[63] === Symbol.for("react.memo_cache_sentinel") ? (at = wr => {
    et(wr.pointerId);
  }, t[63] = at) : at = t[63];
  const Je = at;
  let ht;
  t[64] === Symbol.for("react.memo_cache_sentinel") ? (ht = wr => {
    const gs = Y.current;
    gs !== null && gs.scrollTo({
      left: wr === "b" ? gs.scrollWidth : 0,
      behavior: "smooth"
    });
  }, t[64] = ht) : ht = t[64];
  const Ot = ht;
  let Tt;
  t[65] !== u || t[66] !== r || t[67] !== me || t[68] !== a || t[69] !== g || t[70] !== f || t[71] !== s ? (Tt = wr => {
    if (g !== "complete" || f !== void 0) return;
    const gs = me(),
      Er = g3i(r, wr);
    s.update({
      selected: Er
    }), a({
      selectedCandidate: Er,
      parentDwellMs: gs.parentDwellMs,
      alternateDwellMs: gs.alternateDwellMs
    }), s.finalizeOutcome(), u === !0 && j("editing");
  }, t[65] = u, t[66] = r, t[67] = me, t[68] = a, t[69] = g, t[70] = f, t[71] = s, t[72] = Tt) : Tt = t[72];
  const Wt = Tt;
  let Ht;
  t[73] !== p || t[74] !== h ? (Ht = wr => {
    h?.(wr), j("done"), p?.(wr);
  }, t[73] = p, t[74] = h, t[75] = Ht) : Ht = t[75];
  const Pt = Ht;
  let Kt;
  t[76] !== p ? (Kt = () => {
    j("skipped"), p?.(void 0);
  }, t[76] = p, t[77] = Kt) : Kt = t[77];
  const gt = Kt,
    st = v === "start" || v === "middle-start",
    tt = v === "end" || v === "middle-end",
    St = v === "middle-start" || v === "middle-end",
    kt = g === "complete";
  let bt, Bt, Xt, tn, ln, an, pn, In, Nn, Ln, Ni, Hi, Qn, Bn, Ti, cr, _r;
  if (t[78] !== i || t[79] !== u || t[80] !== G || t[81] !== r || t[82] !== v || t[83] !== H || t[84] !== St || t[85] !== n || t[86] !== g || t[87] !== kt || t[88] !== Wt || t[89] !== f || t[90] !== gt || t[91] !== Pt) {
    const wr = ra => {
      const Vo = g3i(r, ra),
        li = Vo === "parent" ? n : i,
        gr = f === Vo,
        es = ra === "a" ? "Response A" : "Response B";
      return Vyt("article", {
        ...{
          0: {
            className: "ui-78zum5 ui-dt5ytf ui-1c4vz4f ui-2lah0s ui-3xmw9a ui-17na0u1 ui-euugli ui-1n6jgo6 ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-1828qc5 ui-f1vpex ui-9f619 ui-1bhewko ui-1hc1fzr ui-19991ni ui-7pq1vu ui-6ekqhr"
          },
          2: {
            className: "ui-78zum5 ui-dt5ytf ui-1c4vz4f ui-2lah0s ui-3xmw9a ui-17na0u1 ui-euugli ui-1n6jgo6 ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-1828qc5 ui-f1vpex ui-9f619 ui-1hc1fzr ui-19991ni ui-7pq1vu ui-6ekqhr ui-83psoy"
          },
          1: {
            className: "ui-78zum5 ui-dt5ytf ui-1c4vz4f ui-2lah0s ui-3xmw9a ui-17na0u1 ui-euugli ui-1n6jgo6 ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-1828qc5 ui-f1vpex ui-9f619 ui-1bhewko ui-19991ni ui-7pq1vu ui-6ekqhr ui-197sbye"
          },
          3: {
            className: "ui-78zum5 ui-dt5ytf ui-1c4vz4f ui-2lah0s ui-3xmw9a ui-17na0u1 ui-euugli ui-1n6jgo6 ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-1828qc5 ui-f1vpex ui-9f619 ui-19991ni ui-7pq1vu ui-6ekqhr ui-83psoy ui-197sbye"
          }
        }[(ra === "b") << 1 | (f !== void 0 && !gr) << 0],
        ref: ra === "a" ? q : z,
        "data-response": ra,
        "data-candidate": Vo,
        "data-selection": f === void 0 ? void 0 : gr ? "selected" : "unselected",
        children: [sL("div", {
          className: "ui-2lah0s ui-1qaq26d ui-4b2ntj ui-y5h43f ui-1bcdmom",
          children: es
        }), sL("div", {
          className: "ui-1iyjqo2 ui-euugli ui-j0a0fe",
          "aria-busy": !kt,
          children: kt ? sL("div", {
            className: "ui-1h2z4wr ui-1aquc0h ui-4ar09x ui-1yruv16",
            children: li
          }) : Vyt("div", {
            className: "ui-78zum5 ui-dt5ytf ui-ehausa ui-f6zju3 ui-cnij5n",
            "aria-hidden": "true",
            children: [sL("span", {
              className: "ui-1lliihq ui-15s3dfl ui-1e1y6u3 ui-7joooj ui-akli9p ui-17xo24v ui-1aquc0h ui-18hd8ej ui-1esw782 ui-a4qsjk ui-h8yej3"
            }), sL("span", {
              className: "ui-1lliihq ui-15s3dfl ui-1e1y6u3 ui-7joooj ui-akli9p ui-17xo24v ui-1aquc0h ui-18hd8ej ui-1esw782 ui-a4qsjk ui-d8l9wo"
            }), sL("span", {
              className: "ui-1lliihq ui-15s3dfl ui-1e1y6u3 ui-7joooj ui-akli9p ui-17xo24v ui-1aquc0h ui-18hd8ej ui-1esw782 ui-a4qsjk ui-h8yej3"
            }), sL("span", {
              className: "ui-1lliihq ui-15s3dfl ui-1e1y6u3 ui-7joooj ui-akli9p ui-17xo24v ui-1aquc0h ui-18hd8ej ui-1esw782 ui-a4qsjk ui-19app5s"
            }), sL("span", {
              className: "ui-1lliihq ui-15s3dfl ui-1e1y6u3 ui-7joooj ui-akli9p ui-17xo24v ui-1aquc0h ui-18hd8ej ui-1esw782 ui-a4qsjk ui-d8l9wo"
            })]
          })
        }), u === !0 && gr && G === "editing" ? sL(qzf, {
          winnerLabel: es,
          onSkip: gt,
          onSubmit: Pt
        }) : sL("button", {
          ...{
            0: {
              className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-pkkfsy ui-jyslct ui-9f619 ui-h8yej3 ui-19snzy6 ui-13ly8rp ui-1xlntvz ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1v8p93f ui-he5wa1 ui-16stqrj ui-1g4hjc ui-1e1y6u3 ui-1tc92z3 ui-mak4db ui-1qd9jm1 ui-1gnnqk1 ui-jb2p0i ui-1qlqyl8 ui-k50ysn ui-15bjb6t ui-1ypdohk ui-tgyt42 ui-1hc1fzr ui-ijokvz ui-1eaenvl ui-7pq1vu ui-6ekqhr ui-1uczgqu ui-1725o6r ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765"
            },
            1: {
              className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-pkkfsy ui-jyslct ui-9f619 ui-h8yej3 ui-19snzy6 ui-13ly8rp ui-1xlntvz ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1e1y6u3 ui-1gnnqk1 ui-jb2p0i ui-1qlqyl8 ui-k50ysn ui-15bjb6t ui-1ypdohk ui-tgyt42 ui-1eaenvl ui-7pq1vu ui-6ekqhr ui-1uczgqu ui-1725o6r ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765 ui-ccbpao ui-oex33d ui-1ih835e ui-1rzsz3d ui-1wd3ewq ui-jbqb8w ui-1hc1fzr ui-1fzehxr"
            }
          }[!!gr << 0],
          type: "button",
          disabled: g !== "complete" || f !== void 0,
          "aria-pressed": gr,
          onClick: () => Wt(ra),
          children: gr ? Vyt(Yzf, {
            children: [sL("span", {
              className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-1pwdyn5 ui-1vatr1o ui-14ju556",
              children: sL(RX, {
                name: "check",
                size: "md"
              })
            }), sL("span", {
              children: "Selected"
            })]
          }) : `${es} is Better`
        }), u === !0 && gr && G === "done" ? sL(zzf, {}) : null]
      });
    };
    Qn = "ui-12h1iku ui-78zum5 ui-dt5ytf ui-ehausa ui-h8yej3 ui-euugli ui-16q0fa0 ui-1aquc0h ui-6pf86u ui-1yruv16", Bn = "Response comparison", Ti = g;
    const gs = kt ? "Responses ready" : "Generating responses";
    t[109] !== gs ? (cr = sL("span", {
      className: "ui-10l6tqk ui-1i1rx1s ui-jm9jq1 ui-1717udv ui-kdpibf ui-b3r6kr ui-zpqnlu ui-uxw1ft ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3",
      role: "status",
      "aria-live": "polite",
      "aria-atomic": "true",
      children: gs
    }), t[109] = gs, t[110] = cr) : cr = t[110];
    let Er;
    t[111] === Symbol.for("react.memo_cache_sentinel") ? (Er = sL("span", {
      className: "ui-1iyjqo2 ui-euugli ui-1wd3ewq ui-11wthnw ui-k50ysn ui-1bcdmom",
      children: "Which response is better?"
    }), t[111] = Er) : Er = t[111];
    let so;
    t[112] === Symbol.for("react.memo_cache_sentinel") ? (so = sL(cy, {
      title: z2s
    }), t[112] = so) : so = t[112], t[113] === Symbol.for("react.memo_cache_sentinel") ? (_r = Vyt("header", {
      className: "ui-78zum5 ui-6s0dn4 ui-pkkfsy ui-f6zju3 ui-cnij5n",
      children: [Er, sL(Zh, {
        content: so,
        children: sL("button", {
          className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-jyslct ui-1ghz6dp ui-1717udv ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-jbqb8w ui-1lbmi28 ui-11wthnw ui-o5v014 ui-1146j2 ui-1uczgqu ui-1725o6r ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765",
          type: "button",
          "aria-label": z2s,
          children: sL("span", {
            className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-1pwdyn5 ui-1vatr1o ui-14ju556",
            children: sL(RX, {
              name: "info",
              size: "md"
            })
          })
        })
      })]
    }), t[113] = _r) : _r = t[113], Ni = "ui-1n2onr6 ui-euugli", Hi = v;
    let ss;
    t[114] === Symbol.for("react.memo_cache_sentinel") ? (ss = {
      0: {
        className: "ui-78zum5 ui-1qjc9v5 ui-ehausa ui-euugli ui-w2csxc ui-1pqk8vl ui-16yixiu ui-1rohswg ui-sal60d ui-1jm3nie ui-1uczgqu ui-eys5cy ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765 ui-fk6m8 ui-jx87ck ui-1yqm8si ui-1uowca5"
      },
      8: {
        className: "ui-78zum5 ui-1qjc9v5 ui-ehausa ui-euugli ui-w2csxc ui-1pqk8vl ui-1rohswg ui-sal60d ui-1uczgqu ui-eys5cy ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765 ui-fk6m8 ui-jx87ck ui-1yqm8si ui-1uowca5 ui-i9pz9s ui-87ps6o ui-exsw6k"
      },
      4: {
        className: "ui-78zum5 ui-1qjc9v5 ui-ehausa ui-euugli ui-w2csxc ui-1pqk8vl ui-16yixiu ui-1rohswg ui-sal60d ui-1jm3nie ui-1uczgqu ui-eys5cy ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765 ui-fk6m8 ui-jx87ck ui-1yqm8si ui-1uowca5 ui-1n37sna ui-1rkj2jo"
      },
      12: {
        className: "ui-78zum5 ui-1qjc9v5 ui-ehausa ui-euugli ui-w2csxc ui-1pqk8vl ui-1rohswg ui-sal60d ui-1uczgqu ui-eys5cy ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765 ui-fk6m8 ui-jx87ck ui-1yqm8si ui-1uowca5 ui-i9pz9s ui-87ps6o ui-exsw6k ui-1n37sna ui-1rkj2jo"
      },
      2: {
        className: "ui-78zum5 ui-1qjc9v5 ui-ehausa ui-euugli ui-w2csxc ui-1pqk8vl ui-16yixiu ui-1rohswg ui-sal60d ui-1jm3nie ui-1uczgqu ui-eys5cy ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765 ui-fk6m8 ui-jx87ck ui-1yqm8si ui-1uowca5 ui-140a68s ui-hgckzc"
      },
      10: {
        className: "ui-78zum5 ui-1qjc9v5 ui-ehausa ui-euugli ui-w2csxc ui-1pqk8vl ui-1rohswg ui-sal60d ui-1uczgqu ui-eys5cy ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765 ui-fk6m8 ui-jx87ck ui-1yqm8si ui-1uowca5 ui-i9pz9s ui-87ps6o ui-exsw6k ui-140a68s ui-hgckzc"
      },
      6: {
        className: "ui-78zum5 ui-1qjc9v5 ui-ehausa ui-euugli ui-w2csxc ui-1pqk8vl ui-16yixiu ui-1rohswg ui-sal60d ui-1jm3nie ui-1uczgqu ui-eys5cy ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765 ui-fk6m8 ui-jx87ck ui-1yqm8si ui-1uowca5 ui-140a68s ui-hgckzc"
      },
      14: {
        className: "ui-78zum5 ui-1qjc9v5 ui-ehausa ui-euugli ui-w2csxc ui-1pqk8vl ui-1rohswg ui-sal60d ui-1uczgqu ui-eys5cy ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765 ui-fk6m8 ui-jx87ck ui-1yqm8si ui-1uowca5 ui-i9pz9s ui-87ps6o ui-exsw6k ui-140a68s ui-hgckzc"
      },
      1: {
        className: "ui-78zum5 ui-1qjc9v5 ui-ehausa ui-euugli ui-w2csxc ui-1pqk8vl ui-16yixiu ui-1rohswg ui-sal60d ui-1jm3nie ui-1uczgqu ui-eys5cy ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765 ui-fk6m8 ui-jx87ck ui-1yqm8si ui-1uowca5 ui-1oft26f ui-ckjli3"
      },
      9: {
        className: "ui-78zum5 ui-1qjc9v5 ui-ehausa ui-euugli ui-w2csxc ui-1pqk8vl ui-1rohswg ui-sal60d ui-1uczgqu ui-eys5cy ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765 ui-fk6m8 ui-jx87ck ui-1yqm8si ui-1uowca5 ui-i9pz9s ui-87ps6o ui-exsw6k ui-1oft26f ui-ckjli3"
      },
      5: {
        className: "ui-78zum5 ui-1qjc9v5 ui-ehausa ui-euugli ui-w2csxc ui-1pqk8vl ui-16yixiu ui-1rohswg ui-sal60d ui-1jm3nie ui-1uczgqu ui-eys5cy ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765 ui-fk6m8 ui-jx87ck ui-1yqm8si ui-1uowca5 ui-1oft26f ui-ckjli3"
      },
      13: {
        className: "ui-78zum5 ui-1qjc9v5 ui-ehausa ui-euugli ui-w2csxc ui-1pqk8vl ui-1rohswg ui-sal60d ui-1uczgqu ui-eys5cy ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765 ui-fk6m8 ui-jx87ck ui-1yqm8si ui-1uowca5 ui-i9pz9s ui-87ps6o ui-exsw6k ui-1oft26f ui-ckjli3"
      },
      3: {
        className: "ui-78zum5 ui-1qjc9v5 ui-ehausa ui-euugli ui-w2csxc ui-1pqk8vl ui-16yixiu ui-1rohswg ui-sal60d ui-1jm3nie ui-1uczgqu ui-eys5cy ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765 ui-fk6m8 ui-jx87ck ui-1yqm8si ui-1uowca5 ui-1oft26f ui-ckjli3"
      },
      11: {
        className: "ui-78zum5 ui-1qjc9v5 ui-ehausa ui-euugli ui-w2csxc ui-1pqk8vl ui-1rohswg ui-sal60d ui-1uczgqu ui-eys5cy ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765 ui-fk6m8 ui-jx87ck ui-1yqm8si ui-1uowca5 ui-i9pz9s ui-87ps6o ui-exsw6k ui-1oft26f ui-ckjli3"
      },
      7: {
        className: "ui-78zum5 ui-1qjc9v5 ui-ehausa ui-euugli ui-w2csxc ui-1pqk8vl ui-16yixiu ui-1rohswg ui-sal60d ui-1jm3nie ui-1uczgqu ui-eys5cy ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765 ui-fk6m8 ui-jx87ck ui-1yqm8si ui-1uowca5 ui-1oft26f ui-ckjli3"
      },
      15: {
        className: "ui-78zum5 ui-1qjc9v5 ui-ehausa ui-euugli ui-w2csxc ui-1pqk8vl ui-1rohswg ui-sal60d ui-1uczgqu ui-eys5cy ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765 ui-fk6m8 ui-jx87ck ui-1yqm8si ui-1uowca5 ui-i9pz9s ui-87ps6o ui-exsw6k ui-1oft26f ui-ckjli3"
      }
    }, t[114] = ss) : ss = t[114], bt = ss[!!H << 3 | (v === "start") << 2 | (v === "end") << 1 | !!St << 0], Bt = Y, Xt = "Response comparison carousel", tn = H ? "true" : void 0, ln = Je, an = rt, pn = mt, In = Je, Nn = wr("a"), Ln = wr("b"), t[78] = i, t[79] = u, t[80] = G, t[81] = r, t[82] = v, t[83] = H, t[84] = St, t[85] = n, t[86] = g, t[87] = kt, t[88] = Wt, t[89] = f, t[90] = gt, t[91] = Pt, t[92] = bt, t[93] = Bt, t[94] = Xt, t[95] = tn, t[96] = ln, t[97] = an, t[98] = pn, t[99] = In, t[100] = Nn, t[101] = Ln, t[102] = Ni, t[103] = Hi, t[104] = Qn, t[105] = Bn, t[106] = Ti, t[107] = cr, t[108] = _r;
  } else bt = t[92], Bt = t[93], Xt = t[94], tn = t[95], ln = t[96], an = t[97], pn = t[98], In = t[99], Nn = t[100], Ln = t[101], Ni = t[102], Hi = t[103], Qn = t[104], Bn = t[105], Ti = t[106], cr = t[107], _r = t[108];
  let Qr;
  t[115] !== bt || t[116] !== Bt || t[117] !== Xt || t[118] !== tn || t[119] !== ln || t[120] !== an || t[121] !== pn || t[122] !== In || t[123] !== Nn || t[124] !== Ln ? (Qr = Vyt("section", {
    ...bt,
    ref: Bt,
    "aria-label": Xt,
    "data-dragging": tn,
    onPointerCancel: ln,
    onPointerDown: an,
    onPointerMove: pn,
    onPointerUp: In,
    children: [Nn, Ln]
  }), t[115] = bt, t[116] = Bt, t[117] = Xt, t[118] = tn, t[119] = ln, t[120] = an, t[121] = pn, t[122] = In, t[123] = Nn, t[124] = Ln, t[125] = Qr) : Qr = t[125];
  let Dr;
  t[126] !== tt ? (Dr = tt ? sL("button", {
    className: "ui-10l6tqk ui-wa60dl ui-1vjfegm ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-jyslct ui-jst10v ui-170hpbr ui-1ghz6dp ui-1717udv ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-ccbpao ui-fegzhi ui-oex33d ui-168fb5i ui-1ih835e ui-4anaxw ui-1rzsz3d ui-1cyceph ui-1i4c3av ui-f1vpex ui-7pqlpz ui-9f619 ui-1wd3ewq ui-xs50az ui-11wthnw ui-o5v014 ui-1hc1fzr ui-1ypdohk ui-1cb1t30 ui-1uczgqu ui-1725o6r ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765 ui-134kyd4",
    type: "button",
    "aria-label": "View Response A",
    onClick: () => Ot("a"),
    children: sL("span", {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-1pwdyn5 ui-1vatr1o ui-14ju556 ui-19jd1h0",
      children: sL(RX, {
        name: "chevron-right",
        size: "md"
      })
    })
  }) : null, t[126] = tt, t[127] = Dr) : Dr = t[127];
  let si;
  t[128] !== st ? (si = st ? sL("button", {
    className: "ui-10l6tqk ui-wa60dl ui-1vjfegm ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-jyslct ui-jst10v ui-170hpbr ui-1ghz6dp ui-1717udv ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-ccbpao ui-fegzhi ui-oex33d ui-168fb5i ui-1ih835e ui-4anaxw ui-1rzsz3d ui-1cyceph ui-1i4c3av ui-f1vpex ui-7pqlpz ui-9f619 ui-1wd3ewq ui-xs50az ui-11wthnw ui-o5v014 ui-1hc1fzr ui-1ypdohk ui-1cb1t30 ui-1uczgqu ui-1725o6r ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765 ui-1qo02jc",
    type: "button",
    "aria-label": "View Response B",
    onClick: () => Ot("b"),
    children: sL("span", {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-1pwdyn5 ui-1vatr1o ui-14ju556",
      children: sL(RX, {
        name: "chevron-right",
        size: "md"
      })
    })
  }) : null, t[128] = st, t[129] = si) : si = t[129];
  let Pr;
  t[130] !== Ni || t[131] !== Hi || t[132] !== Qr || t[133] !== Dr || t[134] !== si ? (Pr = Vyt("div", {
    className: Ni,
    "data-overflow": Hi,
    children: [Qr, Dr, si]
  }), t[130] = Ni, t[131] = Hi, t[132] = Qr, t[133] = Dr, t[134] = si, t[135] = Pr) : Pr = t[135];
  let Tr;
  return t[136] !== Qn || t[137] !== Bn || t[138] !== Ti || t[139] !== cr || t[140] !== _r || t[141] !== Pr ? (Tr = Vyt("section", {
    className: Qn,
    "aria-label": Bn,
    "data-phase": Ti,
    children: [cr, _r, Pr]
  }), t[136] = Qn, t[137] = Bn, t[138] = Ti, t[139] = cr, t[140] = _r, t[141] = Pr, t[142] = Tr) : Tr = t[142], Tr;
}
var Nnu,
  Onu,
  z2s,
  K2s,
  Fnu,
  Bnu,
  iKf = W({
    "ResponseComparison.js"() {
      "use strict";

      I(), lX(), Kzf(), lyt(), C2(), Nnu = 6, Onu = 'a, button, input, select, textarea, [role="button"]', z2s = "The alternate response is not billed", K2s = .5, Fnu = .25, Bnu = [0, .25, .5, .75, 1];
    }
  });
import { c as rKf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Unu, useLayoutEffect as sKf } from "./react-runtime/react/esm-index-production.js";
function f3i(e) {
  const t = rKf(7),
    n = e?.enabled ?? !0,
    [i, r] = Unu(null),
    [s, o] = Unu(0);
  let a;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = p => {
    r(p);
  }, t[0] = a) : a = t[0];
  const c = a;
  let l, u;
  t[1] !== n || t[2] !== i ? (l = () => {
    if (!n || !i) return;
    const p = f => {
      o(v => v === f ? v : f);
    };
    o(f => {
      const v = i.offsetWidth;
      return f === v ? f : v;
    });
    const g = new ResizeObserver(() => {
      p(i.offsetWidth);
    });
    return g.observe(i), () => {
      g.disconnect();
    };
  }, u = [n, i], t[1] = n, t[2] = i, t[3] = l, t[4] = u) : (l = t[3], u = t[4]), sKf(l, u);
  let h;
  return t[5] !== s ? (h = {
    ref: c,
    width: s
  }, t[5] = s, t[6] = h) : h = t[6], h;
}