function gwp(t) {
  const e = pwp(89);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k;
  e[0] !== t ? ({
    children: n,
    currentStepIndex: r,
    onStepChange: o,
    totalSteps: f,
    enableKeyboardNavigation: g,
    onSubmit: a,
    onCancel: s,
    maxHeight: _,
    visible: b,
    placement: y,
    motion: u,
    size: S,
    surface: k,
    scrollAreaCollapsed: h,
    className: i,
    style: p,
    rootStyle: d,
    ref: c,
    ...l
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _, e[16] = b, e[17] = y, e[18] = S, e[19] = k) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15], b = e[16], y = e[17], S = e[18], k = e[19]);
  const w = f === void 0 ? 1 : f,
    T = g === void 0 ? !1 : g,
    I = _ === void 0 ? 220 : _,
    A = b === void 0 ? !0 : b,
    P = y === void 0 ? "bottom" : y,
    M = S === void 0 ? "fill" : S,
    N = k === void 0 ? "elevated" : k,
    O = mwp(zHr),
    U = u ?? O ?? "default",
    [j, $] = UW(r, 0, o, "Tray.Root"),
    H = fwp(null);
  let W;
  e[20] !== c ? (W = Re => {
    H.current = Re, typeof c == "function" ? c(Re) : c && (c.current = Re);
  }, e[20] = c, e[21] = W) : W = e[21];
  const z = W,
    K = fwp(null);
  let G;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (G = Re => {
    K.current = Re?.viewportElement ?? null;
  }, e[22] = G) : G = e[22];
  const Y = G,
    Q = j === 0,
    X = j === w - 1;
  let ee;
  e[23] !== j || e[24] !== X || e[25] !== $ ? (ee = () => {
    X || $(j + 1);
  }, e[23] = j, e[24] = X, e[25] = $, e[26] = ee) : ee = e[26];
  const te = ee;
  let ie;
  e[27] !== j || e[28] !== Q || e[29] !== $ ? (ie = () => {
    Q || $(j - 1);
  }, e[27] = j, e[28] = Q, e[29] = $, e[30] = ie) : ie = e[30];
  const re = ie;
  let se, oe;
  e[31] !== T || e[32] !== te || e[33] !== re || e[34] !== X || e[35] !== s || e[36] !== a || e[37] !== A ? (se = () => {
    if (!T || !A) return;
    const Re = we => {
        const $e = H.current;
        if (!$e) return;
        const qe = $e.ownerDocument.activeElement;
        if (!(qe instanceof HTMLElement) || !$e.contains(qe) || qe.tagName === "INPUT" || qe.tagName === "TEXTAREA" || qe.isContentEditable || we.metaKey || we.ctrlKey || we.altKey) return;
        const Pe = j$r($e) ?? $e,
          Oe = c2a(Pe);
        if ((we.key === "ArrowDown" || we.key === "ArrowUp") && Oe.length > 0) {
          we.preventDefault();
          const Je = Oe.indexOf(qe),
            it = we.key === "ArrowDown" ? 1 : -1,
            rt = Je < 0 ? 0 : (Je + it + Oe.length) % Oe.length;
          Oe[rt]?.focus(qHr);
          return;
        }
        if (we.key.length === 1) {
          const Je = we.key.toUpperCase().charCodeAt(0) - 65;
          if (Je >= 0 && Je < Oe.length) {
            we.preventDefault();
            const it = Oe[Je];
            it.click(), it.focus(qHr);
            return;
          }
        }
        e: switch (we.key) {
          case "ArrowDown":
          case "ArrowRight":
            {
              we.preventDefault(), te();
              break e;
            }
          case "ArrowUp":
          case "ArrowLeft":
            {
              we.preventDefault(), re();
              break e;
            }
          case "Home":
          case "End":
            {
              if (Oe.length === 0 || $$r(qe) !== qe) break e;
              we.preventDefault(), (we.key === "Home" ? Oe[0] : Oe[Oe.length - 1])?.focus(qHr);
              break e;
            }
          case "Enter":
            {
              const Je = $$r(qe);
              if (!Je || !d2a(Je)) return;
              we.preventDefault(), a ? a() : X || te();
              break e;
            }
          case "Escape":
            {
              we.preventDefault(), s?.();
              break e;
            }
          default:
        }
      },
      Me = we => {
        if (we.key !== "Escape" || we.defaultPrevented || !s) return;
        const $e = H.current;
        if (!$e) return;
        const Le = $e.ownerDocument.activeElement;
        !(Le instanceof HTMLElement) || !$e.contains(Le) || Le.tagName !== "INPUT" && Le.tagName !== "TEXTAREA" && !Le.isContentEditable || (we.preventDefault(), s());
      },
      Fe = H.current?.ownerDocument.defaultView ?? window;
    return Fe.addEventListener("keydown", Re, !0), Fe.addEventListener("keydown", Me), () => {
      Fe.removeEventListener("keydown", Re, !0), Fe.removeEventListener("keydown", Me);
    };
  }, oe = [T, te, re, X, s, a, A], e[31] = T, e[32] = te, e[33] = re, e[34] = X, e[35] = s, e[36] = a, e[37] = A, e[38] = se, e[39] = oe) : (se = e[38], oe = e[39]), IMS(se, oe);
  let le;
  e[40] !== j || e[41] !== te || e[42] !== re || e[43] !== Q || e[44] !== X || e[45] !== s || e[46] !== a || e[47] !== M || e[48] !== w ? (le = {
    currentStepIndex: j,
    totalSteps: w,
    goToNextStep: te,
    goToPrevStep: re,
    isFirstStep: Q,
    isLastStep: X,
    onSubmit: a,
    onCancel: s,
    scrollViewportRef: K,
    size: M
  }, e[40] = j, e[41] = te, e[42] = re, e[43] = Q, e[44] = X, e[45] = s, e[46] = a, e[47] = M, e[48] = w, e[49] = le) : le = e[49];
  const ce = le;
  let ae, de, ue, pe, me;
  if (e[50] !== n) {
    const Re = xMS.toArray(n);
    me = [], ae = [], ue = [];
    for (const Me of Re) wMa(Me) && Me.type === _yp ? ae.push(Me) : wMa(Me) && (Me.type === Syp || Me.type === dyp) ? me.push(Me) : ue.push(Me);
    de = ue.length > 0, pe = Re.some(RMS), e[50] = n, e[51] = ae, e[52] = de, e[53] = ue, e[54] = pe, e[55] = me;
  } else ae = e[51], de = e[52], ue = e[53], pe = e[54], me = e[55];
  const fe = pe;
  let be;
  if (e[56] !== fe || e[57] !== de || e[58] !== Q || e[59] !== X || e[60] !== I || e[61] !== ue) {
    const Re = yn(FTS());
    be = de ? fe ? ue : GHr(Uf, {
      ref: Y,
      maxHeight: I,
      topFadeSize: 24,
      bottomFadeSize: 24,
      topFadeStartOpacity: Q ? 0 : 1,
      bottomFadeStartOpacity: X ? 0 : 1,
      direction: "vertical",
      className: pi("ui-tray__scroll-area", Re.className),
      contentStyle: vwp.content,
      style: Re.style,
      children: ue
    }) : null, e[56] = fe, e[57] = de, e[58] = Q, e[59] = X, e[60] = I, e[61] = ue, e[62] = be;
  } else be = e[62];
  const ge = be;
  let _e;
  e[63] !== i || e[64] !== U || e[65] !== d || e[66] !== p || e[67] !== A ? (_e = yr({
    rootClass: "ui-tray",
    stylexStyles: [LTS({
      visible: A,
      motion: U
    }), d, U === "suppressed" ? OTS() : null],
    className: i,
    style: p
  }), e[63] = i, e[64] = U, e[65] = d, e[66] = p, e[67] = A, e[68] = _e) : _e = e[68];
  const Ee = _e,
    ye = A ? l.inert : !0;
  let Te;
  e[69] !== ge || e[70] !== h ? (Te = ge && (h !== void 0 ? GHr(Qrt, {
    "aria-hidden": h ? !0 : void 0,
    collapsed: h,
    className: "ui-tray__collapsible-scroll-area",
    inert: h ? !0 : void 0,
    children: ge
  }) : ge), e[69] = ge, e[70] = h, e[71] = Te) : Te = e[71];
  let Ce;
  e[72] !== z || e[73] !== ae || e[74] !== U || e[75] !== P || e[76] !== l || e[77] !== M || e[78] !== N || e[79] !== ye || e[80] !== Te || e[81] !== me || e[82] !== Ee.className || e[83] !== Ee.style || e[84] !== A ? (Ce = TMS("div", {
    ref: z,
    className: Ee.className,
    "data-tray-motion": U,
    "data-placement": P,
    "data-size": M,
    "data-surface": N,
    "data-visible": A,
    style: Ee.style,
    ...l,
    inert: ye,
    children: [me, Te, ae]
  }), e[72] = z, e[73] = ae, e[74] = U, e[75] = P, e[76] = l, e[77] = M, e[78] = N, e[79] = ye, e[80] = Te, e[81] = me, e[82] = Ee.className, e[83] = Ee.style, e[84] = A, e[85] = Ce) : Ce = e[85];
  let De;
  return e[86] !== ce || e[87] !== Ce ? (De = GHr(e2a.Provider, {
    value: ce,
    children: Ce
  }), e[86] = ce, e[87] = Ce, e[88] = De) : De = e[88], De;
}
function RMS(t) {
  return wMa(t) && t.type === pyp;
}
var vwp,
  qHr,
  zHr,
  gi,
  yWt = L({
    "Tray.js"() {
      "use strict";

      E(), Za(), rv(), Ihe(), iWt(), lES(), fES(), bES(), sWt(), wES(), EES(), MES(), OES(), jES(), GES(), B$r(), YES(), JES(), iIS(), aIS(), dIS(), mIS(), _IS(), SIS(), CIS(), IIS(), OIS(), exS(), Lyp(), oxS(), dwp(), CMS(), cbi(), y2(), Zu(), NIa(), vwp = {
        content: {
          kZCmMZ: "ui-8fiw5y",
          kwRFfy: "ui-t1q3vd",
          "--ui-tray-surface-margin-left": "ui-qlp5h4",
          "--ui-tray-surface-margin-right": "ui-j1db6m",
          "--ui-tray-surface-width": "ui-5df8r",
          "--ui-tray-surface-padding-inline": "ui-9j49au",
          "--ui-tray-surface-radius": "ui-27jgz4",
          $$css: !0
        }
      }, qHr = {
        focusVisible: !0
      }, zHr = EMS(void 0), gi = Object.assign(gwp, {
        Root: gwp,
        Banner: dyp,
        BannerActions: sES,
        BannerActionsStart: oES,
        BannerCloseButton: aES,
        BannerContent: nES,
        BannerDescription: rES,
        BannerLeading: eES,
        BannerMedia: tES,
        BannerTitle: iES,
        Body: mES,
        Empty: kES,
        Fill: pyp,
        Header: Syp,
        HeaderActionButton: qES,
        HeaderBackButton: KES,
        HeaderCloseButton: ZES,
        HeaderContent: nIS,
        HeaderDescription: oIS,
        HeaderExpandButton: uIS,
        HeaderIcon: pIS,
        HeaderLeading: vIS,
        HeaderStepper: bIS,
        HeaderTitle: wIS,
        HeaderTrailing: EIS,
        Footer: _yp,
        FooterCheckbox: LES,
        FooterShortcut: UES,
        Content: gES,
        ContentList: vES,
        ContentListItem: _ES,
        Option: DIS,
        Row: ZIS,
        RowHoverActions: Nyp,
        Rows: sxS,
        MotionBoundary: AMS,
        Step: uwp,
        Stepper: yIS,
        Steps: wMS
      });
    }
  });
