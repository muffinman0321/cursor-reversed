var WDr = yKn.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      keepMounted: p = !1,
      ...m
    } = e,
    b = UDr(),
    g = b.checked || b.indeterminate,
    {
      mounted: _,
      transitionStatus: k,
      setMounted: x
    } = xw(g),
    C = yKn.useRef(null),
    E = {
      ...b,
      transitionStatus: k
    };
  jb({
    batch: !0,
    enabled: !g,
    open: g,
    ref: C,
    onComplete() {
      g || x(!1);
    }
  });
  const $ = {
      ...FZt(b),
      ...lv
    },
    I = p || _,
    R = Ui("span", e, {
      ref: [a, C],
      state: E,
      stateAttributesMapping: $,
      props: m
    });
  return I ? R : null;
}, "CheckboxIndicator"));
WDr.displayName = "CheckboxIndicator", zo(), td(), Aa();
var HDr = "md",
  VDr = {
    root: {
      kVAEAm: "ui-1n2onr6",
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kjj79g: "ui-l56j7k",
      kB7OPa: "ui-9f619",
      kMeerF: "ui-1k57tk5 ui-1gv1zob",
      k3XXqK: "ui-1t137rt ui-1rsevuf",
      kjBf7l: "ui-1uczgqu ui-14qs42y",
      kInvED: "ui-1wfwxd8 ui-1i57s2w",
      kMzoRj: "ui-mkeg23",
      ksu8eU: "ui-1y0btm7",
      kaIpWk: "ui-1e1y6u3",
      kMwMTN: "ui-1lriclw ui-m9a9xk",
      kWkggS: "ui-i07v4r ui-1yow1yk ui-ff598k",
      kVAM5u: "ui-1tjqsyf ui-1b3ufqo ui-1ch3k2o",
      k3aq6I: "ui-3oybdh ui-78fr0e",
      k3nNDw: "ui-1g0ag68",
      k1ekBW: "ui-1lxufdw",
      kIyJzY: "ui-2krxs4 ui-sagj69",
      kAMwcw: "ui-6ekqhr",
      $$css: !0
    },
    sm: {
      kzqmXN: "ui-2s4hoy",
      kZKoxP: "ui-px1j5t",
      $$css: !0
    },
    md: {
      kzqmXN: "ui-ek66a6",
      kZKoxP: "ui-1q5geii",
      $$css: !0
    },
    lg: {
      kzqmXN: "ui-1xx3ewh",
      kZKoxP: "ui-14dyci",
      $$css: !0
    }
  },
  vAi = {
    primary: {
      "--ui-checkbox-bg": "ui-x0sf4j",
      "--ui-checkbox-border": "ui-14p436a",
      "--ui-checkbox-glyph": "ui-1d5945d",
      $$css: !0
    },
    green: {
      "--ui-checkbox-bg": "ui-1g72fie",
      "--ui-checkbox-border": "ui-165ap9x",
      "--ui-checkbox-glyph": "ui-1d5945d",
      $$css: !0
    },
    neutral: {
      "--ui-checkbox-bg": "ui-1rpsy8r",
      "--ui-checkbox-border": "ui-mtpsoh",
      "--ui-checkbox-glyph": "ui-qnctk6",
      $$css: !0
    }
  },
  kAi = {
    sm: 9,
    md: 10,
    lg: 11
  },
  ZDr = {
    "--icon-weight": "700"
  };
