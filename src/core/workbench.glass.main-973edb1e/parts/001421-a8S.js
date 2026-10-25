function a8S(t) {
  const e = ZGr(24),
    {
      plugin: n,
      currentStatus: i,
      onStatusChange: r,
      onConfigure: s,
      onEditMcpConfig: o,
      onToggleRemoval: a
    } = t;
  let l;
  e[0] !== n ? (l = Dyi(n), e[0] = n, e[1] = l) : l = e[1];
  const c = l !== void 0;
  let u;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (u = TA(mn.Trigger, {
    children: TA(co, {
      icon: "kebab-horizontal",
      size: "md",
      iconSize: "base",
      variant: "ghost",
      "aria-label": "Plugin options"
    })
  }), e[2] = u) : u = e[2];
  const d = `${n.displayName || n.name} options`;
  let h;
  e[3] !== r ? (h = k => r(k), e[3] = r, e[4] = h) : h = e[4];
  let p;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (p = zPp.map(l8S), e[5] = p) : p = e[5];
  let f;
  e[6] !== i || e[7] !== h ? (f = TA(mn.Section, {
    title: "Team Access",
    children: TA(mn.RadioGroup, {
      "aria-label": "Team Access",
      value: i,
      onValueChange: h,
      children: p
    })
  }), e[6] = i, e[7] = h, e[8] = f) : f = e[8];
  let g;
  e[9] !== c || e[10] !== s ? (g = c && TA(mn.Item, {
    onSelect: s,
    children: "Configure"
  }), e[9] = c, e[10] = s, e[11] = g) : g = e[11];
  let _;
  e[12] !== o ? (_ = o !== void 0 && TA(mn.Item, {
    onSelect: o,
    children: "Edit MCP config"
  }), e[12] = o, e[13] = _) : _ = e[13];
  let b;
  e[14] !== a ? (b = TA(mn.Item, {
    onSelect: a,
    children: "Remove"
  }), e[14] = a, e[15] = b) : b = e[15];
  let y;
  e[16] !== g || e[17] !== _ || e[18] !== b ? (y = uFe(mn.Section, {
    title: "Plugin Settings",
    children: [g, _, b]
  }), e[16] = g, e[17] = _, e[18] = b, e[19] = y) : y = e[19];
  let S;
  return e[20] !== y || e[21] !== d || e[22] !== f ? (S = uFe(mn, {
    children: [u, uFe(mn.Content, {
      "aria-label": d,
      children: [f, y]
    })]
  }), e[20] = y, e[21] = d, e[22] = f, e[23] = S) : S = e[23], S;
}
function l8S(t) {
  return TA(mn.RadioItem, {
    value: t,
    closeOnSelect: !0,
    children: Ayi[t]
  }, t);
}
function c8S(t) {
  const e = ZGr(7),
    {
      marked: n,
      onToggle: i
    } = t,
    r = n ? "arrow-u-up-left" : "trash",
    s = n ? "secondary" : "danger",
    o = n ? "Undo remove" : "Remove plugin";
  let a;
  e[0] !== i ? (a = c => {
    c.stopPropagation(), i();
  }, e[0] = i, e[1] = a) : a = e[1];
  let l;
  return e[2] !== r || e[3] !== s || e[4] !== o || e[5] !== a ? (l = TA(co, {
    icon: r,
    size: "md",
    iconSize: "base",
    variant: "ghost",
    tone: s,
    "aria-label": o,
    onClick: a
  }), e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = l) : l = e[6], l;
}
function u8S(t) {
  const e = ZGr(22),
    {
      schema: n,
      values: i,
      onChange: r,
      error: s,
      isSaving: o,
      onCancel: a,
      onSave: l
    } = t;
  let c;
  e[0] !== r || e[1] !== n || e[2] !== i ? (c = TA(fLa, {
    schema: n,
    values: i,
    onChange: r
  }), e[0] = r, e[1] = n, e[2] = i, e[3] = c) : c = e[3];
  let u;
  e[4] !== s ? (u = s !== null && TA("p", {
    ...yn(wCn),
    children: s
  }), e[4] = s, e[5] = u) : u = e[5];
  let d;
  e[6] !== o || e[7] !== a ? (d = TA(Fn, {
    variant: "text",
    size: "md",
    onClick: a,
    disabled: o,
    children: "Cancel"
  }), e[6] = o, e[7] = a, e[8] = d) : d = e[8];
  let h;
  e[9] !== o ? (h = o ? uFe("span", {
    ...yn(kyi),
    children: [TA(fwt, {
      size: 12
    }), "Saving..."]
  }) : "Save", e[9] = o, e[10] = h) : h = e[10];
  let p;
  e[11] !== o || e[12] !== l || e[13] !== h ? (p = TA(Fn, {
    variant: "primary",
    tone: "monochrome",
    size: "md",
    onClick: l,
    disabled: o,
    children: h
  }), e[11] = o, e[12] = l, e[13] = h, e[14] = p) : p = e[14];
  let f;
  e[15] !== d || e[16] !== p ? (f = uFe("div", {
    className: "ui-78zum5 ui-13a6bvl ui-167g77z",
    children: [d, p]
  }), e[15] = d, e[16] = p, e[17] = f) : f = e[17];
  let g;
  return e[18] !== c || e[19] !== u || e[20] !== f ? (g = uFe("div", {
    className: "ui-78zum5 ui-dt5ytf ui-1v2ro7d ui-1iorvi4 ui-1xpa7k ui-jkvuk6 ui-1uhho1l",
    children: [c, u, f]
  }), e[18] = c, e[19] = u, e[20] = f, e[21] = g) : g = e[21], g;
}
var zPp,
  d8S = L({
    "ManageTeamMarketplacePluginList.js"() {
      "use strict";

      E(), Za(), WGr(), W7S(), BPp(), uLa(), UGr(), Ist(), vLa(), byi(), Uhe(), nL(), y2(), n$(), Sw(), zPp = ["available", "default", "required"];
    }
  });
