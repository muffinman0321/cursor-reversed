function h9k(e) {
  const t = H6m(83),
    {
      rows: n,
      enabledModelIds: i,
      onAddCustomModel: r,
      onDuplicateModel: s,
      onRefresh: o,
      onRefreshError: a,
      onRemove: c,
      onToggle: l
    } = e;
  let u;
  t[0] !== i ? (u = () => new Set(i), t[0] = i, t[1] = u) : u = t[1];
  const [h] = KFe(u);
  let p;
  t[2] !== h || t[3] !== n ? (p = a9k(n, h, _9k), t[2] = h, t[3] = n, t[4] = p) : p = t[4];
  const g = p;
  let f;
  t[5] !== h || t[6] !== g ? (f = c9k(g, h, v9k), t[5] = h, t[6] = g, t[7] = f) : f = t[7];
  const v = f,
    [b, y] = KFe(""),
    [w, E] = KFe(!1),
    [x, A] = KFe(f9k),
    [M, D] = KFe(g9k),
    [L, O] = KFe(m9k);
  let F;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (F = new Set(), t[8] = F) : F = t[8];
  const H = non(F),
    [B, G] = KFe(!1),
    [j, q] = KFe(""),
    [z, Y] = KFe(null),
    Z = non(null),
    X = non(null),
    K = non(!1),
    [Q, te] = KFe(!1),
    ee = non(!1),
    ne = non(!0);
  let oe, ce;
  t[9] === Symbol.for("react.memo_cache_sentinel") ? (oe = () => () => {
    ne.current = !1;
  }, ce = [], t[9] = oe, t[10] = ce) : (oe = t[9], ce = t[10]), W6m(oe, ce);
  let le, ue;
  t[11] !== B ? (le = () => {
    if (B) {
      Z.current?.focus();
      return;
    }
    K.current && (K.current = !1, X.current?.focus());
  }, ue = [B], t[11] = B, t[12] = le, t[13] = ue) : (le = t[12], ue = t[13]), W6m(le, ue);
  let de;
  if (t[14] !== M || t[15] !== b || t[16] !== g) {
    e: {
      const Kt = b.toLowerCase();
      let gt;
      t[18] !== M ? (gt = tt => !M.has(tt.model.name), t[18] = M, t[19] = gt) : gt = t[19];
      const st = g.filter(gt);
      if (Kt.length === 0) {
        de = st;
        break e;
      }
      de = st.filter(tt => tt.displayModelName.toLowerCase().includes(Kt));
    }
    t[14] = M, t[15] = b, t[16] = g, t[17] = de;
  } else de = t[17];
  const pe = de;
  let fe;
  e: {
    if (b.length > 0 || w) {
      fe = pe;
      break e;
    }
    let Kt;
    if (t[20] !== x || t[21] !== pe || t[22] !== v) {
      let gt;
      t[24] !== x || t[25] !== v ? (gt = st => v.has(st.model.name) || x.has(st.model.name), t[24] = x, t[25] = v, t[26] = gt) : gt = t[26], Kt = pe.filter(gt), t[20] = x, t[21] = pe, t[22] = v, t[23] = Kt;
    } else Kt = t[23];
    fe = Kt;
  }
  const me = fe,
    Ce = b.length === 0 && !w && pe.length > me.length;
  let ye;
  t[27] !== b ? (ye = () => {
    Y(null), q(b), G(!0);
  }, t[27] = b, t[28] = ye) : ye = t[28];
  const ke = ye;
  let Re;
  t[29] === Symbol.for("react.memo_cache_sentinel") ? (Re = Kt => {
    K.current = Kt, G(!1), q(""), Y(null);
  }, t[29] = Re) : Re = t[29];
  const Ne = Re;
  let Ke;
  t[30] !== j || t[31] !== r || t[32] !== s || t[33] !== n ? (Ke = () => {
    if (j.length === 0) return;
    Y(null);
    const Kt = i9k(j, {
      relaxLengthLimit: Dc.developmentTooling || WT().isInternalUser
    });
    if (!Kt.valid) {
      Y(Kt.error);
      return;
    }
    const gt = Kt.trimmed,
      st = l9k(n.map(p9k), gt);
    if (st !== void 0) {
      const tt = n.find(St => St.model === st);
      tt !== void 0 && s(tt), Ne(!0);
      return;
    }
    r(gt), A(tt => new Set([...tt, gt])), D(tt => {
      const St = new Set(tt);
      return St.delete(gt), St;
    }), Ne(!0);
  }, t[30] = j, t[31] = r, t[32] = s, t[33] = n, t[34] = Ke) : Ke = t[34];
  const qe = Ke;
  let je;
  t[35] !== o || t[36] !== a ? (je = () => {
    ee.current || (ee.current = !0, te(!0), o().catch(a).finally(() => {
      ee.current = !1, ne.current && te(!1);
    }));
  }, t[35] = o, t[36] = a, t[37] = je) : je = t[37];
  const it = je;
  let Ge;
  t[38] !== c ? (Ge = Kt => {
    const gt = Kt.model.name;
    if (H.current.has(gt)) return;
    const st = new Set(H.current);
    st.add(gt), H.current = st, O(st), c(Kt).then(tt => {
      !tt || !ne.current || (A(St => {
        const kt = new Set(St);
        return kt.delete(gt), kt;
      }), D(St => new Set([...St, gt])));
    }).finally(() => {
      const tt = new Set(H.current);
      tt.delete(gt), H.current = tt, ne.current && O(tt);
    });
  }, t[38] = c, t[39] = Ge) : Ge = t[39];
  const Xe = Ge;
  let Be;
  t[40] === Symbol.for("react.memo_cache_sentinel") ? (Be = Kt => {
    y(Kt.currentTarget.value);
  }, t[40] = Be) : Be = t[40];
  let dt;
  t[41] !== b ? (dt = SP("span", {
    className: "glass-78zum5 glass-1swdo50 glass-1disphu glass-193iq5w glass-euugli glass-b3r6kr",
    children: SP("input", {
      className: "glass-h8yej3 glass-193iq5w glass-euugli glass-9f619 glass-1ghxrei glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-jb2o0s glass-58daco glass-j3kes1 glass-1j7zaxe glass-1e1y6u3 glass-5y39r4 glass-rkjsv8 glass-jb2p0i glass-4z9k3i glass-37zpob glass-1a2a7pz glass-123j3cw glass-nuq7ks glass-s9asl8 glass-f18ygs",
      "aria-label": "Add or search model",
      autoComplete: "off",
      onChange: Be,
      placeholder: "Add or search model",
      spellCheck: !1,
      value: b
    })
  }), t[41] = b, t[42] = dt) : dt = t[42];
  let et, Qe;
  t[43] === Symbol.for("react.memo_cache_sentinel") ? (et = [NJn.entry, NJn.modelEntry], Qe = {
    0: {
      className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1e1y6u3 glass-jbqb8w glass-1mh7f6w glass-1ypdohk glass-1ldx8e glass-1yrsyyn glass-1ug7bdz glass-10b6aqq glass-11iknt3 glass-if65rj"
    },
    1: {
      className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1e1y6u3 glass-jbqb8w glass-1mh7f6w glass-1ldx8e glass-1yrsyyn glass-1ug7bdz glass-10b6aqq glass-11iknt3 glass-if65rj glass-t0e3qv glass-197sbye"
    }
  }, t[43] = et, t[44] = Qe) : (et = t[43], Qe = t[44]);
  const lt = Qe[!!Q << 0],
    xe = Q ? "Refreshing model list" : "Refresh model list",
    rt = Q ? "Refreshing..." : "Refresh model list",
    Ue = Q ? "spin" : void 0,
    mt = Q ? "loading" : "refresh";
  let at;
  t[45] !== Ue || t[46] !== mt ? (at = SP(ki, {
    "aria-hidden": !0,
    color: "secondary",
    modifier: Ue,
    name: mt,
    size: 14
  }), t[45] = Ue, t[46] = mt, t[47] = at) : at = t[47];
  let Je;
  t[48] !== Q || t[49] !== it || t[50] !== lt || t[51] !== xe || t[52] !== rt || t[53] !== at ? (Je = SP("button", {
    ...lt,
    "aria-busy": Q,
    "aria-label": xe,
    disabled: Q,
    onClick: it,
    title: rt,
    type: "button",
    children: at
  }), t[48] = Q, t[49] = it, t[50] = lt, t[51] = xe, t[52] = rt, t[53] = at, t[54] = Je) : Je = t[54];
  let ht;
  t[55] !== dt || t[56] !== Je ? (ht = SP(to.Entry, {
    className: "settings-models-search",
    label: "",
    labelAccessory: dt,
    layout: "row",
    rootStyle: et,
    children: Je
  }), t[55] = dt, t[56] = Je, t[57] = ht) : ht = t[57];
  let Ot;
  t[58] !== me || t[59] !== i || t[60] !== l || t[61] !== Xe || t[62] !== L ? (Ot = me.length === 0 ? SP("div", {
    "aria-live": "polite",
    className: "glass-889kno glass-yfqnmn glass-1a8lsjc glass-nm25rq glass-19aaqeu glass-fifm61",
    children: "No models available"
  }) : me.map(Kt => {
    const gt = Kt.model.name,
      st = L.has(gt);
    return SP(to.Entry, {
      className: "settings-model-item",
      label: ion("span", {
        className: "glass-78zum5 glass-6s0dn4 glass-17d4w8g glass-1swdo50 glass-euugli glass-b3r6kr glass-uxw1ft glass-lyipyv",
        children: [SP(d9k, {
          displayName: Kt.displayModelName,
          opacityReduced: Kt.isBlockedByAdmin,
          tooltipMarkdown: Kt.tooltipMarkdown
        }), Kt.isMaxOnly ? SP("span", {
          className: "glass-1rg5ohu glass-2lah0s glass-exx8yu glass-1jyzu15 glass-18d9i69 glass-1x5zllk glass-1e1y6u3 glass-vwhms9 glass-1s688f glass-4b2ntj glass-eq5yr9 glass-11njtxf",
          children: "MAX Only"
        }) : null, Kt.isBlockedByAdmin ? SP("span", {
          className: "glass-2lah0s glass-1iog12x glass-3wu3k6 glass-fifm61 glass-1us6l5c",
          children: "(Blocked by admin)"
        }) : null]
      }),
      layout: "row",
      rootStyle: [NJn.entry, NJn.modelEntry],
      children: ion("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-167g77z glass-1ldx8e",
        children: [SP("span", {
          ...{
            0: {
              className: "glass-9ek82g"
            },
            1: {
              className: "glass-9ek82g glass-byyjgo"
            }
          }[!!Kt.isBlockedByAdmin << 0],
          children: SP(hb, {
            "aria-label": `${Kt.displayModelName} enabled`,
            checked: i.has(gt) && !Kt.isBlockedByAdmin,
            onCheckedChange: tt => l(Kt, tt)
          })
        }), Kt.canRemove ? SP("button", {
          ...{
            0: {
              className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1e1y6u3 glass-jbqb8w glass-1mh7f6w glass-1ypdohk glass-1nn3v0j glass-pf9j6y glass-1120s5i glass-j9uezu glass-fifm61 glass-1g77sc7"
            },
            1: {
              className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1e1y6u3 glass-jbqb8w glass-1mh7f6w glass-1nn3v0j glass-pf9j6y glass-1120s5i glass-j9uezu glass-fifm61 glass-1g77sc7 glass-t0e3qv glass-197sbye"
            }
          }[!!st << 0],
          "aria-busy": st,
          "aria-label": `Remove ${Kt.displayModelName}`,
          disabled: st,
          onClick: () => Xe(Kt),
          title: `Remove ${Kt.displayModelName}`,
          type: "button",
          children: SP(ki, {
            "aria-hidden": !0,
            color: "secondary",
            name: "trash",
            size: 12
          })
        }) : null]
      })
    }, gt);
  }), t[58] = me, t[59] = i, t[60] = l, t[61] = Xe, t[62] = L, t[63] = Ot) : Ot = t[63];
  let Tt;
  t[64] !== Ce || t[65] !== B ? (Tt = Ce && !B ? SP("button", {
    className: "glass-78zum5 glass-6s0dn4 glass-h8yej3 glass-9f619 glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-jbqb8w glass-l1v4ol glass-1ypdohk glass-jb2p0i glass-fifm61 glass-dpxx8g glass-1y1aw1k glass-nuq7ks glass-wib8y2 glass-f18ygs",
    onClick: () => E(!0),
    type: "button",
    children: "View All Models"
  }) : null, t[64] = Ce, t[65] = B, t[66] = Tt) : Tt = t[66];
  let Wt;
  t[67] !== b.length || t[68] !== ke || t[69] !== B || t[70] !== w ? (Wt = !B && (w || b.length > 0) ? ion("button", {
    className: "glass-78zum5 glass-6s0dn4 glass-h8yej3 glass-9f619 glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-jbqb8w glass-l1v4ol glass-1ypdohk glass-jb2p0i glass-fifm61 glass-dpxx8g glass-1y1aw1k glass-yfqnmn glass-wib8y2 glass-nm25rq",
    onClick: ke,
    ref: X,
    type: "button",
    children: [SP("span", {
      className: "glass-78zum5 glass-6s0dn4 glass-l010v5",
      children: SP(ki, {
        "aria-hidden": !0,
        color: "secondary",
        name: "plus",
        size: "sm"
      })
    }), "Add Custom Model"]
  }) : null, t[67] = b.length, t[68] = ke, t[69] = B, t[70] = w, t[71] = Wt) : Wt = t[71];
  let Ht;
  t[72] !== qe || t[73] !== z || t[74] !== j || t[75] !== B ? (Ht = B ? SP(to.Entry, {
    label: "",
    labelAccessory: ion("span", {
      className: "glass-78zum5 glass-dt5ytf glass-h8yej3 glass-1jnr06f glass-1swdo50",
      children: [SP("input", {
        className: "glass-h8yej3 glass-euugli glass-9f619 glass-1ghxrei glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1ybglj3 glass-llpqwu glass-vvfe9j glass-hhlqh0 glass-1bl94mz glass-rkjsv8 glass-jb2p0i glass-4z9k3i glass-37zpob glass-1a2a7pz glass-123j3cw glass-nuq7ks glass-s9asl8 glass-f18ygs",
        "aria-describedby": z === null ? void 0 : "models-add-model-error",
        "aria-invalid": z !== null,
        "aria-label": "Custom model name",
        autoComplete: "off",
        onChange: Kt => {
          q(Kt.currentTarget.value), Y(null);
        },
        onKeyDown: Kt => {
          Kt.key === "Enter" ? (Kt.preventDefault(), qe()) : Kt.key === "Escape" && (Kt.preventDefault(), Ne(!0));
        },
        placeholder: "Enter model name",
        ref: Z,
        spellCheck: !1,
        value: j
      }), z === null ? null : SP("span", {
        className: "glass-13v7rt4 glass-fifm61 glass-1d3mw78",
        id: "models-add-model-error",
        role: "alert",
        children: z
      })]
    }),
    layout: "row",
    rootStyle: NJn.entry,
    children: ion("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-167g77z glass-1ldx8e",
      children: [SP(Sr, {
        onClick: qe,
        size: "sm",
        variant: "secondary",
        children: "Add"
      }), SP(Sr, {
        onClick: () => Ne(!0),
        size: "sm",
        variant: "secondary",
        children: "Cancel"
      })]
    })
  }) : null, t[72] = qe, t[73] = z, t[74] = j, t[75] = B, t[76] = Ht) : Ht = t[76];
  let Pt;
  return t[77] !== ht || t[78] !== Ot || t[79] !== Tt || t[80] !== Wt || t[81] !== Ht ? (Pt = SP(Vv, {
    bodyBackground: "none",
    children: SP("div", {
      className: "glass-78zum5 glass-dt5ytf glass-kh2ocl glass-7giv3 glass-1pkpdue glass-1ciwos8",
      children: ion(to.Root, {
        accessibleLabel: "Models",
        children: [ht, Ot, Tt, Wt, Ht]
      })
    })
  }), t[77] = ht, t[78] = Ot, t[79] = Tt, t[80] = Wt, t[81] = Ht, t[82] = Pt) : Pt = t[82], Pt;
}
function p9k(e) {
  return e.model;
}
function m9k() {
  return new Set();
}
function g9k() {
  return new Set();
}
function f9k() {
  return new Set();
}
function v9k(e) {
  return e.model.name;
}
function _9k(e) {
  return e.model.name;
}
I(), mi(), hm(), Na();
import { c as b9k } from "./react-runtime/react/esm-compiler-runtime-production.js";
nIe(), I();
var pRr = "default",
  mRr = "none",
  Lxe = "inherit";