import { jsx as eG, jsxs as Abi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as CMa } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as PMS, useContext as MMS, Children as DMS, isValidElement as NMS, useRef as SWt, useState as VHr, useCallback as fst, useEffect as TMa, useMemo as LMS } from "./react-runtime/react/esm-index-production.js";
function _wp(t) {
  const e = MMS(EMa);
  if (e === void 0) throw new Error(`FeedbackForm.${t} must be used within FeedbackForm.Root`);
  return e;
}
function bwp(t) {
  const e = new Map();
  for (const n of t) e.set(n.id, new Set());
  return e;
}
function OMS(t) {
  const e = [];
  for (const [n, i] of t) for (const r of i) e.push({
    kind: "grouped-category",
    groupId: n,
    categoryId: r
  });
  return e;
}
function FMS(t) {
  for (const e of DMS.toArray(t)) if (NMS(e) && e.type === ywp) return e.props.groups;
  return Swp;
}
function BMS() {
  return VY() ? "\u2318\u23CE" : "^\u23CE";
}
function UMS(t) {
  const e = CMa(6);
  let n, i;
  e[0] !== t ? ({
    requestId: i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  let r;
  return e[3] !== n || e[4] !== i ? (r = eG(jMS, {
    ...n
  }, i), e[3] = n, e[4] = i, e[5] = r) : r = e[5], r;
}
function jMS({
  title: t = "How was this response?",
  negativeTitle: e,
  visible: n = !0,
  commentPlaceholder: i,
  onSentimentChange: r,
  onSubmit: s,
  onAutoDismiss: o,
  onSkip: a,
  autoDismissDelayMs: l = 3e3,
  placement: c = "bottom",
  children: u
}) {
  const d = FMS(u),
    h = d.length > 0,
    p = SWt(d);
  p.current = d;
  const [f, g] = VHr(null),
    [_, b] = VHr(""),
    [y, S] = VHr(new Set()),
    [k, w] = VHr(() => bwp(p.current)),
    T = SWt(null),
    I = SWt(null),
    A = SWt(k);
  A.current = k;
  const P = SWt(y);
  P.current = y;
  const M = SWt(_);
  M.current = _;
  const N = SWt(null),
    O = f !== null,
    U = h && O,
    j = f === "down" && e !== void 0 ? e : t,
    $ = {
      0: {
        className: "ui-12h1iku ui-1c071of ui-xane8w ui-14wg84f ui-1j5puaw"
      },
      1: {
        className: "ui-12h1iku ui-xane8w ui-14wg84f ui-1j5puaw ui-1c071of"
      }
    }[!!n << 0],
    H = {
      className: "ui-78zum5 ui-dt5ytf ui-ehausa ui-13ly8rp"
    },
    W = {
      className: "ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l"
    },
    z = fst(() => {
      N.current !== null && (clearTimeout(N.current), N.current = null);
    }, []),
    K = fst(() => {
      const oe = I.current;
      if (oe === null) return;
      z();
      let le;
      h ? oe === "up" ? le = [] : le = OMS(A.current) : le = Array.from(P.current, ce => ({
        kind: "category",
        categoryId: ce
      })), s?.({
        sentiment: oe,
        comment: M.current.trim(),
        categorySelections: le
      });
    }, [z, h, s]),
    G = jo(K),
    Y = fst(() => {
      z(), !(l <= 0) && (N.current = setTimeout(() => {
        if (N.current = null, I.current !== null) {
          G.current();
          return;
        }
        o?.();
      }, l));
    }, [l, z, G, o]);
  TMa(() => {
    z(), n && (I.current = null, g(null), b(""), S(new Set()), w(bwp(p.current)));
  }, [z, n]), TMa(() => z, [z]), TMa(() => {
    if (O) {
      const oe = requestAnimationFrame(() => {
        T.current?.focus();
      });
      return () => cancelAnimationFrame(oe);
    }
  }, [O]);
  const Q = fst(oe => {
      if (z(), h) {
        const le = I.current === oe ? null : oe;
        I.current = le, g(le);
        return;
      }
      I.current === null && (I.current = oe, g(oe), r?.(oe), Y());
    }, [z, h, r, Y]),
    X = fst(oe => {
      z(), S(le => {
        const ce = new Set(le);
        return ce.has(oe) ? ce.delete(oe) : ce.add(oe), ce;
      });
    }, [z]),
    ee = fst((oe, le) => {
      z(), w(ce => {
        const ae = new Map(ce),
          de = new Set(ae.get(oe) ?? []),
          ue = !de.has(le);
        return le === Rbi ? ue ? (de.clear(), de.add(Rbi)) : de.delete(Rbi) : ue ? (de.delete(Rbi), de.add(le)) : de.delete(le), ae.set(oe, de), ae;
      });
    }, [z]),
    te = fst(oe => {
      z(), b(oe.target.value);
    }, [z]),
    ie = fst(oe => {
      z(), a?.(oe);
    }, [z, a]),
    re = fst(oe => {
      z(), oe.key === "Enter" && (oe.metaKey || oe.ctrlKey) && (oe.preventDefault(), K());
    }, [z, K]),
    se = LMS(() => ({
      sentiment: f,
      grouped: h,
      selectedCategories: y,
      groupSelections: k,
      clearAutoDismissTimer: z,
      toggleCategory: X,
      toggleGroupCategory: ee
    }), [f, h, y, k, z, X, ee]);
  return eG(EMa.Provider, {
    value: se,
    children: Abi(gi.Root, {
      className: pi("ui-feedback-tray", $.className),
      "data-component": "feedback-form-root",
      maxHeight: 320,
      onCancel: () => ie("cancel"),
      placement: c,
      style: $.style,
      visible: n,
      children: [Abi(gi.Header, {
        paddingBottom: !O,
        children: [eG(gi.HeaderContent, {
          children: eG(gi.HeaderTitle, {
            tone: "muted",
            children: j
          })
        }), Abi(gi.HeaderTrailing, {
          children: [eG(D_e, {
            "aria-label": "Thumbs up",
            "data-sentiment": "up",
            icon: "thumbs-up",
            onPressedChange: () => Q("up"),
            pressed: f === "up",
            size: "sm"
          }), eG(D_e, {
            "aria-label": "Thumbs down",
            "data-sentiment": "down",
            icon: "thumbs-down",
            onPressedChange: () => Q("down"),
            pressed: f === "down",
            size: "sm"
          }), eG(gi.HeaderCloseButton, {
            "aria-label": "Dismiss",
            onClick: () => ie("close_button")
          })]
        })]
      }), O ? eG(gi.Body, {
        children: Abi("div", {
          className: H.className,
          "data-component": "feedback-form-expanded-content",
          style: H.style,
          children: [u, U ? eG(Jt, {
            color: "primary",
            size: "md",
            children: "Anything else?"
          }) : null, eG("div", {
            className: W.className,
            style: W.style,
            children: eG(Fu, {
              layout: "textarea",
              size: "md",
              children: eG(Fu.Textarea, {
                ref: T,
                "aria-label": "Feedback comment",
                maxRows: 4,
                minRows: 2,
                onChange: te,
                onKeyDown: re,
                onPointerDown: z,
                placeholder: i ?? (U ? "Add a comment..." : "Tell us more..."),
                value: _
              })
            })
          })]
        })
      }) : null, O ? eG(gi.Footer, {
        primaryAction: eG(Fn, {
          disabled: !f,
          kbs: BMS(),
          onClick: K,
          tone: "plan",
          variant: "primary",
          children: "Submit"
        }),
        secondaryAction: eG(Fn, {
          onClick: () => ie("skip_button"),
          children: "Skip"
        })
      }) : null]
    })
  });
}
function $MS(t) {
  const e = CMa(9),
    {
      categories: n
    } = t,
    i = _wp("Categories");
  if (i.grouped || i.sentiment !== "down" || n.length === 0) return null;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    className: "ui-78zum5 ui-1a02dak ui-pkkfsy ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-18exw4b"
  }, e[0] = r) : r = e[0];
  const s = r;
  let o;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    className: "ui-jyslct ui-3nfvp2 ui-6s0dn4 ui-eq5yr9 ui-1m1144u ui-exx8yu ui-1yxiud8 ui-18d9i69 ui-yab65l ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-kf1tia ui-td3vr8 ui-141kqco ui-1pklmy2 ui-1h3bxu8 ui-17fyfba ui-121vkjk ui-1ywz0vy ui-1arpupx ui-kdartj ui-18r8qyb ui-1i4c3av ui-jbqb8w ui-1iuyybk ui-4fw7np ui-19aaqeu ui-7gh5u8 ui-n2mk8z ui-jb2p0i ui-1t35e8 ui-1pd3egz ui-y5h43f ui-o5v014 ui-uxw1ft ui-1ypdohk ui-1eaenvl ui-ohsvnc ui-r1ywvz ui-87ps6o"
  }, e[1] = o) : o = e[1];
  const a = o,
    l = s.className,
    c = s.style;
  let u;
  if (e[2] !== n || e[3] !== i) {
    let h;
    e[5] !== i ? (h = p => eG("button", {
      type: "button",
      "aria-pressed": i.selectedCategories.has(p.id),
      className: a.className,
      "data-category-id": p.id,
      "data-selected": i.selectedCategories.has(p.id) || void 0,
      onClick: () => i.toggleCategory(p.id),
      style: a.style,
      children: p.label
    }, p.id), e[5] = i, e[6] = h) : h = e[6], u = n.map(h), e[2] = n, e[3] = i, e[4] = u;
  } else u = e[4];
  let d;
  return e[7] !== u ? (d = eG("div", {
    className: l,
    "data-component": "feedback-form-categories",
    style: c,
    children: u
  }), e[7] = u, e[8] = d) : d = e[8], d;
}
function ywp(t) {
  const e = CMa(11),
    {
      groups: n
    } = t,
    i = _wp("CategoryGroups");
  if (!i.grouped || i.sentiment === null || i.sentiment === "up") return null;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    className: "ui-78zum5 ui-1a02dak ui-pkkfsy ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-18exw4b"
  }, e[0] = r) : r = e[0];
  const s = r;
  let o;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    className: "ui-jyslct ui-3nfvp2 ui-6s0dn4 ui-eq5yr9 ui-1m1144u ui-exx8yu ui-1yxiud8 ui-18d9i69 ui-yab65l ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-kf1tia ui-td3vr8 ui-141kqco ui-1pklmy2 ui-1h3bxu8 ui-17fyfba ui-121vkjk ui-1ywz0vy ui-1arpupx ui-kdartj ui-18r8qyb ui-1i4c3av ui-jbqb8w ui-1iuyybk ui-4fw7np ui-19aaqeu ui-7gh5u8 ui-n2mk8z ui-jb2p0i ui-1t35e8 ui-1pd3egz ui-y5h43f ui-o5v014 ui-uxw1ft ui-1ypdohk ui-1eaenvl ui-ohsvnc ui-r1ywvz ui-87ps6o"
  }, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    className: "ui-78zum5 ui-dt5ytf ui-ehausa"
  }, e[2] = l) : l = e[2];
  const c = l;
  let u;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "ui-78zum5 ui-dt5ytf ui-1oot3zn"
  }, e[3] = u) : u = e[3];
  const d = u,
    h = d.className,
    p = d.style;
  let f;
  if (e[4] !== i || e[5] !== n) {
    let _;
    e[7] !== i ? (_ = b => {
      const y = i.groupSelections.get(b.id) ?? new Set();
      return Abi("div", {
        className: c.className,
        "data-component": "feedback-form-category-group",
        "data-group-id": b.id,
        style: c.style,
        children: [eG(Jt, {
          color: "primary",
          size: "md",
          children: b.prompt
        }), eG("div", {
          className: s.className,
          "data-component": "feedback-form-category-group-options",
          style: s.style,
          children: b.categories.map(S => eG("button", {
            type: "button",
            "aria-pressed": y.has(S.id),
            className: a.className,
            "data-category-id": S.id,
            "data-selected": y.has(S.id) || void 0,
            onClick: () => i.toggleGroupCategory(b.id, S.id),
            style: a.style,
            children: S.label
          }, S.id))
        })]
      }, b.id);
    }, e[7] = i, e[8] = _) : _ = e[8], f = n.map(_), e[4] = i, e[5] = n, e[6] = f;
  } else f = e[6];
  let g;
  return e[9] !== f ? (g = eG("div", {
    className: h,
    "data-component": "feedback-form-category-groups",
    style: p,
    children: f
  }), e[9] = f, e[10] = g) : g = e[10], g;
}
var EMa,
  Rbi,
  Swp,
  Pbi,
  HMS = L({
    "FeedbackForm.js"() {
      "use strict";

      E(), Goe(), Uhe(), Ob(), rv(), JRe(), yWt(), Njr(), Sw(), EMa = PMS(void 0), Rbi = "none", Swp = [], Pbi = {
        Root: UMS,
        Categories: $MS,
        CategoryGroups: ywp
      };
    }
  });
