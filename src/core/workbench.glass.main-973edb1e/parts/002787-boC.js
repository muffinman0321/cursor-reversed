function boC(t) {
  const e = vuc(t);
  return e.size > 0 && Qen(t, {
    changes: e
  }) === t ? {
    prose: hGv(t),
    css: e
  } : pGv(t);
}
function yoC({
  comment: t,
  card: e,
  typed: n,
  staged: i
}) {
  return n === e.prose ? Qen(t, {
    changes: i
  }) : e.css.size === 0 ? Qen(n, {
    changes: i
  }) : fGv([mGv(n), HLs(i ?? e.css)]);
}
function mGv(t) {
  return t.replace(yGv, "");
}
function fGv(t) {
  return t.map(e => e.trim()).filter(Boolean).join(`

`);
}
function Qen(t, {
  changes: e
}) {
  if (e === null) return t;
  const n = HLs(e),
    i = cGv(t);
  return fGv(i === null ? [t, n] : [t.slice(0, i.start), n, t.slice(i.end)]);
}
function gGv(t) {
  return !Ut.CSS.supports(t, "1") && lGv(t);
}
function t7i(t, e, {
  name: n,
  scrub: i
}) {
  if (!i) return null;
  const r = /^(-?[\d.]+)([a-z%]*)$/.exec(t) ?? (/^[a-z-]+$/.test(t) ? [t, "0", i.step === void 0 ? "px" : ""] : null);
  if (!r) return null;
  const [, s, o] = r,
    a = o === "" && gGv(n) ? "px" : o,
    l = a === "" ? i.step ?? .01 : SGv[a] ?? 1,
    c = a === "%" && i.fraction ? 100 : a === "" ? 1 : l,
    u = Math.min(i.max * c, Math.max(i.min * c, Number(s) + e * l));
  return `${Math.round(u * 1e4) / 1e4}${a}`;
}
function SoC(t) {
  return GLs.test(t);
}
function koC(t, e, n, i) {
  const {
    presets: r = []
  } = i;
  if (GLs.test(t)) {
    const o = t7i(t, e * (n ? 10 : 1), i);
    if (o !== null) return o === t ? null : o;
    if (r.every(a => GLs.test(a))) {
      const a = Number.parseFloat(t),
        l = r.filter(c => (Number.parseFloat(c) - a) * e > 0);
      return (e === 1 ? l[0] : l.at(-1)) ?? null;
    }
  }
  const s = r.indexOf(t);
  return s === -1 ? null : r[s - e] ?? null;
}
function woC({
  property: t,
  value: e
}) {
  return e.includes("(") || !gGv(t) ? e : e.split(/(\s+)/).map(n => kGv.test(n) ? `${n}px` : n).join("");
}
function CoC(t) {
  const e = t.trim().split(/\s+/);
  if (e[0] === "" || e.length > 4 || t.includes("(")) return null;
  const [n, i = n, r = n, s = i] = e;
  return [n, i, r, s];
}
function ToC([t, e, n, i]) {
  return t === n && e === i ? t === e ? 1 : 2 : 4;
}
function EoC([t, e, n, i]) {
  return e !== i ? `${t} ${e} ${n} ${i}` : t !== n ? `${t} ${e} ${n}` : t === e ? t : `${t} ${e}`;
}
var n7i,
  q2t,
  _uc,
  vGv,
  WLs,
  buc,
  yuc,
  _Gv,
  i7i,
  bGv,
  yGv,
  SGv,
  GLs,
  kGv,
  Rdt = L({
    "design-css-inspect.js"() {
      "use strict";

      E(), Ng(), Ns(), gE(), Xn(), Da(), ta(), Sdt(), n7i = {
        min: -1 / 0,
        max: 1 / 0
      }, q2t = {
        min: 0,
        max: 1 / 0
      }, _uc = [{
        name: "font-size",
        scrub: {
          min: 1,
          max: 1 / 0
        },
        group: "type",
        shownFor: "text",
        presets: ["10px", "12px", "14px", "16px", "18px", "20px", "24px", "32px", "48px", "64px"]
      }, {
        name: "font-weight",
        group: "type",
        shownFor: "text",
        presets: ["100", "200", "300", "400", "500", "600", "700", "800", "900"]
      }, {
        name: "line-height",
        scrub: q2t,
        dashWhenUnauthored: !0,
        group: "type",
        shownFor: "text",
        presets: ["1", "1.15", "1.25", "1.333", "1.5", "1.6", "2"]
      }, {
        name: "letter-spacing",
        dashWhenUnauthored: !0,
        scrub: n7i,
        group: "type",
        shownFor: "text",
        presets: ["-1px", "-0.5px", "0px", "0.25px", "0.5px", "1px"]
      }, {
        name: "text-align",
        group: "type",
        shownFor: "text",
        presets: ["left", "center", "right", "justify"]
      }, {
        name: "color",
        group: "fill",
        shownFor: "text"
      }, {
        name: "background-color",
        dashWhenUnauthored: !0,
        group: "fill"
      }, {
        name: "border-color",
        dashWhenUnauthored: !0,
        group: "fill"
      }, {
        name: "border-width",
        scrub: q2t,
        dashWhenUnauthored: !0,
        group: "fill",
        presets: ["0", "1px", "2px", "3px", "4px"]
      }, {
        name: "border-style",
        dashWhenUnauthored: !0,
        group: "fill",
        presets: ["solid", "dashed", "dotted", "double", "none"]
      }, {
        name: "border-radius",
        scrub: q2t,
        dashWhenUnauthored: !0,
        group: "fill",
        presets: ["0", "2px", "4px", "6px", "8px", "12px", "16px", "9999px"]
      }, {
        name: "opacity",
        scrub: {
          min: 0,
          max: 1,
          fraction: !0
        },
        group: "fill",
        presets: ["0", "0.1", "0.25", "0.5", "0.75", "0.9", "1"]
      }, {
        name: "margin",
        scrub: n7i,
        group: "spacing",
        box: !0,
        presets: ["0", "2px", "4px", "8px", "12px", "16px", "24px", "32px", "auto"]
      }, {
        name: "padding",
        scrub: q2t,
        group: "spacing",
        box: !0,
        presets: ["0", "2px", "4px", "6px", "8px", "12px", "16px", "20px", "24px", "32px"]
      }, {
        name: "gap",
        scrub: q2t,
        dashWhenUnauthored: !0,
        group: "spacing",
        shownFor: "flex-or-grid",
        presets: ["0", "2px", "4px", "6px", "8px", "12px", "16px", "24px"]
      }, {
        name: "display",
        group: "layout",
        presets: ["block", "inline-block", "inline", "flex", "grid", "none"]
      }, {
        name: "flex-direction",
        group: "layout",
        shownFor: "flex",
        presets: ["row", "row-reverse", "column", "column-reverse"]
      }, {
        name: "flex-wrap",
        group: "layout",
        shownFor: "flex",
        presets: ["nowrap", "wrap", "wrap-reverse"]
      }, {
        name: "justify-content",
        group: "layout",
        shownFor: "flex-or-grid",
        presets: ["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"]
      }, {
        name: "align-items",
        group: "layout",
        shownFor: "flex-or-grid",
        presets: ["stretch", "flex-start", "center", "flex-end", "baseline"]
      }, {
        name: "grid-template-columns",
        group: "layout",
        shownFor: "grid",
        presets: ["1fr", "repeat(2, 1fr)", "repeat(3, 1fr)", "repeat(4, 1fr)", "auto 1fr", "1fr auto"]
      }, {
        name: "grid-template-rows",
        group: "layout",
        shownFor: "grid",
        presets: ["auto", "repeat(2, auto)", "1fr", "repeat(2, 1fr)"]
      }, {
        name: "width",
        scrub: q2t,
        dashWhenUnauthored: !0,
        group: "size",
        presets: ["auto", "100%", "50%", "fit-content", "min-content", "max-content"]
      }, {
        name: "height",
        scrub: q2t,
        dashWhenUnauthored: !0,
        group: "size",
        presets: ["auto", "100%", "50%", "fit-content", "min-content", "max-content"]
      }, {
        name: "position",
        group: "position",
        presets: ["static", "relative", "absolute", "fixed", "sticky"]
      }, {
        name: "inset",
        scrub: n7i,
        group: "position",
        shownFor: "positioned",
        box: !0,
        presets: ["0", "4px", "8px", "16px", "auto"]
      }, {
        name: "z-index",
        scrub: {
          ...n7i,
          step: 1
        },
        group: "position",
        shownFor: "positioned",
        presets: ["0", "1", "2", "5", "10", "100"]
      }], vGv = new Set(["", "auto", "normal", "none", "transparent", "rgba(0,0,0,0)"]), WLs = "data-cursor-css-target", buc = Ge.object({
        name: Ge.string(),
        value: Ge.string()
      }), yuc = Ge.object({
        rendersText: Ge.boolean(),
        values: Ge.record(Ge.string(), Ge.string()),
        authored: Ge.array(Ge.string()),
        variables: Ge.object({
          colors: Ge.array(buc),
          lengths: Ge.array(buc)
        }),
        rect: Ge.object({
          top: Ge.number(),
          left: Ge.number(),
          width: Ge.number(),
          height: Ge.number()
        })
      }), _Gv = new HOe(), i7i = "CSS edits \u2014 ", bGv = new RegExp(`^${NI(i7i)}.*$`, "m"), yGv = new RegExp(`^${NI(i7i)}`, "gm"), SGv = {
        rem: .0625,
        em: .0625
      }, GLs = /^-?(?:\d+\.?\d*|\.\d+)[a-z%]*$/, kGv = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/;
    }
  });
