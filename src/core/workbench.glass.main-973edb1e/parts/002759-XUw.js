function XUw(t) {
  const e = BLv(83),
    {
      rows: n,
      enabledModelIds: i,
      onAddCustomModel: r,
      onDuplicateModel: s,
      onRefresh: o,
      onRefreshError: a,
      onRemove: l,
      onToggle: c
    } = t;
  let u;
  e[0] !== i ? (u = () => new Set(i), e[0] = i, e[1] = u) : u = e[1];
  const [d] = rYe(u);
  let h;
  e[2] !== d || e[3] !== n ? (h = qUw(n, d, njw), e[2] = d, e[3] = n, e[4] = h) : h = e[4];
  const p = h;
  let f;
  e[5] !== d || e[6] !== p ? (f = zUw(p, d, tjw), e[5] = d, e[6] = p, e[7] = f) : f = e[7];
  const g = f,
    [_, b] = rYe(""),
    [y, S] = rYe(!1),
    [k, w] = rYe(ejw),
    [T, I] = rYe(JUw),
    [A, P] = rYe(ZUw);
  let M;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (M = new Set(), e[8] = M) : M = e[8];
  const N = U6n(M),
    [O, U] = rYe(!1),
    [j, $] = rYe(""),
    [H, W] = rYe(null),
    z = U6n(null),
    K = U6n(null),
    G = U6n(!1),
    [Y, Q] = rYe(!1),
    X = U6n(!1),
    ee = U6n(!0);
  let te, ie;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (te = () => () => {
    ee.current = !1;
  }, ie = [], e[9] = te, e[10] = ie) : (te = e[9], ie = e[10]), ULv(te, ie);
  let re, se;
  e[11] !== O ? (re = () => {
    if (O) {
      z.current?.focus();
      return;
    }
    G.current && (G.current = !1, K.current?.focus());
  }, se = [O], e[11] = O, e[12] = re, e[13] = se) : (re = e[12], se = e[13]), ULv(re, se);
  let oe;
  if (e[14] !== T || e[15] !== _ || e[16] !== p) {
    e: {
      const ze = _.toLowerCase();
      let ct;
      e[18] !== T ? (ct = xe => !T.has(xe.model.name), e[18] = T, e[19] = ct) : ct = e[19];
      const ht = p.filter(ct);
      if (ze.length === 0) {
        oe = ht;
        break e;
      }
      oe = ht.filter(xe => xe.displayModelName.toLowerCase().includes(ze));
    }
    e[14] = T, e[15] = _, e[16] = p, e[17] = oe;
  } else oe = e[17];
  const le = oe;
  let ce;
  e: {
    if (_.length > 0 || y) {
      ce = le;
      break e;
    }
    let ze;
    if (e[20] !== k || e[21] !== le || e[22] !== g) {
      let ct;
      e[24] !== k || e[25] !== g ? (ct = ht => g.has(ht.model.name) || k.has(ht.model.name), e[24] = k, e[25] = g, e[26] = ct) : ct = e[26], ze = le.filter(ct), e[20] = k, e[21] = le, e[22] = g, e[23] = ze;
    } else ze = e[23];
    ce = ze;
  }
  const ae = ce,
    de = _.length === 0 && !y && le.length > ae.length;
  let ue;
  e[27] !== _ ? (ue = () => {
    W(null), $(_), U(!0);
  }, e[27] = _, e[28] = ue) : ue = e[28];
  const pe = ue;
  let me;
  e[29] === Symbol.for("react.memo_cache_sentinel") ? (me = ze => {
    G.current = ze, U(!1), $(""), W(null);
  }, e[29] = me) : me = e[29];
  const fe = me;
  let be;
  e[30] !== j || e[31] !== r || e[32] !== s || e[33] !== n ? (be = () => {
    if (j.length === 0) return;
    W(null);
    const ze = jUw(j, {
      relaxLengthLimit: Rl.developmentTooling || rR().isInternalUser
    });
    if (!ze.valid) {
      W(ze.error);
      return;
    }
    const ct = ze.trimmed,
      ht = VUw(n.map(QUw), ct);
    if (ht !== void 0) {
      const xe = n.find(lt => lt.model === ht);
      xe !== void 0 && s(xe), fe(!0);
      return;
    }
    r(ct), w(xe => new Set([...xe, ct])), I(xe => {
      const lt = new Set(xe);
      return lt.delete(ct), lt;
    }), fe(!0);
  }, e[30] = j, e[31] = r, e[32] = s, e[33] = n, e[34] = be) : be = e[34];
  const ge = be;
  let _e;
  e[35] !== o || e[36] !== a ? (_e = () => {
    X.current || (X.current = !0, Q(!0), o().catch(a).finally(() => {
      X.current = !1, ee.current && Q(!1);
    }));
  }, e[35] = o, e[36] = a, e[37] = _e) : _e = e[37];
  const Ee = _e;
  let ye;
  e[38] !== l ? (ye = ze => {
    const ct = ze.model.name;
    if (N.current.has(ct)) return;
    const ht = new Set(N.current);
    ht.add(ct), N.current = ht, P(ht), l(ze).then(xe => {
      !xe || !ee.current || (w(lt => {
        const He = new Set(lt);
        return He.delete(ct), He;
      }), I(lt => new Set([...lt, ct])));
    }).finally(() => {
      const xe = new Set(N.current);
      xe.delete(ct), N.current = xe, ee.current && P(xe);
    });
  }, e[38] = l, e[39] = ye) : ye = e[39];
  const Te = ye;
  let Ce;
  e[40] === Symbol.for("react.memo_cache_sentinel") ? (Ce = ze => {
    b(ze.currentTarget.value);
  }, e[40] = Ce) : Ce = e[40];
  let De;
  e[41] !== _ ? (De = i6("span", {
    className: "glass-78zum5 glass-1swdo50 glass-1disphu glass-193iq5w glass-euugli glass-b3r6kr",
    children: i6("input", {
      className: "glass-h8yej3 glass-193iq5w glass-euugli glass-9f619 glass-1ghxrei glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-jb2o0s glass-58daco glass-j3kes1 glass-1j7zaxe glass-1e1y6u3 glass-5y39r4 glass-rkjsv8 glass-jb2p0i glass-4z9k3i glass-37zpob glass-1a2a7pz glass-123j3cw glass-nuq7ks glass-s9asl8 glass-f18ygs",
      "aria-label": "Add or search model",
      autoComplete: "off",
      onChange: Ce,
      placeholder: "Add or search model",
      spellCheck: !1,
      value: _
    })
  }), e[41] = _, e[42] = De) : De = e[42];
  let Re, Me;
  e[43] === Symbol.for("react.memo_cache_sentinel") ? (Re = [$6n.entry, $6n.modelEntry], Me = {
    0: {
      className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1e1y6u3 glass-jbqb8w glass-1mh7f6w glass-1ypdohk glass-1ldx8e glass-1yrsyyn glass-1ug7bdz glass-10b6aqq glass-11iknt3 glass-if65rj"
    },
    1: {
      className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1e1y6u3 glass-jbqb8w glass-1mh7f6w glass-1ldx8e glass-1yrsyyn glass-1ug7bdz glass-10b6aqq glass-11iknt3 glass-if65rj glass-t0e3qv glass-197sbye"
    }
  }, e[43] = Re, e[44] = Me) : (Re = e[43], Me = e[44]);
  const Fe = Me[!!Y << 0],
    we = Y ? "Refreshing model list" : "Refresh model list",
    $e = Y ? "Refreshing..." : "Refresh model list",
    Le = Y ? "spin" : void 0,
    qe = Y ? "loading" : "refresh";
  let Ue;
  e[45] !== Le || e[46] !== qe ? (Ue = i6($t, {
    "aria-hidden": !0,
    color: "secondary",
    modifier: Le,
    name: qe,
    size: 14
  }), e[45] = Le, e[46] = qe, e[47] = Ue) : Ue = e[47];
  let Pe;
  e[48] !== Y || e[49] !== Ee || e[50] !== Fe || e[51] !== we || e[52] !== $e || e[53] !== Ue ? (Pe = i6("button", {
    ...Fe,
    "aria-busy": Y,
    "aria-label": we,
    disabled: Y,
    onClick: Ee,
    title: $e,
    type: "button",
    children: Ue
  }), e[48] = Y, e[49] = Ee, e[50] = Fe, e[51] = we, e[52] = $e, e[53] = Ue, e[54] = Pe) : Pe = e[54];
  let Oe;
  e[55] !== De || e[56] !== Pe ? (Oe = i6(Ys.Entry, {
    className: "settings-models-search",
    label: "",
    labelAccessory: De,
    layout: "row",
    rootStyle: Re,
    children: Pe
  }), e[55] = De, e[56] = Pe, e[57] = Oe) : Oe = e[57];
  let Je;
  e[58] !== ae || e[59] !== i || e[60] !== c || e[61] !== Te || e[62] !== A ? (Je = ae.length === 0 ? i6("div", {
    "aria-live": "polite",
    className: "glass-889kno glass-yfqnmn glass-1a8lsjc glass-nm25rq glass-19aaqeu glass-fifm61",
    children: "No models available"
  }) : ae.map(ze => {
    const ct = ze.model.name,
      ht = A.has(ct);
    return i6(Ys.Entry, {
      className: "settings-model-item",
      label: j6n("span", {
        className: "glass-78zum5 glass-6s0dn4 glass-17d4w8g glass-1swdo50 glass-euugli glass-b3r6kr glass-uxw1ft glass-lyipyv",
        children: [i6(YUw, {
          displayName: ze.displayModelName,
          opacityReduced: ze.isBlockedByAdmin,
          tooltipMarkdown: ze.tooltipMarkdown
        }), ze.isMaxOnly ? i6("span", {
          className: "glass-1rg5ohu glass-2lah0s glass-exx8yu glass-1jyzu15 glass-18d9i69 glass-1x5zllk glass-1e1y6u3 glass-vwhms9 glass-1s688f glass-4b2ntj glass-eq5yr9 glass-11njtxf",
          children: "MAX Only"
        }) : null, ze.isBlockedByAdmin ? i6("span", {
          className: "glass-2lah0s glass-1iog12x glass-3wu3k6 glass-fifm61 glass-1us6l5c",
          children: "(Blocked by admin)"
        }) : null]
      }),
      layout: "row",
      rootStyle: [$6n.entry, $6n.modelEntry],
      children: j6n("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-167g77z glass-1ldx8e",
        children: [i6("span", {
          ...{
            0: {
              className: "glass-9ek82g"
            },
            1: {
              className: "glass-9ek82g glass-byyjgo"
            }
          }[!!ze.isBlockedByAdmin << 0],
          children: i6(Tv, {
            "aria-label": `${ze.displayModelName} enabled`,
            checked: i.has(ct) && !ze.isBlockedByAdmin,
            onCheckedChange: xe => c(ze, xe)
          })
        }), ze.canRemove ? i6("button", {
          ...{
            0: {
              className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1e1y6u3 glass-jbqb8w glass-1mh7f6w glass-1ypdohk glass-1nn3v0j glass-pf9j6y glass-1120s5i glass-j9uezu glass-fifm61 glass-1g77sc7"
            },
            1: {
              className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1e1y6u3 glass-jbqb8w glass-1mh7f6w glass-1nn3v0j glass-pf9j6y glass-1120s5i glass-j9uezu glass-fifm61 glass-1g77sc7 glass-t0e3qv glass-197sbye"
            }
          }[!!ht << 0],
          "aria-busy": ht,
          "aria-label": `Remove ${ze.displayModelName}`,
          disabled: ht,
          onClick: () => Te(ze),
          title: `Remove ${ze.displayModelName}`,
          type: "button",
          children: i6($t, {
            "aria-hidden": !0,
            color: "secondary",
            name: "trash",
            size: 12
          })
        }) : null]
      })
    }, ct);
  }), e[58] = ae, e[59] = i, e[60] = c, e[61] = Te, e[62] = A, e[63] = Je) : Je = e[63];
  let it;
  e[64] !== de || e[65] !== O ? (it = de && !O ? i6("button", {
    className: "glass-78zum5 glass-6s0dn4 glass-h8yej3 glass-9f619 glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-jbqb8w glass-l1v4ol glass-1ypdohk glass-jb2p0i glass-fifm61 glass-dpxx8g glass-1y1aw1k glass-nuq7ks glass-wib8y2 glass-f18ygs",
    onClick: () => S(!0),
    type: "button",
    children: "View All Models"
  }) : null, e[64] = de, e[65] = O, e[66] = it) : it = e[66];
  let rt;
  e[67] !== _.length || e[68] !== pe || e[69] !== O || e[70] !== y ? (rt = !O && (y || _.length > 0) ? j6n("button", {
    className: "glass-78zum5 glass-6s0dn4 glass-h8yej3 glass-9f619 glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-jbqb8w glass-l1v4ol glass-1ypdohk glass-jb2p0i glass-fifm61 glass-dpxx8g glass-1y1aw1k glass-yfqnmn glass-wib8y2 glass-nm25rq",
    onClick: pe,
    ref: K,
    type: "button",
    children: [i6("span", {
      className: "glass-78zum5 glass-6s0dn4 glass-l010v5",
      children: i6($t, {
        "aria-hidden": !0,
        color: "secondary",
        name: "plus",
        size: "sm"
      })
    }), "Add Custom Model"]
  }) : null, e[67] = _.length, e[68] = pe, e[69] = O, e[70] = y, e[71] = rt) : rt = e[71];
  let Ke;
  e[72] !== ge || e[73] !== H || e[74] !== j || e[75] !== O ? (Ke = O ? i6(Ys.Entry, {
    label: "",
    labelAccessory: j6n("span", {
      className: "glass-78zum5 glass-dt5ytf glass-h8yej3 glass-1jnr06f glass-1swdo50",
      children: [i6("input", {
        className: "glass-h8yej3 glass-euugli glass-9f619 glass-1ghxrei glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1ybglj3 glass-llpqwu glass-vvfe9j glass-hhlqh0 glass-1bl94mz glass-rkjsv8 glass-jb2p0i glass-4z9k3i glass-37zpob glass-1a2a7pz glass-123j3cw glass-nuq7ks glass-s9asl8 glass-f18ygs",
        "aria-describedby": H === null ? void 0 : "models-add-model-error",
        "aria-invalid": H !== null,
        "aria-label": "Custom model name",
        autoComplete: "off",
        onChange: ze => {
          $(ze.currentTarget.value), W(null);
        },
        onKeyDown: ze => {
          ze.key === "Enter" ? (ze.preventDefault(), ge()) : ze.key === "Escape" && (ze.preventDefault(), fe(!0));
        },
        placeholder: "Enter model name",
        ref: z,
        spellCheck: !1,
        value: j
      }), H === null ? null : i6("span", {
        className: "glass-13v7rt4 glass-fifm61 glass-1d3mw78",
        id: "models-add-model-error",
        role: "alert",
        children: H
      })]
    }),
    layout: "row",
    rootStyle: $6n.entry,
    children: j6n("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-167g77z glass-1ldx8e",
      children: [i6(Fn, {
        onClick: ge,
        size: "sm",
        variant: "secondary",
        children: "Add"
      }), i6(Fn, {
        onClick: () => fe(!0),
        size: "sm",
        variant: "secondary",
        children: "Cancel"
      })]
    })
  }) : null, e[72] = ge, e[73] = H, e[74] = j, e[75] = O, e[76] = Ke) : Ke = e[76];
  let nt;
  return e[77] !== Oe || e[78] !== Je || e[79] !== it || e[80] !== rt || e[81] !== Ke ? (nt = i6(Cg, {
    bodyBackground: "none",
    children: i6("div", {
      className: "glass-78zum5 glass-dt5ytf glass-kh2ocl glass-7giv3 glass-1pkpdue glass-1ciwos8",
      children: j6n(Ys.Root, {
        accessibleLabel: "Models",
        children: [Oe, Je, it, rt, Ke]
      })
    })
  }), e[77] = Oe, e[78] = Je, e[79] = it, e[80] = rt, e[81] = Ke, e[82] = nt) : nt = e[82], nt;
}
function QUw(t) {
  return t.model;
}
function ZUw() {
  return new Set();
}
function JUw() {
  return new Set();
}
function ejw() {
  return new Set();
}
function tjw(t) {
  return t.model.name;
}
function njw(t) {
  return t.model.name;
}
var $6n,
  ijw = L({
    "models-catalog.react.js"() {
      "use strict";

      E(), Rt(), ym(), lve(), $Uw(), NDs(), $6n = {
        entry: {
          kLKAdn: "glass-z9dl7a",
          kpe85a: "glass-19tmk5i",
          kGO01o: "glass-sag5q8",
          kE3dHu: "glass-zjhap9",
          $$css: !0
        },
        modelEntry: {
          kwnvtZ: "glass-ozqiw3",
          kOIVth: "glass-1v2ro7d",
          $$css: !0
        }
      };
    }
  });
