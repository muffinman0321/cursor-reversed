var Whu,
  T5i,
  E5i,
  Ah,
  L7t = W({
    "Tray.js"() {
      "use strict";

      I(), Ac(), Tf(), rde(), SSt(), shv(), hhv(), fhv(), P7t(), yhv(), whv(), Mhv(), Nhv(), Uhv(), Ghv(), f5i(), Khv(), Qhv(), npv(), opv(), upv(), ppv(), vpv(), ypv(), wpv(), Epv(), Bpv(), rmv(), whu(), umv(), Ohu(), Bmv(), _5i(), RM(), yh(), gFs(), Whu = {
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
      }, T5i = {
        focusVisible: !0
      }, E5i = $mv(void 0), Ah = Object.assign(Hhu, {
        Root: Hhu,
        Banner: thu,
        BannerActions: nhv,
        BannerActionsStart: ihv,
        BannerCloseButton: rhv,
        BannerContent: Jdv,
        BannerDescription: thv,
        BannerLeading: Zdv,
        BannerMedia: Qdv,
        BannerTitle: ehv,
        Body: dhv,
        Empty: bhv,
        Fill: ihu,
        Header: lhu,
        HeaderActionButton: jhv,
        HeaderBackButton: zhv,
        HeaderCloseButton: Zhv,
        HeaderContent: tpv,
        HeaderDescription: spv,
        HeaderExpandButton: lpv,
        HeaderIcon: hpv,
        HeaderLeading: fpv,
        HeaderStepper: _pv,
        HeaderTitle: kpv,
        HeaderTrailing: Tpv,
        Footer: ohu,
        FooterCheckbox: Lhv,
        FooterShortcut: Bhv,
        Content: phv,
        ContentList: mhv,
        ContentListItem: ghv,
        Option: Npv,
        Row: nmv,
        RowHoverActions: khu,
        Rows: lmv,
        MotionBoundary: Gmv,
        Step: Nhu,
        Stepper: bpv,
        Steps: Fmv
      });
    }
  });
