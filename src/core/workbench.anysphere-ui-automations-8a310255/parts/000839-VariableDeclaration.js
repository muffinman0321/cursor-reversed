var cEi = "--active-tab-left",
  lEi = "--active-tab-right",
  uEi = "--active-tab-top",
  dEi = "--active-tab-bottom",
  pEi = "--active-tab-width",
  mEi = "--active-tab-height",
  pPr,
  fEi = {
    ...Ube,
    activeTabPosition: i(() => null, "activeTabPosition"),
    activeTabSize: i(() => null, "activeTabSize")
  },
  mPr = 2,
  fPr = V8t.forwardRef(i(function (e, a) {
    const {
        className: s,
        render: l,
        renderBeforeHydration: u = !1,
        style: p,
        ...m
      } = e,
      {
        getTabElementBySelectedValue: b,
        orientation: g,
        tabActivationDirection: _,
        value: k
      } = qbe(),
      {
        tabsListElement: x,
        registerIndicatorUpdateListener: C
      } = pVt(),
      E = jRr();
    V8t.useEffect(() => C(E), [C, E]);
    let A = 0,
      $ = 0,
      I = 0,
      R = 0,
      M = 0,
      P = 0,
      j = !1;
    if (k != null && x != null) {
      const Z = b(k);
      if (Z != null) {
        j = !0;
        const {
            width: V,
            height: K
          } = Lbe(Z),
          {
            width: X,
            height: J
          } = Lbe(x),
          te = Z.getBoundingClientRect(),
          ne = x.getBoundingClientRect(),
          ie = X > 0 ? ne.width / X : 1,
          W = J > 0 ? ne.height / J : 1,
          oe = hPr(Z, x);
        A = oe.left, I = oe.top;
        const le = (te.left - ne.left) / ie + x.scrollLeft - x.clientLeft,
          Q = (te.top - ne.top) / W + x.scrollTop - x.clientTop,
          ce = gPr(Z);
        Math.abs(le - ce.x - A) <= mPr && Math.abs(Q - ce.y - I) <= mPr && (A = le, I = Q), M = V, P = K, $ = x.scrollWidth - A - M, R = x.scrollHeight - I - P;
      }
    }
    const L = j ? {
        left: A,
        right: $,
        top: I,
        bottom: R
      } : null,
      z = j ? {
        width: M,
        height: P
      } : null,
      B = j ? {
        [cEi]: `${A}px`,
        [lEi]: `${$}px`,
        [uEi]: `${I}px`,
        [dEi]: `${R}px`,
        [pEi]: `${M}px`,
        [mEi]: `${P}px`
      } : void 0,
      F = j && M > 0 && P > 0,
      H = Ui("span", e, {
        state: {
          orientation: g,
          activeTabPosition: L,
          activeTabSize: z,
          tabActivationDirection: _
        },
        ref: a,
        props: [{
          role: "presentation",
          style: B,
          hidden: !F
        }, m, {
          suppressHydrationWarning: !0
        }],
        stateAttributesMapping: fEi
      });
    return k == null ? null : agi(V8t.Fragment, {
      children: [H, u && (pPr || (pPr = igi(uPr, {
        script: oEi
      })))]
    });
  }, "TabsIndicator"));
fPr.displayName = "TabsIndicator";
function hPr(r, e) {
  const a = fVt(r),
    s = fVt(e);
  let l = a.left - s.left - e.clientLeft,
    u = a.top - s.top - e.clientTop,
    p = n3(r);
  for (; bc(p) && p !== e && !Y_(p);) l -= p.scrollLeft, u -= p.scrollTop, p = n3(p);
  return {
    left: l,
    top: u
  };
}
i(hPr, "getLayoutOffset");
function fVt(r) {
  let e = 0,
    a = 0,
    s = r;
  for (; s != null;) {
    e += s.offsetLeft, a += s.offsetTop;
    const l = s.offsetParent;
    l != null && (e += l.clientLeft, a += l.clientTop), s = l;
  }
  return {
    left: e,
    top: a
  };
}
i(fVt, "getCumulativeOffset");
function gPr(r) {
  const e = nd(r).getComputedStyle(r),
    {
      x: a,
      y: s
    } = dPr(r, e);
  let l = a,
    u = s;
  const {
    translate: p
  } = e;
  if (p && p !== "none") {
    const m = p.split(" ");
    l += hVt(m[0], r.offsetWidth), u += hVt(m[1], r.offsetHeight);
  }
  return {
    x: l,
    y: u
  };
}
i(gPr, "getActiveTabTranslation");
function hVt(r, e) {
  if (!r) return 0;
  const a = parseFloat(r);
  return Number.isFinite(a) ? r.endsWith("%") ? a / 100 * e : a : 0;
}
i(hVt, "resolveTranslateLength"), Co(), Xm(), Gi(), zS();
var hEi = "data-index",
  WEa = NWt.startingStyle,
  HEa = NWt.endingStyle,
  gEi = {
    ...Ube,
    ...lv
  },
  bPr = cZn.forwardRef(i(function (e, a) {
    const {
        className: s,
        value: l,
        render: u,
        keepMounted: p = !1,
        style: m,
        ...b
      } = e,
      {
        value: g,
        getTabIdByPanelValue: _,
        orientation: k,
        tabActivationDirection: x,
        registerMountedTabPanel: C
      } = qbe(),
      E = um(),
      {
        ref: A,
        index: $
      } = vC(),
      I = l === g,
      {
        mounted: R,
        transitionStatus: M,
        setMounted: P
      } = xw(I),
      j = !R,
      L = _(l),
      z = {
        hidden: j,
        orientation: k,
        tabActivationDirection: x,
        transitionStatus: M
      },
      B = cZn.useRef(null),
      F = Ui("div", e, {
        state: z,
        ref: [a, A, B],
        props: [{
          "aria-labelledby": L,
          hidden: j,
          id: E,
          role: "tabpanel",
          tabIndex: I ? 0 : -1,
          inert: UQ(!I),
          [hEi]: $
        }, b],
        stateAttributesMapping: gEi
      });
    return jb({
      open: I,
      ref: B,
      onComplete() {
        I || P(!1);
      }
    }), Lr(() => {
      if (!(E == null || j && !p)) return C(l, E);
    }, [j, p, l, E, C]), p || R ? F : null;
  }, "TabsPanel"));
