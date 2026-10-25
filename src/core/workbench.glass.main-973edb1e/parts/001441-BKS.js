function BKS({
  label: t,
  actions: e,
  visuallyHiddenLabel: n = !1,
  children: i,
  collapsed: r,
  onCollapsedChange: s,
  ref: o
}) {
  const a = W1i(null),
    l = W1i(null),
    {
      stuck: c,
      headerRef: u
    } = h5p({
      contentRef: a
    }),
    d = EKS(() => {
      s(!r);
    }, [r, s]),
    [h, p] = X6a(!1),
    f = W1i(r);
  return f.current !== r && (f.current = r, p(r)), IKS(() => {
    if (!r) return;
    const g = l.current,
      _ = g?.ownerDocument.defaultView;
    if (!g || !_) return;
    const b = _.setTimeout(() => p(!1), Number.parseFloat(_.getComputedStyle(g).transitionDuration) * 1e3);
    return () => _.clearTimeout(b);
  }, [r]), nTn("section", {
    ref: o,
    "data-collapsed": r,
    "data-visually-hidden-label": n || void 0,
    className: "ui-78zum5 ui-dt5ytf ui-euugli ui-f6zju3 ui-1yxiud8 ui-cnij5n ui-yab65l ui-137clkk ui-xs79tx",
    children: [nTn("div", {
      ref: u,
      "data-stuck": c || void 0,
      "data-surface-sidebar-group-header": "",
      ...{
        0: {
          className: "ui--default-marker ui-7wzq59 ui-13vifvy ui-1vjfegm ui-78zum5 ui-6s0dn4 ui-10v4ep9 ui-11twubx ui-jbqb8w"
        },
        1: {
          className: "ui--default-marker ui-7wzq59 ui-13vifvy ui-1vjfegm ui-78zum5 ui-6s0dn4 ui-10v4ep9 ui-11twubx ui-1o9u8df"
        }
      }[!!c << 0],
      children: [nTn("button", {
        "aria-expanded": !r,
        onClick: d,
        type: "button",
        ...{
          0: {
            className: "ui-jyslct ui-78zum5 ui-6s0dn4 ui-11twubx ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-jbqb8w ui-4b2ntj ui-11wthnw ui-1ja60sm ui-o1l8bm ui-dpxx8g ui-1ypdohk ui-1k57tk5 ui-4xl6zf ui-1t137rt ui-9v5kkp ui-718nlf ui-1jn6s22"
          },
          1: {
            className: "ui-jyslct ui-78zum5 ui-6s0dn4 ui-11twubx ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-jbqb8w ui-4b2ntj ui-11wthnw ui-1ja60sm ui-o1l8bm ui-dpxx8g ui-1ypdohk ui-1k57tk5 ui-4xl6zf ui-1t137rt ui-9v5kkp ui-718nlf ui-1jn6s22 ui-10l6tqk ui-akrjlu ui-jyxbwm ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-u4j5zy ui-oxmne4 ui-11y930c ui-1vidcv1 ui-6ikm8r ui-10wlt62 ui-1hyvwdk ui-uxw1ft"
          }
        }[!!n << 0],
        children: [FD($t, {
          name: r ? "chevron-right" : "chevron-down",
          size: "sm",
          "aria-hidden": !0,
          color: "tertiary"
        }), FD("span", {
          className: "ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft",
          children: t
        })]
      }), e ? FD("div", {
        className: "ui-78zum5 ui-6s0dn4 ui-11twubx ui-2lah0s ui-g01cxk ui-10fghso ui-jllriq ui-47corl ui-1ee1tve ui-ayr7bw ui-19991ni ui-7pq1vu ui-wji4o3",
        children: e
      }) : null]
    }), FD("div", {
      ref: l,
      ...{
        0: {
          className: "ui-rvj5dj ui-euugli ui-1qn9uv2 ui-4wkmsb ui-1bqoo3p ui-qh6bsh ui-1tu4anv"
        },
        1: {
          className: "ui-rvj5dj ui-ihq33y ui-euugli ui-1qn9uv2 ui-4wkmsb ui-1bqoo3p ui-qh6bsh"
        }
      }[!!r << 0],
      children: FD("div", {
        className: "ui-2lwn1j ui-b3r6kr",
        children: FD("div", {
          ref: a,
          "aria-hidden": r || void 0,
          ...(r ? {
            inert: !0
          } : {}),
          ...{
            0: {
              className: "ui-78zum5 ui-dt5ytf ui-euugli ui-5cdhqx ui-1hc1fzr ui-nn1q72 ui-6o7n8i ui-4wkmsb ui-1bqoo3p ui-qh6bsh ui-493x5y ui-1o7kk3e"
            },
            1: {
              className: "ui-78zum5 ui-dt5ytf ui-euugli ui-5cdhqx ui-6o7n8i ui-4wkmsb ui-1bqoo3p ui-qh6bsh ui-493x5y ui-1o7kk3e ui-g01cxk ui-47corl ui-1uqg51p"
            }
          }[!!r << 0],
          children: r && !h ? null : i
        })
      })
    })]
  });
}
function UKS(t) {
  const e = nJ(10),
    {
      children: n,
      active: i,
      disabled: r,
      tone: s,
      rootStyle: o,
      ref: a
    } = t,
    l = i === void 0 ? !1 : i,
    c = r === void 0 ? !1 : r,
    u = s === void 0 ? "default" : s,
    d = l || void 0,
    h = c || void 0;
  let p;
  e[0] !== o || e[1] !== u ? (p = yn(m5p, q1i.root, u === "agent" ? q1i.toneAgent : null, o), e[0] = o, e[1] = u, e[2] = p) : p = e[2];
  let f;
  return e[3] !== n || e[4] !== a || e[5] !== d || e[6] !== h || e[7] !== p || e[8] !== u ? (f = FD("div", {
    ref: a,
    "data-active": d,
    "data-disabled": h,
    "data-surface-sidebar-row": "",
    "data-tone": u,
    ...p,
    children: n
  }), e[3] = n, e[4] = a, e[5] = d, e[6] = h, e[7] = p, e[8] = u, e[9] = f) : f = e[9], f;
}
function jKS(t) {
  const e = nJ(12),
    {
      children: n,
      disabled: i,
      onClick: r,
      onMouseDown: s,
      onMouseUp: o,
      onSelect: a,
      ref: l,
      "aria-expanded": c,
      "aria-label": u
    } = t,
    d = i === void 0 ? !1 : i;
  let h;
  e[0] !== r || e[1] !== a ? (h = g => {
    r?.(g), g.defaultPrevented || a?.();
  }, e[0] = r, e[1] = a, e[2] = h) : h = e[2];
  const p = h;
  let f;
  return e[3] !== c || e[4] !== u || e[5] !== n || e[6] !== d || e[7] !== p || e[8] !== s || e[9] !== o || e[10] !== l ? (f = FD("button", {
    ref: l,
    "aria-expanded": c,
    "aria-label": u,
    disabled: d,
    onClick: p,
    onMouseDown: s,
    onMouseUp: o,
    type: "button",
    className: "ui-jyslct ui-78zum5 ui-6s0dn4 ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-pwgvza ui-pkkfsy ui-f6zju3 ui-g31tg3 ui-cnij5n ui-43mhey ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-1vb4fzf ui-14gibnr ui-1u51yxl ui-10a2chs ui-jbqb8w ui-1heor9g ui-jb2p0i ui-dpxx8g ui-1ypdohk ui-tgyt42 ui-1k57tk5 ui-4xl6zf ui-1t137rt ui-9v5kkp ui-718nlf ui-1jn6s22",
    children: n
  }), e[3] = c, e[4] = u, e[5] = n, e[6] = d, e[7] = p, e[8] = s, e[9] = o, e[10] = l, e[11] = f) : f = e[11], f;
}
function $KS(t) {
  const e = nJ(5),
    {
      children: n,
      ref: i
    } = t;
  let r;
  e[0] !== n ? (r = FD(yw, {
    buttonRootStyle: q1i.actionsControl,
    iconButtonRootStyle: q1i.actionsControl,
    children: n
  }), e[0] = n, e[1] = r) : r = e[1];
  let s;
  return e[2] !== i || e[3] !== r ? (s = FD("span", {
    ref: i,
    className: "ui-78zum5 ui-10l6tqk ui-1cuq3vb ui-afngl9 ui-tijo5x ui-13vifvy ui-1ey2m1c ui-g01cxk ui-859aal ui-1ptiosd ui-lshs6z ui-gysfsc ui-mi5b9 ui-8u565s ui-1m3q9qj ui-1fs5hgz ui-6s0dn4 ui-137clkk ui-2lah0s ui-8x9d4c ui-g31tg3",
    children: r
  }), e[2] = i, e[3] = r, e[4] = s) : s = e[4], s;
}
function HKS(t) {
  const e = nJ(5),
    {
      faviconUrl: n,
      icon: i
    } = t,
    [r, s] = X6a(!1);
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = () => {
    s(!0);
  }, e[0] = o) : o = e[0];
  const a = o;
  if (n && !r) {
    let u;
    return e[1] !== n ? (u = FD("img", {
      alt: "",
      onError: a,
      src: n,
      className: "ui-1lliihq ui-ek66a6 ui-1q5geii ui-19kjcj4 ui-1rlb8dw ui-tg4lcy ui-10zfh2d ui-ipogy4"
    }), e[1] = n, e[2] = u) : u = e[2], u;
  }
  const l = i ?? f5p;
  let c;
  return e[3] !== l ? (c = FD($t, {
    "aria-hidden": "true",
    color: "tertiary",
    name: l,
    size: g5p
  }), e[3] = l, e[4] = c) : c = e[4], c;
}
function WKS(t) {
  const e = nJ(7),
    {
      children: n,
      faviconUrl: i,
      icon: r,
      ref: s
    } = t;
  let o;
  e[0] !== n || e[1] !== i || e[2] !== r ? (o = n ?? FD(HKS, {
    faviconUrl: i,
    icon: r
  }, i), e[0] = n, e[1] = i, e[2] = r, e[3] = o) : o = e[3];
  let a;
  return e[4] !== s || e[5] !== o ? (a = FD("span", {
    ref: s,
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-1pwdyn5 ui-1vatr1o ui-1lbmi28",
    children: o
  }), e[4] = s, e[5] = o, e[6] = a) : a = e[6], a;
}
function GKS(t) {
  const e = nJ(5),
    {
      children: n,
      grow: i,
      ref: r
    } = t;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    0: {
      className: "ui-1lliihq ui-1c4vz4f ui-5wqa0o ui-dl72j9 ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-1heor9g ui-11wthnw ui-1ja60sm"
    },
    1: {
      className: "ui-1lliihq ui-5wqa0o ui-dl72j9 ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-1heor9g ui-11wthnw ui-1ja60sm ui-1iyjqo2"
    }
  }, e[0] = s) : s = e[0];
  const o = s[!!i << 0];
  let a;
  return e[1] !== n || e[2] !== r || e[3] !== o ? (a = FD("span", {
    ref: r,
    ...o,
    children: n
  }), e[1] = n, e[2] = r, e[3] = o, e[4] = a) : a = e[4], a;
}
function qKS(t) {
  const e = nJ(3),
    {
      children: n,
      ref: i
    } = t;
  let r;
  return e[0] !== n || e[1] !== i ? (r = FD("span", {
    ref: i,
    className: "ui-1lliihq ui-1c4vz4f ui-s83m0k ui-dl72j9 ui-euugli ui-193iq5w ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-4b2ntj ui-y5h43f ui-19ji09o",
    children: n
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
function zKS(t) {
  const e = nJ(14),
    {
      icon: n,
      title: i,
      body: r,
      action: s,
      ref: o
    } = t;
  let a;
  e[0] !== n ? (a = n ? FD($t, {
    "aria-hidden": "true",
    color: "tertiary",
    name: n,
    size: "lg",
    className: "ui-1lbmi28"
  }) : null, e[0] = n, e[1] = a) : a = e[1];
  let l;
  e[2] !== i ? (l = FD("div", {
    className: "ui-19aaqeu ui-1wm8ruf ui-spwq11 ui-o1l8bm",
    children: i
  }), e[2] = i, e[3] = l) : l = e[3];
  let c;
  e[4] !== r ? (c = r ? FD("div", {
    className: "ui-4b2ntj ui-y5h43f ui-19ji09o",
    children: r
  }) : null, e[4] = r, e[5] = c) : c = e[5];
  let u;
  e[6] !== s ? (u = s ? FD("div", {
    className: "ui-78zum5 ui-l56j7k",
    children: s
  }) : null, e[6] = s, e[7] = u) : u = e[7];
  let d;
  return e[8] !== o || e[9] !== a || e[10] !== l || e[11] !== c || e[12] !== u ? (d = nTn("div", {
    ref: o,
    className: "ui-78zum5 ui-dt5ytf ui-6s0dn4 ui-l56j7k ui-euugli ui-1y1no57 ui-t9g0qb ui-1jkygx ui-20eq2h ui-1o7kk3e ui-ehausa ui-2b8uid ui-4b2ntj",
    children: [a, l, c, u]
  }), e[8] = o, e[9] = a, e[10] = l, e[11] = c, e[12] = u, e[13] = d) : d = e[13], d;
}
var p5p,
  m5p,
  G1i,
  f5p,
  g5p,
  v5p,
  q1i,
  Tw,
  VKS = L({
    "SurfaceSidebar.js"() {
      "use strict";

      E(), Za(), u5p(), y2(), xd(), uR(), p5p = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, m5p = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, G1i = "ui-surface-sidebar-sticky-mask-refresh", f5p = "globe", g5p = K6a, v5p = {
        root: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-ehausa",
          kmuXW: "ui-2lah0s",
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-b6dno7",
          kE3dHu: "ui-yab65l",
          $$css: !0
        }
      }, q1i = {
        root: {
          k1xSpc: "ui-78zum5",
          kVAEAm: "ui-1n2onr6",
          kGNEyG: "ui-6s0dn4",
          kzqmXN: "ui-h8yej3",
          k7Eaqz: "ui-euugli",
          kAzted: "ui-pwgvza",
          kIxVMA: "ui-1vb4fzf",
          ksF3WI: "ui-14gibnr",
          kYm2EN: "ui-1u51yxl",
          kqGeR4: "ui-10a2chs",
          kWkggS: "ui-jbqb8w ui-1pjwk9d ui-16iue8j ui-9m1kzz",
          kMwMTN: "ui-19aaqeu ui-yse9zh ui-12a3r7o",
          kSiTet: "ui-1hc1fzr ui-1txktq0",
          kfSwDN: "ui-87ps6o",
          k1ekBW: "ui-7h6xqb",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-wji4o3",
          $$css: !0
        },
        toneAgent: {
          kWkggS: "ui-jbqb8w ui-f5fm8p ui-6sdl7v ui-10c5kzx",
          kMwMTN: "ui-1izesbo ui-1tvprg4 ui-qypma1",
          $$css: !0
        },
        actionsControl: {
          kfzvcC: "ui-67bb7w ui-7gqb9v ui-1czf3md",
          k33iCy: "ui-587xzo",
          $$css: !0
        }
      }, Tw = Object.assign(AKS, {
        Header: RKS,
        HeaderTitle: PKS,
        HeaderActions: MKS,
        HeaderRow: DKS,
        Section: NKS,
        Scroll: LKS,
        Group: OKS,
        GroupEmpty: FKS,
        CollapsibleGroup: BKS,
        Row: UKS,
        RowButton: jKS,
        RowLeading: WKS,
        RowTitle: GKS,
        RowSecondary: qKS,
        RowActions: $KS,
        Empty: zKS
      });
    }
  });
import { jsx as _5p } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as KKS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function b5p(t) {
  const e = KKS(6),
    {
      children: n,
      layout: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    0: {
      className: "ui-9f619 ui-78zum5 ui-dt5ytf ui-6s0dn4 ui-2lwn1j ui-1odjw0f ui-185mbhu ui-1vlzqir ui-16vt6tx ui-1xlntvz ui-1kb82z ui-kh2ocl ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-h8yej3"
    },
    1: {
      className: "ui-9f619 ui-78zum5 ui-dt5ytf ui-6s0dn4 ui-h8yej3 ui-2lwn1j ui-1odjw0f ui-185mbhu ui-1vlzqir ui-16vt6tx ui-1xlntvz ui-1kb82z ui-10l6tqk ui-13vifvy ui-3m8u43 ui-1ey2m1c ui-u96u03 ui-1vjfegm ui-1ua6jya"
    }
  }, e[0] = r) : r = e[0];
  const s = r[(i === "overlay") << 0];
  let o;
  e[1] !== n ? (o = _5p("div", {
    "data-component": "tab-empty-state-content",
    className: "ui-9f619 ui-78zum5 ui-dt5ytf ui-1dbef6d ui-h8yej3 ui-7kya4p ui-euugli",
    children: n
  }), e[1] = n, e[2] = o) : o = e[2];
  let a;
  return e[3] !== s || e[4] !== o ? (a = _5p("div", {
    "data-component": "tab-empty-state",
    ...s,
    children: o
  }), e[3] = s, e[4] = o, e[5] = a) : a = e[5], a;
}
var y5p = L({
  "TabEmptyStateFrame.js"() {
    "use strict";

    E();
  }
});
import { jsx as YKS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as XKS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function QKS(t) {
  const e = XKS(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = YKS(b5p, {
    layout: "inline",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var ZKS = L({
  "TabEmptyStateInline.js"() {
    "use strict";

    E(), y5p();
  }
});
import { jsx as JKS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as eYS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function tYS(t) {
  const e = eYS(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = JKS(b5p, {
    layout: "overlay",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var nYS = L({
  "TabEmptyStateOverlay.js"() {
    "use strict";

    E(), y5p();
  }
});
import { jsx as Q6a, jsxs as iYS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as rYS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function sYS(t) {
  const e = rYS(12),
    {
      value: n,
      onValueChange: i,
      onSubmit: r,
      placeholder: s,
      "aria-label": o
    } = t;
  let a;
  e[0] !== i ? (a = p => {
    i(p.target.value);
  }, e[0] = i, e[1] = a) : a = e[1];
  const l = a;
  let c;
  e[2] !== r || e[3] !== n ? (c = p => {
    p.nativeEvent.isComposing || p.nativeEvent.keyCode === 229 || p.key !== "Enter" || r === void 0 || (p.preventDefault(), r(n));
  }, e[2] = r, e[3] = n, e[4] = c) : c = e[4];
  const u = c;
  let d;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (d = Q6a(Fu.Icon, {
    name: "search"
  }), e[5] = d) : d = e[5];
  let h;
  return e[6] !== o || e[7] !== l || e[8] !== u || e[9] !== s || e[10] !== n ? (h = Q6a("div", {
    "data-component": "tab-empty-state-search",
    className: "ui-kh2ocl ui-14atkfc ui-euugli ui-4so5ww ui-1uokl23",
    children: iYS(Fu.Root, {
      rootStyle: S5p.searchInput,
      shape: "pill",
      size: "lg",
      variant: "default",
      children: [d, Q6a(Fu.Input, {
        "aria-label": o,
        onChange: l,
        onKeyDown: u,
        placeholder: s,
        value: n
      })]
    })
  }), e[6] = o, e[7] = l, e[8] = u, e[9] = s, e[10] = n, e[11] = h) : h = e[11], h;
}
var S5p,
  oYS = L({
    "TabEmptyStateSearch.js"() {
      "use strict";

      E(), Uhe(), S5p = {
        searchInput: {
          "--ui-input-group-padding-inline": "ui-1nphaac",
          kOIVth: "ui-yk9oa5",
          $$css: !0
        }
      };
    }
  });
import { jsx as aYS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as lYS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function cYS(t) {
  const e = lYS(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = aYS("div", {
    "data-component": "tab-empty-state-sections",
    className: "ui-9f619 ui-78zum5 ui-dt5ytf ui-1jlwbde ui-h8yej3 ui-euugli ui-13ly8rp ui-g31tg3 ui-1xlntvz ui-43mhey",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var uYS = L({
    "TabEmptyStateSections.js"() {
      "use strict";

      E();
    }
  }),
  z_e,
  dYS = L({
    "TabEmptyState.js"() {
      "use strict";

      E(), ZKS(), nYS(), oYS(), uYS(), z_e = {
        Inline: QKS,
        Overlay: tYS,
        Search: sYS,
        Sections: cYS
      };
    }
  }),
  k5p,
  w5p,
  C5p,
  z1i,
  Z6a = L({
    "tab-activation-history.js"() {
      "use strict";

      E(), k5p = Object.defineProperty, w5p = (t, e, n) => e in t ? k5p(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, C5p = (t, e, n) => w5p(t, typeof e != "symbol" ? e + "" : e, n), z1i = class {
        constructor() {
          C5p(this, "_previousTabIds", new Set());
        }
        record(t) {
          const {
            previousTabId: e,
            nextTabId: n
          } = t;
          e !== null && (this._previousTabIds.delete(e), this._previousTabIds.add(e)), n !== null && this._previousTabIds.delete(n);
        }
        findPreviousTab(t, e, n) {
          const i = new Map(t.map(s => [s.id, s]));
          for (const s of e) s.registered && i.set(s.id, s);
          let r;
          for (const s of this._previousTabIds) {
            if (n.excludedTabIds.has(s)) continue;
            const o = i.get(s);
            o && n.isTabEligible(o) && (r = s);
          }
          return r;
        }
        delete(t) {
          this._previousTabIds.delete(t);
        }
      };
    }
  }),
  T5p,
  E5p,
  I5p,
  x5p,
  hYS = L({
    "tab-active-selection-model.js"() {
      "use strict";

      E(), T5p = Object.defineProperty, E5p = (t, e, n) => e in t ? T5p(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, I5p = (t, e, n) => E5p(t, typeof e != "symbol" ? e + "" : e, n), x5p = class {
        constructor() {
          I5p(this, "scopes", new Map());
        }
        get activeScope() {
          let t;
          for (const e of this.scopes.values()) t = e;
          return t;
        }
        set(t, e) {
          this.scopes.delete(t), this.scopes.set(t, {
            tabIds: [...e.tabIds],
            fallbackTabId: e.fallbackTabId,
            isTabEligible: e.isTabEligible
          });
        }
        clear(t) {
          return this.scopes.delete(t);
        }
        isTabEligible(t, e) {
          const n = this.activeScope;
          if (!n || t === n.fallbackTabId) return !0;
          const i = e.find(r => r.id === t);
          return i !== void 0 && n.isTabEligible(i);
        }
        isActiveTabEligible(t, e) {
          const n = this.activeScope;
          return n ? t === n.fallbackTabId ? n.fallbackTabId !== null || !e.some(i => n.isTabEligible(i)) : t !== null && this.isTabEligible(t, e) : !1;
        }
        resolveActiveTabId(t, e) {
          const n = this.activeScope;
          if (!n) return null;
          const i = new Map(t.map(o => [o.id, o])),
            r = o => {
              const a = i.get(o);
              return a !== void 0 && n.isTabEligible(a);
            },
            s = e?.removedActiveTabId ? n.tabIds.indexOf(e.removedActiveTabId) : -1;
          if (s >= 0) {
            for (let o = s + 1; o < n.tabIds.length; o++) {
              const a = n.tabIds[o];
              if (r(a)) return a;
            }
            for (let o = s - 1; o >= 0; o--) {
              const a = n.tabIds[o];
              if (r(a)) return a;
            }
          } else for (const o of n.tabIds) if (r(o)) return o;
          return n.fallbackTabId === e?.disallowFallbackTabId ? null : n.fallbackTabId;
        }
      };
    }
  });
function A5p(t) {
  const e = crypto.randomUUID();
  return `${t}-${e}`;
}
function J6a(t, e) {
  const n = t.label;
  return typeof n == "string" && n.length > 0 ? n : e[t.kind]?.defaultLabel ?? t.kind;
}
function pYS(t, e) {
  return t.filter(n => n !== e);
}
function mYS(t, e) {
  const n = t.indexOf(e);
  return n === -1 ? [] : t.slice(n + 1);
}
function Nzr(t) {
  const e = t.findIndex(n => !n.pinned);
  return e === -1 ? t.length : e;
}
function fYS(t, e, n) {
  if (e.length === 0) return t.length;
  if (n <= 0) {
    const s = e[0],
      o = t.findIndex(a => a.id === s);
    return o === -1 ? t.length : o;
  }
  if (n >= e.length) {
    const s = e[e.length - 1],
      o = t.findIndex(a => a.id === s);
    return o === -1 ? t.length : o + 1;
  }
  const i = e[n],
    r = t.findIndex(s => s.id === i);
  return r === -1 ? t.length : r;
}
function e5a(t, e) {
  return `tab-${t}-${e}`;
}
function gYS(t) {
  const e = t.ownerDocument.defaultView?.getComputedStyle(t).transform,
    n = e ? /^matrix\(([^)]+)\)$/.exec(e) : null;
  return n && Number(n[1].split(",")[4]) || 0;
}
function vYS(t, e, n) {
  const i = t.getBoundingClientRect().left,
    r = [];
  for (const s of n) {
    const o = t.ownerDocument.getElementById(e5a(e, s.id));
    if (!o) return null;
    const a = o.getBoundingClientRect();
    if (a.width === 0 && a.height === 0) return null;
    const l = Math.round((a.left - i - gYS(o)) * 100) / 100;
    r.push({
      left: l,
      width: a.width
    });
  }
  return r;
}
function _YS(t, e, n) {
  for (let i = Nzr(n); i < t.length; i++) if (e < t[i].left + t[i].width / 2) return i;
  return t.length;
}
function bYS(t, e) {
  const n = t.at(-1);
  return e === 0 || !n ? 0 : e < t.length ? t[e].left - Bqr - 1.5 : n.left + n.width - Bqr;
}
function R5p({
  tabIds: t,
  slots: e,
  draggedTabId: n,
  dropIndex: i,
  incomingWidth: r
}) {
  const s = e.length > 1 ? e[1].left - e[0].left - e[0].width : 0,
    o = new Map(),
    a = t.indexOf(n);
  if (a === -1) {
    t.forEach((p, f) => {
      f >= i && o.set(p, r + s);
    });
    const u = e.at(-1),
      d = u ? u.left + u.width + s : 0,
      h = e[i]?.left ?? d;
    return h !== d && o.set(n, h - d), {
      order: [...t.slice(0, i), n, ...t.slice(i)],
      offsets: o
    };
  }
  const l = t.filter(u => u !== n);
  l.splice(i > a ? i - 1 : i, 0, n);
  let c = e[0]?.left ?? 0;
  for (const u of l) {
    const d = e[t.indexOf(u)];
    Math.abs(c - d.left) > .01 && o.set(u, c - d.left), c += d.width + s;
  }
  return {
    order: l,
    offsets: o
  };
}