import { jsx as S2, jsxs as MGe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as VPp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as ZWt, useRef as h8S, useEffect as p8S } from "./react-runtime/react/esm-index-production.js";
function KPp(t) {
  const e = (t.directoryGroupIds ?? []).map(i => Number(i)),
    n = t.accessGrants ?? [];
  return {
    mode: e.length === 0 ? "all" : "selected",
    selectedIds: e,
    autoReindex: t.autoReindex ?? !1,
    allowUserPublish: t.allowUserPublish ?? !0,
    originDistributionEnabled: nqr(t.distributionGitUrl),
    organizationGroupIds: n.filter(i => i.principalKind === "GROUP").map(i => i.principalId),
    preservedGrants: n.filter(i => i.principalKind !== "GROUP")
  };
}
function YPp(t) {
  return [...t.preservedGrants, ...t.organizationGroupIds.map(e => ({
    principalKind: "GROUP",
    principalId: e
  }))];
}
function JGr(t, e, n) {
  const i = n?.enableAccessGrants ?? !1,
    r = {},
    s = YPp(e),
    o = t.mode === "all" ? [] : [...t.selectedIds].sort((h, p) => h - p),
    a = e.mode === "all" ? [] : [...e.selectedIds].sort((h, p) => h - p);
  (o.length !== a.length || o.some((h, p) => h !== a[p])) && (r.directoryGroupIds = o, i && s.length > 0 && (r.accessGrants = t.preservedGrants, e.organizationGroupIds.length > 0 && (r.syncAccessGrants = !0))), t.autoReindex !== e.autoReindex && (r.autoReindex = t.autoReindex), t.allowUserPublish !== e.allowUserPublish && (r.allowUserPublish = t.allowUserPublish), t.originDistributionEnabled !== e.originDistributionEnabled && (r.originDistributionEnabled = t.originDistributionEnabled);
  const c = [...t.organizationGroupIds].sort(),
    u = [...e.organizationGroupIds].sort(),
    d = c.length !== u.length || c.some((h, p) => h !== u[p]);
  if (i && d) {
    r.directoryGroupIds = [];
    const h = YPp(t);
    r.accessGrants = h, r.syncAccessGrants = !0;
  }
  return r;
}
function XPp(t) {
  const e = t.mode === "all" ? [] : [...t.selectedIds].sort((n, i) => n - i);
  return `${t.mode}:${e.join(",")}`;
}
function QPp(t, e) {
  return XPp(t) !== XPp(e);
}
function eqr(t, e) {
  return QPp(t, e);
}
function tqr(t, e) {
  const n = [...t.organizationGroupIds].sort(),
    i = [...e.organizationGroupIds].sort();
  return n.length !== i.length || n.some((r, s) => r !== i[s]);
}
function m8S(t, e, n) {
  return tqr(t, e) ? n?.enableAccessGrants === !0 ? !0 : !eqr(t, e) : !1;
}
function _La(t, e, n) {
  return m8S(t, e, n) || eqr(t, e) || t.autoReindex !== e.autoReindex || t.allowUserPublish !== e.allowUserPublish || t.originDistributionEnabled !== e.originDistributionEnabled ? !0 : !ZPp(JGr(t, e, n));
}
function ZPp(t) {
  return t.directoryGroupIds === void 0 && t.autoReindex === void 0 && t.allowUserPublish === void 0 && t.originDistributionEnabled === void 0 && t.accessGrants === void 0 && t.syncAccessGrants === void 0;
}
function f8S(t) {
  return t.autoReindex !== void 0 && t.directoryGroupIds === void 0 && t.allowUserPublish === void 0 && t.originDistributionEnabled === void 0 && t.accessGrants === void 0 && t.syncAccessGrants === void 0;
}
function JPp(t) {
  return t.directoryGroupIds === void 0 && t.accessGrants === void 0 && t.syncAccessGrants === void 0 && (t.autoReindex !== void 0 || t.allowUserPublish !== void 0 || t.originDistributionEnabled !== void 0);
}
function bLa(t) {
  if (t === void 0 || t.trim() === "") return !1;
  let e = t.trim();
  jga(e) && (e = $ga(e));
  try {
    const n = new URL(e.includes("://") ? e : `https://${e}`),
      i = n.hostname,
      r = i.toLowerCase();
    return B4h(i) || D5r(i) || r.includes("bitbucket") || Kga(i) || r.includes("azure") && r.includes("dev") || r.includes("gitea") || r.includes("codeberg") ? !1 : n.pathname.split("/").filter(Boolean).length >= 2;
  } catch {
    return !1;
  }
}
function g8S(t, e, n = [], i = {
  mode: "all",
  selectedIds: []
}, r = !1) {
  if (!r || e.mode === "selected" && e.selectedIds.length > 0 || QPp(e, i)) return !1;
  const o = e.organizationGroupIds.length > 0,
    a = n.length > 0;
  return (t?.length ?? 0) > 0 || o || a;
}
function nqr(t) {
  return t !== void 0 && t !== "";
}
function v8S(t, e) {
  const n = new Map((t ?? []).map(i => [i.id, i]));
  for (const i of e) n.has(i) || n.set(i, {
    id: i,
    name: `Group ${i}`,
    memberCount: 0
  });
  return [...n.values()];
}
function eMp(t) {
  const e = VPp(149),
    {
      teamName: n,
      directoryGroups: i,
      organizationGroups: r,
      enableAccessGrants: s,
      value: o,
      savedOrganizationGroupIds: a,
      savedScimSelection: l,
      onChange: c,
      onReindex: u,
      repositoryUrl: d,
      onDeleteMarketplace: h,
      onPreviewMcpImpact: p,
      disabled: f,
      cellClassName: g,
      hasGitUrl: _,
      showAllowUserPublish: b,
      allowUserPublishCallout: y,
      supportsOriginDistribution: S,
      originDistribution: k
    } = t,
    w = s === void 0 ? !1 : s;
  let T;
  e[0] !== a ? (T = a === void 0 ? [] : a, e[0] = a, e[1] = T) : T = e[1];
  const I = T;
  let A;
  e[2] !== l ? (A = l === void 0 ? {
    mode: "all",
    selectedIds: []
  } : l, e[2] = l, e[3] = A) : A = e[3];
  const P = A,
    M = _ === void 0 ? !0 : _,
    N = b === void 0 ? !1 : b,
    O = S === void 0 ? !0 : S,
    [U, j] = ZWt(!1),
    [$, H] = ZWt(!1),
    [W, z] = ZWt(!1);
  let K;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (K = [], e[4] = K) : K = e[4];
  const [G, Y] = ZWt(K),
    X = eL()?.parentElement ?? null,
    [ee, te] = ZWt(!1),
    [ie, re] = ZWt(!1),
    [se, oe] = ZWt(null);
  let le;
  if (e[5] !== d) {
    const hi = d?.trim(),
      Ai = hi !== void 0 && jga(hi) ? $ga(hi) : hi;
    le = Ai !== void 0 && fyi(Ai) ? Ai : void 0, e[5] = d, e[6] = le;
  } else le = e[6];
  const ce = le,
    ae = h8S(null);
  let de, ue;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (de = () => () => {
    ae.current !== null && window.clearTimeout(ae.current);
  }, ue = [], e[7] = de, e[8] = ue) : (de = e[7], ue = e[8]), p8S(de, ue);
  let pe;
  e[9] !== w || e[10] !== c || e[11] !== o ? (pe = hi => {
    const Ai = o.selectedIds.includes(hi) ? o.selectedIds.filter(Ci => Ci !== hi) : [...o.selectedIds, hi];
    c({
      ...o,
      selectedIds: Ai,
      mode: Ai.length === 0 ? "all" : "selected",
      ...(w && Ai.length === 0 ? {
        organizationGroupIds: []
      } : {})
    });
  }, e[9] = w, e[10] = c, e[11] = o, e[12] = pe) : pe = e[12];
  const me = pe;
  let fe;
  e[13] !== w || e[14] !== c || e[15] !== o ? (fe = () => {
    c({
      ...o,
      selectedIds: [],
      mode: "all",
      ...(w ? {
        organizationGroupIds: []
      } : {})
    });
  }, e[13] = w, e[14] = c, e[15] = o, e[16] = fe) : fe = e[16];
  const be = fe;
  let ge;
  e[17] !== c || e[18] !== o ? (ge = hi => {
    const Ai = o.organizationGroupIds.includes(hi) ? o.organizationGroupIds.filter(Ci => Ci !== hi) : [...o.organizationGroupIds, hi];
    c({
      ...o,
      organizationGroupIds: Ai
    });
  }, e[17] = c, e[18] = o, e[19] = ge) : ge = e[19];
  const _e = ge;
  let Ee;
  e[20] !== c || e[21] !== o ? (Ee = () => {
    c({
      ...o,
      organizationGroupIds: []
    });
  }, e[20] = c, e[21] = o, e[22] = Ee) : Ee = e[22];
  const ye = Ee;
  let Te;
  e[23] !== c || e[24] !== o ? (Te = hi => {
    c({
      ...o,
      autoReindex: hi
    });
  }, e[23] = c, e[24] = o, e[25] = Te) : Te = e[25];
  const Ce = Te;
  let De;
  e[26] !== c || e[27] !== o ? (De = hi => {
    c({
      ...o,
      allowUserPublish: hi
    });
  }, e[26] = c, e[27] = o, e[28] = De) : De = e[28];
  const Re = De,
    Me = o.allowUserPublish ? void 0 : y;
  let Fe;
  e[29] !== c || e[30] !== o ? (Fe = hi => {
    c({
      ...o,
      originDistributionEnabled: hi
    });
  }, e[29] = c, e[30] = o, e[31] = Fe) : Fe = e[31];
  const we = Fe;
  let $e;
  e[32] !== p ? ($e = async () => {
    if (p !== void 0) {
      z(!0);
      try {
        Y(await p());
      } catch {
        Y([]);
      }
      z(!1);
    } else Y([]);
    j(!0);
  }, e[32] = p, e[33] = $e) : $e = e[33];
  const Le = $e;
  let qe;
  e[34] !== h ? (qe = async () => {
    H(!0);
    try {
      await h(), j(!1);
    } catch (hi) {
      const Ai = hi;
      throw H(!1), Ai;
    }
    H(!1);
  }, e[34] = h, e[35] = qe) : qe = e[35];
  const Ue = qe;
  let Pe;
  e[36] !== u ? (Pe = async () => {
    re(!1), oe(null), ae.current !== null && (window.clearTimeout(ae.current), ae.current = null), te(!0);
    try {
      await u(), re(!0), ae.current = window.setTimeout(() => {
        re(!1), ae.current = null;
      }, 2500);
    } catch (hi) {
      const Ai = hi;
      oe(Ai instanceof Error ? Ai.message : "Failed to refresh marketplace.");
    }
    te(!1);
  }, e[36] = u, e[37] = Pe) : Pe = e[37];
  const Oe = Pe,
    Je = f || $;
  let it;
  e[38] !== w || e[39] !== r || e[40] !== I || e[41] !== P || e[42] !== o ? (it = g8S(r, o, I, P, w), e[38] = w, e[39] = r, e[40] = I, e[41] = P, e[42] = o, e[43] = it) : it = e[43];
  const rt = it;
  let Ke;
  e[44] !== r || e[45] !== I || e[46] !== o.organizationGroupIds ? (Ke = v8S(r, [...I, ...o.organizationGroupIds]), e[44] = r, e[45] = I, e[46] = o.organizationGroupIds, e[47] = Ke) : Ke = e[47];
  const nt = Ke;
  let ze;
  e[48] === Symbol.for("react.memo_cache_sentinel") ? (ze = S2("h3", {
    className: "ui-1wm8ruf ui-20ajya ui-spwq11 ui-19aaqeu ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-exx8yu ui-y13l1i ui-18d9i69 ui-163pfp",
    children: "Marketplace Settings"
  }), e[48] = ze) : ze = e[48];
  let ct;
  e[49] !== se ? (ct = se && S2("p", {
    ...yn(wCn),
    children: se
  }), e[49] = se, e[50] = ct) : ct = e[50];
  let ht;
  e[51] === Symbol.for("react.memo_cache_sentinel") ? (ht = yn(GNa), e[51] = ht) : ht = e[51];
  let xe;
  e[52] !== i || e[53] !== be || e[54] !== ye || e[55] !== me || e[56] !== _e || e[57] !== Je || e[58] !== rt || e[59] !== nt || e[60] !== n || e[61] !== o.organizationGroupIds || e[62] !== o.selectedIds ? (xe = rt ? S2(VWt, {
    directoryGroups: nt.map(_8S),
    selectedGroupIds: o.organizationGroupIds,
    onToggleGroupId: _e,
    onSelectAll: ye,
    teamName: n,
    disabled: Je
  }) : S2(VWt, {
    directoryGroups: i,
    selectedGroupIds: o.selectedIds,
    onToggleGroupId: me,
    onSelectAll: be,
    teamName: n,
    disabled: Je
  }), e[52] = i, e[53] = be, e[54] = ye, e[55] = me, e[56] = _e, e[57] = Je, e[58] = rt, e[59] = nt, e[60] = n, e[61] = o.organizationGroupIds, e[62] = o.selectedIds, e[63] = xe) : xe = e[63];
  let lt;
  e[64] !== g || e[65] !== xe ? (lt = S2(cFe, {
    className: g,
    label: "Marketplace Access",
    description: "Select who can see and use plugins from this team marketplace",
    trailingItems: xe
  }), e[64] = g, e[65] = xe, e[66] = lt) : lt = e[66];
  let He;
  e[67] !== g || e[68] !== Ce || e[69] !== M || e[70] !== Je || e[71] !== o.autoReindex ? (He = M && S2(cFe, {
    className: g,
    label: "Enable Auto Refresh",
    description: "Automatically update plugins when changes are pushed to the repository",
    trailingItems: S2(Tv, {
      size: "md",
      "aria-label": "Enable Auto Refresh",
      checked: o.autoReindex,
      disabled: Je,
      onCheckedChange: Ce
    })
  }), e[67] = g, e[68] = Ce, e[69] = M, e[70] = Je, e[71] = o.autoReindex, e[72] = He) : He = e[72];
  let Ne;
  e[73] !== Me || e[74] !== g || e[75] !== Re || e[76] !== Je || e[77] !== N || e[78] !== o.allowUserPublish ? (Ne = N && MGe("div", {
    className: "ui-1n2onr6 ui-78zum5 ui-dt5ytf ui-1cpjm7i ui-1hmns74 ui-1y3wzot ui-1elnft9 ui-w8i89x ui-y80zi5 ui-1850n35",
    children: [Me !== void 0 && S2(b8S, {
      description: Me.description,
      onDismiss: Me.onDismiss
    }), S2(cFe, {
      className: g,
      label: "Allow Members to Publish",
      description: "Let any team member publish plugins to this marketplace. When off, only team admins can publish.",
      hideTopDivider: !0,
      trailingItems: S2(Tv, {
        size: "md",
        "aria-label": "Allow Members to Publish",
        checked: o.allowUserPublish,
        disabled: Je,
        onCheckedChange: Re
      })
    })]
  }), e[73] = Me, e[74] = g, e[75] = Re, e[76] = Je, e[77] = N, e[78] = o.allowUserPublish, e[79] = Ne) : Ne = e[79];
  let tt;
  e[80] !== g || e[81] !== we || e[82] !== M || e[83] !== Je || e[84] !== k || e[85] !== O || e[86] !== o.originDistributionEnabled ? (tt = M && O && k !== void 0 && S2(cFe, {
    className: g,
    label: "Serve Marketplace From Cursor",
    description: "Cursor keeps a synced copy of this repository and serves plugins from it, so team members can use the marketplace without GitHub access to the source repo. Access is controlled by Marketplace Access.",
    trailingItems: MGe("span", {
      className: "ui-3nfvp2 ui-6s0dn4 ui-167g77z",
      children: [k.syncWarning === !0 ? S2(Cs, {
        content: iqr,
        placement: "top",
        children: S2("span", {
          className: "ui-3nfvp2 ui-19aaqeu",
          role: "img",
          "aria-label": iqr,
          children: S2($t, {
            name: "warning",
            size: "sm",
            "aria-hidden": !0
          })
        })
      }) : S2("span", {
        ...{
          0: {
            className: "ui-3nfvp2 ui-npuxes"
          },
          1: {
            className: "ui-3nfvp2 ui-lshs6z"
          }
        }[(k.loading !== !0 && k.busy !== !0) << 0],
        "aria-hidden": k.loading !== !0 && k.busy !== !0,
        children: S2(fwt, {
          size: 16
        })
      }), S2(Tv, {
        size: "md",
        "aria-label": "Serve Marketplace From Cursor",
        checked: k.loading === !0 ? !0 : o.originDistributionEnabled,
        disabled: Je || k.busy === !0 || k.loading === !0,
        onCheckedChange: we
      })]
    })
  }), e[80] = g, e[81] = we, e[82] = M, e[83] = Je, e[84] = k, e[85] = O, e[86] = o.originDistributionEnabled, e[87] = tt) : tt = e[87];
  let ot;
  e[88] !== Oe ? (ot = () => {
    Oe();
  }, e[88] = Oe, e[89] = ot) : ot = e[89];
  let gt;
  e[90] !== ee || e[91] !== ie ? (gt = ee ? MGe("span", {
    ...yn(kyi),
    children: [S2(fwt, {
      size: 12
    }), "Refreshing..."]
  }) : ie ? MGe("span", {
    ...yn(kyi),
    children: [S2($t, {
      name: "check",
      size: "base"
    }), "Refreshed"]
  }) : "Refresh", e[90] = ee, e[91] = ie, e[92] = gt) : gt = e[92];
  let pt;
  e[93] !== ee || e[94] !== ot || e[95] !== gt ? (pt = S2(Fn, {
    variant: "outline",
    size: "lg",
    onClick: ot,
    disabled: ee,
    children: gt
  }), e[93] = ee, e[94] = ot, e[95] = gt, e[96] = pt) : pt = e[96];
  let mt;
  e[97] !== ce ? (mt = ce ? S2(co, {
    render: S2("a", {
      href: ce,
      target: "_blank",
      rel: "noopener noreferrer"
    }),
    nativeButton: !1,
    icon: "link-external",
    iconSize: "base",
    size: "md",
    "aria-label": "Open marketplace repository",
    title: "Open marketplace repository"
  }) : null, e[97] = ce, e[98] = mt) : mt = e[98];
  let bt;
  e[99] !== pt || e[100] !== mt ? (bt = MGe("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-167g77z",
    children: [pt, mt]
  }), e[99] = pt, e[100] = mt, e[101] = bt) : bt = e[101];
  let It;
  e[102] !== g || e[103] !== bt ? (It = S2(cFe, {
    className: g,
    label: "Plugin Repository",
    description: "Fetch marketplace plugins from the GitHub repository",
    trailingItems: bt
  }), e[102] = g, e[103] = bt, e[104] = It) : It = e[104];
  let Et;
  e[105] !== Le ? (Et = () => void Le(), e[105] = Le, e[106] = Et) : Et = e[106];
  const Tt = Je || W,
    Gt = W ? "Checking..." : "Delete Marketplace";
  let jt;
  e[107] !== Et || e[108] !== Tt || e[109] !== Gt ? (jt = S2(Fn, {
    variant: "secondary",
    tone: "danger",
    size: "lg",
    onClick: Et,
    disabled: Tt,
    children: Gt
  }), e[107] = Et, e[108] = Tt, e[109] = Gt, e[110] = jt) : jt = e[110];
  let Ft;
  e[111] !== g || e[112] !== jt ? (Ft = S2(cFe, {
    className: g,
    label: "Remove Marketplace",
    description: "This marketplace and its access settings will be removed. The source repository won't be affected.",
    trailingItems: jt
  }), e[111] = g, e[112] = jt, e[113] = Ft) : Ft = e[113];
  let Wt;
  e[114] !== lt || e[115] !== He || e[116] !== Ne || e[117] !== tt || e[118] !== It || e[119] !== Ft ? (Wt = MGe("div", {
    ...ht,
    children: [lt, He, Ne, tt, It, Ft]
  }), e[114] = lt, e[115] = He, e[116] = Ne, e[117] = tt, e[118] = It, e[119] = Ft, e[120] = Wt) : Wt = e[120];
  let nn;
  e[121] !== $ ? (nn = hi => {
    $ || j(hi);
  }, e[121] = $, e[122] = nn) : nn = e[122];
  const tn = G.length > 0 ? "All associated plugins will be removed for users and Cloud Agents." : "This removes the marketplace and its access settings; the repository isn't affected.";
  let gn;
  e[123] !== tn ? (gn = S2(xr.Header, {
    title: "Confirm Marketplace Deletion",
    description: tn
  }), e[123] = tn, e[124] = gn) : gn = e[124];
  let Tn;
  e[125] === Symbol.for("react.memo_cache_sentinel") ? (Tn = () => j(!1), e[125] = Tn) : Tn = e[125];
  let In;
  e[126] !== $ ? (In = S2(Fn, {
    variant: "text",
    size: "lg",
    onClick: Tn,
    disabled: $,
    children: "Cancel"
  }), e[126] = $, e[127] = In) : In = e[127];
  let en;
  e[128] !== Ue ? (en = () => void Ue(), e[128] = Ue, e[129] = en) : en = e[129];
  const wn = $ ? "Deleting..." : "Delete";
  let fn;
  e[130] !== $ || e[131] !== en || e[132] !== wn ? (fn = S2(Fn, {
    variant: "secondary",
    tone: "danger",
    size: "lg",
    onClick: en,
    disabled: $,
    children: wn
  }), e[130] = $, e[131] = en, e[132] = wn, e[133] = fn) : fn = e[133];
  let xn;
  e[134] !== In || e[135] !== fn ? (xn = MGe(xr.Footer, {
    children: [In, fn]
  }), e[134] = In, e[135] = fn, e[136] = xn) : xn = e[136];
  let di;
  e[137] !== U || e[138] !== nn || e[139] !== gn || e[140] !== xn ? (di = MGe(xr, {
    open: U,
    onOpenChange: nn,
    size: "md",
    "aria-label": "Delete marketplace confirmation",
    modal: !0,
    children: [gn, xn]
  }), e[137] = U, e[138] = nn, e[139] = gn, e[140] = xn, e[141] = di) : di = e[141];
  let Vn;
  e[142] !== X || e[143] !== di ? (Vn = S2(mF, {
    root: X,
    children: di
  }), e[142] = X, e[143] = di, e[144] = Vn) : Vn = e[144];
  let Ti;
  return e[145] !== ct || e[146] !== Wt || e[147] !== Vn ? (Ti = MGe("div", {
    className: "ui-78zum5 ui-dt5ytf ui-mmi0ta",
    children: [ze, ct, Wt, Vn]
  }), e[145] = ct, e[146] = Wt, e[147] = Vn, e[148] = Ti) : Ti = e[148], Ti;
}
function _8S(t) {
  return {
    id: t.id,
    name: t.name,
    memberCount: t.memberCount ?? 0
  };
}
function b8S(t) {
  const e = VPp(8),
    {
      description: n,
      onDismiss: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = S2("span", {
    className: "ui-78zum5 ui-2lah0s ui-p6nzhx",
    children: S2($t, {
      name: "check-circle",
      size: "sm",
      "aria-hidden": !0
    })
  }), e[0] = r) : r = e[0];
  let s;
  e[1] !== n ? (s = S2("span", {
    className: "ui-5mp9sv ui-euugli ui-11wthnw ui-1ja60sm ui-1wd3ewq ui-1mzt3pk",
    children: n
  }), e[1] = n, e[2] = s) : s = e[2];
  let o;
  e[3] !== i ? (o = S2("span", {
    className: "ui-78zum5 ui-2lah0s",
    children: S2(Fn, {
      variant: "outline",
      size: "sm",
      onClick: i,
      children: "Dismiss"
    })
  }), e[3] = i, e[4] = o) : o = e[4];
  let a;
  return e[5] !== s || e[6] !== o ? (a = MGe("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-883omv ui-9f619 ui-14vqqas ui-1wsuqlk ui-12nagc ui-1tpqehw ui-z9dl7a ui-nuq7ks ui-sag5q8 ui-f18ygs ui-ur7f20 ui-1buh4up ui-1lsdope",
    role: "status",
    children: [r, s, o]
  }), e[5] = s, e[6] = o, e[7] = a) : a = e[7], a;
}
var iqr,
  yLa = L({
    "MarketplaceAccessSection.js"() {
      "use strict";

      E(), Za(), WGr(), jGr(), uLa(), Ist(), byi(), S4h(), $4h(), gB(), $kn(), tL(), xd(), Sw(), nL(), HZ(), iqr = "Repo sync is unable to complete. Access will continue being served from GitHub.";
    }
  });