bPr.displayName = "TabsPanel", yc(), Co(), Ol(), Ol();
function kDe(r) {
  return r == null || r.hasAttribute("disabled") || r.getAttribute("aria-disabled") === "true";
}
i(kDe, "isElementDisabled"), yc(), _C(), Co(), Ol(), ou();
var gVt = "ArrowUp",
  bVt = "ArrowDown",
  yVt = "ArrowLeft",
  wVt = "ArrowRight",
  _Vt = "Home",
  vVt = "End",
  kVt = new Set([gVt, bVt, yVt, wVt, _Vt, vVt]),
  bEi = "Shift",
  yEi = [bEi, "Control", "Alt", "Meta"];
function yPr(r) {
  return bc(r) && r.tagName === "INPUT";
}
i(yPr, "isInputElement");
function xVt(r) {
  return !!(yPr(r) && r.selectionStart != null || bc(r) && r.tagName === "TEXTAREA");
}
i(xVt, "isNativeInput");
function CVt(r, e, a, s) {
  if (!r || !e || !e.scrollTo) return;
  let l = r.scrollLeft,
    u = r.scrollTop;
  const p = r.clientWidth < r.scrollWidth,
    m = r.clientHeight < r.scrollHeight;
  if (p && s !== "vertical") {
    const b = SVt(r, e, "left"),
      g = Gbe(r),
      _ = Gbe(e);
    a === "ltr" && (b + e.offsetWidth + _.scrollMarginRight > r.scrollLeft + r.clientWidth - g.scrollPaddingRight ? l = b + e.offsetWidth + _.scrollMarginRight - r.clientWidth + g.scrollPaddingRight : b - _.scrollMarginLeft < r.scrollLeft + g.scrollPaddingLeft && (l = b - _.scrollMarginLeft - g.scrollPaddingLeft)), a === "rtl" && (b - _.scrollMarginLeft < r.scrollLeft + g.scrollPaddingLeft ? l = b - _.scrollMarginLeft - g.scrollPaddingLeft : b + e.offsetWidth + _.scrollMarginRight > r.scrollLeft + r.clientWidth - g.scrollPaddingRight && (l = b + e.offsetWidth + _.scrollMarginRight - r.clientWidth + g.scrollPaddingRight));
  }
  if (m && s !== "horizontal") {
    const b = SVt(r, e, "top"),
      g = Gbe(r),
      _ = Gbe(e);
    b - _.scrollMarginTop < r.scrollTop + g.scrollPaddingTop ? u = b - _.scrollMarginTop - g.scrollPaddingTop : b + e.offsetHeight + _.scrollMarginBottom > r.scrollTop + r.clientHeight - g.scrollPaddingBottom && (u = b + e.offsetHeight + _.scrollMarginBottom - r.clientHeight + g.scrollPaddingBottom);
  }
  r.scrollTo({
    left: l,
    top: u,
    behavior: "auto"
  });
}
i(CVt, "scrollIntoViewIfNeeded");
function SVt(r, e, a) {
  const s = a === "left" ? "offsetLeft" : "offsetTop";
  let l = 0;
  for (; e.offsetParent && (l += e[s], e.offsetParent !== r);) e = e.offsetParent;
  return l;
}
i(SVt, "getOffset");
function Gbe(r) {
  const e = getComputedStyle(r);
  return {
    scrollMarginTop: parseFloat(e.scrollMarginTop) || 0,
    scrollMarginRight: parseFloat(e.scrollMarginRight) || 0,
    scrollMarginBottom: parseFloat(e.scrollMarginBottom) || 0,
    scrollMarginLeft: parseFloat(e.scrollMarginLeft) || 0,
    scrollPaddingTop: parseFloat(e.scrollPaddingTop) || 0,
    scrollPaddingRight: parseFloat(e.scrollPaddingRight) || 0,
    scrollPaddingBottom: parseFloat(e.scrollPaddingBottom) || 0,
    scrollPaddingLeft: parseFloat(e.scrollPaddingLeft) || 0
  };
}
i(Gbe, "getStyles");
function wPr(r) {
  const {
      loopFocus: e = !0,
      orientation: a = "both",
      grid: s,
      onLoop: l,
      direction: u,
      highlightedIndex: p,
      onHighlightedIndexChange: m,
      rootRef: b,
      enableHomeAndEndKeys: g = !1,
      stopEventPropagation: _,
      disabledIndices: k,
      modifierKeys: x = w0
    } = r,
    [C, E] = $pe.useState(0),
    A = s != null,
    $ = $pe.useRef(null),
    I = J_($, b),
    R = $pe.useRef([]),
    M = $pe.useRef(!1),
    P = $pe.useRef(null),
    j = p ?? C,
    L = Hr((H, Z = !1) => {
      if (P.current = R.current[H] ?? null, (m ?? E)(H), Z) {
        const V = R.current[H];
        CVt($.current, V, u, a);
      }
    }),
    z = Hr(H => {
      if (H.size === 0) return;
      if (M.current) {
        const X = R.current,
          J = X.indexOf(P.current);
        if (J === -1) {
          const te = X[j];
          !te || M$(X, j, k) ? L(_Pr(X, k)) : P.current = te;
        } else J !== j && L(J);
        return;
      }
      M.current = !0;
      const Z = Array.from(H.keys()),
        V = Z.find(X => X?.hasAttribute(vDe)) ?? null,
        K = V ? H.get(V)?.index ?? -1 : -1;
      if (K !== -1) L(K);else if (M$(Z, j, k)) {
        const X = Pb(Z, {
          disabledIndices: k
        });
        R$(Z, X) || L(X);
      }
      CVt($.current, V, u, a);
    });
  Lr(() => {
    if (k == null || p != null || !M.current) return;
    const H = R.current;
    if (M$(H, j, k)) {
      const Z = Pb(H, {
        disabledIndices: k
      });
      R$(H, Z) || L(Z);
    }
  }, [k, p, j, R, L]);
  const B = Hr((H, Z, V) => l ? l(H, Z, V, R) : V),
    F = Hr(H => {
      const Z = H.key === _Vt || H.key === vVt;
      if (!kVt.has(H.key) || !g && Z || vPr(H, x) || !$.current) return;
      const K = u === "rtl",
        X = K ? yVt : wVt,
        J = K ? wVt : yVt,
        te = a === "vertical" ? bVt : X,
        ne = a === "vertical" ? gVt : J,
        ie = Mf(H.nativeEvent);
      if (ie != null && xVt(ie) && !kDe(ie)) {
        const de = ie.selectionStart,
          pe = ie.selectionEnd,
          ye = ie.value;
        if (de == null || H.shiftKey || de !== pe || H.key !== ne && de < ye.length || H.key !== te && de > 0) return;
      }
      let W = j;
      const oe = _be(R, k),
        le = zLe(R, k);
      s != null && (W = s({
        disabledIndices: k,
        elementsRef: R,
        event: H,
        highlightedIndex: j,
        loopFocus: e,
        maxIndex: le,
        minIndex: oe,
        onLoop: B,
        orientation: a,
        rtl: K
      }));
      const Q = a !== "vertical" && H.key === X || a !== "horizontal" && H.key === bVt,
        ce = a !== "vertical" && H.key === J || a !== "horizontal" && H.key === gVt;
      g && (H.key === _Vt ? W = oe : H.key === vVt && (W = le)), W === j && (Q || ce) && (e && W === le && Q ? (W = oe, l && (W = l(H, j, W, R))) : e && W === oe && ce ? (W = le, l && (W = l(H, j, W, R))) : W = Pb(R.current, {
        startingIndex: W,
        decrement: ce,
        disabledIndices: k
      })), W !== j && !R$(R.current, W) && (_ && H.stopPropagation(), (A || Z || Q || ce) && H.preventDefault(), L(W, !0), queueMicrotask(() => {
        R.current[W]?.focus();
      }));
    });
  return {
    props: {
      ref: I,
      onFocus(H) {
        const Z = $.current,
          V = Mf(H.nativeEvent);
        !Z || V == null || !xVt(V) || V.setSelectionRange(0, V.value.length);
      },
      onKeyDown: F
    },
    highlightedIndex: j,
    onHighlightedIndexChange: L,
    elementsRef: R,
    onMapChange: z,
    relayKeyboardEvent: F
  };
}
i(wPr, "useCompositeRoot");
function _Pr(r, e) {
  let a = -1;
  for (let s = 0; s < r.length; s += 1) {
    const l = r[s];
    if (!(!l || M$(r, s, e))) {
      if (l.hasAttribute(vDe)) return s;
      a === -1 && (a = s);
    }
  }
  return Math.max(a, 0);
}
i(_Pr, "getFallbackIndex");
function vPr(r, e) {
  for (const a of yEi) if (!e.includes(a) && r.getModifierState(a)) return !0;
  return !1;
}
i(vPr, "isModifierKeySet"), Wme(), Gi(), tP();
function kPr(r) {
  const {
      render: e,
      className: a,
      style: s,
      refs: l = w0,
      props: u = w0,
      state: p = yl,
      stateAttributesMapping: m,
      highlightedIndex: b,
      onHighlightedIndexChange: g,
      orientation: _,
      grid: k,
      loopFocus: x,
      onLoop: C,
      enableHomeAndEndKeys: E,
      onMapChange: A,
      stopEventPropagation: $ = !0,
      rootRef: I,
      disabledIndices: R,
      modifierKeys: M,
      highlightItemOnHover: P = !1,
      tag: j = "div",
      ...L
    } = r,
    z = Bd(),
    {
      props: B,
      highlightedIndex: F,
      onHighlightedIndexChange: q,
      elementsRef: H,
      onMapChange: Z,
      relayKeyboardEvent: V
    } = wPr({
      grid: k,
      loopFocus: x,
      onLoop: C,
      orientation: _,
      highlightedIndex: b,
      onHighlightedIndexChange: g,
      rootRef: I,
      stopEventPropagation: $,
      enableHomeAndEndKeys: E,
      direction: z,
      disabledIndices: R,
      modifierKeys: M
    }),
    K = Ui(j, r, {
      state: p,
      ref: l,
      props: [B, ...u, L],
      stateAttributesMapping: m
    }),
    X = ogi.useMemo(() => ({
      highlightedIndex: F,
      onHighlightedIndexChange: q,
      highlightItemOnHover: P,
      relayKeyboardEvent: V
    }), [F, q, P, V]);
  return lZn(PIe.Provider, {
    value: X,
    children: lZn(Nq, {
      elementsRef: H,
      onMapChange: i(J => {
        A?.(J), Z(J);
      }, "onMapChange"),
      children: K
    })
  });
}
i(kPr, "CompositeRoot");
var xPr = Fz.forwardRef(i(function (e, a) {
  const {
      activateOnFocus: s = !1,
      className: l,
      loopFocus: u = !0,
      render: p,
      style: m,
      ...b
    } = e,
    {
      orientation: g,
      setTabMap: _,
      tabActivationDirection: k
    } = qbe(),
    [x, C] = Fz.useState(0),
    [E, A] = Fz.useState(null),
    $ = Fz.useRef(new Set()),
    I = Fz.useRef(new Set()),
    R = Fz.useRef(null);
  Lr(() => {
    if (typeof ResizeObserver > "u") return;
    const B = new ResizeObserver(() => {
      $.current.forEach(F => {
        F();
      });
    });
    return R.current = B, E && B.observe(E), I.current.forEach(F => {
      B.observe(F);
    }), () => {
      B.disconnect(), R.current = null;
    };
  }, [E]);
  const M = Hr(B => ($.current.add(B), () => {
      $.current.delete(B);
    })),
    P = Hr(B => (I.current.add(B), R.current?.observe(B), () => {
      I.current.delete(B), R.current?.unobserve(B);
    })),
    j = {
      orientation: g,
      tabActivationDirection: k
    },
    L = {
      "aria-orientation": g === "vertical" ? "vertical" : void 0,
      role: "tablist"
    },
    z = Fz.useMemo(() => ({
      activateOnFocus: s,
      registerIndicatorUpdateListener: M,
      registerTabResizeObserverElement: P,
      tabsListElement: E
    }), [s, M, P, E]);
  return uZn(dVt.Provider, {
    value: z,
    children: uZn(kPr, {
      render: p,
      className: l,
      style: m,
      state: j,
      refs: [a, A],
      props: [L, b],
      stateAttributesMapping: Ube,
      highlightedIndex: x,
      enableHomeAndEndKeys: !0,
      loopFocus: u,
      orientation: g,
      onHighlightedIndexChange: C,
      onMapChange: _,
      disabledIndices: w0
    })
  });
}, "TabsList"));
xPr.displayName = "TabsList", zo(), g1();
var xDe = {
    base: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kB7OPa: "ui-9f619",
      k7Eaqz: "ui-euugli",
      ks0D6T: "ui-193iq5w",
      $$css: !0
    },
    wrap: {
      kwnvtZ: "ui-1a02dak",
      $$css: !0
    },
    scroll: {
      k1xSpc: "ui-78zum5",
      kzQI83: "ui-1iyjqo2",
      kmuXW: "ui-s83m0k",
      kCS8Yb: "ui-1t1x2f9",
      k7Eaqz: "ui-euugli",
      kzqmXN: "ui-h8yej3",
      kXHlph: "ui-w2csxc",
      kORKVm: "ui-10wlt62",
      k5wCbM: "ui-1rohswg",
      kAnDOJ: "ui-6ehuon",
      kLKAdn: "ui-f6zju3",
      kpe85a: "ui-g31tg3",
      kGO01o: "ui-cnij5n",
      kE3dHu: "ui-43mhey",
      keoZOQ: "ui-1f5salc",
      km5ZXQ: "ui-9s89bp",
      k1K539: "ui-xp2yxc",
      koQZXg: "ui-1l8xd8c",
      katHQp: "ui-1ulo7a8",
      kOuLrU: "ui-fk6m8",
      $$css: !0
    },
    underline: {
      k1xSpc: "ui-78zum5",
      kVAEAm: "ui-1n2onr6",
      kGNEyG: "ui-1qjc9v5",
      kzqmXN: "ui-h8yej3",
      kt9PQ7: "ui-so031l",
      kfdmCh: "ui-1q0q8m5",
      kL6WhQ: "ui-17fyfba",
      $$css: !0
    }
  },
  wEi = {
    sm: {
      kOIVth: "ui-137clkk",
      $$css: !0
    },
    md: {
      kOIVth: "ui-pkkfsy",
      $$css: !0
    }
  },
  _Ei = {
    sm: {
      kOIVth: "ui-1oot3zn",
      $$css: !0
    },
    md: {
      kOIVth: "ui-1jlwbde",
      $$css: !0
    }
  };