function LDs(t) {
  const {
    modelId: e,
    label: n,
    labelOutsidePicker: i = n
  } = t;
  return {
    name: e,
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
var O9i,
  F9i,
  WDe,
  jLv,
  $Lv,
  HLv,
  Erc,
  WLv = L({
    "subagentModelPickerConstants.js"() {
      "use strict";

      E(), O9i = "default", F9i = "none", WDe = "inherit", jLv = LDs({
        modelId: O9i,
        label: "Reset to default"
      }), $Lv = LDs({
        modelId: O9i,
        label: "Default"
      }), HLv = LDs({
        modelId: F9i,
        label: "Disable",
        labelOutsidePicker: "Disabled"
      }), Erc = LDs({
        modelId: WDe,
        label: "Inherit from parent"
      });
    }
  });
import { c as rjw } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Irc(t) {
  const e = rjw(9),
    n = qO(t, "seenNewParameterValueKeys") ?? xrc,
    i = qO(t, "selectedDismissibleModelBadgeKeys") ?? xrc;
  let r;
  e[0] !== t ? (r = c => {
    MNg(t, c);
  }, e[0] = t, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] !== t ? (o = c => {
    DNg(t, c);
  }, e[2] = t, e[3] = o) : o = e[3];
  const a = o;
  let l;
  return e[4] !== a || e[5] !== s || e[6] !== n || e[7] !== i ? (l = {
    seenNewParameterValueKeys: n,
    onMarkNewParameterValueSeen: s,
    selectedDismissibleModelBadgeKeys: i,
    onMarkDismissibleModelBadgeSelected: a
  }, e[4] = a, e[5] = s, e[6] = n, e[7] = i, e[8] = l) : l = e[8], l;
}
var xrc,
  Arc = L({
    "use-seen-model-parameter-values.react.js"() {
      "use strict";

      E(), VJ(), NNg(), xrc = [];
    }
  });
import { c as sjw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as WBe, jsxs as ODs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ojw(t) {
  const e = sjw(75),
    {
      settingsWorkspace: n
    } = t,
    i = ji(n, Zr),
    r = ji(n, Om),
    s = Qe(ia),
    o = ji(n, yi),
    {
      onMarkDismissibleModelBadgeSelected: a,
      onMarkNewParameterValueSeen: l,
      seenNewParameterValueKeys: c,
      selectedDismissibleModelBadgeKeys: u
    } = Irc(o),
    [d, h] = Kye("subagentModelOverrides"),
    p = t6(s, fjw),
    f = t6(s, mjw),
    g = d.explore,
    _ = g === void 0 || g.mode === "default",
    b = p === !1;
  let y;
  e[0] !== f ? (y = f.map(pjw), e[0] = f, e[1] = y) : y = e[1];
  const S = y;
  let k;
  if (e[2] !== _ || e[3] !== S || e[4] !== r) {
    let ue;
    e[6] !== S ? (ue = me => me.name !== "default" && (!Rl.localMode || dns(me.name, S) !== void 0), e[6] = S, e[7] = ue) : ue = e[7];
    const pe = r.getAvailableDefaultModels().filter(ue).map(hjw);
    k = [_ ? $Lv : jLv, HLv, Erc, ...pe], e[2] = _, e[3] = S, e[4] = r, e[5] = k;
  } else k = e[5];
  const w = k;
  let T;
  e[8] !== b || e[9] !== r ? (T = (ue, pe, me) => {
    if (ue === F9i || ue === WDe) return {
      modelId: ue,
      count: 1,
      parameters: []
    };
    const fe = r.resolveModelNameToCatalog(ue);
    if (Rl.localMode) return {
      modelId: fe,
      count: 1,
      parameters: []
    };
    const be = pe && pe.length > 0 ? pe : r.getModelParameterPreferences(fe)?.parameters;
    return {
      modelId: fe,
      count: 1,
      parameters: be && be.length > 0 ? r.resolveModelParametersForSubmission(fe, be, me ?? b).map(djw) : []
    };
  }, e[8] = b, e[9] = r, e[10] = T) : T = e[10];
  const I = T;
  let A;
  if (e[11] !== g || e[12] !== S || e[13] !== I) {
    e: {
      if (g?.mode === "disabled") {
        let me;
        e[15] !== I ? (me = [I(F9i)], e[15] = I, e[16] = me) : me = e[16], A = me;
        break e;
      }
      if (g?.mode === "inherit") {
        let me;
        e[17] !== I ? (me = [I(WDe)], e[17] = I, e[18] = me) : me = e[18], A = me;
        break e;
      }
      const ue = g?.mode === "model" ? g.modelConfig.selectedModels ?? [] : [];
      if (g?.mode === "model" && ue.length > 0) {
        const [me] = jQt(ue);
        if (Rl.localMode && me !== void 0 && dns(me.modelId, S) === void 0) {
          let fe;
          e[19] !== I ? (fe = [I(WDe)], e[19] = I, e[20] = fe) : fe = e[20], A = fe;
          break e;
        }
        A = me === void 0 ? [] : [I(me.modelId, me.parameters, g.modelConfig.maxMode)];
        break e;
      }
      if (Rl.localMode) {
        let me;
        if (e[21] !== S || e[22] !== I) {
          const fe = dns("grok-4.5", S) ?? WDe;
          me = [I(fe)], e[21] = S, e[22] = I, e[23] = me;
        } else me = e[23];
        A = me;
        break e;
      }
      let pe;
      e[24] !== I ? (pe = [I(O9i)], e[24] = I, e[25] = pe) : pe = e[25], A = pe;
    }
    e[11] = g, e[12] = S, e[13] = I, e[14] = A;
  } else A = e[14];
  const P = A;
  let M;
  e[26] !== P ? (M = P.map(cjw), e[26] = P, e[27] = M) : M = e[27];
  const N = M.join(",");
  let O;
  e[28] !== r ? (O = Object.fromEntries(Object.entries(r.getAllModelParameterPreferences()).map(ljw)), e[28] = r, e[29] = O) : O = e[29];
  const U = O;
  let j;
  e[30] !== i ? (j = ue => {
    i.trackEvent("ide_settings.setting_changed", {
      settingId: "subagent_model",
      section: "agents",
      value: ue
    });
  }, e[30] = i, e[31] = j) : j = e[31];
  const $ = j;
  let H;
  e[32] !== h || e[33] !== d ? (H = ue => {
    h({
      ...d,
      explore: ue
    });
  }, e[32] = h, e[33] = d, e[34] = H) : H = e[34];
  const W = H;
  let z;
  e[35] !== W || e[36] !== $ ? (z = () => {
    W({
      mode: "default"
    }), $("default");
  }, e[35] = W, e[36] = $, e[37] = z) : z = e[37];
  const K = z;
  let G;
  e[38] !== b || e[39] !== K || e[40] !== W || e[41] !== $ ? (G = ue => {
    const [pe] = $Qt(ue).slice(0, 1);
    if (pe === void 0 || pe.modelId === O9i) {
      K();
      return;
    }
    if (pe.modelId === F9i) {
      W({
        mode: "disabled"
      }), $("none");
      return;
    }
    if (pe.modelId === WDe) {
      W({
        mode: "inherit"
      }), $("inherit");
      return;
    }
    W({
      mode: "model",
      modelConfig: {
        modelName: pe.modelId,
        maxMode: b,
        selectedModels: [pe]
      }
    }), $(pe.modelId);
  }, e[38] = b, e[39] = K, e[40] = W, e[41] = $, e[42] = G) : G = e[42];
  const Y = G;
  let Q;
  e[43] !== b ? (Q = b && !Rl.localMode ? WBe(Cs, {
    content: GLv,
    placement: "top",
    children: WBe("button", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-6jxa94 glass-1v9usgg glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1e1y6u3 glass-jbqb8w glass-1mh7f6w glass-if65rj",
      "aria-label": "Max Mode required",
      type: "button",
      children: WBe($t, {
        "aria-hidden": !0,
        color: "secondary",
        name: "question-circle",
        rootStyle: Rrc.helpIcon,
        size: 14
      })
    })
  }) : null, e[43] = b, e[44] = Q) : Q = e[44];
  let X;
  e[45] !== Q ? (X = ODs("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-17d4w8g",
    children: ["Task Models", Q]
  }), e[45] = Q, e[46] = X) : X = e[46];
  let ee;
  e[47] === Symbol.for("react.memo_cache_sentinel") ? (ee = ODs("div", {
    className: "glass-78zum5 glass-1cqoux5 glass-j7b4s5 glass-dt5ytf glass-12mrbbr glass-1ifrov1 glass-euugli glass-193iq5w glass-b3r6kr",
    children: [ODs("p", {
      className: "glass-78zum5 glass-6s0dn4 glass-1a02dak glass-1jnr06f glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-b3r6kr glass-1wd3ewq glass-4z9k3i glass-20ajya glass-d4r4e8 glass-lyipyv",
      children: ["Explore Subagent Model", WBe(Cs, {
        content: qLv,
        placement: "top",
        children: WBe("button", {
          className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-6jxa94 glass-1v9usgg glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1e1y6u3 glass-jbqb8w glass-1mh7f6w glass-if65rj",
          "aria-label": "About the default Explore model",
          type: "button",
          children: WBe($t, {
            "aria-hidden": !0,
            color: "secondary",
            name: "question-circle",
            rootStyle: Rrc.helpIcon,
            size: 14
          })
        })
      })]
    }), WBe("p", {
      className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-19aaqeu glass-4z9k3i glass-20ajya glass-d4r4e8 glass-1mzt3pk",
      children: "Choose a model or use the cost- and availability-aware default"
    })]
  }), e[47] = ee) : ee = e[47];
  const te = w.length === 0;
  let ie;
  e[48] !== r ? (ie = r.getModelPickerDisplayConfiguration(), e[48] = r, e[49] = ie) : ie = e[49];
  let re;
  e[50] === Symbol.for("react.memo_cache_sentinel") ? (re = UQt({
    hideMaxToggle: !0,
    isLocalMode: Rl.localMode,
    isMaxModeRequired: !1,
    shouldConfirmMaxMode: !1
  }), e[50] = re) : re = e[50];
  let se;
  e[51] !== K ? (se = ue => {
    ue && K();
  }, e[51] = K, e[52] = se) : se = e[52];
  let oe;
  e[53] !== r ? (oe = ue => r.clearModelParameterPreferences(ue), e[53] = r, e[54] = oe) : oe = e[54];
  let le;
  e[55] !== r ? (le = (ue, pe) => r.setModelParameterPreferences(ue, pe), e[55] = r, e[56] = le) : le = e[56];
  const ce = _ ? `default:${N}` : N;
  let ae;
  e[57] !== P || e[58] !== a || e[59] !== l || e[60] !== w || e[61] !== U || e[62] !== c || e[63] !== u || e[64] !== Y || e[65] !== te || e[66] !== ie || e[67] !== se || e[68] !== oe || e[69] !== le || e[70] !== ce ? (ae = WBe("div", {
    className: "glass-78zum5 glass-dt5ytf glass-kh2ocl glass-7giv3 glass-1pkpdue glass-1ciwos8",
    children: ODs("div", {
      className: "glass-1n2onr6 glass-78zum5 glass-1q0g3np glass-q9anqm glass-1a02dak glass-1cy8zhl glass-kh2ocl glass-1c1vhfx glass-maz00 glass-z9dl7a glass-19tmk5i glass-sag5q8 glass-zjhap9",
      "aria-label": "Task Models",
      id: s_l,
      role: "group",
      children: [ee, WBe("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-kh2ocl glass-3psx0u glass-yo0tda glass-1q0g3np glass-167g77z glass-13a6bvl glass-1khlpw glass-1ifrov1",
        children: WBe(v0s, {
          disabled: te,
          displayConfiguration: ie,
          enableMultiModel: !1,
          hideAutoToggle: !0,
          maxModeControlPolicy: re,
          initialAutoMode: !1,
          initialMaxMode: !1,
          initialMultiModelMode: !1,
          initialSelections: P,
          maxModelCount: 1,
          models: w,
          onAutoModeChange: se,
          onClearParameterPreferences: oe,
          onMarkDismissibleModelBadgeSelected: a,
          onMarkNewParameterValueSeen: l,
          onMaxModeChange: ajw,
          onParameterPreferencesChange: le,
          onSelectionChange: Y,
          pickerResetKey: ce,
          placement: "bottom-end",
          savedModelParameters: U,
          seenNewParameterValueKeys: c,
          selectedDismissibleModelBadgeKeys: u,
          showMaxBadgeInTrigger: !1
        })
      })]
    })
  }), e[57] = P, e[58] = a, e[59] = l, e[60] = w, e[61] = U, e[62] = c, e[63] = u, e[64] = Y, e[65] = te, e[66] = ie, e[67] = se, e[68] = oe, e[69] = le, e[70] = ce, e[71] = ae) : ae = e[71];
  let de;
  return e[72] !== X || e[73] !== ae ? (de = WBe(Cg, {
    bodyBackground: "none",
    title: X,
    children: ae
  }), e[72] = X, e[73] = ae, e[74] = de) : de = e[74], de;
}
function ajw() {}
function ljw(t) {
  const [e, n] = t;
  return [e, n.parameters];
}
function cjw(t) {
  return `${t.modelId}:${t.parameters.map(ujw).join("|")}`;
}
function ujw(t) {
  return `${t.id}=${t.value}`;
}
function djw(t) {
  return {
    id: t.id,
    value: t.value
  };
}
function hjw(t) {
  return Rl.localMode ? {
    ...t,
    parameterDefinitions: [],
    variants: []
  } : t;
}
function pjw(t) {
  return {
    id: t
  };
}
function mjw(t) {
  return [...(t.localProviderAgentModelIds ?? [])];
}
function fjw(t) {
  return t.hasTokenBasedPricing;
}
var GLv,
  qLv,
  Rrc,
  gjw = L({
    "models-explore-subagent-section.react.js"() {
      "use strict";

      E(), Rt(), ym(), Ja(), SJt(), _0s(), Kle(), sKe(), WLv(), Ss(), wYm(), qf(), ven(), jDe(), Arc(), Nc(), er(), GLv = "Subagent model overrides will only be used in Max Mode", qLv = "Default chooses an Explore model based on availability and cost", Rrc = {
        helpIcon: {
          k1xSpc: "glass-1lliihq",
          kzqmXN: "glass-6jxa94",
          kZKoxP: "glass-1v9usgg",
          $$css: !0
        }
      };
    }
  });
