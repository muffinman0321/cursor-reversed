function Oyu(e) {
  const t = Q6s(48),
    {
      existingNames: n,
      onSave: i,
      onCancel: r,
      initialValue: s,
      isLoading: o,
      isSaving: a,
      errorMessage: c,
      jsonValue: l,
      onJsonChange: u,
      onSaveJson: h,
      renderMcpServerForm: p
    } = e,
    g = s === void 0 ? null : s,
    f = o === void 0 ? !1 : o,
    v = a === void 0 ? !1 : a,
    b = c === void 0 ? null : c,
    y = l === void 0 ? null : l,
    [w, E] = Y0v(g),
    x = X0v(g);
  g !== x.current && (x.current = g, E(g));
  let A;
  t[0] !== i || t[1] !== w ? (A = () => {
    w !== null && i(w);
  }, t[0] = i, t[1] = w, t[2] = A) : A = t[2];
  const M = A;
  if (f) {
    let G;
    return t[3] === Symbol.for("react.memo_cache_sentinel") ? (G = j$("div", {
      className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-1miatn0 ui-1gan7if",
      children: j$(NJe, {
        size: 16
      })
    }), t[3] = G) : G = t[3], G;
  }
  if (y !== null) {
    let G;
    t[4] === Symbol.for("react.memo_cache_sentinel") ? (G = j$("code", {
      children: "enabledTools"
    }), t[4] = G) : G = t[4];
    let j;
    t[5] === Symbol.for("react.memo_cache_sentinel") ? (j = j$("code", {
      children: "cwd"
    }), t[5] = j) : j = t[5];
    let q;
    t[6] === Symbol.for("react.memo_cache_sentinel") ? (q = S$t("p", {
      className: "ui-dj266r ui-1e56ztr ui-11wthnw ui-19aaqeu",
      children: ["This plugin defines more than one MCP server, or uses options the server form has no field for (such as ", G, ", ", j, ", or ", j$("code", {
        children: "envFile"
      }), "). Editing it as JSON keeps those intact."]
    }), t[6] = q) : q = t[6];
    let z;
    t[7] !== u ? (z = oe => u?.(oe.currentTarget.value), t[7] = u, t[8] = z) : z = t[8];
    let Y;
    t[9] !== v || t[10] !== y || t[11] !== z ? (Y = j$(m_, {
      layout: "textarea",
      size: "lg",
      mono: !0,
      children: j$(m_.Textarea, {
        "aria-label": "MCP config JSON",
        value: y,
        onChange: z,
        spellCheck: !1,
        rows: 14,
        autoResize: !1,
        disabled: v
      })
    }), t[9] = v, t[10] = y, t[11] = z, t[12] = Y) : Y = t[12];
    let Z;
    t[13] !== b ? (Z = b !== null && j$("p", {
      ...Pn(b$t),
      children: b
    }), t[13] = b, t[14] = Z) : Z = t[14];
    let X;
    t[15] !== v || t[16] !== r ? (X = j$(Sr, {
      variant: "ghost",
      size: "lg",
      onClick: r,
      disabled: v,
      children: "Cancel"
    }), t[15] = v, t[16] = r, t[17] = X) : X = t[17];
    let K;
    t[18] !== h ? (K = () => h?.(), t[18] = h, t[19] = K) : K = t[19];
    const Q = v ? "Saving..." : "Save";
    let te;
    t[20] !== v || t[21] !== K || t[22] !== Q ? (te = j$(Sr, {
      variant: "primary",
      tone: "monochrome",
      size: "lg",
      onClick: K,
      disabled: v,
      children: Q
    }), t[20] = v, t[21] = K, t[22] = Q, t[23] = te) : te = t[23];
    let ee;
    t[24] !== X || t[25] !== te ? (ee = S$t("div", {
      className: "ui-78zum5 ui-6s0dn4 ui-13a6bvl ui-167g77z ui-14vqqas",
      children: [X, te]
    }), t[24] = X, t[25] = te, t[26] = ee) : ee = t[26];
    let ne;
    return t[27] !== Y || t[28] !== Z || t[29] !== ee ? (ne = S$t(Nyu, {
      children: [q, Y, Z, ee]
    }), t[27] = Y, t[28] = Z, t[29] = ee, t[30] = ne) : ne = t[30], ne;
  }
  let D;
  t[31] !== v || t[32] !== r ? (D = j$(Sr, {
    variant: "ghost",
    size: "lg",
    onClick: r,
    disabled: v,
    children: "Cancel"
  }), t[31] = v, t[32] = r, t[33] = D) : D = t[33];
  const L = w === null || v,
    O = v ? "Saving..." : "Save";
  let F;
  t[34] !== M || t[35] !== L || t[36] !== O ? (F = j$(Sr, {
    variant: "primary",
    tone: "monochrome",
    size: "lg",
    onClick: M,
    disabled: L,
    children: O
  }), t[34] = M, t[35] = L, t[36] = O, t[37] = F) : F = t[37];
  let H;
  t[38] !== F || t[39] !== D ? (H = S$t(Nyu, {
    children: [D, F]
  }), t[38] = F, t[39] = D, t[40] = H) : H = t[40];
  let B;
  return t[41] !== b || t[42] !== n || t[43] !== v || t[44] !== p || t[45] !== H || t[46] !== w ? (B = p({
    value: w,
    onChange: E,
    existingNames: n,
    disabled: v,
    alert: b,
    normalizeName: Lyu,
    actions: H
  }), t[41] = b, t[42] = n, t[43] = v, t[44] = p, t[45] = H, t[46] = w, t[47] = B) : B = t[47], B;
}
function Z0v(e) {
  const t = Q6s(15);
  let n, i, r, s;
  t[0] !== e ? ({
    title: s,
    finalFocus: r,
    anchor: n,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s) : (n = t[1], i = t[2], r = t[3], s = t[4]);
  const o = s === void 0 ? "Add MCP Server" : s;
  let a;
  t[5] !== o ? (a = j$("div", {
    className: "ui-11wthnw ui-1yl5bsf ui-1wd3ewq ui-1y1aw1k ui-nuq7ks ui-wib8y2 ui-f18ygs",
    children: o
  }), t[5] = o, t[6] = a) : a = t[6];
  let c;
  t[7] !== i ? (c = j$("div", {
    className: "ui-e8uvvx ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-euugli ui-1y1aw1k ui-nuq7ks ui-sag5q8 ui-f18ygs",
    children: j$(Oyu, {
      ...i
    })
  }), t[7] = i, t[8] = c) : c = t[8];
  let l;
  return t[9] !== n || t[10] !== r || t[11] !== a || t[12] !== c || t[13] !== o ? (l = S$t(T1e.Popup, {
    "aria-label": o,
    placement: "bottom-end",
    offset: 8,
    anchor: n,
    finalFocus: r,
    surfaceStyle: Fyu.popover,
    children: [a, c]
  }), t[9] = n, t[10] = r, t[11] = a, t[12] = c, t[13] = o, t[14] = l) : l = t[14], l;
}
function Q0v(e) {
  const t = Q6s(20);
  let n, i;
  t[0] !== e ? ({
    title: i,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  const {
      isSaving: r,
      onCancel: s
    } = n,
    o = r === void 0 ? !1 : r,
    c = U6()?.parentElement ?? null;
  let l;
  t[3] !== o || t[4] !== s ? (l = b => {
    !b && !o && s();
  }, t[3] = o, t[4] = s, t[5] = l) : l = t[5];
  const u = !o,
    h = !o;
  let p;
  t[6] !== i ? (p = j$(Ql.Header, {
    title: i
  }), t[6] = i, t[7] = p) : p = t[7];
  let g;
  t[8] !== n ? (g = j$(Ql.Content, {
    children: j$(Oyu, {
      ...n
    })
  }), t[8] = n, t[9] = g) : g = t[9];
  let f;
  t[10] !== l || t[11] !== u || t[12] !== h || t[13] !== p || t[14] !== g || t[15] !== i ? (f = S$t(Ql, {
    open: !0,
    onOpenChange: l,
    width: 560,
    "aria-label": i,
    closeOnOutsidePress: u,
    closeOnEscape: h,
    children: [p, g]
  }), t[10] = l, t[11] = u, t[12] = h, t[13] = p, t[14] = g, t[15] = i, t[16] = f) : f = t[16];
  let v;
  return t[17] !== c || t[18] !== f ? (v = j$(i8, {
    root: c,
    children: f
  }), t[17] = c, t[18] = f, t[19] = v) : v = t[19], v;
}
var Fyu,
  Byu = W({
    "ManageTeamMarketplaceMcpFormMenu.js"() {
      "use strict";

      I(), Ac(), u6i(), Z6s(), fRn(), Sde(), pw(), HBi(), $6(), kX(), Fyu = {
        popover: {
          kzqmXN: "ui-7ta2uq",
          ks0D6T: "ui-1lm3k0r",
          kskxy: "ui-13yopfd",
          kORKVm: "ui-1odjw0f",
          kmVPX3: "ui-1717udv",
          $$css: !0
        }
      };
    }
  });
import { jsx as BJe, jsxs as f6i, Fragment as J6s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as J0v } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Uyu, useRef as $yu, useEffect as e1v } from "./react-runtime/react/esm-index-production.js";
function t1v(e) {
  const t = J0v(78),
    {
      addPluginOpen: n,
      onAddPluginOpenChange: i,
      enableTeamMarketplaceMcps: r,
      isEditMode: s,
      availableGlobalPlugins: o,
      isLoadingGlobalPlugins: a,
      existingPluginIds: c,
      existingMcpServerNames: l,
      onParseGitHubUrl: u,
      onConfirmGlobal: h,
      onConfirmParsed: p,
      onAddMcp: g,
      renderMcpServerForm: f
    } = e;
  let v;
  t[0] !== r ? (v = () => r ? "type" : "plugins", t[0] = r, t[1] = v) : v = t[1];
  const [b, y] = Uyu(v),
    [w, E] = Uyu(0),
    x = $yu(null),
    A = $yu(!0);
  let M, D;
  t[2] !== n || t[3] !== r ? (M = () => {
    n || y(r ? "type" : "plugins");
  }, D = [n, r], t[2] = n, t[3] = r, t[4] = M, t[5] = D) : (M = t[4], D = t[5]), e1v(M, D);
  let L;
  t[6] !== i ? (L = () => {
    i(!1);
  }, t[6] = i, t[7] = L) : L = t[7];
  const O = L;
  let F;
  t[8] !== O || t[9] !== h ? (F = Ne => {
    h(Ne), O();
  }, t[8] = O, t[9] = h, t[10] = F) : F = t[10];
  let H;
  t[11] !== O || t[12] !== p ? (H = (Ne, Ke) => {
    p(Ne, Ke), O();
  }, t[11] = O, t[12] = p, t[13] = H) : H = t[13];
  let B;
  t[14] !== n || t[15] !== o || t[16] !== O || t[17] !== c || t[18] !== a || t[19] !== u || t[20] !== F || t[21] !== H ? (B = {
    availableGlobalPlugins: o,
    isLoadingGlobalPlugins: a,
    existingPluginIds: c,
    open: n,
    onParseGitHubUrl: u,
    onConfirmGlobal: F,
    onConfirmParsed: H,
    onCancel: O
  }, t[14] = n, t[15] = o, t[16] = O, t[17] = c, t[18] = a, t[19] = u, t[20] = F, t[21] = H, t[22] = B) : B = t[22];
  const G = WCv(B),
    j = r ? b : "plugins",
    q = j === "plugins",
    z = j === "mcpForm";
  let Y, Z, X, K, Q, te, ee, ne, oe;
  if (t[23] !== n || t[24] !== r || t[25] !== s || t[26] !== z || t[27] !== w || t[28] !== i) {
    const Ne = () => BJe(Sr, {
      ref: x,
      variant: "primary",
      tone: "monochrome",
      size: "lg",
      disabled: s,
      children: r ? "Add to Marketplace" : f6i(J6s, {
        children: [BJe(ki, {
          name: "plus",
          size: "base"
        }), "Add Plugin"]
      })
    });
    Z = Pi, X = w, K = n && !z, Q = !1, t[38] !== z || t[39] !== i ? (te = Ke => {
      z || i(Ke);
    }, t[38] = z, t[39] = i, t[40] = te) : te = t[40], t[41] !== n || t[42] !== z ? (ee = Ke => {
      !Ke && n && !z && E(n1v);
    }, t[41] = n, t[42] = z, t[43] = ee) : ee = t[43], Y = Pi.Trigger, ne = s, oe = Ne(), t[23] = n, t[24] = r, t[25] = s, t[26] = z, t[27] = w, t[28] = i, t[29] = Y, t[30] = Z, t[31] = X, t[32] = K, t[33] = Q, t[34] = te, t[35] = ee, t[36] = ne, t[37] = oe;
  } else Y = t[29], Z = t[30], X = t[31], K = t[32], Q = t[33], te = t[34], ee = t[35], ne = t[36], oe = t[37];
  let ce;
  t[44] !== Y || t[45] !== ne || t[46] !== oe ? (ce = BJe(Y, {
    disabled: ne,
    children: oe
  }), t[44] = Y, t[45] = ne, t[46] = oe, t[47] = ce) : ce = t[47];
  const le = q ? "Add plugins to marketplace" : "Add to marketplace",
    ue = q ? 340 : 220,
    de = q ? 420 : void 0,
    pe = q ? G.header : void 0,
    fe = q ? G.footer : void 0;
  let me;
  t[48] !== q || t[49] !== G ? (me = q ? G.body : f6i(J6s, {
    children: [BJe(Pi.Item, {
      onSelect: Ne => {
        Ne.preventDefault(), y("plugins");
      },
      children: "Plugin"
    }), BJe(Pi.Item, {
      onSelect: Ne => {
        Ne.preventDefault(), A.current = !0, y("mcpForm");
      },
      children: "MCP Server"
    })]
  }), t[48] = q, t[49] = G, t[50] = me) : me = t[50];
  let Ce;
  t[51] !== le || t[52] !== ue || t[53] !== de || t[54] !== pe || t[55] !== fe || t[56] !== me ? (Ce = BJe(Pi.Content, {
    "aria-label": le,
    placement: "bottom-end",
    offset: 8,
    width: ue,
    maxHeight: de,
    header: pe,
    footer: fe,
    children: me
  }), t[51] = le, t[52] = ue, t[53] = de, t[54] = pe, t[55] = fe, t[56] = me, t[57] = Ce) : Ce = t[57];
  let ye;
  t[58] !== Z || t[59] !== X || t[60] !== K || t[61] !== Q || t[62] !== te || t[63] !== ee || t[64] !== ce || t[65] !== Ce ? (ye = f6i(Z, {
    open: K,
    returnFocusOnSelect: Q,
    onOpenChange: te,
    onOpenChangeComplete: ee,
    children: [ce, Ce]
  }, X), t[58] = Z, t[59] = X, t[60] = K, t[61] = Q, t[62] = te, t[63] = ee, t[64] = ce, t[65] = Ce, t[66] = ye) : ye = t[66];
  let ke;
  t[67] !== n || t[68] !== O || t[69] !== l || t[70] !== z || t[71] !== g || t[72] !== i || t[73] !== f ? (ke = z ? BJe(T1e.Root, {
    modal: !0,
    open: n,
    onOpenChange: (Ne, Ke) => {
      A.current = Ne ? !0 : Ke.reason !== "outside-press" && Ke.reason !== "focus-out", i(Ne);
    },
    children: BJe(Z0v, {
      existingNames: l,
      anchor: x,
      finalFocus: () => A.current ? x.current : !1,
      onSave: Ne => {
        g(Ne), O();
      },
      onCancel: O,
      renderMcpServerForm: f
    })
  }) : null, t[67] = n, t[68] = O, t[69] = l, t[70] = z, t[71] = g, t[72] = i, t[73] = f, t[74] = ke) : ke = t[74];
  let Re;
  return t[75] !== ye || t[76] !== ke ? (Re = f6i(J6s, {
    children: [ye, ke]
  }), t[75] = ye, t[76] = ke, t[77] = Re) : Re = t[77], Re;
}
function n1v(e) {
  return e + 1;
}
var i1v = W({
    "ManageTeamMarketplaceAddPicker.js"() {
      "use strict";

      I(), VCv(), Byu(), pw(), ip(), $$(), HBi();
    }
  }),
  ERn,
  r1v = W({
    "installModeLabels.js"() {
      "use strict";

      I(), ERn = {
        available: "Default Off",
        default: "Default On",
        required: "Required"
      };
    }
  }),
  e4s,
  Hyu,
  t4s,
  Wyu = W({
    "imported-tag.stylex.js"() {
      "use strict";

      I(), e4s = {
        detail: {
          kmuXW: "ui-2lah0s",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kLKAdn: "ui-4p5aij",
          kwRFfy: "ui-11lfxj5",
          kGO01o: "ui-1j85h84",
          kZCmMZ: "ui-135b78x",
          kaIpWk: "ui-12oqio5",
          kWkggS: "ui-i07v4r",
          kMwMTN: "ui-19aaqeu",
          kGuDYH: "ui-1k6wstc",
          kLWn49: "ui-1jlp1m6",
          k63SB2: "ui-1yl5bsf",
          kb6lSQ: "ui-1dg6oi4",
          $$css: !0
        },
        item: {
          kmuXW: "ui-2lah0s",
          kaIpWk: "ui-12oqio5",
          kWkggS: "ui-i07v4r",
          kMwMTN: "ui-19aaqeu",
          kMv6JI: "ui-esxkg8",
          kLKAdn: "ui-4p5aij",
          kwRFfy: "ui-11lfxj5",
          kGO01o: "ui-1j85h84",
          kZCmMZ: "ui-135b78x",
          kGuDYH: "ui-1k6wstc",
          k63SB2: "ui-1yl5bsf",
          kLWn49: "ui-1jlp1m6",
          kb6lSQ: "ui-1dg6oi4",
          $$css: !0
        }
      }, Hyu = e4s.detail, t4s = e4s.item;
    }
  });
import { jsx as Gyu, Fragment as s1v } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as o1v } from "./react-runtime/react/esm-compiler-runtime-production.js";
function IRn(e) {
  const t = o1v(5),
    {
      capabilities: n
    } = e;
  if (n.length === 0) return null;
  let i, r;
  if (t[0] !== n) {
    r = Symbol.for("react.early_return_sentinel");
    e: {
      const o = new Set(),
        a = [...n].sort().filter(l => o.has(l) || !o6i[l] ? !1 : (o.add(l), !0));
      if (a.length === 0) {
        r = null;
        break e;
      }
      const c = Pn(t4s);
      i = a.map(l => {
        const u = o6i[l];
        return Gyu("span", {
          className: ri("ui-plugin-item__imported-tag", c.className),
          style: c.style,
          title: u.description,
          children: u.label
        }, l);
      });
    }
    t[0] = n, t[1] = i, t[2] = r;
  } else i = t[1], r = t[2];
  if (r !== Symbol.for("react.early_return_sentinel")) return r;
  let s;
  return t[3] !== i ? (s = Gyu(s1v, {
    children: i
  }), t[3] = i, t[4] = s) : s = t[4], s;
}
var jyu = W({
  "PluginCapabilityBadges.js"() {
    "use strict";

    I(), Ac(), Wyu(), Tf(), LJe();
  }
});
import { jsx as xRn, jsxs as ARn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as a1v } from "./react-runtime/react/esm-compiler-runtime-production.js";
function UPe(e) {
  const t = a1v(34),
    {
      label: n,
      description: i,
      leadingIcon: r,
      capabilities: s,
      trailingItems: o,
      fullWidthFooter: a,
      hideTopDivider: c,
      className: l
    } = e,
    u = c === void 0 ? !1 : c,
    h = a != null;
  let p, g;
  t[0] !== l || t[1] !== u ? (p = {
    0: {
      className: "ui-1n2onr6 ui-78zum5 ui-dt5ytf ui-xhr3t ui-euugli ui-h8yej3 ui-9f619 ui-z9dl7a ui-yfqnmn ui-sag5q8 ui-nm25rq ui-jbqb8w ui-1cpjm7i ui-1hmns74 ui-1y3wzot ui-1elnft9 ui-w8i89x ui-y80zi5 ui-1850n35"
    },
    1: {
      className: "ui-1n2onr6 ui-78zum5 ui-dt5ytf ui-xhr3t ui-euugli ui-h8yej3 ui-9f619 ui-z9dl7a ui-yfqnmn ui-sag5q8 ui-nm25rq ui-jbqb8w ui-1hmns74 ui-1y3wzot ui-1elnft9 ui-w8i89x ui-y80zi5 ui-1850n35"
    }
  }[!!u << 0], g = ri(p.className, l), t[0] = l, t[1] = u, t[2] = p, t[3] = g) : (p = t[2], g = t[3]);
  let f;
  t[4] !== r ? (f = r != null && xRn("div", {
    className: "ui-2lah0s ui-78zum5 ui-6s0dn4 ui-l56j7k",
    children: r
  }), t[4] = r, t[5] = f) : f = t[5];
  let v;
  t[6] !== s ? (v = s ?? [], t[6] = s, t[7] = v) : v = t[7];
  let b;
  t[8] !== v ? (b = xRn(IRn, {
    capabilities: v
  }), t[8] = v, t[9] = b) : b = t[9];
  let y;
  t[10] !== n || t[11] !== b ? (y = ARn("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-1jnr06f ui-kh2ocl ui-11wthnw ui-20ajya ui-1ja60sm ui-1wd3ewq ui-uxw1ft ui-b3r6kr ui-lyipyv ui-euugli",
    children: [n, b]
  }), t[10] = n, t[11] = b, t[12] = y) : y = t[12];
  let w;
  t[13] !== i ? (w = i != null && xRn("div", {
    className: "ui-11wthnw ui-20ajya ui-1ja60sm ui-19aaqeu ui-euugli ui-1mzt3pk",
    children: i
  }), t[13] = i, t[14] = w) : w = t[14];
  let E;
  t[15] !== y || t[16] !== w ? (E = ARn("div", {
    className: "ui-78zum5 ui-dt5ytf ui-1cy8zhl ui-xhr3t ui-euugli ui-5mp9sv",
    children: [y, w]
  }), t[15] = y, t[16] = w, t[17] = E) : E = t[17];
  let x;
  t[18] !== f || t[19] !== E ? (x = ARn("div", {
    className: "ui-78zum5 ui-1cy8zhl ui-883omv ui-euugli ui-5mp9sv",
    children: [f, E]
  }), t[18] = f, t[19] = E, t[20] = x) : x = t[20];
  let A;
  t[21] !== o ? (A = o != null && xRn("div", {
    className: "ui-78zum5 ui-3zvfii ui-16hisux ui-yqdw3p ui-13a6bvl ui-6s0dn4 ui-167g77z ui-2lah0s",
    children: o
  }), t[21] = o, t[22] = A) : A = t[22];
  let M;
  t[23] !== A || t[24] !== x ? (M = ARn("div", {
    className: "ui-78zum5 ui-1cy8zhl ui-1qughib ui-1c1vhfx ui-h8yej3 ui-euugli",
    children: [x, A]
  }), t[23] = A, t[24] = x, t[25] = M) : M = t[25];
  let D;
  t[26] !== a || t[27] !== h ? (D = h && xRn("div", {
    className: "ui-h8yej3 ui-euugli ui-889kno",
    children: a
  }), t[26] = a, t[27] = h, t[28] = D) : D = t[28];
  let L;
  return t[29] !== p.style || t[30] !== M || t[31] !== D || t[32] !== g ? (L = ARn("div", {
    className: g,
    style: p.style,
    children: [M, D]
  }), t[29] = p.style, t[30] = M, t[31] = D, t[32] = g, t[33] = L) : L = t[33], L;
}
var Vyu = W({
  "MarketplacePluginRow.js"() {
    "use strict";

    I(), Tf(), jyu();
  }
});
function c1v(e) {
  return e.replace(/([a-z\d])([A-Z])/g, "$1_$2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2").replace(/[^a-z\d]+/gi, "_").toUpperCase().split("_").filter(t => t.length > 0);
}
function l1v(e) {
  return c1v(e).some(t => qyu.has(t));
}
var qyu,
  u1v = W({
    "secret-variable-names.js"() {
      "use strict";

      I(), qyu = new Set(["CREDENTIAL", "CREDENTIALS", "KEY", "PASSPHRASE", "PASSWORD", "SECRET", "TOKEN"]);
    }
  });
