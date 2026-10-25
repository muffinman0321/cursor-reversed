function $OS(t) {
  const e = Jbi(25),
    {
      children: n,
      onClick: i,
      disabled: r
    } = t,
    s = r === void 0 ? !1 : r,
    {
      getTriggerProps: o,
      setHasHoverTrigger: a,
      setIsOpen: l
    } = MWt("LegacyMenu.HoverTrigger");
  let c, u;
  e[0] !== s || e[1] !== a ? (c = () => {
    if (!s) return a(!0), () => a(!1);
  }, u = [s, a], e[0] = s, e[1] = a, e[2] = c, e[3] = u) : (c = e[2], u = e[3]), BOS(c, u);
  let d, h, p, f, g, _, b;
  if (e[4] !== n || e[5] !== s || e[6] !== o || e[7] !== i || e[8] !== l) {
    const S = o();
    _ = VEp, b = n, d = s, h = S;
    let k;
    e[16] !== l ? (k = T => {
      T.button === 2 && l(!1);
    }, e[16] = l, e[17] = k) : k = e[17], p = Wjt(void 0, Wjt(S.onPointerDown, k));
    let w;
    e[18] !== l ? (w = T => {
      l(!1), T.stopPropagation();
    }, e[18] = l, e[19] = w) : w = e[19], f = Wjt(void 0, Wjt(S.onContextMenu, w)), g = Wjt(i, T => {
      S.onClick?.(T);
    }), e[4] = n, e[5] = s, e[6] = o, e[7] = i, e[8] = l, e[9] = d, e[10] = h, e[11] = p, e[12] = f, e[13] = g, e[14] = _, e[15] = b;
  } else d = e[9], h = e[10], p = e[11], f = e[12], g = e[13], _ = e[14], b = e[15];
  let y;
  return e[20] !== h || e[21] !== p || e[22] !== f || e[23] !== g ? (y = {
    ...h,
    onPointerDown: p,
    onContextMenu: f,
    onClick: g
  }, e[20] = h, e[21] = p, e[22] = f, e[23] = g, e[24] = y) : y = e[24], _(b, d, y);
}
var KEp,
  Cl,
  ZZ = L({
    "menu.js"() {
      "use strict";

      E(), W6(), bga(), nLS(), aLS(), ULS(), IGe(), WLS(), ADa(), uwt(), VLS(), JLS(), sOS(), ZDa(), gOS(), yOS(), UEp(), DOS(), FOS(), J8t(), Xwn(), KEp = Object.assign(MEp, {
        useContext: kEp
      }), Cl = Object.assign(UOS, {
        useContext: Ywn,
        useLayerContext: nFe,
        Trigger: jOS,
        HoverTrigger: $OS,
        Content: BLS,
        Item: KTp,
        CheckboxItem: sLS,
        TextItem: bOS,
        SwitchItem: mOS,
        Section: rOS,
        SearchInput: ZLS,
        EmptyState: HLS,
        LoadingState: zLS,
        ExpandableSection: JNS,
        ExpandableSectionTrigger: eLS,
        ExpandableSectionContent: tLS,
        SubMenu: KEp,
        SubMenuItem: hOS,
        SubMenuTrigger: dOS,
        SubMenuContent: DEp,
        VirtualizedContent: MOS,
        VirtualizedItem: OOS,
        VirtualizedSectionHeader: OEp
      });
    }
  });