function gRr(e) {
  const {
    modelId: t,
    label: n,
    labelOutsidePicker: i = n
  } = e;
  return {
    name: t,
    defaultOn: !0,
    clientDisplayName: n,
    inputboxShortModelName: i,
    namedModelSectionIndex: -1,
    parameterDefinitions: [],
    variants: [{
      parameterValues: [],
      displayName: n,
      displayNameOutsidePicker: i,
      isMaxMode: !1,
      isDefaultNonMaxConfig: !0
    }],
    supportsAgent: !0,
    supportsMaxMode: !1,
    supportsNonMaxMode: !0
  };
}
var y9k = gRr({
    modelId: pRr,
    label: "Reset to default"
  }),
  S9k = gRr({
    modelId: pRr,
    label: "Default"
  }),
  k9k = gRr({
    modelId: mRr,
    label: "Disable",
    labelOutsidePicker: "Disabled"
  }),
  G6m = gRr({
    modelId: Lxe,
    label: "Inherit from parent"
  });
ea(), VQd(), Vw(), I();
import { c as w9k } from "./react-runtime/react/esm-compiler-runtime-production.js";
var j6m = [];
function C9k(e) {
  const t = w9k(9),
    n = _j(e, "seenNewParameterValueKeys") ?? j6m,
    i = _j(e, "selectedDismissibleModelBadgeKeys") ?? j6m;
  let r;
  t[0] !== e ? (r = l => {
    XXp(e, l);
  }, t[0] = e, t[1] = r) : r = t[1];
  const s = r;
  let o;
  t[2] !== e ? (o = l => {
    ZXp(e, l);
  }, t[2] = e, t[3] = o) : o = t[3];
  const a = o;
  let c;
  return t[4] !== a || t[5] !== s || t[6] !== n || t[7] !== i ? (c = {
    seenNewParameterValueKeys: n,
    onMarkNewParameterValueSeen: s,
    selectedDismissibleModelBadgeKeys: i,
    onMarkDismissibleModelBadgeSelected: a
  }, t[4] = a, t[5] = s, t[6] = n, t[7] = i, t[8] = c) : c = t[8], c;
}
Ec(), Vn();
import { jsx as Nxe, jsxs as fRr } from "./react-runtime/react/esm-jsx-runtime-production.js";
var T9k = "Subagent model overrides will only be used in Max Mode",
  E9k = "Default chooses an Explore model based on availability and cost",
  V6m = {
    helpIcon: {
      k1xSpc: "glass-1lliihq",
      kzqmXN: "glass-6jxa94",
      kZKoxP: "glass-1v9usgg",
      $$css: !0
    }
  };
