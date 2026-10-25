function nEC(t) {
  const e = JTC(57),
    {
      configName: n,
      onClearSearch: i,
      onClose: r
    } = t,
    s = Qe(Pr),
    o = Qe(el),
    a = Qe(eb),
    l = Qe(fre),
    c = Qe(Sb);
  let u;
  e[0] !== n || e[1] !== s ? (u = oe => s.onDidChangeGates(le => {
    (le.changedConfigs === void 0 || le.changedConfigs.has(n)) && oe();
  }), e[0] = n, e[1] = s, e[2] = u) : u = e[2];
  const d = u;
  let h;
  e[3] !== n || e[4] !== s ? (h = () => tEC(s, n), e[3] = n, e[4] = s, e[5] = h) : h = e[5];
  const f = Lp(d, h);
  let g;
  e[6] !== f ? (g = JSON.parse(f), e[6] = f, e[7] = g) : g = e[7];
  const _ = g,
    b = _.rawOverride.kind === "present";
  let y;
  e[8] !== _.effectiveValue ? (y = JSON.stringify(_.effectiveValue, null, 2), e[8] = _.effectiveValue, e[9] = y) : y = e[9];
  const S = y,
    k = _.rawOverride.kind === "present" ? _.rawOverride.value : _.effectiveValue;
  let w;
  e[10] !== k ? (w = JSON.stringify(k), e[10] = k, e[11] = w) : w = e[11];
  const T = w;
  let I;
  e[12] !== k ? (I = rs_(k), e[12] = k, e[13] = I) : I = e[13];
  const A = I;
  let P;
  e[14] !== _.configName || e[15] !== r || e[16] !== a ? (P = () => {
    xgc(a, `dynamic_configs/${_.configName}`), r();
  }, e[14] = _.configName, e[15] = r, e[16] = a, e[17] = P) : P = e[17];
  const M = P;
  let N;
  e[18] !== c ? (N = oe => {
    c.writeText(oe);
  }, e[18] = c, e[19] = N) : N = e[19];
  const O = N;
  let U;
  e[20] !== _.configName || e[21] !== T || e[22] !== s || e[23] !== o || e[24] !== i || e[25] !== l ? (U = async () => {
    const oe = await l.input({
      title: `Override: ${_.configName}`,
      placeHolder: "Paste JSON value",
      prompt: `Current: ${T}`,
      value: T
    });
    if (oe !== void 0) try {
      const le = JSON.parse(oe);
      s.setDynamicConfigOverride(_.configName, le), i(), o.info(`Dynamic config "${_.configName}" override applied`);
    } catch {
      o.error("Invalid JSON. Override not applied.");
    }
  }, e[20] = _.configName, e[21] = T, e[22] = s, e[23] = o, e[24] = i, e[25] = l, e[26] = U) : U = e[26];
  const j = U;
  let $;
  e[27] !== _.configName || e[28] !== s || e[29] !== o || e[30] !== i ? ($ = () => {
    s.clearDynamicConfigOverride(_.configName), i(), o.info(`Override for "${_.configName}" has been removed`);
  }, e[27] = _.configName, e[28] = s, e[29] = o, e[30] = i, e[31] = $) : $ = e[31];
  const H = $;
  let W;
  e[32] === Symbol.for("react.memo_cache_sentinel") ? (W = Vdt(Pce, {}), e[32] = W) : W = e[32];
  let z;
  e[33] !== H || e[34] !== b ? (z = b ? Vdt(Rp.Section, {
    heading: "Override",
    children: Vdt(Q5s, {
      onSelect: H
    })
  }) : null, e[33] = H, e[34] = b, e[35] = z) : z = e[35];
  let K, G;
  e[36] === Symbol.for("react.memo_cache_sentinel") ? (K = ["edit", "set", "override", "json"], G = Vdt($t, {
    name: "edit"
  }), e[36] = K, e[37] = G) : (K = e[36], G = e[37]);
  let Y;
  e[38] !== A ? (Y = Vdt(ns_, {
    label: "Edit JSON\u2026",
    preview: A
  }), e[38] = A, e[39] = Y) : Y = e[39];
  let Q;
  e[40] !== j || e[41] !== Y ? (Q = Vdt(Rp.Item, {
    keywords: K,
    leading: G,
    onSelect: j,
    value: "edit-override",
    children: Y
  }), e[40] = j, e[41] = Y, e[42] = Q) : Q = e[42];
  let X, ee;
  e[43] === Symbol.for("react.memo_cache_sentinel") ? (X = ["copy", "effective", "json", "value"], ee = Vdt($t, {
    name: "copy"
  }), e[43] = X, e[44] = ee) : (X = e[43], ee = e[44]);
  let te;
  e[45] !== S || e[46] !== O ? (te = Vdt(Rp.Item, {
    keywords: X,
    leading: ee,
    onSelect: () => O(S),
    value: "copy-json",
    children: "Copy JSON"
  }), e[45] = S, e[46] = O, e[47] = te) : te = e[47];
  let ie;
  e[48] !== M ? (ie = Vdt(Agc, {
    onSelect: M
  }), e[48] = M, e[49] = ie) : ie = e[49];
  let re;
  e[50] !== Q || e[51] !== te || e[52] !== ie ? (re = as_(Rp.Section, {
    heading: "Actions",
    children: [Q, te, ie]
  }), e[50] = Q, e[51] = te, e[52] = ie, e[53] = re) : re = e[53];
  let se;
  return e[54] !== z || e[55] !== re ? (se = as_(eEC, {
    children: [W, z, re]
  }), e[54] = z, e[55] = re, e[56] = se) : se = e[56], se;
}
var iEC = L({
  "dynamic-config-actions-view.react.js"() {
    "use strict";

    E(), jYe(), Rt(), bs(), Yn(), w_(), S1(), xc(), Bb(), i4n(), Z5s(), t3e();
  }
});
import { c as ls_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as g7e, jsxs as Mgc, Fragment as rEC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function sEC(t, e = 200) {
  return t.length <= e ? t : `${t.slice(0, e)}...`;
}
function oEC(t) {
  const e = t.getDynamicConfigOverrides(),
    n = lfn.map(i => {
      const r = t.getDynamicConfig(i, {
          disableExposureLog: !0
        }),
        s = e.has(i) ? {
          kind: "present",
          value: e.get(i)
        } : {
          kind: "absent"
        },
        o = r,
        a = JSON.stringify(o) ?? String(o);
      return {
        experimentService: t,
        configName: i,
        rawOverride: s,
        effectiveValue: o,
        currentValuePreview: sEC(a)
      };
    });
  return n.sort((i, r) => {
    const s = i.rawOverride.kind === "present",
      o = r.rawOverride.kind === "present";
    return s === o ? i.configName.localeCompare(r.configName) : s ? -1 : 1;
  }), n;
}
function aEC(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n += 1) if (t[n]?.experimentService !== e[n]?.experimentService) return !1;
  return bW(t, e);
}
function lEC(t) {
  const e = ls_(5);
  let n;
  e[0] !== t ? (n = a => t.onDidChangeGates(l => {
    (l.changedConfigs === void 0 || l.changedConfigs.size > 0) && a();
  }), e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== t ? (r = () => oEC(t), e[2] = t, e[3] = r) : r = e[3];
  const s = r;
  let o;
  return e[4] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    isEqual: aEC
  }, e[4] = o) : o = e[4], Lp(i, s, o);
}
function cEC(t) {
  const e = ls_(45),
    {
      onSelectConfig: n,
      searchValue: i
    } = t,
    r = Qe(Pr),
    s = Qe(AO),
    o = Qe(el),
    a = Qe(iu),
    l = lEC(r);
  let c;
  e[0] !== l || e[1] !== i ? (c = wgc(l, i, hEC, dEC), e[0] = l, e[1] = i, e[2] = c) : c = e[2];
  const u = c;
  let d;
  e[3] !== l ? (d = l.filter(uEC), e[3] = l, e[4] = d) : d = e[4];
  const h = d.length;
  let p;
  e[5] !== n ? (p = W => () => n(W), e[5] = n, e[6] = p) : p = e[6];
  const f = p;
  let g;
  e[7] !== s || e[8] !== o ? (g = () => {
    Tgc(s, o);
  }, e[7] = s, e[8] = o, e[9] = g) : g = e[9];
  const _ = g;
  let b;
  e[10] !== r || e[11] !== o || e[12] !== h ? (b = () => {
    for (const W of lfn) r.hasDynamicConfigOverride(W) && r.clearDynamicConfigOverride(W);
    o.info(`All ${h} dynamic config overrides have been cleared.`);
  }, e[10] = r, e[11] = o, e[12] = h, e[13] = b) : b = e[13];
  const y = b;
  let S;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (S = g7e(Pce, {}), e[14] = S) : S = e[14];
  let k;
  if (e[15] !== u || e[16] !== f) {
    let W;
    e[18] !== f ? (W = z => {
      const K = z.rawOverride.kind === "present",
        G = X5s(z.effectiveValue, z.currentValuePreview);
      return g7e(Rp.Item, {
        "aria-describedby": IPt,
        keywords: [z.configName, K ? "override" : "", "dynamic", "config", G.kind === "toggle" ? G.enabled ? "enabled" : "disabled" : ""],
        leading: g7e($t, {
          name: "settings"
        }),
        onSelect: f(z.configName),
        value: z.configName,
        children: g7e(Cgc, {
          name: z.configName,
          status: {
            kind: "config",
            overridden: K,
            value: G
          }
        })
      }, z.configName);
    }, e[18] = f, e[19] = W) : W = e[19], k = u.map(W), e[15] = u, e[16] = f, e[17] = k;
  } else k = e[17];
  let w;
  e[20] !== k ? (w = g7e(Rp.Section, {
    heading: "Dynamic Configs",
    children: k
  }), e[20] = k, e[21] = w) : w = e[21];
  let T;
  e[22] !== _ ? (T = g7e(Egc, {
    onSelect: _
  }), e[22] = _, e[23] = T) : T = e[23];
  let I;
  e[24] !== y || e[25] !== h ? (I = h > 0 && g7e(Igc, {
    count: h,
    onSelect: y
  }), e[24] = y, e[25] = h, e[26] = I) : I = e[26];
  let A;
  e[27] !== I || e[28] !== T ? (A = Mgc(Rp.Section, {
    heading: "Actions",
    children: [T, I]
  }), e[27] = I, e[28] = T, e[29] = A) : A = e[29];
  let P, M;
  e[30] === Symbol.for("react.memo_cache_sentinel") ? (P = ["reset", "ad", "views", "seen", "clear"], M = g7e($t, {
    name: "discard"
  }), e[30] = P, e[31] = M) : (P = e[30], M = e[31]);
  let N;
  e[32] !== a ? (N = g7e(Rp.Item, {
    keywords: P,
    leading: M,
    onSelect: () => {
      a.executeCommand("cursor.resetInAppAdViews");
    },
    value: "reset-ad-views",
    children: "Reset In-App Ad Views"
  }), e[32] = a, e[33] = N) : N = e[33];
  let O, U;
  e[34] === Symbol.for("react.memo_cache_sentinel") ? (O = ["preview", "ad", "fullscreen", "modal"], U = g7e($t, {
    name: "eye"
  }), e[34] = O, e[35] = U) : (O = e[34], U = e[35]);
  let j;
  e[36] !== a ? (j = g7e(Rp.Item, {
    keywords: O,
    leading: U,
    onSelect: () => {
      a.executeCommand("cursor.previewFullScreenInAppAd");
    },
    value: "preview-ad",
    children: "Preview Full-Screen In-App Ad"
  }), e[36] = a, e[37] = j) : j = e[37];
  let $;
  e[38] !== N || e[39] !== j ? ($ = Mgc(Rp.Section, {
    heading: "In-App Ads",
    children: [N, j]
  }), e[38] = N, e[39] = j, e[40] = $) : $ = e[40];
  let H;
  return e[41] !== A || e[42] !== $ || e[43] !== w ? (H = Mgc(rEC, {
    children: [S, w, A, $]
  }), e[41] = A, e[42] = $, e[43] = w, e[44] = H) : H = e[44], H;
}
function uEC(t) {
  return t.rawOverride.kind === "present";
}
function dEC(t) {
  const e = X5s(t.effectiveValue, t.currentValuePreview);
  return ["dynamic", "config", t.rawOverride.kind === "present" ? "override" : "", e.kind === "toggle" ? e.enabled ? "enabled" : "disabled" : ""];
}
function hEC(t) {
  return t.configName;
}
var pEC = L({
  "dynamic-configs-view.react.js"() {
    "use strict";

    E(), Rt(), x8(), Hse(), CF(), bs(), Yn(), w_(), Dp(), xc(), t4n(), i4n(), kgc(), t3e();
  }
});
import { c as mEC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as wEe, jsxs as Dgc, Fragment as fEC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function gEC(t, e) {
  if (t === e) return !0;
  if (t.size !== e.size) return !1;
  for (const [n, i] of t) if (!e.has(n) || !bW(i, e.get(n))) return !1;
  return !0;
}
function vEC(t, e) {
  return t.experimentService === e.experimentService && t.experimentName === e.experimentName && bW(t.effectiveParams, e.effectiveParams) && bW(t.liveParams, e.liveParams) && gEC(t.experimentOverrides, e.experimentOverrides);
}
function _EC(t) {
  const e = mEC(88),
    {
      experimentName: n,
      onClearSearch: i,
      onClose: r
    } = t,
    s = Qe(Pr),
    o = Qe(el),
    a = Qe(eb),
    l = Qe(fre),
    c = Qe(Sb);
  let u;
  if (e[0] !== n || e[1] !== s.onDidChangeGates) {
    let be;
    e[3] !== n ? (be = ge => ge.changedExperiments === void 0 || ge.changedExperiments.has(n), e[3] = n, e[4] = be) : be = e[4], u = sn.filter(s.onDidChangeGates, be), e[0] = n, e[1] = s.onDidChangeGates, e[2] = u;
  } else u = e[2];
  const d = u;
  let h;
  e[5] !== n || e[6] !== s ? (h = () => {
    const be = s.getExperiment(n, {
        disableExposureLog: !0,
        doNotUseIgnoreLocalOverridesExceptForDeveloperOverrideUi: !0
      }),
      ge = s.getExperimentOverrides(),
      _e = ge.get(n);
    return {
      experimentService: s,
      experimentName: n,
      liveParams: be,
      effectiveParams: ge.has(n) ? _e ?? be : be,
      experimentOverrides: ge
    };
  }, e[5] = n, e[6] = s, e[7] = h) : h = e[7];
  const p = h;
  let f;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    isEqual: vEC
  }, e[8] = f) : f = e[8];
  const g = Lp(d, p, f),
    {
      experimentService: _,
      experimentName: b,
      effectiveParams: y,
      liveParams: S,
      experimentOverrides: k
    } = g;
  let w;
  e[9] !== k || e[10] !== b ? (w = k.has(b), e[9] = k, e[10] = b, e[11] = w) : w = e[11];
  const T = w;
  let I;
  e[12] !== b ? (I = Uxv(b), e[12] = b, e[13] = I) : I = e[13];
  const A = I;
  let P;
  e[14] !== A ? (P = YTC(A), e[14] = A, e[15] = P) : P = e[15];
  const M = P;
  let N;
  e[16] !== y ? (N = JSON.stringify(y, null, 2), e[16] = y, e[17] = N) : N = e[17];
  const O = N;
  let U;
  e[18] !== y ? (U = rs_(y), e[18] = y, e[19] = U) : U = e[19];
  const j = U;
  let $;
  e[20] !== r || e[21] !== a || e[22] !== b ? ($ = () => {
    xgc(a, `experiments/${b}`), r();
  }, e[20] = r, e[21] = a, e[22] = b, e[23] = $) : $ = e[23];
  const H = $;
  let W;
  e[24] !== c ? (W = be => {
    c.writeText(be);
  }, e[24] = c, e[25] = W) : W = e[25];
  const z = W;
  let K;
  e[26] !== O || e[27] !== o || e[28] !== i || e[29] !== l || e[30] !== b || e[31] !== _ ? (K = async () => {
    const be = await l.input({
      title: `Override: ${b}`,
      placeHolder: "Paste JSON parameters",
      prompt: "Enter experiment parameters as JSON",
      value: O,
      validateInput: bEC
    });
    if (be !== void 0) try {
      const ge = JSON.parse(be);
      _.setExperimentOverride(b, ge), i(), o.info(`Experiment "${b}" override applied`);
    } catch {
      o.error("Invalid JSON. Override not applied.");
    }
  }, e[26] = O, e[27] = o, e[28] = i, e[29] = l, e[30] = b, e[31] = _, e[32] = K) : K = e[32];
  const G = K;
  let Y;
  e[33] !== o || e[34] !== i || e[35] !== b || e[36] !== _ ? (Y = () => {
    _.clearExperimentOverride(b), i(), o.info(`Override for "${b}" has been removed`);
  }, e[33] = o, e[34] = i, e[35] = b, e[36] = _, e[37] = Y) : Y = e[37];
  const Q = Y;
  let X;
  e[38] !== y || e[39] !== o || e[40] !== i || e[41] !== b || e[42] !== _ ? (X = (be, ge) => {
    const _e = {
      ...y,
      [be]: ge
    };
    _.setExperimentOverride(b, _e), i(), o.info(`Experiment "${b}" override set: ${be}=${String(ge)}`);
  }, e[38] = y, e[39] = o, e[40] = i, e[41] = b, e[42] = _, e[43] = X) : X = e[43];
  const ee = X;
  let te;
  e[44] === Symbol.for("react.memo_cache_sentinel") ? (te = wEe(Pce, {}), e[44] = te) : te = e[44];
  let ie;
  if (e[45] !== M || e[46] !== y || e[47] !== A || e[48] !== Q || e[49] !== ee || e[50] !== T || e[51] !== S || e[52] !== b) {
    let be;
    e[54] !== M || e[55] !== y || e[56] !== Q || e[57] !== ee || e[58] !== T || e[59] !== S || e[60] !== b ? (be = ge => {
      const _e = otc(b, ge);
      if (_e === void 0) return null;
      const Ee = y[ge],
        ye = S[ge],
        Te = is_(ge),
        Ce = XTC(_e),
        De = Ee !== void 0 && !Ce.some(Me => Object.is(Me, Ee)) ? [...Ce, Ee] : Ce,
        Re = ye !== void 0 && !De.some(Me => Object.is(Me, ye)) ? [...De, ye] : De;
      return Dgc(Rp.Section, {
        heading: Te,
        children: [Re.map(Me => {
          const Fe = Me === Ee,
            we = Object.is(Me, ye),
            $e = QTC(Me),
            Le = ZTC(ge, Me);
          return wEe(Rp.Item, {
            keywords: [ge, Te, String(Me), $e, "enum", "override", "option", ...(we ? ["default"] : [])],
            leading: wEe($t, {
              name: KTC(Me)
            }),
            onSelect: () => ee(ge, Me),
            value: Le,
            children: wEe(Rgc, {
              detail: we ? "Default" : void 0,
              effective: Fe,
              label: $e
            })
          }, Le);
        }), T && ge === M ? wEe(Q5s, {
          onSelect: Q
        }) : null]
      }, ge);
    }, e[54] = M, e[55] = y, e[56] = Q, e[57] = ee, e[58] = T, e[59] = S, e[60] = b, e[61] = be) : be = e[61], ie = A.map(be), e[45] = M, e[46] = y, e[47] = A, e[48] = Q, e[49] = ee, e[50] = T, e[51] = S, e[52] = b, e[53] = ie;
  } else ie = e[53];
  let re;
  e[62] !== M || e[63] !== Q || e[64] !== T ? (re = T && M === void 0 ? wEe(Rp.Section, {
    heading: "Override",
    children: wEe(Q5s, {
      onSelect: Q
    })
  }) : null, e[62] = M, e[63] = Q, e[64] = T, e[65] = re) : re = e[65];
  let se, oe;
  e[66] === Symbol.for("react.memo_cache_sentinel") ? (se = ["edit", "set", "override", "json", "parameters"], oe = wEe($t, {
    name: "edit"
  }), e[66] = se, e[67] = oe) : (se = e[66], oe = e[67]);
  let le;
  e[68] !== j ? (le = wEe(ns_, {
    label: "Edit JSON\u2026",
    preview: j
  }), e[68] = j, e[69] = le) : le = e[69];
  let ce;
  e[70] !== G || e[71] !== le ? (ce = wEe(Rp.Item, {
    keywords: se,
    leading: oe,
    onSelect: G,
    value: "edit-json",
    children: le
  }), e[70] = G, e[71] = le, e[72] = ce) : ce = e[72];
  let ae, de;
  e[73] === Symbol.for("react.memo_cache_sentinel") ? (ae = ["copy", "effective", "json", "parameters"], de = wEe($t, {
    name: "copy"
  }), e[73] = ae, e[74] = de) : (ae = e[73], de = e[74]);
  let ue;
  e[75] !== O || e[76] !== z ? (ue = wEe(Rp.Item, {
    keywords: ae,
    leading: de,
    onSelect: () => z(O),
    value: "copy-json",
    children: "Copy JSON"
  }), e[75] = O, e[76] = z, e[77] = ue) : ue = e[77];
  let pe;
  e[78] !== H ? (pe = wEe(Agc, {
    onSelect: H
  }), e[78] = H, e[79] = pe) : pe = e[79];
  let me;
  e[80] !== ce || e[81] !== ue || e[82] !== pe ? (me = Dgc(Rp.Section, {
    heading: "Actions",
    children: [ce, ue, pe]
  }), e[80] = ce, e[81] = ue, e[82] = pe, e[83] = me) : me = e[83];
  let fe;
  return e[84] !== ie || e[85] !== re || e[86] !== me ? (fe = Dgc(fEC, {
    children: [te, ie, re, me]
  }), e[84] = ie, e[85] = re, e[86] = me, e[87] = fe) : fe = e[87], fe;
}
async function bEC(t) {
  try {
    JSON.parse(t);
    return;
  } catch (e) {
    const n = e;
    return `Invalid JSON: ${n instanceof Error ? n.message : String(n)}`;
  }
}
var yEC = L({
  "experiment-actions-view.react.js"() {
    "use strict";

    E(), jYe(), Rt(), x8(), qt(), $xv(), bs(), Yn(), w_(), S1(), xc(), Bb(), i4n(), Z5s(), t3e();
  }
});
import { c as SEC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Rtn, jsxs as cs_, Fragment as kEC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function wEC(t, e = 200) {
  return t.length <= e ? t : `${t.slice(0, e)}...`;
}
function CEC(t) {
  const e = t.getExperimentOverrides(),
    n = afn.map(i => {
      const r = t.getExperiment(i, {
          disableExposureLog: !0
        }),
        s = e.has(i),
        o = e.get(i),
        a = s && o !== void 0 ? o : r,
        l = JSON.stringify(a) ?? String(a),
        c = {
          experiment: i,
          effectiveValue: a,
          currentValuePreview: wEC(l)
        };
      return s ? {
        ...c,
        hasOverride: !0,
        rawOverride: o
      } : {
        ...c,
        hasOverride: !1,
        rawOverride: void 0
      };
    });
  return n.sort((i, r) => i.hasOverride === r.hasOverride ? i.experiment.localeCompare(r.experiment) : i.hasOverride ? -1 : 1), n;
}
function TEC(t, e) {
  return bW(t, e);
}
function EEC(t) {
  const e = SEC(38),
    {
      onSelectExperiment: n,
      searchValue: i
    } = t,
    r = Qe(Pr),
    s = Qe(AO),
    o = Qe(el);
  let a;
  e[0] !== r.onDidChangeGates ? (a = sn.filter(r.onDidChangeGates, REC), e[0] = r.onDidChangeGates, e[1] = a) : a = e[1];
  const l = a;
  let c;
  e[2] !== r ? (c = () => CEC(r), e[2] = r, e[3] = c) : c = e[3];
  const u = c;
  let d;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (d = {
    isEqual: TEC
  }, e[4] = d) : d = e[4];
  const h = Lp(l, u, d);
  let p;
  e[5] !== h || e[6] !== i ? (p = wgc(h, i, AEC, xEC), e[5] = h, e[6] = i, e[7] = p) : p = e[7];
  const f = p;
  let g;
  e[8] !== h ? (g = h.filter(IEC), e[8] = h, e[9] = g) : g = e[9];
  const _ = g.length;
  let b;
  e[10] !== n ? (b = j => () => n(j), e[10] = n, e[11] = b) : b = e[11];
  const y = b;
  let S;
  e[12] !== s || e[13] !== o ? (S = () => {
    Tgc(s, o);
  }, e[12] = s, e[13] = o, e[14] = S) : S = e[14];
  const k = S;
  let w;
  e[15] !== r || e[16] !== o || e[17] !== _ ? (w = () => {
    const j = r.getExperimentOverrides();
    for (const $ of j.keys()) r.clearExperimentOverride($);
    o.info(`All ${_} experiment overrides have been cleared.`);
  }, e[15] = r, e[16] = o, e[17] = _, e[18] = w) : w = e[18];
  const T = w;
  let I;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (I = Rtn(Pce, {}), e[19] = I) : I = e[19];
  let A;
  if (e[20] !== f || e[21] !== y) {
    let j;
    e[23] !== y ? (j = $ => {
      const H = X5s($.effectiveValue, $.currentValuePreview);
      return Rtn(Rp.Item, {
        "aria-describedby": IPt,
        keywords: [$.experiment, $.hasOverride ? "override" : "", "experiment", H.kind === "toggle" ? H.enabled ? "enabled" : "disabled" : ""],
        leading: Rtn($t, {
          name: "settings"
        }),
        onSelect: y($.experiment),
        value: $.experiment,
        children: Rtn(Cgc, {
          name: $.experiment,
          status: {
            kind: "config",
            overridden: $.hasOverride,
            value: H
          }
        })
      }, $.experiment);
    }, e[23] = y, e[24] = j) : j = e[24], A = f.map(j), e[20] = f, e[21] = y, e[22] = A;
  } else A = e[22];
  let P;
  e[25] !== A ? (P = Rtn(Rp.Section, {
    heading: "Experiments",
    children: A
  }), e[25] = A, e[26] = P) : P = e[26];
  let M;
  e[27] !== k ? (M = Rtn(Egc, {
    onSelect: k
  }), e[27] = k, e[28] = M) : M = e[28];
  let N;
  e[29] !== T || e[30] !== _ ? (N = _ > 0 && Rtn(Igc, {
    count: _,
    onSelect: T
  }), e[29] = T, e[30] = _, e[31] = N) : N = e[31];
  let O;
  e[32] !== M || e[33] !== N ? (O = cs_(Rp.Section, {
    heading: "Actions",
    children: [M, N]
  }), e[32] = M, e[33] = N, e[34] = O) : O = e[34];
  let U;
  return e[35] !== P || e[36] !== O ? (U = cs_(kEC, {
    children: [I, P, O]
  }), e[35] = P, e[36] = O, e[37] = U) : U = e[37], U;
}
function IEC(t) {
  return t.hasOverride;
}
function xEC(t) {
  const e = X5s(t.effectiveValue, t.currentValuePreview);
  return ["experiment", t.hasOverride ? "override" : "", e.kind === "toggle" ? e.enabled ? "enabled" : "disabled" : ""];
}
function AEC(t) {
  return t.experiment;
}
function REC(t) {
  const e = t.changedExperiments;
  return e === void 0 || afn.some(n => e.has(n));
}
var PEC = L({
  "experiments-view.react.js"() {
    "use strict";

    E(), Rt(), x8(), qt(), Hse(), CF(), bs(), Yn(), w_(), xc(), t4n(), i4n(), kgc(), t3e();
  }
});
import { c as Ngc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as n3e, jsxs as us_, Fragment as MEC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function DEC(t, e) {
  const n = t.rawOverride.kind === "present",
    i = e.rawOverride.kind === "present";
  return n !== i ? n ? -1 : 1 : t.flag.localeCompare(e.flag);
}
function NEC(t, e) {
  return t.kind !== e.kind ? !1 : t.kind === "absent" ? !0 : e.kind === "present" && t.value === e.value;
}
function LEC(t, e) {
  if (t === e) return !0;
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n += 1) {
    const i = t[n],
      r = e[n];
    if (i.flag !== r.flag || i.currentValue !== r.currentValue || i.defaultValue !== r.defaultValue || !NEC(i.rawOverride, r.rawOverride)) return !1;
  }
  return !0;
}
function OEC(t) {
  const e = Rbt.map(i => ({
      flag: i,
      currentValue: t.checkFeatureGate(i, {
        disableExposureLog: !0
      }),
      defaultValue: EAe[i].default
    })),
    n = t.getFeatureFlagOverrides();
  return e.map(({
    flag: i,
    currentValue: r,
    defaultValue: s
  }) => {
    const o = n.get(i);
    return {
      flag: i,
      currentValue: r,
      defaultValue: s,
      rawOverride: o === void 0 ? {
        kind: "absent"
      } : {
        kind: "present",
        value: o
      }
    };
  }).sort(DEC);
}
function FEC(t) {
  const e = Ngc(3);
  let n;
  e[0] !== t ? (n = () => OEC(t), e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  return e[2] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    isEqual: LEC
  }, e[2] = r) : r = e[2], Lp(t.onDidChangeGates, i, r);
}
function BEC(t) {
  const e = Ngc(2),
    {
      enabled: n
    } = t;
  if (!n) {
    let r;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = n3e($rt, {
      variant: "done-seen"
    }), e[0] = r) : r = e[0], r;
  }
  let i;
  return e[1] === Symbol.for("react.memo_cache_sentinel") ? (i = n3e("span", {
    "aria-hidden": !0,
    className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-ek66a6 glass-1q5geii",
    children: n3e("span", {
      className: "glass-19j8p08 glass-1feg4er glass-c8ce4q glass-j5toj7 glass-16ti9za glass-11hym3f glass-15xcjd2"
    })
  }), e[1] = i) : i = e[1], i;
}
function UEC(t) {
  const e = Ngc(41),
    {
      onSelectFlag: n,
      searchValue: i
    } = t,
    r = Qe(Pr),
    s = Qe(AO),
    o = Qe(el),
    a = FEC(r);
  let l;
  e[0] !== a || e[1] !== i ? (l = wgc(a, i, HEC, $EC), e[0] = a, e[1] = i, e[2] = l) : l = e[2];
  const c = l;
  let u;
  e[3] !== a ? (u = a.filter(jEC), e[3] = a, e[4] = u) : u = e[4];
  const d = u.length;
  let h;
  e[5] !== n ? (h = j => () => n(j), e[5] = n, e[6] = h) : h = e[6];
  const p = h;
  let f;
  e[7] !== s || e[8] !== o ? (f = () => {
    Tgc(s, o);
  }, e[7] = s, e[8] = o, e[9] = f) : f = e[9];
  const g = f;
  let _;
  e[10] !== r || e[11] !== o ? (_ = () => {
    for (const j of Rbt) {
      const $ = EAe[j].default;
      r.setFeatureFlagOverride(j, $);
    }
    o.info(`Applied bundled values to ${Rbt.length} feature flags.`);
  }, e[10] = r, e[11] = o, e[12] = _) : _ = e[12];
  const b = _;
  let y;
  e[13] !== r || e[14] !== o || e[15] !== d ? (y = () => {
    r.clearAllFeatureFlagOverrides(), o.info(`All ${d} feature flag overrides have been cleared.`);
  }, e[13] = r, e[14] = o, e[15] = d, e[16] = y) : y = e[16];
  const S = y;
  let k;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (k = n3e(Pce, {}), e[17] = k) : k = e[17];
  let w;
  if (e[18] !== c || e[19] !== p) {
    let j;
    e[21] !== p ? (j = $ => {
      const H = $.rawOverride.kind === "present" ? $.rawOverride.value : $.currentValue;
      return n3e(Rp.Item, {
        "aria-describedby": IPt,
        keywords: [$.flag, $.rawOverride.kind === "present" ? "override" : "", H ? "enabled" : "disabled"],
        leading: n3e(BEC, {
          enabled: H
        }),
        onSelect: p($.flag),
        value: $.flag,
        children: n3e(Cgc, {
          name: $.flag,
          status: {
            kind: "flag",
            overridden: $.rawOverride.kind === "present",
            enabled: H
          }
        })
      }, $.flag);
    }, e[21] = p, e[22] = j) : j = e[22], w = c.map(j), e[18] = c, e[19] = p, e[20] = w;
  } else w = e[20];
  let T;
  e[23] !== w ? (T = n3e(Rp.Section, {
    heading: "Feature Flags",
    children: w
  }), e[23] = w, e[24] = T) : T = e[24];
  let I;
  e[25] !== g ? (I = n3e(Egc, {
    onSelect: g
  }), e[25] = g, e[26] = I) : I = e[26];
  let A, P;
  e[27] === Symbol.for("react.memo_cache_sentinel") ? (A = ["bundled", "default", "reset", "all"], P = n3e($t, {
    name: "refresh"
  }), e[27] = A, e[28] = P) : (A = e[27], P = e[28]);
  let M;
  e[29] !== b ? (M = n3e(Rp.Item, {
    keywords: A,
    leading: P,
    onSelect: b,
    value: "set-all-bundled",
    children: "Set All Flags to Bundled Values"
  }), e[29] = b, e[30] = M) : M = e[30];
  let N;
  e[31] !== S || e[32] !== d ? (N = d > 0 && n3e(Igc, {
    count: d,
    onSelect: S
  }), e[31] = S, e[32] = d, e[33] = N) : N = e[33];
  let O;
  e[34] !== I || e[35] !== M || e[36] !== N ? (O = us_(Rp.Section, {
    heading: "Actions",
    children: [I, M, N]
  }), e[34] = I, e[35] = M, e[36] = N, e[37] = O) : O = e[37];
  let U;
  return e[38] !== O || e[39] !== T ? (U = us_(MEC, {
    children: [k, T, O]
  }), e[38] = O, e[39] = T, e[40] = U) : U = e[40], U;
}
function jEC(t) {
  return t.rawOverride.kind === "present";
}
function $EC(t) {
  const e = t.rawOverride.kind === "present" ? t.rawOverride.value : t.currentValue;
  return ["feature", "flag", t.rawOverride.kind === "present" ? "override" : "", e ? "enabled" : "disabled"];
}
function HEC(t) {
  return t.flag;
}
var WEC = L({
  "feature-flags-view.react.js"() {
    "use strict";

    E(), Rt(), Hse(), CF(), bs(), Yn(), w_(), xc(), t4n(), i4n(), t3e();
  }
});
import { c as ds_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as HYe, jsxs as hs_, Fragment as GEC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function qEC(t, e) {
  const n = t.checkFeatureGate(e, {
      disableExposureLog: !0
    }),
    i = t.checkFeatureGate(e, {
      disableExposureLog: !0,
      doNotUseIgnoreLocalOverridesExceptForDeveloperOverrideUi: !0
    }),
    s = t.getFeatureFlagOverrides().get(e),
    o = {
      flag: e,
      currentValue: n,
      defaultValue: i
    };
  return s === void 0 ? {
    ...o,
    hasOverride: !1,
    overrideValue: s
  } : {
    ...o,
    hasOverride: !0,
    overrideValue: s
  };
}
function zEC(t, e) {
  return t.flag === e.flag && t.currentValue === e.currentValue && t.hasOverride === e.hasOverride && t.overrideValue === e.overrideValue && t.defaultValue === e.defaultValue;
}
function VEC(t, e) {
  const n = ds_(4);
  let i;
  n[0] !== t || n[1] !== e ? (i = () => qEC(t, e), n[0] = t, n[1] = e, n[2] = i) : i = n[2];
  const r = i;
  let s;
  return n[3] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    isEqual: zEC
  }, n[3] = s) : s = n[3], Lp(t.onDidChangeGates, r, s);
}
function KEC(t) {
  const e = ds_(52),
    {
      flag: n,
      onClearSearch: i,
      onClose: r
    } = t,
    s = Qe(Pr),
    o = Qe(el),
    a = Qe(eb),
    l = VEC(s, n);
  let c;
  e[0] !== l.flag || e[1] !== r || e[2] !== a ? (c = () => {
    xgc(a, `gates/${l.flag}`), r();
  }, e[0] = l.flag, e[1] = r, e[2] = a, e[3] = c) : c = e[3];
  const u = c;
  let d;
  e[4] !== s || e[5] !== l.flag || e[6] !== o || e[7] !== i ? (d = () => {
    s.setFeatureFlagOverride(l.flag, !0), i(), o.info(`Feature flag "${l.flag}" overridden to enabled`);
  }, e[4] = s, e[5] = l.flag, e[6] = o, e[7] = i, e[8] = d) : d = e[8];
  const h = d;
  let p;
  e[9] !== s || e[10] !== l.flag || e[11] !== o || e[12] !== i ? (p = () => {
    s.setFeatureFlagOverride(l.flag, !1), i(), o.info(`Feature flag "${l.flag}" overridden to disabled`);
  }, e[9] = s, e[10] = l.flag, e[11] = o, e[12] = i, e[13] = p) : p = e[13];
  const f = p;
  let g;
  e[14] !== s || e[15] !== l.flag || e[16] !== o || e[17] !== i ? (g = () => {
    s.clearFeatureFlagOverride(l.flag), i(), o.info(`Override for "${l.flag}" has been removed`);
  }, e[14] = s, e[15] = l.flag, e[16] = o, e[17] = i, e[18] = g) : g = e[18];
  const _ = g;
  let b;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (b = HYe(Pce, {}), e[19] = b) : b = e[19];
  let y;
  e[20] !== l.defaultValue ? (y = ["enable", "on", "true", "override", "force", ...(l.defaultValue ? ["default"] : [])], e[20] = l.defaultValue, e[21] = y) : y = e[21];
  let S;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (S = HYe($t, {
    name: ps_
  }), e[22] = S) : S = e[22];
  const k = l.defaultValue ? "Default" : void 0;
  let w;
  e[23] !== l.currentValue || e[24] !== k ? (w = HYe(Rgc, {
    detail: k,
    effective: l.currentValue,
    label: "On"
  }), e[23] = l.currentValue, e[24] = k, e[25] = w) : w = e[25];
  let T;
  e[26] !== h || e[27] !== y || e[28] !== w ? (T = HYe(Rp.Item, {
    keywords: y,
    leading: S,
    onSelect: h,
    value: "override-enable",
    children: w
  }), e[26] = h, e[27] = y, e[28] = w, e[29] = T) : T = e[29];
  let I;
  e[30] !== l.defaultValue ? (I = ["disable", "off", "false", "override", "force", ...(l.defaultValue ? [] : ["default"])], e[30] = l.defaultValue, e[31] = I) : I = e[31];
  let A;
  e[32] === Symbol.for("react.memo_cache_sentinel") ? (A = HYe($t, {
    name: ms_
  }), e[32] = A) : A = e[32];
  const P = l.defaultValue ? void 0 : "Default",
    M = !l.currentValue;
  let N;
  e[33] !== P || e[34] !== M ? (N = HYe(Rgc, {
    detail: P,
    effective: M,
    label: "Off"
  }), e[33] = P, e[34] = M, e[35] = N) : N = e[35];
  let O;
  e[36] !== f || e[37] !== I || e[38] !== N ? (O = HYe(Rp.Item, {
    keywords: I,
    leading: A,
    onSelect: f,
    value: "override-disable",
    children: N
  }), e[36] = f, e[37] = I, e[38] = N, e[39] = O) : O = e[39];
  let U;
  e[40] !== l.hasOverride || e[41] !== _ ? (U = l.hasOverride ? HYe(Q5s, {
    onSelect: _
  }) : null, e[40] = l.hasOverride, e[41] = _, e[42] = U) : U = e[42];
  let j;
  e[43] !== T || e[44] !== O || e[45] !== U ? (j = hs_(Rp.Section, {
    heading: "Enabled",
    children: [T, O, U]
  }), e[43] = T, e[44] = O, e[45] = U, e[46] = j) : j = e[46];
  let $;
  e[47] !== u ? ($ = HYe(Rp.Section, {
    heading: "Actions",
    children: HYe(Agc, {
      onSelect: u
    })
  }), e[47] = u, e[48] = $) : $ = e[48];
  let H;
  return e[49] !== j || e[50] !== $ ? (H = hs_(GEC, {
    children: [b, j, $]
  }), e[49] = j, e[50] = $, e[51] = H) : H = e[51], H;
}
var ps_,
  ms_,
  YEC = L({
    "flag-actions-view.react.js"() {
      "use strict";

      E(), Rt(), bs(), Yn(), w_(), xc(), Bb(), i4n(), Z5s(), t3e(), ps_ = "check", ms_ = "x";
    }
  });