function CPr(r, e) {
  return r === "filter" || r === "underline" && e === "lg" ? "md" : "sm";
}
i(CPr, "defaultListSpacing");
var SPr = {
    base: {
      kysU6D: "ui-jyslct",
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kjj79g: "ui-l56j7k",
      kB7OPa: "ui-9f619",
      kVAEAm: "ui-1n2onr6",
      kmuXW: "ui-2lah0s",
      khDVqt: "ui-uxw1ft",
      kMv6JI: "ui-jb2p0i",
      k63SB2: "ui-1pd3egz",
      kMwMTN: "ui-19aaqeu ui-1qp4pc4 ui-1gfq6vl",
      kWkggS: "ui-jbqb8w",
      ksu8eU: "ui-ng3xce",
      kaIpWk: "ui-1i4c3av",
      kkrTdU: "ui-1ypdohk ui-mh7c9n",
      kSiTet: "ui-1hc1fzr ui-1szrgyu",
      kFalU9: "ui-ggy1nq",
      kOIVth: "ui-11twubx",
      kMnn75: "ui-krqix3",
      kMeerF: "ui-1k57tk5 ui-784prv",
      k3XXqK: "ui-1t137rt ui-9v5kkp",
      kInvED: "ui-1wfwxd8 ui-7s97pk",
      kjBf7l: "ui-1uczgqu ui-1725o6r",
      k1ekBW: "ui-1gbuem2",
      kIyJzY: "ui-g3p6pi ui-sagj69",
      kAMwcw: "ui-6ekqhr",
      $$css: !0
    },
    default: {
      kWkggS: "ui-jbqb8w ui-q24i1q ui-x05fgs",
      $$css: !0
    },
    filter: {
      kaIpWk: "ui-1e1y6u3",
      kAzted: "ui-4jlmx6",
      kMwMTN: "ui-19aaqeu ui-1t93vz6 ui-t6ogrd",
      kWkggS: "ui-jbqb8w ui-1834tr1 ui-d9g367",
      k63SB2: "ui-1yl5bsf",
      $$css: !0
    },
    underline: {
      kaIpWk: "ui-2u8bby",
      kWkggS: "ui-jbqb8w",
      kMwMTN: "ui-19aaqeu ui-1qp4pc4 ui-1gfq6vl",
      $$css: !0
    }
  },
  vEi = {
    sm: {
      kLKAdn: "ui-493x5y",
      kpe85a: "ui-17v7654",
      kGO01o: "ui-b6dno7",
      kE3dHu: "ui-1lfpczk",
      $$css: !0
    },
    md: {
      kLKAdn: "ui-1gv78wz",
      kpe85a: "ui-1yxiud8",
      kGO01o: "ui-1cea8gx",
      kE3dHu: "ui-yab65l",
      $$css: !0
    },
    lg: {
      kLKAdn: "ui-1to6kjf",
      kpe85a: "ui-16b7oty",
      kGO01o: "ui-5wifs",
      kE3dHu: "ui-o7x2bt",
      $$css: !0
    }
  },
  kEi = {
    sm: {
      kLKAdn: "ui-13ly8rp",
      kpe85a: "ui-14ndyrl",
      kGO01o: "ui-1xlntvz",
      kE3dHu: "ui-1e7ydrk",
      $$css: !0
    },
    md: {
      kLKAdn: "ui-13ly8rp",
      kpe85a: "ui-14ndyrl",
      kGO01o: "ui-1xlntvz",
      kE3dHu: "ui-1e7ydrk",
      $$css: !0
    },
    lg: {
      kLKAdn: "ui-oyc9vk",
      kpe85a: "ui-14ndyrl",
      kGO01o: "ui-2lprc",
      kE3dHu: "ui-1e7ydrk",
      $$css: !0
    }
  },
  EPr = sgi(null);