function I9k(e) {
  const t = b9k(75),
    {
      settingsWorkspace: n
    } = e,
    i = Ou(n, Yo),
    r = Ou(n, Jy),
    s = qi(Co),
    o = Ou(n, _n),
    {
      onMarkDismissibleModelBadgeSelected: a,
      onMarkNewParameterValueSeen: c,
      seenNewParameterValueKeys: l,
      selectedDismissibleModelBadgeKeys: u
    } = C9k(o),
    [h, p] = Ece("subagentModelOverrides"),
    g = PL(s, O9k),
    f = PL(s, N9k),
    v = h.explore,
    b = v === void 0 || v.mode === "default",
    y = g === !1;
  let w;
  t[0] !== f ? (w = f.map(L9k), t[0] = f, t[1] = w) : w = t[1];
  const E = w;
  let x;
  if (t[2] !== b || t[3] !== E || t[4] !== r) {
    let ye;
    t[6] !== E ? (ye = Re => Re.name !== "default" && (!Dc.localMode || IKi(Re.name, E) !== void 0), t[6] = E, t[7] = ye) : ye = t[7];
    const ke = r.getAvailableDefaultModels().filter(ye).map(P9k);
    x = [b ? S9k : y9k, k9k, G6m, ...ke], t[2] = b, t[3] = E, t[4] = r, t[5] = x;
  } else x = t[5];
  const A = x;
  let M;
  t[8] !== y || t[9] !== r ? (M = (ye, ke, Re) => {
    if (ye === mRr || ye === Lxe) return {
      modelId: ye,
      count: 1,
      parameters: []
    };
    const Ne = r.resolveModelNameToCatalog(ye);
    if (Dc.localMode) return {
      modelId: Ne,
      count: 1,
      parameters: []
    };
    const Ke = ke && ke.length > 0 ? ke : r.getModelParameterPreferences(Ne)?.parameters;
    return {
      modelId: Ne,
      count: 1,
      parameters: Ke && Ke.length > 0 ? r.resolveModelParametersForSubmission(Ne, Ke, Re ?? y).map(D9k) : []
    };
  }, t[8] = y, t[9] = r, t[10] = M) : M = t[10];
  const D = M;
  let L;
  if (t[11] !== v || t[12] !== E || t[13] !== D) {
    e: {
      if (v?.mode === "disabled") {
        let Re;
        t[15] !== D ? (Re = [D(mRr)], t[15] = D, t[16] = Re) : Re = t[16], L = Re;
        break e;
      }
      if (v?.mode === "inherit") {
        let Re;
        t[17] !== D ? (Re = [D(Lxe)], t[17] = D, t[18] = Re) : Re = t[18], L = Re;
        break e;
      }
      const ye = v?.mode === "model" ? v.modelConfig.selectedModels ?? [] : [];
      if (v?.mode === "model" && ye.length > 0) {
        const [Re] = jSr(ye);
        if (Dc.localMode && Re !== void 0 && IKi(Re.modelId, E) === void 0) {
          let Ne;
          t[19] !== D ? (Ne = [D(Lxe)], t[19] = D, t[20] = Ne) : Ne = t[20], L = Ne;
          break e;
        }
        L = Re === void 0 ? [] : [D(Re.modelId, Re.parameters, v.modelConfig.maxMode)];
        break e;
      }
      if (Dc.localMode) {
        let Re;
        if (t[21] !== E || t[22] !== D) {
          const Ne = IKi("grok-4.5", E) ?? Lxe;
          Re = [D(Ne)], t[21] = E, t[22] = D, t[23] = Re;
        } else Re = t[23];
        L = Re;
        break e;
      }
      let ke;
      t[24] !== D ? (ke = [D(pRr)], t[24] = D, t[25] = ke) : ke = t[25], L = ke;
    }
    t[11] = v, t[12] = E, t[13] = D, t[14] = L;
  } else L = t[14];
  const O = L;
  let F;
  t[26] !== O ? (F = O.map(R9k), t[26] = O, t[27] = F) : F = t[27];
  const H = F.join(",");
  let B;
  t[28] !== r ? (B = Object.fromEntries(Object.entries(r.getAllModelParameterPreferences()).map(A9k)), t[28] = r, t[29] = B) : B = t[29];
  const G = B;
  let j;
  t[30] !== i ? (j = ye => {
    i.trackEvent("ide_settings.setting_changed", {
      settingId: "subagent_model",
      section: "agents",
      value: ye
    });
  }, t[30] = i, t[31] = j) : j = t[31];
  const q = j;
  let z;
  t[32] !== p || t[33] !== h ? (z = ye => {
    p({
      ...h,
      explore: ye
    });
  }, t[32] = p, t[33] = h, t[34] = z) : z = t[34];
  const Y = z;
  let Z;
  t[35] !== Y || t[36] !== q ? (Z = () => {
    Y({
      mode: "default"
    }), q("default");
  }, t[35] = Y, t[36] = q, t[37] = Z) : Z = t[37];
  const X = Z;
  let K;
  t[38] !== y || t[39] !== X || t[40] !== Y || t[41] !== q ? (K = ye => {
    const [ke] = VSr(ye).slice(0, 1);
    if (ke === void 0 || ke.modelId === pRr) {
      X();
      return;
    }
    if (ke.modelId === mRr) {
      Y({
        mode: "disabled"
      }), q("none");
      return;
    }
    if (ke.modelId === Lxe) {
      Y({
        mode: "inherit"
      }), q("inherit");
      return;
    }
    Y({
      mode: "model",
      modelConfig: {
        modelName: ke.modelId,
        maxMode: y,
        selectedModels: [ke]
      }
    }), q(ke.modelId);
  }, t[38] = y, t[39] = X, t[40] = Y, t[41] = q, t[42] = K) : K = t[42];
  const Q = K;
  let te;
  t[43] !== y ? (te = y && !Dc.localMode ? Nxe(Zh, {
    content: T9k,
    placement: "top",
    children: Nxe("button", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-6jxa94 glass-1v9usgg glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1e1y6u3 glass-jbqb8w glass-1mh7f6w glass-if65rj",
      "aria-label": "Max Mode required",
      type: "button",
      children: Nxe(ki, {
        "aria-hidden": !0,
        color: "secondary",
        name: "question-circle",
        rootStyle: V6m.helpIcon,
        size: 14
      })
    })
  }) : null, t[43] = y, t[44] = te) : te = t[44];
  let ee;
  t[45] !== te ? (ee = fRr("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-17d4w8g",
    children: ["Task Models", te]
  }), t[45] = te, t[46] = ee) : ee = t[46];
  let ne;
  t[47] === Symbol.for("react.memo_cache_sentinel") ? (ne = fRr("div", {
    className: "glass-78zum5 glass-1cqoux5 glass-j7b4s5 glass-dt5ytf glass-12mrbbr glass-1ifrov1 glass-euugli glass-193iq5w glass-b3r6kr",
    children: [fRr("p", {
      className: "glass-78zum5 glass-6s0dn4 glass-1a02dak glass-1jnr06f glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-b3r6kr glass-1wd3ewq glass-4z9k3i glass-20ajya glass-d4r4e8 glass-lyipyv",
      children: ["Explore Subagent Model", Nxe(Zh, {
        content: E9k,
        placement: "top",
        children: Nxe("button", {
          className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-6jxa94 glass-1v9usgg glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1e1y6u3 glass-jbqb8w glass-1mh7f6w glass-if65rj",
          "aria-label": "About the default Explore model",
          type: "button",
          children: Nxe(ki, {
            "aria-hidden": !0,
            color: "secondary",
            name: "question-circle",
            rootStyle: V6m.helpIcon,
            size: 14
          })
        })
      })]
    }), Nxe("p", {
      className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-19aaqeu glass-4z9k3i glass-20ajya glass-d4r4e8 glass-1mzt3pk",
      children: "Choose a model or use the cost- and availability-aware default"
    })]
  }), t[47] = ne) : ne = t[47];
  const oe = A.length === 0;
  let ce;
  t[48] !== r ? (ce = r.getModelPickerDisplayConfiguration(), t[48] = r, t[49] = ce) : ce = t[49];
  let le;
  t[50] === Symbol.for("react.memo_cache_sentinel") ? (le = g7n({
    hideMaxToggle: !0,
    isLocalMode: Dc.localMode,
    isMaxModeRequired: !1,
    shouldConfirmMaxMode: !1
  }), t[50] = le) : le = t[50];
  let ue;
  t[51] !== X ? (ue = ye => {
    ye && X();
  }, t[51] = X, t[52] = ue) : ue = t[52];
  let de;
  t[53] !== r ? (de = ye => r.clearModelParameterPreferences(ye), t[53] = r, t[54] = de) : de = t[54];
  let pe;
  t[55] !== r ? (pe = (ye, ke) => r.setModelParameterPreferences(ye, ke), t[55] = r, t[56] = pe) : pe = t[56];
  const fe = b ? `default:${H}` : H;
  let me;
  t[57] !== O || t[58] !== a || t[59] !== c || t[60] !== A || t[61] !== G || t[62] !== l || t[63] !== u || t[64] !== Q || t[65] !== oe || t[66] !== ce || t[67] !== ue || t[68] !== de || t[69] !== pe || t[70] !== fe ? (me = Nxe("div", {
    className: "glass-78zum5 glass-dt5ytf glass-kh2ocl glass-7giv3 glass-1pkpdue glass-1ciwos8",
    children: fRr("div", {
      className: "glass-1n2onr6 glass-78zum5 glass-1q0g3np glass-q9anqm glass-1a02dak glass-1cy8zhl glass-kh2ocl glass-1c1vhfx glass-maz00 glass-z9dl7a glass-19tmk5i glass-sag5q8 glass-zjhap9",
      "aria-label": "Task Models",
      id: ePo,
      role: "group",
      children: [ne, Nxe("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-kh2ocl glass-3psx0u glass-yo0tda glass-1q0g3np glass-167g77z glass-13a6bvl glass-1khlpw glass-1ifrov1",
        children: Nxe(KSr, {
          disabled: oe,
          displayConfiguration: ce,
          enableMultiModel: !1,
          hideAutoToggle: !0,
          maxModeControlPolicy: le,
          initialAutoMode: !1,
          initialMaxMode: !1,
          initialMultiModelMode: !1,
          initialSelections: O,
          maxModelCount: 1,
          models: A,
          onAutoModeChange: ue,
          onClearParameterPreferences: de,
          onMarkDismissibleModelBadgeSelected: a,
          onMarkNewParameterValueSeen: c,
          onMaxModeChange: x9k,
          onParameterPreferencesChange: pe,
          onSelectionChange: Q,
          pickerResetKey: fe,
          placement: "bottom-end",
          savedModelParameters: G,
          seenNewParameterValueKeys: l,
          selectedDismissibleModelBadgeKeys: u,
          showMaxBadgeInTrigger: !1
        })
      })]
    })
  }), t[57] = O, t[58] = a, t[59] = c, t[60] = A, t[61] = G, t[62] = l, t[63] = u, t[64] = Q, t[65] = oe, t[66] = ce, t[67] = ue, t[68] = de, t[69] = pe, t[70] = fe, t[71] = me) : me = t[71];
  let Ce;
  return t[72] !== ee || t[73] !== me ? (Ce = Nxe(Vv, {
    bodyBackground: "none",
    title: ee,
    children: me
  }), t[72] = ee, t[73] = me, t[74] = Ce) : Ce = t[74], Ce;
}
function x9k() {}
function A9k(e) {
  const [t, n] = e;
  return [t, n.parameters];
}
function R9k(e) {
  return `${e.modelId}:${e.parameters.map(M9k).join("|")}`;
}
function M9k(e) {
  return `${e.id}=${e.value}`;
}
function D9k(e) {
  return {
    id: e.id,
    value: e.value
  };
}
function P9k(e) {
  return Dc.localMode ? {
    ...e,
    parameterDefinitions: [],
    variants: []
  } : e;
}
function L9k(e) {
  return {
    id: e
  };
}
function N9k(e) {
  return [...(e.localProviderAgentModelIds ?? [])];
}
function O9k(e) {
  return e.hasTokenBasedPricing;
}
I(), mi(), hm(), P2e(), Na(), Ksr(), vB(), wo(), vR();
import { c as ron } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as q6m, useEffect as z6m, useRef as K6m, useState as vRr } from "./react-runtime/react/esm-index-production.js";
I(), mi();
import { c as son } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as cNa, useState as lNa } from "./react-runtime/react/esm-index-production.js";
import { jsx as OJn, jsxs as plt } from "./react-runtime/react/esm-jsx-runtime-production.js";
var F9k = {
  dialogBody: {
    kLWn49: "glass-37zpob",
    $$css: !0
  }
};
function _Rr(e) {
  const t = son(21),
    {
      apiName: n,
      isOpen: i,
      onClose: r,
      onConfirm: s
    } = e;
  let o;
  t[0] !== r ? (o = v => {
    v || r();
  }, t[0] = r, t[1] = o) : o = t[1];
  const a = `Enable ${n} API Key`;
  let c;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (c = OJn(Ql.Close, {}), t[2] = c) : c = t[2];
  let l;
  t[3] !== a ? (l = OJn(Ql.Header, {
    title: a,
    children: c
  }), t[3] = a, t[4] = l) : l = t[4];
  let u;
  t[5] !== n ? (u = plt(Ql.Content, {
    rootStyle: F9k.dialogBody,
    children: ["Are you sure you want to enable your own ", n, " API key? Several of Cursor's features require custom models (Tab, Apply from Chat, Agent), which cannot be billed to an API key."]
  }), t[5] = n, t[6] = u) : u = t[6];
  let h;
  t[7] !== r ? (h = OJn(Sr, {
    onClick: r,
    size: "sm",
    variant: "secondary",
    children: "Cancel"
  }), t[7] = r, t[8] = h) : h = t[8];
  let p;
  t[9] !== n || t[10] !== s ? (p = plt(Sr, {
    onClick: s,
    size: "sm",
    variant: "primary",
    children: ["Enable ", n, " API Key"]
  }), t[9] = n, t[10] = s, t[11] = p) : p = t[11];
  let g;
  t[12] !== h || t[13] !== p ? (g = plt(Ql.Footer, {
    children: [h, p]
  }), t[12] = h, t[13] = p, t[14] = g) : g = t[14];
  let f;
  return t[15] !== i || t[16] !== o || t[17] !== l || t[18] !== u || t[19] !== g ? (f = plt(Ql, {
    onOpenChange: o,
    open: i,
    size: "sm",
    children: [l, u, g]
  }), t[15] = i, t[16] = o, t[17] = l, t[18] = u, t[19] = g, t[20] = f) : f = t[20], f;
}
function uNa(e) {
  const t = son(3),
    {
      children: n,
      onClick: i
    } = e;
  let r;
  return t[0] !== n || t[1] !== i ? (r = OJn("button", {
    className: "glass-t0psk2 glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-jbqb8w glass-l1v4ol glass-1ypdohk glass-ln7xf2",
    onClick: i,
    type: "button",
    children: n
  }), t[0] = n, t[1] = i, t[2] = r) : r = t[2], r;
}
function B9k(e) {
  const t = son(17),
    {
      apiName: n,
      dismissed: i,
      onDismiss: r,
      onTurnOff: s,
      useProviderKey: o
    } = e,
    {
      membershipType: a,
      subscriptionStatus: c
    } = ton();
  if (!s9k({
    dismissed: i,
    membershipType: a,
    useProviderKey: o
  })) return null;
  let l;
  t[0] !== a || t[1] !== c ? (l = o9k({
    membershipType: a,
    subscriptionStatus: c
  }), t[0] = a, t[1] = c, t[2] = l) : l = t[2];
  let u;
  t[3] !== n || t[4] !== l ? (u = plt("span", {
    children: ["With your Cursor ", l, "subscription, you do not need to use your own ", n, " key!"]
  }), t[3] = n, t[4] = l, t[5] = u) : u = t[5];
  let h;
  t[6] !== r ? (h = OJn(Sr, {
    onClick: r,
    size: "sm",
    variant: "secondary",
    children: "Dismiss"
  }), t[6] = r, t[7] = h) : h = t[7];
  let p;
  t[8] !== n || t[9] !== s ? (p = plt(Sr, {
    onClick: s,
    size: "sm",
    variant: "primary",
    children: ["Turn Off ", n, " Key"]
  }), t[8] = n, t[9] = s, t[10] = p) : p = t[10];
  let g;
  t[11] !== h || t[12] !== p ? (g = plt("span", {
    className: "glass-78zum5 glass-6s0dn4 glass-13a6bvl glass-1jnr06f glass-12y6twl glass-ee5nap",
    children: [h, p]
  }), t[11] = h, t[12] = p, t[13] = g) : g = t[13];
  let f;
  return t[14] !== u || t[15] !== g ? (f = plt("span", {
    className: "glass-78zum5 glass-dt5ytf glass-195vfkc glass-1e56ztr glass-1yrsyyn glass-y13l1i glass-10b6aqq glass-163pfp glass-178xt8z glass-s1s249 glass-so031l glass-c8hjz9 glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-6ubu9e glass-16efice glass-11ri6pq glass-8cwlsr glass-1e1y6u3 glass-102oo0g glass-1jdifae glass-fifm61",
    children: [u, g]
  }), t[14] = u, t[15] = g, t[16] = f) : f = t[16], f;
}
function Y6m(e) {
  const t = son(5);
  let n;
  t[0] !== e ? (n = () => e.openAIKey() ?? null, t[0] = e, t[1] = n) : n = t[1];
  const [i, r] = lNa(n);
  let s, o;
  return t[2] !== e ? (s = () => (e.addOpenAIKeyChangedListener(r), () => e.removeOpenAIKeyChangedListener(r)), o = [e], t[2] = e, t[3] = s, t[4] = o) : (s = t[3], o = t[4]), cNa(s, o), i;
}
function U9k(e) {
  const t = son(5);
  let n;
  t[0] !== e ? (n = () => e.claudeKey() ?? null, t[0] = e, t[1] = n) : n = t[1];
  const [i, r] = lNa(n);
  let s, o;
  return t[2] !== e ? (s = () => (e.addClaudeKeyChangedListener(r), () => e.removeClaudeKeyChangedListener(r)), o = [e], t[2] = e, t[3] = s, t[4] = o) : (s = t[3], o = t[4]), cNa(s, o), i;
}
function $9k(e) {
  const t = son(5);
  let n;
  t[0] !== e ? (n = () => e.googleKey() ?? null, t[0] = e, t[1] = n) : n = t[1];
  const [i, r] = lNa(n);
  let s, o;
  return t[2] !== e ? (s = () => (e.addGoogleKeyChangedListener(r), () => e.removeGoogleKeyChangedListener(r)), o = [e], t[2] = e, t[3] = s, t[4] = o) : (s = t[3], o = t[4]), cNa(s, o), i;
}
Ec(), lo();
import { jsx as Hv, Fragment as oon, jsxs as XQ } from "./react-runtime/react/esm-jsx-runtime-production.js";
var X6m = "us.anthropic.claude-sonnet-4-20250514-v1:0",
  H9k = {
    apiKey: "",
    baseUrl: "",
    deployment: "",
    useAzure: !1
  },
  W9k = {
    accessKey: "",
    region: "",
    secretKey: "",
    testModel: X6m,
    useBedrock: !1
  };
