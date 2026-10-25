function wDr(r) {
  const e = mKn(11),
    {
      elementProps: a,
      render: s,
      state: l
    } = r;
  let u, p;
  e[0] !== a ? ({
    ref: p,
    ...u
  } = a, e[0] = a, e[1] = u, e[2] = p) : (u = e[1], p = e[2]);
  const m = l;
  let b;
  e[3] !== u || e[4] !== p || e[5] !== s || e[6] !== m ? (b = {
    defaultTagName: "div",
    props: u,
    ref: p,
    render: s,
    state: m
  }, e[3] = u, e[4] = p, e[5] = s, e[6] = m, e[7] = b) : b = e[7];
  const g = Kbe(b);
  let _;
  return e[8] !== g || e[9] !== l ? (_ = gEt(bDr.Provider, {
    value: l,
    children: g
  }), e[8] = g, e[9] = l, e[10] = _) : _ = e[10], _;
}
i(wDr, "FieldRootElement");
function _Dr(r) {
  const e = mKn(8);
  let a, s;
  e[0] !== r ? ({
    render: s,
    ...a
  } = r, e[0] = r, e[1] = a, e[2] = s) : (a = e[1], s = e[2]);
  let l;
  e[3] !== s ? (l = i((p, m) => gEt(wDr, {
    elementProps: p,
    render: s,
    state: m
  }), "t1"), e[3] = s, e[4] = l) : l = e[4];
  let u;
  return e[5] !== a || e[6] !== l ? (u = gEt(O$.Root, {
    ...a,
    render: l
  }), e[5] = a, e[6] = l, e[7] = u) : u = e[7], u;
}
i(_Dr, "FieldRoot");
var bh = {
  Root: _Dr,
  Label: O$.Label,
  Description: O$.Description,
  Error: O$.Error,
  Control: O$.Control,
  Validity: O$.Validity,
  Item: O$.Item
};
Aa(), OIe(), K_(), Li();
function vDr() {
  return typeof navigator < "u" && /Mac|iPod|iPhone|iPad/.test(navigator.platform);
}
i(vDr, "isMac");
function r1e(r) {
  if (!(vDr() ? r.metaKey : r.ctrlKey) || r.shiftKey || r.altKey) return !1;
  switch (r.key.toLowerCase()) {
    case "a":
      return r.preventDefault(), r.nativeEvent.stopImmediatePropagation(), r.currentTarget.select(), !0;
    case "c":
    case "v":
    case "x":
    case "z":
      return r.nativeEvent.stopImmediatePropagation(), !0;
    default:
      return !1;
  }
}
i(r1e, "interceptTextEditingModifierShortcut");
var WDe = {
  base: {
    kMeerF: "ui-1k57tk5",
    k3XXqK: "ui-1t137rt",
    kInvED: "ui-1wfwxd8",
    kjBf7l: "ui-1uczgqu",
    kUk6DE: "ui-98rzlu",
    k7Eaqz: "ui-euugli",
    kEafiO: "ui-972fbf",
    kPef9Z: "ui-1ejq31n",
    ke9TFa: "ui-10w94by",
    k8ry5P: "ui-18oe1m7",
    kt9PQ7: "ui-1qhh985",
    kfdmCh: "ui-1sy0etr",
    k2ei4v: "ui-14e42zd",
    kVhnKS: "ui-stzfhl",
    kWkggS: "ui-jbqb8w",
    kMwMTN: "ui-1wd3ewq",
    kMv6JI: "ui-jb2p0i",
    kGuDYH: "ui-11wthnw",
    kLWn49: "ui-1ja60sm",
    kb6lSQ: "ui-12oo3zp",
    k8Qsv1: "ui-19ovir5",
    $$css: !0
  },
  disabled: {
    kkrTdU: "ui-1h6gzvc",
    k8Qsv1: "ui-ompknl",
    $$css: !0
  },
  mono: {
    kMv6JI: "ui-ul7cyv",
    $$css: !0
  },
  monoInput: {
    kGuDYH: "ui-pr5cyi",
    $$css: !0
  }
};
function kDr(r) {
  const e = Bbi(25);
  let a, s, l, u, p, m, b, g;
  e[0] !== r ? ({
    className: a,
    disabled: b,
    mono: g,
    ref: u,
    rootStyle: p,
    style: m,
    onKeyDown: s,
    ...l
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b, e[8] = g) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7], g = e[8]);
  const _ = b === void 0 ? !1 : b,
    k = g === void 0 ? !1 : g,
    x = _ ? WDe.disabled : null,
    C = k ? WDe.mono : null,
    E = k ? WDe.monoInput : null;
  let A;
  e[9] !== a || e[10] !== p || e[11] !== m || e[12] !== x || e[13] !== C || e[14] !== E ? (A = Ne({
    rootClass: "ui-input-group__input",
    stylexStyles: [WDe.base, x, C, E, p],
    className: a,
    style: m
  }), e[9] = a, e[10] = p, e[11] = m, e[12] = x, e[13] = C, e[14] = E, e[15] = A) : A = e[15];
  const $ = A;
  let I;
  e[16] !== s ? (I = i(P => {
    s?.(P), !P.defaultPrevented && r1e(P);
  }, "t7"), e[16] = s, e[17] = I) : I = e[17];
  const R = I;
  let M;
  return e[18] !== _ || e[19] !== R || e[20] !== $.className || e[21] !== $.style || e[22] !== l || e[23] !== u ? (M = qbi("input", {
    ref: u,
    className: $.className,
    style: $.style,
    disabled: _,
    onKeyDown: R,
    ...l
  }), e[18] = _, e[19] = R, e[20] = $.className, e[21] = $.style, e[22] = l, e[23] = u, e[24] = M) : M = e[24], M;
}
i(kDr, "InputChrome");
var Sw = {
    base: {
      "--ui-input-group-border-width": "ui-1cx02xk",
      "--ui-input-group-padding-block": "ui-1we15r7",
      "--ui-input-group-padding-inline": "ui-vnd6s4",
      "--input-group-button-inset": "ui-1c59nzh",
      "--ui-input-group-stroke-rest": "ui-ja7v4d",
      k1xSpc: "ui-78zum5",
      kGNEyG: "ui-6s0dn4",
      kB7OPa: "ui-9f619",
      kzqmXN: "ui-h8yej3",
      kEafiO: "ui-178xt8z",
      kPef9Z: "ui-13fuv20",
      kLZC3w: "ui-or0oem ui-9afaxg ui-4vz0kq",
      ke9TFa: "ui-1lun4ml",
      k8ry5P: "ui-18b5jzi",
      kBCPoo: "ui-2an0dy ui-jsivns ui-1n6ytmu",
      kt9PQ7: "ui-so031l",
      kfdmCh: "ui-1q0q8m5",
      kL6WhQ: "ui-snjbj6 ui-illscj ui-1rfq9xa",
      k2ei4v: "ui-pilrb4",
      kVhnKS: "ui-1t7ytsu",
      kGJrpR: "ui-iui3t5 ui-16dcxar ui-ghzbfo",
      kaIpWk: "ui-1043rbw",
      kLKAdn: "ui-e8kt42",
      kwRFfy: "ui-n29lvp",
      kGO01o: "ui-1ftrzfz",
      kZCmMZ: "ui-1ecvjd7",
      kWkggS: "ui-1gwrjia",
      k1ekBW: "ui-1oy24xj",
      kIyJzY: "ui-g3p6pi ui-sagj69",
      kAMwcw: "ui-6ekqhr",
      khiITx: "ui-vmahel",
      kTUp5R: "ui-lh3980",
      $$css: !0
    },
    disabled: {
      kLZC3w: "ui-1aeic0j",
      kBCPoo: "ui-5q6521",
      kL6WhQ: "ui-17fyfba",
      kGJrpR: "ui-4n2izg",
      kkrTdU: "ui-1h6gzvc",
      kSiTet: "ui-byyjgo",
      $$css: !0
    },
    sizeMd: {
      "--ui-input-group-padding-block": "ui-174jhef",
      "--ui-input-group-padding-inline": "ui-xlcw59",
      "--input-group-button-inset": "ui-1ethuh",
      kZKoxP: "ui-1e94bgo",
      kOIVth: "ui-11twubx",
      $$css: !0
    },
    sizeLg: {
      "--ui-input-group-padding-block": "ui-174jhef",
      "--ui-input-group-padding-inline": "ui-cby3z1",
      "--input-group-button-inset": "ui-1u9w55t",
      kZKoxP: "ui-170hpbr",
      kOIVth: "ui-pkkfsy",
      $$css: !0
    },
    sizeXl: {
      "--ui-input-group-padding-block": "ui-17wxzvn",
      "--ui-input-group-padding-inline": "ui-cby3z1",
      "--input-group-button-inset": "ui-1ethuh",
      kOIVth: "ui-ehausa",
      $$css: !0
    },
    layoutTextarea: {
      kGNEyG: "ui-1cy8zhl",
      kZKoxP: "ui-t7dq6l",
      kAzted: "ui-16ry4p3",
      $$css: !0
    },
    layoutTextareaMd: {
      kAzted: "ui-t6xkjb",
      $$css: !0
    },
    layoutTextareaLg: {
      kAzted: "ui-16ry4p3",
      $$css: !0
    },
    frameContent: {
      kzqmXN: "ui-q8za26",
      kqGvvJ: "ui-1k4kybs",
      kUOVxO: "ui-d1nd0v",
      $$css: !0
    },
    variantDefault: {
      "--ui-input-group-stroke-rest": "ui-l27skc",
      $$css: !0
    },
    variantElevated: {
      kWkggS: "ui-f1vpex",
      $$css: !0
    },
    variantGhost: {
      kWkggS: "ui-jbqb8w ui-qjnua1 ui-aig341",
      kLZC3w: "ui-1v8p93f",
      kBCPoo: "ui-1o3jo1z",
      kL6WhQ: "ui-16stqrj",
      kGJrpR: "ui-v5lvn5",
      $$css: !0
    },
    variantUnfilled: {
      "--ui-input-group-border-width": "ui-qkl0tc",
      "--ui-input-group-padding-block": "ui-1we15r7",
      "--ui-input-group-padding-inline": "ui-vnd6s4",
      kWkggS: "ui-jbqb8w",
      kEafiO: "ui-972fbf",
      kPef9Z: "ui-1ejq31n",
      kLZC3w: "ui-1b4hy2t",
      ke9TFa: "ui-10w94by",
      k8ry5P: "ui-18oe1m7",
      kBCPoo: "ui-1273586",
      kt9PQ7: "ui-1qhh985",
      kfdmCh: "ui-1sy0etr",
      kL6WhQ: "ui-1tnzt7h",
      k2ei4v: "ui-14e42zd",
      kVhnKS: "ui-stzfhl",
      kGJrpR: "ui-1mi4oqr",
      kOIVth: "ui-137clkk",
      kGVxlE: "ui-1gnnqk1 ui-15ysqaf",
      $$css: !0
    },
    variantUnfilledSize: {
      kZKoxP: "ui-t7dq6l",
      $$css: !0
    },
    shapePill: {
      kaIpWk: "ui-1i4c3av",
      $$css: !0
    }
  },
  Rq = {
    field: {
      kMeerF: "ui-1k57tk5",
      k3XXqK: "ui-1t137rt",
      kInvED: "ui-1wfwxd8",
      kjBf7l: "ui-1uczgqu",
      kUk6DE: "ui-98rzlu",
      k7Eaqz: "ui-euugli",
      kEafiO: "ui-972fbf",
      kPef9Z: "ui-1ejq31n",
      ke9TFa: "ui-10w94by",
      k8ry5P: "ui-18oe1m7",
      kt9PQ7: "ui-1qhh985",
      kfdmCh: "ui-1sy0etr",
      k2ei4v: "ui-14e42zd",
      kVhnKS: "ui-stzfhl",
      kWkggS: "ui-jbqb8w",
      kMwMTN: "ui-1wd3ewq",
      kMv6JI: "ui-jb2p0i",
      kGuDYH: "ui-11wthnw",
      kLWn49: "ui-1ja60sm",
      kb6lSQ: "ui-12oo3zp",
      kAzted: "ui-10fesj9",
      kHenm0: "ui-tt52l0",
      kORKVm: "ui-10wlt62",
      k8Qsv1: "ui-19ovir5",
      $$css: !0
    },
    disabled: {
      kkrTdU: "ui-1h6gzvc",
      k8Qsv1: "ui-ompknl",
      $$css: !0
    },
    mono: {
      kMv6JI: "ui-ul7cyv",
      $$css: !0
    },
    autoSizeContent: {
      kOwNse: "ui-i3vqlg",
      kAzted: "ui-10fesj9 ui-1mcog50",
      kORKVm: "ui-10wlt62 ui-n0h0yx",
      $$css: !0
    },
    autoSizeContentMaxRows: {
      kskxy: "ui-17r4vdi",
      $$css: !0
    },
    autoSizeRows: i((r, e) => [{
      "--ui-input-group-textarea-min-rows": String(r) != null ? "ui-so4lmt" : String(r),
      "--ui-input-group-textarea-max-rows": String(e) != null ? "ui-1554sew" : String(e),
      $$css: !0
    }, {
      "--x---ui-input-group-textarea-min-rows": String(r) != null ? String(r) : void 0,
      "--x---ui-input-group-textarea-max-rows": String(e) != null ? String(e) : void 0
    }], "autoSizeRows"),
    collapseBlur: {
      kskxy: "ui-1kxtfma ui-5u5ifr",
      kORKVm: "ui-10wlt62",
      $$css: !0
    }
  },
  YQ = {
    base: {
      k1xSpc: "ui-78zum5",
      kGNEyG: "ui-6s0dn4",
      kmuXW: "ui-2lah0s",
      kMwMTN: "ui-1mh7f6w",
      keTefX: "ui-1lziwak ui-dve3mh",
      k71WvV: "ui-14z9mp ui-rybaqh",
      $$css: !0
    },
    textareaLayout: {
      kAzted: "ui-1tn5z8q",
      $$css: !0
    }
  },
  xDr = {
    base: {
      k1xSpc: "ui-78zum5",
      kGNEyG: "ui-6s0dn4",
      kmuXW: "ui-2lah0s",
      kMwMTN: "ui-19aaqeu",
      kGuDYH: "ui-11wthnw",
      kLWn49: "ui-1ja60sm",
      kb6lSQ: "ui-12oo3zp",
      $$css: !0
    },
    mono: {
      kMv6JI: "ui-ul7cyv",
      $$css: !0
    }
  },
  aAi = {
    md: Sw.sizeMd,
    lg: Sw.sizeLg,
    xl: Sw.sizeXl
  },
  oAi = {
    md: Sw.layoutTextareaMd,
    lg: Sw.layoutTextareaLg,
    xl: null
  },
  sAi = {
    container: null,
    content: Sw.frameContent
  },
  cAi = {
    default: Sw.variantDefault,
    elevated: Sw.variantElevated,
    ghost: Sw.variantGhost,
    unfilled: Sw.variantUnfilled
  },
  lAi = {
    rounded: null,
    pill: Sw.shapePill
  },
  CDr = Pbi(null);
