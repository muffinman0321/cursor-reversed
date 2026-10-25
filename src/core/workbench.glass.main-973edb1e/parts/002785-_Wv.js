function _Wv({
  origin: t,
  pointer: e,
  keys: n,
  previous: i
}) {
  let {
    originShift: r,
    shiftLock: s,
    space: o
  } = i;
  if (!n.space && o) {
    const l = {
      x: e.x - o.pointer.x,
      y: e.y - o.pointer.y
    };
    r = MLs(r, l), s = s && {
      ...s,
      pointer: MLs(s.pointer, l),
      frozen: fWv(s.frozen, l)
    }, o = null;
  }
  if (n.space) {
    if (!o) {
      const c = i.rect ?? vWv({
        anchor: MLs(t, r),
        pointer: e,
        keys: n,
        shiftLock: s
      }).rect;
      o = {
        pointer: e,
        rect: c
      };
    }
    const l = fWv(o.rect, {
      x: e.x - o.pointer.x,
      y: e.y - o.pointer.y
    });
    return {
      kind: "dragging",
      origin: t,
      pointer: e,
      keys: n,
      originShift: r,
      shiftLock: s,
      space: o,
      rect: l
    };
  }
  const a = vWv({
    anchor: MLs(t, r),
    pointer: e,
    keys: n,
    shiftLock: s
  });
  return {
    kind: "dragging",
    origin: t,
    pointer: e,
    keys: n,
    originShift: r,
    shiftLock: a.shiftLock,
    space: null,
    rect: a.rect
  };
}
function dsC(t, e) {
  if (e.type === "move") return {
    alt: e.altKey,
    shiftDown: e.shiftKey,
    shiftArmed: e.shiftKey && (t.shiftArmed || !t.shiftDown),
    space: t.space
  };
  switch (e.key) {
    case "Shift":
      return {
        ...t,
        shiftDown: e.down,
        shiftArmed: e.down && (t.shiftArmed || !t.shiftDown)
      };
    case "Alt":
      return {
        ...t,
        alt: e.down
      };
    case "Space":
      return {
        ...t,
        space: e.down
      };
    case "Escape":
      return t;
  }
}
function hsC(t, e) {
  return {
    kind: "pressed",
    origin: t,
    pointer: t,
    keys: {
      alt: e.altKey,
      shiftDown: e.shiftKey,
      shiftArmed: !1,
      space: !1
    }
  };
}
function euc(t, e) {
  if (t.kind === "cancelled") return t;
  if (e.type === "key" && e.key === "Escape") return e.down ? {
    kind: "cancelled"
  } : t;
  const n = dsC(t.keys, e),
    i = e.type === "move" ? e.point : t.pointer;
  return t.kind === "pressed" ? Math.hypot(i.x - t.origin.x, i.y - t.origin.y) < FZt ? {
    ...t,
    pointer: i,
    keys: n
  } : _Wv({
    origin: t.origin,
    pointer: i,
    keys: n,
    previous: {
      originShift: {
        x: 0,
        y: 0
      },
      shiftLock: null,
      space: null,
      rect: null
    }
  }) : _Wv({
    origin: t.origin,
    pointer: i,
    keys: n,
    previous: t
  });
}
function XBi({
  rect: t,
  bounds: e
}) {
  const n = Math.max(t.left, e.left),
    i = Math.max(t.top, e.top),
    r = Math.min(t.left + t.width, e.left + e.width),
    s = Math.min(t.top + t.height, e.top + e.height);
  return {
    left: n,
    top: i,
    width: Math.max(0, r - n),
    height: Math.max(0, s - i)
  };
}
function psC(t, e, n, i) {
  const r = euc(t, {
    type: "move",
    point: e,
    ...n
  });
  switch (r.kind) {
    case "cancelled":
      return {
        kind: "cancelled"
      };
    case "pressed":
      return {
        kind: "click"
      };
    case "dragging":
      {
        const s = XBi({
          rect: r.rect,
          bounds: i
        });
        return s.width < SYe || s.height < SYe ? {
          kind: "too-small"
        } : {
          kind: "region",
          rect: s
        };
      }
  }
}
function tuc(t) {
  return {
    point: {
      x: t.left + t.width / 2,
      y: t.top + t.height
    },
    horizontalAlignment: "center",
    topEdge: t.top
  };
}
function msC(t) {
  const e = Math.max(t.width, SYe),
    n = Math.max(t.height, SYe);
  return e === t.width && n === t.height ? t : {
    left: t.left + (t.width - e) / 2,
    top: t.top + (t.height - n) / 2,
    width: e,
    height: n
  };
}
function bWv({
  rect: t,
  viewport: e
}) {
  const n = msC(t),
    i = XBi({
      rect: n,
      bounds: {
        left: 0,
        top: 0,
        width: e.width,
        height: e.height
      }
    });
  if (RLs(i, n)) return n;
  if (i.width >= SYe && i.height >= SYe) return i;
  const r = Math.min(n.width, e.width),
    s = Math.min(n.height, e.height);
  return {
    left: Math.min(Math.max(n.left, 0), e.width - r),
    top: Math.min(Math.max(n.top, 0), e.height - s),
    width: r,
    height: s
  };
}
function fsC(t, e) {
  const n = Math.min(QBi, e.width / 3),
    i = Math.min(QBi, e.height / 3),
    r = t.x <= n,
    s = t.x >= e.width - n,
    o = t.y <= i,
    a = t.y >= e.height - i;
  return o && r ? "nw" : o && s ? "ne" : a && r ? "sw" : a && s ? "se" : o ? "n" : a ? "s" : r ? "w" : s ? "e" : "move";
}
function gsC(t, e) {
  return t === "move" ? e ? "grabbing" : "grab" : kWv[t];
}
function vsC({
  start: t,
  dx: e,
  dy: n,
  bounds: i
}) {
  const r = i.left + i.width,
    s = i.top + i.height;
  return {
    left: R1(t.left + e, i.left, Math.max(i.left, r - t.width)),
    top: R1(t.top + n, i.top, Math.max(i.top, s - t.height)),
    width: t.width,
    height: t.height
  };
}
function yWv(t) {
  const {
    handle: e,
    dx: n,
    dy: i,
    bounds: r,
    modifiers: s
  } = t;
  if (e === "move") {
    const U = (j, $) => XBi({
      rect: vsC({
        start: t.start,
        dx: j,
        dy: $,
        bounds: r
      }),
      bounds: r
    });
    return s.shift ? s.moveAxis === "x" ? U(n, 0) : s.moveAxis === "y" ? U(0, i) : t.start : U(n, i);
  }
  const o = XBi({
      rect: t.start,
      bounds: r
    }),
    a = SYe;
  if (o.width < a || o.height < a) return t.start;
  const l = r.left + r.width,
    c = r.top + r.height,
    u = e.includes("w"),
    d = e.includes("e"),
    h = e.includes("n"),
    p = e.includes("s"),
    f = o.left + o.width,
    g = o.top + o.height,
    _ = o.left + o.width / 2,
    b = o.top + o.height / 2,
    y = s.option ? 2 : 1,
    S = (d ? n : u ? -n : 0) * y,
    k = (p ? i : h ? -i : 0) * y,
    w = s.option || !(u || d),
    T = s.option || !(h || p),
    I = w ? 2 * Math.min(_ - r.left, l - _) : u ? f - r.left : l - o.left,
    A = T ? 2 * Math.min(b - r.top, c - b) : h ? g - r.top : c - o.top;
  let P, M;
  if (s.shift && o.width > 0 && o.height > 0) {
    const U = Math.abs(S) >= Math.abs(k) ? (o.width + S) / o.width : (o.height + k) / o.height,
      j = Math.max(a / o.width, a / o.height),
      $ = Math.min(I / o.width, A / o.height),
      H = R1(U, j, Math.max(j, $));
    P = o.width * H, M = o.height * H;
  } else P = R1(o.width + S, a, Math.max(a, I)), M = R1(o.height + k, a, Math.max(a, A));
  const N = w ? _ - P / 2 : u ? f - P : o.left,
    O = T ? b - M / 2 : h ? g - M : o.top;
  return XBi({
    rect: {
      left: N,
      top: O,
      width: P,
      height: M
    },
    bounds: r
  });
}
function _sC(t) {
  return {
    handle: t.handle,
    origin: t.point,
    start: t.rect,
    pointer: t.point,
    option: t.modifiers.altKey,
    shift: t.modifiers.shiftKey,
    shiftPointer: null,
    moveAxis: null,
    space: null,
    rect: t.rect
  };
}
function SWv(t, e, n) {
  let i = t;
  if (e.type === "move") i = {
    ...t,
    pointer: e.point,
    option: e.altKey,
    shift: e.shiftKey
  };else switch (e.key) {
    case "Shift":
      i = {
        ...t,
        shift: e.down
      };
      break;
    case "Alt":
      i = {
        ...t,
        option: e.down
      };
      break;
    case "Space":
      e.down && !t.space ? i = {
        ...t,
        space: {
          pointer: t.pointer,
          rect: t.rect
        }
      } : !e.down && t.space && (i = {
        ...t,
        space: null,
        start: t.rect,
        origin: t.pointer,
        shiftPointer: null,
        moveAxis: null
      });
      break;
    case "Escape":
      return t;
  }
  const {
    pointer: r
  } = i;
  if (i.space) {
    const l = yWv({
      start: i.space.rect,
      handle: "move",
      dx: r.x - i.space.pointer.x,
      dy: r.y - i.space.pointer.y,
      bounds: n,
      modifiers: {
        option: !1,
        shift: !1,
        moveAxis: null
      }
    });
    return {
      ...i,
      rect: l
    };
  }
  let {
    shiftPointer: s,
    moveAxis: o
  } = i;
  i.shift && i.handle === "move" ? (s ??= r, o ??= gWv(s, r)) : (s = null, o = null);
  const a = yWv({
    start: i.start,
    handle: i.handle,
    dx: r.x - i.origin.x,
    dy: r.y - i.origin.y,
    bounds: n,
    modifiers: {
      option: i.option,
      shift: i.shift,
      moveAxis: o
    }
  });
  return {
    ...i,
    shiftPointer: s,
    moveAxis: o,
    rect: a
  };
}
var SYe,
  nuc,
  QBi,
  kWv,
  q5n = L({
    "region-marquee.js"() {
      "use strict";

      E(), ice(), aF(), SYe = 12, nuc = 3, QBi = 8, kWv = {
        move: "grab",
        n: "ns-resize",
        s: "ns-resize",
        e: "ew-resize",
        w: "ew-resize",
        ne: "nesw-resize",
        sw: "nesw-resize",
        nw: "nwse-resize",
        se: "nwse-resize"
      };
    }
  });
