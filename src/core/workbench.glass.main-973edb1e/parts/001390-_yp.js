function _yp(t) {
  const e = vyp(35),
    {
      tertiaryAction: n,
      secondaryAction: i,
      primaryAction: r,
      overflowItem: s,
      overflowItems: o,
      showBorder: a
    } = t,
    l = a === void 0 ? !1 : a,
    c = !!n,
    u = !!i,
    d = !!r,
    h = c && !u && !d;
  let p;
  e[0] !== s || e[1] !== o ? (p = o ?? (s != null ? [s] : []), e[0] = s, e[1] = o, e[2] = p) : p = e[2];
  const f = p,
    g = f.length > 0 && c !== u,
    {
      containerRef: _,
      collapsedCount: b
    } = myp(g),
    y = b > 0;
  let S, k, w, T, I, A, P, M, N;
  if (e[3] !== y || e[4] !== _ || e[5] !== d || e[6] !== u || e[7] !== c || e[8] !== h || e[9] !== r || e[10] !== f || e[11] !== i || e[12] !== l || e[13] !== n) {
    const j = jTS(),
      $ = yr({
        rootClass: "ui-tray-footer",
        stylexStyles: [j.root, h ? j.rootTertiaryOnly : null]
      }),
      H = yn(j.tertiary, h ? j.tertiaryOnly : null),
      W = yn(j.primary);
    S = yw, N = !0, k = "md", w = $.className, T = l || void 0, I = _, A = $.style, P = y && f.length > 0 ? xwe("div", {
      className: pi("ui-tray-footer__tertiary", H.className),
      style: H.style,
      "data-measure": !0,
      children: xwe(RES, {
        items: f
      })
    }) : r2a(AES, {
      children: [c ? xwe("div", {
        className: pi("ui-tray-footer__tertiary", H.className),
        style: H.style,
        "data-measure": !0,
        children: xwe(yw, {
          buttonVariant: "ghost",
          children: n
        })
      }) : null, u ? xwe(yw, {
        buttonVariant: "ghost",
        children: xwe("span", {
          "data-measure": !0,
          children: i
        })
      }) : null]
    }), M = d ? xwe("div", {
      className: pi("ui-tray-footer__primary", W.className),
      style: W.style,
      "data-measure": !0,
      children: xwe(yw, {
        buttonTone: "monochrome",
        children: r
      })
    }) : null, e[3] = y, e[4] = _, e[5] = d, e[6] = u, e[7] = c, e[8] = h, e[9] = r, e[10] = f, e[11] = i, e[12] = l, e[13] = n, e[14] = S, e[15] = k, e[16] = w, e[17] = T, e[18] = I, e[19] = A, e[20] = P, e[21] = M, e[22] = N;
  } else S = e[14], k = e[15], w = e[16], T = e[17], I = e[18], A = e[19], P = e[20], M = e[21], N = e[22];
  let O;
  e[23] !== w || e[24] !== T || e[25] !== I || e[26] !== A || e[27] !== P || e[28] !== M ? (O = r2a("div", {
    className: w,
    "data-show-border": T,
    ref: I,
    style: A,
    children: [P, M]
  }), e[23] = w, e[24] = T, e[25] = I, e[26] = A, e[27] = P, e[28] = M, e[29] = O) : O = e[29];
  let U;
  return e[30] !== S || e[31] !== k || e[32] !== O || e[33] !== N ? (U = xwe(S, {
    buttonRounded: N,
    buttonSize: k,
    children: O
  }), e[30] = S, e[31] = k, e[32] = O, e[33] = N, e[34] = U) : U = e[34], U;
}
function RES(t) {
  const e = vyp(5),
    {
      items: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = xwe(mn.Trigger, {
    children: xwe(co, {
      "aria-label": "More actions",
      icon: "ellipsis",
      size: "sm"
    })
  }), e[0] = i) : i = e[0];
  let r;
  e[1] !== n ? (r = n.map(PES), e[1] = n, e[2] = r) : r = e[2];
  let s;
  return e[3] !== r ? (s = r2a(mn, {
    children: [i, xwe(mn.Content, {
      "aria-label": "More actions",
      placement: "top-start",
      children: r
    })]
  }), e[3] = r, e[4] = s) : s = e[4], s;
}
function PES(t) {
  return xwe(mn.Item, {
    onSelect: t.onSelect,
    children: t.label
  }, t.label);
}
var MES = L({
  "TrayFooter.js"() {
    "use strict";

    E(), Za(), gyp(), rv(), iWt(), Zu(), uR(), n$(), nL();
  }
});
import { jsx as byp, jsxs as DES } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as NES } from "./react-runtime/react/esm-compiler-runtime-production.js";
function LES(t) {
  const e = NES(9),
    {
      checked: n,
      children: i,
      onCheckedChange: r
    } = t;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-pkkfsy ui-1ypdohk ui-87ps6o"
  }, e[0] = s) : s = e[0];
  const o = s;
  let a;
  e[1] !== n || e[2] !== r ? (a = byp(X3, {
    checked: n,
    onCheckedChange: r,
    size: "sm"
  }), e[1] = n, e[2] = r, e[3] = a) : a = e[3];
  let l;
  e[4] !== i ? (l = byp(Jt, {
    as: "span",
    color: "secondary",
    size: "md",
    children: i
  }), e[4] = i, e[5] = l) : l = e[5];
  let c;
  return e[6] !== a || e[7] !== l ? (c = DES("label", {
    className: o.className,
    "data-component": "tray-footer-checkbox",
    style: o.style,
    children: [a, l]
  }), e[6] = a, e[7] = l, e[8] = c) : c = e[8], c;
}
var OES = L({
  "TrayFooterCheckbox.js"() {
    "use strict";

    E(), Ob(), C_e();
  }
});
import { jsx as FES } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as BES } from "./react-runtime/react/esm-compiler-runtime-production.js";
function UES(t) {
  const e = BES(12);
  let n, i;
  e[0] !== t ? ({
    children: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  let r, s, o;
  e[3] !== i ? (r = {
    className: "ui-1ks1olk ui-vwhms9 ui-16eceif"
  }, s = i, o = pi("ui-tray-footer__shortcut", r.className), e[3] = i, e[4] = r, e[5] = s, e[6] = o) : (r = e[4], s = e[5], o = e[6]);
  let a;
  return e[7] !== r.style || e[8] !== n || e[9] !== s || e[10] !== o ? (a = FES("span", {
    ...s,
    className: o,
    style: r.style,
    children: n
  }), e[7] = r.style, e[8] = n, e[9] = s, e[10] = o, e[11] = a) : a = e[11], a;
}
var jES = L({
  "TrayFooterShortcut.js"() {
    "use strict";

    E(), rv();
  }
});
import { createContext as $ES, useContext as HES } from "./react-runtime/react/esm-index-production.js";
function oWt(t) {
  const e = HES(s2a);
  if (e === null) throw new Error(`${t} must be used within Tray.Header`);
  return e;
}
function yyp(t, e) {
  Qbp(oWt(t), e);
}
var s2a,
  ust = L({
    "TrayHeaderContext.js"() {
      "use strict";

      E(), L$r(), s2a = $ES(null);
    }
  });
import { jsx as o2a } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as WES } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Syp(t) {
  const e = WES(15);
  let n, i, r, s;
  e[0] !== t ? ({
    children: n,
    paddingBottom: s,
    ref: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const o = s === void 0 ? !0 : s,
    {
      hasSlot: a,
      registerSlot: l
    } = Xbp();
  let c;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    0: {
      className: "ui-u5oo3g ui-78zum5 ui-1cy8zhl ui-bhhsb1 ui-1nzur6r ui-2lah0s ui-ehausa ui-1ebb0lf ui-4wkmsb ui-g3p6pi ui-ptf4uz ui-1o7kk3e ui-1jkygx"
    },
    4: {
      className: "ui-u5oo3g ui-78zum5 ui-1cy8zhl ui-bhhsb1 ui-1nzur6r ui-2lah0s ui-ehausa ui-1ebb0lf ui-4wkmsb ui-g3p6pi ui-ptf4uz ui-1jkygx ui-yab65l"
    },
    2: {
      className: "ui-u5oo3g ui-78zum5 ui-1cy8zhl ui-bhhsb1 ui-1nzur6r ui-2lah0s ui-ehausa ui-1ebb0lf ui-4wkmsb ui-g3p6pi ui-ptf4uz ui-1o7kk3e ui-1yxiud8"
    },
    6: {
      className: "ui-u5oo3g ui-78zum5 ui-1cy8zhl ui-bhhsb1 ui-1nzur6r ui-2lah0s ui-ehausa ui-1ebb0lf ui-4wkmsb ui-g3p6pi ui-ptf4uz ui-yab65l ui-1yxiud8"
    },
    1: {
      className: "ui-u5oo3g ui-78zum5 ui-1cy8zhl ui-bhhsb1 ui-2lah0s ui-ehausa ui-1ebb0lf ui-4wkmsb ui-g3p6pi ui-ptf4uz ui-1o7kk3e ui-1jkygx ui-18d9i69"
    },
    5: {
      className: "ui-u5oo3g ui-78zum5 ui-1cy8zhl ui-bhhsb1 ui-2lah0s ui-ehausa ui-1ebb0lf ui-4wkmsb ui-g3p6pi ui-ptf4uz ui-1jkygx ui-yab65l ui-18d9i69"
    },
    3: {
      className: "ui-u5oo3g ui-78zum5 ui-1cy8zhl ui-bhhsb1 ui-2lah0s ui-ehausa ui-1ebb0lf ui-4wkmsb ui-g3p6pi ui-ptf4uz ui-1o7kk3e ui-1yxiud8 ui-18d9i69"
    },
    7: {
      className: "ui-u5oo3g ui-78zum5 ui-1cy8zhl ui-bhhsb1 ui-2lah0s ui-ehausa ui-1ebb0lf ui-4wkmsb ui-g3p6pi ui-ptf4uz ui-yab65l ui-1yxiud8 ui-18d9i69"
    }
  }, e[5] = c) : c = e[5];
  const u = c[!!a("leading") << 2 | !!a("trailing") << 1 | (o === !1) << 0],
    d = o ? void 0 : "false";
  let h;
  e[6] !== n || e[7] !== i || e[8] !== r || e[9] !== u || e[10] !== d ? (h = o2a(yw, {
    buttonVariant: "text",
    iconButtonVariant: "text",
    children: o2a("div", {
      ...u,
      ...i,
      ref: r,
      "data-component": "tray-header",
      "data-padding-bottom": d,
      children: n
    })
  }), e[6] = n, e[7] = i, e[8] = r, e[9] = u, e[10] = d, e[11] = h) : h = e[11];
  let p;
  return e[12] !== l || e[13] !== h ? (p = o2a(s2a.Provider, {
    value: l,
    children: h
  }), e[12] = l, e[13] = h, e[14] = p) : p = e[14], p;
}
var GES = L({
  "TrayHeader.js"() {
    "use strict";

    E(), ust(), L$r(), uR();
  }
});
import { jsx as kyp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as wyp } from "./react-runtime/react/esm-compiler-runtime-production.js";
function F$r(t) {
  const e = wyp(8);
  let n, i, r;
  e[0] !== t ? ({
    component: i,
    leading: r,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = i === void 0 ? "tray-header-action-button" : i,
    o = r === void 0 ? !1 : r;
  oWt("Tray.HeaderActionButton");
  let a;
  return e[4] !== s || e[5] !== o || e[6] !== n ? (a = kyp(oyp, {
    ...n,
    component: s,
    leading: o
  }), e[4] = s, e[5] = o, e[6] = n, e[7] = a) : a = e[7], a;
}
function qES(t) {
  const e = wyp(2);
  let n;
  return e[0] !== t ? (n = kyp(F$r, {
    ...t
  }), e[0] = t, e[1] = n) : n = e[1], n;
}
var B$r = L({
  "TrayHeaderActionButton.js"() {
    "use strict";

    E(), ust(), lyp();
  }
});
import { jsx as zES } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as VES } from "./react-runtime/react/esm-compiler-runtime-production.js";
function KES(t) {
  const e = VES(6);
  let n, i;
  e[0] !== t ? ({
    "aria-label": i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  const r = i === void 0 ? "Back" : i;
  let s;
  return e[3] !== r || e[4] !== n ? (s = zES(F$r, {
    ...n,
    "aria-label": r,
    component: "tray-header-back-button",
    icon: "arrow-left",
    leading: !0
  }), e[3] = r, e[4] = n, e[5] = s) : s = e[5], s;
}
var YES = L({
  "TrayHeaderBackButton.js"() {
    "use strict";

    E(), B$r();
  }
});
import { jsx as XES } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as QES } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ZES(t) {
  const e = QES(6);
  let n, i;
  e[0] !== t ? ({
    "aria-label": i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  const r = i === void 0 ? "Close" : i;
  let s;
  return e[3] !== r || e[4] !== n ? (s = XES(F$r, {
    ...n,
    "aria-label": r,
    component: "tray-header-close-button",
    icon: "x"
  }), e[3] = r, e[4] = n, e[5] = s) : s = e[5], s;
}
var JES = L({
  "TrayHeaderCloseButton.js"() {
    "use strict";

    E(), B$r();
  }
});
import { jsx as eIS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as tIS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function nIS(t) {
  const e = tIS(2),
    {
      children: n
    } = t;
  oWt("Tray.HeaderContent");
  let i;
  return e[0] !== n ? (i = eIS("div", {
    className: "ui-78zum5 ui-dt5ytf ui-1iyjqo2 ui-s83m0k ui-dl72j9 ui-euugli ui-4jlmx6 ui-l56j7k ui-137clkk",
    "data-component": "tray-header-content",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var iIS = L({
  "TrayHeaderContent.js"() {
    "use strict";

    E(), ust();
  }
});
import { jsx as rIS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as sIS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function oIS(t) {
  const e = sIS(8);
  let n, i, r;
  e[0] !== t ? ({
    children: n,
    truncate: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = r === void 0 ? !1 : r;
  oWt("Tray.HeaderDescription");
  let o;
  return e[4] !== n || e[5] !== i || e[6] !== s ? (o = rIS(iyp, {
    ...i,
    component: "tray-header-description",
    truncate: s,
    children: n
  }), e[4] = n, e[5] = i, e[6] = s, e[7] = o) : o = e[7], o;
}
var aIS = L({
  "TrayHeaderDescription.js"() {
    "use strict";

    E(), syp(), ust();
  }
});
import { jsx as lIS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as cIS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function uIS(t) {
  const e = cIS(6);
  let n, i;
  e[0] !== t ? ({
    "aria-label": i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  const r = i === void 0 ? "Expand" : i;
  let s;
  return e[3] !== r || e[4] !== n ? (s = lIS(F$r, {
    ...n,
    "aria-label": r,
    component: "tray-header-expand-button",
    icon: "arrows-expand-simple"
  }), e[3] = r, e[4] = n, e[5] = s) : s = e[5], s;
}
var dIS = L({
  "TrayHeaderExpandButton.js"() {
    "use strict";

    E(), B$r();
  }
});
import { jsx as Cyp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as hIS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function pIS(t) {
  const e = hIS(2),
    {
      children: n
    } = t;
  oWt("Tray.HeaderIcon");
  let i;
  return e[0] !== n ? (i = Cyp(yw, {
    iconSize: "base",
    children: Cyp("span", {
      className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-143f7z1 ui-11wthnw ui-2lah0s ui-16bvwqk ui-1a6rlst",
      "data-component": "tray-header-icon",
      children: n
    })
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var mIS = L({
  "TrayHeaderIcon.js"() {
    "use strict";

    E(), ust(), uR();
  }
});
import { jsx as fIS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as gIS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function vIS(t) {
  const e = gIS(2),
    {
      children: n
    } = t;
  yyp("Tray.HeaderLeading", "leading");
  let i;
  return e[0] !== n ? (i = fIS("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-2lah0s ui-ehausa ui-4jlmx6",
    "data-component": "tray-header-leading",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var _IS = L({
  "TrayHeaderLeading.js"() {
    "use strict";

    E(), ust();
  }
});
import { jsx as U$r, jsxs as Typ } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as a2a } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Eyp(t) {
  const e = a2a(16),
    {
      componentName: n,
      contextName: i
    } = t,
    {
      currentStepIndex: r,
      totalSteps: s,
      goToNextStep: o,
      goToPrevStep: a,
      isFirstStep: l,
      isLastStep: c
    } = vwn(i);
  if (s <= 1) return null;
  const u = `${n}-previous`;
  let d;
  e[0] !== a || e[1] !== l || e[2] !== u ? (d = U$r(co, {
    "aria-label": "Previous step",
    "data-component": u,
    disabled: l,
    icon: "chevron-left",
    rootStyle: l2a.previousButton,
    size: "sm",
    variant: "text",
    onClick: a
  }), e[0] = a, e[1] = l, e[2] = u, e[3] = d) : d = e[3];
  const h = r + 1;
  let p;
  e[4] !== h || e[5] !== s ? (p = Typ("span", {
    className: "ui-9ek82g ui-2b8uid ui-11wthnw ui-ss6m8b ui-uxw1ft ui-13gy8z5",
    children: [h, " of ", s]
  }), e[4] = h, e[5] = s, e[6] = p) : p = e[6];
  const f = `${n}-next`;
  let g;
  e[7] !== o || e[8] !== c || e[9] !== f ? (g = U$r(co, {
    "aria-label": "Next step",
    "data-component": f,
    disabled: c,
    icon: "chevron-right",
    rootStyle: l2a.nextButton,
    size: "sm",
    variant: "text",
    onClick: o
  }), e[7] = o, e[8] = c, e[9] = f, e[10] = g) : g = e[10];
  let _;
  return e[11] !== n || e[12] !== d || e[13] !== p || e[14] !== g ? (_ = Typ("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-xhr3t",
    "data-component": n,
    children: [d, p, g]
  }), e[11] = n, e[12] = d, e[13] = p, e[14] = g, e[15] = _) : _ = e[15], _;
}
function bIS() {
  const t = a2a(1);
  oWt("Tray.HeaderStepper");
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = U$r(Eyp, {
    componentName: "tray-header-stepper",
    contextName: "Tray.HeaderStepper"
  }), t[0] = e) : e = t[0], e;
}
function yIS() {
  const t = a2a(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = U$r(Eyp, {
    componentName: "tray-stepper",
    contextName: "Tray.Stepper"
  }), t[0] = e) : e = t[0], e;
}
var l2a,
  SIS = L({
    "TrayHeaderStepper.js"() {
      "use strict";

      E(), sWt(), ust(), nL(), l2a = {
        previousButton: {
          kayTVb: "ui-1g77sc7",
          $$css: !0
        },
        nextButton: {
          kayTVb: "ui-14yy4lh",
          $$css: !0
        }
      };
    }
  });
import { jsx as Iyp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as kIS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function wIS(t) {
  const e = kIS(8),
    {
      children: n,
      size: i,
      tone: r,
      truncate: s,
      title: o
    } = t,
    a = i === void 0 ? "default" : i,
    l = r === void 0 ? "default" : r,
    c = s === void 0 ? !1 : s;
  oWt("Tray.HeaderTitle");
  const u = o ?? (c && typeof n == "string" ? n : void 0);
  let d;
  e[0] !== n ? (d = Iyp(Zbp, {
    children: n
  }), e[0] = n, e[1] = d) : d = e[1];
  let h;
  return e[2] !== u || e[3] !== a || e[4] !== d || e[5] !== l || e[6] !== c ? (h = Iyp(cyp, {
    component: "tray-header-title",
    size: a,
    title: u,
    tone: l,
    truncate: c,
    children: d
  }), e[2] = u, e[3] = a, e[4] = d, e[5] = l, e[6] = c, e[7] = h) : h = e[7], h;
}
var CIS = L({
  "TrayHeaderTitle.js"() {
    "use strict";

    E(), ust(), typ(), uyp();
  }
});
import { jsx as xyp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as TIS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function EIS(t) {
  const e = TIS(2),
    {
      children: n
    } = t;
  yyp("Tray.HeaderTrailing", "trailing");
  let i;
  return e[0] !== n ? (i = xyp(yw, {
    buttonRounded: !0,
    buttonSize: "md",
    buttonVariant: "text",
    iconButtonSize: "sm",
    children: xyp("div", {
      className: "ui-78zum5 ui-6s0dn4 ui-13a6bvl ui-ehausa ui-2lah0s ui-1a6rlst",
      "data-component": "tray-header-trailing",
      children: n
    })
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var IIS = L({
  "TrayHeaderTrailing.js"() {
    "use strict";

    E(), ust(), uR();
  }
});
function Ayp() {
  return {
    "data-component": h2a
  };
}
function Ryp() {
  return {
    "data-component": p2a
  };
}
function j$r(t) {
  if (!t) return null;
  const e = t.querySelector(Pyp);
  return e instanceof HTMLElement ? e : null;
}
function xIS(t) {
  return t ? Array.from(t.querySelectorAll(m2a)) : [];
}
function c2a(t) {
  return t ? Array.from(t.querySelectorAll(f2a)) : [];
}
function u2a(t) {
  const e = j$r(t);
  return e ? c2a(e)[0] ?? null : null;
}
function $$r(t) {
  if (!(t instanceof Element)) return null;
  const e = t.closest(f2a);
  return e instanceof HTMLElement ? e : null;
}
function d2a(t) {
  return t.getAttribute("data-selected") === "true";
}
var h2a,
  p2a,
  m2a,
  f2a,
  Pyp,
  cbi = L({
    "tray-step-selectors.js"() {
      "use strict";

      E(), h2a = "tray-step", p2a = "tray-option", m2a = `[data-component="${h2a}"]`, f2a = `[data-component="${p2a}"]`, Pyp = `${m2a}[data-active]`;
    }
  });
import { jsxs as H$r, jsx as X0t } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as AIS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as RIS, useEffect as PIS } from "./react-runtime/react/esm-index-production.js";
function MIS(t, e) {
  return e === "letter" ? String.fromCharCode(65 + t) : String(t + 1);
}
function DIS(t) {
  const e = AIS(58);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k;
  e[0] !== t ? ({
    id: o,
    label: l,
    index: a,
    variant: f,
    labelStyle: g,
    isTextInput: _,
    textInputPlaceholder: b,
    selected: y,
    onSelect: u,
    onTextChange: d,
    textValue: S,
    textInputContent: k,
    inputRef: s,
    labelSuffix: c,
    description: r,
    children: n,
    className: i,
    style: p,
    ...h
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _, e[16] = b, e[17] = y, e[18] = S, e[19] = k) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15], b = e[16], y = e[17], S = e[18], k = e[19]);
  const w = f === void 0 ? "badge" : f,
    T = g === void 0 ? "number" : g,
    I = _ === void 0 ? !1 : _,
    A = b === void 0 ? "Type your response..." : b,
    P = y === void 0 ? !1 : y,
    M = S === void 0 ? "" : S,
    N = RIS(null),
    O = s ?? N;
  let U;
  e[20] !== a || e[21] !== T ? (U = MIS(a, T), e[20] = a, e[21] = T, e[22] = U) : U = e[22];
  const j = U,
    $ = I && P;
  let H, W;
  e[23] !== O || e[24] !== $ ? (H = () => {
    $ && typeof O != "function" && O?.current && O.current.focus();
  }, W = [$, O], e[23] = O, e[24] = $, e[25] = H, e[26] = W) : (H = e[25], W = e[26]), PIS(H, W);
  let z;
  e[27] !== o || e[28] !== u || e[29] !== $ ? (z = te => {
    $ || u?.(o);
  }, e[27] = o, e[28] = u, e[29] = $, e[30] = z) : z = e[30];
  const K = z;
  let G;
  e[31] !== o || e[32] !== u || e[33] !== P || e[34] !== $ ? (G = te => {
    const ie = te.key === "Enter",
      re = te.key === " ";
    if (ie && P && !$) {
      te.preventDefault();
      return;
    }
    (ie || re) && !$ && (te.preventDefault(), te.stopPropagation(), u?.(o));
  }, e[31] = o, e[32] = u, e[33] = P, e[34] = $, e[35] = G) : G = e[35];
  const Y = G,
    Q = LIS,
    X = NIS;
  let ee;
  if (e[36] !== j || e[37] !== n || e[38] !== i || e[39] !== r || e[40] !== K || e[41] !== Y || e[42] !== O || e[43] !== I || e[44] !== l || e[45] !== T || e[46] !== c || e[47] !== d || e[48] !== h || e[49] !== P || e[50] !== $ || e[51] !== p || e[52] !== k || e[53] !== A || e[54] !== M || e[55] !== w) {
    const te = UTS(),
      ie = yn(te.badge),
      re = yn(te.radioIndicator),
      se = yn(te.content),
      oe = yn(te.description),
      le = yn(te.children),
      ce = yn(te.label),
      ae = yn(te.labelSuffix),
      de = yn(te.input),
      ue = H$r(Jt, {
        className: pi("ui-tray-option__label", ce.className),
        style: ce.style,
        color: P ? "primary" : "secondary",
        "data-placeholder": I || void 0,
        children: [l, c && X0t(Jt, {
          className: pi("ui-tray-option__label-suffix", ae.className),
          color: "tertiary",
          "data-label-suffix": !0,
          size: "inherit",
          style: ae.style,
          children: c
        })]
      }),
      pe = () => w === "radio" ? X0t("span", {
        ...re,
        children: X0t(lvi, {
          checked: P
        })
      }) : X0t("span", {
        className: pi("ui-tray-option__badge", ie.className),
        style: ie.style,
        "data-label-style": T,
        "data-selected": P || void 0,
        children: j
      }),
      me = () => {
        if ($) {
          const _e = k ?? X0t("input", {
            ref: typeof O == "function" ? void 0 : O,
            type: "text",
            value: M,
            onChange: Ee => d?.(Ee.target.value),
            placeholder: A,
            className: pi("ui-tray-option__input", de.className),
            style: de.style,
            onClick: X,
            onKeyDown: Q
          });
          return H$r("div", {
            className: pi("ui-tray-option__content", se.className),
            style: se.style,
            children: [_e, r && X0t(Jt, {
              className: pi("ui-tray-option__description", oe.className),
              style: oe.style,
              color: "tertiary",
              children: r
            })]
          });
        }
        return r || P && n ? H$r("div", {
          className: pi("ui-tray-option__content", se.className),
          style: se.style,
          children: [ue, r && X0t(Jt, {
            className: pi("ui-tray-option__description", oe.className),
            style: oe.style,
            color: "tertiary",
            children: r
          }), P && n && X0t("div", {
            className: pi("ui-tray-option__children", le.className),
            style: le.style,
            children: n
          })]
        }) : ue;
      },
      fe = yr({
        rootClass: "ui-tray-option",
        stylexStyles: te.root,
        className: i,
        style: p
      }),
      be = fe.className;
    let ge;
    e[57] === Symbol.for("react.memo_cache_sentinel") ? (ge = Ryp(), e[57] = ge) : ge = e[57], ee = H$r("button", {
      type: "button",
      "aria-pressed": w === "radio" ? P : void 0,
      className: be,
      ...ge,
      "data-selected": P || void 0,
      "data-text-input": I || void 0,
      "data-label-style": T,
      "data-variant": w,
      "data-has-description": r ? !0 : void 0,
      onClick: K,
      onKeyDown: Y,
      style: fe.style,
      ...h,
      children: [pe(), me()]
    }), e[36] = j, e[37] = n, e[38] = i, e[39] = r, e[40] = K, e[41] = Y, e[42] = O, e[43] = I, e[44] = l, e[45] = T, e[46] = c, e[47] = d, e[48] = h, e[49] = P, e[50] = $, e[51] = p, e[52] = k, e[53] = A, e[54] = M, e[55] = w, e[56] = ee;
  } else ee = e[56];
  return ee;
}
function NIS(t) {
  t.stopPropagation();
}
function LIS(t) {
  t.key !== "Escape" && t.stopPropagation();
}
var OIS = L({
  "TrayOption.js"() {
    "use strict";

    E(), Za(), Ob(), rv(), iWt(), cbi(), n7r(), Zu();
  }
});
import { jsxs as FIS, jsx as g2a } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as BIS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Myp(t) {
  const e = BIS(15),
    {
      label: n,
      labelSuffix: i,
      description: r,
      animateDescription: s,
      descriptionShimmer: o,
      descriptionColor: a,
      labelClassName: l,
      descriptionClassName: c,
      mainClassName: u,
      labelStyle: d,
      mainStyle: h
    } = t,
    p = s === void 0 ? !1 : s,
    f = o === void 0 ? !1 : o;
  let g;
  e[0] !== r ? (g = r !== void 0 && r.trim().length > 0, e[0] = r, e[1] = g) : g = e[1];
  const _ = g;
  let b;
  if (e[2] !== p || e[3] !== r || e[4] !== c || e[5] !== a || e[6] !== f || e[7] !== _ || e[8] !== n || e[9] !== l || e[10] !== d || e[11] !== i || e[12] !== u || e[13] !== h) {
    const y = Vbp(),
      S = yn(y.label, y.labelInlineDescription, d),
      k = yn(y.main, h),
      w = yn(y.description);
    b = FIS("span", {
      className: pi("ui-tray-row__main", k.className, u),
      style: k.style,
      "data-agent-row-content": !0,
      children: [g2a("span", {
        className: pi("ui-tray-row__label", S.className, l),
        style: S.style,
        "data-agent-row-label": !0,
        children: n
      }), i, _ && p ? g2a(W5e, {
        className: pi("ui-tray-row__description", w.className, c),
        style: w.style,
        color: a ?? "secondary",
        "data-agent-row-description": !0,
        minHoldMs: sUr,
        shimmer: f,
        size: "md",
        text: r,
        textKey: r,
        weight: "regular"
      }) : _ ? g2a(Jt, {
        className: pi("ui-tray-row__description", w.className, c),
        style: w.style,
        color: a ?? "secondary",
        size: "md",
        weight: "regular",
        "data-agent-row-description": !0,
        children: r
      }) : null]
    }), e[2] = p, e[3] = r, e[4] = c, e[5] = a, e[6] = f, e[7] = _, e[8] = n, e[9] = l, e[10] = d, e[11] = i, e[12] = u, e[13] = h, e[14] = b;
  } else b = e[14];
  return b;
}
var Dyp = L({
  "AgentRowContent.js"() {
    "use strict";

    E(), Za(), rv(), iWt(), Jvi(), Ob();
  }
});
import { jsx as UIS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as jIS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Nyp(t) {
  const e = jIS(17);
  let n, i, r, s, o, a;
  e[0] !== t ? ({
    className: i,
    children: n,
    rootStyle: s,
    style: o,
    visibility: a,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6]);
  const c = (a === void 0 ? "hover" : a) === "hover" ? v2a.hiddenUntilRowEngaged : null;
  let u;
  e[7] !== i || e[8] !== s || e[9] !== o || e[10] !== c ? (u = yr({
    rootClass: "ui-tray-row__hover-actions",
    stylexStyles: [v2a.root, c, s],
    className: i,
    style: o
  }), e[7] = i, e[8] = s, e[9] = o, e[10] = c, e[11] = u) : u = e[11];
  const d = u;
  let h;
  return e[12] !== d.className || e[13] !== d.style || e[14] !== n || e[15] !== r ? (h = UIS("div", {
    className: d.className,
    "data-component": "tray-row-hover-actions",
    style: d.style,
    ...r,
    children: n
  }), e[12] = d.className, e[13] = d.style, e[14] = n, e[15] = r, e[16] = h) : h = e[16], h;
}
var v2a,
  Lyp = L({
    "TrayRowHoverActions.js"() {
      "use strict";

      E(), Zu(), v2a = {
        root: {
          k1xSpc: "ui-78zum5",
          kmuXW: "ui-2lah0s",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-5cdhqx",
          k1ekBW: "ui-19991ni",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-6ekqhr",
          $$css: !0
        },
        hiddenUntilRowEngaged: {
          kSiTet: "ui-g01cxk ui-164163c ui-ygt2mn ui-15o28g6 ui-15gtstu",
          kfzvcC: "ui-47corl ui-wlinoh ui-1p6cgxb ui-1dv5hm7",
          $$css: !0
        }
      };
    }
  });
import { createContext as $IS } from "./react-runtime/react/esm-index-production.js";
function HIS() {
  return {
    "data-tray-nav-row": !0
  };
}
function WIS() {
  return {
    "data-tray-rows-navigable": !0
  };
}
function W$r(t) {
  return [...t.querySelectorAll(q$r)];
}
function GIS(t) {
  return t !== null && "matches" in t && typeof t.matches == "function" && t.matches(q$r);
}
function qIS(t) {
  return t !== null && "closest" in t && typeof t.closest == "function" ? t.closest(q$r) : null;
}
function Oyp(t) {
  return t.closest(b2a);
}
function zIS(t) {
  const e = t.closest(".ui-tray"),
    n = t.ownerDocument.defaultView;
  let i = t.parentElement;
  for (; i !== null && i !== e && n !== null;) {
    const {
      overflowY: r
    } = n.getComputedStyle(i);
    if ((r === "auto" || r === "scroll") && i.scrollHeight > i.clientHeight) {
      const s = t.getBoundingClientRect(),
        o = i.getBoundingClientRect();
      s.top < o.top ? i.scrollTop -= o.top - s.top : s.bottom > o.bottom && (i.scrollTop += s.bottom - o.bottom);
      return;
    }
    i = i.parentElement;
  }
}
function G$r(t) {
  t.focus(Byp), zIS(t);
}
function Fyp(t, e) {
  for (const n of t.querySelectorAll(b2a)) {
    if (n.closest("[inert]") !== null) continue;
    const i = W$r(n),
      r = e === "first" ? i[0] : i[i.length - 1];
    if (r !== void 0) return G$r(r), r.ownerDocument.activeElement === r;
  }
  return !1;
}
var _2a,
  b2a,
  q$r,
  Byp,
  y2a = L({
    "tray-rows-navigation.js"() {
      "use strict";

      E(), _2a = $IS(null), b2a = "[data-tray-rows-navigable]", q$r = "[data-tray-nav-row]", Byp = {
        focusVisible: !0,
        preventScroll: !0
      };
    }
  });
import { jsxs as z$r, jsx as ZW } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as VIS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as Uyp, useContext as KIS, useId as YIS, useLayoutEffect as XIS, Fragment as QIS } from "./react-runtime/react/esm-index-production.js";