import { c as XEC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as J5s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function QEC() {
  const t = XEC(10),
    e = Qe(Vu),
    n = qO(e, "agentConfettiCannonEnabled") ?? !1,
    i = aK(),
    r = n && !i,
    s = i ? "Unavailable while Reduce Motion is on (from settings or your system)" : "Allow the agent to celebrate with a shower of confetti";
  let o;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (o = ["confetti", "celebration", "celebrations", "cannon", "agent", "fun"], t[0] = o) : o = t[0];
  let a;
  t[1] !== e ? (a = u => {
    gg(e, "agentConfettiCannonEnabled", u);
  }, t[1] = e, t[2] = a) : a = t[2];
  let l;
  t[3] !== r || t[4] !== i || t[5] !== a ? (l = J5s(Tv, {
    checked: r,
    disabled: i,
    onCheckedChange: a
  }), t[3] = r, t[4] = i, t[5] = a, t[6] = l) : l = t[6];
  let c;
  return t[7] !== s || t[8] !== l ? (c = J5s(Cg, {
    title: "Fun",
    children: J5s(Ys.Root, {
      accessibleLabel: "Fun",
      children: J5s(Ys.Entry, {
        description: s,
        label: "Give the Agent a Confetti Cannon",
        searchAliases: o,
        children: l
      })
    })
  }), t[7] = s, t[8] = l, t[9] = c) : c = t[9], c;
}
var Lgc,
  fs_ = L({
    "fun-config.react.js"() {
      "use strict";

      E(), Rt(), VJ(), wu(), lK(), Yn(), fu(), Lgc = "glass_agent_confetti_cannon";
    }
  });
function gs_(t) {
  const e = t.trim().toLocaleLowerCase();
  return bs_[e] ?? e;
}
function vs_(t) {
  return ys_.get(gs_(t)) ?? Number.POSITIVE_INFINITY;
}
function ZEC(t, e, n, i) {
  const r = vs_(t) - vs_(e);
  return r !== 0 ? r : n - i;
}
var _s_,
  bs_,
  ys_,
  JEC = L({
    "glass-settings-popularity.js"() {
      "use strict";

      E(), _s_ = ["Light Theme", "Dark Theme", "Manage Themes", "Explore Subagent Model", "Tool Call Density", "Usage Summary", "Submit with Ctrl + Enter", "Auto-Approve Mode Transitions", "Auto-Accept Web Search", "Commit Attribution", "PR Attribution", "Open Agents Window on Startup", "Branch Prefix", "Themed Diff Backgrounds", "Code Font Size", "UI Font Size", "Reduce Transparency", "Text Size", "Font Smoothing", "Hide Email Address", "Auto Format on Agent Finish", "UI Font Family", "Code Font Family"], bs_ = {
        "submit with \u2318 + enter": "submit with ctrl + enter"
      }, ys_ = new Map(_s_.map((t, e) => [gs_(t), e]));
    }
  });
function eIC(t, e) {
  const n = new Map();
  for (const i of t) {
    if (i.isTabTitle) continue;
    const r = n.get(i.tab) ?? [];
    r.push(i.formattedLabel, i.additionalText ?? "", ...(i.searchAliases ?? [])), n.set(i.tab, r);
  }
  return t.map(i => {
    const r = e(i.tab),
      s = tIC(i),
      o = i.formattedLabel,
      a = [i.tab, i.formattedLabel, i.additionalText ?? "", r, ...(i.searchAliases ?? []), ...(i.isTabTitle ? n.get(i.tab) ?? [] : [])].filter((c, u, d) => c.length > 0 && d.indexOf(c) === u),
      l = i.isTabTitle && s.kind === "settings" ? oIC(n.get(i.tab) ?? []) : [];
    return {
      aliases: i.searchAliases ?? [],
      childKeywords: l,
      description: i.additionalText ?? "",
      destination: s,
      item: i,
      itemKey: `${i.tab}:${i.fullNodeText}:${i.isTabTitle ? "tab" : "row"}`,
      keywords: a,
      label: i.isTabTitle ? i.formattedLabel : `${r} \u203A ${i.formattedLabel}`,
      value: o
    };
  });
}
function tIC(t) {
  return t.isTabTitle !== !0 ? {
    kind: "settings"
  } : t.customizeView !== void 0 ? {
    kind: "customize",
    view: t.customizeView
  } : {
    kind: "settings"
  };
}