function G9k(e) {
  const t = ron(38),
    {
      settingsWorkspace: n
    } = e,
    i = qi(Xs),
    r = Ou(n, zs),
    s = qi(Co),
    o = Y6m(i),
    a = PL(s, V9k),
    c = PL(s, j9k),
    l = c.length > 0,
    [u, h] = vRr(!1);
  let p;
  t[0] !== s ? (p = H => {
    s.setApplicationUserPersistentStorage("useOpenAIKey", H);
  }, t[0] = s, t[1] = p) : p = t[1];
  const g = p;
  let f;
  t[2] !== r ? (f = XQ(oon, {
    children: ["You can put in", " ", Hv(uNa, {
      onClick: () => {
        r.open("https://platform.openai.com/account/api-keys");
      },
      children: "your OpenAI key"
    }), " ", "to use OpenAI models at cost."]
  }), t[2] = r, t[3] = f) : f = t[3];
  let v;
  t[4] !== i || t[5] !== g ? (v = H => {
    i.storeOpenAIKey(H), H.length === 0 && g(!1);
  }, t[4] = i, t[5] = g, t[6] = v) : v = t[6];
  const b = o ?? "";
  let y;
  t[7] !== v || t[8] !== b ? (y = Hv(to.Entry, {
    label: "API Key",
    layout: "row",
    children: Hv(Zme, {
      ariaLabel: "OpenAI API key",
      onCommit: v,
      persistedValue: b,
      placeholder: "Enter API key",
      type: "password"
    })
  }), t[7] = v, t[8] = b, t[9] = y) : y = t[9];
  let w;
  t[10] !== a || t[11] !== o?.length || t[12] !== g ? (w = o?.length ? Hv(to.Entry, {
    description: "Secret saved",
    label: "Use OpenAI API Key",
    children: Hv(eM, {
      checked: a,
      onCheckedChange: H => H ? h(!0) : g(!1)
    })
  }) : null, t[10] = a, t[11] = o?.length, t[12] = g, t[13] = w) : w = t[13];
  let E;
  t[14] !== s ? (E = H => {
    s.setApplicationUserPersistentStorage("openAIBaseUrl", H ? "https://api.openai.com/v1" : null);
  }, t[14] = s, t[15] = E) : E = t[15];
  let x;
  t[16] !== l || t[17] !== E ? (x = Hv(to.Entry, {
    description: "Change the base URL for OpenAI API requests.",
    label: "Override OpenAI Base URL",
    children: Hv(eM, {
      checked: l,
      onCheckedChange: E
    })
  }), t[16] = l, t[17] = E, t[18] = x) : x = t[18];
  let A;
  t[19] !== l || t[20] !== c || t[21] !== s ? (A = l ? Hv(to.Entry, {
    label: "Base URL",
    layout: "row",
    children: Hv(Zme, {
      ariaLabel: "OpenAI base URL",
      onCommit: H => {
        const B = H.trim();
        s.setApplicationUserPersistentStorage("openAIBaseUrl", B.length > 0 ? B : null);
      },
      persistedValue: c,
      placeholder: "https://api.openai.com/v1"
    })
  }) : null, t[19] = l, t[20] = c, t[21] = s, t[22] = A) : A = t[22];
  let M;
  t[23] !== y || t[24] !== w || t[25] !== x || t[26] !== A ? (M = XQ(to.Root, {
    accessibleLabel: "OpenAI API Key",
    children: [y, w, x, A]
  }), t[23] = y, t[24] = w, t[25] = x, t[26] = A, t[27] = M) : M = t[27];
  let D;
  t[28] === Symbol.for("react.memo_cache_sentinel") ? (D = () => h(!1), t[28] = D) : D = t[28];
  let L;
  t[29] !== g ? (L = () => {
    g(!0), h(!1);
  }, t[29] = g, t[30] = L) : L = t[30];
  let O;
  t[31] !== u || t[32] !== L ? (O = Hv(_Rr, {
    apiName: "OpenAI",
    isOpen: u,
    onClose: D,
    onConfirm: L
  }), t[31] = u, t[32] = L, t[33] = O) : O = t[33];
  let F;
  return t[34] !== M || t[35] !== O || t[36] !== f ? (F = XQ(Vv, {
    description: f,
    title: "OpenAI API Key",
    children: [M, O]
  }), t[34] = M, t[35] = O, t[36] = f, t[37] = F) : F = t[37], F;
}
function j9k(e) {
  return e.openAIBaseUrl ?? "";
}
function V9k(e) {
  return e.useOpenAIKey ?? !1;
}