function bsC({
  regionDraftOpen: t,
  otherDraftOpen: e,
  openRegionId: n
}) {
  return t ? "draft" : e ? null : n;
}
function ysC({
  markCount: t,
  toolHeld: e,
  noteOwnsUndo: n
}) {
  return t > 0 && (e || !n);
}
function SsC(t, e) {
  const n = t.at(-1);
  return n && Math.hypot(e.x - n.x, e.y - n.y) < EWv ? t : [...t, e];
}
function ksC({
  kind: t,
  from: e,
  to: n
}) {
  const i = n.x - e.x,
    r = n.y - e.y;
  if (t === "arrow") {
    const o = Math.hypot(i, r),
      a = Math.round(Math.atan2(r, i) / (Math.PI / 4)) * (Math.PI / 4);
    return {
      x: e.x + Math.cos(a) * o,
      y: e.y + Math.sin(a) * o
    };
  }
  const s = Math.max(Math.abs(i), Math.abs(r));
  return {
    x: e.x + Math.sign(i || 1) * s,
    y: e.y + Math.sign(r || 1) * s
  };
}
function wsC(t) {
  if (t.kind === "pen") {
    if (t.points.length < 2) return !1;
    const {
      width: i,
      height: r
    } = E6i(t.points);
    return Math.hypot(i, r) >= JBi;
  }
  const e = Math.abs(t.to.x - t.from.x),
    n = Math.abs(t.to.y - t.from.y);
  return t.kind === "arrow" ? Math.hypot(e, n) >= JBi : e >= JBi && n >= JBi;
}
function CsC(t, e) {
  return wsC(e) ? [...t, e] : t;
}
function DLs({
  markup: t,
  from: e,
  to: n,
  markupScale: i
}) {
  const r = (e.left - n.left) * i,
    s = (e.top - n.top) * i;
  if (t.length === 0 || r === 0 && s === 0) return t;
  const o = a => ({
    x: a.x + r,
    y: a.y + s
  });
  return t.map(a => a.kind === "pen" ? {
    kind: "pen",
    points: a.points.map(o)
  } : {
    kind: a.kind,
    from: o(a.from),
    to: o(a.to)
  });
}
function TL(t) {
  return Number.isInteger(t) ? String(t) : t.toFixed(2);
}
function TsC(t) {
  if (t.length < 2) return "";
  const e = [`M${TL(t[0][0])} ${TL(t[0][1])}`];
  for (let n = 0; n < t.length; n++) {
    const [i, r] = t[n],
      [s, o] = t[(n + 1) % t.length];
    e.push(`Q${TL(i)} ${TL(r)} ${TL((i + s) / 2)} ${TL((r + o) / 2)}`);
  }
  return e.push("Z"), e.join(" ");
}
function wWv(t, e = "complete") {
  switch (t.kind) {
    case "pen":
      {
        const n = TsC(lsC(t.points.map(i => [i.x, i.y]), {
          ...AWv,
          last: e === "complete"
        }));
        return n ? [{
          d: n,
          paint: "fill"
        }] : [];
      }
    case "rect":
      {
        const n = PLs(t.from, t.to);
        return [{
          d: `M${TL(n.left)} ${TL(n.top)} h${TL(n.width)} v${TL(n.height)} h${TL(-n.width)} Z`,
          paint: "stroke"
        }];
      }
    case "ellipse":
      {
        const n = PLs(t.from, t.to),
          i = n.width / 2,
          r = n.height / 2,
          s = n.top + r;
        return [{
          d: `M${TL(n.left)} ${TL(s)} a${TL(i)} ${TL(r)} 0 1 0 ${TL(i * 2)} 0 a${TL(i)} ${TL(r)} 0 1 0 ${TL(-i * 2)} 0 Z`,
          paint: "stroke"
        }];
      }
    case "arrow":
      {
        const n = t.to.x - t.from.x,
          i = t.to.y - t.from.y,
          r = Math.hypot(n, i);
        if (r === 0) return [];
        const s = n / r,
          o = i / r,
          a = Math.min(ruc, r * .6),
          l = TWv * a / ruc,
          c = t.to.x - s * a,
          u = t.to.y - o * a;
        return [{
          d: `M${TL(t.from.x)} ${TL(t.from.y)} L${TL(c)} ${TL(u)}`,
          paint: "stroke"
        }, {
          d: `M${TL(t.to.x)} ${TL(t.to.y)} L${TL(c - o * l)} ${TL(u + s * l)} L${TL(c + o * l)} ${TL(u - s * l)} Z`,
          paint: "fill"
        }];
      }
  }
}
async function CWv({
  crop: t,
  markup: e,
  cropWidth: n
}) {
  if (e.length === 0) return t;
  const i = await createImageBitmap(t),
    r = new OffscreenCanvas(i.width, i.height);
  try {
    const o = r.getContext("2d");
    if (!o) throw new Error("Could not create region markup context");
    o.drawImage(i, 0, 0);
    const a = i.width / n;
    o.scale(a, a), o.fillStyle = ZBi, o.strokeStyle = ZBi, o.lineWidth = iuc, o.lineCap = "round", o.lineJoin = "round";
    for (const l of e) for (const c of wWv(l)) {
      const u = new Path2D(c.d);
      c.paint === "fill" ? o.fill(u) : o.stroke(u);
    }
  } finally {
    i.close();
  }
  const s = await r.convertToBlob({
    type: "image/png"
  });
  return new File([s], t.name, {
    type: "image/png"
  });
}
var ZBi,
  iuc,
  JBi,
  ruc,
  TWv,
  EWv,
  IWv,
  xWv,
  AWv,
  RWv,
  zen = L({
    "region-markup.js"() {
      "use strict";

      E(), ice(), csC(), q5n(), ZBi = "#ff3b30", iuc = 3, JBi = 3, ruc = 14, TWv = 6, EWv = .5, IWv = t => -(Math.cos(Math.PI * t) - 1) / 2, xWv = t => Math.sin(t * Math.PI / 2), AWv = {
        size: 3,
        thinning: -.99,
        streamline: .99,
        smoothing: .99,
        easing: IWv,
        simulatePressure: !0,
        start: {
          taper: 79,
          easing: xWv,
          cap: !0
        },
        end: {
          taper: 0,
          cap: !0
        }
      }, RWv = [{
        tool: "pen",
        label: "Draw",
        icon: "pencil"
      }, {
        tool: "ellipse",
        label: "Ellipse",
        icon: "circle"
      }, {
        tool: "rect",
        label: "Rectangle",
        icon: "square"
      }, {
        tool: "arrow",
        label: "Arrow",
        icon: "arrow-right-up"
      }];
    }
  });