function zZt(r) {
  const e = bEt(5),
    {
      indeterminate: a,
      interactive: s,
      size: l,
      variant: u
    } = r;
  let p;
  if (e[0] !== a || e[1] !== s || e[2] !== l || e[3] !== u) {
    const m = _n(VDr.root, VDr[l], vAi[u]),
      b = {
        className: "ui-10l6tqk ui-10a8y8t ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1g0ag68 ui-n9if97 ui-7pq1vu ui-sagj69 ui-6ekqhr ui-g01cxk ui-hhdk15 ui-nyzrob ui-h98lc ui-1nrvvgt ui-cntms"
      },
      g = kAi[l];
    p = yS("span", {
      "aria-hidden": "true",
      className: Wr("ui-checkbox__box", m.className),
      style: m.style,
      children: s ? yS(DZt.Indicator, {
        className: Wr("ui-checkbox__icon", b.className),
        keepMounted: !0,
        render: (_, k) => yS("span", {
          ..._,
          children: yS(Mn, {
            capTrim: !0,
            name: k.indeterminate ? "minus" : "check",
            size: g,
            style: ZDr
          })
        }),
        style: b.style
      }) : yS("span", {
        className: Wr("ui-checkbox__icon", b.className),
        style: b.style,
        children: yS(Mn, {
          capTrim: !0,
          name: a ? "minus" : "check",
          size: g,
          style: ZDr
        })
      })
    }), e[0] = a, e[1] = s, e[2] = l, e[3] = u, e[4] = p;
  } else p = e[4];
  return p;
}
i(zZt, "CheckboxVisual");
function BZt(r) {
  const e = bEt(39);
  let a, s, l, u, p, m;
  e[0] !== r ? ({
    size: u,
    variant: p,
    indeterminate: m,
    disabled: a,
    readOnly: s,
    ...l
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6]);
  const b = u === void 0 ? HDr : u,
    g = p === void 0 ? "primary" : p,
    _ = m === void 0 ? !1 : m;
  let k, x, C, E, A, $, I, R, M, P;
  e[7] !== a || e[8] !== _ || e[9] !== s || e[10] !== l || e[11] !== b || e[12] !== g ? (x = {
    0: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-xymvpz ui-1n2onr6 ui-1k57tk5 ui-1t137rt ui-ggy1nq ui-1cpjm7i ui-1hmns74 ui-1lc8iih ui-2hztxu ui-1ypdohk ui--default-marker"
    },
    1: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-xymvpz ui-1n2onr6 ui-1k57tk5 ui-1t137rt ui-ggy1nq ui-1cpjm7i ui-1hmns74 ui-1lc8iih ui-2hztxu ui-t0e3qv ui--default-marker"
    }
  }[!!(a || s) << 0], k = DZt.Root, A = l, $ = _, I = a, R = s, M = "checkbox", P = b, C = g, E = Wr("ui-checkbox", x.className), e[7] = a, e[8] = _, e[9] = s, e[10] = l, e[11] = b, e[12] = g, e[13] = k, e[14] = x, e[15] = C, e[16] = E, e[17] = A, e[18] = $, e[19] = I, e[20] = R, e[21] = M, e[22] = P) : (k = e[13], x = e[14], C = e[15], E = e[16], A = e[17], $ = e[18], I = e[19], R = e[20], M = e[21], P = e[22]);
  let j;
  e[23] !== _ || e[24] !== b || e[25] !== g ? (j = yS(zZt, {
    indeterminate: _,
    interactive: !0,
    size: b,
    variant: g
  }), e[23] = _, e[24] = b, e[25] = g, e[26] = j) : j = e[26];
  let L;
  return e[27] !== k || e[28] !== x.style || e[29] !== C || e[30] !== E || e[31] !== j || e[32] !== A || e[33] !== $ || e[34] !== I || e[35] !== R || e[36] !== M || e[37] !== P ? (L = yS(k, {
    ...A,
    indeterminate: $,
    disabled: I,
    readOnly: R,
    "data-component": M,
    "data-size": P,
    "data-variant": C,
    className: E,
    style: x.style,
    children: j
  }), e[27] = k, e[28] = x.style, e[29] = C, e[30] = E, e[31] = j, e[32] = A, e[33] = $, e[34] = I, e[35] = R, e[36] = M, e[37] = P, e[38] = L) : L = e[38], L;
}
i(BZt, "Checkbox");
function b8(r) {
  const e = bEt(14),
    {
      checked: a,
      disabled: s,
      indeterminate: l,
      size: u,
      variant: p
    } = r,
    m = l === void 0 ? !1 : l,
    b = u === void 0 ? HDr : u,
    g = p === void 0 ? "primary" : p;
  let _, k, x;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-xymvpz ui-47corl ui--default-marker"
  }, k = "true", x = Wr("ui-checkbox", _.className), e[0] = _, e[1] = k, e[2] = x) : (_ = e[0], k = e[1], x = e[2]);
  const C = a || void 0,
    E = s || void 0,
    A = m || void 0;
  let $;
  e[3] !== m || e[4] !== b || e[5] !== g ? ($ = yS(zZt, {
    indeterminate: m,
    interactive: !1,
    size: b,
    variant: g
  }), e[3] = m, e[4] = b, e[5] = g, e[6] = $) : $ = e[6];
  let I;
  return e[7] !== b || e[8] !== C || e[9] !== E || e[10] !== A || e[11] !== $ || e[12] !== g ? (I = yS("span", {
    "aria-hidden": k,
    className: x,
    style: _.style,
    "data-component": "checkbox",
    "data-size": b,
    "data-variant": g,
    "data-checked": C,
    "data-disabled": E,
    "data-indeterminate": A,
    children: $
  }), e[7] = b, e[8] = C, e[9] = E, e[10] = A, e[11] = $, e[12] = g, e[13] = I) : I = e[13], I;
}
i(b8, "CheckboxDecorative");
function KDr(r, e, a = Object.is) {
  const {
    length: s
  } = r;
  if (s !== e.length) return !1;
  for (let l = 0; l < s; l += 1) if (!a(r[l], e[l])) return !1;
  return !0;
}
i(KDr, "areArraysEqual"), Aa();
var XDr = {};
Qr(XDr, {
  Indicator: () => tFr,
  Root: () => eFr
}), _C(), Co(), Ol(), Hc(), tc();
var xAi = "data-checked",
  CAi = "data-unchecked",
  qZt = {
    checked(r) {
      return r ? {
        [xAi]: ""
      } : {
        [CAi]: ""
      };
    },
    ...lv,
    ...x3
  };