function YP(r) {
  const e = jbi(CDr);
  if (!e) throw new Error(`${r} must be used within InputGroup.Root`);
  return e;
}
i(YP, "useInputGroupPartContext");
function SDr() {
  return YP("InputGroup.useContext");
}
i(SDr, "useInputGroupContext");
var uAi = {
    md: "sm",
    lg: "base",
    xl: "lg"
  },
  dAi = {
    md: "sm",
    lg: "sm",
    xl: "sm"
  },
  pAi = {
    md: "sm",
    lg: "sm",
    xl: "md"
  };
function EDr() {
  return typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("field-sizing", "content");
}
i(EDr, "supportsFieldSizingContent");
function jZt(r) {
  const e = Bz(35),
    {
      variant: a,
      frame: s,
      size: l,
      shape: u,
      layout: p,
      mono: m,
      disabled: b,
      rootStyle: g,
      className: _,
      children: k
    } = r,
    x = a === void 0 ? "default" : a,
    C = s === void 0 ? "container" : s,
    E = l === void 0 ? "lg" : l,
    A = u === void 0 ? "rounded" : u,
    $ = p === void 0 ? "default" : p,
    I = m === void 0 ? !1 : m,
    R = b === void 0 ? !1 : b,
    M = yDr(),
    P = R || M?.disabled === !0,
    j = aAi[E],
    L = $ === "textarea" ? Sw.layoutTextarea : null,
    z = $ === "textarea" ? oAi[E] : null,
    B = sAi[C],
    F = cAi[x],
    q = x === "unfilled" ? Sw.variantUnfilledSize : null,
    H = lAi[A],
    Z = P ? Sw.disabled : null;
  let V;
  e[0] !== _ || e[1] !== g || e[2] !== z || e[3] !== B || e[4] !== F || e[5] !== q || e[6] !== H || e[7] !== Z || e[8] !== j || e[9] !== L ? (V = Ne({
    rootClass: "ui-input-group",
    stylexStyles: [Sw.base, j, L, z, B, F, q, H, Z, g],
    className: _
  }), e[0] = _, e[1] = g, e[2] = z, e[3] = B, e[4] = F, e[5] = q, e[6] = H, e[7] = Z, e[8] = j, e[9] = L, e[10] = V) : V = e[10];
  const K = V;
  let X;
  e[11] !== P || e[12] !== $ || e[13] !== I ? (X = {
    disabled: P,
    layout: $,
    mono: I
  }, e[11] = P, e[12] = $, e[13] = I, e[14] = X) : X = e[14];
  const J = uAi[E],
    te = dAi[E],
    ne = pAi[E],
    ie = P || void 0,
    W = A !== "rounded" ? A : void 0,
    oe = $ === "textarea" ? "textarea" : void 0,
    le = I || void 0,
    Q = P || void 0;
  let ce;
  e[15] !== k || e[16] !== C || e[17] !== K.className || e[18] !== K.style || e[19] !== E || e[20] !== W || e[21] !== oe || e[22] !== le || e[23] !== Q || e[24] !== x ? (ce = zk("div", {
    className: K.className,
    style: K.style,
    "data-variant": x,
    "data-frame": C,
    "data-size": E,
    "data-shape": W,
    "data-layout": oe,
    "data-mono": le,
    "data-disabled": Q,
    children: k
  }), e[15] = k, e[16] = C, e[17] = K.className, e[18] = K.style, e[19] = E, e[20] = W, e[21] = oe, e[22] = le, e[23] = Q, e[24] = x, e[25] = ce) : ce = e[25];
  let de;
  e[26] !== J || e[27] !== te || e[28] !== ne || e[29] !== ie || e[30] !== ce ? (de = zk(t3, {
    iconSize: J,
    iconButtonSize: te,
    buttonSize: ne,
    disabled: ie,
    children: ce
  }), e[26] = J, e[27] = te, e[28] = ne, e[29] = ie, e[30] = ce, e[31] = de) : de = e[31];
  let pe;
  return e[32] !== X || e[33] !== de ? (pe = zk(CDr.Provider, {
    value: X,
    children: de
  }), e[32] = X, e[33] = de, e[34] = pe) : pe = e[34], pe;
}
i(jZt, "InputGroupRoot");
function ADr(r) {
  const e = Bz(17);
  let a, s, l, u, p, m;
  e[0] !== r ? ({
    className: a,
    disabled: s,
    ref: u,
    rootStyle: p,
    style: m,
    ...l
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6]);
  const b = YP("InputGroup.Input"),
    g = b.disabled || s === !0;
  let _;
  e[7] !== b.mono || e[8] !== p ? (_ = zk(kDr, {
    mono: b.mono,
    rootStyle: p
  }), e[7] = b.mono, e[8] = p, e[9] = _) : _ = e[9];
  let k;
  return e[10] !== a || e[11] !== g || e[12] !== l || e[13] !== u || e[14] !== m || e[15] !== _ ? (k = zk(gDr, {
    ...l,
    className: a,
    disabled: g,
    ref: u,
    render: _,
    style: m
  }), e[10] = a, e[11] = g, e[12] = l, e[13] = u, e[14] = m, e[15] = _, e[16] = k) : k = e[16], k;
}
i(ADr, "InputGroupInput");
function TDr(r) {
  const e = Bz(67);
  let a, s, l, u, p, m, b, g, _, k, x, C, E, A, $, I, R, M;
  e[0] !== r ? ({
    className: a,
    disabled: s,
    ref: x,
    rootStyle: C,
    style: A,
    onKeyDown: g,
    onInput: b,
    onFocus: m,
    onBlur: p,
    minRows: $,
    maxRows: u,
    autoResize: I,
    collapseToSingleLineWhenBlurred: R,
    rows: E,
    value: M,
    placeholder: _,
    focusedPlaceholder: l,
    ...k
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b, e[8] = g, e[9] = _, e[10] = k, e[11] = x, e[12] = C, e[13] = E, e[14] = A, e[15] = $, e[16] = I, e[17] = R, e[18] = M) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7], g = e[8], _ = e[9], k = e[10], x = e[11], C = e[12], E = e[13], A = e[14], $ = e[15], I = e[16], R = e[17], M = e[18]);
  const P = $ === void 0 ? 1 : $,
    j = I === void 0 ? !0 : I,
    L = R === void 0 ? !1 : R,
    z = YP("InputGroup.Textarea"),
    B = z.disabled || s === !0,
    F = P < 1 ? 1 : P,
    q = u === void 0 ? void 0 : u < F ? F : u,
    H = j && !L,
    Z = Math.min(Math.max(E ?? F, F), q ?? Number.POSITIVE_INFINITY),
    V = B ? Rq.disabled : null,
    K = z.mono ? Rq.mono : null,
    X = L ? Rq.collapseBlur : null,
    J = H ? Rq.autoSizeContent : null,
    te = H && q !== void 0 ? Rq.autoSizeContentMaxRows : null;
  let ne;
  e[19] !== a || e[20] !== Z || e[21] !== q || e[22] !== C || e[23] !== H || e[24] !== A || e[25] !== V || e[26] !== K || e[27] !== X || e[28] !== J || e[29] !== te ? (ne = Ne({
    rootClass: "ui-input-group__textarea",
    stylexStyles: [Rq.field, V, K, X, J, te, H ? Rq.autoSizeRows(Z, q ?? Z) : null, C],
    className: a,
    style: A
  }), e[19] = a, e[20] = Z, e[21] = q, e[22] = C, e[23] = H, e[24] = A, e[25] = V, e[26] = K, e[27] = X, e[28] = J, e[29] = te, e[30] = ne) : ne = e[30];
  const ie = ne,
    W = Dbi(null);
  let oe;
  e[31] !== x ? (oe = [W, x], e[31] = x, e[32] = oe) : oe = e[32];
  const le = ev(oe),
    [Q, ce] = Fbi(!1);
  let de;
  e[33] !== j || e[34] !== q || e[35] !== F || e[36] !== E || e[37] !== H ? (de = i(() => {
    if (!j) return;
    const Ie = W.current;
    if (!Ie || H && Ie.style.height === "" && EDr()) return;
    if (q === F && (E === void 0 || E === F)) {
      Ie.style.height = "", Ie.style.overflowY = "auto";
      return;
    }
    Ie.style.height = "auto";
    const De = window.getComputedStyle(Ie),
      Ze = Number.parseFloat(De.lineHeight),
      Ge = Number.parseFloat(De.paddingTop) || 0,
      at = Number.parseFloat(De.paddingBottom) || 0,
      Me = Number.parseFloat(De.borderTopWidth) || 0,
      We = Number.parseFloat(De.borderBottomWidth) || 0,
      re = Ge + at + Me + We,
      Je = Number.isFinite(Ze) && Ze > 0 ? re + Ze * F : 0,
      rt = q !== void 0 && Number.isFinite(Ze) && Ze > 0 ? re + Ze * q : void 0,
      lt = Math.max(Ie.scrollHeight, Je),
      Fe = rt !== void 0 ? Math.min(lt, rt) : lt;
    Ie.style.height = `${Fe}px`, Ie.style.overflowY = rt !== void 0 && Ie.scrollHeight > rt ? "auto" : "hidden";
  }, "t11"), e[33] = j, e[34] = q, e[35] = F, e[36] = E, e[37] = H, e[38] = de) : de = e[38];
  const pe = de;
  let ye;
  e[39] !== pe ? (ye = i(() => {
    pe();
  }, "t12"), e[39] = pe, e[40] = ye) : ye = e[40];
  let ue;
  e[41] !== pe || e[42] !== M ? (ue = [M, pe], e[41] = pe, e[42] = M, e[43] = ue) : ue = e[43], Lbi(ye, ue);
  let ge;
  e[44] !== g ? (ge = i(Ie => {
    g?.(Ie), !Ie.defaultPrevented && r1e(Ie);
  }, "t14"), e[44] = g, e[45] = ge) : ge = e[45];
  const we = ge;
  let Ce;
  e[46] !== b || e[47] !== pe ? (Ce = i(Ie => {
    b?.(Ie), Ie.defaultPrevented || pe();
  }, "t15"), e[46] = b, e[47] = pe, e[48] = Ce) : Ce = e[48];
  const Ae = Ce;
  let Se;
  e[49] !== m ? (Se = i(Ie => {
    ce(!0), m?.(Ie);
  }, "t16"), e[49] = m, e[50] = Se) : Se = e[50];
  const je = Se;
  let He;
  e[51] !== p ? (He = i(Ie => {
    ce(!1), p?.(Ie);
  }, "t17"), e[51] = p, e[52] = He) : He = e[52];
  const Ue = He,
    et = E ?? F,
    ut = Q && l !== void 0 ? l : _,
    nt = L ? "" : void 0;
  let Ve;
  return e[53] !== B || e[54] !== ut || e[55] !== Ue || e[56] !== je || e[57] !== Ae || e[58] !== we || e[59] !== le || e[60] !== k || e[61] !== et || e[62] !== nt || e[63] !== ie.className || e[64] !== ie.style || e[65] !== M ? (Ve = zk("textarea", {
    ref: le,
    className: ie.className,
    style: ie.style,
    disabled: B,
    onKeyDown: we,
    rows: et,
    value: M,
    placeholder: ut,
    ...k,
    "data-textarea-collapse-blur": nt,
    onInput: Ae,
    onFocus: je,
    onBlur: Ue
  }), e[53] = B, e[54] = ut, e[55] = Ue, e[56] = je, e[57] = Ae, e[58] = we, e[59] = le, e[60] = k, e[61] = et, e[62] = nt, e[63] = ie.className, e[64] = ie.style, e[65] = M, e[66] = Ve) : Ve = e[66], Ve;
}
i(TDr, "InputGroupTextarea");
function $Dr(r) {
  const e = Bz(16);
  let a, s, l, u;
  e[0] !== r ? ({
    addonStyle: a,
    className: s,
    ref: u,
    ...l
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u) : (a = e[1], s = e[2], l = e[3], u = e[4]);
  const m = YP("InputGroup.Icon").layout === "textarea" ? YQ.textareaLayout : null;
  let b;
  e[5] !== a || e[6] !== s || e[7] !== m ? (b = Ne({
    rootClass: "ui-input-group__addon",
    stylexStyles: [YQ.base, m, a],
    className: s
  }), e[5] = a, e[6] = s, e[7] = m, e[8] = b) : b = e[8];
  const g = b;
  let _;
  e[9] !== l || e[10] !== u ? (_ = zk(Mn, {
    ref: u,
    ...l
  }), e[9] = l, e[10] = u, e[11] = _) : _ = e[11];
  let k;
  return e[12] !== g.className || e[13] !== g.style || e[14] !== _ ? (k = zk("span", {
    className: g.className,
    style: g.style,
    children: _
  }), e[12] = g.className, e[13] = g.style, e[14] = _, e[15] = k) : k = e[15], k;
}
i($Dr, "InputGroupIcon");
function IDr(r) {
  const e = Bz(18);
  let a, s, l, u, p;
  e[0] !== r ? ({
    addonStyle: a,
    className: s,
    disabled: l,
    ref: p,
    ...u
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5]);
  const m = YP("InputGroup.IconButton"),
    b = m.disabled ? !0 : l,
    g = m.layout === "textarea" ? YQ.textareaLayout : null;
  let _;
  e[6] !== a || e[7] !== s || e[8] !== g ? (_ = Ne({
    rootClass: "ui-input-group__addon",
    stylexStyles: [YQ.base, g, a],
    className: s
  }), e[6] = a, e[7] = s, e[8] = g, e[9] = _) : _ = e[9];
  const k = _;
  let x;
  e[10] !== b || e[11] !== u || e[12] !== p ? (x = zk($b, {
    ref: p,
    disabled: b,
    ...u
  }), e[10] = b, e[11] = u, e[12] = p, e[13] = x) : x = e[13];
  let C;
  return e[14] !== k.className || e[15] !== k.style || e[16] !== x ? (C = zk("span", {
    className: k.className,
    style: k.style,
    children: x
  }), e[14] = k.className, e[15] = k.style, e[16] = x, e[17] = C) : C = e[17], C;
}
i(IDr, "InputGroupIconButton");
function NDr(r) {
  const e = Bz(18);
  let a, s, l, u, p;
  e[0] !== r ? ({
    addonStyle: a,
    className: s,
    disabled: l,
    ref: p,
    ...u
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5]);
  const m = YP("InputGroup.Button"),
    b = m.disabled ? !0 : l,
    g = m.layout === "textarea" ? YQ.textareaLayout : null;
  let _;
  e[6] !== a || e[7] !== s || e[8] !== g ? (_ = Ne({
    rootClass: "ui-input-group__addon",
    stylexStyles: [YQ.base, g, a],
    className: s
  }), e[6] = a, e[7] = s, e[8] = g, e[9] = _) : _ = e[9];
  const k = _;
  let x;
  e[10] !== b || e[11] !== u || e[12] !== p ? (x = zk($a, {
    ref: p,
    disabled: b,
    ...u
  }), e[10] = b, e[11] = u, e[12] = p, e[13] = x) : x = e[13];
  let C;
  return e[14] !== k.className || e[15] !== k.style || e[16] !== x ? (C = zk("span", {
    className: k.className,
    style: k.style,
    children: x
  }), e[14] = k.className, e[15] = k.style, e[16] = x, e[17] = C) : C = e[17], C;
}
i(NDr, "InputGroupButton");
function RDr(r) {
  const e = Bz(7),
    {
      className: a,
      children: s
    } = r,
    u = YP("InputGroup.Span").mono ? xDr.mono : null;
  let p;
  e[0] !== a || e[1] !== u ? (p = Ne({
    rootClass: "ui-input-group__span",
    stylexStyles: [xDr.base, u],
    className: a
  }), e[0] = a, e[1] = u, e[2] = p) : p = e[2];
  const m = p;
  let b;
  return e[3] !== s || e[4] !== m.className || e[5] !== m.style ? (b = zk("span", {
    className: m.className,
    style: m.style,
    children: s
  }), e[3] = s, e[4] = m.className, e[5] = m.style, e[6] = b) : b = e[6], b;
}
i(RDr, "InputGroupSpan");
var Xy = Object.assign(jZt, {
    Root: jZt,
    Input: ADr,
    Textarea: TDr,
    Icon: $Dr,
    IconButton: IDr,
    Button: NDr,
    Span: RDr,
    useContext: SDr
  }),
  mAi = {
    "ui--default-marker": "ui--default-marker",
    $$css: !0
  },
  MDr = {
    inputGroup: {
      kOIVth: "ui-xhr3t",
      $$css: !0
    },
    inputRow: {
      kkrTdU: "ui-1ed109x",
      $$css: !0
    }
  },
  fAi = new Set(["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown", "Tab", "Escape"]),
  hAi = new Set(["ArrowLeft", "ArrowRight", "Home", "End"]),
  gAi = ['[role="menuitem"]:not([data-disabled])', '[role="menuitemcheckbox"]:not([data-disabled])', '[role="menuitemradio"]:not([data-disabled])'].join(","),
  bAi = '[role="menuitem"],[role="menuitemcheckbox"],[role="menuitemradio"]';
function LZt(r) {
  const e = dEt(11),
    {
      children: a,
      leading: s,
      trailing: l,
      scope: u
    } = r,
    p = `${u}-row`;
  let m;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (m = _n(mAi, DDe, MDr.inputRow), e[0] = m) : m = e[0];
  let b;
  e[1] !== s || e[2] !== u ? (b = s != null ? Dpe("span", {
    "data-component": `${u}-leading`,
    ..._n(LLr),
    children: s
  }) : null, e[1] = s, e[2] = u, e[3] = b) : b = e[3];
  let g;
  e[4] !== a || e[5] !== b || e[6] !== l ? (g = Ubi(Xy.Root, {
    rootStyle: MDr.inputGroup,
    size: "lg",
    variant: "unfilled",
    children: [b, a, l]
  }), e[4] = a, e[5] = b, e[6] = l, e[7] = g) : g = e[7];
  let _;
  return e[8] !== p || e[9] !== g ? (_ = Dpe("div", {
    "data-component": p,
    ...m,
    children: g
  }), e[8] = p, e[9] = g, e[10] = _) : _ = e[10], _;
}
i(LZt, "MenuInputHeader");
function PDr(r, e) {
  const a = r.closest('[data-component="menu-popup"]');
  if (!(a instanceof HTMLElement)) return;
  const s = i(b => Array.from(b.querySelectorAll(gAi)).filter(g => g.getAttribute("aria-disabled") !== "true"), "enabledItems"),
    l = a.querySelector('[data-component="list-popup-scroll"]'),
    u = l instanceof HTMLElement ? s(l) : [],
    p = u.length > 0 ? u : s(a);
  (e === "next" ? p[0] : p[p.length - 1])?.focus();
}
i(PDr, "focusAdjacentMenuItem");
function jDr(r) {
  const e = dEt(3);
  let a, s;
  e[0] !== r ? (a = i(() => {
    const l = r.current,
      u = l?.closest('[data-component="menu-popup"]');
    if (l == null || !(u instanceof HTMLElement)) return;
    const {
      activeElement: p,
      body: m
    } = l.ownerDocument;
    let b = p !== null && p !== m && !u.contains(p);
    const g = i(() => {
        b = !1;
      }, "stopReclaim"),
      _ = i(x => {
        !b || x.target === l || (b = !1, l.focus({
          preventScroll: !0
        }));
      }, "handleFocusIn"),
      k = i(x => {
        if (b = !1, x.key !== "ArrowUp" && x.key !== "ArrowDown" || x.metaKey || x.ctrlKey || x.altKey || x.shiftKey || x.target === l) return;
        const C = Array.from(u.querySelectorAll(bAi)),
          E = x.key === "ArrowUp" ? C[0] : C[C.length - 1];
        E === void 0 || x.target !== E || (x.preventDefault(), x.stopPropagation(), l.focus({
          preventScroll: !0
        }));
      }, "handleKeyDown");
    return u.addEventListener("focusin", _), u.addEventListener("keydown", k, !0), u.addEventListener("pointerdown", g, !0), u.addEventListener("pointermove", g, !0), () => {
      u.removeEventListener("focusin", _), u.removeEventListener("keydown", k, !0), u.removeEventListener("pointerdown", g, !0), u.removeEventListener("pointermove", g, !0);
    };
  }, "t0"), s = [r], e[0] = r, e[1] = a, e[2] = s) : (a = e[1], s = e[2]), nKn(a, s);
}
i(jDr, "useMenuInputKeyboardLoop");
function LDr(r, e) {
  if (!r1e(r)) {
    if (r.key === "Enter") {
      if (r.nativeEvent.isComposing || r.nativeEvent.keyCode === 229) {
        r.stopPropagation();
        return;
      }
      r.preventDefault(), r.stopPropagation(), e?.(r.currentTarget.value);
      return;
    }
    if (r.key === "ArrowDown" || r.key === "ArrowUp") {
      r.preventDefault(), r.stopPropagation(), PDr(r.currentTarget, r.key === "ArrowDown" ? "next" : "prev");
      return;
    }
    if (hAi.has(r.key) && r.currentTarget.value !== "" && !r.metaKey && !r.ctrlKey && !r.altKey) {
      r.stopPropagation();
      return;
    }
    fAi.has(r.key) || r.metaKey || r.ctrlKey || r.altKey || r.stopPropagation();
  }
}
i(LDr, "handleMenuInputKeyDown");
function DDr(r) {
  const e = dEt(25),
    {
      value: a,
      defaultValue: s,
      onChange: l,
      onSubmit: u,
      placeholder: p,
      leading: m,
      trailing: b,
      "aria-label": g,
      "aria-invalid": _,
      autoFocus: k,
      inputMode: x,
      type: C,
      disabled: E,
      ref: A
    } = r,
    $ = k === void 0 ? !1 : k,
    I = C === void 0 ? "text" : C,
    R = Abi(null);
  let M;
  e[0] !== A ? (M = [R, A], e[0] = A, e[1] = M) : M = e[1];
  const P = ev(M);
  jDr(R), WLr();
  let j, L;
  e[2] !== $ ? (j = i(() => {
    $ && R.current?.focus({
      preventScroll: !0
    });
  }, "t4"), L = [$], e[2] = $, e[3] = j, e[4] = L) : (j = e[3], L = e[4]), nKn(j, L);
  const z = g ?? p ?? "Menu input";
  let B;
  e[5] !== l ? (B = i(Z => l?.(Z.currentTarget.value), "t7"), e[5] = l, e[6] = B) : B = e[6];
  let F;
  e[7] !== u ? (F = i(Z => LDr(Z, u), "t8"), e[7] = u, e[8] = F) : F = e[8];
  let q;
  e[9] !== _ || e[10] !== s || e[11] !== E || e[12] !== x || e[13] !== P || e[14] !== p || e[15] !== z || e[16] !== B || e[17] !== F || e[18] !== I || e[19] !== a ? (q = Dpe(Xy.Input, {
    "aria-label": z,
    "aria-invalid": _,
    autoComplete: "off",
    defaultValue: s,
    disabled: E,
    inputMode: x,
    onChange: B,
    onClick: ODr,
    onKeyDown: F,
    onPointerDown: FDr,
    placeholder: p,
    ref: P,
    type: I,
    value: a
  }), e[9] = _, e[10] = s, e[11] = E, e[12] = x, e[13] = P, e[14] = p, e[15] = z, e[16] = B, e[17] = F, e[18] = I, e[19] = a, e[20] = q) : q = e[20];
  let H;
  return e[21] !== m || e[22] !== q || e[23] !== b ? (H = Dpe("div", {
    "data-component": "menu-input",
    children: Dpe(LZt, {
      leading: m,
      scope: "menu-input",
      trailing: b,
      children: q
    })
  }), e[21] = m, e[22] = q, e[23] = b, e[24] = H) : H = e[24], H;
}
i(DDr, "MenuInput");
function FDr(r) {
  return r.stopPropagation();
}
i(FDr, "_temp2");
function ODr(r) {
  return r.stopPropagation();
}
i(ODr, "_temp"), zo();
var DZt = {};
Qr(DZt, {
  Indicator: () => WDr,
  Root: () => GDr
}), Ol(), OT(), Co(), _C(), Gp();
function zDr(r) {
  if (!r) return null;
  for (const e of r.elements) {
    const a = e.tagName;
    if (a === "BUTTON" || a === "INPUT") {
      const s = e;
      if (s.type === "submit") return s;
    }
  }
  return null;
}
i(zDr, "getDefaultFormSubmitter");
var yAi = "data-checked",
  wAi = "data-unchecked";
function FZt(r) {
  return {
    checked(e) {
      return r.indeterminate ? {} : e ? {
        [yAi]: ""
      } : {
        [wAi]: ""
      };
    },
    ...x3
  };
}
i(FZt, "getCheckboxStateAttributesMapping"), Hme(), Gi(), Xm(), X_(), Zme();
var BDr = hKn.createContext(void 0);
BDr.displayName = "CheckboxGroupContext";
function qDr() {
  return hKn.useContext(BDr);
}
i(qDr, "useCheckboxGroupContext");
var OZt = gKn.createContext(void 0);
OZt.displayName = "CheckboxRootContext";
function UDr() {
  const r = gKn.useContext(OZt);
  if (r === void 0) throw new Error("Base UI: CheckboxRootContext is missing. Checkbox parts must be placed within <Checkbox.Root>.");
  return r;
}
i(UDr, "useCheckboxRootContext"), Hc(), tc();
var _Ai = "data-parent",
  GDr = BX.forwardRef(i(function (e, a) {
    const {
        checked: s,
        className: l,
        defaultChecked: u = !1,
        "aria-labelledby": p,
        disabled: m = !1,
        form: b,
        id: g,
        indeterminate: _ = !1,
        inputRef: k,
        name: x,
        onCheckedChange: C,
        parent: E = !1,
        readOnly: A = !1,
        render: $,
        required: I = !1,
        uncheckedValue: R,
        value: M,
        nativeButton: P = !1,
        style: j,
        ...L
      } = e,
      {
        clearErrors: z
      } = g8(),
      {
        disabled: B,
        name: F,
        setDirty: q,
        setFilled: H,
        setFocused: Z,
        setTouched: V,
        state: K,
        validationMode: X,
        validityData: J,
        validation: te
      } = Bg(),
      ne = n1e(),
      {
        labelId: ie,
        registerControlId: W,
        getDescriptionProps: oe
      } = Ky(),
      le = qDr(),
      Q = le?.allValues === void 0 ? void 0 : le.parent,
      ce = Q !== void 0,
      de = B || ne.disabled || le?.disabled || m,
      pe = F ?? x,
      ye = M ?? pe,
      ue = um(),
      ge = le?.registerControlId !== W,
      we = z$({
        id: g || void 0,
        enabled: ge
      }),
      Ce = P ? we : ue;
    let Ae = {};
    ce && (E ? Ae = Q.getParentProps() : ye !== void 0 && (Ae = Q.getChildProps(ye)));
    const {
        checked: Se = s,
        indeterminate: je = _,
        onCheckedChange: He,
        ...Ue
      } = Ae,
      et = le?.value,
      ut = BX.useRef(null),
      {
        getButtonProps: nt,
        buttonRef: Ve
      } = v0({
        disabled: de,
        native: P
      }),
      Ie = le?.validation ?? te,
      [De, Ze] = c3({
        controlled: ye !== void 0 && et !== void 0 && !E ? et.includes(ye) : Se,
        default: u,
        name: "Checkbox",
        state: "checked"
      }),
      Ge = ce ? !!Se : De,
      at = ce && je || _;
    XQ(ut, ue, De, void 0, !le && !de, x);
    const Me = Q?.registerChildId,
      We = BX.useRef(null),
      re = Ie.registerInput,
      Je = le ? ye : void 0,
      rt = BX.useCallback(wt => re(wt, {
        controlRef: ut,
        value: Je
      }), [re, Je]),
      lt = J_(k, We, E ? void 0 : rt),
      Fe = qDe(p, ie, We, !P, we);
    Lr(() => {
      We.current && (We.current.indeterminate = at), le || H(De);
    }, [De, at, le, H]), r6(De, () => {
      le || (z(pe), q(De !== J.initialValue), Ie.change(De));
    });
    const ze = Xh({
      checked: De,
      disabled: de,
      form: b,
      name: E ? void 0 : pe,
      id: P ? void 0 : we,
      required: I,
      ref: lt,
      style: pe ? jQ : xq,
      tabIndex: -1,
      type: "checkbox",
      "aria-hidden": !0,
      onChange(wt) {
        if (wt.nativeEvent.defaultPrevented) return;
        if (A) {
          wt.preventDefault();
          return;
        }
        const dn = wt.currentTarget.checked,
          Vt = Yi(fr.none, wt.nativeEvent);
        if (C?.(dn, Vt), !Vt.isCanceled && (He?.(dn, Vt), !Vt.isCanceled && (Ze(dn), ye !== void 0 && le !== void 0 && !E && !ce))) {
          const bn = dn ? [...le.value, ye] : le.value.filter(St => St !== ye);
          le.setValue(bn, Vt);
        }
      },
      onClick(wt) {
        wt.stopPropagation();
      },
      onFocus() {
        ut.current?.focus();
      }
    }, M !== void 0 ? {
      value: (le ? De && M : M) || ""
    } : yl, oe, wt => Ie.getValidationProps(de, wt));
    BX.useEffect(() => {
      if (!Q || ye === void 0) return;
      const wt = Q.disabledStatesRef.current;
      return wt.set(ye, de), () => {
        wt.delete(ye);
      };
    }, [Q, de, ye]);
    const Re = BX.useMemo(() => ({
        ...K,
        checked: Ge,
        disabled: de,
        readOnly: A,
        required: I,
        indeterminate: at
      }), [K, Ge, de, A, I, at]),
      vt = FZt(Re),
      Rt = Ui("span", e, {
        state: Re,
        ref: [Ve, ut, a],
        props: [{
          id: Ce,
          role: "checkbox",
          "aria-checked": at ? "mixed" : Ge,
          "aria-readonly": A || void 0,
          "aria-required": I || void 0,
          "aria-labelledby": Fe,
          [_Ai]: E ? "" : void 0,
          onFocus() {
            de || Z(!0);
          },
          onBlur() {
            const wt = We.current;
            wt && (V(!0), Z(!1), X === "onBlur" && Ie.commit(le ? et : wt.checked));
          },
          onKeyDown(wt) {
            if (wt.key !== "Enter" || (wt.preventBaseUIHandler(), wt.defaultPrevented)) return;
            const dn = We.current?.form ?? null,
              Vt = wt.currentTarget,
              bn = wt.nativeEvent,
              St = wt.preventDefault,
              qt = bn.preventDefault;
            let fn = !1;
            wt.preventDefault = () => {
              fn = !0, St.call(wt);
            }, bn.preventDefault = () => {
              fn = !0, qt.call(bn);
            }, qt.call(bn), nd(Vt).queueMicrotask(() => {
              wt.preventDefault = St, bn.preventDefault = qt, fn || zDr(dn)?.click();
            });
          },
          onClick(wt) {
            if (A || de) return;
            wt.preventDefault();
            const dn = We.current;
            dn && sP(dn, wt);
          }
        }, L, Ue, nt, oe, wt => Ie.getValidationProps(de, wt)],
        stateAttributesMapping: vt
      }),
      ht = Rt.props.id;
    return Lr(() => {
      if (!(!Me || E || ye === void 0 || ht === void 0)) return Me(ye, ht);
    }, [Me, E, ye, ht]), Vbi(OZt.Provider, {
      value: Re,
      children: [Rt, !De && !le && pe && !E && R !== void 0 && bKn("input", {
        type: "hidden",
        form: b,
        name: pe,
        value: R,
        disabled: de
      }), bKn("input", {
        ...ze,
        suppressHydrationWarning: !0
      })]
    });
  }, "CheckboxRoot"));
GDr.displayName = "CheckboxRoot", Gi();