function ohu(e) {
  const t = shu(35),
    {
      tertiaryAction: n,
      secondaryAction: i,
      primaryAction: r,
      overflowItem: s,
      overflowItems: o,
      showBorder: a
    } = e,
    c = a === void 0 ? !1 : a,
    l = !!n,
    u = !!i,
    h = !!r,
    p = l && !u && !h;
  let g;
  t[0] !== s || t[1] !== o ? (g = o ?? (s != null ? [s] : []), t[0] = s, t[1] = o, t[2] = g) : g = t[2];
  const f = g,
    v = f.length > 0 && l !== u,
    {
      containerRef: b,
      collapsedCount: y
    } = Ehv(v),
    w = y > 0;
  let E, x, A, M, D, L, O, F, H;
  if (t[3] !== w || t[4] !== b || t[5] !== h || t[6] !== u || t[7] !== l || t[8] !== p || t[9] !== r || t[10] !== f || t[11] !== i || t[12] !== c || t[13] !== n) {
    const j = Fdv(),
      q = qr({
        rootClass: "ui-tray-footer",
        stylexStyles: [j.root, p ? j.rootTertiaryOnly : null]
      }),
      z = Pn(j.tertiary, p ? j.tertiaryOnly : null),
      Y = Pn(j.primary);
    E = LI, H = !0, x = "md", A = q.className, M = c || void 0, D = b, L = q.style, O = w && f.length > 0 ? Ude("div", {
      className: ri("ui-tray-footer__tertiary", z.className),
      style: z.style,
      "data-measure": !0,
      children: Ude(Ahv, {
        items: f
      })
    }) : IBs(xhv, {
      children: [l ? Ude("div", {
        className: ri("ui-tray-footer__tertiary", z.className),
        style: z.style,
        "data-measure": !0,
        children: Ude(LI, {
          buttonVariant: "ghost",
          children: n
        })
      }) : null, u ? Ude(LI, {
        buttonVariant: "ghost",
        children: Ude("span", {
          "data-measure": !0,
          children: i
        })
      }) : null]
    }), F = h ? Ude("div", {
      className: ri("ui-tray-footer__primary", Y.className),
      style: Y.style,
      "data-measure": !0,
      children: Ude(LI, {
        buttonTone: "monochrome",
        children: r
      })
    }) : null, t[3] = w, t[4] = b, t[5] = h, t[6] = u, t[7] = l, t[8] = p, t[9] = r, t[10] = f, t[11] = i, t[12] = c, t[13] = n, t[14] = E, t[15] = x, t[16] = A, t[17] = M, t[18] = D, t[19] = L, t[20] = O, t[21] = F, t[22] = H;
  } else E = t[14], x = t[15], A = t[16], M = t[17], D = t[18], L = t[19], O = t[20], F = t[21], H = t[22];
  let B;
  t[23] !== A || t[24] !== M || t[25] !== D || t[26] !== L || t[27] !== O || t[28] !== F ? (B = IBs("div", {
    className: A,
    "data-show-border": M,
    ref: D,
    style: L,
    children: [O, F]
  }), t[23] = A, t[24] = M, t[25] = D, t[26] = L, t[27] = O, t[28] = F, t[29] = B) : B = t[29];
  let G;
  return t[30] !== E || t[31] !== x || t[32] !== B || t[33] !== H ? (G = Ude(E, {
    buttonRounded: H,
    buttonSize: x,
    children: B
  }), t[30] = E, t[31] = x, t[32] = B, t[33] = H, t[34] = G) : G = t[34], G;
}
function Ahv(e) {
  const t = shu(5),
    {
      items: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = Ude(Pi.Trigger, {
    children: Ude(rp, {
      "aria-label": "More actions",
      icon: "ellipsis",
      size: "sm"
    })
  }), t[0] = i) : i = t[0];
  let r;
  t[1] !== n ? (r = n.map(Rhv), t[1] = n, t[2] = r) : r = t[2];
  let s;
  return t[3] !== r ? (s = IBs(Pi, {
    children: [i, Ude(Pi.Content, {
      "aria-label": "More actions",
      placement: "top-start",
      children: r
    })]
  }), t[3] = r, t[4] = s) : s = t[4], s;
}
function Rhv(e) {
  return Ude(Pi.Item, {
    onSelect: e.onSelect,
    children: e.label
  }, e.label);
}
var Mhv = W({
  "TrayFooter.js"() {
    "use strict";

    I(), Ac(), Ihv(), Tf(), SSt(), yh(), xM(), $$(), pF();
  }
});
import { jsx as ahu, jsxs as Dhv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Phv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Lhv(e) {
  const t = Phv(9),
    {
      checked: n,
      children: i,
      onCheckedChange: r
    } = e;
  let s;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-pkkfsy ui-1ypdohk ui-87ps6o"
  }, t[0] = s) : s = t[0];
  const o = s;
  let a;
  t[1] !== n || t[2] !== r ? (a = ahu(_yt, {
    checked: n,
    onCheckedChange: r,
    size: "sm"
  }), t[1] = n, t[2] = r, t[3] = a) : a = t[3];
  let c;
  t[4] !== i ? (c = ahu($s, {
    as: "span",
    color: "secondary",
    size: "md",
    children: i
  }), t[4] = i, t[5] = c) : c = t[5];
  let l;
  return t[6] !== a || t[7] !== c ? (l = Dhv("label", {
    className: o.className,
    "data-component": "tray-footer-checkbox",
    style: o.style,
    children: [a, c]
  }), t[6] = a, t[7] = c, t[8] = l) : l = t[8], l;
}
var Nhv = W({
  "TrayFooterCheckbox.js"() {
    "use strict";

    I(), mw(), qse();
  }
});
import { jsx as Ohv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Fhv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Bhv(e) {
  const t = Fhv(12);
  let n, i;
  t[0] !== e ? ({
    children: n,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  let r, s, o;
  t[3] !== i ? (r = {
    className: "ui-1ks1olk ui-vwhms9 ui-16eceif"
  }, s = i, o = ri("ui-tray-footer__shortcut", r.className), t[3] = i, t[4] = r, t[5] = s, t[6] = o) : (r = t[4], s = t[5], o = t[6]);
  let a;
  return t[7] !== r.style || t[8] !== n || t[9] !== s || t[10] !== o ? (a = Ohv("span", {
    ...s,
    className: o,
    style: r.style,
    children: n
  }), t[7] = r.style, t[8] = n, t[9] = s, t[10] = o, t[11] = a) : a = t[11], a;
}
var Uhv = W({
  "TrayFooterShortcut.js"() {
    "use strict";

    I(), Tf();
  }
});
import { createContext as $hv, useContext as Hhv } from "./react-runtime/react/esm-index-production.js";
function wSt(e) {
  const t = Hhv(xBs);
  if (t === null) throw new Error(`${e} must be used within Tray.Header`);
  return t;
}
function chu(e, t) {
  Hdu(wSt(e), t);
}
var xBs,
  hUe = W({
    "TrayHeaderContext.js"() {
      "use strict";

      I(), p5i(), xBs = $hv(null);
    }
  });
import { jsx as ABs } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Whv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function lhu(e) {
  const t = Whv(15);
  let n, i, r, s;
  t[0] !== e ? ({
    children: n,
    paddingBottom: s,
    ref: r,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s) : (n = t[1], i = t[2], r = t[3], s = t[4]);
  const o = s === void 0 ? !0 : s,
    {
      hasSlot: a,
      registerSlot: c
    } = $du();
  let l;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (l = {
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
  }, t[5] = l) : l = t[5];
  const u = l[!!a("leading") << 2 | !!a("trailing") << 1 | (o === !1) << 0],
    h = o ? void 0 : "false";
  let p;
  t[6] !== n || t[7] !== i || t[8] !== r || t[9] !== u || t[10] !== h ? (p = ABs(LI, {
    buttonVariant: "text",
    iconButtonVariant: "text",
    children: ABs("div", {
      ...u,
      ...i,
      ref: r,
      "data-component": "tray-header",
      "data-padding-bottom": h,
      children: n
    })
  }), t[6] = n, t[7] = i, t[8] = r, t[9] = u, t[10] = h, t[11] = p) : p = t[11];
  let g;
  return t[12] !== c || t[13] !== p ? (g = ABs(xBs.Provider, {
    value: c,
    children: p
  }), t[12] = c, t[13] = p, t[14] = g) : g = t[14], g;
}
var Ghv = W({
  "TrayHeader.js"() {
    "use strict";

    I(), hUe(), p5i(), xM();
  }
});
import { jsx as uhu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as dhu } from "./react-runtime/react/esm-compiler-runtime-production.js";
function g5i(e) {
  const t = dhu(8);
  let n, i, r;
  t[0] !== e ? ({
    component: i,
    leading: r,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r) : (n = t[1], i = t[2], r = t[3]);
  const s = i === void 0 ? "tray-header-action-button" : i,
    o = r === void 0 ? !1 : r;
  wSt("Tray.HeaderActionButton");
  let a;
  return t[4] !== s || t[5] !== o || t[6] !== n ? (a = uhu(Xdu, {
    ...n,
    component: s,
    leading: o
  }), t[4] = s, t[5] = o, t[6] = n, t[7] = a) : a = t[7], a;
}
function jhv(e) {
  const t = dhu(2);
  let n;
  return t[0] !== e ? (n = uhu(g5i, {
    ...e
  }), t[0] = e, t[1] = n) : n = t[1], n;
}
var f5i = W({
  "TrayHeaderActionButton.js"() {
    "use strict";

    I(), hUe(), Qdu();
  }
});
import { jsx as Vhv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as qhv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function zhv(e) {
  const t = qhv(6);
  let n, i;
  t[0] !== e ? ({
    "aria-label": i,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  const r = i === void 0 ? "Back" : i;
  let s;
  return t[3] !== r || t[4] !== n ? (s = Vhv(g5i, {
    ...n,
    "aria-label": r,
    component: "tray-header-back-button",
    icon: "arrow-left",
    leading: !0
  }), t[3] = r, t[4] = n, t[5] = s) : s = t[5], s;
}
var Khv = W({
  "TrayHeaderBackButton.js"() {
    "use strict";

    I(), f5i();
  }
});
import { jsx as Yhv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Xhv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Zhv(e) {
  const t = Xhv(6);
  let n, i;
  t[0] !== e ? ({
    "aria-label": i,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  const r = i === void 0 ? "Close" : i;
  let s;
  return t[3] !== r || t[4] !== n ? (s = Yhv(g5i, {
    ...n,
    "aria-label": r,
    component: "tray-header-close-button",
    icon: "x"
  }), t[3] = r, t[4] = n, t[5] = s) : s = t[5], s;
}
var Qhv = W({
  "TrayHeaderCloseButton.js"() {
    "use strict";

    I(), f5i();
  }
});
import { jsx as Jhv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as epv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function tpv(e) {
  const t = epv(2),
    {
      children: n
    } = e;
  wSt("Tray.HeaderContent");
  let i;
  return t[0] !== n ? (i = Jhv("div", {
    className: "ui-78zum5 ui-dt5ytf ui-1iyjqo2 ui-s83m0k ui-dl72j9 ui-euugli ui-4jlmx6 ui-l56j7k ui-137clkk",
    "data-component": "tray-header-content",
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
var npv = W({
  "TrayHeaderContent.js"() {
    "use strict";

    I(), hUe();
  }
});
import { jsx as ipv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as rpv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function spv(e) {
  const t = rpv(8);
  let n, i, r;
  t[0] !== e ? ({
    children: n,
    truncate: r,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r) : (n = t[1], i = t[2], r = t[3]);
  const s = r === void 0 ? !1 : r;
  wSt("Tray.HeaderDescription");
  let o;
  return t[4] !== n || t[5] !== i || t[6] !== s ? (o = ipv(zdu, {
    ...i,
    component: "tray-header-description",
    truncate: s,
    children: n
  }), t[4] = n, t[5] = i, t[6] = s, t[7] = o) : o = t[7], o;
}
var opv = W({
  "TrayHeaderDescription.js"() {
    "use strict";

    I(), Ydu(), hUe();
  }
});
import { jsx as apv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as cpv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function lpv(e) {
  const t = cpv(6);
  let n, i;
  t[0] !== e ? ({
    "aria-label": i,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  const r = i === void 0 ? "Expand" : i;
  let s;
  return t[3] !== r || t[4] !== n ? (s = apv(g5i, {
    ...n,
    "aria-label": r,
    component: "tray-header-expand-button",
    icon: "arrows-expand-simple"
  }), t[3] = r, t[4] = n, t[5] = s) : s = t[5], s;
}
var upv = W({
  "TrayHeaderExpandButton.js"() {
    "use strict";

    I(), f5i();
  }
});
import { jsx as hhu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as dpv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function hpv(e) {
  const t = dpv(2),
    {
      children: n
    } = e;
  wSt("Tray.HeaderIcon");
  let i;
  return t[0] !== n ? (i = hhu(LI, {
    iconSize: "base",
    children: hhu("span", {
      className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-143f7z1 ui-11wthnw ui-2lah0s ui-16bvwqk ui-1a6rlst",
      "data-component": "tray-header-icon",
      children: n
    })
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
var ppv = W({
  "TrayHeaderIcon.js"() {
    "use strict";

    I(), hUe(), xM();
  }
});
import { jsx as mpv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as gpv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function fpv(e) {
  const t = gpv(2),
    {
      children: n
    } = e;
  chu("Tray.HeaderLeading", "leading");
  let i;
  return t[0] !== n ? (i = mpv("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-2lah0s ui-ehausa ui-4jlmx6",
    "data-component": "tray-header-leading",
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
var vpv = W({
  "TrayHeaderLeading.js"() {
    "use strict";

    I(), hUe();
  }
});
import { jsx as v5i, jsxs as phu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as RBs } from "./react-runtime/react/esm-compiler-runtime-production.js";
function mhu(e) {
  const t = RBs(16),
    {
      componentName: n,
      contextName: i
    } = e,
    {
      currentStepIndex: r,
      totalSteps: s,
      goToNextStep: o,
      goToPrevStep: a,
      isFirstStep: c,
      isLastStep: l
    } = UAn(i);
  if (s <= 1) return null;
  const u = `${n}-previous`;
  let h;
  t[0] !== a || t[1] !== c || t[2] !== u ? (h = v5i(rp, {
    "aria-label": "Previous step",
    "data-component": u,
    disabled: c,
    icon: "chevron-left",
    rootStyle: MBs.previousButton,
    size: "sm",
    variant: "text",
    onClick: a
  }), t[0] = a, t[1] = c, t[2] = u, t[3] = h) : h = t[3];
  const p = r + 1;
  let g;
  t[4] !== p || t[5] !== s ? (g = phu("span", {
    className: "ui-9ek82g ui-2b8uid ui-11wthnw ui-ss6m8b ui-uxw1ft ui-13gy8z5",
    children: [p, " of ", s]
  }), t[4] = p, t[5] = s, t[6] = g) : g = t[6];
  const f = `${n}-next`;
  let v;
  t[7] !== o || t[8] !== l || t[9] !== f ? (v = v5i(rp, {
    "aria-label": "Next step",
    "data-component": f,
    disabled: l,
    icon: "chevron-right",
    rootStyle: MBs.nextButton,
    size: "sm",
    variant: "text",
    onClick: o
  }), t[7] = o, t[8] = l, t[9] = f, t[10] = v) : v = t[10];
  let b;
  return t[11] !== n || t[12] !== h || t[13] !== g || t[14] !== v ? (b = phu("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-xhr3t",
    "data-component": n,
    children: [h, g, v]
  }), t[11] = n, t[12] = h, t[13] = g, t[14] = v, t[15] = b) : b = t[15], b;
}
function _pv() {
  const e = RBs(1);
  wSt("Tray.HeaderStepper");
  let t;
  return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = v5i(mhu, {
    componentName: "tray-header-stepper",
    contextName: "Tray.HeaderStepper"
  }), e[0] = t) : t = e[0], t;
}
function bpv() {
  const e = RBs(1);
  let t;
  return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = v5i(mhu, {
    componentName: "tray-stepper",
    contextName: "Tray.Stepper"
  }), e[0] = t) : t = e[0], t;
}
var MBs,
  ypv = W({
    "TrayHeaderStepper.js"() {
      "use strict";

      I(), P7t(), hUe(), pF(), MBs = {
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
import { jsx as ghu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Spv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function kpv(e) {
  const t = Spv(8),
    {
      children: n,
      size: i,
      tone: r,
      truncate: s,
      title: o
    } = e,
    a = i === void 0 ? "default" : i,
    c = r === void 0 ? "default" : r,
    l = s === void 0 ? !1 : s;
  wSt("Tray.HeaderTitle");
  const u = o ?? (l && typeof n == "string" ? n : void 0);
  let h;
  t[0] !== n ? (h = ghu(Wdu, {
    children: n
  }), t[0] = n, t[1] = h) : h = t[1];
  let p;
  return t[2] !== u || t[3] !== a || t[4] !== h || t[5] !== c || t[6] !== l ? (p = ghu(Jdu, {
    component: "tray-header-title",
    size: a,
    title: u,
    tone: c,
    truncate: l,
    children: h
  }), t[2] = u, t[3] = a, t[4] = h, t[5] = c, t[6] = l, t[7] = p) : p = t[7], p;
}
var wpv = W({
  "TrayHeaderTitle.js"() {
    "use strict";

    I(), hUe(), Vdu(), ehu();
  }
});
import { jsx as fhu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Cpv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Tpv(e) {
  const t = Cpv(2),
    {
      children: n
    } = e;
  chu("Tray.HeaderTrailing", "trailing");
  let i;
  return t[0] !== n ? (i = fhu(LI, {
    buttonRounded: !0,
    buttonSize: "md",
    buttonVariant: "text",
    iconButtonSize: "sm",
    children: fhu("div", {
      className: "ui-78zum5 ui-6s0dn4 ui-13a6bvl ui-ehausa ui-2lah0s ui-1a6rlst",
      "data-component": "tray-header-trailing",
      children: n
    })
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
var Epv = W({
  "TrayHeaderTrailing.js"() {
    "use strict";

    I(), hUe(), xM();
  }
});
function Ipv() {
  return {
    "data-component": DBs
  };
}
function xpv() {
  return {
    "data-component": PBs
  };
}
function vhu(e) {
  if (!e) return null;
  const t = e.querySelector(Shu);
  return t instanceof HTMLElement ? t : null;
}
function _hu(e) {
  return e ? Array.from(e.querySelectorAll(LBs)) : [];
}
function Apv(e) {
  const t = vhu(e);
  return t ? _hu(t)[0] ?? null : null;
}
function bhu(e) {
  if (!(e instanceof Element)) return null;
  const t = e.closest(LBs);
  return t instanceof HTMLElement ? t : null;
}
function Rpv(e) {
  return e.getAttribute("data-selected") === "true";
}
var DBs,
  PBs,
  yhu,
  LBs,
  Shu,
  _5i = W({
    "tray-step-selectors.js"() {
      "use strict";

      I(), DBs = "tray-step", PBs = "tray-option", yhu = `[data-component="${DBs}"]`, LBs = `[data-component="${PBs}"]`, Shu = `${yhu}[data-active]`;
    }
  });
import { jsxs as b5i, jsx as CJe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Mpv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as Dpv, useEffect as Ppv } from "./react-runtime/react/esm-index-production.js";
function Lpv(e, t) {
  return t === "letter" ? String.fromCharCode(65 + e) : String(e + 1);
}
function Npv(e) {
  const t = Mpv(58);
  let n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x;
  t[0] !== e ? ({
    id: o,
    label: c,
    index: a,
    variant: f,
    labelStyle: v,
    isTextInput: b,
    textInputPlaceholder: y,
    selected: w,
    onSelect: u,
    onTextChange: h,
    textValue: E,
    textInputContent: x,
    inputRef: s,
    labelSuffix: l,
    description: r,
    children: n,
    className: i,
    style: g,
    ...p
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p, t[12] = g, t[13] = f, t[14] = v, t[15] = b, t[16] = y, t[17] = w, t[18] = E, t[19] = x) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11], g = t[12], f = t[13], v = t[14], b = t[15], y = t[16], w = t[17], E = t[18], x = t[19]);
  const A = f === void 0 ? "badge" : f,
    M = v === void 0 ? "number" : v,
    D = b === void 0 ? !1 : b,
    L = y === void 0 ? "Type your response..." : y,
    O = w === void 0 ? !1 : w,
    F = E === void 0 ? "" : E,
    H = Dpv(null),
    B = s ?? H;
  let G;
  t[20] !== a || t[21] !== M ? (G = Lpv(a, M), t[20] = a, t[21] = M, t[22] = G) : G = t[22];
  const j = G,
    q = D && O;
  let z, Y;
  t[23] !== B || t[24] !== q ? (z = () => {
    q && typeof B != "function" && B?.current && B.current.focus();
  }, Y = [q, B], t[23] = B, t[24] = q, t[25] = z, t[26] = Y) : (z = t[25], Y = t[26]), Ppv(z, Y);
  let Z;
  t[27] !== o || t[28] !== u || t[29] !== q ? (Z = oe => {
    q || u?.(o);
  }, t[27] = o, t[28] = u, t[29] = q, t[30] = Z) : Z = t[30];
  const X = Z;
  let K;
  t[31] !== o || t[32] !== u || t[33] !== O || t[34] !== q ? (K = oe => {
    const ce = oe.key === "Enter",
      le = oe.key === " ";
    if (ce && O && !q) {
      oe.preventDefault();
      return;
    }
    (ce || le) && !q && (oe.preventDefault(), oe.stopPropagation(), u?.(o));
  }, t[31] = o, t[32] = u, t[33] = O, t[34] = q, t[35] = K) : K = t[35];
  const Q = K,
    te = Fpv,
    ee = Opv;
  let ne;
  if (t[36] !== j || t[37] !== n || t[38] !== i || t[39] !== r || t[40] !== X || t[41] !== Q || t[42] !== B || t[43] !== D || t[44] !== c || t[45] !== M || t[46] !== l || t[47] !== h || t[48] !== p || t[49] !== O || t[50] !== q || t[51] !== g || t[52] !== x || t[53] !== L || t[54] !== F || t[55] !== A) {
    const oe = Odv(),
      ce = Pn(oe.badge),
      le = Pn(oe.radioIndicator),
      ue = Pn(oe.content),
      de = Pn(oe.description),
      pe = Pn(oe.children),
      fe = Pn(oe.label),
      me = Pn(oe.labelSuffix),
      Ce = Pn(oe.input),
      ye = b5i($s, {
        className: ri("ui-tray-option__label", fe.className),
        style: fe.style,
        color: O ? "primary" : "secondary",
        "data-placeholder": D || void 0,
        children: [c, l && CJe($s, {
          className: ri("ui-tray-option__label-suffix", me.className),
          color: "tertiary",
          "data-label-suffix": !0,
          size: "inherit",
          style: me.style,
          children: l
        })]
      }),
      ke = () => A === "radio" ? CJe("span", {
        ...le,
        children: CJe(sFi, {
          checked: O
        })
      }) : CJe("span", {
        className: ri("ui-tray-option__badge", ce.className),
        style: ce.style,
        "data-label-style": M,
        "data-selected": O || void 0,
        children: j
      }),
      Re = () => {
        if (q) {
          const je = x ?? CJe("input", {
            ref: typeof B == "function" ? void 0 : B,
            type: "text",
            value: F,
            onChange: it => h?.(it.target.value),
            placeholder: L,
            className: ri("ui-tray-option__input", Ce.className),
            style: Ce.style,
            onClick: ee,
            onKeyDown: te
          });
          return b5i("div", {
            className: ri("ui-tray-option__content", ue.className),
            style: ue.style,
            children: [je, r && CJe($s, {
              className: ri("ui-tray-option__description", de.className),
              style: de.style,
              color: "tertiary",
              children: r
            })]
          });
        }
        return r || O && n ? b5i("div", {
          className: ri("ui-tray-option__content", ue.className),
          style: ue.style,
          children: [ye, r && CJe($s, {
            className: ri("ui-tray-option__description", de.className),
            style: de.style,
            color: "tertiary",
            children: r
          }), O && n && CJe("div", {
            className: ri("ui-tray-option__children", pe.className),
            style: pe.style,
            children: n
          })]
        }) : ye;
      },
      Ne = qr({
        rootClass: "ui-tray-option",
        stylexStyles: oe.root,
        className: i,
        style: g
      }),
      Ke = Ne.className;
    let qe;
    t[57] === Symbol.for("react.memo_cache_sentinel") ? (qe = xpv(), t[57] = qe) : qe = t[57], ne = b5i("button", {
      type: "button",
      "aria-pressed": A === "radio" ? O : void 0,
      className: Ke,
      ...qe,
      "data-selected": O || void 0,
      "data-text-input": D || void 0,
      "data-label-style": M,
      "data-variant": A,
      "data-has-description": r ? !0 : void 0,
      onClick: X,
      onKeyDown: Q,
      style: Ne.style,
      ...p,
      children: [ke(), Re()]
    }), t[36] = j, t[37] = n, t[38] = i, t[39] = r, t[40] = X, t[41] = Q, t[42] = B, t[43] = D, t[44] = c, t[45] = M, t[46] = l, t[47] = h, t[48] = p, t[49] = O, t[50] = q, t[51] = g, t[52] = x, t[53] = L, t[54] = F, t[55] = A, t[56] = ne;
  } else ne = t[56];
  return ne;
}
function Opv(e) {
  e.stopPropagation();
}
function Fpv(e) {
  e.key !== "Escape" && e.stopPropagation();
}
var Bpv = W({
  "TrayOption.js"() {
    "use strict";

    I(), Ac(), mw(), Tf(), SSt(), _5i(), oFi(), yh();
  }
});
import { jsxs as Upv, jsx as NBs } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as $pv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Hpv(e) {
  const t = $pv(15),
    {
      label: n,
      labelSuffix: i,
      description: r,
      animateDescription: s,
      descriptionShimmer: o,
      descriptionColor: a,
      labelClassName: c,
      descriptionClassName: l,
      mainClassName: u,
      labelStyle: h,
      mainStyle: p
    } = e,
    g = s === void 0 ? !1 : s,
    f = o === void 0 ? !1 : o;
  let v;
  t[0] !== r ? (v = r !== void 0 && r.trim().length > 0, t[0] = r, t[1] = v) : v = t[1];
  const b = v;
  let y;
  if (t[2] !== g || t[3] !== r || t[4] !== l || t[5] !== a || t[6] !== f || t[7] !== b || t[8] !== n || t[9] !== c || t[10] !== h || t[11] !== i || t[12] !== u || t[13] !== p) {
    const w = Fdu(),
      E = Pn(w.label, w.labelInlineDescription, h),
      x = Pn(w.main, p),
      A = Pn(w.description);
    y = Upv("span", {
      className: ri("ui-tray-row__main", x.className, u),
      style: x.style,
      "data-agent-row-content": !0,
      children: [NBs("span", {
        className: ri("ui-tray-row__label", E.className, c),
        style: E.style,
        "data-agent-row-label": !0,
        children: n
      }), i, b && g ? NBs(sJe, {
        className: ri("ui-tray-row__description", A.className, l),
        style: A.style,
        color: a ?? "secondary",
        "data-agent-row-description": !0,
        minHoldMs: MOs,
        shimmer: f,
        size: "md",
        text: r,
        textKey: r,
        weight: "regular"
      }) : b ? NBs($s, {
        className: ri("ui-tray-row__description", A.className, l),
        style: A.style,
        color: a ?? "secondary",
        size: "md",
        weight: "regular",
        "data-agent-row-description": !0,
        children: r
      }) : null]
    }), t[2] = g, t[3] = r, t[4] = l, t[5] = a, t[6] = f, t[7] = b, t[8] = n, t[9] = c, t[10] = h, t[11] = i, t[12] = u, t[13] = p, t[14] = y;
  } else y = t[14];
  return y;
}
var Wpv = W({
  "AgentRowContent.js"() {
    "use strict";

    I(), Ac(), Tf(), SSt(), D3i(), mw();
  }
});
import { jsx as Gpv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as jpv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function khu(e) {
  const t = jpv(17);
  let n, i, r, s, o, a;
  t[0] !== e ? ({
    className: i,
    children: n,
    rootStyle: s,
    style: o,
    visibility: a,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6]);
  const l = (a === void 0 ? "hover" : a) === "hover" ? OBs.hiddenUntilRowEngaged : null;
  let u;
  t[7] !== i || t[8] !== s || t[9] !== o || t[10] !== l ? (u = qr({
    rootClass: "ui-tray-row__hover-actions",
    stylexStyles: [OBs.root, l, s],
    className: i,
    style: o
  }), t[7] = i, t[8] = s, t[9] = o, t[10] = l, t[11] = u) : u = t[11];
  const h = u;
  let p;
  return t[12] !== h.className || t[13] !== h.style || t[14] !== n || t[15] !== r ? (p = Gpv("div", {
    className: h.className,
    "data-component": "tray-row-hover-actions",
    style: h.style,
    ...r,
    children: n
  }), t[12] = h.className, t[13] = h.style, t[14] = n, t[15] = r, t[16] = p) : p = t[16], p;
}
var OBs,
  whu = W({
    "TrayRowHoverActions.js"() {
      "use strict";

      I(), yh(), OBs = {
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
import { createContext as Vpv } from "./react-runtime/react/esm-index-production.js";
function qpv() {
  return {
    "data-tray-nav-row": !0
  };
}
function zpv() {
  return {
    "data-tray-rows-navigable": !0
  };
}
function FBs(e) {
  return [...e.querySelectorAll(y5i)];
}
function Kpv(e) {
  return e !== null && "matches" in e && typeof e.matches == "function" && e.matches(y5i);
}
function Ypv(e) {
  return e !== null && "closest" in e && typeof e.closest == "function" ? e.closest(y5i) : null;
}
function Chu(e) {
  return e.closest(Thu);
}
function Xpv(e) {
  const t = e.closest(".ui-tray"),
    n = e.ownerDocument.defaultView;
  let i = e.parentElement;
  for (; i !== null && i !== t && n !== null;) {
    const {
      overflowY: r
    } = n.getComputedStyle(i);
    if ((r === "auto" || r === "scroll") && i.scrollHeight > i.clientHeight) {
      const s = e.getBoundingClientRect(),
        o = i.getBoundingClientRect();
      s.top < o.top ? i.scrollTop -= o.top - s.top : s.bottom > o.bottom && (i.scrollTop += s.bottom - o.bottom);
      return;
    }
    i = i.parentElement;
  }
}
function BBs(e) {
  e.focus(Ehu), Xpv(e);
}
var UBs,
  Thu,
  y5i,
  Ehu,
  Ihu = W({
    "tray-rows-navigation.js"() {
      "use strict";

      I(), UBs = Vpv(null), Thu = "[data-tray-rows-navigable]", y5i = "[data-tray-nav-row]", Ehu = {
        focusVisible: !0,
        preventScroll: !0
      };
    }
  });
import { jsxs as S5i, jsx as Z6 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Zpv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as xhu, useContext as Qpv, useId as Jpv, useLayoutEffect as emv, Fragment as tmv } from "./react-runtime/react/esm-index-production.js";