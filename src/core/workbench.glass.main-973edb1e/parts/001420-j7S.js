function j7S(t) {
  const e = B7S(78),
    {
      addPluginOpen: n,
      onAddPluginOpenChange: i,
      enableTeamMarketplaceMcps: r,
      isEditMode: s,
      availableGlobalPlugins: o,
      isLoadingGlobalPlugins: a,
      existingPluginIds: l,
      existingMcpServerNames: c,
      onParseGitHubUrl: u,
      onConfirmGlobal: d,
      onConfirmParsed: h,
      onAddMcp: p,
      renderMcpServerForm: f
    } = t;
  let g;
  e[0] !== r ? (g = () => r ? "type" : "plugins", e[0] = r, e[1] = g) : g = e[1];
  const [_, b] = UPp(g),
    [y, S] = UPp(0),
    k = jPp(null),
    w = jPp(!0);
  let T, I;
  e[2] !== n || e[3] !== r ? (T = () => {
    n || b(r ? "type" : "plugins");
  }, I = [n, r], e[2] = n, e[3] = r, e[4] = T, e[5] = I) : (T = e[4], I = e[5]), U7S(T, I);
  let A;
  e[6] !== i ? (A = () => {
    i(!1);
  }, e[6] = i, e[7] = A) : A = e[7];
  const P = A;
  let M;
  e[8] !== P || e[9] !== d ? (M = fe => {
    d(fe), P();
  }, e[8] = P, e[9] = d, e[10] = M) : M = e[10];
  let N;
  e[11] !== P || e[12] !== h ? (N = (fe, be) => {
    h(fe, be), P();
  }, e[11] = P, e[12] = h, e[13] = N) : N = e[13];
  let O;
  e[14] !== n || e[15] !== o || e[16] !== P || e[17] !== l || e[18] !== a || e[19] !== u || e[20] !== M || e[21] !== N ? (O = {
    availableGlobalPlugins: o,
    isLoadingGlobalPlugins: a,
    existingPluginIds: l,
    open: n,
    onParseGitHubUrl: u,
    onConfirmGlobal: M,
    onConfirmParsed: N,
    onCancel: P
  }, e[14] = n, e[15] = o, e[16] = P, e[17] = l, e[18] = a, e[19] = u, e[20] = M, e[21] = N, e[22] = O) : O = e[22];
  const U = p2p(O),
    j = r ? _ : "plugins",
    $ = j === "plugins",
    H = j === "mcpForm";
  let W, z, K, G, Y, Q, X, ee, te;
  if (e[23] !== n || e[24] !== r || e[25] !== s || e[26] !== H || e[27] !== y || e[28] !== i) {
    const fe = () => _wt(Fn, {
      ref: k,
      variant: "primary",
      tone: "monochrome",
      size: "lg",
      disabled: s,
      children: r ? "Add to Marketplace" : QGr(aLa, {
        children: [_wt($t, {
          name: "plus",
          size: "base"
        }), "Add Plugin"]
      })
    });
    z = mn, K = y, G = n && !H, Y = !1, e[38] !== H || e[39] !== i ? (Q = be => {
      H || i(be);
    }, e[38] = H, e[39] = i, e[40] = Q) : Q = e[40], e[41] !== n || e[42] !== H ? (X = be => {
      !be && n && !H && S($7S);
    }, e[41] = n, e[42] = H, e[43] = X) : X = e[43], W = mn.Trigger, ee = s, te = fe(), e[23] = n, e[24] = r, e[25] = s, e[26] = H, e[27] = y, e[28] = i, e[29] = W, e[30] = z, e[31] = K, e[32] = G, e[33] = Y, e[34] = Q, e[35] = X, e[36] = ee, e[37] = te;
  } else W = e[29], z = e[30], K = e[31], G = e[32], Y = e[33], Q = e[34], X = e[35], ee = e[36], te = e[37];
  let ie;
  e[44] !== W || e[45] !== ee || e[46] !== te ? (ie = _wt(W, {
    disabled: ee,
    children: te
  }), e[44] = W, e[45] = ee, e[46] = te, e[47] = ie) : ie = e[47];
  const re = $ ? "Add plugins to marketplace" : "Add to marketplace",
    se = $ ? 340 : 220,
    oe = $ ? 420 : void 0,
    le = $ ? U.header : void 0,
    ce = $ ? U.footer : void 0;
  let ae;
  e[48] !== $ || e[49] !== U ? (ae = $ ? U.body : QGr(aLa, {
    children: [_wt(mn.Item, {
      onSelect: fe => {
        fe.preventDefault(), b("plugins");
      },
      children: "Plugin"
    }), _wt(mn.Item, {
      onSelect: fe => {
        fe.preventDefault(), w.current = !0, b("mcpForm");
      },
      children: "MCP Server"
    })]
  }), e[48] = $, e[49] = U, e[50] = ae) : ae = e[50];
  let de;
  e[51] !== re || e[52] !== se || e[53] !== oe || e[54] !== le || e[55] !== ce || e[56] !== ae ? (de = _wt(mn.Content, {
    "aria-label": re,
    placement: "bottom-end",
    offset: 8,
    width: se,
    maxHeight: oe,
    header: le,
    footer: ce,
    children: ae
  }), e[51] = re, e[52] = se, e[53] = oe, e[54] = le, e[55] = ce, e[56] = ae, e[57] = de) : de = e[57];
  let ue;
  e[58] !== z || e[59] !== K || e[60] !== G || e[61] !== Y || e[62] !== Q || e[63] !== X || e[64] !== ie || e[65] !== de ? (ue = QGr(z, {
    open: G,
    returnFocusOnSelect: Y,
    onOpenChange: Q,
    onOpenChangeComplete: X,
    children: [ie, de]
  }, K), e[58] = z, e[59] = K, e[60] = G, e[61] = Y, e[62] = Q, e[63] = X, e[64] = ie, e[65] = de, e[66] = ue) : ue = e[66];
  let pe;
  e[67] !== n || e[68] !== P || e[69] !== c || e[70] !== H || e[71] !== p || e[72] !== i || e[73] !== f ? (pe = H ? _wt(fR.Root, {
    modal: !0,
    open: n,
    onOpenChange: (fe, be) => {
      w.current = fe ? !0 : be.reason !== "outside-press" && be.reason !== "focus-out", i(fe);
    },
    children: _wt(O7S, {
      existingNames: c,
      anchor: k,
      finalFocus: () => w.current ? k.current : !1,
      onSave: fe => {
        p(fe), P();
      },
      onCancel: P,
      renderMcpServerForm: f
    })
  }) : null, e[67] = n, e[68] = P, e[69] = c, e[70] = H, e[71] = p, e[72] = i, e[73] = f, e[74] = pe) : pe = e[74];
  let me;
  return e[75] !== ue || e[76] !== pe ? (me = QGr(aLa, {
    children: [ue, pe]
  }), e[75] = ue, e[76] = pe, e[77] = me) : me = e[77], me;
}
function $7S(t) {
  return t + 1;
}
var H7S = L({
    "ManageTeamMarketplaceAddPicker.js"() {
      "use strict";

      E(), f2p(), BPp(), Sw(), xd(), n$(), X0n();
    }
  }),
  Ayi,
  W7S = L({
    "installModeLabels.js"() {
      "use strict";

      E(), Ayi = {
        available: "Default Off",
        default: "Default On",
        required: "Required"
      };
    }
  }),
  lLa,
  $Pp,
  cLa,
  HPp = L({
    "imported-tag.stylex.js"() {
      "use strict";

      E(), lLa = {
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
      }, $Pp = lLa.detail, cLa = lLa.item;
    }
  });