import { jsx as Q6, jsxs as $An } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as zBs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as Vmv, useContext as qmv, Children as zmv, isValidElement as Kmv, useRef as TSt, useState as I5i, useCallback as pUe, useEffect as KBs, useMemo as Ymv } from "./react-runtime/react/esm-index-production.js";
function Ghu(e) {
  const t = qmv(YBs);
  if (t === void 0) throw new Error(`FeedbackForm.${e} must be used within FeedbackForm.Root`);
  return t;
}
function jhu(e) {
  const t = new Map();
  for (const n of e) t.set(n.id, new Set());
  return t;
}
function Xmv(e) {
  const t = [];
  for (const [n, i] of e) for (const r of i) t.push({
    kind: "grouped-category",
    groupId: n,
    categoryId: r
  });
  return t;
}
function Zmv(e) {
  for (const t of zmv.toArray(e)) if (Kmv(t) && t.type === Vhu) return t.props.groups;
  return qhu;
}
function Qmv() {
  return uX() ? "\u2318\u23CE" : "^\u23CE";
}
function Jmv(e) {
  const t = zBs(6);
  let n, i;
  t[0] !== e ? ({
    requestId: i,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  let r;
  return t[3] !== n || t[4] !== i ? (r = Q6(egv, {
    ...n
  }, i), t[3] = n, t[4] = i, t[5] = r) : r = t[5], r;
}
function egv({
  title: e = "How was this response?",
  negativeTitle: t,
  visible: n = !0,
  commentPlaceholder: i,
  onSentimentChange: r,
  onSubmit: s,
  onAutoDismiss: o,
  onSkip: a,
  autoDismissDelayMs: c = 3e3,
  placement: l = "bottom",
  children: u
}) {
  const h = Zmv(u),
    p = h.length > 0,
    g = TSt(h);
  g.current = h;
  const [f, v] = I5i(null),
    [b, y] = I5i(""),
    [w, E] = I5i(new Set()),
    [x, A] = I5i(() => jhu(g.current)),
    M = TSt(null),
    D = TSt(null),
    L = TSt(x);
  L.current = x;
  const O = TSt(w);
  O.current = w;
  const F = TSt(b);
  F.current = b;
  const H = TSt(null),
    B = f !== null,
    G = p && B,
    j = f === "down" && t !== void 0 ? t : e,
    q = {
      0: {
        className: "ui-12h1iku ui-1c071of ui-xane8w ui-14wg84f ui-1j5puaw"
      },
      1: {
        className: "ui-12h1iku ui-xane8w ui-14wg84f ui-1j5puaw ui-1c071of"
      }
    }[!!n << 0],
    z = {
      className: "ui-78zum5 ui-dt5ytf ui-ehausa ui-13ly8rp"
    },
    Y = {
      className: "ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l"
    },
    Z = pUe(() => {
      H.current !== null && (clearTimeout(H.current), H.current = null);
    }, []),
    X = pUe(() => {
      const de = D.current;
      if (de === null) return;
      Z();
      let pe;
      p ? de === "up" ? pe = [] : pe = Xmv(L.current) : pe = Array.from(O.current, fe => ({
        kind: "category",
        categoryId: fe
      })), s?.({
        sentiment: de,
        comment: F.current.trim(),
        categorySelections: pe
      });
    }, [Z, p, s]),
    K = pu(X),
    Q = pUe(() => {
      Z(), !(c <= 0) && (H.current = setTimeout(() => {
        if (H.current = null, D.current !== null) {
          K.current();
          return;
        }
        o?.();
      }, c));
    }, [c, Z, K, o]);
  KBs(() => {
    Z(), n && (D.current = null, v(null), y(""), E(new Set()), A(jhu(g.current)));
  }, [Z, n]), KBs(() => Z, [Z]), KBs(() => {
    if (B) {
      const de = requestAnimationFrame(() => {
        M.current?.focus();
      });
      return () => cancelAnimationFrame(de);
    }
  }, [B]);
  const te = pUe(de => {
      if (Z(), p) {
        const pe = D.current === de ? null : de;
        D.current = pe, v(pe);
        return;
      }
      D.current === null && (D.current = de, v(de), r?.(de), Q());
    }, [Z, p, r, Q]),
    ee = pUe(de => {
      Z(), E(pe => {
        const fe = new Set(pe);
        return fe.has(de) ? fe.delete(de) : fe.add(de), fe;
      });
    }, [Z]),
    ne = pUe((de, pe) => {
      Z(), A(fe => {
        const me = new Map(fe),
          Ce = new Set(me.get(de) ?? []),
          ye = !Ce.has(pe);
        return pe === HAn ? ye ? (Ce.clear(), Ce.add(HAn)) : Ce.delete(HAn) : ye ? (Ce.delete(HAn), Ce.add(pe)) : Ce.delete(pe), me.set(de, Ce), me;
      });
    }, [Z]),
    oe = pUe(de => {
      Z(), y(de.target.value);
    }, [Z]),
    ce = pUe(de => {
      Z(), a?.(de);
    }, [Z, a]),
    le = pUe(de => {
      Z(), de.key === "Enter" && (de.metaKey || de.ctrlKey) && (de.preventDefault(), X());
    }, [Z, X]),
    ue = Ymv(() => ({
      sentiment: f,
      grouped: p,
      selectedCategories: w,
      groupSelections: x,
      clearAutoDismissTimer: Z,
      toggleCategory: ee,
      toggleGroupCategory: ne
    }), [f, p, w, x, Z, ee, ne]);
  return Q6(YBs.Provider, {
    value: ue,
    children: $An(Ah.Root, {
      className: ri("ui-feedback-tray", q.className),
      "data-component": "feedback-form-root",
      maxHeight: 320,
      onCancel: () => ce("cancel"),
      placement: l,
      style: q.style,
      visible: n,
      children: [$An(Ah.Header, {
        paddingBottom: !B,
        children: [Q6(Ah.HeaderContent, {
          children: Q6(Ah.HeaderTitle, {
            tone: "muted",
            children: j
          })
        }), $An(Ah.HeaderTrailing, {
          children: [Q6(EAn, {
            "aria-label": "Thumbs up",
            "data-sentiment": "up",
            icon: "thumbs-up",
            onPressedChange: () => te("up"),
            pressed: f === "up",
            size: "sm"
          }), Q6(EAn, {
            "aria-label": "Thumbs down",
            "data-sentiment": "down",
            icon: "thumbs-down",
            onPressedChange: () => te("down"),
            pressed: f === "down",
            size: "sm"
          }), Q6(Ah.HeaderCloseButton, {
            "aria-label": "Dismiss",
            onClick: () => ce("close_button")
          })]
        })]
      }), B ? Q6(Ah.Body, {
        children: $An("div", {
          className: z.className,
          "data-component": "feedback-form-expanded-content",
          style: z.style,
          children: [u, G ? Q6($s, {
            color: "primary",
            size: "md",
            children: "Anything else?"
          }) : null, Q6("div", {
            className: Y.className,
            style: Y.style,
            children: Q6(m_, {
              layout: "textarea",
              size: "md",
              children: Q6(m_.Textarea, {
                ref: M,
                "aria-label": "Feedback comment",
                maxRows: 4,
                minRows: 2,
                onChange: oe,
                onKeyDown: le,
                onPointerDown: Z,
                placeholder: i ?? (G ? "Add a comment..." : "Tell us more..."),
                value: b
              })
            })
          })]
        })
      }) : null, B ? Q6(Ah.Footer, {
        primaryAction: Q6(Sr, {
          disabled: !f,
          kbs: Qmv(),
          onClick: X,
          tone: "plan",
          variant: "primary",
          children: "Submit"
        }),
        secondaryAction: Q6(Sr, {
          onClick: () => ce("skip_button"),
          children: "Skip"
        })
      }) : null]
    })
  });
}
function tgv(e) {
  const t = zBs(9),
    {
      categories: n
    } = e,
    i = Ghu("Categories");
  if (i.grouped || i.sentiment !== "down" || n.length === 0) return null;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    className: "ui-78zum5 ui-1a02dak ui-pkkfsy ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-18exw4b"
  }, t[0] = r) : r = t[0];
  const s = r;
  let o;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    className: "ui-jyslct ui-3nfvp2 ui-6s0dn4 ui-eq5yr9 ui-1m1144u ui-exx8yu ui-1yxiud8 ui-18d9i69 ui-yab65l ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-kf1tia ui-td3vr8 ui-141kqco ui-1pklmy2 ui-1h3bxu8 ui-17fyfba ui-121vkjk ui-1ywz0vy ui-1arpupx ui-kdartj ui-18r8qyb ui-1i4c3av ui-jbqb8w ui-1iuyybk ui-4fw7np ui-19aaqeu ui-7gh5u8 ui-n2mk8z ui-jb2p0i ui-1t35e8 ui-1pd3egz ui-y5h43f ui-o5v014 ui-uxw1ft ui-1ypdohk ui-1eaenvl ui-ohsvnc ui-r1ywvz ui-87ps6o"
  }, t[1] = o) : o = t[1];
  const a = o,
    c = s.className,
    l = s.style;
  let u;
  if (t[2] !== n || t[3] !== i) {
    let p;
    t[5] !== i ? (p = g => Q6("button", {
      type: "button",
      "aria-pressed": i.selectedCategories.has(g.id),
      className: a.className,
      "data-category-id": g.id,
      "data-selected": i.selectedCategories.has(g.id) || void 0,
      onClick: () => i.toggleCategory(g.id),
      style: a.style,
      children: g.label
    }, g.id), t[5] = i, t[6] = p) : p = t[6], u = n.map(p), t[2] = n, t[3] = i, t[4] = u;
  } else u = t[4];
  let h;
  return t[7] !== u ? (h = Q6("div", {
    className: c,
    "data-component": "feedback-form-categories",
    style: l,
    children: u
  }), t[7] = u, t[8] = h) : h = t[8], h;
}
function Vhu(e) {
  const t = zBs(11),
    {
      groups: n
    } = e,
    i = Ghu("CategoryGroups");
  if (!i.grouped || i.sentiment === null || i.sentiment === "up") return null;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    className: "ui-78zum5 ui-1a02dak ui-pkkfsy ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-18exw4b"
  }, t[0] = r) : r = t[0];
  const s = r;
  let o;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    className: "ui-jyslct ui-3nfvp2 ui-6s0dn4 ui-eq5yr9 ui-1m1144u ui-exx8yu ui-1yxiud8 ui-18d9i69 ui-yab65l ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-kf1tia ui-td3vr8 ui-141kqco ui-1pklmy2 ui-1h3bxu8 ui-17fyfba ui-121vkjk ui-1ywz0vy ui-1arpupx ui-kdartj ui-18r8qyb ui-1i4c3av ui-jbqb8w ui-1iuyybk ui-4fw7np ui-19aaqeu ui-7gh5u8 ui-n2mk8z ui-jb2p0i ui-1t35e8 ui-1pd3egz ui-y5h43f ui-o5v014 ui-uxw1ft ui-1ypdohk ui-1eaenvl ui-ohsvnc ui-r1ywvz ui-87ps6o"
  }, t[1] = o) : o = t[1];
  const a = o;
  let c;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    className: "ui-78zum5 ui-dt5ytf ui-ehausa"
  }, t[2] = c) : c = t[2];
  const l = c;
  let u;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "ui-78zum5 ui-dt5ytf ui-1oot3zn"
  }, t[3] = u) : u = t[3];
  const h = u,
    p = h.className,
    g = h.style;
  let f;
  if (t[4] !== i || t[5] !== n) {
    let b;
    t[7] !== i ? (b = y => {
      const w = i.groupSelections.get(y.id) ?? new Set();
      return $An("div", {
        className: l.className,
        "data-component": "feedback-form-category-group",
        "data-group-id": y.id,
        style: l.style,
        children: [Q6($s, {
          color: "primary",
          size: "md",
          children: y.prompt
        }), Q6("div", {
          className: s.className,
          "data-component": "feedback-form-category-group-options",
          style: s.style,
          children: y.categories.map(E => Q6("button", {
            type: "button",
            "aria-pressed": w.has(E.id),
            className: a.className,
            "data-category-id": E.id,
            "data-selected": w.has(E.id) || void 0,
            onClick: () => i.toggleGroupCategory(y.id, E.id),
            style: a.style,
            children: E.label
          }, E.id))
        })]
      }, y.id);
    }, t[7] = i, t[8] = b) : b = t[8], f = n.map(b), t[4] = i, t[5] = n, t[6] = f;
  } else f = t[6];
  let v;
  return t[9] !== f ? (v = Q6("div", {
    className: p,
    "data-component": "feedback-form-category-groups",
    style: g,
    children: f
  }), t[9] = f, t[10] = v) : v = t[10], v;
}
var YBs,
  HAn,
  qhu,
  x5i,
  ngv = W({
    "FeedbackForm.js"() {
      "use strict";

      I(), lX(), Sde(), mw(), Tf(), ODe(), L7t(), P3s(), pw(), YBs = Vmv(void 0), HAn = "none", qhu = [], x5i = {
        Root: Jmv,
        Categories: tgv,
        CategoryGroups: Vhu
      };
    }
  });
