function eHk(t) {
  const e = Bgf(159),
    {
      plugin: n,
      onClick: i,
      href: r,
      collapsed: s,
      onIconReady: o,
      icon: a,
      iconSize: l,
      titleSize: c,
      metaSize: u,
      subtitleOverride: d,
      installed: h,
      teamInstallCount: p,
      showImportedTag: f,
      showLocalTag: g,
      showExtensionTag: _,
      chevronIconOverride: b,
      chevronEmphasis: y,
      chevronSize: S,
      cardCta: k,
      onCardCtaClick: w,
      copyToClipboard: T
    } = t,
    I = s === void 0 ? !1 : s,
    A = l === void 0 ? 32 : l,
    P = h === void 0 ? !1 : h,
    M = f === void 0 ? !1 : f,
    N = g === void 0 ? !1 : g,
    O = _ === void 0 ? !1 : _,
    U = c ?? "sm",
    j = u ?? c ?? "md";
  let $;
  e[0] !== a || e[1] !== A || e[2] !== o || e[3] !== n ? ($ = a ?? Z8(n, A, () => o?.(n), L_.pluginItemIconWithMargin), e[0] = a, e[1] = A, e[2] = o, e[3] = n, e[4] = $) : $ = e[4];
  const H = $,
    W = typeof n.loadError == "string" && n.loadError.length > 0;
  let z;
  e[5] !== p ? (z = p !== void 0 && p > 0 ? $gf.format(p) : void 0, e[5] = p, e[6] = z) : z = e[6];
  const K = z,
    G = P && !k;
  let Y;
  if (d !== void 0) Y = d;else if (W) {
    let de, ue, pe, me, fe, be, ge;
    if (e[7] !== n.loadError) {
      const Ce = {
        className: "cursor-ui-1dz1jew cursor-ui-104kibb cursor-ui-1gzmk7r cursor-ui-1codfmr cursor-ui-1ua5tub cursor-ui-b3r6kr cursor-ui-13faqbe cursor-ui-1wm8ruf"
      };
      ue = {
        className: "cursor-ui-t0psk2 cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b cursor-ui-exx8yu cursor-ui-1xpa7k cursor-ui-18d9i69 cursor-ui-1uhho1l cursor-ui-jb2p0i cursor-ui-1qlqyl8 cursor-ui-1t35e8 cursor-ui-1pd3egz cursor-ui-15bjb6t cursor-ui-1jh5svw cursor-ui-16tdsg8 cursor-ui-11njtxf cursor-ui-1ypdohk cursor-ui-18o3ruo cursor-ui-jbqb8w cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-1ejq31n cursor-ui-11pwa6s cursor-ui-1sy0etr cursor-ui-1b16gh4 cursor-ui-rys4gj cursor-ui-784prv cursor-ui-9v5kkp cursor-ui-1725o6r cursor-ui-7s97pk cursor-ui-gfvp02"
      }, de = Cs;
      const De = pi("ui-plugin-item__error-tooltip", Ce.className, OPe());
      e[15] !== Ce || e[16] !== n.loadError || e[17] !== De ? (fe = _V("div", {
        className: De,
        style: Ce.style,
        children: n.loadError
      }), e[15] = Ce, e[16] = n.loadError, e[17] = De, e[18] = fe) : fe = e[18], be = "top", ge = "button", pe = 0, me = pi("ui-plugin-item__error-label", ue.className, OPe()), e[7] = n.loadError, e[8] = de, e[9] = ue, e[10] = pe, e[11] = me, e[12] = fe, e[13] = be, e[14] = ge;
    } else de = e[8], ue = e[9], pe = e[10], me = e[11], fe = e[12], be = e[13], ge = e[14];
    let _e, Ee;
    e[19] !== T || e[20] !== n.loadError ? (_e = Ce => {
      Ce.stopPropagation();
      const De = n.loadError;
      T ? T(De) : navigator.clipboard.writeText(De);
    }, Ee = Ce => {
      if (Ce.key === "Enter" || Ce.key === " ") {
        Ce.preventDefault(), Ce.stopPropagation();
        const De = n.loadError;
        T ? T(De) : navigator.clipboard.writeText(De);
      }
    }, e[19] = T, e[20] = n.loadError, e[21] = _e, e[22] = Ee) : (_e = e[21], Ee = e[22]);
    let ye;
    e[23] !== ue.style || e[24] !== pe || e[25] !== me || e[26] !== _e || e[27] !== Ee || e[28] !== ge ? (ye = _V("span", {
      role: ge,
      tabIndex: pe,
      className: me,
      style: ue.style,
      "aria-label": "Copy error details",
      onClick: _e,
      onKeyDown: Ee,
      children: "Error loading plugin"
    }), e[23] = ue.style, e[24] = pe, e[25] = me, e[26] = _e, e[27] = Ee, e[28] = ge, e[29] = ye) : ye = e[29];
    let Te;
    e[30] !== de || e[31] !== fe || e[32] !== be || e[33] !== ye ? (Te = _V(de, {
      content: fe,
      placement: be,
      children: ye
    }), e[30] = de, e[31] = fe, e[32] = be, e[33] = ye, e[34] = Te) : Te = e[34], Y = Te;
  } else if (G) {
    let de, ue, pe, me, fe, be, ge;
    if (e[35] === Symbol.for("react.memo_cache_sentinel")) {
      const ye = {
        className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-195vfkc cursor-ui-1wm8ruf cursor-ui-20ajya cursor-ui-spwq11 cursor-ui-1e4uaio"
      };
      ue = {
        className: "cursor-ui-1e4uaio"
      }, fe = pi("ui-plugin-item__installed", ye.className, OPe()), be = ye.style, de = $t, ge = "check", pe = "sm", me = pi("ui-plugin-item__installed-icon", ue.className, OPe()), e[35] = de, e[36] = ue, e[37] = pe, e[38] = me, e[39] = fe, e[40] = be, e[41] = ge;
    } else de = e[35], ue = e[36], pe = e[37], me = e[38], fe = e[39], be = e[40], ge = e[41];
    let _e;
    e[42] !== ue.style || e[43] !== me ? (_e = _V(de, {
      name: ge,
      size: pe,
      className: me,
      style: ue.style,
      "aria-hidden": !0
    }), e[42] = ue.style, e[43] = me, e[44] = _e) : _e = e[44];
    let Ee;
    e[45] !== fe || e[46] !== be || e[47] !== _e ? (Ee = cEt("span", {
      className: fe,
      style: be,
      children: [_e, "Installed"]
    }), e[45] = fe, e[46] = be, e[47] = _e, e[48] = Ee) : Ee = e[48], Y = Ee;
  } else if (n.description) Y = n.description;else {
    let de;
    if (e[49] !== n) {
      de = [], n.publisher?.displayName && de.push(n.publisher.displayName);
      const ue = DMp(n);
      ue && de.push(ue), e[49] = n, e[50] = de;
    } else de = e[50];
    Y = de.join(" \xA0\xB7\xA0 ");
  }
  let Q;
  e[51] !== n || e[52] !== j || e[53] !== U || e[54] !== O || e[55] !== M || e[56] !== N || e[57] !== Y || e[58] !== K ? (Q = _V(J$k, {
    plugin: n,
    titleSize: U,
    resolvedMetaSize: j,
    subtitleContent: Y,
    teamInstallCountText: K,
    showImportedTag: M,
    showLocalTag: N,
    showExtensionTag: O
  }), e[51] = n, e[52] = j, e[53] = U, e[54] = O, e[55] = M, e[56] = N, e[57] = Y, e[58] = K, e[59] = Q) : Q = e[59];
  let X;
  e[60] !== H || e[61] !== Q ? (X = cEt(Fgf, {
    children: [H, Q]
  }), e[60] = H, e[61] = Q, e[62] = X) : X = e[62];
  const ee = X;
  let te;
  e[63] !== y || e[64] !== b || e[65] !== S ? (te = b || _V($t, {
    name: "chevron-right",
    size: S,
    ...$at("ui-plugin-item__chevron", L_.pluginItemChevron, y === "hover" && zIi.chevronEmphasisHover)
  }), e[63] = y, e[64] = b, e[65] = S, e[66] = te) : te = e[66];
  let ie;
  e[67] !== ee || e[68] !== te ? (ie = cEt(Fgf, {
    children: [ee, te]
  }), e[67] = ee, e[68] = te, e[69] = ie) : ie = e[69];
  const re = ie;
  if (k) {
    const {
        kind: de,
        busy: ue,
        disabled: pe
      } = k,
      {
        label: me,
        className: fe,
        ariaLabel: be,
        busyAriaLabel: ge
      } = Hgf[de],
      _e = ue === !0 || de === "get" && pe === !0,
      Ee = ue ? ge : be;
    let ye, Te, Ce, De, Re, Me, Fe, we, $e, Le, qe, Ue;
    if (e[70] !== ue || e[71] !== Ee || e[72] !== fe || e[73] !== _e || e[74] !== de || e[75] !== me || e[76] !== ee || e[77] !== w || e[78] !== i || e[79] !== n) {
      const Je = {
          className: "cursor-ui--default-marker cursor-ui-78zum5 cursor-ui-1qjc9v5 cursor-ui-h8yej3 cursor-ui-193iq5w cursor-ui-euugli cursor-ui-ur7f20 cursor-ui-cq4si4 cursor-ui-1iuyybk cursor-ui-178xt8z cursor-ui-s1s249 cursor-ui-so031l cursor-ui-e0pwq cursor-ui-13fuv20 cursor-ui-32b0ac cursor-ui-1q0q8m5 cursor-ui-19ypqd9 cursor-ui-1aeic0j cursor-ui-141kqco cursor-ui-17fyfba cursor-ui-1arpupx cursor-ui-9f619 cursor-ui-b3r6kr cursor-ui-15406qy cursor-ui-gdialr cursor-ui-wji4o3"
        },
        it = Cc(L_.pluginItem, L_.pluginItemBtn, L_.pluginItemMain, zIi.main),
        rt = {
          className: "cursor-ui-2lah0s cursor-ui-amitd3 cursor-ui-7r5mf7 cursor-ui-yo1k6t cursor-ui-ahult9 cursor-ui-1iog12x cursor-ui-1nn3v0j cursor-ui-nuq7ks cursor-ui-1120s5i cursor-ui-f18ygs cursor-ui-2lwn1j cursor-ui-1e6avla cursor-ui-esxkg8 cursor-ui-1wm8ruf cursor-ui-13ebx5f cursor-ui-152skdk cursor-ui-1yf5rgg cursor-ui-1ypdohk cursor-ui-tgyt42 cursor-ui-uxw1ft cursor-ui-178xt8z cursor-ui-s1s249 cursor-ui-so031l cursor-ui-e0pwq cursor-ui-13fuv20 cursor-ui-32b0ac cursor-ui-1q0q8m5 cursor-ui-19ypqd9 cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-1jnr06f cursor-ui-1k57tk5 cursor-ui-1t137rt cursor-ui-1uczgqu cursor-ui-1wfwxd8 cursor-ui-1wd3ewq cursor-ui-5fu045 cursor-ui-hdyiov cursor-ui-1xoiqdv cursor-ui-1mjb2r4 cursor-ui-1l2piib cursor-ui-njn0x0 cursor-ui-1fxii13 cursor-ui-1mzclvs cursor-ui-515z0x cursor-ui-o13fmp cursor-ui-8ivg66 cursor-ui-2pmxpp cursor-ui-csamtt"
        },
        Ke = {
          className: "cursor-ui-mnbsl9 cursor-ui-emfg65 cursor-ui-1esw782 cursor-ui-a4qsjk"
        };
      $e = pi("ui-plugin-item-row", Je.className, OPe()), Le = Je.style, qe = de;
      let nt;
      e[92] !== i || e[93] !== n ? (nt = () => i?.(n), e[92] = i, e[93] = n, e[94] = nt) : nt = e[94];
      const ze = pi("ui-plugin-item ui-plugin-item--btn ui-plugin-item--main", it.className, OPe());
      e[95] !== ee || e[96] !== it || e[97] !== nt || e[98] !== ze ? (Ue = _V("button", {
        type: "button",
        onClick: nt,
        className: ze,
        style: it.style,
        children: ee
      }), e[95] = ee, e[96] = it, e[97] = nt, e[98] = ze, e[99] = Ue) : Ue = e[99], ye = "button", Te = pi("ui-plugin-item__cta", fe, rt.className, OPe()), Ce = rt.style, De = _e, Re = Ee, Me = ue === !0 ? !0 : void 0, e[100] !== _e || e[101] !== w || e[102] !== n ? (Fe = ct => {
        ct.stopPropagation(), _e || w?.(n);
      }, e[100] = _e, e[101] = w, e[102] = n, e[103] = Fe) : Fe = e[103], we = ue === !0 ? _V($t, {
        name: "spinner",
        size: "sm",
        className: pi("ui-plugin-item__cta-spinner", Ke.className, OPe()),
        style: Ke.style,
        "aria-hidden": !0
      }) : me, e[70] = ue, e[71] = Ee, e[72] = fe, e[73] = _e, e[74] = de, e[75] = me, e[76] = ee, e[77] = w, e[78] = i, e[79] = n, e[80] = ye, e[81] = Te, e[82] = Ce, e[83] = De, e[84] = Re, e[85] = Me, e[86] = Fe, e[87] = we, e[88] = $e, e[89] = Le, e[90] = qe, e[91] = Ue;
    } else ye = e[80], Te = e[81], Ce = e[82], De = e[83], Re = e[84], Me = e[85], Fe = e[86], we = e[87], $e = e[88], Le = e[89], qe = e[90], Ue = e[91];
    let Pe;
    e[104] !== ye || e[105] !== Te || e[106] !== Ce || e[107] !== De || e[108] !== Re || e[109] !== Me || e[110] !== Fe || e[111] !== we ? (Pe = _V("button", {
      type: ye,
      className: Te,
      style: Ce,
      disabled: De,
      "aria-label": Re,
      "aria-busy": Me,
      onClick: Fe,
      children: we
    }), e[104] = ye, e[105] = Te, e[106] = Ce, e[107] = De, e[108] = Re, e[109] = Me, e[110] = Fe, e[111] = we, e[112] = Pe) : Pe = e[112];
    let Oe;
    return e[113] !== $e || e[114] !== Le || e[115] !== qe || e[116] !== Ue || e[117] !== Pe ? (Oe = cEt("div", {
      className: $e,
      style: Le,
      "data-cta-kind": qe,
      children: [Ue, Pe]
    }), e[113] = $e, e[114] = Le, e[115] = qe, e[116] = Ue, e[117] = Pe, e[118] = Oe) : Oe = e[118], Oe;
  }
  if (W) {
    let de, ue, pe, me;
    e[119] !== y || e[120] !== i || e[121] !== n ? (de = Cc(y !== void 0 && Ugf, L_.pluginItem, L_.pluginItemBtn, zIi.loadError), ue = "button", e[126] !== i || e[127] !== n ? (pe = () => i?.(n), e[126] = i, e[127] = n, e[128] = pe) : pe = e[128], me = pi("ui-plugin-item", "ui-plugin-item--btn", "ui-plugin-item--load-error", de.className, OPe()), e[119] = y, e[120] = i, e[121] = n, e[122] = de, e[123] = ue, e[124] = pe, e[125] = me) : (de = e[122], ue = e[123], pe = e[124], me = e[125]);
    let fe;
    return e[129] !== y || e[130] !== de.style || e[131] !== re || e[132] !== ue || e[133] !== pe || e[134] !== me ? (fe = _V("button", {
      type: ue,
      onClick: pe,
      className: me,
      style: de.style,
      "data-chevron-emphasis": y,
      children: re
    }), e[129] = y, e[130] = de.style, e[131] = re, e[132] = ue, e[133] = pe, e[134] = me, e[135] = fe) : fe = e[135], fe;
  }
  let se, oe;
  e[136] !== y || e[137] !== I ? (se = Cc(y !== void 0 && jgf, L_.pluginItem, L_.pluginItemBtn, I && zIi.collapsed), oe = pi("ui-plugin-item", "ui-plugin-item--btn", se.className, OPe()), e[136] = y, e[137] = I, e[138] = se, e[139] = oe) : (se = e[138], oe = e[139]);
  const le = oe;
  if (r !== void 0) {
    let de;
    e[140] !== i || e[141] !== n ? (de = i ? () => i(n) : void 0, e[140] = i, e[141] = n, e[142] = de) : de = e[142];
    let ue;
    return e[143] !== se.style || e[144] !== le || e[145] !== y || e[146] !== r || e[147] !== re || e[148] !== de ? (ue = _V("a", {
      href: r,
      onClick: de,
      className: le,
      style: se.style,
      "data-chevron-emphasis": y,
      children: re
    }), e[143] = se.style, e[144] = le, e[145] = y, e[146] = r, e[147] = re, e[148] = de, e[149] = ue) : ue = e[149], ue;
  }
  let ce;
  e[150] !== i || e[151] !== n ? (ce = () => i?.(n), e[150] = i, e[151] = n, e[152] = ce) : ce = e[152];
  let ae;
  return e[153] !== se.style || e[154] !== le || e[155] !== y || e[156] !== re || e[157] !== ce ? (ae = _V("button", {
    type: "button",
    onClick: ce,
    className: le,
    style: se.style,
    "data-chevron-emphasis": y,
    children: re
  }), e[153] = se.style, e[154] = le, e[155] = y, e[156] = re, e[157] = ce, e[158] = ae) : ae = e[158], ae;
}
var Ugf,
  jgf,
  zIi,
  $gf,
  Hgf,
  tHk = L({
    "PluginItem.js"() {
      "use strict";

      E(), Rt(), H4(), Oal(), Ugf = {
        "cursor-ui--default-marker": "cursor-ui--default-marker",
        $$css: !0
      }, jgf = {
        "cursor-ui--default-marker": "cursor-ui--default-marker",
        $$css: !0
      }, zIi = {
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
      }, $gf = new Intl.NumberFormat(void 0, {
        notation: "compact",
        maximumFractionDigits: 1
      }), Hgf = {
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
function nHk(t) {
  if (!(t === void 0 || t <= 0)) return `Used by ${Kgf.format(t)} ${t === 1 ? "teammate" : "teammates"}`;
}
function UAn(t) {
  return !t || t.length === 0 ? [] : t.flatMap(e => {
    if (e.name.length === 0) return [];
    const n = typeof e.sourcePath == "string" && e.sourcePath.length > 0 ? e.sourcePath : void 0,
      i = typeof e.sourceUrl == "string" && e.sourceUrl.length > 0 ? e.sourceUrl : n;
    return [{
      name: e.name,
      description: e.description,
      path: n,
      sourceUrl: i
    }];
  });
}
function iHk(t) {
  return [{
    label: "MCPs",
    items: UAn(t.mcpServers)
  }, {
    label: "Skills",
    items: UAn(t.skills)
  }, {
    label: "Subagents",
    items: UAn(t.subagents)
  }, {
    label: "Rules",
    items: UAn(t.rules)
  }, {
    label: "Commands",
    items: UAn(t.commands)
  }, {
    label: "Hooks",
    items: UAn(t.hooks)
  }].filter(n => n.items.length > 0);
}
function rHk(t) {
  return t.trim().split(/[\s_-]+/).filter(e => e.length > 0).map(e => e.charAt(0).toUpperCase() + e.slice(1).toLowerCase()).join(" ");
}
var Fal,
  Wgf,
  vas,
  Ggf,
  qgf,
  Bal,
  zgf,
  Vgf,
  Kgf,
  sHk = L({
    "PluginDetailView.helpers.js"() {
      "use strict";

      E(), Fal = 5, Wgf = 18, vas = 82, Ggf = 120, qgf = 320, Bal = "Team Plugins cannot be uninstalled", zgf = "This plugin is managed by a VS Code extension", Vgf = "Plugin configuration is managed by your team", Kgf = new Intl.NumberFormat();
    }
  });
import { jsxs as qD, jsx as Zb, Fragment as Ygf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useMemo as Ual, useState as Fpe, useRef as jal, useCallback as jAn, useEffect as _as, createElement as oHk, Fragment as aHk } from "./react-runtime/react/esm-index-production.js";
function lHk() {
  return Xgf.scope;
}
function $An(t) {
  return pi(Cc(lHk(), Lal()).className, t);
}
function cy(t, ...e) {
  const n = Cc(...e);
  return {
    className: pi(t, n.className, $An()),
    style: n.style
  };
}
function cHk(t) {
  switch (t) {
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
function uHk(t, e) {
  return t === "MCPs" ? rHk(e) : e;
}
function dHk(t, e) {
  return t.authStatusByServerName.get(e) ?? "unknown";
}