import { jsxs as OWr, jsx as eyi, Fragment as HOS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as FWr } from "./react-runtime/react/esm-compiler-runtime-production.js";
function WOS(t) {
  const e = FWr(3),
    {
      count: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "ui-19aaqeu ui-1bfovwe"
  }, e[0] = i) : i = e[0];
  const r = i;
  let s;
  return e[1] !== n ? (s = OWr("span", {
    className: r.className,
    style: r.style,
    "data-testid": "model-count-label",
    children: [n, "x"]
  }), e[1] = n, e[2] = s) : s = e[2], s;
}
function GOS(t) {
  const e = FWr(11),
    {
      count: n
    } = t,
    {
      getTriggerProps: i
    } = Cl.SubMenu.useContext();
  let r;
  e[0] !== i ? (r = i(), e[0] = i, e[1] = r) : r = e[1];
  const s = r;
  let o, a;
  e[2] !== s ? ({
    onClick: o,
    ...a
  } = s, e[2] = s, e[3] = o, e[4] = a) : (o = e[3], a = e[4]);
  let l;
  e[5] !== o ? (l = u => {
    u.stopPropagation(), typeof o == "function" && o(u);
  }, e[5] = o, e[6] = l) : l = e[6];
  let c;
  return e[7] !== n || e[8] !== a || e[9] !== l ? (c = OWr(Fn, {
    variant: "text",
    size: "sm",
    className: "ui-model-picker__count-btn",
    "data-testid": "model-count-dropdown",
    ...a,
    onClick: l,
    trailingIcon: "chevron-down",
    children: [n, "x"]
  }), e[7] = n, e[8] = a, e[9] = l, e[10] = c) : c = e[10], c;
}
function YEp(t) {
  const e = FWr(10),
    {
      count: n,
      modelId: i
    } = t,
    {
      state: r,
      maxModelCount: s,
      maxSelectedModelCount: o,
      setModelCount: a
    } = zS(),
    {
      setIsOpen: l
    } = Cl.SubMenu.useContext();
  let c;
  e[0] !== i ? (c = (g, _) => _.modelId === i ? g : g + (_.count ?? 1), e[0] = i, e[1] = c) : c = e[1];
  const u = r.selections.reduce(c, 0),
    d = o === void 0 ? s : Math.max(1, o - u),
    h = Math.min(s, d);
  let p;
  e[2] !== h ? (p = Array.from({
    length: h
  }, qOS), e[2] = h, e[3] = p) : p = e[3];
  let f;
  return e[4] !== n || e[5] !== i || e[6] !== l || e[7] !== a || e[8] !== p ? (f = eyi(HOS, {
    children: p.map(g => OWr(Cl.Item, {
      onSelect: _ => {
        _.preventDefault(), a(i, g), l(!1);
      },
      trailing: n === g ? eyi($t, {
        name: "check",
        size: "sm",
        className: "ui-model-picker__param-check"
      }) : void 0,
      children: [g, "x"]
    }, g))
  }), e[4] = n, e[5] = i, e[6] = l, e[7] = a, e[8] = p, e[9] = f) : f = e[9], f;
}
function qOS(t, e) {
  return e + 1;
}
function zOS(t) {
  const e = FWr(9),
    {
      count: n,
      modelId: i,
      anchorRef: r
    } = t;
  let s;
  e[0] !== n ? (s = eyi(GOS, {
    count: n
  }), e[0] = n, e[1] = s) : s = e[1];
  let o;
  e[2] !== n || e[3] !== i ? (o = eyi(Cl.SubMenuContent, {
    "aria-label": "Select model count",
    children: eyi(YEp, {
      count: n,
      modelId: i
    })
  }), e[2] = n, e[3] = i, e[4] = o) : o = e[4];
  let a;
  return e[5] !== r || e[6] !== s || e[7] !== o ? (a = OWr(Cl.SubMenu, {
    trigger: "click",
    placement: "right",
    anchorRef: r,
    offset: 4,
    closeOnSelect: !0,
    children: [s, o]
  }), e[5] = r, e[6] = s, e[7] = o, e[8] = a) : a = e[8], a;
}
var XEp = L({
    "ModelCountControls.js"() {
      "use strict";

      E(), Xz(), ZZ(), Sw(), xd();
    }
  }),
  QEp,
  r3a,
  ZEp = L({
    "row-active-reveal.stylex.js"() {
      "use strict";

      E(), QEp = {
        rowActive: {
          k1xSpc: "ui-1s85apg ui-i8sxwt ui-14aajud ui-1gue9j1",
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      }, r3a = QEp.rowActive;
    }
  });
import { jsx as O2e, jsxs as s3a } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as BWr } from "./react-runtime/react/esm-compiler-runtime-production.js";
function tyi(t) {
  const e = BWr(32),
    {
      model: n,
      variant: i,
      multiModelMode: r,
      isDisabled: s,
      searchQuery: o,
      tagline: a
    } = t,
    l = i.displayName;
  let c;
  if (e[0] !== l || e[1] !== o) {
    const _ = bDa(l),
      b = o ? gNS(_, o) : [];
    c = b.length > 0 ? vNS(l, b, "ui-model-picker__highlight") : l, e[0] = l, e[1] = o, e[2] = c;
  } else c = e[2];
  const u = c;
  let d;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (d = {
    0: {
      className: "ui-78zum5 ui-6s0dn4 ui-pkkfsy ui-euugli ui-1iyjqo2 ui-s83m0k ui-dl72j9"
    },
    1: {
      className: "ui-78zum5 ui-6s0dn4 ui-pkkfsy ui-euugli ui-1iyjqo2 ui-s83m0k ui-dl72j9 ui-19aaqeu"
    }
  }, e[3] = d) : d = e[3];
  const h = d[!!s << 0],
    p = s ? `ui-model-picker__item-content ui-model-picker__item-content--disabled ${h.className ?? ""}` : `ui-model-picker__item-content ${h.className ?? ""}`,
    {
      shouldShowModelPickerBadge: f
    } = zS();
  let g;
  if (e[4] !== u || e[5] !== p || e[6] !== h.style || e[7] !== n || e[8] !== r || e[9] !== o || e[10] !== f || e[11] !== a || e[12] !== i.suppressNameOverflowFade) {
    let _;
    e[14] !== n || e[15] !== f ? (_ = O => f(n, O), e[14] = n, e[15] = f, e[16] = _) : _ = e[16];
    const b = Hbi(n.modelPickerBadges).filter(_),
      y = i.suppressNameOverflowFade === !0 && F2e.itemContentNameUnmasked;
    let S;
    e[17] !== y ? (S = yr({
      rootClass: "ui-model-picker__item-content-name",
      stylexStyles: [F2e.itemContentName, y]
    }), e[17] = y, e[18] = S) : S = e[18];
    const k = S;
    let w;
    e[19] === Symbol.for("react.memo_cache_sentinel") ? (w = {
      className: "ui-19aaqeu"
    }, e[19] = w) : w = e[19];
    const T = w,
      I = r || void 0,
      A = o ? `${n.name}-${o}` : n.name;
    let P;
    e[20] !== u || e[21] !== A ? (P = O2e(V6, {
      generatedChildStyles: eIp,
      stylexStyles: F2e.nameMarkdown,
      children: u
    }, A), e[20] = u, e[21] = A, e[22] = P) : P = e[22];
    let M;
    e[23] !== a ? (M = a && O2e("span", {
      className: T.className,
      style: T.style,
      children: a
    }), e[23] = a, e[24] = M) : M = e[24];
    let N;
    e[25] !== k.className || e[26] !== k.style || e[27] !== n.name || e[28] !== P || e[29] !== M || e[30] !== I ? (N = s3a("div", {
      className: k.className,
      style: k.style,
      "data-model-picker-item-name": n.name,
      "data-multi-model-mode": I,
      children: [P, M]
    }), e[25] = k.className, e[26] = k.style, e[27] = n.name, e[28] = P, e[29] = M, e[30] = I, e[31] = N) : N = e[31], g = s3a("div", {
      className: p,
      style: h.style,
      children: [N, b.length > 0 ? O2e("span", {
        className: "ui-3nfvp2 ui-6s0dn4 ui-1ns6icm ui-2lah0s",
        children: b.map(VOS)
      }) : null]
    }), e[4] = u, e[5] = p, e[6] = h.style, e[7] = n, e[8] = r, e[9] = o, e[10] = f, e[11] = a, e[12] = i.suppressNameOverflowFade, e[13] = g;
  } else g = e[13];
  return g;
}
function VOS(t) {
  const e = eTp(t.variant);
  return O2e("span", {
    "data-testid": "model-picker-badge",
    "data-variant": e,
    ...yn($jr(e), F2e.badge, e === "accent" ? F2e.badgeAccentStrongBg : null),
    children: t.label
  }, IWt(t));
}
function KOS(t) {
  const e = BWr(9),
    {
      onReset: n
    } = t,
    {
      labels: i
    } = zS();
  let r;
  e[0] !== n ? (r = l => {
    l.stopPropagation(), n();
  }, e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (s = O2e($t, {
    name: "arrow-ccw",
    size: "xs"
  }), e[2] = s) : s = e[2];
  let o;
  e[3] !== i.restoreDefaultParameters || e[4] !== r ? (o = O2e(Fn, {
    variant: "text",
    "data-testid": "reset-parameters-btn",
    size: "sm",
    rootStyle: r3a,
    frame: "content",
    className: "ui-model-picker__reset-btn",
    "aria-label": i.restoreDefaultParameters,
    onClick: r,
    children: s
  }), e[3] = i.restoreDefaultParameters, e[4] = r, e[5] = o) : o = e[5];
  let a;
  return e[6] !== i.restoreDefaultParameters || e[7] !== o ? (a = O2e(Cs, {
    content: i.restoreDefaultParameters,
    placement: "top",
    openDelay: 200,
    children: o
  }), e[6] = i.restoreDefaultParameters, e[7] = o, e[8] = a) : a = e[8], a;
}
function JEp(t) {
  const e = BWr(13),
    {
      modelId: n,
      anchorRef: i,
      isSelected: r,
      multiModelMode: s,
      count: o,
      replaceSelectionIndicatorOnRowActive: a,
      children: l
    } = t,
    c = a === void 0 ? !1 : a;
  let u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = yr({
    rootClass: "ui-model-picker__item-right-section",
    stylexStyles: F2e.itemRightSection
  }), e[0] = u) : u = e[0];
  const d = u,
    h = c ? F2e.itemCheckHiddenWhenRowActive : null;
  let p;
  e[1] !== h ? (p = yr({
    rootClass: "ui-model-picker__item-check",
    stylexStyles: [F2e.itemCheck, h]
  }), e[1] = h, e[2] = p) : p = e[2];
  const f = p;
  if (!l && !r) return;
  let g;
  e[3] !== i || e[4] !== o || e[5] !== r || e[6] !== f || e[7] !== n || e[8] !== s ? (g = r && (s ? O2e(zOS, {
    count: o,
    modelId: n,
    anchorRef: i
  }) : O2e($t, {
    name: "check",
    size: "sm",
    className: f.className,
    style: f.style
  })), e[3] = i, e[4] = o, e[5] = r, e[6] = f, e[7] = n, e[8] = s, e[9] = g) : g = e[9];
  let _;
  return e[10] !== l || e[11] !== g ? (_ = s3a("div", {
    className: d.className,
    style: d.style,
    children: [l, g]
  }), e[10] = l, e[11] = g, e[12] = _) : _ = e[12], _;
}
function o3a(t) {
  const e = BWr(5),
    {
      isSelected: n,
      multiModelMode: i,
      count: r
    } = t;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = yr({
    rootClass: "ui-model-picker__item-right-section",
    stylexStyles: F2e.itemRightSection
  }), e[0] = s) : s = e[0];
  const o = s;
  let a;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (a = yr({
    rootClass: "ui-model-picker__item-check",
    stylexStyles: F2e.itemCheck
  }), e[1] = a) : a = e[1];
  const l = a;
  if (!n) return;
  let c;
  return e[2] !== r || e[3] !== i ? (c = O2e("div", {
    className: o.className,
    style: o.style,
    children: i ? O2e(WOS, {
      count: r
    }) : O2e($t, {
      name: "check",
      size: "sm",
      className: l.className,
      style: l.style
    })
  }), e[2] = r, e[3] = i, e[4] = c) : c = e[4], c;
}
var F2e,
  eIp,
  UWr = L({
    "ModelItemRow.js"() {
      "use strict";

      E(), Za(), Xz(), Wbi(), xTp(), XEp(), vae(), Zu(), Hjr(), xd(), Sw(), ZEp(), tL(), F2e = {
        itemContentName: {
          "--ui-model-picker-row-fade-width": "ui-lvxoj5",
          k7Eaqz: "ui-euugli",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-dl72j9",
          kX1K2I: "ui-zl1669",
          $$css: !0
        },
        itemContentNameUnmasked: {
          kX1K2I: "ui-w4ya9i",
          $$css: !0
        },
        nameMarkdown: {
          k1xSpc: "ui-1lliihq",
          k7Eaqz: "ui-euugli",
          kMwMTN: "ui-1heor9g",
          khDVqt: "ui-uxw1ft",
          $$css: !0
        },
        nameMarkdownParagraph: {
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          khDVqt: "ui-uxw1ft",
          $$css: !0
        },
        badge: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kLKAdn: "ui-4p5aij",
          kwRFfy: "ui-1hcev8z",
          kGO01o: "ui-1j85h84",
          kZCmMZ: "ui-149t747",
          krdFHd: "ui-1fqc64z",
          kfmiAY: "ui-s83zq4",
          kT0f0o: "ui-t6ovg4",
          kVL7Gh: "ui-1ru8ea5",
          kGuDYH: "ui-1k6wstc",
          kLWn49: "ui-1b1uo88",
          k63SB2: "ui-1yl5bsf",
          kb6lSQ: "ui-1dg6oi4",
          kP9fke: "ui-tvhhri",
          khDVqt: "ui-uxw1ft",
          khiITx: "ui-vmahel",
          kTUp5R: "ui-lh3980",
          $$css: !0
        },
        badgeAccentStrongBg: {
          kWkggS: "ui-zo5pyv",
          $$css: !0
        },
        itemCheck: {
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-1czcfko",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1qdp5ne",
          $$css: !0
        },
        itemCheckHiddenWhenRowActive: {
          k1xSpc: "ui-3nfvp2 ui-16rpp5e",
          $$css: !0
        },
        itemRightSection: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-1ns6icm",
          $$css: !0
        }
      }, eIp = {
        p: F2e.nameMarkdownParagraph
      };
    }
  });