import * as zhu from "./react-runtime/react/esm-index-production.js";
function A5i() {
  const e = zhu.useContext(R5i);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: TabsRootContext is missing. Tabs parts must be placed within <Tabs.Root>." : G_(64));
  return e;
}
var R5i,
  WAn = W({
    "TabsRootContext.js"() {
      I(), Ey(), R5i = zhu.createContext(void 0), process.env.NODE_ENV !== "production" && (R5i.displayName = "TabsRootContext");
    }
  }),
  Khu,
  igv = W({
    "TabsRootDataAttributes.js"() {
      I(), Khu = "data-activation-direction";
    }
  }),
  N7t,
  GAn = W({
    "stateAttributesMapping.js"() {
      I(), igv(), N7t = {
        tabActivationDirection: e => ({
          [Khu]: e
        })
      };
    }
  });
import * as jX from "./react-runtime/react/esm-index-production.js";
import { jsx as Yhu } from "./react-runtime/react/esm-jsx-runtime-production.js";
function XBs(e, t) {
  for (const [n, i] of e.entries()) if (t === i.value) return n;
  return null;
}
function Xhu(e, t, n, i) {
  if (e == null || t == null) return "none";
  const [r, s, o] = n === "horizontal" ? ["left", "left", "right"] : ["top", "up", "down"],
    a = XBs(i, e),
    c = XBs(i, t);
  if (a == null || c == null) return a !== c && (typeof e == "number" || typeof e == "string") && typeof e == typeof t ? t > e ? o : s : "none";
  const l = a.getBoundingClientRect()[r],
    u = c.getBoundingClientRect()[r];
  return u < l ? s : u > l ? o : "none";
}
var M5i,
  Zhu = W({
    "TabsRoot.js"() {
      I(), n_e(), of(), ay(), mp(), d1n(), WAn(), GAn(), Zy(), i_(), M5i = jX.forwardRef(function (t, n) {
        const {
            className: i,
            defaultValue: r = 0,
            onValueChange: s,
            orientation: o = "horizontal",
            render: a,
            value: c,
            style: l,
            ...u
          } = t,
          h = t.defaultValue !== void 0,
          p = jX.useRef([]),
          [g, f] = jX.useState(() => new Map()),
          [v, b] = Nee({
            controlled: c,
            default: r,
            name: "Tabs",
            state: "value"
          }),
          y = c !== void 0,
          [w, E] = jX.useState(() => new Map()),
          x = jX.useRef(void 0),
          A = jX.useCallback(ue => XBs(w, ue), [w]),
          [M, D] = jX.useState(() => ({
            previousValue: v,
            tabActivationDirection: "none"
          })),
          {
            previousValue: L,
            tabActivationDirection: O
          } = M;
        let F = O,
          H = !1;
        L !== v && (F = Xhu(L, v, o, w), H = L != null && v != null && A(v) == null);
        const B = H ? L : v,
          G = L !== B || O !== F;
        Bl(() => {
          G && D({
            previousValue: B,
            tabActivationDirection: F
          });
        }, [B, G, F]);
        const j = Dl((ue, de) => {
            const pe = Xhu(v, ue, o, w);
            de.activationDirection = pe, s?.(ue, de), !de.isCanceled && b(ue);
          }),
          q = Dl((ue, de) => {
            s?.(ue, ih(de, void 0, void 0, {
              activationDirection: "none"
            }));
          }),
          z = Dl((ue, de) => (f(pe => {
            const fe = new Map(pe);
            return fe.set(ue, de), fe;
          }), () => {
            f(pe => {
              if (pe.get(ue) !== de) return pe;
              const fe = new Map(pe);
              return fe.delete(ue), fe;
            });
          })),
          Y = jX.useCallback(ue => g.get(ue), [g]),
          Z = jX.useCallback(ue => {
            for (const de of w.values()) if (ue === de.value) return de.id;
          }, [w]),
          X = jX.useMemo(() => ({
            getTabElementBySelectedValue: A,
            getTabIdByPanelValue: Z,
            getTabPanelIdByValue: Y,
            onValueChange: j,
            orientation: o,
            registerMountedTabPanel: z,
            setTabMap: E,
            tabActivationDirection: F,
            value: v
          }), [A, Z, Y, j, o, z, E, F, v]),
          K = jX.useMemo(() => {
            for (const ue of w.values()) if (ue.value === v) return ue;
          }, [w, v]),
          Q = jX.useMemo(() => {
            for (const ue of w.values()) if (!ue.disabled) return ue.value;
          }, [w]),
          te = jX.useRef(!h),
          ee = jX.useRef(r),
          ne = jX.useRef(h),
          oe = jX.useRef(!1);
        Bl(() => {
          if (y) return;
          function ue(me, Ce) {
            b(me), D({
              previousValue: me,
              tabActivationDirection: "none"
            }), q(me, Ce), te.current = !1;
          }
          if (w.size === 0) {
            oe.current && v !== null && !x.current?.isConnected && ue(null, Oys);
            return;
          }
          oe.current = !0, x.current = w.keys().next().value;
          const de = K?.disabled,
            pe = K == null && v !== null;
          if (!de && v === ee.current && (ne.current = !1), ne.current && de && v === ee.current) return;
          const fe = te.current;
          if (de || pe) {
            const me = Q ?? null;
            if (v === me) {
              te.current = !1;
              return;
            }
            let Ce = Oys;
            fe ? Ce = Fys : de && (Ce = Nys), ue(me, Ce);
            return;
          }
          fe && K != null && (q(v, Fys), te.current = !1);
        }, [Q, y, q, K, b, w, v]);
        const le = pp("div", t, {
          state: {
            orientation: o,
            tabActivationDirection: F
          },
          ref: n,
          props: u,
          stateAttributesMapping: N7t
        });
        return Yhu(R5i.Provider, {
          value: X,
          children: Yhu(u1n, {
            elementsRef: p,
            children: le
          })
        });
      }), process.env.NODE_ENV !== "production" && (M5i.displayName = "TabsRoot");
    }
  });