Hme(), Xm(), Gi(), L$t();
var YDr = _Kn.createContext(void 0);
YDr.displayName = "RadioGroupContext";
function JDr() {
  return _Kn.useContext(YDr);
}
i(JDr, "useRadioGroupContext");
function i1e(r) {
  if (r == null) return "";
  if (typeof r == "string") return r;
  try {
    return JSON.stringify(r);
  } catch {
    return String(r);
  }
}
i(i1e, "serializeValue");
var UZt = vKn.createContext(void 0);
UZt.displayName = "RadioRootContext";
function QDr() {
  const r = vKn.useContext(UZt);
  if (r === void 0) throw new Error("Base UI: RadioRootContext is missing. Radio parts must be placed within <Radio.Root>.");
  return r;
}
i(QDr, "useRadioRootContext");
var eFr = Fpe.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      disabled: u = !1,
      readOnly: p = !1,
      required: m = !1,
      "aria-labelledby": b,
      value: g,
      inputRef: _,
      nativeButton: k = !1,
      id: x,
      style: C,
      ...E
    } = e,
    A = JDr(),
    {
      disabled: $,
      readOnly: I,
      required: R,
      form: M,
      checkedValue: P,
      touched: j = !1,
      validation: L,
      name: z,
      setCheckedValue: B = ec,
      setTouched: F = ec,
      registerInputRef: q = ec
    } = A ?? {},
    {
      setTouched: H,
      setFilled: Z,
      state: V,
      disabled: K
    } = Bg(),
    X = n1e(),
    {
      labelId: J,
      getDescriptionProps: te
    } = Ky(),
    ne = K || X.disabled || $ || u,
    ie = I || p,
    W = R || m,
    oe = M,
    le = A ? P === g : g === "",
    Q = Fpe.useRef(null),
    ce = Fpe.useRef(null),
    de = L?.registerInput,
    pe = Fpe.useCallback(De => de?.(De, {
      controlRef: Q,
      value: void 0
    }), [de]),
    ye = J_(_, ce, q, pe);
  Lr(() => {
    ce.current?.checked && Z(!0);
  }, [Z]), Lr(() => {
    if (ce.current) {
      if (ne && le) {
        q(null);
        return;
      }
      q(ce.current);
    }
  }, [le, ne, q]);
  const ue = um(),
    ge = z$({
      id: x
    }),
    we = k ? void 0 : ge,
    Ce = qDe(b, J, ce, !k, we),
    Ae = {
      role: "radio",
      "aria-checked": le,
      "aria-labelledby": Ce,
      [vDe]: le ? "" : void 0,
      id: k ? ge : ue,
      onKeyDown(De) {
        De.key === "Enter" && De.preventDefault();
      },
      onClick(De) {
        if (De.defaultPrevented || ne || ie) return;
        De.preventDefault();
        const Ze = ce.current;
        Ze && sP(Ze, De);
      },
      onFocus(De) {
        De.defaultPrevented || ne || ie || !j || (ce.current?.click(), F(!1));
      }
    },
    {
      getButtonProps: Se,
      buttonRef: je
    } = v0({
      disabled: ne,
      native: k,
      composite: !1
    }),
    He = {
      type: "radio",
      ref: ye,
      form: oe,
      id: we,
      name: z,
      tabIndex: -1,
      style: z ? jQ : xq,
      "aria-hidden": !0,
      ...(g !== void 0 ? {
        value: i1e(g)
      } : yl),
      disabled: ne,
      checked: le,
      required: W,
      readOnly: ie,
      onChange(De) {
        if (De.nativeEvent.defaultPrevented || ne || ie || g === void 0) return;
        const Ze = Yi(fr.none, De.nativeEvent);
        B(g, Ze), !Ze.isCanceled && H(!0);
      },
      onClick(De) {
        De.stopPropagation();
      },
      onFocus() {
        Q.current?.focus();
      }
    },
    Ue = Fpe.useMemo(() => ({
      ...V,
      required: W,
      disabled: ne,
      readOnly: ie,
      checked: le
    }), [V, ne, ie, le, W]),
    et = Ue,
    ut = A !== void 0,
    nt = [a, Q, je],
    Ve = [Ae, E, Se, te, L ? De => L.getValidationProps(ne, De) : yl],
    Ie = Ui("span", e, {
      enabled: !ut,
      state: Ue,
      ref: nt,
      props: Ve,
      stateAttributesMapping: qZt
    });
  return Zbi(UZt.Provider, {
    value: et,
    children: [ut ? kKn(zIe, {
      tag: "span",
      render: s,
      className: l,
      style: C,
      state: Ue,
      refs: nt,
      props: Ve,
      stateAttributesMapping: qZt
    }) : Ie, kKn("input", {
      ...He,
      suppressHydrationWarning: !0
    })]
  });
}, "RadioRoot"));
eFr.displayName = "RadioRoot", Gi();
var tFr = xKn.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      keepMounted: p = !1,
      ...m
    } = e,
    b = QDr(),
    g = b.checked,
    {
      mounted: _,
      transitionStatus: k,
      setMounted: x
    } = xw(g),
    C = {
      ...b,
      transitionStatus: k
    },
    E = xKn.useRef(null),
    A = p || _,
    $ = Ui("span", e, {
      ref: [a, E],
      state: C,
      props: m,
      stateAttributesMapping: qZt
    });
  return jb({
    batch: !0,
    enabled: !g,
    open: g,
    ref: E,
    onComplete() {
      g || x(!1);
    }
  }), A ? $ : null;
}, "RadioIndicator"));
tFr.displayName = "RadioIndicator", zo();
var SAi = "md",
  nFr = {
    root: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kjj79g: "ui-l56j7k",
      kB7OPa: "ui-9f619",
      kMzoRj: "ui-mkeg23",
      ksu8eU: "ui-1y0btm7",
      kaIpWk: "ui-1i4c3av",
      k3aq6I: "ui-3oybdh ui-11zig7n",
      k3nNDw: "ui-1g0ag68",
      kMwMTN: "ui-fwc2to ui-14tn52h",
      kWkggS: "ui-i07v4r ui-x6ypal ui-1mizfm3",
      kVAM5u: "ui-1tjqsyf ui-z2j15m ui-vs86tt",
      kMeerF: "ui-1k57tk5 ui-1n5d35r",
      k3XXqK: "ui-1t137rt ui-efm31z",
      kjBf7l: "ui-1uczgqu ui-pnmdb5",
      kInvED: "ui-1wfwxd8 ui-2q59yr",
      k1ekBW: "ui-1lxufdw",
      kIyJzY: "ui-2krxs4 ui-sagj69",
      kAMwcw: "ui-6ekqhr",
      $$css: !0
    },
    sm: {
      kzqmXN: "ui-2s4hoy",
      kZKoxP: "ui-px1j5t",
      $$css: !0
    },
    md: {
      kzqmXN: "ui-ek66a6",
      kZKoxP: "ui-1q5geii",
      $$css: !0
    },
    lg: {
      kzqmXN: "ui-1xx3ewh",
      kZKoxP: "ui-14dyci",
      $$css: !0
    }
  },
  EAi = {
    primary: {
      "--ui-radio-bg": "ui-v2vq6c",
      "--ui-radio-border": "ui-e8dqoc",
      "--ui-radio-glyph": "ui-1oxf3b0",
      $$css: !0
    },
    green: {
      "--ui-radio-bg": "ui-11d4trf",
      "--ui-radio-border": "ui-m2uqpi",
      "--ui-radio-glyph": "ui-1oxf3b0",
      $$css: !0
    },
    neutral: {
      "--ui-radio-bg": "ui-c0r646",
      "--ui-radio-border": "ui-pbpdc",
      "--ui-radio-glyph": "ui-1p2oalb",
      $$css: !0
    }
  },
  rFr = {
    root: {
      k1xSpc: "ui-3nfvp2",
      kaIpWk: "ui-1i4c3av",
      kWkggS: "ui-twfq29",
      kSiTet: "ui-g01cxk ui-1bzr6jr",
      ku685b: "ui-nyzrob ui-ddwmk9",
      k3aq6I: "ui-1nrvvgt ui-1lga8l",
      k3nNDw: "ui-1g0ag68",
      k1ekBW: "ui-n9if97",
      kIyJzY: "ui-7pq1vu ui-sagj69",
      kAMwcw: "ui-6ekqhr",
      $$css: !0
    },
    sm: {
      kzqmXN: "ui-nythym",
      kZKoxP: "ui-1gc0yls",
      $$css: !0
    },
    md: {
      kzqmXN: "ui-19j8p08",
      kZKoxP: "ui-1feg4er",
      $$css: !0
    },
    lg: {
      kzqmXN: "ui-17vdgzb",
      kZKoxP: "ui-1e4kded",
      $$css: !0
    }
  };