import { jsx as kWt, jsxs as Mbi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as WMS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function GMS({
  clickable: t
}) {
  return {
    root: [IMa.base, t ? IMa.clickable : null],
    icon: kwp.base,
    providerIconWrapper: xMa.wrapper,
    providerIconLabel: xMa.label,
    info: wwp.base,
    renameArrow: Rwn.renameArrow,
    filename: [Rwn.base, Rwn.filename],
    path: [Rwn.base, Rwn.path],
    stats: Pwn.base,
    statAdded: [Pwn.stat, Pwn.added],
    statDeleted: [Pwn.stat, Pwn.deleted]
  };
}
function qMS(t) {
  const e = t.lastIndexOf("/");
  return e === -1 ? "" : t.substring(0, e + 1);
}
function zMS(t) {
  return t.split("/").pop() || t;
}
function VMS(t) {
  const e = WMS(49),
    {
      path: n,
      fileName: i,
      additions: r,
      deletions: s,
      previousPath: o,
      iconProvider: a,
      onClick: l
    } = t;
  let c;
  e[0] !== n || e[1] !== i ? (c = i ?? zMS(n), e[0] = n, e[1] = i, e[2] = c) : c = e[2];
  const u = c;
  let d;
  e[3] !== n ? (d = qMS(n), e[3] = n, e[4] = d) : d = e[4];
  const h = d,
    p = !!o,
    f = p ? `${o} \u2192 ${n}` : void 0;
  let g;
  e: {
    if (a) {
      let z;
      e[5] !== a || e[6] !== n ? (z = a(n), e[5] = a, e[6] = n, e[7] = z) : z = e[7];
      const K = z;
      if (K && K.length > 0) {
        g = K;
        break e;
      }
    }
    g = void 0;
  }
  const _ = g,
    b = (r ?? 0) > 0,
    y = (s ?? 0) > 0;
  let S, k, w, T, I, A, P, M, N, O, U, j, $;
  if (e[8] !== r || e[9] !== s || e[10] !== h || e[11] !== u || e[12] !== b || e[13] !== y || e[14] !== p || e[15] !== l || e[16] !== _ || e[17] !== f) {
    const z = GMS({
        clickable: !!l
      }),
      K = yr({
        rootClass: "ui-file-header",
        stylexStyles: z.root,
        className: pi(l && "ui-file-header--clickable")
      }),
      G = yn(z.icon),
      Y = yn(z.providerIconWrapper),
      Q = yn(z.providerIconLabel),
      X = yn(z.info),
      ee = yn(z.renameArrow),
      te = yn(z.filename),
      ie = yn(z.path),
      re = yn(z.stats),
      se = yn(z.statAdded),
      oe = yn(z.statDeleted);
    let le;
    e[31] !== l ? (le = l ? ae => {
      (ae.key === "Enter" || ae.key === " ") && (ae.preventDefault(), l(ae));
    } : void 0, e[31] = l, e[32] = le) : le = e[32];
    const ce = le;
    S = K.className, k = K.style, w = l ? "button" : void 0, T = l ? 0 : void 0, I = l, A = ce, P = kWt("span", {
      className: pi("ui-file-header__icon", G.className),
      style: G.style,
      children: _ ? kWt("span", {
        className: pi("show-file-icons", Y.className),
        style: Y.style,
        children: kWt("span", {
          className: pi("monaco-icon-label", ..._, Q.className),
          style: Q.style
        })
      }) : kWt(I4, {
        name: u
      })
    }), M = pi("ui-file-header__info", X.className), N = X.style, O = p && kWt("span", {
      className: pi("ui-file-header__rename-arrow", ee.className),
      style: ee.style,
      title: f,
      children: "\u2192"
    }), U = kWt("span", {
      className: pi("ui-file-header__filename", te.className),
      style: te.style,
      children: u
    }), j = h && kWt("span", {
      className: pi("ui-file-header__path", ie.className),
      style: ie.style,
      children: h
    }), $ = (b || y) && Mbi("span", {
      className: pi("ui-file-header__stats", re.className),
      style: re.style,
      children: [b && Mbi("span", {
        className: pi("ui-file-header__stat ui-file-header__stat--added", se.className),
        style: se.style,
        children: ["+", r]
      }), y && Mbi("span", {
        className: pi("ui-file-header__stat ui-file-header__stat--deleted", oe.className),
        style: oe.style,
        children: ["-", s]
      })]
    }), e[8] = r, e[9] = s, e[10] = h, e[11] = u, e[12] = b, e[13] = y, e[14] = p, e[15] = l, e[16] = _, e[17] = f, e[18] = S, e[19] = k, e[20] = w, e[21] = T, e[22] = I, e[23] = A, e[24] = P, e[25] = M, e[26] = N, e[27] = O, e[28] = U, e[29] = j, e[30] = $;
  } else S = e[18], k = e[19], w = e[20], T = e[21], I = e[22], A = e[23], P = e[24], M = e[25], N = e[26], O = e[27], U = e[28], j = e[29], $ = e[30];
  let H;
  e[33] !== M || e[34] !== N || e[35] !== O || e[36] !== U || e[37] !== j || e[38] !== $ ? (H = Mbi("span", {
    className: M,
    style: N,
    children: [O, U, j, $]
  }), e[33] = M, e[34] = N, e[35] = O, e[36] = U, e[37] = j, e[38] = $, e[39] = H) : H = e[39];
  let W;
  return e[40] !== S || e[41] !== k || e[42] !== w || e[43] !== T || e[44] !== I || e[45] !== A || e[46] !== P || e[47] !== H ? (W = Mbi("div", {
    className: S,
    style: k,
    role: w,
    tabIndex: T,
    onClick: I,
    onKeyDown: A,
    children: [P, H]
  }), e[40] = S, e[41] = k, e[42] = w, e[43] = T, e[44] = I, e[45] = A, e[46] = P, e[47] = H, e[48] = W) : W = e[48], W;
}
var IMa,
  kwp,
  xMa,
  wwp,
  Rwn,
  Pwn,
  KMS = L({
    "FileHeader.js"() {
      "use strict";

      E(), Za(), rv(), Zu(), ort(), IMa = {
        base: {
          kMv6JI: "ui-1acoasx",
          kGuDYH: "ui-1qlqyl8",
          kKX8nH: "ui-1t35e8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          kMwMTN: "ui-1heor9g",
          kMnn75: "ui-krqix3",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-pkkfsy",
          kLKAdn: "ui-f6zju3",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-cnij5n",
          kE3dHu: "ui-yab65l",
          kWkggS: "ui-1ua6jya",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-1jfuf7k",
          $$css: !0
        },
        clickable: {
          kkrTdU: "ui-1ypdohk",
          $$css: !0
        }
      }, kwp = {
        base: {
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-q08q9o",
          kZKoxP: "ui-jmh96e",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          $$css: !0
        }
      }, xMa = {
        wrapper: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          $$css: !0
        },
        label: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kZKoxP: "ui-jmh96e",
          kOlAkY: "ui-mh6faq",
          kgzTxl: "ui-lgkcya",
          k836YN: "ui-cxii19",
          $$css: !0
        }
      }, wwp = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-11twubx",
          k7Eaqz: "ui-euugli",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1r8uery",
          kZKoxP: "ui-1a6rlst",
          $$css: !0
        }
      }, Rwn = {
        base: {
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-1ja60sm",
          kb6lSQ: "ui-1yppyca",
          khDVqt: "ui-uxw1ft",
          $$css: !0
        },
        filename: {
          kMwMTN: "ui-1wd3ewq",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        path: {
          kMwMTN: "ui-19aaqeu",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        renameArrow: {
          kMwMTN: "ui-19aaqeu",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1f1oiij",
          k1K539: "ui-at24cr",
          koQZXg: "ui-7cu23a",
          $$css: !0
        }
      }, Pwn = {
        base: {
          k1xSpc: "ui-78zum5",
          kOIVth: "ui-11twubx",
          koQZXg: "ui-7cu23a",
          kmuXW: "ui-2lah0s",
          kcqcaj: "ui-ss6m8b",
          $$css: !0
        },
        stat: {
          kaIpWk: "ui-1e1y6u3",
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-1ja60sm",
          kb6lSQ: "ui-1yppyca",
          $$css: !0
        },
        added: {
          kMwMTN: "ui-t1zr94",
          $$css: !0
        },
        deleted: {
          kMwMTN: "ui-r243le",
          $$css: !0
        }
      };
    }
  });