import * as Qhu from "./react-runtime/react/esm-index-production.js";
function Jhu() {
  const e = Qhu.useContext(D5i);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: TabsListContext is missing. TabsList parts must be placed within <Tabs.List>." : G_(65));
  return e;
}
var D5i,
  ZBs = W({
    "TabsListContext.js"() {
      I(), Ey(), D5i = Qhu.createContext(void 0), process.env.NODE_ENV !== "production" && (D5i.displayName = "TabsListContext");
    }
  });
import * as O7t from "./react-runtime/react/esm-index-production.js";
var P5i,
  epu = W({
    "TabsTab.js"() {
      I(), O6(), of(), ay(), TR(), mp(), JXl(), yOl(), oCn(), WAn(), GAn(), ZBs(), Zy(), fN(), P$(), i_(), P5i = O7t.forwardRef(function (t, n) {
        const {
            className: i,
            disabled: r = !1,
            render: s,
            value: o,
            id: a,
            nativeButton: c = !0,
            style: l,
            ...u
          } = t,
          {
            value: h,
            getTabPanelIdByValue: p,
            onValueChange: g,
            orientation: f,
            tabActivationDirection: v
          } = A5i(),
          {
            activateOnFocus: b,
            registerTabResizeObserverElement: y,
            tabsListElement: w
          } = Jhu(),
          {
            highlightedIndex: E,
            onHighlightedIndexChange: x
          } = sIi(),
          A = CR(a),
          M = O7t.useMemo(() => ({
            disabled: r,
            id: A,
            value: o
          }), [r, A, o]),
          {
            compositeProps: D,
            compositeRef: L,
            index: O
          } = bOl({
            metadata: M
          }),
          F = o === h,
          H = O7t.useRef(!1),
          B = O7t.useRef(null),
          G = Dl(oe => {
            B.current?.(), B.current = oe ? y(oe) : null;
          });
        Bl(() => {
          if (H.current) {
            H.current = !1;
            return;
          }
          if (!(F && O > -1 && E !== O)) return;
          const oe = w;
          if (oe != null) {
            const ce = eq($k(oe));
            if (ce && Gm(oe, ce)) return;
          }
          r || x(O);
        }, [F, O, E, x, r, w]);
        const {
            getButtonProps: j,
            buttonRef: q
          } = D$({
            disabled: r,
            native: c,
            focusableWhenDisabled: !0
          }),
          z = p(o),
          Y = O7t.useRef(!1),
          Z = O7t.useRef(!1);
        function X(oe) {
          g(o, ih(nL, oe.nativeEvent, void 0, {
            activationDirection: "none"
          }));
        }
        function K(oe) {
          F || r || X(oe);
        }
        function Q(oe) {
          F || r || b && (!Y.current || Z.current) && X(oe);
        }
        function te(oe) {
          if (F || r) return;
          Y.current = !0, Z.current = oe.button === 0;
          const ce = $k(oe.currentTarget);
          function le() {
            Y.current = !1, Z.current = !1, ce.removeEventListener("pointerup", le), ce.removeEventListener("pointercancel", le);
          }
          ce.addEventListener("pointerup", le), ce.addEventListener("pointercancel", le);
        }
        return pp("button", t, {
          state: {
            disabled: r,
            active: F,
            orientation: f,
            tabActivationDirection: v
          },
          ref: [n, q, L, G],
          props: [D, {
            role: "tab",
            "aria-controls": z,
            "aria-selected": F,
            id: A,
            onClick: K,
            onFocus: Q,
            onPointerDown: te,
            [rFi]: F ? "" : void 0,
            onKeyDownCapture() {
              H.current = !0;
            }
          }, u, j],
          stateAttributesMapping: N7t
        });
      }), process.env.NODE_ENV !== "production" && (P5i.displayName = "TabsTab");
    }
  }),
  tpu,
  rgv = W({
    "prehydrationScript.stub.js"() {
      I(), tpu = "";
    }
  });