function iFr(r) {
  const e = wKn(11),
    {
      interactive: a,
      size: s,
      variant: l
    } = r;
  let u;
  e[0] !== s ? (u = _n(rFr.root, rFr[s]), e[0] = s, e[1] = u) : u = e[1];
  const p = u;
  let m;
  e[2] !== s || e[3] !== l ? (m = _n(nFr.root, nFr[s], EAi[l]), e[2] = s, e[3] = l, e[4] = m) : m = e[4];
  let b;
  e[5] !== p || e[6] !== a ? (b = a ? Ope(XDr.Indicator, {
    keepMounted: !0,
    ...p
  }) : Ope("span", {
    ...p
  }), e[5] = p, e[6] = a, e[7] = b) : b = e[7];
  let g;
  return e[8] !== m || e[9] !== b ? (g = Ope("span", {
    "aria-hidden": "true",
    ...m,
    children: b
  }), e[8] = m, e[9] = b, e[10] = g) : g = e[10], g;
}
i(iFr, "RadioVisual");
function aFr(r) {
  const e = wKn(10),
    {
      checked: a,
      disabled: s,
      size: l,
      variant: u
    } = r,
    p = l === void 0 ? SAi : l,
    m = u === void 0 ? "primary" : u,
    b = a || void 0,
    g = s || void 0;
  let _;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-xymvpz ui-47corl ui--default-marker"
  }, e[0] = _) : _ = e[0];
  let k;
  e[1] !== p || e[2] !== m ? (k = Ope(iFr, {
    interactive: !1,
    size: p,
    variant: m
  }), e[1] = p, e[2] = m, e[3] = k) : k = e[3];
  let x;
  return e[4] !== p || e[5] !== b || e[6] !== g || e[7] !== k || e[8] !== m ? (x = Ope("span", {
    "aria-hidden": "true",
    "data-component": "radio",
    "data-size": p,
    "data-variant": m,
    "data-checked": b,
    "data-disabled": g,
    ..._,
    children: k
  }), e[4] = p, e[5] = b, e[6] = g, e[7] = k, e[8] = m, e[9] = x) : x = e[9], x;
}
i(aFr, "RadioDecorative");
var oFr = {};
Qr(oFr, {
  Root: () => lFr,
  Thumb: () => uFr
}), OT(), _C(), Co(), Ol(), Gi(), Xm();
var GZt = SKn.createContext(void 0);
GZt.displayName = "SwitchRootContext";
function sFr() {
  const r = SKn.useContext(GZt);
  if (r === void 0) throw new Error("Base UI: SwitchRootContext is missing. Switch parts must be placed within <Switch.Root>.");
  return r;
}
i(sFr, "useSwitchRootContext");
var AAi = "data-checked",
  TAi = "data-unchecked",
  cFr = {
    ...x3,
    checked(r) {
      return r ? {
        [AAi]: ""
      } : {
        [TAi]: ""
      };
    }
  };