import { jsx as Cq, jsxs as RRn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as n4s } from "./react-runtime/react/esm-compiler-runtime-production.js";
function i4s(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function d1v(e) {
  if (!Array.isArray(e) || e.length === 0) return;
  const t = [];
  for (const n of e) {
    if (typeof n != "string" && typeof n != "number" && typeof n != "boolean") return;
    t.push({
      label: String(n),
      rawValue: JSON.stringify(n)
    });
  }
  return t;
}
function v6i(e) {
  if (!i4s(e.variables) || e.variables.type !== "object") return;
  const t = i4s(e.variables.properties) ? e.variables.properties : {},
    n = new Set(Array.isArray(e.variables.required) ? e.variables.required.filter(s => typeof s == "string") : []),
    i = [],
    r = [];
  for (const [s, o] of Object.entries(t)) {
    if (!i4s(o)) {
      r.push(s);
      continue;
    }
    const a = o.type;
    if (a !== "string" && a !== "number" && a !== "integer" && a !== "boolean") {
      r.push(s);
      continue;
    }
    const c = d1v(Array.isArray(o.enum) ? o.enum : void 0);
    if (o.enum !== void 0 && c === void 0) {
      r.push(s);
      continue;
    }
    i.push({
      name: s,
      title: typeof o.title == "string" && o.title.length > 0 ? o.title : s,
      description: typeof o.description == "string" ? o.description : void 0,
      required: n.has(s),
      type: a,
      format: typeof o.format == "string" ? o.format : void 0,
      writeOnly: typeof o.writeOnly == "boolean" ? o.writeOnly : void 0,
      options: c,
      defaultValue: typeof o.default == "string" || typeof o.default == "number" || typeof o.default == "boolean" ? a === "boolean" ? !!o.default : c !== void 0 ? JSON.stringify(o.default) : String(o.default) : void 0
    });
  }
  if (i.length !== 0) return {
    fields: i,
    unsupportedFieldNames: r
  };
}
function zyu(e, t) {
  if (e === void 0) return {};
  const n = {};
  for (const i of e.fields) {
    const r = t?.[i.name];
    if (r != null) {
      i.type === "boolean" ? n[i.name] = !!r : i.options !== void 0 ? n[i.name] = JSON.stringify(r) : n[i.name] = String(r);
      continue;
    }
    i.defaultValue !== void 0 && (n[i.name] = i.defaultValue);
  }
  return n;
}
function Kyu(e) {
  const {
    schema: t,
    values: n
  } = e;
  if (t === void 0) return {
    success: !0,
    data: void 0
  };
  const i = {};
  for (const r of t.fields) {
    const s = n[r.name];
    if (r.type === "boolean") {
      if (typeof s == "boolean") i[r.name] = s;else if (r.required) return {
        success: !1,
        error: `${r.title} is required`
      };
      continue;
    }
    if (typeof s != "string" || s.trim() === "") {
      if (r.required) return {
        success: !1,
        error: `${r.title} is required`
      };
      continue;
    }
    if (r.options !== void 0) {
      try {
        i[r.name] = JSON.parse(s);
      } catch {
        return {
          success: !1,
          error: `${r.title} has an invalid selection`
        };
      }
      continue;
    }
    if (r.type === "string") {
      i[r.name] = s;
      continue;
    }
    const o = Number(s);
    if (Number.isFinite(o) === !1) return {
      success: !1,
      error: `${r.title} must be a valid number`
    };
    if (r.type === "integer" && Number.isInteger(o) === !1) return {
      success: !1,
      error: `${r.title} must be a whole number`
    };
    i[r.name] = o;
  }
  return {
    success: !0,
    data: Object.keys(i).length > 0 ? i : void 0
  };
}
function h1v(e) {
  return e.writeOnly === !0 || e.format?.toLowerCase() === "password" ? !0 : l1v(e.name);
}
function p1v(e) {
  const t = n4s(4);
  let n;
  t[0] !== e.alt ? (n = typeof e.alt == "string" ? e.alt.trim() : "", t[0] = e.alt, t[1] = n) : n = t[1];
  const i = n;
  let r;
  return t[2] !== i ? (r = i.length > 0 ? Cq("span", {
    children: i
  }) : null, t[2] = i, t[3] = r) : r = t[3], r;
}
function m1v(e) {
  const t = typeof e.href == "string" ? e.href.trim() : "",
    n = e.children;
  try {
    const i = new URL(t);
    if (i.protocol === "http:" || i.protocol === "https:") return Cq("a", {
      href: t,
      target: "_blank",
      rel: "noopener noreferrer",
      children: n
    });
  } catch {}
  return Cq("span", {
    children: n
  });
}
function g1v(e) {
  const t = n4s(9),
    {
      description: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = ri("ui-add-plugin-modal__variable-description-popover-content", "ui-14lruf5 ui-1wd3ewq ui-13faqbe"), t[0] = i) : i = t[0];
  let r;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    a: m1v,
    img: p1v
  }, t[1] = r) : r = t[1];
  let s;
  t[2] !== n ? (s = Cq(nB, {
    className: i,
    size: "sm",
    normalized: !0,
    allowHtml: !1,
    customComponents: r,
    children: n
  }), t[2] = n, t[3] = s) : s = t[3];
  let o, a;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (o = ri("ui-add-plugin-modal__variable-description-trigger", "ui-3nfvp2 ui-6s0dn4 ui-1lbmi28 ui-1146j2"), a = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-1lbmi28 ui-1146j2"
  }, t[4] = o, t[5] = a) : (o = t[4], a = t[5]);
  let c;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (c = Cq("span", {
    className: o,
    style: a.style,
    "aria-label": "Variable description",
    role: "img",
    children: Cq(RX, {
      name: "info",
      size: "xs",
      color: "tertiary"
    })
  }), t[6] = c) : c = t[6];
  let l;
  return t[7] !== s ? (l = Cq(NDe, {
    placement: "top",
    closeDelay: 250,
    width: 280,
    contentStyle: r4s.descriptionPopoverPadding,
    surfaceStyle: r4s.descriptionPopover,
    content: s,
    children: c
  }), t[7] = s, t[8] = l) : l = t[8], l;
}
function Yyu(e) {
  const t = n4s(36),
    {
      schema: n,
      values: i,
      onChange: r
    } = e;
  let s;
  t[0] !== r || t[1] !== i ? (s = (ee, ne) => {
    r(ne === void 0 ? Object.fromEntries(Object.entries(i).filter(oe => {
      const [ce] = oe;
      return ce !== ee;
    })) : {
      ...i,
      [ee]: ne
    });
  }, t[0] = r, t[1] = i, t[2] = s) : s = t[2];
  const o = s;
  let a;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    className: "ui-78zum5 ui-dt5ytf ui-883omv ui-14vqqas ui-jbqb8w"
  }, t[3] = a) : a = t[3];
  const c = a;
  let l;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    className: "ui-78zum5 ui-dt5ytf ui-1v2ro7d"
  }, t[4] = l) : l = t[4];
  const u = l;
  let h;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    className: "ui-78zum5 ui-dt5ytf ui-17d4w8g"
  }, t[5] = h) : h = t[5];
  const p = h;
  let g;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    className: "ui-78zum5 ui-6s0dn4 ui-1jnr06f"
  }, t[6] = g) : g = t[6];
  const f = g;
  let v;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (v = {
    className: "ui-78zum5 ui-6s0dn4 ui-1jnr06f ui-1wd3ewq ui-1wm8ruf ui-spwq11"
  }, t[7] = v) : v = t[7];
  const b = v;
  let y;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (y = {
    className: "ui-19aaqeu ui-y5h43f ui-19ji09o"
  }, t[8] = y) : y = t[8];
  const w = y;
  let E;
  t[9] === Symbol.for("react.memo_cache_sentinel") ? (E = {
    className: "ui-78zum5 ui-6s0dn4 ui-167g77z ui-1wd3ewq"
  }, t[9] = E) : E = t[9];
  const x = E;
  let A;
  t[10] === Symbol.for("react.memo_cache_sentinel") ? (A = {
    className: "ui-1wm8ruf ui-spwq11"
  }, t[10] = A) : A = t[10];
  const M = A;
  let D;
  t[11] === Symbol.for("react.memo_cache_sentinel") ? (D = {
    className: "ui-h8yej3 ui-i07v4r ui-1th6cxs ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-2kampu ui-hnkhp4 ui-1jfuf7k ui-1l09f48"
  }, t[11] = D) : D = t[11];
  const L = D,
    O = c.className,
    F = c.style,
    H = u.className,
    B = u.style;
  let G;
  if (t[12] !== n.fields || t[13] !== o || t[14] !== i) {
    let ee;
    t[16] !== o || t[17] !== i ? (ee = ne => {
      const oe = `plugin-variable-${ne.name}`,
        ce = i[ne.name];
      return RRn("div", {
        className: p.className,
        style: p.style,
        children: [RRn("div", {
          className: f.className,
          style: f.style,
          children: [RRn("label", {
            className: b.className,
            style: b.style,
            htmlFor: oe,
            children: [Cq("span", {
              children: ne.title
            }), !ne.required && Cq("span", {
              className: w.className,
              style: w.style,
              children: "(Optional)"
            })]
          }), ne.description && Cq(g1v, {
            description: ne.description
          })]
        }), ne.type === "boolean" ? RRn("label", {
          className: x.className,
          style: x.style,
          htmlFor: oe,
          children: [Cq(_yt, {
            id: oe,
            checked: ce === !0,
            onCheckedChange: le => {
              if (!le && !ne.required && ne.defaultValue === void 0) {
                o(ne.name, void 0);
                return;
              }
              o(ne.name, le);
            }
          }), Cq("span", {
            className: M.className,
            style: M.style,
            children: ne.title
          })]
        }) : ne.options !== void 0 ? Cq(_1, {
          id: oe,
          value: typeof ce == "string" ? ce : "",
          onValueChange: le => {
            le !== null && o(ne.name, le);
          },
          options: ne.options.map(f1v),
          placeholder: `Select ${ne.title}`,
          className: L.className
        }) : Cq(tte, {
          id: oe,
          type: ne.type === "number" || ne.type === "integer" ? "number" : h1v(ne) ? "password" : "text",
          value: typeof ce == "string" ? ce : "",
          onChange: le => {
            const ue = le.currentTarget.value;
            if (ue === "" && !ne.required && ne.defaultValue === void 0) {
              o(ne.name, void 0);
              return;
            }
            o(ne.name, ue);
          }
        })]
      }, ne.name);
    }, t[16] = o, t[17] = i, t[18] = ee) : ee = t[18], G = n.fields.map(ee), t[12] = n.fields, t[13] = o, t[14] = i, t[15] = G;
  } else G = t[15];
  let j;
  t[19] !== G ? (j = Cq("div", {
    className: H,
    style: B,
    children: G
  }), t[19] = G, t[20] = j) : j = t[20];
  let q;
  t[21] !== n.unsupportedFieldNames ? (q = n.unsupportedFieldNames.length > 0 && Cq("p", {
    className: "ui-19aaqeu ui-y5h43f ui-19ji09o ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b",
    style: {
      className: "ui-19aaqeu ui-y5h43f ui-19ji09o ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b"
    }.style,
    children: `This plugin includes unsupported install fields: ${n.unsupportedFieldNames.join(", ")}`
  }), t[21] = n.unsupportedFieldNames, t[22] = q) : q = t[22];
  let z;
  t[23] !== i ? (z = Object.keys(i), t[23] = i, t[24] = z) : z = t[24];
  const Y = z.length === 0;
  let Z;
  t[25] !== r ? (Z = () => r({}), t[25] = r, t[26] = Z) : Z = t[26];
  let X;
  t[27] === Symbol.for("react.memo_cache_sentinel") ? (X = {
    className: "ui-qcrz7y"
  }, t[27] = X) : X = t[27];
  let K;
  t[28] === Symbol.for("react.memo_cache_sentinel") ? (K = {
    className: "ui-qcrz7y"
  }, t[28] = K) : K = t[28];
  let Q;
  t[29] !== Y || t[30] !== Z ? (Q = Cq(Sr, {
    variant: "text",
    size: "sm",
    disabled: Y,
    onClick: Z,
    className: X.className,
    style: K.style,
    children: "Clear variables"
  }), t[29] = Y, t[30] = Z, t[31] = Q) : Q = t[31];
  let te;
  return t[32] !== j || t[33] !== q || t[34] !== Q ? (te = RRn("div", {
    className: O,
    style: F,
    children: [j, q, Q]
  }), t[32] = j, t[33] = q, t[34] = Q, t[35] = te) : te = t[35], te;
}
function f1v(e) {
  return {
    value: e.rawValue,
    label: e.label
  };
}
var r4s,
  s4s = W({
    "PluginVariablesForm.js"() {
      "use strict";

      I(), u1v(), Tf(), xX(), lyt(), lbt(), qse(), W4t(), dJe(), pw(), r4s = {
        descriptionPopover: {
          kfSwDN: "ui-1hx0egp",
          $$css: !0
        },
        descriptionPopoverPadding: {
          kLKAdn: "ui-t9g0qb",
          kwRFfy: "ui-16mtmbo",
          kGO01o: "ui-20eq2h",
          kZCmMZ: "ui-7ru5ko",
          $$css: !0
        }
      };
    }
  });
import { jsx as oT, jsxs as L1e } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as _6i } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as v1v, Fragment as _1v } from "./react-runtime/react/esm-index-production.js";
function b1v(e) {
  return e.gitUrl.trim() === "" && e.mcpServers.length > 0;
}