import { c as YMS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as XMS, useEffect as QMS, useState as Cwp } from "./react-runtime/react/esm-index-production.js";
function ZMS(t) {
  const e = YMS(39),
    {
      controller: n,
      selectionModel: i,
      selectable: r,
      acceptExternalDrops: s,
      canDropToRoot: o,
      onMoveItem: a,
      onExternalDrop: l
    } = t,
    c = XMS(null);
  let u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = () => {
    c.current && (clearTimeout(c.current.timer), c.current = null);
  }, e[0] = u) : u = e[0];
  const d = u;
  let h, p;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (h = () => d, p = [d], e[1] = h, e[2] = p) : (h = e[1], p = e[2]), QMS(h, p);
  let f;
  e[3] !== r || e[4] !== i ? (f = X => {
    r && !i.selectedPaths.has(X) && i.select(X);
  }, e[3] = r, e[4] = i, e[5] = f) : f = e[5];
  const g = f;
  let _;
  e[6] !== n ? (_ = (X, ee) => {
    if (!ee) {
      c.current?.path === X && d();
      return;
    }
    if (c.current?.path === X || (d(), !X.endsWith("/") || n.isExpanded(X))) return;
    const te = setTimeout(() => {
      c.current = null, n.toggle(X);
    }, Twp);
    c.current = {
      path: X,
      timer: te
    };
  }, e[6] = n, e[7] = _) : _ = e[7];
  const b = _;
  let y;
  e[8] !== s || e[9] !== l ? (y = (X, ee) => {
    d(), s && l?.(X, ee);
  }, e[8] = s, e[9] = l, e[10] = y) : y = e[10];
  const S = y,
    [k, w] = Cwp(null);
  let T;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (T = X => {
    w(X);
  }, e[11] = T) : T = e[11];
  const I = T;
  let A;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (A = () => {
    w(null), d();
  }, e[12] = A) : A = e[12];
  const P = A;
  let M;
  e[13] !== s || e[14] !== o || e[15] !== l || e[16] !== a ? (M = X => o ? X === null ? s && !!l : a ? v$r(X.payload.filePath, "", X.payload.isDirectory) : !1 : !1, e[13] = s, e[14] = o, e[15] = l, e[16] = a, e[17] = M) : M = e[17];
  const N = M,
    [O, U] = Cwp(!1),
    j = !(a || l),
    $ = s ? nbi : void 0;
  let H, W;
  e[18] !== N ? (H = (X, ee) => {
    U(N(ee));
  }, W = (X, ee) => {
    const te = N(ee);
    U(te), X.dataTransfer && (X.dataTransfer.dropEffect = g$r(X, te, ee !== null)), h$r(X.target) === null && w(null);
  }, e[18] = N, e[19] = H, e[20] = W) : (H = e[19], W = e[20]);
  let z;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (z = () => {
    U(!1), w(null), d();
  }, e[21] = z) : z = e[21];
  let K;
  e[22] !== N || e[23] !== l || e[24] !== a ? (K = (X, ee) => {
    if (d(), U(!1), w(null), !!N(ee)) {
      if (ee) {
        a?.(ee.payload.filePath, "", ee.payload.isDirectory, ibi(X));
        return;
      }
      l?.(X, "");
    }
  }, e[22] = N, e[23] = l, e[24] = a, e[25] = K) : K = e[25];
  let G;
  e[26] !== j || e[27] !== $ || e[28] !== H || e[29] !== W || e[30] !== K ? (G = {
    accept: Cwe,
    disabled: j,
    acceptNativeTypes: $,
    onDragEnter: H,
    onDragOver: W,
    onDragLeave: z,
    onDrop: K
  }, e[26] = j, e[27] = $, e[28] = H, e[29] = W, e[30] = K, e[31] = G) : G = e[31];
  const {
    ref: Y
  } = _2e(G);
  let Q;
  return e[32] !== k || e[33] !== O || e[34] !== b || e[35] !== g || e[36] !== S || e[37] !== Y ? (Q = {
    dropTargetDir: k,
    surfaceDropRef: Y,
    isValidSurfaceDropTarget: O,
    onRowDragStart: g,
    onRowDragEnd: P,
    onRowDragOverChange: b,
    onRowDropTargetChange: I,
    onRowExternalDrop: S
  }, e[32] = k, e[33] = O, e[34] = b, e[35] = g, e[36] = S, e[37] = Y, e[38] = Q) : Q = e[38], Q;
}
var Twp,
  JMS = L({
    "use-file-tree-drag-and-drop.js"() {
      "use strict";

      E(), _$r(), f$r(), tbi(), h0t(), Twp = 500;
    }
  });