function sgv() {
  return Bw;
}
function ogv() {
  return !1;
}
function agv() {
  return !0;
}
function cgv() {
  return h_t.useSyncExternalStore(sgv, ogv, agv);
}
var lgv = W({
  "useIsHydrating.js"() {
    I(), Jxi(), e0();
  }
});
import "./react-runtime/react/esm-index-production.js";
import { jsx as ugv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function dgv(e) {
  const {
      script: t
    } = e,
    {
      nonce: n
    } = eCl();
  return cgv() ? ugv("script", {
    nonce: n,
    dangerouslySetInnerHTML: {
      __html: t
    },
    suppressHydrationWarning: !0
  }) : null;
}
var hgv = W({
  "PrehydrationScript.js"() {
    I(), lgv(), nCl();
  }
});
function pgv(e, t) {
  const n = (t ?? kA(e).getComputedStyle(e)).transform;
  let i = 0,
    r = 0,
    s = 1;
  if (n && n !== "none") {
    const o = n.match(/matrix(?:3d)?\(([^)]+)\)/);
    if (o) {
      const a = o[1].split(", ").map(parseFloat);
      a.length === 6 ? (i = a[4], r = a[5], s = Math.sqrt(a[0] * a[0] + a[1] * a[1])) : a.length === 16 && (i = a[12], r = a[13], s = a[0]);
    }
  }
  return {
    x: i,
    y: r,
    scale: s
  };
}
var mgv = W({
    "getElementTransform.js"() {
      I(), Uw();
    }
  }),
  npu,
  ipu,
  rpu,
  spu,
  opu,
  apu,
  ggv = W({
    "TabsIndicatorCssVars.js"() {
      I(), npu = "--active-tab-left", ipu = "--active-tab-right", rpu = "--active-tab-top", spu = "--active-tab-bottom", opu = "--active-tab-width", apu = "--active-tab-height";
    }
  });