function EVt(r) {
  const e = cgi(EPr);
  if (e === null) throw new Error(`${r} must be used within Tabs.Root`);
  return e;
}
i(EVt, "useTabsContext");
function APr(r) {
  const e = $Te(22);
  let a, s, l, u, p, m, b;
  e[0] !== r ? ({
    value: b,
    defaultValue: s,
    onValueChange: l,
    size: p,
    variant: m,
    children: a,
    ...u
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7]);
  const g = p === void 0 ? "md" : p,
    _ = m === void 0 ? "default" : m;
  let k;
  e[8] !== g || e[9] !== _ ? (k = {
    size: g,
    variant: _
  }, e[8] = g, e[9] = _, e[10] = k) : k = e[10];
  const x = k;
  let C;
  e[11] !== a || e[12] !== s || e[13] !== l || e[14] !== u || e[15] !== g || e[16] !== b || e[17] !== _ ? (C = FX(h8.Root, {
    ...u,
    value: b,
    defaultValue: s,
    onValueChange: l,
    "data-component": "tabs-root",
    "data-size": g,
    "data-variant": _,
    className: "ui-jp7ctv",
    children: a
  }), e[11] = a, e[12] = s, e[13] = l, e[14] = u, e[15] = g, e[16] = b, e[17] = _, e[18] = C) : C = e[18];
  let E;
  return e[19] !== x || e[20] !== C ? (E = FX(EPr.Provider, {
    value: x,
    children: C
  }), e[19] = x, e[20] = C, e[21] = E) : E = e[21], E;
}
i(APr, "TabsRoot");
function TPr(r) {
  const e = $Te(30);
  let a, s, l, u, p, m, b;
  e[0] !== r ? ({
    activateOnFocus: a,
    spacing: m,
    wrap: b,
    overflow: l,
    rootStyle: p,
    children: s,
    ...u
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7]);
  const g = b === void 0 ? !1 : b,
    _ = EVt("Tabs.List");
  let k;
  e[8] !== _.size || e[9] !== _.variant || e[10] !== m ? (k = m ?? CPr(_.variant, _.size), e[8] = _.size, e[9] = _.variant, e[10] = m, e[11] = k) : k = e[11];
  const x = k,
    C = l ?? (g ? "wrap" : void 0),
    E = C === "wrap" && _.variant !== "underline",
    A = C === "scroll",
    $ = _.variant,
    I = E ? "true" : void 0,
    R = A ? "scroll" : E ? "wrap" : void 0,
    M = A ? "none" : void 0;
  let P;
  e[12] !== _.variant || e[13] !== x || e[14] !== p || e[15] !== A || e[16] !== E ? (P = _n(xDe.base, _.variant === "underline" && xDe.underline, _.variant === "underline" ? _Ei[x] : wEi[x], E && xDe.wrap, A && xDe.scroll, p), e[12] = _.variant, e[13] = x, e[14] = p, e[15] = A, e[16] = E, e[17] = P) : P = e[17];
  let j;
  e[18] !== _.variant ? (j = _.variant === "underline" ? FX(h8.Indicator, {
    "data-component": "tabs-underline-indicator",
    className: "ui-10l6tqk ui-1vjfegm ui-47corl ui-9f619 ui-vbikie ui-offw1 ui-jm9jq1 ui-qmqy1e ui-mak4db ui-1ym43eq ui-1bqoo3p ui-sagj69 ui-1tkypeg"
  }) : null, e[18] = _.variant, e[19] = j) : j = e[19];
  let L;
  return e[20] !== a || e[21] !== s || e[22] !== _.variant || e[23] !== u || e[24] !== I || e[25] !== R || e[26] !== M || e[27] !== P || e[28] !== j ? (L = dZn(h8.List, {
    ...u,
    activateOnFocus: a,
    "data-component": "tabs-list",
    "data-variant": $,
    "data-wrap": I,
    "data-overflow": R,
    "data-native-scrollbar": M,
    ...P,
    children: [s, j]
  }), e[20] = a, e[21] = s, e[22] = _.variant, e[23] = u, e[24] = I, e[25] = R, e[26] = M, e[27] = P, e[28] = j, e[29] = L) : L = e[29], L;
}
i(TPr, "TabsList");
function $Pr(r) {
  const e = $Te(25);
  let a, s, l, u, p, m;
  e[0] !== r ? ({
    value: m,
    secondaryLabel: p,
    href: s,
    rootStyle: u,
    children: a,
    ...l
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6]);
  const b = EVt("Tabs.Item");
  let g;
  e[7] !== s ? (g = s === void 0 ? void 0 : $ => FX("a", {
    ...$,
    href: s
  }), e[7] = s, e[8] = g) : g = e[8];
  const _ = s === void 0,
    k = b.size,
    x = b.variant;
  let C;
  e[9] !== b.size || e[10] !== b.variant || e[11] !== u ? (C = _n(SPr.base, b.size === "sm" ? Fy.root : hw.root, b.variant === "underline" ? kEi[b.size] : vEi[b.size], SPr[b.variant], b.variant === "filter" && OTt.root, u), e[9] = b.size, e[10] = b.variant, e[11] = u, e[12] = C) : C = e[12];
  let E;
  e[13] !== p ? (E = p != null ? FX("span", {
    className: "ui-2lah0s ui-4b2ntj",
    children: p
  }) : null, e[13] = p, e[14] = E) : E = e[14];
  let A;
  return e[15] !== a || e[16] !== b.size || e[17] !== b.variant || e[18] !== l || e[19] !== g || e[20] !== _ || e[21] !== C || e[22] !== E || e[23] !== m ? (A = dZn(h8.Tab, {
    ...l,
    value: m,
    render: g,
    nativeButton: _,
    "data-component": "tabs-item",
    "data-size": k,
    "data-variant": x,
    ...C,
    children: [a, E]
  }), e[15] = a, e[16] = b.size, e[17] = b.variant, e[18] = l, e[19] = g, e[20] = _, e[21] = C, e[22] = E, e[23] = m, e[24] = A) : A = e[24], A;
}
i($Pr, "TabsItem");
function IPr(r) {
  const e = $Te(9);
  let a, s, l;
  e[0] !== r ? ({
    value: l,
    fill: s,
    ...a
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l) : (a = e[1], s = e[2], l = e[3]);
  const u = s === void 0 ? !1 : s;
  let p;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    0: {},
    1: {
      className: "ui-78zum5 ui-1kd3hbs ui-euugli ui-2lwn1j ui-1iyjqo2 ui-dt5ytf"
    }
  }, e[4] = p) : p = e[4];
  const m = p[!!u << 0];
  let b;
  return e[5] !== a || e[6] !== m || e[7] !== l ? (b = FX(h8.Panel, {
    ...a,
    value: l,
    "data-component": "tabs-panel",
    "data-value": l,
    ...m
  }), e[5] = a, e[6] = m, e[7] = l, e[8] = b) : b = e[8], b;
}
i(IPr, "TabsPanel");
var n6 = {
  Root: APr,
  List: TPr,
  Item: $Pr,
  Panel: IPr
};
Li();
function NPr(r) {
  const {
      availableWidth: e,
      itemWidths: a,
      gap: s,
      triggerWidth: l
    } = r,
    u = a.length;
  let p = 0;
  for (let m = 0; m < u; m += 1) p += a[m] + (m > 0 ? s : 0);
  if (r.alwaysReserveTrigger && (p += (u > 0 ? s : 0) + l), p <= e) return u;
  for (let m = u - 1; m >= 0; m -= 1) {
    let b = l;
    for (let g = 0; g < m; g += 1) b += a[g] + s;
    if (b <= e) return m;
  }
  return 0;
}
i(NPr, "computeTrailingVisibleCount");
function RPr(r) {
  const {
      itemsKey: e,
      triggerWidth: a,
      alwaysReserveTrigger: s = !1
    } = r,
    l = NTe(null),
    u = NTe(null),
    p = NTe(a);
  p.current = a;
  const m = NTe(s);
  m.current = s;
  const [b, g] = ugi({
    key: e,
    visibleCount: Number.POSITIVE_INFINITY
  });
  return b.key !== e && g({
    key: e,
    visibleCount: Number.POSITIVE_INFINITY
  }), lgi(() => {
    const _ = l.current;
    if (!_) return;
    const k = _.parentElement ?? _;
    if (u.current?.key !== e) {
      const A = Array.from(_.querySelectorAll(":scope > [data-measure]"));
      if (A.length === 0) return;
      const $ = getComputedStyle(_);
      u.current = {
        key: e,
        items: A.map(I => I.offsetWidth),
        gap: parseFloat($.gap) || 0
      };
    }
    const x = i(() => {
      const A = u.current;
      if (!A) return;
      const $ = NPr({
        availableWidth: k.clientWidth,
        itemWidths: A.items,
        gap: A.gap,
        triggerWidth: p.current,
        alwaysReserveTrigger: m.current
      });
      g(I => I.visibleCount === $ ? I : {
        ...I,
        visibleCount: $
      });
    }, "recalculate");
    if (x(), typeof ResizeObserver > "u") return;
    let C;
    const E = new ResizeObserver(() => {
      C !== void 0 && cancelAnimationFrame(C), C = requestAnimationFrame(() => {
        C = void 0, x();
      });
    });
    return E.observe(k), () => {
      E.disconnect(), C !== void 0 && cancelAnimationFrame(C);
    };
  }, [e]), {
    containerRef: l,
    visibleCount: b.visibleCount
  };
}
i(RPr, "useTrailingCollapsibleOverflow"), C$t(), zo(), MTt(), E$t(), PTt(), DTt(), td(), vnr(), uIe(), Aa(), xnr(), K_(), g1();
var MPr = {
    content: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kjj79g: "ui-l56j7k",
      kOIVth: "ui-pkkfsy",
      k63SB2: "ui-20ajya",
      khDVqt: "ui-uxw1ft",
      kfSwDN: "ui-87ps6o",
      k9WMMc: "ui-2b8uid",
      $$css: !0
    },
    pill: {
      kaIpWk: "ui-1i4c3av",
      kOIVth: "ui-11twubx",
      $$css: !0
    }
  },
  xEi = {
    sm: {
      kLKAdn: "ui-exx8yu",
      kwRFfy: "ui-19bzwdx",
      kGO01o: "ui-18d9i69",
      kZCmMZ: "ui-v853mj",
      $$css: !0
    },
    md: {
      kLKAdn: "ui-exx8yu",
      kwRFfy: "ui-196pc8s",
      kGO01o: "ui-18d9i69",
      kZCmMZ: "ui-22095l",
      $$css: !0
    },
    lg: {
      kLKAdn: "ui-exx8yu",
      kwRFfy: "ui-1fg0g13",
      kGO01o: "ui-18d9i69",
      kZCmMZ: "ui-1tajz9i",
      $$css: !0
    },
    xl: {
      kLKAdn: "ui-exx8yu",
      kwRFfy: "ui-t1q3vd",
      kGO01o: "ui-18d9i69",
      kZCmMZ: "ui-8fiw5y",
      $$css: !0
    }
  },
  CEi = {
    sm: {
      kLKAdn: "ui-exx8yu",
      kwRFfy: "ui-196pc8s",
      kGO01o: "ui-18d9i69",
      kZCmMZ: "ui-22095l",
      $$css: !0
    },
    md: {
      kLKAdn: "ui-exx8yu",
      kwRFfy: "ui-1fg0g13",
      kGO01o: "ui-18d9i69",
      kZCmMZ: "ui-1tajz9i",
      $$css: !0
    },
    lg: {
      kLKAdn: "ui-exx8yu",
      kwRFfy: "ui-t1q3vd",
      kGO01o: "ui-18d9i69",
      kZCmMZ: "ui-8fiw5y",
      $$css: !0
    },
    xl: {
      kLKAdn: "ui-exx8yu",
      kwRFfy: "ui-1n9uuka",
      kGO01o: "ui-18d9i69",
      kZCmMZ: "ui-cssynl",
      $$css: !0
    }
  },
  GC = {
    content: MPr.content,
    pill: MPr.pill,
    size: xEi,
    pillSize: CEi,
    typography: {
      sm: hw.root,
      md: hw.root,
      lg: hw.root,
      xl: pIe.root
    }
  };