import { jsx as WPp, Fragment as G7S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as q7S } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ECn(t) {
  const e = q7S(5),
    {
      capabilities: n
    } = t;
  if (n.length === 0) return null;
  let i, r;
  if (e[0] !== n) {
    r = Symbol.for("react.early_return_sentinel");
    e: {
      const o = new Set(),
        a = [...n].sort().filter(c => o.has(c) || !gyi[c] ? !1 : (o.add(c), !0));
      if (a.length === 0) {
        r = null;
        break e;
      }
      const l = yn(cLa);
      i = a.map(c => {
        const u = gyi[c];
        return WPp("span", {
          className: pi("ui-plugin-item__imported-tag", l.className),
          style: l.style,
          title: u.description,
          children: u.label
        }, c);
      });
    }
    e[0] = n, e[1] = i, e[2] = r;
  } else i = e[1], r = e[2];
  if (r !== Symbol.for("react.early_return_sentinel")) return r;
  let s;
  return e[3] !== i ? (s = WPp(G7S, {
    children: i
  }), e[3] = i, e[4] = s) : s = e[4], s;
}
var GPp = L({
  "PluginCapabilityBadges.js"() {
    "use strict";

    E(), Za(), HPp(), rv(), Ist();
  }
});
import { jsx as Ryi, jsxs as Pyi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as z7S } from "./react-runtime/react/esm-compiler-runtime-production.js";
function cFe(t) {
  const e = z7S(34),
    {
      label: n,
      description: i,
      leadingIcon: r,
      capabilities: s,
      trailingItems: o,
      fullWidthFooter: a,
      hideTopDivider: l,
      className: c
    } = t,
    u = l === void 0 ? !1 : l,
    d = a != null;
  let h, p;
  e[0] !== c || e[1] !== u ? (h = {
    0: {
      className: "ui-1n2onr6 ui-78zum5 ui-dt5ytf ui-xhr3t ui-euugli ui-h8yej3 ui-9f619 ui-z9dl7a ui-yfqnmn ui-sag5q8 ui-nm25rq ui-jbqb8w ui-1cpjm7i ui-1hmns74 ui-1y3wzot ui-1elnft9 ui-w8i89x ui-y80zi5 ui-1850n35"
    },
    1: {
      className: "ui-1n2onr6 ui-78zum5 ui-dt5ytf ui-xhr3t ui-euugli ui-h8yej3 ui-9f619 ui-z9dl7a ui-yfqnmn ui-sag5q8 ui-nm25rq ui-jbqb8w ui-1hmns74 ui-1y3wzot ui-1elnft9 ui-w8i89x ui-y80zi5 ui-1850n35"
    }
  }[!!u << 0], p = pi(h.className, c), e[0] = c, e[1] = u, e[2] = h, e[3] = p) : (h = e[2], p = e[3]);
  let f;
  e[4] !== r ? (f = r != null && Ryi("div", {
    className: "ui-2lah0s ui-78zum5 ui-6s0dn4 ui-l56j7k",
    children: r
  }), e[4] = r, e[5] = f) : f = e[5];
  let g;
  e[6] !== s ? (g = s ?? [], e[6] = s, e[7] = g) : g = e[7];
  let _;
  e[8] !== g ? (_ = Ryi(ECn, {
    capabilities: g
  }), e[8] = g, e[9] = _) : _ = e[9];
  let b;
  e[10] !== n || e[11] !== _ ? (b = Pyi("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-1jnr06f ui-kh2ocl ui-11wthnw ui-20ajya ui-1ja60sm ui-1wd3ewq ui-uxw1ft ui-b3r6kr ui-lyipyv ui-euugli",
    children: [n, _]
  }), e[10] = n, e[11] = _, e[12] = b) : b = e[12];
  let y;
  e[13] !== i ? (y = i != null && Ryi("div", {
    className: "ui-11wthnw ui-20ajya ui-1ja60sm ui-19aaqeu ui-euugli ui-1mzt3pk",
    children: i
  }), e[13] = i, e[14] = y) : y = e[14];
  let S;
  e[15] !== b || e[16] !== y ? (S = Pyi("div", {
    className: "ui-78zum5 ui-dt5ytf ui-1cy8zhl ui-xhr3t ui-euugli ui-5mp9sv",
    children: [b, y]
  }), e[15] = b, e[16] = y, e[17] = S) : S = e[17];
  let k;
  e[18] !== f || e[19] !== S ? (k = Pyi("div", {
    className: "ui-78zum5 ui-1cy8zhl ui-883omv ui-euugli ui-5mp9sv",
    children: [f, S]
  }), e[18] = f, e[19] = S, e[20] = k) : k = e[20];
  let w;
  e[21] !== o ? (w = o != null && Ryi("div", {
    className: "ui-78zum5 ui-3zvfii ui-16hisux ui-yqdw3p ui-13a6bvl ui-6s0dn4 ui-167g77z ui-2lah0s",
    children: o
  }), e[21] = o, e[22] = w) : w = e[22];
  let T;
  e[23] !== w || e[24] !== k ? (T = Pyi("div", {
    className: "ui-78zum5 ui-1cy8zhl ui-1qughib ui-1c1vhfx ui-h8yej3 ui-euugli",
    children: [k, w]
  }), e[23] = w, e[24] = k, e[25] = T) : T = e[25];
  let I;
  e[26] !== a || e[27] !== d ? (I = d && Ryi("div", {
    className: "ui-h8yej3 ui-euugli ui-889kno",
    children: a
  }), e[26] = a, e[27] = d, e[28] = I) : I = e[28];
  let A;
  return e[29] !== h.style || e[30] !== T || e[31] !== I || e[32] !== p ? (A = Pyi("div", {
    className: p,
    style: h.style,
    children: [T, I]
  }), e[29] = h.style, e[30] = T, e[31] = I, e[32] = p, e[33] = A) : A = e[33], A;
}
var uLa = L({
  "MarketplacePluginRow.js"() {
    "use strict";

    E(), rv(), GPp();
  }
});
function V7S(t) {
  return t.replace(/([a-z\d])([A-Z])/g, "$1_$2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2").replace(/[^a-z\d]+/gi, "_").toUpperCase().split("_").filter(e => e.length > 0);
}
function K7S(t) {
  return V7S(t).some(e => qPp.has(e));
}
var qPp,
  Y7S = L({
    "secret-variable-names.js"() {
      "use strict";

      E(), qPp = new Set(["CREDENTIAL", "CREDENTIALS", "KEY", "PASSPHRASE", "PASSWORD", "SECRET", "TOKEN"]);
    }
  });