Hme(), Hc(), tc();
var lFr = zTe.forwardRef(i(function (e, a) {
  const {
      checked: s,
      className: l,
      defaultChecked: u,
      "aria-labelledby": p,
      form: m,
      id: b,
      inputRef: g,
      name: _,
      nativeButton: k = !1,
      onCheckedChange: x,
      readOnly: C = !1,
      required: E = !1,
      disabled: A = !1,
      render: $,
      uncheckedValue: I,
      value: R,
      style: M,
      ...P
    } = e,
    {
      clearErrors: j
    } = g8(),
    {
      state: L,
      setTouched: z,
      setDirty: B,
      validityData: F,
      setFilled: q,
      setFocused: H,
      validationMode: Z,
      disabled: V,
      name: K,
      validation: X
    } = Bg(),
    {
      labelId: J
    } = Ky(),
    te = V || A,
    ne = K ?? _,
    ie = zTe.useRef(null),
    W = J_(ie, g, X.inputRef),
    oe = zTe.useRef(null),
    le = um(),
    Q = z$({
      id: b
    }),
    ce = k ? void 0 : Q,
    [de, pe] = c3({
      controlled: s,
      default: !!u,
      name: "Switch",
      state: "checked"
    });
  XQ(oe, le, de, void 0, !te, _), Lr(() => {
    q(de);
  }, [de, q]), r6(de, () => {
    j(ne), B(de !== F.initialValue), X.change(de);
  });
  const {
      getButtonProps: ye,
      buttonRef: ue
    } = v0({
      disabled: te,
      native: k
    }),
    ge = qDe(p, J, ie, !k, ce),
    we = {
      id: k ? Q : le,
      role: "switch",
      "aria-checked": de,
      "aria-readonly": C || void 0,
      "aria-required": E || void 0,
      "aria-labelledby": ge,
      onFocus() {
        te || H(!0);
      },
      onBlur() {
        const je = ie.current;
        !je || te || (z(!0), H(!1), Z === "onBlur" && X.commit(je.checked));
      },
      onClick(je) {
        if (C || te) return;
        je.preventDefault();
        const He = ie.current;
        He && sP(He, je);
      }
    },
    Ce = {
      ...X.getValidationProps(te),
      checked: de,
      disabled: te,
      form: m,
      id: ce,
      name: ne,
      required: E,
      style: ne ? jQ : xq,
      tabIndex: -1,
      type: "checkbox",
      "aria-hidden": !0,
      ref: W,
      onChange(je) {
        if (je.nativeEvent.defaultPrevented) return;
        if (C) {
          je.preventDefault();
          return;
        }
        const He = je.currentTarget.checked,
          Ue = Yi(fr.none, je.nativeEvent);
        x?.(He, Ue), !Ue.isCanceled && pe(He);
      },
      onClick(je) {
        je.stopPropagation();
      },
      onFocus() {
        oe.current?.focus();
      },
      ...(R !== void 0 ? {
        value: R
      } : yl)
    },
    Ae = zTe.useMemo(() => ({
      ...L,
      checked: de,
      disabled: te,
      readOnly: C,
      required: E
    }), [L, de, te, C, E]),
    Se = Ui("span", e, {
      state: Ae,
      ref: [a, oe, ue],
      props: [we, P, ye, je => X.getValidationProps(te, je)],
      stateAttributesMapping: cFr
    });
  return Kbi(GZt.Provider, {
    value: Ae,
    children: [Se, !de && ne && I !== void 0 && EKn("input", {
      type: "hidden",
      form: m,
      name: ne,
      value: I,
      disabled: te
    }), EKn("input", {
      ...Ce,
      suppressHydrationWarning: !0
    })]
  });
}, "SwitchRoot"));
lFr.displayName = "SwitchRoot", Gi();
var uFr = Xbi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      ...p
    } = e,
    m = sFr();
  return Ui("span", e, {
    state: m,
    ref: a,
    stateAttributesMapping: cFr,
    props: p
  });
}, "SwitchThumb"));
uFr.displayName = "SwitchThumb", zo();
var $Ai = "md",
  dFr = {
    root: {
      kVAEAm: "ui-1n2onr6",
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kB7OPa: "ui-9f619",
      kmuXW: "ui-2lah0s",
      kaIpWk: "ui-1i4c3av",
      kMeerF: "ui-1k57tk5 ui-x510wv",
      k3XXqK: "ui-1t137rt ui-15veape",
      kjBf7l: "ui-1uczgqu ui-1whe2fk",
      kInvED: "ui-1wfwxd8 ui-1edn9mt",
      kWkggS: "ui-59yu97 ui-fewc5l ui-dc3jbj",
      k1ekBW: "ui-15406qy",
      kIyJzY: "ui-7pq1vu",
      kAMwcw: "ui-6ekqhr",
      $$css: !0
    },
    sm: {
      kzqmXN: "ui-23j0i4",
      kZKoxP: "ui-1vatr1o",
      "--ui-switch-thumb-travel": "ui-sc32xf",
      $$css: !0
    },
    regular: {
      kzqmXN: "ui-1849jeq",
      kZKoxP: "ui-mix8c7",
      "--ui-switch-thumb-travel": "ui-9pb0k7",
      kWkggS: "ui-3dhcaw ui-fewc5l ui-dc3jbj",
      kGVxlE: "ui-1gnnqk1 ui-10yfhlr",
      $$css: !0
    },
    md: {
      kzqmXN: "ui-1td3qas",
      kZKoxP: "ui-1a6rlst",
      "--ui-switch-thumb-travel": "ui-9pb0k7",
      $$css: !0
    },
    lg: {
      kzqmXN: "ui-1guw455",
      kZKoxP: "ui-1e94bgo",
      "--ui-switch-thumb-travel": "ui-1c3f5sz",
      $$css: !0
    }
  },
  IAi = {
    primary: {
      "--ui-switch-active-bg": "ui-i0s8m6",
      $$css: !0
    },
    green: {
      "--ui-switch-active-bg": "ui-1g3p0vo",
      $$css: !0
    },
    neutral: {
      "--ui-switch-active-bg": "ui-742exl",
      $$css: !0
    },
    monochrome: {
      "--ui-switch-active-bg": "ui-1iuey4n",
      "--ui-switch-thumb-bg": "ui-1bbrhsv",
      $$css: !0
    }
  };