T$t();
var SEi = {
    root: {
      kB7OPa: "ui-9f619",
      kMv6JI: "ui-jb2p0i",
      kGuDYH: "ui-1qlqyl8",
      kLWn49: "ui-15bjb6t",
      kMzoRj: "ui-mkeg23",
      ksu8eU: "ui-1y0btm7",
      kVAM5u: "ui-9r1u3d",
      kkrTdU: "ui-1ypdohk ui-1j1ks5o",
      kSiTet: "ui-1hc1fzr",
      kfzvcC: "ui-67bb7w ui-7gqb9v",
      $$css: !0
    }
  },
  AVt = {
    root: [SEi.root, LIe.root]
  };
$$t(), DIe(), g1();
var Wbe = {
    markdownHover: {
      "--ui-md-state-color": "ui-1w18epr",
      $$css: !0
    },
    primaryWeight: {
      k63SB2: "ui-20ajya ui-1uv0z76",
      $$css: !0
    },
    alignLeft: {
      kjj79g: "ui-1nhvcw1",
      $$css: !0
    },
    fullWidth: {
      kzqmXN: "ui-h8yej3",
      $$css: !0
    },
    frameContent: {
      kZCmMZ: "ui-1c1uobl",
      kwRFfy: "ui-yri2b",
      $$css: !0
    }
  },
  PPr = {
    labelGroup: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-pkkfsy",
      k7Eaqz: "ui-euugli",
      ks0D6T: "ui-193iq5w",
      $$css: !0
    },
    kbs: {
      kmuXW: "ui-2lah0s",
      kMv6JI: "ui-y1aii3",
      k63SB2: "ui-20ajya",
      kSiTet: "ui-byyjgo ui-s6mkfk",
      k33iCy: "ui-1go34h7",
      $$css: !0
    }
  },
  WC = {
    root: [AVt.root, GC.content, Wbe.markdownHover, Wbe.primaryWeight],
    fontSmoothing: LY.root,
    align: {
      center: null,
      left: Wbe.alignLeft
    },
    fullWidth: Wbe.fullWidth,
    frame: {
      container: null,
      content: Wbe.frameContent
    },
    shape: {
      rounded: null,
      pill: GC.pill
    },
    size: {
      sm: [kC.sm, BS.sm, GC.size.sm],
      md: [kC.md, BS.md, GC.size.md],
      lg: [kC.lg, BS.lg, GC.size.lg],
      xl: [kC.xl, BS.xl, GC.size.xl]
    },
    pillSize: GC.pillSize,
    typography: GC.typography,
    labelGroup: PPr.labelGroup,
    kbs: [Fy.root, PPr.kbs]
  };
uIe();
function jPr({
  rounded: r,
  variant: e,
  enforcedRounded: a
}) {
  return r !== void 0 ? r : e === "text" ? !1 : a === !0;
}
i(jPr, "resolveButtonRounded");
var EEi = "md",
  AEi = "secondary",
  TEi = {
    "ui--default-marker": "ui--default-marker",
    $$css: !0
  };
function TVt(r, e) {
  if (r == null) return null;
  const a = typeof r == "string" ? {
    name: r
  } : r;
  return RTe(Mn, {
    "aria-hidden": "true",
    modifier: a.modifier,
    name: a.name,
    size: e,
    variant: a.variant
  });
}
i(TVt, "renderButtonIcon");