import { jsx as qne, jsxs as Myi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as dLa } from "./react-runtime/react/esm-compiler-runtime-production.js";
function hLa(t) {
  return t !== null && typeof t == "object" && !Array.isArray(t);
}
function X7S(t) {
  if (!Array.isArray(t) || t.length === 0) return;
  const e = [];
  for (const n of t) {
    if (typeof n != "string" && typeof n != "number" && typeof n != "boolean") return;
    e.push({
      label: String(n),
      rawValue: JSON.stringify(n)
    });
  }
  return e;
}
function Dyi(t) {
  if (!hLa(t.variables) || t.variables.type !== "object") return;
  const e = hLa(t.variables.properties) ? t.variables.properties : {},
    n = new Set(Array.isArray(t.variables.required) ? t.variables.required.filter(s => typeof s == "string") : []),
    i = [],
    r = [];
  for (const [s, o] of Object.entries(e)) {
    if (!hLa(o)) {
      r.push(s);
      continue;
    }
    const a = o.type;
    if (a !== "string" && a !== "number" && a !== "integer" && a !== "boolean") {
      r.push(s);
      continue;
    }
    const l = X7S(Array.isArray(o.enum) ? o.enum : void 0);
    if (o.enum !== void 0 && l === void 0) {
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
      options: l,
      defaultValue: typeof o.default == "string" || typeof o.default == "number" || typeof o.default == "boolean" ? a === "boolean" ? !!o.default : l !== void 0 ? JSON.stringify(o.default) : String(o.default) : void 0
    });
  }
  if (i.length !== 0) return {
    fields: i,
    unsupportedFieldNames: r
  };
}
function pLa(t, e) {
  if (t === void 0) return {};
  const n = {};
  for (const i of t.fields) {
    const r = e?.[i.name];
    if (r != null) {
      i.type === "boolean" ? n[i.name] = !!r : i.options !== void 0 ? n[i.name] = JSON.stringify(r) : n[i.name] = String(r);
      continue;
    }
    i.defaultValue !== void 0 && (n[i.name] = i.defaultValue);
  }
  return n;
}
function mLa(t) {
  const {
    schema: e,
    values: n
  } = t;
  if (e === void 0) return {
    success: !0,
    data: void 0
  };
  const i = {};
  for (const r of e.fields) {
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
function Q7S(t) {
  return t.writeOnly === !0 || t.format?.toLowerCase() === "password" ? !0 : K7S(t.name);
}
function Z7S(t) {
  const e = dLa(4);
  let n;
  e[0] !== t.alt ? (n = typeof t.alt == "string" ? t.alt.trim() : "", e[0] = t.alt, e[1] = n) : n = e[1];
  const i = n;
  let r;
  return e[2] !== i ? (r = i.length > 0 ? qne("span", {
    children: i
  }) : null, e[2] = i, e[3] = r) : r = e[3], r;
}
function J7S(t) {
  const e = typeof t.href == "string" ? t.href.trim() : "",
    n = t.children;
  try {
    const i = new URL(e);
    if (i.protocol === "http:" || i.protocol === "https:") return qne("a", {
      href: e,
      target: "_blank",
      rel: "noopener noreferrer",
      children: n
    });
  } catch {}
  return qne("span", {
    children: n
  });
}
function e8S(t) {
  const e = dLa(9),
    {
      description: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = pi("ui-add-plugin-modal__variable-description-popover-content", "ui-14lruf5 ui-1wd3ewq ui-13faqbe"), e[0] = i) : i = e[0];
  let r;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    a: J7S,
    img: Z7S
  }, e[1] = r) : r = e[1];
  let s;
  e[2] !== n ? (s = qne(hT, {
    className: i,
    size: "sm",
    normalized: !0,
    allowHtml: !1,
    customComponents: r,
    children: n
  }), e[2] = n, e[3] = s) : s = e[3];
  let o, a;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (o = pi("ui-add-plugin-modal__variable-description-trigger", "ui-3nfvp2 ui-6s0dn4 ui-1lbmi28 ui-1146j2"), a = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-1lbmi28 ui-1146j2"
  }, e[4] = o, e[5] = a) : (o = e[4], a = e[5]);
  let l;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (l = qne("span", {
    className: o,
    style: a.style,
    "aria-label": "Variable description",
    role: "img",
    children: qne(Ane, {
      name: "info",
      size: "xs",
      color: "tertiary"
    })
  }), e[6] = l) : l = e[6];
  let c;
  return e[7] !== s ? (c = qne(vB, {
    placement: "top",
    closeDelay: 250,
    width: 280,
    contentStyle: gLa.descriptionPopoverPadding,
    surfaceStyle: gLa.descriptionPopover,
    content: s,
    children: l
  }), e[7] = s, e[8] = c) : c = e[8], c;
}
function fLa(t) {
  const e = dLa(36),
    {
      schema: n,
      values: i,
      onChange: r
    } = t;
  let s;
  e[0] !== r || e[1] !== i ? (s = (X, ee) => {
    r(ee === void 0 ? Object.fromEntries(Object.entries(i).filter(te => {
      const [ie] = te;
      return ie !== X;
    })) : {
      ...i,
      [X]: ee
    });
  }, e[0] = r, e[1] = i, e[2] = s) : s = e[2];
  const o = s;
  let a;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    className: "ui-78zum5 ui-dt5ytf ui-883omv ui-14vqqas ui-jbqb8w"
  }, e[3] = a) : a = e[3];
  const l = a;
  let c;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    className: "ui-78zum5 ui-dt5ytf ui-1v2ro7d"
  }, e[4] = c) : c = e[4];
  const u = c;
  let d;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (d = {
    className: "ui-78zum5 ui-dt5ytf ui-17d4w8g"
  }, e[5] = d) : d = e[5];
  const h = d;
  let p;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    className: "ui-78zum5 ui-6s0dn4 ui-1jnr06f"
  }, e[6] = p) : p = e[6];
  const f = p;
  let g;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    className: "ui-78zum5 ui-6s0dn4 ui-1jnr06f ui-1wd3ewq ui-1wm8ruf ui-spwq11"
  }, e[7] = g) : g = e[7];
  const _ = g;
  let b;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    className: "ui-19aaqeu ui-y5h43f ui-19ji09o"
  }, e[8] = b) : b = e[8];
  const y = b;
  let S;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (S = {
    className: "ui-78zum5 ui-6s0dn4 ui-167g77z ui-1wd3ewq"
  }, e[9] = S) : S = e[9];
  const k = S;
  let w;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (w = {
    className: "ui-1wm8ruf ui-spwq11"
  }, e[10] = w) : w = e[10];
  const T = w;
  let I;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (I = {
    className: "ui-h8yej3 ui-i07v4r ui-1th6cxs ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-2kampu ui-hnkhp4 ui-1jfuf7k ui-1l09f48"
  }, e[11] = I) : I = e[11];
  const A = I,
    P = l.className,
    M = l.style,
    N = u.className,
    O = u.style;
  let U;
  if (e[12] !== n.fields || e[13] !== o || e[14] !== i) {
    let X;
    e[16] !== o || e[17] !== i ? (X = ee => {
      const te = `plugin-variable-${ee.name}`,
        ie = i[ee.name];
      return Myi("div", {
        className: h.className,
        style: h.style,
        children: [Myi("div", {
          className: f.className,
          style: f.style,
          children: [Myi("label", {
            className: _.className,
            style: _.style,
            htmlFor: te,
            children: [qne("span", {
              children: ee.title
            }), !ee.required && qne("span", {
              className: y.className,
              style: y.style,
              children: "(Optional)"
            })]
          }), ee.description && qne(e8S, {
            description: ee.description
          })]
        }), ee.type === "boolean" ? Myi("label", {
          className: k.className,
          style: k.style,
          htmlFor: te,
          children: [qne(X3, {
            id: te,
            checked: ie === !0,
            onCheckedChange: re => {
              if (!re && !ee.required && ee.defaultValue === void 0) {
                o(ee.name, void 0);
                return;
              }
              o(ee.name, re);
            }
          }), qne("span", {
            className: T.className,
            style: T.style,
            children: ee.title
          })]
        }) : ee.options !== void 0 ? qne(F1, {
          id: te,
          value: typeof ie == "string" ? ie : "",
          onValueChange: re => {
            re !== null && o(ee.name, re);
          },
          options: ee.options.map(t8S),
          placeholder: `Select ${ee.title}`,
          className: A.className
        }) : qne(ww, {
          id: te,
          type: ee.type === "number" || ee.type === "integer" ? "number" : Q7S(ee) ? "password" : "text",
          value: typeof ie == "string" ? ie : "",
          onChange: re => {
            const se = re.currentTarget.value;
            if (se === "" && !ee.required && ee.defaultValue === void 0) {
              o(ee.name, void 0);
              return;
            }
            o(ee.name, se);
          }
        })]
      }, ee.name);
    }, e[16] = o, e[17] = i, e[18] = X) : X = e[18], U = n.fields.map(X), e[12] = n.fields, e[13] = o, e[14] = i, e[15] = U;
  } else U = e[15];
  let j;
  e[19] !== U ? (j = qne("div", {
    className: N,
    style: O,
    children: U
  }), e[19] = U, e[20] = j) : j = e[20];
  let $;
  e[21] !== n.unsupportedFieldNames ? ($ = n.unsupportedFieldNames.length > 0 && qne("p", {
    className: "ui-19aaqeu ui-y5h43f ui-19ji09o ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b",
    style: {
      className: "ui-19aaqeu ui-y5h43f ui-19ji09o ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b"
    }.style,
    children: `This plugin includes unsupported install fields: ${n.unsupportedFieldNames.join(", ")}`
  }), e[21] = n.unsupportedFieldNames, e[22] = $) : $ = e[22];
  let H;
  e[23] !== i ? (H = Object.keys(i), e[23] = i, e[24] = H) : H = e[24];
  const W = H.length === 0;
  let z;
  e[25] !== r ? (z = () => r({}), e[25] = r, e[26] = z) : z = e[26];
  let K;
  e[27] === Symbol.for("react.memo_cache_sentinel") ? (K = {
    className: "ui-qcrz7y"
  }, e[27] = K) : K = e[27];
  let G;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (G = {
    className: "ui-qcrz7y"
  }, e[28] = G) : G = e[28];
  let Y;
  e[29] !== W || e[30] !== z ? (Y = qne(Fn, {
    variant: "text",
    size: "sm",
    disabled: W,
    onClick: z,
    className: K.className,
    style: G.style,
    children: "Clear variables"
  }), e[29] = W, e[30] = z, e[31] = Y) : Y = e[31];
  let Q;
  return e[32] !== j || e[33] !== $ || e[34] !== Y ? (Q = Myi("div", {
    className: P,
    style: M,
    children: [j, $, Y]
  }), e[32] = j, e[33] = $, e[34] = Y, e[35] = Q) : Q = e[35], Q;
}
function t8S(t) {
  return {
    value: t.rawValue,
    label: t.label
  };
}
var gLa,
  vLa = L({
    "PluginVariablesForm.js"() {
      "use strict";

      E(), Y7S(), rv(), zz(), L$t(), skt(), C_e(), xjt(), est(), Sw(), gLa = {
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
import { jsx as TA, jsxs as uFe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ZGr } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as n8S, Fragment as i8S } from "./react-runtime/react/esm-index-production.js";
function r8S(t) {
  return t.gitUrl.trim() === "" && t.mcpServers.length > 0;
}
function s8S(t) {
  const e = ZGr(125),
    {
      plugins: n,
      isLoadingPlugins: i,
      isEditMode: r,
      stagedRemovals: s,
      stagedGlobalAdditions: o,
      stagedParsedAdditions: a,
      stagedMcpAdditions: l,
      hasStagedAdditions: c,
      getPluginStatus: u,
      onStatusChange: d,
      onToggleRemoval: h,
      onRemoveStagedGlobal: p,
      onRemoveStagedParsed: f,
      onRemoveStagedMcp: g,
      configuringPluginId: _,
      variableSchema: b,
      variableValues: y,
      onVariableValuesChange: S,
      configureError: k,
      isSavingVariables: w,
      onStartConfigure: T,
      onCancelConfigure: I,
      onSaveConfigure: A,
      editingMcpConfigPluginId: P,
      mcpConfigStructuredValue: M,
      isMcpConfigStructured: N,
      mcpConfigJson: O,
      onMcpConfigJsonChange: U,
      isLoadingMcpConfig: j,
      mcpConfigError: $,
      isSavingMcpConfig: H,
      mcpConfigExistingNames: W,
      onStartEditMcpConfig: z,
      onCancelEditMcpConfig: K,
      onSaveMcpConfigStructured: G,
      onSaveMcpConfigJson: Y,
      renderMcpServerForm: Q
    } = t,
    X = P === void 0 ? null : P,
    ee = M === void 0 ? null : M,
    te = N === void 0 ? !1 : N,
    ie = O === void 0 ? "" : O,
    re = j === void 0 ? !1 : j,
    se = $ === void 0 ? null : $,
    oe = H === void 0 ? !1 : H;
  let le;
  e[0] !== W ? (le = W === void 0 ? [] : W, e[0] = W, e[1] = le) : le = e[1];
  const ce = le,
    [ae, de] = n8S("");
  let ue;
  e[2] !== ae ? (ue = ae.trim(), e[2] = ae, e[3] = ue) : ue = e[3];
  const pe = ue;
  let me;
  if (e[4] !== _ || e[5] !== n || e[6] !== pe) {
    e: {
      const ht = aFe(n ?? [], pe);
      if (_ === null || ht.some(Ne => Ne.id === _)) {
        me = ht;
        break e;
      }
      let xe;
      e[8] !== n ? (xe = n ?? [], e[8] = n, e[9] = xe) : xe = e[9];
      let lt;
      if (e[10] !== _ || e[11] !== xe) {
        let Ne;
        e[13] !== _ ? (Ne = tt => tt.id === _, e[13] = _, e[14] = Ne) : Ne = e[14], lt = xe.find(Ne), e[10] = _, e[11] = xe, e[12] = lt;
      } else lt = e[12];
      const He = lt;
      me = He === void 0 ? ht : [He, ...ht];
    }
    e[4] = _, e[5] = n, e[6] = pe, e[7] = me;
  } else me = e[7];
  const fe = me;
  let be;
  e[15] !== pe || e[16] !== o ? (be = aFe(o, pe), e[15] = pe, e[16] = o, e[17] = be) : be = e[17];
  const ge = be;
  let _e;
  if (e[18] !== pe || e[19] !== a) {
    let ht;
    e[21] !== pe ? (ht = xe => ({
      ...xe,
      entries: xe.entries.filter(lt => KRp([lt.displayName, lt.name], pe))
    }), e[21] = pe, e[22] = ht) : ht = e[22], _e = a.map(ht), e[18] = pe, e[19] = a, e[20] = _e;
  } else _e = e[20];
  const Ee = _e;
  let ye;
  if (e[23] !== pe || e[24] !== l) {
    let ht;
    e[26] !== pe ? (ht = xe => KRp([xe.input.name], pe), e[26] = pe, e[27] = ht) : ht = e[27], ye = l.filter(ht), e[23] = pe, e[24] = l, e[25] = ye;
  } else ye = e[25];
  const Te = ye;
  if (i) {
    let ht;
    return e[28] === Symbol.for("react.memo_cache_sentinel") ? (ht = TA("div", {
      className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-1miatn0 ui-1xpa7k ui-1gan7if ui-1uhho1l ui-19aaqeu",
      children: TA(fwt, {
        size: 20
      })
    }), e[28] = ht) : ht = e[28], ht;
  }
  if (!(n && n.length > 0 || c)) {
    let ht;
    return e[29] === Symbol.for("react.memo_cache_sentinel") ? (ht = uFe("div", {
      className: "ui-78zum5 ui-dt5ytf ui-6s0dn4 ui-l56j7k ui-1p5oq8j ui-8e5d8q ui-wxc41k ui-d3ty66 ui-2b8uid ui-4pepcl ui-cxb6k5 ui-h8yej3 ui-1jnr06f",
      children: [TA("span", {
        className: "ui-fc7y3v ui-1wd3ewq",
        children: "No plugins found"
      }), TA("span", {
        className: "ui-fc7y3v ui-19aaqeu",
        children: "Add plugins or import from GitHub to make them available for your team."
      })]
    }), e[29] = ht) : ht = e[29], ht;
  }
  let Ce;
  e[30] !== X || e[31] !== n ? (Ce = (n ?? []).find(ht => ht.id === X) ?? null, e[30] = X, e[31] = n, e[32] = Ce) : Ce = e[32];
  const De = Ce;
  let Re;
  e[33] !== fe.length || e[34] !== ge.length || e[35] !== Te.length || e[36] !== Ee ? (Re = fe.length > 0 || ge.length > 0 || Ee.some(o8S) || Te.length > 0, e[33] = fe.length, e[34] = ge.length, e[35] = Te.length, e[36] = Ee, e[37] = Re) : Re = e[37];
  const Me = Re;
  let Fe;
  e[38] === Symbol.for("react.memo_cache_sentinel") ? (Fe = yn(GNa), e[38] = Fe) : Fe = e[38];
  let we;
  e[39] === Symbol.for("react.memo_cache_sentinel") ? (we = TA(Fu.Icon, {
    name: "search",
    color: "secondary"
  }), e[39] = we) : we = e[39];
  let $e;
  e[40] === Symbol.for("react.memo_cache_sentinel") ? ($e = ht => de(ht.target.value), e[40] = $e) : $e = e[40];
  let Le;
  e[41] !== ae ? (Le = ht => {
    ht.key === "Escape" && ae !== "" && (ht.stopPropagation(), de(""));
  }, e[41] = ae, e[42] = Le) : Le = e[42];
  let qe;
  e[43] !== ae || e[44] !== Le ? (qe = TA(Fu.Input, {
    type: "text",
    "aria-label": "Search plugins",
    placeholder: "Search plugins",
    autoComplete: "off",
    spellCheck: !1,
    value: ae,
    onChange: $e,
    onKeyDown: Le
  }), e[43] = ae, e[44] = Le, e[45] = qe) : qe = e[45];
  let Ue;
  e[46] !== ae ? (Ue = ae !== "" && TA(Fu.IconButton, {
    icon: "x",
    "aria-label": "Clear search",
    onClick: () => de("")
  }), e[46] = ae, e[47] = Ue) : Ue = e[47];
  let Pe;
  e[48] !== qe || e[49] !== Ue ? (Pe = TA("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-1yrsyyn ui-cicffo ui-10b6aqq ui-1lqa7cf ui-so031l ui-1q0q8m5 ui-17fyfba",
    children: uFe(Fu, {
      size: "md",
      variant: "unfilled",
      children: [we, qe, Ue]
    })
  }), e[48] = qe, e[49] = Ue, e[50] = Pe) : Pe = e[50];
  let Oe;
  e[51] !== Me ? (Oe = !Me && uFe("div", {
    className: "ui-78zum5 ui-dt5ytf ui-6s0dn4 ui-l56j7k ui-1jnr06f ui-1p5oq8j ui-8e5d8q ui-wxc41k ui-d3ty66 ui-2b8uid",
    children: [TA("span", {
      className: "ui-11wthnw ui-1wd3ewq",
      children: "No matching plugins"
    }), TA("span", {
      className: "ui-11wthnw ui-19aaqeu",
      children: "Try a different search."
    })]
  }), e[51] = Me, e[52] = Oe) : Oe = e[52];
  let Je;
  if (e[53] !== k || e[54] !== _ || e[55] !== u || e[56] !== r || e[57] !== w || e[58] !== I || e[59] !== A || e[60] !== T || e[61] !== z || e[62] !== d || e[63] !== h || e[64] !== S || e[65] !== s || e[66] !== b || e[67] !== y || e[68] !== fe) {
    let ht;
    e[70] !== k || e[71] !== _ || e[72] !== u || e[73] !== r || e[74] !== w || e[75] !== I || e[76] !== A || e[77] !== T || e[78] !== z || e[79] !== d || e[80] !== h || e[81] !== S || e[82] !== s || e[83] !== b || e[84] !== y ? (ht = xe => {
      const lt = s.has(xe.id),
        Ne = _ === xe.id && b !== null ? TA(u8S, {
          schema: b,
          values: y,
          onChange: S,
          error: k,
          isSaving: w,
          onCancel: I,
          onSave: A
        }) : void 0;
      return TA(i8S, {
        children: TA(cFe, {
          className: lt ? "ui-ti2d7y" : void 0,
          leadingIcon: Z8(qWt(xe)),
          capabilities: xe.capabilities ?? [],
          label: xe.displayName || xe.name,
          description: Ayi[u(xe.id)],
          trailingItems: r || lt ? TA(c8S, {
            marked: lt,
            onToggle: () => h(xe.id)
          }) : TA(a8S, {
            plugin: xe,
            currentStatus: u(xe.id),
            onStatusChange: tt => d(xe.id, tt),
            onConfigure: () => T(xe),
            onEditMcpConfig: z !== void 0 && r8S(xe) ? () => z(xe) : void 0,
            onToggleRemoval: () => h(xe.id)
          }),
          fullWidthFooter: Ne
        })
      }, xe.id);
    }, e[70] = k, e[71] = _, e[72] = u, e[73] = r, e[74] = w, e[75] = I, e[76] = A, e[77] = T, e[78] = z, e[79] = d, e[80] = h, e[81] = S, e[82] = s, e[83] = b, e[84] = y, e[85] = ht) : ht = e[85], Je = fe.map(ht), e[53] = k, e[54] = _, e[55] = u, e[56] = r, e[57] = w, e[58] = I, e[59] = A, e[60] = T, e[61] = z, e[62] = d, e[63] = h, e[64] = S, e[65] = s, e[66] = b, e[67] = y, e[68] = fe, e[69] = Je;
  } else Je = e[69];
  let it;
  if (e[86] !== p || e[87] !== ge) {
    let ht;
    e[89] !== p ? (ht = xe => TA(cFe, {
      leadingIcon: Z8(qWt(xe)),
      capabilities: xe.capabilities ?? [],
      label: xe.displayName || xe.name,
      description: Ayi.available,
      trailingItems: TA(co, {
        icon: "trash",
        size: "md",
        iconSize: "base",
        variant: "ghost",
        tone: "danger",
        "aria-label": "Remove staged plugin",
        onClick: () => p(xe.id)
      })
    }, `staged-global-${xe.id}`), e[89] = p, e[90] = ht) : ht = e[90], it = ge.map(ht), e[86] = p, e[87] = ge, e[88] = it;
  } else it = e[88];
  let rt;
  if (e[91] !== f || e[92] !== Ee) {
    let ht;
    e[94] !== f ? (ht = (xe, lt) => xe.entries.map(He => TA(cFe, {
      leadingIcon: Z8(qWt(He)),
      label: He.displayName || He.name,
      description: Ayi.available,
      trailingItems: TA(co, {
        icon: "trash",
        size: "md",
        iconSize: "base",
        variant: "ghost",
        tone: "danger",
        "aria-label": "Remove staged plugin",
        onClick: () => f(lt, He.name)
      })
    }, `staged-parsed-${xe.result.marketplaceName}-${He.name}`)), e[94] = f, e[95] = ht) : ht = e[95], rt = Ee.flatMap(ht), e[91] = f, e[92] = Ee, e[93] = rt;
  } else rt = e[93];
  let Ke;
  if (e[96] !== g || e[97] !== Te) {
    let ht;
    e[99] !== g ? (ht = xe => TA(cFe, {
      leadingIcon: Z8(qWt({
        name: xe.input.name
      })),
      label: xe.input.name,
      description: xe.input.type === "STDIO" ? `MCP \xB7 ${xe.input.command}` : `MCP \xB7 ${xe.input.url}`,
      trailingItems: TA(co, {
        icon: "trash",
        size: "md",
        iconSize: "base",
        variant: "ghost",
        tone: "danger",
        "aria-label": "Remove staged MCP server",
        onClick: () => g(xe.id)
      })
    }, `staged-mcp-${xe.id}`), e[99] = g, e[100] = ht) : ht = e[100], Ke = Te.map(ht), e[96] = g, e[97] = Te, e[98] = Ke;
  } else Ke = e[98];
  let nt;
  e[101] !== Je || e[102] !== it || e[103] !== rt || e[104] !== Ke ? (nt = uFe(Uf, {
    maxHeight: "25vh",
    viewportClassName: "hide-scrollbar",
    children: [Je, it, rt, Ke]
  }), e[101] = Je, e[102] = it, e[103] = rt, e[104] = Ke, e[105] = nt) : nt = e[105];
  let ze;
  e[106] !== De || e[107] !== re || e[108] !== te || e[109] !== oe || e[110] !== se || e[111] !== ce || e[112] !== ie || e[113] !== ee || e[114] !== K || e[115] !== U || e[116] !== Y || e[117] !== G || e[118] !== Q ? (ze = De !== null && K !== void 0 && TA(F7S, {
    title: `Edit MCP Server \xB7 ${De.displayName || De.name}`,
    initialValue: ee,
    existingNames: ce,
    isLoading: re,
    isSaving: oe,
    errorMessage: se,
    jsonValue: !te && ie !== "" ? ie : null,
    onJsonChange: U,
    onSaveJson: Y,
    onSave: ht => G?.(ht),
    onCancel: K,
    renderMcpServerForm: Q
  }), e[106] = De, e[107] = re, e[108] = te, e[109] = oe, e[110] = se, e[111] = ce, e[112] = ie, e[113] = ee, e[114] = K, e[115] = U, e[116] = Y, e[117] = G, e[118] = Q, e[119] = ze) : ze = e[119];
  let ct;
  return e[120] !== Pe || e[121] !== Oe || e[122] !== nt || e[123] !== ze ? (ct = uFe("div", {
    ...Fe,
    children: [Pe, Oe, nt, ze]
  }), e[120] = Pe, e[121] = Oe, e[122] = nt, e[123] = ze, e[124] = ct) : ct = e[124], ct;
}
function o8S(t) {
  return t.entries.length > 0;
}