import { jsx as L_e, jsxs as eDS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { memo as tDS, useRef as gst, useEffect as rwt, useCallback as Une, useSyncExternalStore as Ewp, useState as Dbi, useId as nDS, useLayoutEffect as iDS, useMemo as Iwp } from "./react-runtime/react/esm-index-production.js";
import { flushSync as rDS } from "./react-runtime/react-dom/esm-index-production.js";
function AMa({
  stackBottom: t,
  topFade: e,
  bottomFade: n
}) {
  const i = t > 0 ? `transparent ${t}px, black calc(${t}px + ${KHr})` : e ? `transparent 0px, black ${KHr}` : "black 0px",
    r = n ? `, black calc(100% - ${KHr}), transparent 100%` : "";
  return `linear-gradient(to bottom, ${i}${r})`;
}
function RMa(t) {
  return [PMa.base, t.virtualized ? PMa.virtualized : null];
}
function sDS() {
  return wWt.spacerContainer;
}
function oDS() {
  return wWt.spacer;
}
function aDS() {
  return wWt.window;
}
function lDS() {
  return wWt.stickyContainer;
}
function cDS() {
  return wWt.stickyRow;
}
function uDS() {
  return YHr.loadingOverlay;
}
function dDS() {
  return YHr.loadingPlaceholder;
}
function hDS() {
  return YHr.empty;
}
function pDS(t) {
  return VY() ? t.metaKey : t.ctrlKey;
}
function mDS(t) {
  const e = t.target,
    n = t.currentTarget.ownerDocument.defaultView;
  return n !== null && (e instanceof n.HTMLInputElement || e instanceof n.HTMLTextAreaElement || e instanceof n.HTMLSelectElement || e instanceof n.HTMLElement && e.isContentEditable);
}
function fDS({
  rows: t,
  query: e,
  currentIndex: n,
  separator: i
}) {
  const r = [...e].every(a => a === e[0]),
    s = r ? e.slice(0, 1) : e,
    o = r ? n + 1 : Math.max(0, n);
  for (let a = 0; a < t.length; a++) {
    const l = (o + a) % t.length,
      {
        segments: c
      } = t[l].node;
    if ((c.length === 1 ? c[0] : c.join(i)).toLowerCase().startsWith(s)) return l;
  }
}