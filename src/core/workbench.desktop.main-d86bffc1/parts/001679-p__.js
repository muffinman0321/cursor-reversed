function p__(e) {
  const t = Nkh(159),
    {
      plugin: n,
      onClick: i,
      href: r,
      collapsed: s,
      onIconReady: o,
      icon: a,
      iconSize: c,
      titleSize: l,
      metaSize: u,
      subtitleOverride: h,
      installed: p,
      teamInstallCount: g,
      showImportedTag: f,
      showLocalTag: v,
      showExtensionTag: b,
      chevronIconOverride: y,
      chevronEmphasis: w,
      chevronSize: E,
      cardCta: x,
      onCardCtaClick: A,
      copyToClipboard: M
    } = e,
    D = s === void 0 ? !1 : s,
    L = c === void 0 ? 32 : c,
    O = p === void 0 ? !1 : p,
    F = f === void 0 ? !1 : f,
    H = v === void 0 ? !1 : v,
    B = b === void 0 ? !1 : b,
    G = l ?? "sm",
    j = u ?? l ?? "md";
  let q;
  t[0] !== a || t[1] !== L || t[2] !== o || t[3] !== n ? (q = a ?? AG(n, L, () => o?.(n), cf.pluginItemIconWithMargin), t[0] = a, t[1] = L, t[2] = o, t[3] = n, t[4] = q) : q = t[4];
  const z = q,
    Y = typeof n.loadError == "string" && n.loadError.length > 0;
  let Z;
  t[5] !== g ? (Z = g !== void 0 && g > 0 ? Bkh.format(g) : void 0, t[5] = g, t[6] = Z) : Z = t[6];
  const X = Z,
    K = O && !x;
  let Q;
  if (h !== void 0) Q = h;else if (Y) {
    let Ce, ye, ke, Re, Ne, Ke, qe;
    if (t[7] !== n.loadError) {
      const Be = {
        className: "cursor-ui-1dz1jew cursor-ui-104kibb cursor-ui-1gzmk7r cursor-ui-1codfmr cursor-ui-1ua5tub cursor-ui-b3r6kr cursor-ui-13faqbe cursor-ui-1wm8ruf"
      };
      ye = {
        className: "cursor-ui-t0psk2 cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b cursor-ui-exx8yu cursor-ui-1xpa7k cursor-ui-18d9i69 cursor-ui-1uhho1l cursor-ui-jb2p0i cursor-ui-1qlqyl8 cursor-ui-1t35e8 cursor-ui-1pd3egz cursor-ui-15bjb6t cursor-ui-1jh5svw cursor-ui-16tdsg8 cursor-ui-11njtxf cursor-ui-1ypdohk cursor-ui-18o3ruo cursor-ui-jbqb8w cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-1ejq31n cursor-ui-11pwa6s cursor-ui-1sy0etr cursor-ui-1b16gh4 cursor-ui-rys4gj cursor-ui-784prv cursor-ui-9v5kkp cursor-ui-1725o6r cursor-ui-7s97pk cursor-ui-gfvp02"
      }, Ce = Zh;
      const dt = ri("ui-plugin-item__error-tooltip", Be.className, zbe());
      t[15] !== Be || t[16] !== n.loadError || t[17] !== dt ? (Ne = R8("div", {
        className: dt,
        style: Be.style,
        children: n.loadError
      }), t[15] = Be, t[16] = n.loadError, t[17] = dt, t[18] = Ne) : Ne = t[18], Ke = "top", qe = "button", ke = 0, Re = ri("ui-plugin-item__error-label", ye.className, zbe()), t[7] = n.loadError, t[8] = Ce, t[9] = ye, t[10] = ke, t[11] = Re, t[12] = Ne, t[13] = Ke, t[14] = qe;
    } else Ce = t[8], ye = t[9], ke = t[10], Re = t[11], Ne = t[12], Ke = t[13], qe = t[14];
    let je, it;
    t[19] !== M || t[20] !== n.loadError ? (je = Be => {
      Be.stopPropagation();
      const dt = n.loadError;
      M ? M(dt) : navigator.clipboard.writeText(dt);
    }, it = Be => {
      if (Be.key === "Enter" || Be.key === " ") {
        Be.preventDefault(), Be.stopPropagation();
        const dt = n.loadError;
        M ? M(dt) : navigator.clipboard.writeText(dt);
      }
    }, t[19] = M, t[20] = n.loadError, t[21] = je, t[22] = it) : (je = t[21], it = t[22]);
    let Ge;
    t[23] !== ye.style || t[24] !== ke || t[25] !== Re || t[26] !== je || t[27] !== it || t[28] !== qe ? (Ge = R8("span", {
      role: qe,
      tabIndex: ke,
      className: Re,
      style: ye.style,
      "aria-label": "Copy error details",
      onClick: je,
      onKeyDown: it,
      children: "Error loading plugin"
    }), t[23] = ye.style, t[24] = ke, t[25] = Re, t[26] = je, t[27] = it, t[28] = qe, t[29] = Ge) : Ge = t[29];
    let Xe;
    t[30] !== Ce || t[31] !== Ne || t[32] !== Ke || t[33] !== Ge ? (Xe = R8(Ce, {
      content: Ne,
      placement: Ke,
      children: Ge
    }), t[30] = Ce, t[31] = Ne, t[32] = Ke, t[33] = Ge, t[34] = Xe) : Xe = t[34], Q = Xe;
  } else if (K) {
    let Ce, ye, ke, Re, Ne, Ke, qe;
    if (t[35] === Symbol.for("react.memo_cache_sentinel")) {
      const Ge = {
        className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-195vfkc cursor-ui-1wm8ruf cursor-ui-20ajya cursor-ui-spwq11 cursor-ui-1e4uaio"
      };
      ye = {
        className: "cursor-ui-1e4uaio"
      }, Ne = ri("ui-plugin-item__installed", Ge.className, zbe()), Ke = Ge.style, Ce = ki, qe = "check", ke = "sm", Re = ri("ui-plugin-item__installed-icon", ye.className, zbe()), t[35] = Ce, t[36] = ye, t[37] = ke, t[38] = Re, t[39] = Ne, t[40] = Ke, t[41] = qe;
    } else Ce = t[35], ye = t[36], ke = t[37], Re = t[38], Ne = t[39], Ke = t[40], qe = t[41];
    let je;
    t[42] !== ye.style || t[43] !== Re ? (je = R8(Ce, {
      name: qe,
      size: ke,
      className: Re,
      style: ye.style,
      "aria-hidden": !0
    }), t[42] = ye.style, t[43] = Re, t[44] = je) : je = t[44];
    let it;
    t[45] !== Ne || t[46] !== Ke || t[47] !== je ? (it = sit("span", {
      className: Ne,
      style: Ke,
      children: [je, "Installed"]
    }), t[45] = Ne, t[46] = Ke, t[47] = je, t[48] = it) : it = t[48], Q = it;
  } else if (n.description) Q = n.description;else {
    let Ce;
    if (t[49] !== n) {
      Ce = [], n.publisher?.displayName && Ce.push(n.publisher.displayName);
      const ye = KTv(n);
      ye && Ce.push(ye), t[49] = n, t[50] = Ce;
    } else Ce = t[50];
    Q = Ce.join(" \xA0\xB7\xA0 ");
  }
  let te;
  t[51] !== n || t[52] !== j || t[53] !== G || t[54] !== B || t[55] !== F || t[56] !== H || t[57] !== Q || t[58] !== X ? (te = R8(h__, {
    plugin: n,
    titleSize: G,
    resolvedMetaSize: j,
    subtitleContent: Q,
    teamInstallCountText: X,
    showImportedTag: F,
    showLocalTag: H,
    showExtensionTag: B
  }), t[51] = n, t[52] = j, t[53] = G, t[54] = B, t[55] = F, t[56] = H, t[57] = Q, t[58] = X, t[59] = te) : te = t[59];
  let ee;
  t[60] !== z || t[61] !== te ? (ee = sit(Lkh, {
    children: [z, te]
  }), t[60] = z, t[61] = te, t[62] = ee) : ee = t[62];
  const ne = ee;
  let oe;
  t[63] !== w || t[64] !== y || t[65] !== E ? (oe = y || R8(ki, {
    name: "chevron-right",
    size: E,
    ...H7e("ui-plugin-item__chevron", cf.pluginItemChevron, w === "hover" && _5n.chevronEmphasisHover)
  }), t[63] = w, t[64] = y, t[65] = E, t[66] = oe) : oe = t[66];
  let ce;
  t[67] !== ne || t[68] !== oe ? (ce = sit(Lkh, {
    children: [ne, oe]
  }), t[67] = ne, t[68] = oe, t[69] = ce) : ce = t[69];
  const le = ce;
  if (x) {
    const {
        kind: Ce,
        busy: ye,
        disabled: ke
      } = x,
      {
        label: Re,
        className: Ne,
        ariaLabel: Ke,
        busyAriaLabel: qe
      } = Ukh[Ce],
      je = ye === !0 || Ce === "get" && ke === !0,
      it = ye ? qe : Ke;
    let Ge, Xe, Be, dt, et, Qe, lt, xe, rt, Ue, mt, at;
    if (t[70] !== ye || t[71] !== it || t[72] !== Ne || t[73] !== je || t[74] !== Ce || t[75] !== Re || t[76] !== ne || t[77] !== A || t[78] !== i || t[79] !== n) {
      const Ot = {
          className: "cursor-ui--default-marker cursor-ui-78zum5 cursor-ui-1qjc9v5 cursor-ui-h8yej3 cursor-ui-193iq5w cursor-ui-euugli cursor-ui-ur7f20 cursor-ui-cq4si4 cursor-ui-1iuyybk cursor-ui-178xt8z cursor-ui-s1s249 cursor-ui-so031l cursor-ui-e0pwq cursor-ui-13fuv20 cursor-ui-32b0ac cursor-ui-1q0q8m5 cursor-ui-19ypqd9 cursor-ui-1aeic0j cursor-ui-141kqco cursor-ui-17fyfba cursor-ui-1arpupx cursor-ui-9f619 cursor-ui-b3r6kr cursor-ui-15406qy cursor-ui-gdialr cursor-ui-wji4o3"
        },
        Tt = dc(cf.pluginItem, cf.pluginItemBtn, cf.pluginItemMain, _5n.main),
        Wt = {
          className: "cursor-ui-2lah0s cursor-ui-amitd3 cursor-ui-7r5mf7 cursor-ui-yo1k6t cursor-ui-ahult9 cursor-ui-1iog12x cursor-ui-1nn3v0j cursor-ui-nuq7ks cursor-ui-1120s5i cursor-ui-f18ygs cursor-ui-2lwn1j cursor-ui-1e6avla cursor-ui-esxkg8 cursor-ui-1wm8ruf cursor-ui-13ebx5f cursor-ui-152skdk cursor-ui-1yf5rgg cursor-ui-1ypdohk cursor-ui-tgyt42 cursor-ui-uxw1ft cursor-ui-178xt8z cursor-ui-s1s249 cursor-ui-so031l cursor-ui-e0pwq cursor-ui-13fuv20 cursor-ui-32b0ac cursor-ui-1q0q8m5 cursor-ui-19ypqd9 cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-1jnr06f cursor-ui-1k57tk5 cursor-ui-1t137rt cursor-ui-1uczgqu cursor-ui-1wfwxd8 cursor-ui-1wd3ewq cursor-ui-5fu045 cursor-ui-hdyiov cursor-ui-1xoiqdv cursor-ui-1mjb2r4 cursor-ui-1l2piib cursor-ui-njn0x0 cursor-ui-1fxii13 cursor-ui-1mzclvs cursor-ui-515z0x cursor-ui-o13fmp cursor-ui-8ivg66 cursor-ui-2pmxpp cursor-ui-csamtt"
        },
        Ht = {
          className: "cursor-ui-mnbsl9 cursor-ui-emfg65 cursor-ui-1esw782 cursor-ui-a4qsjk"
        };
      rt = ri("ui-plugin-item-row", Ot.className, zbe()), Ue = Ot.style, mt = Ce;
      let Pt;
      t[92] !== i || t[93] !== n ? (Pt = () => i?.(n), t[92] = i, t[93] = n, t[94] = Pt) : Pt = t[94];
      const Kt = ri("ui-plugin-item ui-plugin-item--btn ui-plugin-item--main", Tt.className, zbe());
      t[95] !== ne || t[96] !== Tt || t[97] !== Pt || t[98] !== Kt ? (at = R8("button", {
        type: "button",
        onClick: Pt,
        className: Kt,
        style: Tt.style,
        children: ne
      }), t[95] = ne, t[96] = Tt, t[97] = Pt, t[98] = Kt, t[99] = at) : at = t[99], Ge = "button", Xe = ri("ui-plugin-item__cta", Ne, Wt.className, zbe()), Be = Wt.style, dt = je, et = it, Qe = ye === !0 ? !0 : void 0, t[100] !== je || t[101] !== A || t[102] !== n ? (lt = gt => {
        gt.stopPropagation(), je || A?.(n);
      }, t[100] = je, t[101] = A, t[102] = n, t[103] = lt) : lt = t[103], xe = ye === !0 ? R8(ki, {
        name: "spinner",
        size: "sm",
        className: ri("ui-plugin-item__cta-spinner", Ht.className, zbe()),
        style: Ht.style,
        "aria-hidden": !0
      }) : Re, t[70] = ye, t[71] = it, t[72] = Ne, t[73] = je, t[74] = Ce, t[75] = Re, t[76] = ne, t[77] = A, t[78] = i, t[79] = n, t[80] = Ge, t[81] = Xe, t[82] = Be, t[83] = dt, t[84] = et, t[85] = Qe, t[86] = lt, t[87] = xe, t[88] = rt, t[89] = Ue, t[90] = mt, t[91] = at;
    } else Ge = t[80], Xe = t[81], Be = t[82], dt = t[83], et = t[84], Qe = t[85], lt = t[86], xe = t[87], rt = t[88], Ue = t[89], mt = t[90], at = t[91];
    let Je;
    t[104] !== Ge || t[105] !== Xe || t[106] !== Be || t[107] !== dt || t[108] !== et || t[109] !== Qe || t[110] !== lt || t[111] !== xe ? (Je = R8("button", {
      type: Ge,
      className: Xe,
      style: Be,
      disabled: dt,
      "aria-label": et,
      "aria-busy": Qe,
      onClick: lt,
      children: xe
    }), t[104] = Ge, t[105] = Xe, t[106] = Be, t[107] = dt, t[108] = et, t[109] = Qe, t[110] = lt, t[111] = xe, t[112] = Je) : Je = t[112];
    let ht;
    return t[113] !== rt || t[114] !== Ue || t[115] !== mt || t[116] !== at || t[117] !== Je ? (ht = sit("div", {
      className: rt,
      style: Ue,
      "data-cta-kind": mt,
      children: [at, Je]
    }), t[113] = rt, t[114] = Ue, t[115] = mt, t[116] = at, t[117] = Je, t[118] = ht) : ht = t[118], ht;
  }
  if (Y) {
    let Ce, ye, ke, Re;
    t[119] !== w || t[120] !== i || t[121] !== n ? (Ce = dc(w !== void 0 && Okh, cf.pluginItem, cf.pluginItemBtn, _5n.loadError), ye = "button", t[126] !== i || t[127] !== n ? (ke = () => i?.(n), t[126] = i, t[127] = n, t[128] = ke) : ke = t[128], Re = ri("ui-plugin-item", "ui-plugin-item--btn", "ui-plugin-item--load-error", Ce.className, zbe()), t[119] = w, t[120] = i, t[121] = n, t[122] = Ce, t[123] = ye, t[124] = ke, t[125] = Re) : (Ce = t[122], ye = t[123], ke = t[124], Re = t[125]);
    let Ne;
    return t[129] !== w || t[130] !== Ce.style || t[131] !== le || t[132] !== ye || t[133] !== ke || t[134] !== Re ? (Ne = R8("button", {
      type: ye,
      onClick: ke,
      className: Re,
      style: Ce.style,
      "data-chevron-emphasis": w,
      children: le
    }), t[129] = w, t[130] = Ce.style, t[131] = le, t[132] = ye, t[133] = ke, t[134] = Re, t[135] = Ne) : Ne = t[135], Ne;
  }
  let ue, de;
  t[136] !== w || t[137] !== D ? (ue = dc(w !== void 0 && Fkh, cf.pluginItem, cf.pluginItemBtn, D && _5n.collapsed), de = ri("ui-plugin-item", "ui-plugin-item--btn", ue.className, zbe()), t[136] = w, t[137] = D, t[138] = ue, t[139] = de) : (ue = t[138], de = t[139]);
  const pe = de;
  if (r !== void 0) {
    let Ce;
    t[140] !== i || t[141] !== n ? (Ce = i ? () => i(n) : void 0, t[140] = i, t[141] = n, t[142] = Ce) : Ce = t[142];
    let ye;
    return t[143] !== ue.style || t[144] !== pe || t[145] !== w || t[146] !== r || t[147] !== le || t[148] !== Ce ? (ye = R8("a", {
      href: r,
      onClick: Ce,
      className: pe,
      style: ue.style,
      "data-chevron-emphasis": w,
      children: le
    }), t[143] = ue.style, t[144] = pe, t[145] = w, t[146] = r, t[147] = le, t[148] = Ce, t[149] = ye) : ye = t[149], ye;
  }
  let fe;
  t[150] !== i || t[151] !== n ? (fe = () => i?.(n), t[150] = i, t[151] = n, t[152] = fe) : fe = t[152];
  let me;
  return t[153] !== ue.style || t[154] !== pe || t[155] !== w || t[156] !== le || t[157] !== fe ? (me = R8("button", {
    type: "button",
    onClick: fe,
    className: pe,
    style: ue.style,
    "data-chevron-emphasis": w,
    children: le
  }), t[153] = ue.style, t[154] = pe, t[155] = w, t[156] = le, t[157] = fe, t[158] = me) : me = t[158], me;
}
var Okh,
  Fkh,
  _5n,
  Bkh,
  Ukh,
  m__ = W({
    "PluginItem.js"() {
      "use strict";

      I(), mi(), mB(), y0o(), Okh = {
        "cursor-ui--default-marker": "cursor-ui--default-marker",
        $$css: !0
      }, Fkh = {
        "cursor-ui--default-marker": "cursor-ui--default-marker",
        $$css: !0
      }, _5n = {
        collapsed: {
          k1xSpc: "cursor-ui-1s85apg",
          $$css: !0
        },
        loadError: {
          kzqmXN: "cursor-ui-h8yej3",
          ks0D6T: "cursor-ui-193iq5w",
          k7Eaqz: "cursor-ui-euugli",
          kVQacm: "cursor-ui-b3r6kr",
          kOIVth: "cursor-ui-xhr3t",
          $$css: !0
        },
        main: {
          kUk6DE: "cursor-ui-98rzlu",
          k7Eaqz: "cursor-ui-euugli",
          kWkggS: "cursor-ui-jbqb8w",
          $$css: !0
        },
        chevronEmphasisHover: {
          kMwMTN: "cursor-ui-1qh17o cursor-ui-1uosulm cursor-ui-j6bow0",
          k1ekBW: "cursor-ui-1a0aruy",
          kIyJzY: "cursor-ui-1vaoic9",
          kAMwcw: "cursor-ui-1aiz5cx",
          $$css: !0
        }
      }, Bkh = new Intl.NumberFormat(void 0, {
        notation: "compact",
        maximumFractionDigits: 1
      }), Ukh = {
        get: {
          label: "Get",
          className: "ui-plugin-item__cta--primary"
        },
        authenticate: {
          label: "Auth",
          className: "ui-plugin-item__cta--accent",
          ariaLabel: "Authenticate this plugin",
          busyAriaLabel: "Authenticating"
        },
        try: {
          label: "Try",
          className: "ui-plugin-item__cta--try",
          ariaLabel: "Try this plugin in chat",
          busyAriaLabel: "Opening chat"
        }
      };
    }
  });