function pFr(r) {
  const e = CKn(9),
    {
      interactive: a,
      size: s,
      variant: l
    } = r;
  let u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = qX("span", {
    className: "ui-1lliihq ui-h8yej3 ui-5yr21d ui-1i4c3av ui-hwtojv ui-10mbuw1 ui-10z6xd1 ui-19ule2h ui-1g0ag68 ui-3oybdh ui-27jcm2 ui-11xpdln ui-622pbu ui-99dd5c ui-sagj69 ui-6tor67"
  }), e[0] = u) : u = e[0];
  const p = u;
  let m;
  e[1] !== a ? (m = a ? qX(oFr.Thumb, {
    className: "ui-10l6tqk ui-np7j22 ui-it89om ui-121ilyj ui-1plog1 ui-bryuvx ui-kkvxwt ui-11xpdln ui-1bqoo3p ui-sagj69 ui-1tkypeg",
    children: p
  }) : qX("span", {
    className: "ui-10l6tqk ui-np7j22 ui-it89om ui-121ilyj ui-1plog1 ui-bryuvx ui-kkvxwt ui-11xpdln ui-1bqoo3p ui-sagj69 ui-1tkypeg",
    children: p
  }), e[1] = a, e[2] = m) : m = e[2];
  const b = m;
  let g;
  e[3] !== s || e[4] !== l ? (g = _n(dFr.root, dFr[s], IAi[l]), e[3] = s, e[4] = l, e[5] = g) : g = e[5];
  let _;
  return e[6] !== g || e[7] !== b ? (_ = qX("span", {
    "aria-hidden": "true",
    ...g,
    children: b
  }), e[6] = g, e[7] = b, e[8] = _) : _ = e[8], _;
}
i(pFr, "SwitchVisual");
function HDe(r) {
  const e = CKn(10),
    {
      checked: a,
      disabled: s,
      size: l,
      variant: u
    } = r,
    p = l === void 0 ? $Ai : l,
    m = u === void 0 ? "green" : u,
    b = a || void 0,
    g = s || void 0;
  let _;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-xymvpz ui-47corl ui--default-marker"
  }, e[0] = _) : _ = e[0];
  let k;
  e[1] !== p || e[2] !== m ? (k = qX(pFr, {
    interactive: !1,
    size: p,
    variant: m
  }), e[1] = p, e[2] = m, e[3] = k) : k = e[3];
  let x;
  return e[4] !== p || e[5] !== b || e[6] !== g || e[7] !== k || e[8] !== m ? (x = qX("span", {
    "aria-hidden": "true",
    "data-component": "switch",
    "data-size": p,
    "data-variant": m,
    "data-checked": b,
    "data-disabled": g,
    ..._,
    children: k
  }), e[4] = p, e[5] = b, e[6] = g, e[7] = k, e[8] = m, e[9] = x) : x = e[9], x;
}
i(HDe, "SwitchDecorative");
function WZt(r) {
  const e = Hbi(6),
    {
      checked: a,
      disabled: s
    } = r,
    l = a || void 0,
    u = s || void 0;
  let p;
  e[0] !== a ? (p = a ? qz(Mn, {
    color: "primary",
    name: "check"
  }) : null, e[0] = a, e[1] = p) : p = e[1];
  let m;
  return e[2] !== l || e[3] !== u || e[4] !== p ? (m = qz("span", {
    "aria-hidden": "true",
    "data-checked": l,
    "data-component": "menu-check-indicator",
    "data-disabled": u,
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k",
    children: p
  }), e[2] = l, e[3] = u, e[4] = p, e[5] = m) : m = e[5], m;
}
i(WZt, "MenuCheckIndicator");
function mFr(r, e, a) {
  switch (r) {
    case "checkbox":
      return qz(b8, {
        checked: e,
        disabled: a
      });
    case "check":
      return qz(WZt, {
        checked: e,
        disabled: a
      });
    case "switch":
      return qz(HDe, {
        checked: e,
        disabled: a,
        size: "sm"
      });
    default:
      return r;
  }
}
i(mFr, "renderMenuCheckboxIndicator");
function fFr(r, e, a) {
  switch (r) {
    case "radio":
      return qz(aFr, {
        checked: e,
        disabled: a
      });
    case "check":
      return qz(WZt, {
        checked: e,
        disabled: a
      });
    default:
      return r;
  }
}
i(fFr, "renderMenuRadioIndicator");
function HZt({
  indicatorPosition: r,
  indicator: e,
  leading: a,
  trailing: s
}) {
  return r === "trailing" ? {
    leading: a,
    trailing: e
  } : {
    leading: e,
    trailing: s
  };
}
i(HZt, "resolveMenuIndicatorSlots");
var hFr = Gbi("check");
function gFr(r) {
  const e = fKn(12),
    {
      children: a,
      value: s,
      defaultValue: l,
      disabled: u,
      indicator: p,
      "aria-label": m,
      "aria-labelledby": b,
      onValueChange: g,
      ref: _
    } = r,
    k = p === void 0 ? "check" : p;
  let x;
  e[0] !== m || e[1] !== b || e[2] !== a || e[3] !== l || e[4] !== u || e[5] !== g || e[6] !== _ || e[7] !== s ? (x = Uz(gh.RadioGroup, {
    ref: _,
    "aria-label": m,
    "aria-labelledby": b,
    defaultValue: l,
    disabled: u,
    onValueChange: g,
    value: s,
    children: a
  }), e[0] = m, e[1] = b, e[2] = a, e[3] = l, e[4] = u, e[5] = g, e[6] = _, e[7] = s, e[8] = x) : x = e[8];
  let C;
  return e[9] !== k || e[10] !== x ? (C = Uz(hFr, {
    value: k,
    children: x
  }), e[9] = k, e[10] = x, e[11] = C) : C = e[11], C;
}
i(gFr, "MenuRadioGroup");
function bFr(r) {
  return r.indicatorPosition === "leading" ? {
    indicatorPosition: "leading",
    trailing: r.trailing
  } : {
    indicatorPosition: "trailing",
    leading: r.leading
  };
}
i(bFr, "readRadioIndicatorSlots");
function yFr(r) {
  const e = fKn(51);
  let a, s, l, u, p, m, b, g, _, k, x, C, E, A, $, I;
  if (e[0] !== r) {
    const {
      children: Q,
      value: ce,
      disabled: de,
      closeOnSelect: pe,
      description: ye,
      priority: ue,
      label: ge,
      tooltip: we,
      tooltipDisabled: Ce,
      tooltipOpenDelay: Ae,
      tooltipSurface: Se,
      ref: je,
      onAuxClick: He,
      onAuxClickCapture: Ue,
      onMouseDown: et,
      leading: ut,
      trailing: nt,
      indicatorPosition: Ve,
      ...Ie
    } = r;
    a = Q, I = ce, _ = de, k = pe, s = ye, x = ue, l = ge, E = we, C = Ce, A = Ae, $ = Se, g = je, p = He, m = Ue, b = et, u = Ie, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b, e[8] = g, e[9] = _, e[10] = k, e[11] = x, e[12] = C, e[13] = E, e[14] = A, e[15] = $, e[16] = I;
  } else a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7], g = e[8], _ = e[9], k = e[10], x = e[11], C = e[12], E = e[13], A = e[14], $ = e[15], I = e[16];
  const R = _ === void 0 ? !1 : _,
    M = k === void 0 ? !1 : k,
    P = x === void 0 ? "primary" : x,
    j = C === void 0 ? !1 : C,
    L = Wbi(hFr);
  let z;
  e[17] !== r ? (z = bFr(r), e[17] = r, e[18] = z) : z = e[18];
  const {
    indicatorPosition: B,
    leading: F,
    trailing: q
  } = z;
  let H;
  e[19] !== p || e[20] !== m || e[21] !== b ? (H = {
    onAuxClick: p,
    onAuxClickCapture: m,
    onMouseDown: b
  }, e[19] = p, e[20] = m, e[21] = b, e[22] = H) : H = e[22];
  const {
    allowActivation: Z,
    handleAuxClick: V,
    handleAuxClickCapture: K,
    handleMouseDown: X
  } = Jbe("RadioItem", H);
  let J;
  e[23] !== Z ? (J = i(Q => {
    Z(Q.currentTarget.ownerDocument) || Q.preventBaseUIHandler();
  }, "t6"), e[23] = Z, e[24] = J) : J = e[24];
  const te = J,
    ne = s != null || void 0,
    ie = P === "tertiary" ? P : void 0;
  let W;
  e[25] !== a || e[26] !== s || e[27] !== L || e[28] !== B || e[29] !== F || e[30] !== E || e[31] !== j || e[32] !== A || e[33] !== $ || e[34] !== q ? (W = i((Q, ce) => {
    const de = HZt({
        indicatorPosition: B,
        indicator: fFr(L, ce.checked, ce.disabled),
        leading: F,
        trailing: q
      }),
      pe = Uz(HC, {
        leading: de.leading,
        trailing: de.trailing,
        description: s,
        children: a
      });
    return E == null ? Uz("div", {
      ...Q,
      children: pe
    }) : Uz(VQ, {
      ...Q,
      content: E,
      disabled: j,
      openDelay: A,
      surface: $ ?? "default",
      children: Uz("div", {
        children: pe
      })
    });
  }, "t9"), e[25] = a, e[26] = s, e[27] = L, e[28] = B, e[29] = F, e[30] = E, e[31] = j, e[32] = A, e[33] = $, e[34] = q, e[35] = W) : W = e[35];
  let oe;
  e[36] === Symbol.for("react.memo_cache_sentinel") ? (oe = _n(XP), e[36] = oe) : oe = e[36];
  let le;
  return e[37] !== M || e[38] !== R || e[39] !== V || e[40] !== K || e[41] !== te || e[42] !== X || e[43] !== l || e[44] !== u || e[45] !== g || e[46] !== ne || e[47] !== ie || e[48] !== W || e[49] !== I ? (le = Uz(gh.RadioItem, {
    ...u,
    ref: g,
    closeOnClick: M,
    "data-component": "menu-row",
    "data-has-description": ne,
    "data-priority": ie,
    disabled: R,
    label: l,
    onAuxClick: V,
    onAuxClickCapture: K,
    onClick: te,
    onMouseDown: X,
    render: W,
    value: I,
    ...oe
  }), e[37] = M, e[38] = R, e[39] = V, e[40] = K, e[41] = te, e[42] = X, e[43] = l, e[44] = u, e[45] = g, e[46] = ne, e[47] = ie, e[48] = W, e[49] = I, e[50] = le) : le = e[50], le;
}
i(yFr, "MenuRadioItem"), zo();
var JQ = {};
Qr(JQ, {
  Indicator: () => CFr,
  Label: () => EFr,
  Root: () => kFr,
  Track: () => xFr,
  Value: () => SFr
});
function VDe(r) {
  return Array.isArray(r) ? r.map(e => VDe(e)).join(",") : r == null ? "" : String(r);
}
i(VDe, "stringifyLocale");
var wFr = new Map();
function _Fr(r, e) {
  const a = JSON.stringify({
      locale: VDe(r),
      options: e
    }),
    s = wFr.get(a);
  if (s) return s;
  const l = new Intl.NumberFormat(r, e);
  return wFr.set(a, l), l;
}
i(_Fr, "getFormatter");
function VZt(r, e, a) {
  return r == null ? "" : _Fr(e, a).format(r);
}
i(VZt, "formatNumber");
function JP(r, e = Number.MIN_SAFE_INTEGER, a = Number.MAX_SAFE_INTEGER) {
  return Math.max(e, Math.min(r, a));
}
i(JP, "clamp");
function vFr(r, e, a) {
  return (r - e) * 100 / (a - e);
}
i(vFr, "valueToPercent"), Gi();
var ZZt = AKn.createContext(void 0);
ZZt.displayName = "ProgressRootContext";
function a1e() {
  const r = AKn.useContext(ZZt);
  if (r === void 0) throw new Error("Base UI: ProgressRootContext is missing. Progress parts must be placed within <Progress.Root>.");
  return r;
}
i(a1e, "useProgressRootContext");
var NAi = "data-complete",
  RAi = "data-indeterminate",
  MAi = "data-progressing",
  o1e = {
    status(r) {
      return r === "progressing" ? {
        [MAi]: ""
      } : r === "complete" ? {
        [NAi]: ""
      } : r === "indeterminate" ? {
        [RAi]: ""
      } : null;
    }
  },
  kFr = zpe.forwardRef(i(function (e, a) {
    const {
        format: s,
        getAriaValueText: l,
        locale: u,
        max: p = 100,
        min: m = 0,
        value: b,
        render: g,
        className: _,
        children: k,
        style: x,
        ...C
      } = e,
      [E, A] = zpe.useState();
    let $ = "indeterminate",
      I = null,
      R = null,
      M = "",
      P = "indeterminate progress";
    if (b != null && Number.isFinite(b)) {
      const F = vFr(b, m, p);
      I = JP(Number.isNaN(F) ? 0 : F, 0, 100), R = JP(b, m, p), $ = R === p ? "complete" : "progressing", M = s ? VZt(R, u, s) : VZt(I / 100, u, {
        style: "percent"
      }), P = M;
    }
    const j = zpe.useMemo(() => ({
        status: $
      }), [$]),
      L = {
        "aria-labelledby": E,
        "aria-valuemax": p,
        "aria-valuemin": m,
        "aria-valuenow": R ?? void 0,
        "aria-valuetext": l ? l(M, b) : P,
        role: "progressbar",
        children: n1i(zpe.Fragment, {
          children: [k, TKn("span", {
            role: "presentation",
            style: xq,
            children: "x"
          })]
        })
      },
      z = zpe.useMemo(() => ({
        formattedValue: M,
        percentageValue: I,
        setLabelId: A,
        state: j,
        value: b
      }), [M, I, A, j, b]),
      B = Ui("div", e, {
        state: j,
        ref: a,
        props: [L, C],
        stateAttributesMapping: o1e
      });
    return TKn(ZZt.Provider, {
      value: z,
      children: B
    });
  }, "ProgressRoot"));