import * as QBs from "./react-runtime/react/esm-index-production.js";
import { jsxs as fgv, jsx as vgv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _gv(e, t) {
  const n = cpu(e),
    i = cpu(t);
  let r = n.left - i.left - t.clientLeft,
    s = n.top - i.top - t.clientTop,
    o = Gve(e);
  for (; Uk(o) && o !== t && !que(o);) r -= o.scrollLeft, s -= o.scrollTop, o = Gve(o);
  return {
    left: r,
    top: s
  };
}
function cpu(e) {
  let t = 0,
    n = 0,
    i = e;
  for (; i != null;) {
    t += i.offsetLeft, n += i.offsetTop;
    const r = i.offsetParent;
    r != null && (t += r.clientLeft, n += r.clientTop), i = r;
  }
  return {
    left: t,
    top: n
  };
}
function bgv(e) {
  const t = kA(e).getComputedStyle(e),
    {
      x: n,
      y: i
    } = pgv(e, t);
  let r = n,
    s = i;
  const {
    translate: o
  } = t;
  if (o && o !== "none") {
    const a = o.split(" ");
    r += lpu(a[0], e.offsetWidth), s += lpu(a[1], e.offsetHeight);
  }
  return {
    x: r,
    y: s
  };
}
function lpu(e, t) {
  if (!e) return 0;
  const n = parseFloat(e);
  return Number.isFinite(n) ? e.endsWith("%") ? n / 100 * t : n : 0;
}
var upu,
  dpu,
  JBs,
  L5i,
  hpu = W({
    "TabsIndicator.js"() {
      I(), Uw(), nSl(), rgv(), hgv(), mp(), phf(), mgv(), WAn(), GAn(), ZBs(), ggv(), dpu = {
        ...N7t,
        activeTabPosition: () => null,
        activeTabSize: () => null
      }, JBs = 2, L5i = QBs.forwardRef(function (t, n) {
        const {
            className: i,
            render: r,
            renderBeforeHydration: s = !1,
            style: o,
            ...a
          } = t,
          {
            getTabElementBySelectedValue: c,
            orientation: l,
            tabActivationDirection: u,
            value: h
          } = A5i(),
          {
            tabsListElement: p,
            registerIndicatorUpdateListener: g
          } = Jhu(),
          f = tSl();
        QBs.useEffect(() => g(f), [g, f]);
        let v = 0,
          b = 0,
          y = 0,
          w = 0,
          E = 0,
          x = 0,
          A = !1;
        if (h != null && p != null) {
          const B = c(h);
          if (B != null) {
            A = !0;
            const {
                width: G,
                height: j
              } = YTl(B),
              {
                width: q,
                height: z
              } = YTl(p),
              Y = B.getBoundingClientRect(),
              Z = p.getBoundingClientRect(),
              X = q > 0 ? Z.width / q : 1,
              K = z > 0 ? Z.height / z : 1,
              Q = _gv(B, p);
            v = Q.left, y = Q.top;
            const te = (Y.left - Z.left) / X + p.scrollLeft - p.clientLeft,
              ee = (Y.top - Z.top) / K + p.scrollTop - p.clientTop,
              ne = bgv(B);
            Math.abs(te - ne.x - v) <= JBs && Math.abs(ee - ne.y - y) <= JBs && (v = te, y = ee), E = G, x = j, b = p.scrollWidth - v - E, w = p.scrollHeight - y - x;
          }
        }
        const M = A ? {
            left: v,
            right: b,
            top: y,
            bottom: w
          } : null,
          D = A ? {
            width: E,
            height: x
          } : null,
          L = A ? {
            [npu]: `${v}px`,
            [ipu]: `${b}px`,
            [rpu]: `${y}px`,
            [spu]: `${w}px`,
            [opu]: `${E}px`,
            [apu]: `${x}px`
          } : void 0,
          O = A && E > 0 && x > 0,
          H = pp("span", t, {
            state: {
              orientation: l,
              activeTabPosition: M,
              activeTabSize: D,
              tabActivationDirection: u
            },
            ref: n,
            props: [{
              role: "presentation",
              style: L,
              hidden: !O
            }, a, {
              suppressHydrationWarning: !0
            }],
            stateAttributesMapping: dpu
          });
        return h == null ? null : fgv(QBs.Fragment, {
          children: [H, s && (upu || (upu = vgv(dgv, {
            script: tpu
          })))]
        });
      }), process.env.NODE_ENV !== "production" && (L5i.displayName = "TabsIndicator");
    }
  }),
  ppu,
  ygv = W({
    "TabsPanelDataAttributes.js"() {
      I(), ppu = "data-index";
    }
  });
import * as mpu from "./react-runtime/react/esm-index-production.js";
var gpu,
  e5s,
  Sgv = W({
    "TabsPanel.js"() {
      I(), _4t(), of(), TR(), JY(), pG(), a_e(), mp(), l4e(), GAn(), WAn(), ygv(), gpu = {
        ...N7t,
        ...tq
      }, e5s = mpu.forwardRef(function (t, n) {
        const {
            className: i,
            value: r,
            render: s,
            keepMounted: o = !1,
            style: a,
            ...c
          } = t,
          {
            value: l,
            getTabIdByPanelValue: u,
            orientation: h,
            tabActivationDirection: p,
            registerMountedTabPanel: g
          } = A5i(),
          f = CR(),
          {
            ref: v,
            index: b
          } = c4e(),
          y = r === l,
          {
            mounted: w,
            transitionStatus: E,
            setMounted: x
          } = o_e(y),
          A = !w,
          M = u(r),
          D = {
            hidden: A,
            orientation: h,
            tabActivationDirection: p,
            transitionStatus: E
          },
          L = mpu.useRef(null),
          O = pp("div", t, {
            state: D,
            ref: [n, v, L],
            props: [{
              "aria-labelledby": M,
              hidden: A,
              id: f,
              role: "tabpanel",
              tabIndex: y ? 0 : -1,
              inert: v4t(!y),
              [ppu]: b
            }, c],
            stateAttributesMapping: gpu
          });
        return hG({
          open: y,
          ref: L,
          onComplete() {
            y || x(!1);
          }
        }), Bl(() => {
          if (!(f == null || A && !o)) return g(r, f);
        }, [A, o, r, f, g]), o || w ? O : null;
      }), process.env.NODE_ENV !== "production" && (e5s.displayName = "TabsPanel");
    }
  });
import * as ESt from "./react-runtime/react/esm-index-production.js";
import { jsx as fpu } from "./react-runtime/react/esm-jsx-runtime-production.js";
var N5i,
  vpu = W({
    "TabsList.js"() {
      I(), ay(), of(), e0(), _8f(), GAn(), WAn(), ZBs(), N5i = ESt.forwardRef(function (t, n) {
        const {
            activateOnFocus: i = !1,
            className: r,
            loopFocus: s = !0,
            render: o,
            style: a,
            ...c
          } = t,
          {
            orientation: l,
            setTabMap: u,
            tabActivationDirection: h
          } = A5i(),
          [p, g] = ESt.useState(0),
          [f, v] = ESt.useState(null),
          b = ESt.useRef(new Set()),
          y = ESt.useRef(new Set()),
          w = ESt.useRef(null);
        Bl(() => {
          if (typeof ResizeObserver > "u") return;
          const L = new ResizeObserver(() => {
            b.current.forEach(O => {
              O();
            });
          });
          return w.current = L, f && L.observe(f), y.current.forEach(O => {
            L.observe(O);
          }), () => {
            L.disconnect(), w.current = null;
          };
        }, [f]);
        const E = Dl(L => (b.current.add(L), () => {
            b.current.delete(L);
          })),
          x = Dl(L => (y.current.add(L), w.current?.observe(L), () => {
            y.current.delete(L), w.current?.unobserve(L);
          })),
          A = {
            orientation: l,
            tabActivationDirection: h
          },
          M = {
            "aria-orientation": l === "vertical" ? "vertical" : void 0,
            role: "tablist"
          },
          D = ESt.useMemo(() => ({
            activateOnFocus: i,
            registerIndicatorUpdateListener: E,
            registerTabResizeObserverElement: x,
            tabsListElement: f
          }), [i, E, x, f]);
        return fpu(D5i.Provider, {
          value: D,
          children: fpu(v8f, {
            render: o,
            className: r,
            style: a,
            state: A,
            refs: [n, v],
            props: [M, c],
            stateAttributesMapping: N7t,
            highlightedIndex: p,
            enableHomeAndEndKeys: !0,
            loopFocus: s,
            orientation: l,
            onHighlightedIndexChange: g,
            onMapChange: u,
            disabledIndices: ZU
          })
        });
      }), process.env.NODE_ENV !== "production" && (N5i.displayName = "TabsList");
    }
  });
import { jsx as F7t, jsxs as _pu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as O5i } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as kgv, use as wgv } from "./react-runtime/react/esm-index-production.js";
function Cgv(e, t) {
  return e === "filter" || e === "underline" && t === "lg" ? "md" : "sm";
}
function bpu(e) {
  const t = wgv(n5s);
  if (t === null) throw new Error(`${e} must be used within Tabs.Root`);
  return t;
}
function Tgv(e) {
  const t = O5i(22);
  let n, i, r, s, o, a, c;
  t[0] !== e ? ({
    value: c,
    defaultValue: i,
    onValueChange: r,
    size: o,
    variant: a,
    children: n,
    ...s
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7]);
  const l = o === void 0 ? "md" : o,
    u = a === void 0 ? "default" : a;
  let h;
  t[8] !== l || t[9] !== u ? (h = {
    size: l,
    variant: u
  }, t[8] = l, t[9] = u, t[10] = h) : h = t[10];
  const p = h;
  let g;
  t[11] !== n || t[12] !== i || t[13] !== r || t[14] !== s || t[15] !== l || t[16] !== c || t[17] !== u ? (g = F7t(M5i, {
    ...s,
    value: c,
    defaultValue: i,
    onValueChange: r,
    "data-component": "tabs-root",
    "data-size": l,
    "data-variant": u,
    className: "ui-jp7ctv",
    children: n
  }), t[11] = n, t[12] = i, t[13] = r, t[14] = s, t[15] = l, t[16] = c, t[17] = u, t[18] = g) : g = t[18];
  let f;
  return t[19] !== p || t[20] !== g ? (f = F7t(n5s.Provider, {
    value: p,
    children: g
  }), t[19] = p, t[20] = g, t[21] = f) : f = t[21], f;
}