import { c as IoC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as wGv, jsxs as xoC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Suc(t) {
  const e = IoC(6),
    {
      sendImmediately: n,
      onSendImmediatelyChange: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = wGv(Jt, {
    as: "span",
    color: "secondary",
    size: "md",
    children: qLs.label
  }), e[0] = r) : r = e[0];
  const s = n === qLs.onSendsImmediately;
  let o;
  e[1] !== i ? (o = l => i(l === qLs.onSendsImmediately), e[1] = i, e[2] = o) : o = e[2];
  let a;
  return e[3] !== s || e[4] !== o ? (a = xoC("label", {
    className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4 glass-pkkfsy glass-1ypdohk glass-87ps6o glass-uxw1ft",
    children: [r, wGv(Tv, {
      checked: s,
      onCheckedChange: o,
      size: "sm"
    })]
  }), e[3] = s, e[4] = o, e[5] = a) : a = e[5], a;
}
function CGv(t) {
  const e = t.isActivating || t.isRecording || t.isProcessing;
  return {
    shown: t.hasContent || e,
    showsSwitch: !e
  };
}
function kuc(t, e) {
  switch (t) {
    case "element":
    case "region":
      return e;
    case "text-edit":
      return !1;
    default:
      return t;
  }
}
var qLs,
  r7i = L({
    "design-annotation-send-immediately-switch.react.js"() {
      "use strict";

      E(), Rt(), qLs = {
        label: "Batch edits",
        onSendsImmediately: !1
      };
    }
  });
import { c as AoC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Zen, jsxs as TGv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function EGv(t) {
  const e = AoC(8),
    {
      token: n,
      onEditCss: i,
      onDelete: r
    } = t;
  let s;
  e[0] !== n ? (s = Zen("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-jwf9q1 glass-euugli",
    children: n
  }), e[0] = n, e[1] = s) : s = e[1];
  let o;
  e[2] !== r || e[3] !== i ? (o = (i || r) && TGv("div", {
    ...Ma(gee.actions),
    children: [r && Zen(Cs, {
      content: Zen(to, {
        title: "Delete annotation"
      }),
      children: Zen(co, {
        "aria-label": "Delete annotation",
        icon: "trash",
        onClick: r,
        rootStyle: Jye.noteActionButton
      })
    }), i && Zen(Cs, {
      content: Zen(to, {
        title: "Edit CSS properties"
      }),
      children: Zen(co, {
        "aria-label": "Edit CSS properties",
        icon: "sliders",
        onClick: i,
        rootStyle: Jye.noteActionButton
      })
    })]
  }), e[2] = r, e[3] = i, e[4] = o) : o = e[4];
  let a;
  return e[5] !== s || e[6] !== o ? (a = TGv("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-euugli glass-13ly8rp glass-1m31zm8 glass-mgb6t1",
    children: [s, o]
  }), e[5] = s, e[6] = o, e[7] = a) : a = e[7], a;
}
var IGv = L({
  "design-annotation-note-header.react.js"() {
    "use strict";

    E(), Rt(), nf(), xdt();
  }
});
import { c as zLs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as zBe, jsxs as wuc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Cuc(t) {
  return t !== null && t !== "" && _Si(t) !== null;
}
function RoC(t) {
  const e = zLs(8),
    {
      color: n,
      label: i
    } = t;
  let r;
  e[0] !== n ? (r = n === null || c$(n).a === 0, e[0] = n, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] !== n || e[3] !== s ? (o = Ma(VLs.swatch, s ? VLs.swatchEmpty : VLs.swatchFill(n)), e[2] = n, e[3] = s, e[4] = o) : o = e[4];
  let a;
  return e[5] !== i || e[6] !== o ? (a = zBe("span", {
    role: "img",
    "aria-label": i,
    title: i,
    ...o
  }), e[5] = i, e[6] = o, e[7] = a) : a = e[7], a;
}
function xGv(t) {
  const e = zLs(3),
    {
      value: n,
      absent: i,
      swatch: r
    } = t,
    s = n === null || n === "" ? null : n;
  if (r && (s === null || Cuc(s))) {
    const o = s ?? i;
    let a;
    return e[0] !== s || e[1] !== o ? (a = zBe(RoC, {
      color: s,
      label: o
    }), e[0] = s, e[1] = o, e[2] = a) : a = e[2], a;
  }
  return s ?? i;
}
function PoC() {
  const t = zLs(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = zBe("svg", {
    "aria-label": "to",
    role: "img",
    width: "7",
    height: "7",
    viewBox: "0 0 7 7",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1",
    className: "glass-1lliihq glass-2lah0s glass-2oyj50",
    children: zBe("path", {
      d: "M0.5 3.5H6.25M3.25 0.5L6.25 3.5L3.25 6.5"
    })
  }), t[0] = e) : e = t[0], e;
}
function AGv(t) {
  const e = zLs(2),
    {
      changes: n
    } = t;
  if (n.size === 0) return null;
  let i;
  return e[0] !== n ? (i = zBe("ul", {
    "aria-label": "CSS edits",
    className: "glass-rvj5dj glass-1rkzygb glass-4r3nzd glass-1ghz6dp glass-exx8yu glass-usxwy5 glass-1m31zm8 glass-e8uvvx glass-1wd3ewq glass-mpsg8l glass-1wm8ruf glass-1ja60sm",
    children: [...n].map(MoC)
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function MoC(t) {
  const [e, n] = t,
    {
      from: i,
      to: r
    } = n,
    s = Cuc(i) || Cuc(r);
  return wuc("li", {
    className: "glass-rvj5dj glass-427cgg glass-4w6khx",
    children: [zBe("span", {
      className: "glass-uxw1ft",
      children: e
    }), wuc("span", {
      ...{
        0: {
          className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-13a6bvl glass-156gqlw glass-euugli glass-p4054r"
        },
        1: {
          className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-13a6bvl glass-euugli glass-p4054r glass-10iwvqk"
        }
      }[!!s << 0],
      children: [zBe("del", {
        className: "glass-3nfvp2 glass-6s0dn4 glass-euugli glass-j0a0fe glass-2oyj50 glass-5lhwog",
        children: zBe(xGv, {
          absent: "unset",
          swatch: s,
          value: i
        })
      }), wuc("span", {
        ...{
          0: {
            className: "glass-78zum5 glass-6s0dn4 glass-156gqlw glass-euugli"
          },
          1: {
            className: "glass-78zum5 glass-6s0dn4 glass-euugli glass-10iwvqk"
          }
        }[!!s << 0],
        children: [zBe(PoC, {}), zBe("ins", {
          className: "glass-3nfvp2 glass-6s0dn4 glass-euugli glass-j0a0fe glass-1wd3ewq glass-krqix3",
          children: zBe(xGv, {
            absent: "removed",
            swatch: s,
            value: r
          })
        })]
      })]
    })]
  }, e);
}
var VLs,
  RGv = L({
    "design-css-edits-diff.react.js"() {
      "use strict";

      E(), Rt(), nf(), VLs = {
        swatch: {
          k1xSpc: "glass-1lliihq",
          kmuXW: "glass-2lah0s",
          kzqmXN: "glass-2s4hoy",
          kZKoxP: "glass-px1j5t",
          kaIpWk: "glass-1mllsyk",
          $$css: !0
        },
        swatchFill: t => [{
          kWkggS: t != null ? "glass-l8spv7" : t,
          $$css: !0
        }, {
          "--x-backgroundColor": t ?? void 0
        }],
        swatchEmpty: {
          kB7OPa: "glass-9f619",
          kMzoRj: "glass-mkeg23",
          ksu8eU: "glass-1y0btm7",
          kVAM5u: "glass-13747pv",
          kWkggS: "glass-f1vpex",
          kKwaWg: "glass-18285hq",
          kz484i: "glass-iy17q3",
          $$css: !0
        }
      };
    }
  });
import { c as DoC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as NoC, useContext as LoC, useEffect as OoC, useLayoutEffect as FoC, useRef as KLs, useState as PGv, useSyncExternalStore as MGv } from "./react-runtime/react/esm-index-production.js";
import { createPortal as BoC } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as YLs, jsxs as DGv, Fragment as UoC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function joC(t, e) {
  const n = e.y < t.height / 2 ? "top" : "bottom",
    i = e.x < t.width / 2 ? "left" : "right";
  return `${n}-${i}`;
}
function NGv(t, e) {
  if (Qr(t).matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const n = t.getBoundingClientRect();
  t.style.transition = "none", t.style.transform = `translate(${e.left - n.left}px, ${e.top - n.top}px)`, t.getBoundingClientRect(), t.style.transition = GGv, t.style.transform = "";
}
function LGv(t, e) {
  const n = Math.min(UGv, e.width - XLs * 2);
  return Math.max(0, Math.min(Math.max(t, Tuc), n));
}
function $oC({
  start: t,
  corner: e,
  axis: n,
  delta: i,
  surface: r
}) {
  const s = e.endsWith("right") ? -i.x : i.x,
    o = e.startsWith("top") ? i.y : -i.y;
  return {
    ...(n === "y" ? {} : {
      width: LGv(t.width + s, r)
    }),
    ...(n === "x" ? {} : {
      height: Math.max(jGv, Math.min(t.height + o, r.height - XLs * 2))
    })
  };
}
function HoC() {
  return MGv(Jen.subscribe, Jen.get);
}
function OGv() {
  const t = MGv(Jen.subscribe, WoC),
    e = LoC(ZLs);
  return t && e !== null;
}
function WoC() {
  return s7i.docked;
}
function GoC(t) {
  return t === "x" || t === "y" || t === "xy";
}
function qoC(t) {
  const e = DoC(43),
    {
      surface: n,
      children: i
    } = t,
    r = HoC(),
    s = KLs(null),
    o = KLs(null),
    [a, l] = PGv(null),
    c = KLs(null),
    u = KLs(null),
    [d, h] = PGv(0),
    p = LGv(r.width, n),
    {
      onHoverSuppressedChange: f
    } = n;
  let g, _;
  e[0] !== f ? (g = () => () => f(!1), _ = [f], e[0] = f, e[1] = g, e[2] = _) : (g = e[1], _ = e[2]), OoC(g, _);
  let b, y;
  e[3] !== d ? (b = () => {
    const X = s.current,
      ee = u.current;
    u.current = null, d > 0 && X && ee && NGv(X, ee);
  }, y = [d], e[3] = d, e[4] = b, e[5] = y) : (b = e[4], y = e[5]), FoC(b, y);
  const S = function (ee) {
      ee.stopPropagation();
      const te = ee.target;
      if (ee.button !== 0 || !Vc(te)) return;
      const ie = te.dataset.designCssResize,
        re = GoC(ie);
      !re && (te.closest(HGv) === null || te.closest(WGv) !== null) || (ee.preventDefault(), (re ? te : ee.currentTarget).setPointerCapture(ee.pointerId), o.current = {
        pointerId: ee.pointerId,
        axis: re ? ie : "move",
        x: ee.clientX,
        y: ee.clientY,
        width: p,
        height: ee.currentTarget.offsetHeight,
        moved: !1
      });
    },
    k = function (ee) {
      ee.stopPropagation();
      const te = o.current,
        ie = s.current;
      if (!te || te.pointerId !== ee.pointerId || !ie) return;
      const re = ee.clientX - te.x,
        se = ee.clientY - te.y;
      if (te.axis !== "move") {
        Jen.update($oC({
          start: te,
          corner: r.corner,
          axis: te.axis,
          delta: {
            x: re,
            y: se
          },
          surface: n
        }));
        return;
      }
      if (!te.moved && Math.hypot(re, se) <= FZt) return;
      te.moved = !0, ie.style.transition = "none", ie.style.transform = `translate(${re}px, ${se}px)`;
      const oe = ie.getBoundingClientRect(),
        le = n.element.getBoundingClientRect(),
        ce = joC(le, {
          x: oe.left + oe.width / 2 - le.left,
          y: oe.top + oe.height / 2 - le.top
        });
      c.current !== ce && (c.current = ce, l({
        corner: ce,
        width: ie.offsetWidth,
        height: ie.offsetHeight
      }));
    },
    w = function (ee) {
      ee.stopPropagation();
      const te = o.current,
        ie = s.current;
      !te || te.pointerId !== ee.pointerId || (o.current = null, !(!te.moved || !ie) && (u.current = ie.getBoundingClientRect(), ie.style.transform = "", c.current && Jen.update({
        corner: c.current
      }), c.current = null, l(null), h(zoC)));
    },
    T = r.corner.endsWith("right") ? hre.left : hre.right,
    I = r.corner.startsWith("top") ? hre.bottom : hre.top,
    A = r.corner === "top-right" || r.corner === "bottom-left" ? hre.nesw : hre.nwse,
    P = BoC;
  let M;
  e[6] !== a ? (M = a && YLs("div", {
    "aria-hidden": "true",
    ...Ma(hre.ghost(a.width, a.height), hre[a.corner])
  }), e[6] = a, e[7] = M) : M = e[7];
  let N, O;
  e[8] !== n ? (N = () => n.onHoverSuppressedChange(!0), O = () => n.onHoverSuppressedChange(!1), e[8] = n, e[9] = N, e[10] = O) : (N = e[9], O = e[10]);
  const U = Ma(hre.panel(p, r.height === null ? $Gv : `${r.height}px`), hre[r.corner]);
  let j;
  e[11] !== T ? (j = Ma(hre.edge, hre.x, T), e[11] = T, e[12] = j) : j = e[12];
  let $;
  e[13] !== j ? ($ = YLs("div", {
    "aria-hidden": !0,
    "data-design-css-resize": "x",
    ...j
  }), e[13] = j, e[14] = $) : $ = e[14];
  let H;
  e[15] !== I ? (H = Ma(hre.edge, hre.y, I), e[15] = I, e[16] = H) : H = e[16];
  let W;
  e[17] !== H ? (W = YLs("div", {
    "aria-hidden": !0,
    "data-design-css-resize": "y",
    ...H
  }), e[17] = H, e[18] = W) : W = e[18];
  let z;
  e[19] !== A || e[20] !== T || e[21] !== I ? (z = Ma(hre.edge, hre.xy, T, I, A), e[19] = A, e[20] = T, e[21] = I, e[22] = z) : z = e[22];
  let K;
  e[23] !== z ? (K = YLs("div", {
    "aria-hidden": !0,
    "data-design-css-resize": "xy",
    ...z
  }), e[23] = z, e[24] = K) : K = e[24];
  let G;
  e[25] !== i || e[26] !== w || e[27] !== S || e[28] !== k || e[29] !== $ || e[30] !== W || e[31] !== K || e[32] !== N || e[33] !== O || e[34] !== U ? (G = DGv("div", {
    onLostPointerCapture: w,
    onPointerCancel: w,
    onPointerDown: S,
    onPointerEnter: N,
    onPointerLeave: O,
    onPointerMove: k,
    onPointerUp: w,
    ref: s,
    ...U,
    children: [i, $, W, K]
  }), e[25] = i, e[26] = w, e[27] = S, e[28] = k, e[29] = $, e[30] = W, e[31] = K, e[32] = N, e[33] = O, e[34] = U, e[35] = G) : G = e[35];
  let Y;
  e[36] !== G || e[37] !== M ? (Y = DGv(UoC, {
    children: [M, G]
  }), e[36] = G, e[37] = M, e[38] = Y) : Y = e[38];
  let Q;
  return e[39] !== n.element || e[40] !== Y || e[41] !== P ? (Q = P(Y, n.element), e[39] = n.element, e[40] = Y, e[41] = P, e[42] = Q) : Q = e[42], Q;
}
function zoC(t) {
  return t + 1;
}
var FGv,
  BGv,
  XLs,
  Tuc,
  UGv,
  jGv,
  $Gv,
  HGv,
  WGv,
  GGv,
  s7i,
  QLs,
  Jen,
  ZLs,
  hre,
  Euc = L({
    "design-css-dock.react.js"() {
      "use strict";

      E(), ice(), nf(), qn(), xdt(), FGv = {
        kVAEAm: "glass-10l6tqk",
        kY2c9j: "glass-oegz02",
        k1xSpc: "glass-78zum5",
        kXwgrk: "glass-dt5ytf",
        kskxy: "glass-1jols5v",
        kfzvcC: "glass-67bb7w",
        $$css: !0
      }, BGv = {
        kVAEAm: "glass-10l6tqk",
        kY2c9j: "glass-zkaem6",
        kB7OPa: "glass-9f619",
        kMzoRj: "glass-vndefy",
        ksu8eU: "glass-bsl7fq",
        kVAM5u: "glass-jk4g2u",
        kaIpWk: "glass-1828qc5",
        kWkggS: "glass-1g72bda",
        kfzvcC: "glass-47corl",
        $$css: !0
      }, XLs = 12, Tuc = puc, UGv = 640, jGv = 250, $Gv = "500px", HGv = "[data-design-css-dock-handle]", WGv = "button, input, textarea, select, [role='button'], [role='combobox']", GGv = "transform 240ms cubic-bezier(0.22, 1, 0.36, 1)", s7i = {
        docked: !0,
        corner: "top-right",
        width: Tuc,
        height: null
      }, QLs = new Set(), Jen = {
        get: () => s7i,
        subscribe: t => (QLs.add(t), () => QLs.delete(t)),
        update: t => {
          s7i = {
            ...s7i,
            ...t
          };
          for (const e of QLs) e();
        }
      }, ZLs = NoC(null), hre = {
        panel: (t, e) => [FGv, {
          kzqmXN: t != null ? "glass-5lhr3w" : t,
          $$css: !0
        }, {
          "--x-width": (n => typeof n == "number" ? n + "px" : n ?? void 0)(t),
          "--x-maxHeight": (n => typeof n == "number" ? n + "px" : n ?? void 0)(`min(calc(100% - ${XLs * 2}px), ${e})`)
        }],
        ghost: (t, e) => [BGv, {
          kzqmXN: t != null ? "glass-5lhr3w" : t,
          kZKoxP: e != null ? "glass-16ye13r" : e,
          $$css: !0
        }, {
          "--x-width": (n => typeof n == "number" ? n + "px" : n ?? void 0)(t),
          "--x-height": (n => typeof n == "number" ? n + "px" : n ?? void 0)(e)
        }],
        "top-left": {
          k87sOh: "glass-1tk7jg1",
          kbCHJM: "glass-pnmzw7",
          $$css: !0
        },
        "top-right": {
          k87sOh: "glass-1tk7jg1",
          kCIrl2: "glass-lftelb",
          $$css: !0
        },
        "bottom-left": {
          krVfgx: "glass-n0vg7t",
          kbCHJM: "glass-pnmzw7",
          $$css: !0
        },
        "bottom-right": {
          krVfgx: "glass-n0vg7t",
          kCIrl2: "glass-lftelb",
          $$css: !0
        },
        edge: {
          kVAEAm: "glass-10l6tqk",
          kY2c9j: "glass-1vjfegm",
          $$css: !0
        },
        x: {
          k87sOh: "glass-13vifvy",
          krVfgx: "glass-1ey2m1c",
          kzqmXN: "glass-1v4s8kt",
          kkrTdU: "glass-7eptgl",
          $$css: !0
        },
        y: {
          kbCHJM: "glass-u96u03",
          kCIrl2: "glass-3m8u43",
          kZKoxP: "glass-ols6we",
          kkrTdU: "glass-1e5i8e3",
          $$css: !0
        },
        xy: {
          kzqmXN: "glass-smyaan",
          kZKoxP: "glass-1kpxq89",
          kY2c9j: "glass-htitgo",
          $$css: !0
        },
        left: {
          kbCHJM: "glass-1iazeee",
          $$css: !0
        },
        right: {
          kCIrl2: "glass-kkrawi",
          $$css: !0
        },
        top: {
          k87sOh: "glass-1e0gzzx",
          $$css: !0
        },
        bottom: {
          krVfgx: "glass-48lskh",
          $$css: !0
        },
        nwse: {
          kkrTdU: "glass-16djdpl",
          $$css: !0
        },
        nesw: {
          kkrTdU: "glass-1yl03ai",
          $$css: !0
        }
      };
    }
  });
import { c as Iuc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as VoC, useRef as KoC } from "./react-runtime/react/esm-index-production.js";
import { jsx as o7i, jsxs as xuc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Auc(t) {
  const e = Iuc(12);
  let n, i, r;
  e[0] !== t ? ({
    file: n,
    rootStyle: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = KoC(null);
  let o, a;
  e[4] !== n ? (o = () => {
    const u = s.current;
    if (!u) return;
    const d = URL.createObjectURL(n);
    return u.src = d, () => {
      u.removeAttribute("src"), URL.revokeObjectURL(d);
    };
  }, a = [n], e[4] = n, e[5] = o, e[6] = a) : (o = e[5], a = e[6]), VoC(o, a);
  let l;
  e[7] !== r ? (l = Ma(r), e[7] = r, e[8] = l) : l = e[8];
  let c;
  return e[9] !== i || e[10] !== l ? (c = o7i("img", {
    alt: "",
    ...i,
    ref: s,
    ...l
  }), e[9] = i, e[10] = l, e[11] = c) : c = e[11], c;
}
function qGv(t) {
  const e = Iuc(11),
    {
      crop: n,
      label: i
    } = t,
    r = i ? `Selected ${i}` : "Selected screenshot region",
    s = n ? "ready" : "pending";
  let o;
  e[0] !== n ? (o = n && o7i(Auc, {
    "data-design-selection-crop": "",
    file: n,
    rootStyle: VGv.crop
  }), e[0] = n, e[1] = o) : o = e[1];
  let a;
  e[2] !== o ? (a = o7i("span", {
    "aria-hidden": "true",
    className: "glass-1n2onr6 glass-2lah0s glass-100vrsf glass-xk0z11 glass-12oqio5 glass-1m9uvlj glass-6kq7ws",
    children: o
  }), e[2] = o, e[3] = a) : a = e[3];
  let l;
  e[4] !== i ? (l = i && o7i("span", {
    "aria-hidden": "true",
    className: "glass-euugli glass-1f0l55g glass-4p5aij glass-1nx2rwh glass-1j85h84 glass-cpk43y glass-b3r6kr glass-12oqio5 glass-14gx42f glass-k50ysn glass-lyipyv glass-uxw1ft",
    children: i
  }), e[4] = i, e[5] = l) : l = e[5];
  let c;
  return e[6] !== r || e[7] !== s || e[8] !== a || e[9] !== l ? (c = xuc("span", {
    "aria-label": r,
    "data-design-selection-token": s,
    role: "img",
    className: "glass-3nfvp2 glass-6s0dn4 glass-1jnr06f glass-euugli glass-xk0z11 glass-1lcnpwe",
    children: [a, l]
  }), e[6] = r, e[7] = s, e[8] = a, e[9] = l, e[10] = c) : c = e[10], c;
}
function Ruc(t) {
  const e = Iuc(11),
    {
      elements: n
    } = t,
    [i] = n;
  if (!i) return null;
  let r;
  e[0] !== i.component || e[1] !== i.tagName ? (r = i.component || i.tagName.toLowerCase(), e[0] = i.component, e[1] = i.tagName, e[2] = r) : r = e[2];
  const s = r,
    o = n.length - 1,
    a = o > 0 ? `Selected ${s}, plus ${o} more` : `Selected ${s}`;
  let l;
  e[3] !== s ? (l = o7i("span", {
    "aria-hidden": "true",
    className: "glass-euugli glass-1f0l55g glass-4p5aij glass-1nx2rwh glass-1j85h84 glass-cpk43y glass-b3r6kr glass-12oqio5 glass-14gx42f glass-k50ysn glass-lyipyv glass-uxw1ft",
    children: s
  }), e[3] = s, e[4] = l) : l = e[4];
  let c;
  e[5] !== o ? (c = o > 0 && xuc("span", {
    "aria-hidden": "true",
    className: "glass-euugli glass-1f0l55g glass-4p5aij glass-1nx2rwh glass-1j85h84 glass-cpk43y glass-b3r6kr glass-12oqio5 glass-14gx42f glass-k50ysn glass-lyipyv glass-uxw1ft glass-2lah0s",
    children: ["+", o]
  }), e[5] = o, e[6] = c) : c = e[6];
  let u;
  return e[7] !== a || e[8] !== l || e[9] !== c ? (u = xuc("span", {
    "aria-label": a,
    "data-design-selection-token": "ready",
    role: "img",
    className: "glass-3nfvp2 glass-6s0dn4 glass-1jnr06f glass-euugli glass-xk0z11 glass-1lcnpwe",
    children: [l, c]
  }), e[7] = a, e[8] = l, e[9] = c, e[10] = u) : u = e[10], u;
}
function zGv(t) {
  return `Region ${Math.round(t.width)} \xD7 ${Math.round(t.height)}`;
}
var VGv,
  K5n = L({
    "design-selection-token.react.js"() {
      "use strict";

      E(), nf(), VGv = {
        crop: {
          kVAEAm: "glass-10l6tqk",
          kpwlN0: "glass-10a8y8t",
          kzqmXN: "glass-h8yej3",
          kZKoxP: "glass-5yr21d",
          kaIpWk: "glass-12oqio5",
          kVIFPx: "glass-l1xv1r",
          kGVxlE: "glass-s3ytpc",
          $$css: !0
        }
      };
    }
  });
import { c as YoC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffectEvent as XoC, useRef as KGv, useState as YGv } from "./react-runtime/react/esm-index-production.js";
function XGv() {}
function QGv({
  property: t,
  value: e
}) {
  return e === null ? null : woC({
    property: t,
    value: e
  });
}
function QoC(t) {
  const e = YoC(65),
    {
      uid: n,
      snapshot: i,
      committed: r,
      managerRef: s,
      handoffRef: o,
      onStagedChange: a,
      onPreviewRect: l,
      onSubmit: c
    } = t;
  let u;
  e[0] !== r || e[1] !== i ? (u = () => {
    const ee = {
        ...i,
        values: {
          ...i.values,
          ...Object.fromEntries([...r].map(JoC))
        }
      },
      te = new Map([...r].map(ZoC));
    return {
      baseline: ee,
      committedEdits: te,
      committedSummary: dGv(ee, te)
    };
  }, e[0] = r, e[1] = i, e[2] = u) : u = e[2];
  const [d] = YGv(u),
    [h, p] = YGv(d.committedEdits),
    f = KGv(!1);
  let g;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (g = new Map(), e[3] = g) : g = e[3];
  const _ = KGv(g);
  let b;
  e[4] !== a ? (b = () => a(null), e[4] = a, e[5] = b) : b = e[5];
  const y = XoC(b);
  let S;
  e[6] !== o || e[7] !== s || e[8] !== y ? (S = ee => {
    f.current = !1;
    const te = o.current;
    ee.add(On(() => {
      f.current = !0, te.changes = null, y();
      const ie = s.current;
      ie && guc(ie, {
        slot: "draft",
        edits: {}
      }).catch(XGv);
    }));
  }, e[6] = o, e[7] = s, e[8] = y, e[9] = S) : S = e[9];
  let k;
  e[10] !== o || e[11] !== s ? (k = [o, s], e[10] = o, e[11] = s, e[12] = k) : k = e[12], cx(S, k);
  let w;
  e[13] !== d.committedEdits ? (w = function (te) {
    const ie = new Map();
    for (const [re, se] of te) {
      const oe = d.committedEdits.get(re);
      se !== "" ? ie.set(re, QGv({
        property: re,
        value: se
      })) : oe !== void 0 && ie.set(re, oe);
    }
    return ie;
  }, e[13] = d.committedEdits, e[14] = w) : w = e[14];
  const T = w;
  let I;
  e[15] !== T || e[16] !== o || e[17] !== s || e[18] !== l || e[19] !== a || e[20] !== d.baseline || e[21] !== n ? (I = function (te) {
    p(te);
    const ie = T(te),
      re = uGv(d.baseline, ie);
    o.current.changes = re, a(re);
    const se = s.current;
    se && guc(se, {
      slot: "draft",
      edits: {
        [n]: Object.fromEntries(ie)
      }
    }).then(oe => {
      f.current || l(oe);
    }, XGv);
  }, e[15] = T, e[16] = o, e[17] = s, e[18] = l, e[19] = a, e[20] = d.baseline, e[21] = n, e[22] = I) : I = e[22];
  const A = I;
  let P;
  e[23] !== h ? (P = function (te, ie) {
    const re = new Map(h);
    return ie === void 0 ? re.delete(te) : re.set(te, ie), re;
  }, e[23] = h, e[24] = P) : P = e[24];
  const M = P,
    N = d.baseline.values;
  let O;
  e[25] !== h || e[26] !== T || e[27] !== d.baseline ? (O = dGv(d.baseline, T(h)), e[25] = h, e[26] = T, e[27] = d.baseline, e[28] = O) : O = e[28];
  const U = O,
    j = U !== "",
    $ = U !== d.committedSummary;
  let H;
  e[29] !== N || e[30] !== h ? (H = ee => {
    const te = h.get(ee);
    return te !== void 0 && QGv({
      property: ee,
      value: te
    }) !== N[ee];
  }, e[29] = N, e[30] = h, e[31] = H) : H = e[31];
  let W;
  e[32] !== A || e[33] !== M ? (W = (ee, te) => A(M(ee, te)), e[32] = A, e[33] = M, e[34] = W) : W = e[34];
  let z;
  e[35] !== h || e[36] !== A || e[37] !== M ? (z = ee => {
    const te = h.get(ee);
    te && _.current.set(ee, te), A(M(ee, null));
  }, e[35] = h, e[36] = A, e[37] = M, e[38] = z) : z = e[38];
  let K, G;
  e[39] !== N || e[40] !== d.committedEdits || e[41] !== A || e[42] !== M ? (K = ee => {
    const te = _.current.get(ee);
    _.current.delete(ee);
    const ie = d.committedEdits.get(ee),
      re = ie === void 0 ? void 0 : ie ?? N[ee];
    A(M(ee, te ?? re));
  }, G = ee => {
    _.current.delete(ee), A(M(ee, d.committedEdits.has(ee) ? N[ee] : void 0));
  }, e[39] = N, e[40] = d.committedEdits, e[41] = A, e[42] = M, e[43] = K, e[44] = G) : (K = e[43], G = e[44]);
  let Y;
  e[45] !== N || e[46] !== d.committedEdits || e[47] !== A ? (Y = () => {
    _.current.clear(), A(new Map([...d.committedEdits.keys()].map(ee => [ee, N[ee]])));
  }, e[45] = N, e[46] = d.committedEdits, e[47] = A, e[48] = Y) : Y = e[48];
  let Q;
  e[49] !== o || e[50] !== c || e[51] !== d.committedSummary ? (Q = () => {
    const ee = o.current.changes;
    ee !== null && HLs(ee) !== d.committedSummary && c();
  }, e[49] = o, e[50] = c, e[51] = d.committedSummary, e[52] = Q) : Q = e[52];
  let X;
  return e[53] !== N || e[54] !== h || e[55] !== j || e[56] !== $ || e[57] !== H || e[58] !== W || e[59] !== z || e[60] !== K || e[61] !== G || e[62] !== Y || e[63] !== Q ? (X = {
    edits: h,
    baseline: N,
    canReset: j,
    isDirty: $,
    isPropertyEdited: H,
    edit: W,
    disable: z,
    enable: K,
    resetProperty: G,
    resetAll: Y,
    submitIfDirty: Q
  }, e[53] = N, e[54] = h, e[55] = j, e[56] = $, e[57] = H, e[58] = W, e[59] = z, e[60] = K, e[61] = G, e[62] = Y, e[63] = Q, e[64] = X) : X = e[64], X;
}
function ZoC(t) {
  const [e, n] = t,
    {
      to: i
    } = n;
  return [e, i];
}
function JoC(t) {
  const [e, n] = t,
    {
      from: i
    } = n;
  return [e, i];
}
var eaC = L({
  "use-design-css-staging.react.js"() {
    "use strict";

    E(), Ve(), WA(), Rdt();
  }
});
import { c as JLs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as taC, useContext as naC, useEffect as ZGv, useEffectEvent as iaC, useRef as Pdt, useState as z2t } from "./react-runtime/react/esm-index-production.js";
import { jsx as Lw, jsxs as VBe } from "./react-runtime/react/esm-jsx-runtime-production.js";
function raC(t) {
  return t.isDisabled ? "disabled" : t.isEdited ? "edited" : t.isAuthored ? "authored" : "computed";
}
function JGv(t) {
  return t === "edited" || t === "authored";
}
function eqv(t, e, n) {
  if (t.key !== "ArrowUp" && t.key !== "ArrowDown" || t.altKey || t.metaKey || t.ctrlKey || t.nativeEvent.isComposing) return null;
  const i = koC(e, t.key === "ArrowUp" ? 1 : -1, t.shiftKey, n);
  return i !== null && t.preventDefault(), i;
}