kFr.displayName = "ProgressRoot", Gi();
var xFr = r1i.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      ...p
    } = e,
    {
      state: m
    } = a1e();
  return Ui("div", e, {
    state: m,
    ref: a,
    props: p,
    stateAttributesMapping: o1e
  });
}, "ProgressTrack"));
xFr.displayName = "ProgressTrack", Gi();
var CFr = i1i.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      ...p
    } = e,
    {
      percentageValue: m,
      state: b
    } = a1e(),
    g = m == null ? {} : {
      insetInlineStart: 0,
      height: "inherit",
      width: `${m}%`
    };
  return Ui("div", e, {
    state: b,
    ref: a,
    props: [{
      style: g
    }, p],
    stateAttributesMapping: o1e
  });
}, "ProgressIndicator"));
CFr.displayName = "ProgressIndicator", Gi();
var SFr = a1i.forwardRef(i(function (e, a) {
  const {
      className: s,
      render: l,
      children: u,
      style: p,
      ...m
    } = e,
    {
      value: b,
      formattedValue: g,
      state: _
    } = a1e(),
    k = _.status === "indeterminate";
  return Ui("span", e, {
    state: _,
    ref: a,
    props: [{
      "aria-hidden": !0,
      children: typeof u == "function" ? u(k ? "indeterminate" : g, b) : k ? null : g
    }, m],
    stateAttributesMapping: o1e
  });
}, "ProgressValue"));
SFr.displayName = "ProgressValue", Gi();
var EFr = o1i.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      id: p,
      ...m
    } = e,
    {
      setLabelId: b,
      state: g
    } = a1e(),
    _ = IZt(p, b);
  return Ui("span", e, {
    state: g,
    ref: a,
    props: [{
      id: _,
      role: "presentation"
    }, m],
    stateAttributesMapping: o1e
  });
}, "ProgressLabel"));
EFr.displayName = "ProgressLabel", zo(), td();