function g__(e) {
  if (!(e === void 0 || e <= 0)) return `Used by ${Vkh.format(e)} ${e === 1 ? "teammate" : "teammates"}`;
}
function Hqt(e) {
  return !e || e.length === 0 ? [] : e.flatMap(t => {
    if (t.name.length === 0) return [];
    const n = typeof t.sourcePath == "string" && t.sourcePath.length > 0 ? t.sourcePath : void 0,
      i = typeof t.sourceUrl == "string" && t.sourceUrl.length > 0 ? t.sourceUrl : n;
    return [{
      name: t.name,
      description: t.description,
      path: n,
      sourceUrl: i
    }];
  });
}
function f__(e) {
  return [{
    label: "MCPs",
    items: Hqt(e.mcpServers)
  }, {
    label: "Skills",
    items: Hqt(e.skills)
  }, {
    label: "Subagents",
    items: Hqt(e.subagents)
  }, {
    label: "Rules",
    items: Hqt(e.rules)
  }, {
    label: "Commands",
    items: Hqt(e.commands)
  }, {
    label: "Hooks",
    items: Hqt(e.hooks)
  }].filter(n => n.items.length > 0);
}
function v__(e) {
  return e.trim().split(/[\s_-]+/).filter(t => t.length > 0).map(t => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase()).join(" ");
}
var S0o,
  $kh,
  WJi,
  Hkh,
  Wkh,
  k0o,
  Gkh,
  jkh,
  Vkh,
  ___ = W({
    "PluginDetailView.helpers.js"() {
      "use strict";

      I(), S0o = 5, $kh = 18, WJi = 82, Hkh = 120, Wkh = 320, k0o = "Team Plugins cannot be uninstalled", Gkh = "This plugin is managed by a VS Code extension", jkh = "Plugin configuration is managed by your team", Vkh = new Intl.NumberFormat();
    }
  });
import { jsxs as LA, jsx as cv, Fragment as qkh } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useMemo as w0o, useState as Gte, useRef as C0o, useCallback as Wqt, useEffect as GJi, createElement as b__, Fragment as y__ } from "./react-runtime/react/esm-index-production.js";
function S__() {
  return zkh.scope;
}
function Gqt(e) {
  return ri(dc(S__(), b0o()).className, e);
}
function _v(e, ...t) {
  const n = dc(...t);
  return {
    className: ri(e, n.className, Gqt()),
    style: n.style
  };
}
function k__(e) {
  switch (e) {
    case "MCPs":
      return "mcp";
    case "Subagents":
      return "agents";
    case "Skills":
      return "lightning";
    case "Rules":
      return "clipboard";
    case "Commands":
      return "command";
    case "Hooks":
      return "plug";
    default:
      return "terminal";
  }
}
function w__(e, t) {
  return e === "MCPs" ? v__(t) : t;
}
function C__(e, t) {
  return e.authStatusByServerName.get(t) ?? "unknown";
}