import { c as H6n } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Prc, useState as Mrc } from "./react-runtime/react/esm-index-production.js";
import { jsx as B9i, jsxs as p2t } from "./react-runtime/react/esm-jsx-runtime-production.js";
function FDs(t) {
  const e = H6n(21),
    {
      apiName: n,
      isOpen: i,
      onClose: r,
      onConfirm: s
    } = t;
  let o;
  e[0] !== r ? (o = g => {
    g || r();
  }, e[0] = r, e[1] = o) : o = e[1];
  const a = `Enable ${n} API Key`;
  let l;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = B9i(xr.Close, {}), e[2] = l) : l = e[2];
  let c;
  e[3] !== a ? (c = B9i(xr.Header, {
    title: a,
    children: l
  }), e[3] = a, e[4] = c) : c = e[4];
  let u;
  e[5] !== n ? (u = p2t(xr.Content, {
    rootStyle: VLv.dialogBody,
    children: ["Are you sure you want to enable your own ", n, " API key? Several of Cursor's features require custom models (Tab, Apply from Chat, Agent), which cannot be billed to an API key."]
  }), e[5] = n, e[6] = u) : u = e[6];
  let d;
  e[7] !== r ? (d = B9i(Fn, {
    onClick: r,
    size: "sm",
    variant: "secondary",
    children: "Cancel"
  }), e[7] = r, e[8] = d) : d = e[8];
  let h;
  e[9] !== n || e[10] !== s ? (h = p2t(Fn, {
    onClick: s,
    size: "sm",
    variant: "primary",
    children: ["Enable ", n, " API Key"]
  }), e[9] = n, e[10] = s, e[11] = h) : h = e[11];
  let p;
  e[12] !== d || e[13] !== h ? (p = p2t(xr.Footer, {
    children: [d, h]
  }), e[12] = d, e[13] = h, e[14] = p) : p = e[14];
  let f;
  return e[15] !== i || e[16] !== o || e[17] !== c || e[18] !== u || e[19] !== p ? (f = p2t(xr, {
    onOpenChange: o,
    open: i,
    size: "sm",
    children: [c, u, p]
  }), e[15] = i, e[16] = o, e[17] = c, e[18] = u, e[19] = p, e[20] = f) : f = e[20], f;
}
function Drc(t) {
  const e = H6n(3),
    {
      children: n,
      onClick: i
    } = t;
  let r;
  return e[0] !== n || e[1] !== i ? (r = B9i("button", {
    className: "glass-t0psk2 glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-jbqb8w glass-l1v4ol glass-1ypdohk glass-ln7xf2",
    onClick: i,
    type: "button",
    children: n
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
function vjw(t) {
  const e = H6n(17),
    {
      apiName: n,
      dismissed: i,
      onDismiss: r,
      onTurnOff: s,
      useProviderKey: o
    } = t,
    {
      membershipType: a,
      subscriptionStatus: l
    } = c2t();
  if (!WUw({
    dismissed: i,
    membershipType: a,
    useProviderKey: o
  })) return null;
  let c;
  e[0] !== a || e[1] !== l ? (c = GUw({
    membershipType: a,
    subscriptionStatus: l
  }), e[0] = a, e[1] = l, e[2] = c) : c = e[2];
  let u;
  e[3] !== n || e[4] !== c ? (u = p2t("span", {
    children: ["With your Cursor ", c, "subscription, you do not need to use your own ", n, " key!"]
  }), e[3] = n, e[4] = c, e[5] = u) : u = e[5];
  let d;
  e[6] !== r ? (d = B9i(Fn, {
    onClick: r,
    size: "sm",
    variant: "secondary",
    children: "Dismiss"
  }), e[6] = r, e[7] = d) : d = e[7];
  let h;
  e[8] !== n || e[9] !== s ? (h = p2t(Fn, {
    onClick: s,
    size: "sm",
    variant: "primary",
    children: ["Turn Off ", n, " Key"]
  }), e[8] = n, e[9] = s, e[10] = h) : h = e[10];
  let p;
  e[11] !== d || e[12] !== h ? (p = p2t("span", {
    className: "glass-78zum5 glass-6s0dn4 glass-13a6bvl glass-1jnr06f glass-12y6twl glass-ee5nap",
    children: [d, h]
  }), e[11] = d, e[12] = h, e[13] = p) : p = e[13];
  let f;
  return e[14] !== u || e[15] !== p ? (f = p2t("span", {
    className: "glass-78zum5 glass-dt5ytf glass-195vfkc glass-1e56ztr glass-1yrsyyn glass-y13l1i glass-10b6aqq glass-163pfp glass-178xt8z glass-s1s249 glass-so031l glass-c8hjz9 glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-6ubu9e glass-16efice glass-11ri6pq glass-8cwlsr glass-1e1y6u3 glass-102oo0g glass-1jdifae glass-fifm61",
    children: [u, p]
  }), e[14] = u, e[15] = p, e[16] = f) : f = e[16], f;
}
function zLv(t) {
  const e = H6n(5);
  let n;
  e[0] !== t ? (n = () => t.openAIKey() ?? null, e[0] = t, e[1] = n) : n = e[1];
  const [i, r] = Mrc(n);
  let s, o;
  return e[2] !== t ? (s = () => (t.addOpenAIKeyChangedListener(r), () => t.removeOpenAIKeyChangedListener(r)), o = [t], e[2] = t, e[3] = s, e[4] = o) : (s = e[3], o = e[4]), Prc(s, o), i;
}
function _jw(t) {
  const e = H6n(5);
  let n;
  e[0] !== t ? (n = () => t.claudeKey() ?? null, e[0] = t, e[1] = n) : n = e[1];
  const [i, r] = Mrc(n);
  let s, o;
  return e[2] !== t ? (s = () => (t.addClaudeKeyChangedListener(r), () => t.removeClaudeKeyChangedListener(r)), o = [t], e[2] = t, e[3] = s, e[4] = o) : (s = e[3], o = e[4]), Prc(s, o), i;
}
function bjw(t) {
  const e = H6n(5);
  let n;
  e[0] !== t ? (n = () => t.googleKey() ?? null, e[0] = t, e[1] = n) : n = e[1];
  const [i, r] = Mrc(n);
  let s, o;
  return e[2] !== t ? (s = () => (t.addGoogleKeyChangedListener(r), () => t.removeGoogleKeyChangedListener(r)), o = [t], e[2] = t, e[3] = s, e[4] = o) : (s = e[3], o = e[4]), Prc(s, o), i;
}
var VLv,
  yjw = L({
    "models-provider-controls.react.js"() {
      "use strict";

      E(), Rt(), NDs(), yen(), VLv = {
        dialogBody: {
          kLWn49: "glass-37zpob",
          $$css: !0
        }
      };
    }
  });
import { c as W6n } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as KLv, useEffect as YLv, useRef as XLv, useState as BDs } from "./react-runtime/react/esm-index-production.js";
import { jsx as Ay, Fragment as G6n, jsxs as Sce } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Sjw(t) {
  const e = W6n(38),
    {
      settingsWorkspace: n
    } = t,
    i = Qe(ts),
    r = ji(n, oc),
    s = Qe(ia),
    o = zLv(i),
    a = t6(s, wjw),
    l = t6(s, kjw),
    c = l.length > 0,
    [u, d] = BDs(!1);
  let h;
  e[0] !== s ? (h = N => {
    s.setApplicationUserPersistentStorage("useOpenAIKey", N);
  }, e[0] = s, e[1] = h) : h = e[1];
  const p = h;
  let f;
  e[2] !== r ? (f = Sce(G6n, {
    children: ["You can put in", " ", Ay(Drc, {
      onClick: () => {
        r.open("https://platform.openai.com/account/api-keys");
      },
      children: "your OpenAI key"
    }), " ", "to use OpenAI models at cost."]
  }), e[2] = r, e[3] = f) : f = e[3];
  let g;
  e[4] !== i || e[5] !== p ? (g = N => {
    i.storeOpenAIKey(N), N.length === 0 && p(!1);
  }, e[4] = i, e[5] = p, e[6] = g) : g = e[6];
  const _ = o ?? "";
  let b;
  e[7] !== g || e[8] !== _ ? (b = Ay(Ys.Entry, {
    label: "API Key",
    layout: "row",
    children: Ay(Yye, {
      ariaLabel: "OpenAI API key",
      onCommit: g,
      persistedValue: _,
      placeholder: "Enter API key",
      type: "password"
    })
  }), e[7] = g, e[8] = _, e[9] = b) : b = e[9];
  let y;
  e[10] !== a || e[11] !== o?.length || e[12] !== p ? (y = o?.length ? Ay(Ys.Entry, {
    description: "Secret saved",
    label: "Use OpenAI API Key",
    children: Ay(GA, {
      checked: a,
      onCheckedChange: N => N ? d(!0) : p(!1)
    })
  }) : null, e[10] = a, e[11] = o?.length, e[12] = p, e[13] = y) : y = e[13];
  let S;
  e[14] !== s ? (S = N => {
    s.setApplicationUserPersistentStorage("openAIBaseUrl", N ? "https://api.openai.com/v1" : null);
  }, e[14] = s, e[15] = S) : S = e[15];
  let k;
  e[16] !== c || e[17] !== S ? (k = Ay(Ys.Entry, {
    description: "Change the base URL for OpenAI API requests.",
    label: "Override OpenAI Base URL",
    children: Ay(GA, {
      checked: c,
      onCheckedChange: S
    })
  }), e[16] = c, e[17] = S, e[18] = k) : k = e[18];
  let w;
  e[19] !== c || e[20] !== l || e[21] !== s ? (w = c ? Ay(Ys.Entry, {
    label: "Base URL",
    layout: "row",
    children: Ay(Yye, {
      ariaLabel: "OpenAI base URL",
      onCommit: N => {
        const O = N.trim();
        s.setApplicationUserPersistentStorage("openAIBaseUrl", O.length > 0 ? O : null);
      },
      persistedValue: l,
      placeholder: "https://api.openai.com/v1"
    })
  }) : null, e[19] = c, e[20] = l, e[21] = s, e[22] = w) : w = e[22];
  let T;
  e[23] !== b || e[24] !== y || e[25] !== k || e[26] !== w ? (T = Sce(Ys.Root, {
    accessibleLabel: "OpenAI API Key",
    children: [b, y, k, w]
  }), e[23] = b, e[24] = y, e[25] = k, e[26] = w, e[27] = T) : T = e[27];
  let I;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (I = () => d(!1), e[28] = I) : I = e[28];
  let A;
  e[29] !== p ? (A = () => {
    p(!0), d(!1);
  }, e[29] = p, e[30] = A) : A = e[30];
  let P;
  e[31] !== u || e[32] !== A ? (P = Ay(FDs, {
    apiName: "OpenAI",
    isOpen: u,
    onClose: I,
    onConfirm: A
  }), e[31] = u, e[32] = A, e[33] = P) : P = e[33];
  let M;
  return e[34] !== T || e[35] !== P || e[36] !== f ? (M = Sce(Cg, {
    description: f,
    title: "OpenAI API Key",
    children: [T, P]
  }), e[34] = T, e[35] = P, e[36] = f, e[37] = M) : M = e[37], M;
}
function kjw(t) {
  return t.openAIBaseUrl ?? "";
}
function wjw(t) {
  return t.useOpenAIKey ?? !1;
}