import { c as EsC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as IsC } from "./react-runtime/react/esm-index-production.js";
import { jsx as NLs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function xsC(t) {
  t.preventDefault();
}
function AsC(t) {
  const e = EsC(10),
    {
      tool: n,
      onToolChange: i,
      rootStyle: r
    } = t,
    s = n !== null,
    [o, a] = IsC(n);
  s && n !== o && a(n);
  const l = s ? void 0 : !0;
  let c;
  e[0] !== s || e[1] !== r ? (c = Ma(e7i.tools, !s && e7i.toolsHidden, r), e[0] = s, e[1] = r, e[2] = c) : c = e[2];
  let u;
  e[3] !== i || e[4] !== o ? (u = RWv.map(h => {
    const p = h.tool === o;
    return NLs(Cs, {
      content: NLs(to, {
        title: h.label
      }),
      openDelay: PWv,
      placement: "bottom",
      children: NLs(co, {
        "aria-label": h.label,
        "aria-pressed": p,
        icon: h.icon,
        iconSize: "base",
        onClick: () => i(p ? "move" : h.tool),
        rootStyle: [e7i.tool, p && e7i.toolPressed],
        size: "md"
      })
    }, h.tool);
  }), e[3] = i, e[4] = o, e[5] = u) : u = e[5];
  let d;
  return e[6] !== l || e[7] !== c || e[8] !== u ? (d = NLs("div", {
    "aria-label": "Screenshot markup tools",
    inert: l,
    onMouseDown: xsC,
    role: "group",
    ...c,
    children: u
  }), e[6] = l, e[7] = c, e[8] = u, e[9] = d) : d = e[9], d;
}
var PWv,
  MWv,
  e7i,
  RsC = L({
    "design-region-markup-toolbar.react.js"() {
      "use strict";

      E(), Rt(), nf(), zen(), PWv = 400, MWv = {
        root: {
          kIr0Dl: "glass-5h36tt",
          $$css: !0
        }
      }, e7i = {
        tools: {
          k1xSpc: "glass-78zum5",
          kGNEyG: "glass-6s0dn4",
          kOIVth: "glass-137clkk",
          k1ekBW: "glass-19991ni",
          kIyJzY: "glass-x6bhzk",
          kAMwcw: "glass-wwtwea",
          $$css: !0
        },
        toolsHidden: {
          kSiTet: "glass-g01cxk",
          $$css: !0
        },
        tool: {
          kmuXW: "glass-2lah0s",
          kMwMTN: "glass-1lcnpwe",
          kWkggS: "glass-jbqb8w glass-9p0vgs",
          $$css: !0
        },
        toolPressed: {
          kMwMTN: "glass-7gtcl5",
          kWkggS: "glass-1pj7kjj",
          $$css: !0
        }
      };
    }
  });
import { c as PsC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as DWv } from "./react-runtime/react/esm-index-production.js";
import { jsx as kYe, jsxs as NWv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function LWv(t) {
  return t.map(e => typeof e == "string" ? e : e.key).join("");
}
function OWv({
  hint: t
}) {
  return t.map((e, n) => typeof e == "string" ? kYe("span", {
    children: e
  }, n) : kYe("strong", {
    className: "glass-1s688f",
    children: e.key
  }, n));
}
function MsC(t) {
  const e = PsC(36),
    {
      phase: n,
      markupTool: i,
      onExit: r,
      onMarkupToolChange: s
    } = t;
  let o;
  e[0] !== n ? (o = ZHv(n), e[0] = n, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = ZHv("idle"), e[2] = l) : l = e[2];
  const c = l,
    [u, d] = DWv(a);
  a !== c && u !== a && d(a);
  let h, p;
  e[3] !== a ? (h = $ => {
    a === c && $l(() => d(a), BWv, $);
  }, p = [a, c], e[3] = a, e[4] = h, e[5] = p) : (h = e[4], p = e[5]), cx(h, p);
  let f;
  e[6] !== u ? (f = {
    current: u,
    previous: null
  }, e[6] = u, e[7] = f) : f = e[7];
  const [g, _] = DWv(f);
  g.current !== u && _({
    current: u,
    previous: g.current
  });
  let b;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (b = () => {
    _(DsC);
  }, e[8] = b) : b = e[8];
  const y = b,
    S = i !== null ? "undo redo" : void 0;
  let k;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (k = kYe(to, {
    title: "Exit Design Mode"
  }), e[9] = k) : k = e[9];
  let w;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (w = [Ven.exitButton, Ven.enter], e[10] = w) : w = e[10];
  let T;
  e[11] !== r ? (T = kYe(Cs, {
    content: k,
    placement: "bottom",
    children: kYe(co, {
      "aria-label": "Exit design mode",
      icon: "x",
      onClick: r,
      rootStyle: w,
      size: "md",
      iconSize: "sm"
    })
  }), e[11] = r, e[12] = T) : T = e[12];
  let I;
  e[13] !== i ? (I = Ma(Ven.hintStack, MWv.root, Ven.enter, i !== null && Ven.hintStackBesideTools), e[13] = i, e[14] = I) : I = e[14];
  let A;
  e[15] !== g.previous ? (A = g.previous !== null && kYe("span", {
    "aria-hidden": "true",
    onAnimationEnd: y,
    className: "glass-175mniq glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-12l1aco glass-1debuo4 glass-1u6ievf glass-ea8yky glass-47corl",
    children: kYe(OWv, {
      hint: g.previous
    })
  }, LWv(g.previous)), e[15] = g.previous, e[16] = A) : A = e[16];
  let P;
  e[17] !== g.current ? (P = LWv(g.current), e[17] = g.current, e[18] = P) : P = e[18];
  let M;
  e[19] !== g.current ? (M = kYe(OWv, {
    hint: g.current
  }), e[19] = g.current, e[20] = M) : M = e[20];
  let N;
  e[21] !== P || e[22] !== M ? (N = kYe("span", {
    className: "glass-175mniq glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-12l1aco glass-1debuo4 glass-1u6ievf glass-kmt7h5",
    children: M
  }, P), e[21] = P, e[22] = M, e[23] = N) : N = e[23];
  let O;
  e[24] !== I || e[25] !== A || e[26] !== N ? (O = NWv("div", {
    ...I,
    children: [A, N]
  }), e[24] = I, e[25] = A, e[26] = N, e[27] = O) : O = e[27];
  let U;
  e[28] !== i || e[29] !== s ? (U = kYe(AsC, {
    onToolChange: s,
    rootStyle: Ven.markupTools,
    tool: i
  }), e[28] = i, e[29] = s, e[30] = U) : U = e[30];
  let j;
  return e[31] !== T || e[32] !== O || e[33] !== U || e[34] !== S ? (j = NWv("div", {
    "data-chrome-owns-history": S,
    className: "glass-78zum5 glass-1q0g3np glass-6s0dn4 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-137clkk",
    children: [T, O, U]
  }), e[31] = T, e[32] = O, e[33] = U, e[34] = S, e[35] = j) : j = e[35], j;
}
function DsC(t) {
  return t.previous === null ? t : {
    ...t,
    previous: null
  };
}
var FWv,
  Ven,
  BWv,
  UWv = L({
    "design-mode-hint-row.react.js"() {
      "use strict";

      E(), Rt(), nf(), Xn(), WA(), tWv(), RsC(), FWv = {
        root: {
          kVAEAm: "glass-1n2onr6",
          k9g6sI: "glass-12h1iku",
          kOIVth: "glass-137clkk",
          kWkggS: "glass-tn80vd",
          kLZC3w: "glass-1v8p93f",
          kL6WhQ: "glass-15ka1qm",
          k1ekBW: "glass-ts7igz",
          kIyJzY: "glass-x6bhzk",
          $$css: !0
        }
      }, Ven = {
        enter: {
          kKVMdj: "glass-6zubx1 glass-r5qcrs",
          k44tkh: "glass-1shwlz2 glass-f741j7",
          kyAemX: "glass-bcsakw",
          kWV6AL: "glass-skzprw",
          $$css: !0
        },
        exitButton: {
          kmuXW: "glass-2lah0s",
          kMwMTN: "glass-1lcnpwe",
          $$css: !0
        },
        hintStack: {
          k1xSpc: "glass-rvj5dj",
          kumcoG: "glass-1mkdm3x",
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          k7Eaqz: "glass-euugli",
          kMwMTN: "glass-1lcnpwe",
          kGuDYH: "glass-11wthnw",
          ks0D6T: "glass-d3r1nf",
          k1ekBW: "glass-n5m1kr",
          kIyJzY: "glass-1mq3mr6",
          $$css: !0
        },
        hintStackBesideTools: {
          ks0D6T: "glass-62oy38",
          kIr0Dl: "glass-1ahifba",
          $$css: !0
        },
        markupTools: {
          kVAEAm: "glass-10l6tqk",
          k87sOh: "glass-wa60dl",
          kbCHJM: "glass-ayovaq",
          k3aq6I: "glass-11lhmoz",
          $$css: !0
        }
      }, BWv = 180;
    }
  });
function NsC(t) {
  const e = URL.parse(t)?.hostname.toLowerCase();
  return e === "localhost" || e === "127.0.0.1";
}
function LsC(t) {
  const e = t?.trim() ?? "";
  return !e || e === "about:blank" || e.startsWith("about:");
}
function Ken(t) {
  try {
    if (LsC(t) || NsC(t)) return "";
    const e = new URL(t);
    return e.protocol !== "http:" && e.protocol !== "https:" || e.hostname === "" ? "" : `https://www.google.com/s2/favicons?domain=${e.hostname}&sz=64`;
  } catch {
    return "";
  }
}
function suc(t, e) {
  return _Mi(t, e, "short-when-titled");
}
var z5n = L({
  "browser-bookmark-utils.js"() {
    "use strict";

    E(), $Kf();
  }
});
import { c as OsC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as FsC } from "./react-runtime/react/esm-index-production.js";
import { jsx as ouc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function auc(t) {
  const e = OsC(5),
    {
      src: n,
      size: i
    } = t,
    [r, s] = FsC(!1);
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = () => {
    s(!0);
  }, e[0] = o) : o = e[0];
  const a = o;
  if (n && !r) {
    let c;
    return e[1] !== n ? (c = ouc("img", {
      alt: "",
      onError: a,
      src: n,
      className: "glass-6jxa94 glass-1v9usgg glass-2lah0s glass-19kjcj4 glass-1e1y6u3"
    }), e[1] = n, e[2] = c) : c = e[2], c;
  }
  let l;
  return e[3] !== i ? (l = ouc("span", {
    className: "glass-6jxa94 glass-1v9usgg glass-2lah0s glass-78zum5 glass-6s0dn4 glass-l56j7k",
    children: ouc($t, {
      color: "tertiary",
      name: "globe",
      size: i
    })
  }), e[3] = i, e[4] = l) : l = e[4], l;
}
var jWv = L({
  "browser-bookmark-favicon.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as $Wv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as BsC, useState as UsC } from "./react-runtime/react/esm-index-production.js";
import { jsx as Yen, jsxs as LLs, Fragment as jsC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function OLs(t) {
  const e = $Wv(17),
    {
      open: n,
      initialName: i,
      onOpenChange: r,
      onRename: s,
      title: o,
      confirmLabel: a,
      placeholder: l
    } = t,
    c = o === void 0 ? "Rename bookmark" : o,
    u = a === void 0 ? "Rename" : a,
    d = `${n ? "open" : "closed"}:${i}`;
  let h;
  e[0] !== c ? (h = Yen(xr.Title, {
    children: c
  }), e[0] = c, e[1] = h) : h = e[1];
  let p;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (p = Yen(xr.Close, {}), e[2] = p) : p = e[2];
  let f;
  e[3] !== h ? (f = LLs(xr.Header, {
    children: [h, p]
  }), e[3] = h, e[4] = f) : f = e[4];
  let g;
  e[5] !== u || e[6] !== d || e[7] !== i || e[8] !== r || e[9] !== s || e[10] !== l ? (g = Yen($sC, {
    confirmLabel: u,
    initialName: i,
    onOpenChange: r,
    onRename: s,
    placeholder: l
  }, d), e[5] = u, e[6] = d, e[7] = i, e[8] = r, e[9] = s, e[10] = l, e[11] = g) : g = e[11];
  let _;
  return e[12] !== r || e[13] !== n || e[14] !== f || e[15] !== g ? (_ = LLs(xr, {
    onOpenChange: r,
    open: n,
    size: "sm",
    children: [f, g]
  }), e[12] = r, e[13] = n, e[14] = f, e[15] = g, e[16] = _) : _ = e[16], _;
}
function $sC(t) {
  const e = $Wv(25),
    {
      confirmLabel: n,
      initialName: i,
      onOpenChange: r,
      onRename: s,
      placeholder: o
    } = t,
    [a, l] = UsC(i),
    c = BsC(!1);
  let u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = P => {
    c.current || (c.current = !0, P.target.select());
  }, e[0] = u) : u = e[0];
  const d = u;
  let h;
  e[1] !== r || e[2] !== s || e[3] !== a ? (h = () => {
    const P = a.trim();
    P && s(P), r(!1);
  }, e[1] = r, e[2] = s, e[3] = a, e[4] = h) : h = e[4];
  const p = h;
  let f;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (f = P => {
    l(P.target.value);
  }, e[5] = f) : f = e[5];
  const g = f;
  let _;
  e[6] !== p ? (_ = P => {
    P.key === "Enter" && p();
  }, e[6] = p, e[7] = _) : _ = e[7];
  const b = _;
  let y;
  e[8] !== r ? (y = () => {
    r(!1);
  }, e[8] = r, e[9] = y) : y = e[9];
  const S = y;
  let k;
  e[10] !== b || e[11] !== o || e[12] !== a ? (k = Yen(xr.Content, {
    children: Yen(ww, {
      "aria-label": "Bookmark name",
      autoFocus: !0,
      onChange: g,
      onFocus: d,
      onKeyDown: b,
      placeholder: o,
      value: a
    })
  }), e[10] = b, e[11] = o, e[12] = a, e[13] = k) : k = e[13];
  let w;
  e[14] !== S ? (w = Yen(Fn, {
    onClick: S,
    variant: "text",
    children: "Cancel"
  }), e[14] = S, e[15] = w) : w = e[15];
  let T;
  e[16] !== n || e[17] !== p ? (T = Yen(Fn, {
    onClick: p,
    variant: "primary",
    children: n
  }), e[16] = n, e[17] = p, e[18] = T) : T = e[18];
  let I;
  e[19] !== w || e[20] !== T ? (I = LLs(xr.Footer, {
    children: [w, T]
  }), e[19] = w, e[20] = T, e[21] = I) : I = e[21];
  let A;
  return e[22] !== k || e[23] !== I ? (A = LLs(jsC, {
    children: [k, I]
  }), e[22] = k, e[23] = I, e[24] = A) : A = e[24], A;
}
var HWv = L({
  "rename-bookmark-dialog.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as V5n } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as HsC, useRef as luc, useState as wYe, useSyncExternalStore as WsC } from "./react-runtime/react/esm-index-production.js";
import { jsx as yT, jsxs as Zye, Fragment as WWv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function GWv(t, e, n) {
  if (!e || n === 0) return {
    index: 0,
    left: 0
  };
  const i = e.getBoundingClientRect(),
    r = e.querySelectorAll("[data-bar-item]");
  if (r.length === 0) return {
    index: n,
    left: 0
  };
  for (let o = 0; o < r.length; o++) {
    const a = r[o].getBoundingClientRect(),
      l = a.left + a.width / 2;
    if (t < l) {
      const c = a.left - i.left;
      return {
        index: o,
        left: o === 0 ? c : c - 3
      };
    }
  }
  const s = r[r.length - 1].getBoundingClientRect();
  return {
    index: n,
    left: s.right - i.left + 1
  };
}
function qWv(t, e) {
  if (!t.dataTransfer) return;
  const n = e.getBoundingClientRect(),
    i = getComputedStyle(e),
    r = e.cloneNode(!0);
  r instanceof HTMLElement && (r.style.position = "fixed", r.style.top = "-1000px", r.style.left = "-1000px", r.style.width = `${n.width}px`, r.style.height = `${n.height}px`, r.style.boxSizing = "border-box", r.style.borderRadius = i.borderRadius, r.style.border = KWv, r.style.overflow = "hidden", r.style.background = VWv, r.style.boxShadow = YWv, r.style.color = i.color, r.style.fontFamily = i.fontFamily, r.style.fontSize = i.fontSize, r.style.fontWeight = i.fontWeight, r.style.letterSpacing = i.letterSpacing, r.style.lineHeight = i.lineHeight, r.style.opacity = "1", r.style.pointerEvents = "none", r.style.transform = "none", document.body.appendChild(r), t.dataTransfer.setDragImage(r, 0, 0), requestAnimationFrame(() => r.remove()));
}
function cuc(t) {
  return t.customName || suc(t.url, t.title) || t.url;
}
function GsC(t) {
  const e = V5n(64),
    {
      items: n,
      onNavigate: i,
      onNavigateBackground: r,
      onRemove: s,
      onRename: o,
      onMoveToFolder: a,
      onReorder: l,
      onCreateFolder: c,
      onRenameFolder: u,
      onDeleteFolder: d,
      onOpenAllInFolder: h
    } = t,
    p = luc(null),
    f = luc(null),
    g = luc(n.length),
    [_, b] = wYe(null),
    [y, S] = wYe(null),
    [k, w] = wYe(!1),
    [T, I] = wYe(!1),
    A = WsC(VsC, zsC, qsC);
  let P, M;
  e[0] !== n.length ? (P = () => {
    n.length > g.current && requestAnimationFrame(() => {
      const _e = p.current?.viewportElement;
      _e && _e.scrollTo({
        left: _e.scrollWidth,
        behavior: "smooth"
      });
    }), g.current = n.length;
  }, M = [n.length], e[0] = n.length, e[1] = P, e[2] = M) : (P = e[1], M = e[2]), HsC(P, M);
  let N;
  e[3] !== n ? (N = n.filter(V4), e[3] = n, e[4] = N) : N = e[4];
  const O = N;
  let U;
  e[5] !== n.length ? (U = (_e, Ee) => {
    const Te = (_e.target instanceof Element ? _e.target.closest("[data-folder-id]") : null)?.getAttribute("data-folder-id") ?? null,
      De = Ee?.payload?.itemType === "bookmark";
    if (Te && De) S(Te), b(null);else {
      S(null);
      const {
        left: Re
      } = GWv(_e.clientX, f.current, n.length);
      b(Re);
    }
  }, e[5] = n.length, e[6] = U) : U = e[6];
  const j = U;
  let $;
  e[7] !== n || e[8] !== a || e[9] !== l ? ($ = (_e, Ee) => {
    const Te = (_e.target instanceof Element ? _e.target.closest("[data-folder-id]") : null)?.getAttribute("data-folder-id") ?? null;
    if (S(null), b(null), !Ee) return;
    if (Te && Ee.payload.itemType === "bookmark") {
      a(Ee.payload.url, Te);
      return;
    }
    const {
      index: Ce
    } = GWv(_e.clientX, f.current, n.length);
    if (Ee.payload.itemType === "bookmark") {
      const {
          url: De
        } = Ee.payload,
        Re = n.findIndex(Me => !V4(Me) && Me.url === De);
      Re >= 0 && l(Re, Ce);
      return;
    }
    if (Ee.payload.itemType === "folder") {
      const {
          folderId: De
        } = Ee.payload,
        Re = n.findIndex(Me => V4(Me) && Me.id === De);
      Re >= 0 && l(Re, Ce);
    }
  }, e[7] = n, e[8] = a, e[9] = l, e[10] = $) : $ = e[10];
  const H = $;
  let W;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (W = () => {
    S(null), b(null);
  }, e[11] = W) : W = e[11];
  const z = W;
  let K;
  e[12] !== j || e[13] !== H ? (K = {
    accept: FLs,
    onDragOver: j,
    onDragLeave: z,
    onDrop: H
  }, e[12] = j, e[13] = H, e[14] = K) : K = e[14];
  const {
    ref: G,
    isOver: Y
  } = _2e(K);
  let Q;
  e[15] !== G ? (Q = _e => {
    f.current = _e, G(_e);
  }, e[15] = G, e[16] = Q) : Q = e[16];
  const X = Q;
  let ee;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (ee = () => {
    I(!0), w(!0);
  }, e[17] = ee) : ee = e[17];
  const te = ee;
  let ie;
  e[18] !== c ? (ie = _e => {
    c(_e), I(!1);
  }, e[18] = c, e[19] = ie) : ie = e[19];
  const re = ie;
  let se;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (se = _e => {
    w(_e), _e || I(!1);
  }, e[20] = se) : se = e[20];
  const oe = se,
    le = Y ? y : null,
    ce = _,
    ae = A || void 0;
  let de;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (de = {
    className: "glass--default-marker glass-1n2onr6 glass-78zum5 glass-6s0dn4 glass-11twubx glass-f6zju3 glass-17v7654 glass-cnij5n glass-1lfpczk glass-10w6t97 glass-gqtt45 glass-9f619"
  }, e[21] = de) : de = e[21];
  let ue;
  if (e[22] !== O || e[23] !== A || e[24] !== n || e[25] !== d || e[26] !== a || e[27] !== i || e[28] !== r || e[29] !== h || e[30] !== s || e[31] !== o || e[32] !== u || e[33] !== l || e[34] !== le) {
    let _e;
    e[36] !== O || e[37] !== A || e[38] !== d || e[39] !== a || e[40] !== i || e[41] !== r || e[42] !== h || e[43] !== s || e[44] !== o || e[45] !== u || e[46] !== l || e[47] !== le ? (_e = (Ee, ye) => V4(Ee) ? yT(ZsC, {
      folder: Ee,
      folders: O,
      index: ye,
      isDropTarget: le === Ee.id,
      onDelete: d,
      onMoveToFolder: a,
      onNavigate: i,
      onNavigateBackground: r,
      onOpenAll: h,
      onRemove: s,
      onRename: o,
      onRenameFolder: u,
      onReorder: l
    }, Ee.id) : yT(KsC, {
      bookmark: Ee,
      folders: O,
      index: ye,
      isDragInFlight: A,
      onMoveToFolder: a,
      onNavigate: i,
      onNavigateBackground: r,
      onRemove: s,
      onRename: o,
      onReorder: l
    }, Ee.url), e[36] = O, e[37] = A, e[38] = d, e[39] = a, e[40] = i, e[41] = r, e[42] = h, e[43] = s, e[44] = o, e[45] = u, e[46] = l, e[47] = le, e[48] = _e) : _e = e[48], ue = n.map(_e), e[22] = O, e[23] = A, e[24] = n, e[25] = d, e[26] = a, e[27] = i, e[28] = r, e[29] = h, e[30] = s, e[31] = o, e[32] = u, e[33] = l, e[34] = le, e[35] = ue;
  } else ue = e[35];
  let pe;
  e[49] !== ce ? (pe = ce !== null && yT("div", {
    "aria-hidden": "true",
    className: "glass-10l6tqk glass-1jgjl8u glass-ktve25 glass-fo62xy glass-145sy1 glass-1nj7uno glass-47corl glass-1vjfegm",
    style: {
      left: ce
    }
  }), e[49] = ce, e[50] = pe) : pe = e[50];
  let me;
  e[51] !== X || e[52] !== ae || e[53] !== ue || e[54] !== pe ? (me = yT(vl.Trigger, {
    children: yT("div", {
      "data-component": "glass-bookmarks-bar",
      className: "glass-h8yej3 glass-so031l glass-1q0q8m5 glass-17fyfba",
      children: yT(Uf, {
        contentStyle: uuc.scrollHeight,
        direction: "horizontal",
        height: "100%",
        mapVerticalWheelToHorizontal: !0,
        ref: p,
        scrollbarInset: 0,
        scrollbarVisibility: "hover",
        viewportStyle: uuc.scrollHeight,
        width: "100%",
        children: Zye("div", {
          "data-drag-in-flight": ae,
          ref: X,
          ...de,
          children: [ue, pe]
        })
      })
    })
  }), e[51] = X, e[52] = ae, e[53] = ue, e[54] = pe, e[55] = me) : me = e[55];
  let fe;
  e[56] === Symbol.for("react.memo_cache_sentinel") ? (fe = yT(vl.Content, {
    "aria-label": "Bookmark bar actions",
    children: yT(vl.Section, {
      children: yT(vl.Item, {
        onSelect: te,
        children: "Add folder"
      })
    })
  }), e[56] = fe) : fe = e[56];
  let be;
  e[57] !== re || e[58] !== T || e[59] !== k ? (be = T && yT(OLs, {
    confirmLabel: "Create",
    initialName: "New folder",
    onOpenChange: oe,
    onRename: re,
    open: k,
    title: "Create folder"
  }), e[57] = re, e[58] = T, e[59] = k, e[60] = be) : be = e[60];
  let ge;
  return e[61] !== me || e[62] !== be ? (ge = Zye(vl, {
    children: [me, fe, be]
  }), e[61] = me, e[62] = be, e[63] = ge) : ge = e[63], ge;
}
function qsC() {
  return Q3.isDragActive();
}
function zsC() {
  return Q3.isDragActive();
}
function VsC(t) {
  return Q3.subscribe(t);
}