import { jsx as YOS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as XOS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function a3a(t) {
  const e = XOS(2),
    {
      testId: n
    } = t;
  let i;
  return e[0] !== n ? (i = YOS("span", {
    "aria-hidden": !0,
    "data-testid": n,
    className: "ui-2lah0s ui-19j8p08 ui-1feg4er ui-1i4c3av ui-1gxx7xa"
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var l3a = L({
  "DismissibleBadgeDot.js"() {
    "use strict";

    E();
  }
});
import { jsx as nyi, jsxs as tIp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as nIp } from "./react-runtime/react/esm-compiler-runtime-production.js";
function QOS(t) {
  const e = nIp(5),
    {
      showDismissibleBadgeDot: n,
      children: i
    } = t;
  let r;
  e[0] !== n ? (r = n ? nyi(a3a, {
    testId: "parameter-value-dismissible-dot"
  }) : null, e[0] = n, e[1] = r) : r = e[1];
  let s;
  return e[2] !== i || e[3] !== r ? (s = tIp("span", {
    className: "ui-78zum5 ui-6s0dn4 ui-11twubx",
    children: [r, i]
  }), e[2] = i, e[3] = r, e[4] = s) : s = e[4], s;
}
function ZOS(t) {
  const e = nIp(9),
    {
      badges: n,
      markdown: i
    } = t;
  let r, s;
  if (e[0] !== n) {
    const l = Hbi(n);
    r = "ui-78zum5 ui-dt5ytf ui-1cy8zhl ui-11twubx", s = l.length > 0 ? nyi("span", {
      className: "ui-3nfvp2 ui-6s0dn4 ui-1ns6icm",
      children: l.map(JOS)
    }) : null, e[0] = n, e[1] = r, e[2] = s;
  } else r = e[1], s = e[2];
  let o;
  e[3] !== i ? (o = i !== void 0 ? nyi(V6, {
    children: i
  }) : null, e[3] = i, e[4] = o) : o = e[4];
  let a;
  return e[5] !== r || e[6] !== s || e[7] !== o ? (a = tIp("div", {
    className: r,
    children: [s, o]
  }), e[5] = r, e[6] = s, e[7] = o, e[8] = a) : a = e[8], a;
}
function JOS(t) {
  return nyi(EB, {
    "data-testid": owt(t) ? "parameter-value-dismissible-badge" : "parameter-value-badge",
    size: "sm",
    variant: eTp(t.variant),
    children: nyi("span", {
      className: "ui-tvhhri",
      children: t.label
    })
  }, IWt(t));
}
var e6S = L({
  "ParameterValueNewStatus.js"() {
    "use strict";

    E(), Wbi(), l3a(), vae(), Hjr();
  }
});
import { jsx as O_e, jsxs as t6S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as iyi } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ryi(t) {
  const e = [];
  for (const n of t) {
    const i = n.parameterType?.booleanParameter;
    if (i !== void 0) {
      const s = i.values !== void 0 && i.values.length > 0 ? i.values : [{
        value: "true"
      }, {
        value: "false"
      }];
      e.push({
        kind: "boolean",
        id: n.id,
        name: n.name,
        markdownTooltip: n.markdownTooltip,
        values: s.map(o => ({
          value: o.value,
          displayName: o.displayName ?? (o.value === "true" ? "On" : "Off"),
          blockedByAdminAllowlist: o.blockedByAdminAllowlist
        }))
      });
      continue;
    }
    const r = n.parameterType?.enumParameter;
    r !== void 0 && e.push({
      kind: "enum",
      id: n.id,
      name: n.name,
      markdownTooltip: n.markdownTooltip,
      values: r.values.map(s => ({
        value: s.value,
        displayName: s.displayName ?? s.value,
        markdownTooltip: s.markdownTooltip,
        modelPickerBadges: s.modelPickerBadges,
        blockedByAdminAllowlist: s.blockedByAdminAllowlist
      }))
    });
  }
  return e;
}
function iIp(t, e) {
  const n = e === "true",
    i = n ? "false" : "true",
    r = Fwn(t.values.find(l => l.value === i) ?? {}),
    s = Fwn(t.values.find(l => l.value === e) ?? {}),
    o = r || s,
    a = o ? aDa : t.markdownTooltip;
  return {
    isEnabled: n,
    nextValue: i,
    isBlocked: o,
    paramTooltip: a
  };
}
function c3a(t) {
  const e = iyi(18),
    {
      parameter: n,
      currentValue: i,
      onValueChange: r
    } = t;
  let s;
  e[0] !== i || e[1] !== n ? (s = iIp(n, i), e[0] = i, e[1] = n, e[2] = s) : s = e[2];
  const {
    isEnabled: o,
    nextValue: a,
    isBlocked: l,
    paramTooltip: c
  } = s;
  let u;
  e[3] !== l || e[4] !== a || e[5] !== r ? (u = () => {
    l || r(a);
  }, e[3] = l, e[4] = a, e[5] = r, e[6] = u) : u = e[6];
  let d;
  e[7] !== c ? (d = c ? () => O_e(V6, {
    children: c
  }) : void 0, e[7] = c, e[8] = d) : d = e[8];
  let h;
  e[9] !== l ? (h = l ? O_e("span", {
    className: "ui-4so5ww",
    children: O_e($t, {
      name: "lock",
      size: "sm",
      className: "ui-model-picker__param-lock"
    })
  }) : void 0, e[9] = l, e[10] = h) : h = e[10];
  let p;
  return e[11] !== l || e[12] !== o || e[13] !== n.name || e[14] !== u || e[15] !== d || e[16] !== h ? (p = O_e(Cl.SwitchItem, {
    checked: o,
    disabled: l,
    onChange: u,
    label: n.name,
    tooltip: d,
    trailing: h,
    children: n.name
  }), e[11] = l, e[12] = o, e[13] = n.name, e[14] = u, e[15] = d, e[16] = h, e[17] = p) : p = e[17], p;
}
function rIp(t) {
  const e = iyi(13),
    {
      modelId: n,
      parameterId: i,
      values: r,
      onValueChange: s
    } = t,
    {
      hasSeenDismissibleParameterBadge: o,
      markDismissibleParameterBadgesSeen: a
    } = zS();
  let l;
  if (e[0] !== o || e[1] !== a || e[2] !== n || e[3] !== s || e[4] !== i || e[5] !== r) {
    let c;
    e[7] !== o || e[8] !== a || e[9] !== n || e[10] !== s || e[11] !== i ? (c = u => {
      const d = Fwn(u),
        h = d ? aDa : u.markdownTooltip,
        p = d ? [] : Hbi(u.modelPickerBadges).filter(S => !owt(S) || !o(n, i, u.value, S)),
        f = p.some(owt),
        g = h !== void 0 || p.length > 0;
      return {
        value: u,
        isBlocked: d,
        showDismissibleBadgeDot: f && !d,
        tooltip: g ? () => O_e(ZOS, {
          badges: p,
          markdown: h
        }) : void 0,
        select: () => {
          d || (f && a(n, i, u.value, u.modelPickerBadges), s(u.value));
        }
      };
    }, e[7] = o, e[8] = a, e[9] = n, e[10] = s, e[11] = i, e[12] = c) : c = e[12], l = r.map(c), e[0] = o, e[1] = a, e[2] = n, e[3] = s, e[4] = i, e[5] = r, e[6] = l;
  } else l = e[6];
  return l;
}
function u3a(t) {
  const e = iyi(14),
    {
      modelId: n,
      parameterId: i,
      values: r,
      currentValue: s,
      onValueChange: o,
      closeOnSelect: a,
      selectionAppearance: l
    } = t,
    c = l === void 0 ? "indicator" : l;
  let u;
  e[0] !== n || e[1] !== o || e[2] !== i || e[3] !== r ? (u = {
    modelId: n,
    parameterId: i,
    values: r,
    onValueChange: o
  }, e[0] = n, e[1] = o, e[2] = i, e[3] = r, e[4] = u) : u = e[4];
  const d = rIp(u);
  let h;
  if (e[5] !== a || e[6] !== s || e[7] !== d || e[8] !== c) {
    let p;
    e[10] !== a || e[11] !== s || e[12] !== c ? (p = f => {
      const {
        value: g,
        isBlocked: _,
        showDismissibleBadgeDot: b,
        tooltip: y,
        select: S
      } = f;
      return O_e(Cl.Item, {
        disabled: _,
        closeOnSelect: a,
        selected: c === "indicator-and-background" && s === g.value ? !0 : void 0,
        onSelect: S,
        tooltip: y,
        trailing: b || _ || s === g.value ? O_e(QOS, {
          showDismissibleBadgeDot: b,
          children: _ ? O_e($t, {
            name: "lock",
            size: "sm",
            className: "ui-model-picker__param-lock"
          }) : s === g.value ? O_e($t, {
            name: "check",
            size: "sm",
            className: "ui-model-picker__param-check"
          }) : null
        }) : void 0,
        children: g.displayName
      }, g.value);
    }, e[10] = a, e[11] = s, e[12] = c, e[13] = p) : p = e[13], h = d.map(p), e[5] = a, e[6] = s, e[7] = d, e[8] = c, e[9] = h;
  } else h = e[9];
  return h;
}
function n6S(t) {
  const e = iyi(26),
    {
      modelId: n,
      parameter: i,
      currentValue: r,
      onValueChange: s,
      open: o,
      onOpenChange: a
    } = t;
  let l;
  e[0] !== n || e[1] !== s || e[2] !== i.id || e[3] !== i.values ? (l = {
    modelId: n,
    parameterId: i.id,
    values: i.values,
    onValueChange: s
  }, e[0] = n, e[1] = s, e[2] = i.id, e[3] = i.values, e[4] = l) : l = e[4];
  const c = rIp(l);
  let u;
  e[5] !== r || e[6] !== c ? (u = c.find(k => k.value.value === r)?.value.displayName, e[5] = r, e[6] = c, e[7] = u) : u = e[7];
  const d = u;
  let h;
  e[8] !== d || e[9] !== i.name ? (h = O_e(mn.SubMenuTrigger, {
    trailing: d,
    children: i.name
  }), e[8] = d, e[9] = i.name, e[10] = h) : h = e[10];
  const p = `${i.name} options`,
    f = r ?? "";
  let g, _;
  e[11] !== c ? (g = k => c.find(w => w.value.value === k)?.select(), _ = c.map(i6S), e[11] = c, e[12] = g, e[13] = _) : (g = e[12], _ = e[13]);
  let b;
  e[14] !== f || e[15] !== g || e[16] !== _ ? (b = O_e(mn.RadioGroup, {
    value: f,
    onValueChange: g,
    children: _
  }), e[14] = f, e[15] = g, e[16] = _, e[17] = b) : b = e[17];
  let y;
  e[18] !== p || e[19] !== b ? (y = O_e(mn.SubMenuContent, {
    "aria-label": p,
    children: b
  }), e[18] = p, e[19] = b, e[20] = y) : y = e[20];
  let S;
  return e[21] !== a || e[22] !== o || e[23] !== h || e[24] !== y ? (S = t6S(mn.SubMenu, {
    open: o,
    onOpenChange: a,
    children: [h, y]
  }), e[21] = a, e[22] = o, e[23] = h, e[24] = y, e[25] = S) : S = e[25], S;
}
function i6S(t) {
  return O_e(mn.RadioItem, {
    value: t.value.value,
    disabled: t.isBlocked,
    tooltip: t.tooltip,
    leading: t.showDismissibleBadgeDot ? O_e(a3a, {
      testId: "parameter-value-dismissible-dot"
    }) : void 0,
    children: t.value.displayName
  }, t.value.value);
}
function d3a(t) {
  const e = iyi(4),
    {
      setModelParameter: n,
      onInteraction: i
    } = zS();
  let r;
  return e[0] !== t || e[1] !== i || e[2] !== n ? (r = s => {
    const {
      parameterId: o,
      value: a
    } = s;
    n(t, o, a), i?.({
      kind: "variantSelected",
      modelId: t,
      parameterId: o,
      value: a
    });
  }, e[0] = t, e[1] = i, e[2] = n, e[3] = r) : r = e[3], r;
}
var tCn = L({
  "ModelParameterControls.js"() {
    "use strict";

    E(), Xz(), lDa(), Wbi(), l3a(), vae(), e6S(), xd(), ZZ(), n$();
  }
});
function r6S(t, e) {
  return t.length !== e.length ? !1 : t.every(n => e.find(r => r.id === n.id)?.value === n.value);
}
var s6S = L({
  "parameter-defaults.js"() {
    "use strict";

    E();
  }
});
import { jsx as Ux, jsxs as iFe, Fragment as h3a } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as DWt } from "./react-runtime/react/esm-compiler-runtime-production.js";
function o6S(t) {
  const e = DWt(51),
    {
      model: n,
      parameters: i,
      variant: r,
      hasSavedParameters: s,
      tooltipOverride: o
    } = t,
    {
      state: a,
      clearParameterPreferences: l,
      onInteraction: c,
      setModelParameter: u
    } = zS();
  let d;
  e[0] !== i ? (d = M => i.find(N => N.id === M)?.value, e[0] = i, e[1] = d) : d = e[1];
  const h = d;
  let p;
  if (e[2] !== s || e[3] !== n || e[4] !== i || e[5] !== a.maxMode) {
    const M = KEa(n, a.maxMode).parameterValues;
    p = s || !r6S(i, M), e[2] = s, e[3] = n, e[4] = i, e[5] = a.maxMode, e[6] = p;
  } else p = e[6];
  const f = p;
  let g;
  if (e[7] !== n.name || e[8] !== a.selections) {
    let M;
    e[10] !== n.name ? (M = N => N.modelId === n.name, e[10] = n.name, e[11] = M) : M = e[11], g = a.selections.find(M), e[7] = n.name, e[8] = a.selections, e[9] = g;
  } else g = e[9];
  const _ = g,
    b = a.multiModelMode && _ !== void 0 ? _.count ?? 1 : void 0;
  let y, S, k, w, T;
  if (e[12] !== h || e[13] !== n || e[14] !== c || e[15] !== b || e[16] !== u || e[17] !== o || e[18] !== r) {
    const M = ryi(n.parameterDefinitions);
    let N;
    e[24] !== n ? (N = AHt(n), e[24] = n, e[25] = N) : N = e[25];
    const O = o ?? r.tooltipData?.markdownContent;
    e[26] !== N || e[27] !== O ? (T = Ux(a6S, {
      title: N,
      markdown: O
    }), e[26] = N, e[27] = O, e[28] = T) : T = e[28], y = Cl.Section, S = !0, e[29] !== n.name || e[30] !== b ? (k = b !== void 0 && Ux(p6S, {
      count: b,
      modelId: n.name
    }), e[29] = n.name, e[30] = b, e[31] = k) : k = e[31];
    let U;
    e[32] !== h || e[33] !== n.name || e[34] !== c || e[35] !== u ? (U = j => Ux(m6S, {
      modelId: n.name,
      parameter: j,
      currentValue: h(j.id),
      onValueChange: $ => {
        u(n.name, j.id, $, {
          selectModelIfNeeded: !0,
          onApplied: () => {
            c?.({
              kind: "variantSelected",
              modelId: n.name,
              parameterId: j.id,
              value: $
            });
          }
        });
      }
    }, j.id), e[32] = h, e[33] = n.name, e[34] = c, e[35] = u, e[36] = U) : U = e[36], w = M.map(U), e[12] = h, e[13] = n, e[14] = c, e[15] = b, e[16] = u, e[17] = o, e[18] = r, e[19] = y, e[20] = S, e[21] = k, e[22] = w, e[23] = T;
  } else y = e[19], S = e[20], k = e[21], w = e[22], T = e[23];
  let I;
  e[37] !== y || e[38] !== S || e[39] !== k || e[40] !== w ? (I = iFe(y, {
    noDivider: S,
    children: [k, w]
  }), e[37] = y, e[38] = S, e[39] = k, e[40] = w, e[41] = I) : I = e[41];
  let A;
  e[42] !== l || e[43] !== n.name || e[44] !== c || e[45] !== f ? (A = f && Ux(Cl.Section, {
    children: Ux(Cl.Item, {
      closeOnSelect: !1,
      "data-testid": "restore-defaults-submenu-btn",
      leading: Ux($t, {
        name: "arrow-ccw",
        size: "sm",
        color: "tertiary"
      }),
      onSelect: () => {
        l(n.name), c?.({
          kind: "modelParametersReset",
          modelId: n.name
        });
      },
      children: "Restore defaults"
    })
  }), e[42] = l, e[43] = n.name, e[44] = c, e[45] = f, e[46] = A) : A = e[46];
  let P;
  return e[47] !== T || e[48] !== I || e[49] !== A ? (P = iFe(h3a, {
    children: [T, I, A]
  }), e[47] = T, e[48] = I, e[49] = A, e[50] = P) : P = e[50], P;
}
function a6S(t) {
  const e = DWt(10),
    {
      title: n,
      markdown: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    className: "ui-1yl5bsf"
  }, e[0] = r) : r = e[0];
  const s = r;
  let o;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    className: "ui-19aaqeu ui-ue2tf0"
  }, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = yr({
    rootClass: "ui-model-picker__parameter-submenu-details",
    stylexStyles: hwt.details
  }), e[2] = l) : l = e[2];
  const c = l;
  let u;
  e[3] !== n ? (u = Ux("div", {
    ...s,
    "data-testid": "parameter-submenu-title",
    children: n
  }), e[3] = n, e[4] = u) : u = e[4];
  let d;
  e[5] !== i ? (d = i !== void 0 && Ux("div", {
    ...a,
    "data-testid": "parameter-submenu-description",
    children: Ux(V6, {
      customComponents: oIp,
      children: i
    })
  }), e[5] = i, e[6] = d) : d = e[6];
  let h;
  return e[7] !== u || e[8] !== d ? (h = Ux(Cl.Section, {
    noDivider: !0,
    children: iFe("div", {
      className: c.className,
      style: c.style,
      children: [u, d]
    })
  }), e[7] = u, e[8] = d, e[9] = h) : h = e[9], h;
}
function l6S(t) {
  const e = DWt(11);
  let n, i;
  e[0] !== t.variant ? (i = c6S(t.variant), n = yn(hwt.alert, u6S(i)), e[0] = t.variant, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  const r = n;
  let s;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    className: "ui-euugli ui-1iyjqo2 ui-s83m0k ui-dl72j9"
  }, e[3] = s) : s = e[3];
  const o = s,
    a = `parameter-warning-${i}`;
  let l;
  e[4] !== t.children ? (l = Ux("div", {
    ...o,
    children: t.children
  }), e[4] = t.children, e[5] = l) : l = e[5];
  let c;
  return e[6] !== r || e[7] !== a || e[8] !== l || e[9] !== i ? (c = Ux("div", {
    ...r,
    "data-alert-tone": i,
    "data-testid": a,
    children: l
  }), e[6] = r, e[7] = a, e[8] = l, e[9] = i, e[10] = c) : c = e[10], c;
}
function c6S(t) {
  switch (t) {
    case "default":
    case "warning":
    case "serious":
      return t;
    default:
      return "default";
  }
}
function u6S(t) {
  switch (t) {
    case "default":
      return hwt.alertDefault;
    case "warning":
      return hwt.alertWarning;
    case "serious":
      return hwt.alertSerious;
  }
}
function d6S(t) {
  switch (t.id) {
    case "fast":
      return "lightning";
    case "context":
      return "book-open";
    case "thinking":
      return "thinking-high";
    case "effort":
    case "reasoning":
      return "brain";
    default:
      return "settings-gear";
  }
}
function h6S(t) {
  const e = DWt(20),
    {
      iconName: n,
      label: i,
      value: r,
      emphasis: s,
      "data-testid": o
    } = t,
    a = s === void 0 ? !1 : s;
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = Rpi({}, hwt.readOnlyRow), e[0] = l) : l = e[0];
  const c = l;
  let u;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (u = fda(), e[1] = u) : u = e[1];
  const d = u;
  let h;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    0: {},
    1: {
      className: "ui-1izesbo"
    }
  }, e[2] = h) : h = e[2];
  const p = h[!!a << 0];
  let f;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    0: {
      className: "ui-4b2ntj ui-uxw1ft"
    },
    1: {
      className: "ui-uxw1ft ui-1izesbo"
    }
  }, e[3] = f) : f = e[3];
  const g = f[!!a << 0],
    _ = a ? "yellow" : "tertiary";
  let b;
  e[4] !== n || e[5] !== _ ? (b = Ux($t, {
    name: n,
    size: "sm",
    color: _
  }), e[4] = n, e[5] = _, e[6] = b) : b = e[6];
  let y;
  e[7] !== r || e[8] !== g ? (y = Ux("div", {
    className: d.className,
    style: d.style,
    children: Ux("span", {
      ...g,
      children: r
    })
  }), e[7] = r, e[8] = g, e[9] = y) : y = e[9];
  let S;
  e[10] !== i || e[11] !== p ? (S = Ux("span", {
    ...p,
    children: i
  }), e[10] = i, e[11] = p, e[12] = S) : S = e[12];
  let k;
  e[13] !== b || e[14] !== y || e[15] !== S ? (k = Ux(lwt, {
    leading: b,
    trailing: y,
    children: S
  }), e[13] = b, e[14] = y, e[15] = S, e[16] = k) : k = e[16];
  let w;
  return e[17] !== o || e[18] !== k ? (w = Ux("div", {
    "data-testid": o,
    className: c.className,
    style: c.style,
    children: k
  }), e[17] = o, e[18] = k, e[19] = w) : w = e[19], w;
}
function sIp(t) {
  const e = DWt(12),
    {
      name: n,
      markdown: i
    } = t;
  let r;
  e[0] !== i ? (r = i?.trim(), e[0] = i, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (o = yr({
    rootClass: "ui-model-picker__parameter-submenu-details",
    stylexStyles: hwt.details
  }), e[2] = o) : o = e[2];
  const a = o;
  let l;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    className: "ui-1yl5bsf"
  }, e[3] = l) : l = e[3];
  const c = l;
  let u;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "ui-19aaqeu ui-ue2tf0"
  }, e[4] = u) : u = e[4];
  const d = u;
  let h;
  e[5] !== n ? (h = Ux("span", {
    ...c,
    children: Ux(V6, {
      children: n
    })
  }), e[5] = n, e[6] = h) : h = e[6];
  let p;
  e[7] !== s ? (p = s !== void 0 && s.length > 0 && Ux("span", {
    ...d,
    "data-testid": "parameter-value-info",
    children: Ux(V6, {
      children: s
    })
  }), e[7] = s, e[8] = p) : p = e[8];
  let f;
  return e[9] !== h || e[10] !== p ? (f = Ux(Cl.Section, {
    noDivider: !0,
    children: iFe("div", {
      className: a.className,
      style: a.style,
      children: [h, p]
    })
  }), e[9] = h, e[10] = p, e[11] = f) : f = e[11], f;
}
function p6S(t) {
  const e = DWt(17),
    {
      count: n,
      modelId: i
    } = t,
    {
      labels: r
    } = zS();
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    className: "ui-4b2ntj ui-uxw1ft"
  }, e[0] = s) : s = e[0];
  const o = s;
  let a;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (a = Ux($t, {
    name: "layers",
    size: "sm",
    color: "tertiary"
  }), e[1] = a) : a = e[1];
  let l;
  e[2] !== n ? (l = iFe("span", {
    ...o,
    children: [n, "x"]
  }), e[2] = n, e[3] = l) : l = e[3];
  let c;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (c = Ux($t, {
    name: "chevron-right",
    size: "sm",
    color: "tertiary"
  }), e[4] = c) : c = e[4];
  let u;
  e[5] !== l ? (u = Ux(Cl.SubMenuTrigger, {
    label: "Count",
    leading: a,
    trailing: iFe(h3a, {
      children: [l, c]
    }),
    children: "Count"
  }), e[5] = l, e[6] = u) : u = e[6];
  let d;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (d = Ux(sIp, {
    name: "Count",
    markdown: void 0
  }), e[7] = d) : d = e[7];
  let h;
  e[8] !== n || e[9] !== i ? (h = Ux(Cl.Section, {
    noDivider: !0,
    children: Ux(YEp, {
      count: n,
      modelId: i
    })
  }), e[8] = n, e[9] = i, e[10] = h) : h = e[10];
  let p;
  e[11] !== r.countOptions || e[12] !== h ? (p = iFe(Cl.SubMenuContent, {
    "aria-label": r.countOptions,
    "data-testid": "model-count-options-submenu",
    minWidth: EWt,
    maxWidth: EWt,
    children: [d, h]
  }), e[11] = r.countOptions, e[12] = h, e[13] = p) : p = e[13];
  let f;
  return e[14] !== u || e[15] !== p ? (f = iFe(Cl.SubMenu, {
    trigger: "hover",
    placement: "right",
    closeOnSelect: !1,
    children: [u, p]
  }), e[14] = u, e[15] = p, e[16] = f) : f = e[16], f;
}