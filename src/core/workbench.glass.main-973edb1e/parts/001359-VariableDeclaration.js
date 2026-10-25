var Yap,
  O8r,
  F8r,
  Xap,
  Qap,
  Zap,
  Jap,
  ATa,
  elp = L({
    "StepGroupSummaryView.js"() {
      "use strict";

      E(), Za(), yO(), pTa(), kTa(), Oap(), w2e(), ETa(), zz(), Gap(), Zu(), pwe(), y2(), Yap = {
        base: {
          $$css: !0
        }
      }, O8r = {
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
      }, F8r = {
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
      }, Xap = {
        base: {
          kMwMTN: "ui-1heor9g",
          $$css: !0
        }
      }, Qap = {
        base: {
          k1xSpc: "ui-3nfvp2",
          kOIVth: "ui-11twubx",
          koQZXg: "ui-v5sl7z",
          kcqcaj: "ui-ss6m8b",
          $$css: !0
        }
      }, Zap = {
        base: {
          kMwMTN: "ui-t1zr94",
          $$css: !0
        }
      }, Jap = {
        base: {
          kMwMTN: "ui-r243le",
          $$css: !0
        }
      }, ATa = 144;
    }
  });
import { jsxs as NuS, jsx as B8r } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useMemo as LuS, useRef as OuS } from "./react-runtime/react/esm-index-production.js";
function RTa({
  steps: t,
  loading: e = !1,
  showSimulatedThinking: n = !1,
  simulatedThinkingMessage: i,
  simulatedThinkingDetails: r,
  showLoadingPreview: s,
  showFileChangeStats: o = !0,
  options: a,
  stepGap: l = 6,
  renderStep: c
}) {
  const {
    conversationDensity: u
  } = VI();
  let h = LuS(() => $sp(t, a), [t, a]);
  const p = OuS(h);
  h.length > 0 ? p.current = h : e && p.current.length > 0 && (h = p.current);
  const f = h.length - 1,
    g = h[f],
    _ = g?.type === "group" || g?.type === "browser-group" || g?.type === "waiting-group",
    b = n && _,
    y = n && !_;
  return NuS("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: l,
      "--step-gap": `${l}px`,
      "--ui-collapsible-content-gap": `${l}px`,
      "--conversation-font-size": "var(--conversation-tool-font-size)",
      "--card-border-color": "var(--cursor-stroke-secondary)",
      "--conversation-surface-border-radius": "var(--cursor-radius-xl)"
    },
    children: [h.map((S, k) => {
      if (S.type === "group" || S.type === "browser-group" || S.type === "waiting-group") {
        const T = e && k === f;
        return B8r(PuS, {
          group: S.group,
          loading: T,
          showFileChangeStats: o,
          showSimulatedThinking: b && k === f,
          simulatedThinkingMessage: i,
          simulatedThinkingDetails: r,
          showLoadingPreview: s,
          renderStep: c
        }, `group-${S.startIndex}`);
      }
      const w = S;
      return B8r("div", {
        style: {
          paddingInline: Lap(w.step, u)
        },
        children: c(w.step, w.stepIndex)
      }, `step-${w.stepIndex}`);
    }), y && B8r("div", {
      style: {
        paddingInline: _Ht
      },
      children: B8r(C8r, {
        message: i,
        details: r
      })
    })]
  });
}
var PTa = L({
  "GroupedSteps.js"() {
    "use strict";

    E(), yO(), pTa(), elp(), hHt(), Oap();
  }
});
function FuS(t) {
  return t.prompt?.trim() ?? "";
}
function BuS(t) {
  return {
    imageData: t.imageData?.trim() || void 0,
    filePath: t.filePath?.trim() || void 0
  };
}
function tlp(t) {
  if (t) return t.startsWith("data:") ? t : `data:image/png;base64,${t}`;
}
var nlp = L({
  "generate-image-display.js"() {
    "use strict";

    E();
  }
});
import { jsx as h0n } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ilp } from "./react-runtime/react/esm-compiler-runtime-production.js";
function UuS(t) {
  const e = ilp(2),
    {
      resource: n
    } = t,
    i = n.name || n.uri;
  let r;
  return e[0] !== i ? (r = h0n("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-i07v4r ui-1wd3ewq ui-j8oexa ui-1xijbu4 ui-1kogg8i ui-1j6dyjg ui-1hl2dhg ui-uxw1ft",
    children: h0n("span", {
      children: i
    })
  }), e[0] = i, e[1] = r) : r = e[1], r;
}
function juS(t) {
  const e = ilp(10),
    {
      resources: n,
      loading: i
    } = t,
    r = i === void 0 ? !1 : i,
    {
      onBeforeTranscriptDisclosureChange: s
    } = VI(),
    o = n.length,
    a = r ? "Listing resources" : o === 0 ? "No resources found" : `Listed resources (${o})`,
    l = n.length > 0;
  let c;
  e[0] !== s ? (c = () => s?.(), e[0] = s, e[1] = c) : c = e[1];
  let u;
  e[2] !== n ? (u = n.length > 0 ? h0n("div", {
    className: "ui-78zum5 ui-1a02dak ui-17d4w8g ui-1iorvi4",
    children: n.map($uS)
  }) : h0n("div", {
    className: "ui-4b2ntj ui-c7ga6q ui-hwpfco ui-1bcdmom ui-2b8uid",
    children: "No MCP resources available"
  }), e[2] = n, e[3] = u) : u = e[3];
  let d;
  return e[4] !== a || e[5] !== r || e[6] !== l || e[7] !== c || e[8] !== u ? (d = h0n(ZY, {
    action: a,
    expandable: l,
    loading: r,
    defaultOpen: !1,
    onOpenChange: c,
    children: u
  }), e[4] = a, e[5] = r, e[6] = l, e[7] = c, e[8] = u, e[9] = d) : d = e[9], d;
}
function $uS(t, e) {
  return h0n(UuS, {
    resource: t
  }, t.uri || e);
}
var HuS = L({
  "ListMcpResourcesToolCallBlock.js"() {
    "use strict";

    E(), yO(), pwe();
  }
});
function MTa(t) {
  if (!t) return !1;
  const e = t.trim();
  return !(e.length === 0 || !/^\s*ls(\s|$)/i.test(e) || rlp.test(e) || /\$\(|`/.test(e) || /[><]/.test(e));
}
var rlp,
  slp = L({
    "ls-command-detection.js"() {
      "use strict";

      E(), rlp = /[|;&]|&&|\|\|/;
    }
  });
import { jsx as bHt, jsxs as DTa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as olp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as WuS, useRef as GuS, useEffect as quS } from "./react-runtime/react/esm-index-production.js";
function zuS(t) {
  const e = olp(26),
    {
      winnerLabel: n,
      onSubmit: i,
      onSkip: r
    } = t,
    [s, o] = WuS(""),
    a = GuS(null);
  let l, c;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = () => {
    const I = requestAnimationFrame(() => a.current?.focus());
    return () => cancelAnimationFrame(I);
  }, c = [], e[0] = l, e[1] = c) : (l = e[0], c = e[1]), quS(l, c);
  let u;
  e[2] !== i || e[3] !== s ? (u = () => i(s.trim()), e[2] = i, e[3] = s, e[4] = u) : u = e[4];
  const d = u;
  let h;
  e[5] !== r || e[6] !== d ? (h = I => {
    I.key === "Enter" && !I.shiftKey ? (I.preventDefault(), d()) : I.key === "Escape" && (I.preventDefault(), r());
  }, e[5] = r, e[6] = d, e[7] = h) : h = e[7];
  const p = h,
    f = `\u2713 ${n} \u2014 what made it better?`;
  let g;
  e[8] !== f ? (g = bHt("span", {
    className: "ui-euugli",
    children: f
  }), e[8] = f, e[9] = g) : g = e[9];
  let _;
  e[10] !== r ? (_ = bHt(co, {
    "aria-label": "Skip comment",
    icon: "close",
    onClick: r,
    size: "sm"
  }), e[10] = r, e[11] = _) : _ = e[11];
  let b;
  e[12] !== g || e[13] !== _ ? (b = DTa("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-1qughib ui-ehausa ui-1wd3ewq ui-k50ysn",
    children: [g, _]
  }), e[12] = g, e[13] = _, e[14] = b) : b = e[14];
  let y;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (y = I => o(I.target.value), e[15] = y) : y = e[15];
  let S;
  e[16] !== p || e[17] !== s ? (S = bHt(Fu, {
    layout: "textarea",
    size: "md",
    children: bHt(Fu.Textarea, {
      ref: a,
      "aria-label": "Comparison comment",
      maxRows: 4,
      minRows: 1,
      onChange: y,
      onKeyDown: p,
      placeholder: "Optional \u2014 tell us why\u2026",
      value: s
    })
  }), e[16] = p, e[17] = s, e[18] = S) : S = e[18];
  let k;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (k = bHt("span", {
    className: "ui-4b2ntj ui-y5h43f ui-37zpob",
    children: "Enter to send \xB7 Esc to skip"
  }), e[19] = k) : k = e[19];
  let w;
  e[20] !== d ? (w = DTa("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-1qughib ui-ehausa",
    children: [k, bHt(Fn, {
      onClick: d,
      size: "sm",
      variant: "primary",
      children: "Send"
    })]
  }), e[20] = d, e[21] = w) : w = e[21];
  let T;
  return e[22] !== S || e[23] !== w || e[24] !== b ? (T = DTa("div", {
    className: "ui-78zum5 ui-dt5ytf ui-ehausa ui-9f619 ui-h8yej3 ui-19snzy6 ui-1dp6rp6 ui-jcel0y ui-1aquc0h ui-6pf86u ui-1yruv16",
    "data-response-comparison-comment-editor": !0,
    children: [b, S, w]
  }), e[22] = S, e[23] = w, e[24] = b, e[25] = T) : T = e[25], T;
}
function VuS() {
  const t = olp(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = bHt("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-pkkfsy ui-19snzy6 ui-13ly8rp ui-1xlntvz ui-4b2ntj ui-1qlqyl8 ui-1m7cyho ui-1aquc0h ui-6pf86u ui-1yruv16",
    "data-response-comparison-thanks": !0,
    children: "\u2713 Thanks for the feedback"
  }), t[0] = e) : e = t[0], e;
}
var KuS = L({
  "ResponseComparisonComment.js"() {
    "use strict";

    E(), Uhe(), nL(), Sw();
  }
});
import { jsxs as yHt, jsx as z6, Fragment as YuS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as XuS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as QuS, useState as SHt, useRef as E0t, useLayoutEffect as ZuS, useEffect as I0t } from "./react-runtime/react/esm-index-production.js";
function JuS() {
  let t = {
      parentResponse: "",
      alternateResponse: "",
      phase: "waiting",
      selected: void 0,
      parentDwellMs: 0,
      alternateDwellMs: 0
    },
    e = {
      activePosition: "a"
    };
  const n = new Set();
  let i,
    r,
    s = !1,
    o = !1;
  const a = () => {
    t.phase !== "complete" || !s || i === void 0 || o || (o = !0, i({
      selectedCandidate: t.selected,
      parentDwellMs: t.parentDwellMs,
      alternateDwellMs: t.alternateDwellMs
    }));
  };
  return {
    getSnapshot: () => t,
    subscribe: l => (n.add(l), () => n.delete(l)),
    update: l => {
      t = {
        ...t,
        ...l
      };
      for (const c of n) c();
    },
    getViewState: () => e,
    updateViewState: l => {
      e = {
        ...e,
        ...l
      };
    },
    setOutcomeHandler: l => {
      i = l, a();
    },
    setBeforeOutcomeFinalize: l => {
      r = l;
    },
    finalizeOutcome: () => {
      t.phase !== "complete" || o || (r?.(), s = !0, a());
    }
  };
}
function edS(t) {
  if (!t.isIntersecting) return !1;
  const e = t.boundingClientRect.height,
    n = t.intersectionRect.height;
  if (e <= 0 || n <= 0) return t.intersectionRatio >= LTa;
  const i = t.rootBounds?.height ?? 0;
  return i > 0 && e > i ? n / i >= hlp : t.intersectionRatio >= LTa;
}
function Gvi(t, e) {
  return t === "parent-first" ? e === "a" ? "parent" : "alternate" : e === "a" ? "alternate" : "parent";
}
function alp(t, e) {
  return Gvi(t, "a") === e ? "a" : "b";
}
function llp(t, e) {
  return e <= 1 || t < e / 2 ? "a" : "b";
}
function clp(t) {
  const e = XuS(143),
    {
      parentResponse: n,
      alternateResponse: i,
      displayOrder: r,
      session: s,
      scrollRoot: o,
      onSelected: a,
      onPresented: l,
      onOutcome: c,
      commentPromptEnabled: u,
      onCommentSubmitted: d,
      onCommentFlowDone: h
    } = t,
    {
      phase: p,
      selected: f
    } = QuS(s.subscribe, s.getSnapshot, s.getSnapshot),
    [g, _] = SHt("none");
  let b;
  e[0] !== s ? (b = () => s.getViewState().activePosition, e[0] = s, e[1] = b) : b = e[1];
  const [y, S] = SHt(b),
    [k, w] = SHt(),
    T = k?.position === y && k.isVisible,
    [I, A] = SHt(!0),
    [P, M] = SHt(!0),
    [N, O] = SHt(!1),
    [U, j] = SHt("hidden"),
    $ = E0t(null),
    H = E0t(null),
    W = E0t(null),
    z = E0t(void 0),
    K = E0t(!1),
    G = E0t(void 0),
    Y = E0t(void 0),
    Q = E0t(!1),
    X = jo(l),
    ee = jo(c);
  let te, ie;
  e[2] !== r || e[3] !== f || e[4] !== s ? (te = () => {
    const xn = W.current;
    if (xn === null) return;
    const di = s.getViewState(),
      Vn = f === void 0 ? di.activePosition : alp(r, f);
    xn.scrollLeft = Vn === "b" ? xn.scrollWidth - xn.clientWidth : 0, s.updateViewState({
      activePosition: Vn
    }), S(Vn);
  }, ie = [r, f, s], e[2] = r, e[3] = f, e[4] = s, e[5] = te, e[6] = ie) : (te = e[5], ie = e[6]), ZuS(te, ie);
  let re, se;
  e[7] !== y || e[8] !== o ? (re = () => {
    const xn = y === "a" ? $.current : H.current;
    if (w({
      position: y,
      isVisible: !1
    }), xn === null) return;
    const di = (o ?? xn).ownerDocument.defaultView ?? window,
      Vn = new di.IntersectionObserver(Ti => {
        const hi = Ti[0];
        w({
          position: y,
          isVisible: hi !== void 0 && edS(hi)
        });
      }, {
        root: o ?? null,
        threshold: plp
      });
    return Vn.observe(xn), () => Vn.disconnect();
  }, se = [y, o], e[7] = y, e[8] = o, e[9] = re, e[10] = se) : (re = e[9], se = e[10]), I0t(re, se);
  let oe;
  e[11] !== o?.ownerDocument ? (oe = () => {
    const xn = o?.ownerDocument ?? document,
      di = xn.defaultView ?? window,
      Vn = () => {
        A(xn.visibilityState === "visible");
      },
      Ti = () => {
        M(xn.hasFocus());
      };
    return Vn(), Ti(), xn.addEventListener("visibilitychange", Vn), di.addEventListener("focus", Ti), di.addEventListener("blur", Ti), () => {
      xn.removeEventListener("visibilitychange", Vn), di.removeEventListener("focus", Ti), di.removeEventListener("blur", Ti);
    };
  }, e[11] = o?.ownerDocument, e[12] = oe) : oe = e[12];
  let le;
  e[13] !== o ? (le = [o], e[13] = o, e[14] = le) : le = e[14], I0t(oe, le);
  let ce;
  e[15] !== s ? (ce = () => {
    const xn = Y.current;
    if (Y.current = void 0, xn !== void 0) {
      const di = Math.max(0, xn.ownerWindow.performance.now() - xn.startedAt),
        Vn = s.getSnapshot();
      xn.candidate === "parent" ? s.update({
        parentDwellMs: Vn.parentDwellMs + di
      }) : s.update({
        alternateDwellMs: Vn.alternateDwellMs + di
      });
    }
    return s.getSnapshot();
  }, e[15] = s, e[16] = ce) : ce = e[16];
  const ae = ce;
  let de;
  e[17] !== ae ? (de = () => {
    const xn = Y.current;
    xn !== void 0 && (ae(), Y.current = {
      candidate: xn.candidate,
      startedAt: xn.ownerWindow.performance.now(),
      ownerWindow: xn.ownerWindow
    });
  }, e[17] = ae, e[18] = de) : de = e[18];
  const ue = de;
  let pe, me;
  e[19] !== ee || e[20] !== s ? (pe = () => {
    s.setOutcomeHandler(xn => ee.current?.(xn));
  }, me = [ee, s], e[19] = ee, e[20] = s, e[21] = pe, e[22] = me) : (pe = e[21], me = e[22]), I0t(pe, me);
  let fe, be;
  e[23] !== ae || e[24] !== ue || e[25] !== s ? (fe = () => (s.setBeforeOutcomeFinalize(ue), () => {
    ae(), s.setBeforeOutcomeFinalize(void 0);
  }), be = [ae, ue, s], e[23] = ae, e[24] = ue, e[25] = s, e[26] = fe, e[27] = be) : (fe = e[26], be = e[27]), I0t(fe, be);
  let ge, _e;
  e[28] !== T || e[29] !== X || e[30] !== p ? (ge = () => {
    p === "complete" && T && !Q.current && (Q.current = !0, X.current?.());
  }, _e = [T, X, p], e[28] = T, e[29] = X, e[30] = p, e[31] = ge, e[32] = _e) : (ge = e[31], _e = e[32]), I0t(ge, _e);
  let Ee;
  e[33] !== y || e[34] !== r || e[35] !== ae || e[36] !== I || e[37] !== N || e[38] !== T || e[39] !== P || e[40] !== p || e[41] !== o?.ownerDocument || e[42] !== f ? (Ee = () => {
    if (ae(), p !== "complete" || f !== void 0 || !T || !I || !P || N) return;
    const xn = o?.ownerDocument.defaultView ?? window;
    return Y.current = {
      candidate: Gvi(r, y),
      startedAt: xn.performance.now(),
      ownerWindow: xn
    }, () => {
      ae();
    };
  }, e[33] = y, e[34] = r, e[35] = ae, e[36] = I, e[37] = N, e[38] = T, e[39] = P, e[40] = p, e[41] = o?.ownerDocument, e[42] = f, e[43] = Ee) : Ee = e[43];
  let ye;
  e[44] !== y || e[45] !== r || e[46] !== ae || e[47] !== I || e[48] !== N || e[49] !== T || e[50] !== P || e[51] !== p || e[52] !== o || e[53] !== f ? (ye = [y, r, ae, T, I, N, P, p, o, f], e[44] = y, e[45] = r, e[46] = ae, e[47] = I, e[48] = N, e[49] = T, e[50] = P, e[51] = p, e[52] = o, e[53] = f, e[54] = ye) : ye = e[54], I0t(Ee, ye);
  let Te, Ce;
  e[55] !== s ? (Te = () => {
    const xn = W.current;
    if (xn === null) return;
    const di = xn.ownerDocument.defaultView ?? window,
      Vn = () => {
        if (K.current) return;
        const hi = xn.scrollWidth - xn.clientWidth,
          Ai = llp(xn.scrollLeft, hi);
        S(Ai), s.updateViewState({
          activePosition: Ai
        }), hi <= 1 ? _("none") : xn.scrollLeft <= 1 ? _("start") : xn.scrollLeft >= hi - 1 ? _("end") : xn.scrollLeft < hi / 2 ? _("middle-start") : _("middle-end");
      };
    G.current = Vn, Vn(), xn.addEventListener("scroll", Vn, {
      passive: !0
    });
    const Ti = new di.ResizeObserver(Vn);
    return Ti.observe(xn), () => {
      xn.removeEventListener("scroll", Vn), Ti.disconnect(), G.current = void 0;
    };
  }, Ce = [s], e[55] = s, e[56] = Te, e[57] = Ce) : (Te = e[56], Ce = e[57]), I0t(Te, Ce);
  let De;
  e[58] === Symbol.for("react.memo_cache_sentinel") ? (De = xn => {
    const di = W.current,
      Vn = z.current;
    xn !== void 0 && Vn !== void 0 && xn !== Vn.pointerId || (z.current = void 0, di !== null && Vn?.active && (di.hasPointerCapture(Vn.pointerId) && di.releasePointerCapture(Vn.pointerId), di.style.scrollSnapType = ""), K.current = !1, O(!1), G.current?.());
  }, e[58] = De) : De = e[58];
  const Re = De;
  let Me, Fe;
  e[59] === Symbol.for("react.memo_cache_sentinel") ? (Me = () => {
    const xn = W.current;
    if (xn === null) return;
    const di = xn.ownerDocument.defaultView ?? window,
      Vn = hi => {
        Re(hi.pointerId);
      },
      Ti = () => {
        Re();
      };
    return di.addEventListener("pointerup", Vn), di.addEventListener("pointercancel", Vn), di.addEventListener("blur", Ti), () => {
      di.removeEventListener("pointerup", Vn), di.removeEventListener("pointercancel", Vn), di.removeEventListener("blur", Ti), Re();
    };
  }, Fe = [Re], e[59] = Me, e[60] = Fe) : (Me = e[59], Fe = e[60]), I0t(Me, Fe);
  let we;
  e[61] === Symbol.for("react.memo_cache_sentinel") ? (we = xn => {
    const di = W.current;
    di === null || z.current !== void 0 || xn.pointerType !== "mouse" || xn.button !== 0 || xn.target instanceof Element && xn.target.closest(dlp) !== null || (z.current = {
      pointerId: xn.pointerId,
      startX: xn.clientX,
      startScroll: di.scrollLeft,
      active: !1
    });
  }, e[61] = we) : we = e[61];
  const $e = we;
  let Le;
  e[62] === Symbol.for("react.memo_cache_sentinel") ? (Le = xn => {
    const di = W.current,
      Vn = z.current;
    if (di === null || Vn === void 0 || xn.pointerId !== Vn.pointerId) return;
    if ((xn.buttons & 1) === 0) {
      Re(xn.pointerId);
      return;
    }
    const Ti = xn.clientX - Vn.startX;
    if (!Vn.active) {
      if (Math.abs(Ti) < ulp) return;
      Vn.active = !0, K.current = !0, di.style.scrollSnapType = "none", di.setPointerCapture(Vn.pointerId), O(!0);
    }
    di.scrollLeft = Vn.startScroll - Ti;
  }, e[62] = Le) : Le = e[62];
  const qe = Le;
  let Ue;
  e[63] === Symbol.for("react.memo_cache_sentinel") ? (Ue = xn => {
    Re(xn.pointerId);
  }, e[63] = Ue) : Ue = e[63];
  const Pe = Ue;
  let Oe;
  e[64] === Symbol.for("react.memo_cache_sentinel") ? (Oe = xn => {
    const di = W.current;
    di !== null && di.scrollTo({
      left: xn === "b" ? di.scrollWidth : 0,
      behavior: "smooth"
    });
  }, e[64] = Oe) : Oe = e[64];
  const Je = Oe;
  let it;
  e[65] !== u || e[66] !== r || e[67] !== ae || e[68] !== a || e[69] !== p || e[70] !== f || e[71] !== s ? (it = xn => {
    if (p !== "complete" || f !== void 0) return;
    const di = ae(),
      Vn = Gvi(r, xn);
    s.update({
      selected: Vn
    }), a({
      selectedCandidate: Vn,
      parentDwellMs: di.parentDwellMs,
      alternateDwellMs: di.alternateDwellMs
    }), s.finalizeOutcome(), u === !0 && j("editing");
  }, e[65] = u, e[66] = r, e[67] = ae, e[68] = a, e[69] = p, e[70] = f, e[71] = s, e[72] = it) : it = e[72];
  const rt = it;
  let Ke;
  e[73] !== h || e[74] !== d ? (Ke = xn => {
    d?.(xn), j("done"), h?.(xn);
  }, e[73] = h, e[74] = d, e[75] = Ke) : Ke = e[75];
  const nt = Ke;
  let ze;
  e[76] !== h ? (ze = () => {
    j("skipped"), h?.(void 0);
  }, e[76] = h, e[77] = ze) : ze = e[77];
  const ct = ze,
    ht = g === "start" || g === "middle-start",
    xe = g === "end" || g === "middle-end",
    lt = g === "middle-start" || g === "middle-end",
    He = p === "complete";
  let Ne, tt, ot, gt, pt, mt, bt, It, Et, Tt, Gt, jt, Ft, Wt, nn, tn, gn;
  if (e[78] !== i || e[79] !== u || e[80] !== U || e[81] !== r || e[82] !== g || e[83] !== N || e[84] !== lt || e[85] !== n || e[86] !== p || e[87] !== He || e[88] !== rt || e[89] !== f || e[90] !== ct || e[91] !== nt) {
    const xn = Ai => {
      const Ci = Gvi(r, Ai),
        un = Ci === "parent" ? n : i,
        Ln = f === Ci,
        Jn = Ai === "a" ? "Response A" : "Response B";
      return yHt("article", {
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
        }[(Ai === "b") << 1 | (f !== void 0 && !Ln) << 0],
        ref: Ai === "a" ? $ : H,
        "data-response": Ai,
        "data-candidate": Ci,
        "data-selection": f === void 0 ? void 0 : Ln ? "selected" : "unselected",
        children: [z6("div", {
          className: "ui-2lah0s ui-1qaq26d ui-4b2ntj ui-y5h43f ui-1bcdmom",
          children: Jn
        }), z6("div", {
          className: "ui-1iyjqo2 ui-euugli ui-j0a0fe",
          "aria-busy": !He,
          children: He ? z6("div", {
            className: "ui-1h2z4wr ui-1aquc0h ui-4ar09x ui-1yruv16",
            children: un
          }) : yHt("div", {
            className: "ui-78zum5 ui-dt5ytf ui-ehausa ui-f6zju3 ui-cnij5n",
            "aria-hidden": "true",
            children: [z6("span", {
              className: "ui-1lliihq ui-15s3dfl ui-1e1y6u3 ui-7joooj ui-akli9p ui-17xo24v ui-1aquc0h ui-18hd8ej ui-1esw782 ui-a4qsjk ui-h8yej3"
            }), z6("span", {
              className: "ui-1lliihq ui-15s3dfl ui-1e1y6u3 ui-7joooj ui-akli9p ui-17xo24v ui-1aquc0h ui-18hd8ej ui-1esw782 ui-a4qsjk ui-d8l9wo"
            }), z6("span", {
              className: "ui-1lliihq ui-15s3dfl ui-1e1y6u3 ui-7joooj ui-akli9p ui-17xo24v ui-1aquc0h ui-18hd8ej ui-1esw782 ui-a4qsjk ui-h8yej3"
            }), z6("span", {
              className: "ui-1lliihq ui-15s3dfl ui-1e1y6u3 ui-7joooj ui-akli9p ui-17xo24v ui-1aquc0h ui-18hd8ej ui-1esw782 ui-a4qsjk ui-19app5s"
            }), z6("span", {
              className: "ui-1lliihq ui-15s3dfl ui-1e1y6u3 ui-7joooj ui-akli9p ui-17xo24v ui-1aquc0h ui-18hd8ej ui-1esw782 ui-a4qsjk ui-d8l9wo"
            })]
          })
        }), u === !0 && Ln && U === "editing" ? z6(zuS, {
          winnerLabel: Jn,
          onSkip: ct,
          onSubmit: nt
        }) : z6("button", {
          ...{
            0: {
              className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-pkkfsy ui-jyslct ui-9f619 ui-h8yej3 ui-19snzy6 ui-13ly8rp ui-1xlntvz ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1v8p93f ui-he5wa1 ui-16stqrj ui-1g4hjc ui-1e1y6u3 ui-1tc92z3 ui-mak4db ui-1qd9jm1 ui-1gnnqk1 ui-jb2p0i ui-1qlqyl8 ui-k50ysn ui-15bjb6t ui-1ypdohk ui-tgyt42 ui-1hc1fzr ui-ijokvz ui-1eaenvl ui-7pq1vu ui-6ekqhr ui-1uczgqu ui-1725o6r ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765"
            },
            1: {
              className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-pkkfsy ui-jyslct ui-9f619 ui-h8yej3 ui-19snzy6 ui-13ly8rp ui-1xlntvz ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1e1y6u3 ui-1gnnqk1 ui-jb2p0i ui-1qlqyl8 ui-k50ysn ui-15bjb6t ui-1ypdohk ui-tgyt42 ui-1eaenvl ui-7pq1vu ui-6ekqhr ui-1uczgqu ui-1725o6r ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765 ui-ccbpao ui-oex33d ui-1ih835e ui-1rzsz3d ui-1wd3ewq ui-jbqb8w ui-1hc1fzr ui-1fzehxr"
            }
          }[!!Ln << 0],
          type: "button",
          disabled: p !== "complete" || f !== void 0,
          "aria-pressed": Ln,
          onClick: () => rt(Ai),
          children: Ln ? yHt(YuS, {
            children: [z6("span", {
              className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-1pwdyn5 ui-1vatr1o ui-14ju556",
              children: z6(Ane, {
                name: "check",
                size: "md"
              })
            }), z6("span", {
              children: "Selected"
            })]
          }) : `${Jn} is Better`
        }), u === !0 && Ln && U === "done" ? z6(VuS, {}) : null]
      });
    };
    Ft = "ui-12h1iku ui-78zum5 ui-dt5ytf ui-ehausa ui-h8yej3 ui-euugli ui-16q0fa0 ui-1aquc0h ui-6pf86u ui-1yruv16", Wt = "Response comparison", nn = p;
    const di = He ? "Responses ready" : "Generating responses";
    e[109] !== di ? (tn = z6("span", {
      className: "ui-10l6tqk ui-1i1rx1s ui-jm9jq1 ui-1717udv ui-kdpibf ui-b3r6kr ui-zpqnlu ui-uxw1ft ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3",
      role: "status",
      "aria-live": "polite",
      "aria-atomic": "true",
      children: di
    }), e[109] = di, e[110] = tn) : tn = e[110];
    let Vn;
    e[111] === Symbol.for("react.memo_cache_sentinel") ? (Vn = z6("span", {
      className: "ui-1iyjqo2 ui-euugli ui-1wd3ewq ui-11wthnw ui-k50ysn ui-1bcdmom",
      children: "Which response is better?"
    }), e[111] = Vn) : Vn = e[111];
    let Ti;
    e[112] === Symbol.for("react.memo_cache_sentinel") ? (Ti = z6(to, {
      title: NTa
    }), e[112] = Ti) : Ti = e[112], e[113] === Symbol.for("react.memo_cache_sentinel") ? (gn = yHt("header", {
      className: "ui-78zum5 ui-6s0dn4 ui-pkkfsy ui-f6zju3 ui-cnij5n",
      children: [Vn, z6(Cs, {
        content: Ti,
        children: z6("button", {
          className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-jyslct ui-1ghz6dp ui-1717udv ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-jbqb8w ui-1lbmi28 ui-11wthnw ui-o5v014 ui-1146j2 ui-1uczgqu ui-1725o6r ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765",
          type: "button",
          "aria-label": NTa,
          children: z6("span", {
            className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-1pwdyn5 ui-1vatr1o ui-14ju556",
            children: z6(Ane, {
              name: "info",
              size: "md"
            })
          })
        })
      })]
    }), e[113] = gn) : gn = e[113], Gt = "ui-1n2onr6 ui-euugli", jt = g;
    let hi;
    e[114] === Symbol.for("react.memo_cache_sentinel") ? (hi = {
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
    }, e[114] = hi) : hi = e[114], Ne = hi[!!N << 3 | (g === "start") << 2 | (g === "end") << 1 | !!lt << 0], tt = W, ot = "Response comparison carousel", gt = N ? "true" : void 0, pt = Pe, mt = $e, bt = qe, It = Pe, Et = xn("a"), Tt = xn("b"), e[78] = i, e[79] = u, e[80] = U, e[81] = r, e[82] = g, e[83] = N, e[84] = lt, e[85] = n, e[86] = p, e[87] = He, e[88] = rt, e[89] = f, e[90] = ct, e[91] = nt, e[92] = Ne, e[93] = tt, e[94] = ot, e[95] = gt, e[96] = pt, e[97] = mt, e[98] = bt, e[99] = It, e[100] = Et, e[101] = Tt, e[102] = Gt, e[103] = jt, e[104] = Ft, e[105] = Wt, e[106] = nn, e[107] = tn, e[108] = gn;
  } else Ne = e[92], tt = e[93], ot = e[94], gt = e[95], pt = e[96], mt = e[97], bt = e[98], It = e[99], Et = e[100], Tt = e[101], Gt = e[102], jt = e[103], Ft = e[104], Wt = e[105], nn = e[106], tn = e[107], gn = e[108];
  let Tn;
  e[115] !== Ne || e[116] !== tt || e[117] !== ot || e[118] !== gt || e[119] !== pt || e[120] !== mt || e[121] !== bt || e[122] !== It || e[123] !== Et || e[124] !== Tt ? (Tn = yHt("section", {
    ...Ne,
    ref: tt,
    "aria-label": ot,
    "data-dragging": gt,
    onPointerCancel: pt,
    onPointerDown: mt,
    onPointerMove: bt,
    onPointerUp: It,
    children: [Et, Tt]
  }), e[115] = Ne, e[116] = tt, e[117] = ot, e[118] = gt, e[119] = pt, e[120] = mt, e[121] = bt, e[122] = It, e[123] = Et, e[124] = Tt, e[125] = Tn) : Tn = e[125];
  let In;
  e[126] !== xe ? (In = xe ? z6("button", {
    className: "ui-10l6tqk ui-wa60dl ui-1vjfegm ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-jyslct ui-jst10v ui-170hpbr ui-1ghz6dp ui-1717udv ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-ccbpao ui-fegzhi ui-oex33d ui-168fb5i ui-1ih835e ui-4anaxw ui-1rzsz3d ui-1cyceph ui-1i4c3av ui-f1vpex ui-7pqlpz ui-9f619 ui-1wd3ewq ui-xs50az ui-11wthnw ui-o5v014 ui-1hc1fzr ui-1ypdohk ui-1cb1t30 ui-1uczgqu ui-1725o6r ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765 ui-134kyd4",
    type: "button",
    "aria-label": "View Response A",
    onClick: () => Je("a"),
    children: z6("span", {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-1pwdyn5 ui-1vatr1o ui-14ju556 ui-19jd1h0",
      children: z6(Ane, {
        name: "chevron-right",
        size: "md"
      })
    })
  }) : null, e[126] = xe, e[127] = In) : In = e[127];
  let en;
  e[128] !== ht ? (en = ht ? z6("button", {
    className: "ui-10l6tqk ui-wa60dl ui-1vjfegm ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-jyslct ui-jst10v ui-170hpbr ui-1ghz6dp ui-1717udv ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-ccbpao ui-fegzhi ui-oex33d ui-168fb5i ui-1ih835e ui-4anaxw ui-1rzsz3d ui-1cyceph ui-1i4c3av ui-f1vpex ui-7pqlpz ui-9f619 ui-1wd3ewq ui-xs50az ui-11wthnw ui-o5v014 ui-1hc1fzr ui-1ypdohk ui-1cb1t30 ui-1uczgqu ui-1725o6r ui-1t137rt ui-9v5kkp ui-1k57tk5 ui-4xl6zf ui-19h8765 ui-1qo02jc",
    type: "button",
    "aria-label": "View Response B",
    onClick: () => Je("b"),
    children: z6("span", {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-1pwdyn5 ui-1vatr1o ui-14ju556",
      children: z6(Ane, {
        name: "chevron-right",
        size: "md"
      })
    })
  }) : null, e[128] = ht, e[129] = en) : en = e[129];
  let wn;
  e[130] !== Gt || e[131] !== jt || e[132] !== Tn || e[133] !== In || e[134] !== en ? (wn = yHt("div", {
    className: Gt,
    "data-overflow": jt,
    children: [Tn, In, en]
  }), e[130] = Gt, e[131] = jt, e[132] = Tn, e[133] = In, e[134] = en, e[135] = wn) : wn = e[135];
  let fn;
  return e[136] !== Ft || e[137] !== Wt || e[138] !== nn || e[139] !== tn || e[140] !== gn || e[141] !== wn ? (fn = yHt("section", {
    className: Ft,
    "aria-label": Wt,
    "data-phase": nn,
    children: [tn, gn, wn]
  }), e[136] = Ft, e[137] = Wt, e[138] = nn, e[139] = tn, e[140] = gn, e[141] = wn, e[142] = fn) : fn = e[142], fn;
}