import { jsx as rqr, jsxs as tMp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as y8S } from "./react-runtime/react/esm-compiler-runtime-production.js";
function S8S(t) {
  const e = y8S(23),
    {
      open: n,
      isConfirming: i,
      onCancel: r,
      onConfirm: s,
      title: o,
      confirmLabel: a
    } = t,
    l = i === void 0 ? !1 : i,
    c = o === void 0 ? "Confirm Plugin Removal" : o,
    u = a === void 0 ? "Remove and continue" : a,
    h = eL()?.parentElement ?? null;
  let p;
  e[0] !== l || e[1] !== r ? (p = w => {
    l || w || r();
  }, e[0] = l, e[1] = r, e[2] = p) : p = e[2];
  let f;
  e[3] !== c ? (f = rqr(xr.Header, {
    title: c,
    description: "The plugins you're removing from the marketplace will no longer be available to users and Cloud Agents that rely on them."
  }), e[3] = c, e[4] = f) : f = e[4];
  let g;
  e[5] !== l || e[6] !== r ? (g = rqr(Fn, {
    variant: "text",
    size: "lg",
    onClick: r,
    disabled: l,
    children: "Cancel"
  }), e[5] = l, e[6] = r, e[7] = g) : g = e[7];
  const _ = l ? "Working..." : u;
  let b;
  e[8] !== l || e[9] !== s || e[10] !== _ ? (b = rqr(Fn, {
    variant: "outline",
    size: "lg",
    onClick: s,
    disabled: l,
    children: _
  }), e[8] = l, e[9] = s, e[10] = _, e[11] = b) : b = e[11];
  let y;
  e[12] !== g || e[13] !== b ? (y = tMp(xr.Footer, {
    children: [g, b]
  }), e[12] = g, e[13] = b, e[14] = y) : y = e[14];
  let S;
  e[15] !== n || e[16] !== p || e[17] !== f || e[18] !== y ? (S = tMp(xr, {
    open: n,
    onOpenChange: p,
    size: "md",
    "aria-label": "MCP impact confirmation",
    modal: !0,
    children: [f, y]
  }), e[15] = n, e[16] = p, e[17] = f, e[18] = y, e[19] = S) : S = e[19];
  let k;
  return e[20] !== h || e[21] !== S ? (k = rqr(mF, {
    root: h,
    children: S
  }), e[20] = h, e[21] = S, e[22] = k) : k = e[22], k;
}
var k8S = L({
  "McpImpactConfirmDialog.js"() {
    "use strict";

    E(), gB(), HZ(), Sw();
  }
});
import { c as w8S } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Nyi } from "./react-runtime/react/esm-index-production.js";
function C8S(t) {
  const e = w8S(15),
    [n, i] = Nyi(null),
    [r, s] = Nyi(null);
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = {}, e[0] = o) : o = e[0];
  const [a, l] = Nyi(o),
    [c, u] = Nyi(null),
    [d, h] = Nyi(!1);
  let p;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (p = k => {
    const w = Dyi(k);
    w !== void 0 && (s(w), l(pLa(w, k.teamMarketplaceConfiguredVariables)), u(null), i(k));
  }, e[1] = p) : p = e[1];
  const f = p;
  let g;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (g = () => {
    i(null), s(null), l({}), u(null);
  }, e[2] = g) : g = e[2];
  const _ = g;
  let b;
  e[3] !== n || e[4] !== t || e[5] !== r || e[6] !== a ? (b = async () => {
    if (r === null || n === null) return;
    u(null);
    let k;
    if (Object.keys(a).length === 0) k = {};else {
      const w = mLa({
        schema: r,
        values: a
      });
      if (!w.success) {
        u(w.error);
        return;
      }
      k = w.data ?? {};
    }
    h(!0);
    try {
      await t(n, k), _();
    } catch (w) {
      const T = w,
        I = T instanceof Error ? T.message : void 0;
      u(I ?? "Failed to save plugin variables. Please try again.");
    }
    h(!1);
  }, e[3] = n, e[4] = t, e[5] = r, e[6] = a, e[7] = b) : b = e[7];
  const y = b;
  let S;
  return e[8] !== c || e[9] !== n || e[10] !== d || e[11] !== y || e[12] !== r || e[13] !== a ? (S = {
    configuringPlugin: n,
    variableSchema: r,
    variableValues: a,
    setVariableValues: l,
    configureError: c,
    isSavingVariables: d,
    startConfigure: f,
    cancelConfigure: _,
    saveConfigure: y
  }, e[8] = c, e[9] = n, e[10] = d, e[11] = y, e[12] = r, e[13] = a, e[14] = S) : S = e[14], S;
}
var T8S = L({
  "useInlineConfigureForm.js"() {
    "use strict";

    E(), vLa();
  }
});
import { c as E8S } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as JWt, useRef as I8S } from "./react-runtime/react/esm-index-production.js";
function x8S(t, e, n) {
  const i = E8S(24),
    [r, s] = JWt(null),
    [o, a] = JWt(null),
    [l, c] = JWt(!1),
    [u, d] = JWt(""),
    [h, p] = JWt(!1),
    [f, g] = JWt(null),
    [_, b] = JWt(!1),
    y = I8S(0);
  let S;
  i[0] !== t || i[1] !== n ? (S = j => {
    if (t === void 0) return;
    const $ = y.current = y.current + 1;
    s(j), a(null), c(!1), d(""), g(null), p(!0), new Promise(H => H(t(j))).then(H => {
      if (y.current !== $) return;
      const W = A8S(H);
      W !== null && (a(W), c(!0)), d(R8S(H));
    }).catch(H => {
      y.current === $ && g(n(H));
    }).finally(() => {
      y.current === $ && p(!1);
    });
  }, i[0] = t, i[1] = n, i[2] = S) : S = i[2];
  const k = S;
  let w;
  i[3] === Symbol.for("react.memo_cache_sentinel") ? (w = () => {
    y.current = y.current + 1, s(null), a(null), c(!1), d(""), g(null), p(!1);
  }, i[3] = w) : w = i[3];
  const T = w;
  let I;
  i[4] !== r || i[5] !== e || i[6] !== n ? (I = async j => {
    r === null || e === void 0 || (g(null), b(!0), await new Promise($ => $(e(r, j))).then(() => T()).catch($ => g(n($))).finally(() => b(!1)));
  }, i[4] = r, i[5] = e, i[6] = n, i[7] = I) : I = i[7];
  const A = I;
  let P;
  i[8] !== A ? (P = async j => {
    await A(rLa(j));
  }, i[8] = A, i[9] = P) : P = i[9];
  const M = P;
  let N;
  i[10] !== u || i[11] !== A ? (N = async () => {
    try {
      JSON.parse(u);
    } catch (j) {
      const $ = j;
      g(`Invalid JSON: ${$ instanceof Error ? $.message : String($)}`);
      return;
    }
    await A(u);
  }, i[10] = u, i[11] = A, i[12] = N) : N = i[12];
  const O = N;
  let U;
  return i[13] !== u || i[14] !== r || i[15] !== h || i[16] !== _ || i[17] !== l || i[18] !== f || i[19] !== O || i[20] !== M || i[21] !== k || i[22] !== o ? (U = {
    editingPlugin: r,
    isLoadingConfig: h,
    mcpConfigError: f,
    isSavingMcpConfig: _,
    structuredValue: o,
    isStructured: l,
    configJson: u,
    setConfigJson: d,
    startEditMcpConfig: k,
    cancelEditMcpConfig: T,
    saveStructuredMcpConfig: M,
    saveMcpConfigJson: O
  }, i[13] = u, i[14] = r, i[15] = h, i[16] = _, i[17] = l, i[18] = f, i[19] = O, i[20] = M, i[21] = k, i[22] = o, i[23] = U) : U = i[23], U;
}
function A8S(t) {
  try {
    const e = YGr(t);
    return nMp(rLa(e)) === nMp(t) ? e : null;
  } catch {
    return null;
  }
}
function nMp(t) {
  return JSON.stringify(JSON.parse(t), (e, n) => typeof n == "object" && n !== null && !Array.isArray(n) ? Object.fromEntries(Object.entries(n).sort(([i], [r]) => i < r ? -1 : 1)) : n);
}
function R8S(t) {
  try {
    return JSON.stringify(JSON.parse(t), null, 2);
  } catch {
    return t;
  }
}
var P8S = L({
  "useInlineMcpConfigForm.js"() {
    "use strict";

    E(), sLa(), iLa();
  }
});
import { c as M8S } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as ICn } from "./react-runtime/react/esm-index-production.js";