var kNs,
  nlc = L({
    "task-status.react.js"() {
      "use strict";

      E(), Rt(), bEs(), kNs = {
        quaternary: {
          kKwaWg: "glass-1lp6197",
          kz484i: "glass-iy17q3",
          k1YJky: "glass-lnowah",
          kgSjnq: "glass-ntq7mn",
          $$css: !0
        },
        secondary: {
          kKwaWg: "glass-udtyr3",
          kz484i: "glass-iy17q3",
          k1YJky: "glass-lnowah",
          kgSjnq: "glass-ntq7mn",
          $$css: !0
        }
      };
    }
  });
import { c as GXw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as qXw } from "./react-runtime/react/esm-index-production.js";
import { jsx as wNs, jsxs as zXw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function A8v(t) {
  const e = GXw(27),
    {
      changeIcon: n,
      children: i,
      status: r,
      triggerStyle: s
    } = t,
    [o, a] = qXw(!1);
  if (n === void 0) return i ?? null;
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = D("glass.taskViews.editStatusIcon", "Edit status icon"), e[0] = l) : l = e[0];
  const c = l;
  let u;
  e[1] !== r ? (u = _Es(r), e[1] = r, e[2] = u) : u = e[2];
  let d;
  e[3] !== r ? (d = xKg(r) ?? "default", e[3] = r, e[4] = d) : d = e[4];
  let h;
  e[5] !== u || e[6] !== d ? (h = {
    icon: u,
    colorId: d
  }, e[5] = u, e[6] = d, e[7] = h) : h = e[7];
  const p = h;
  let f;
  e[8] !== n || e[9] !== r ? (f = I => n(r, I), e[8] = n, e[9] = r, e[10] = f) : f = e[10];
  const g = f;
  let _;
  e[11] !== s ? (_ = Ma(ilc.trigger, s), e[11] = s, e[12] = _) : _ = e[12];
  const b = `${c}: ${r.label}`;
  let y;
  e[13] !== _ || e[14] !== b ? (y = wNs("button", {
    ..._,
    "aria-label": b,
    "data-component": "task-status-icon-trigger",
    type: "button"
  }), e[13] = _, e[14] = b, e[15] = y) : y = e[15];
  let S;
  e[16] !== i || e[17] !== y ? (S = wNs(fR.Trigger, {
    render: y,
    children: i
  }), e[16] = i, e[17] = y, e[18] = S) : S = e[18];
  let k;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (k = () => a(!1), e[19] = k) : k = e[19];
  let w;
  e[20] !== g || e[21] !== p ? (w = wNs(fR.Popup, {
    "aria-label": c,
    offset: 4,
    placement: "bottom-start",
    surfaceStyle: ilc.popup,
    children: wNs(Ijr, {
      onChange: g,
      onDone: k,
      value: p
    })
  }), e[20] = g, e[21] = p, e[22] = w) : w = e[22];
  let T;
  return e[23] !== o || e[24] !== w || e[25] !== S ? (T = zXw(fR.Root, {
    onOpenChange: a,
    open: o,
    children: [S, w]
  }), e[23] = o, e[24] = w, e[25] = S, e[26] = T) : T = e[26], T;
}
var ilc,
  R8v = L({
    "task-status-icon-picker.react.js"() {
      "use strict";

      E(), Rt(), nf(), Lt(), bEs(), ilc = {
        trigger: {
          k1xSpc: "glass-3nfvp2",
          kzqmXN: "glass-h8yej3",
          kZKoxP: "glass-5yr21d",
          kGNEyG: "glass-6s0dn4",
          kjj79g: "glass-l56j7k",
          kmVPX3: "glass-1717udv",
          kogj98: "glass-1ghz6dp",
          kMzoRj: "glass-c342km",
          kaIpWk: "glass-1e1y6u3",
          kWkggS: "glass-jbqb8w glass-qjnua1 glass-10co6l2",
          kI3sdo: "glass-1a2a7pz glass-kwgc7t",
          kMwMTN: "glass-1heor9g",
          kkrTdU: "glass-1ypdohk",
          $$css: !0
        },
        popup: {
          ks0D6T: "glass-1x1rfll",
          kVQacm: "glass-b3r6kr",
          kmVPX3: "glass-1717udv",
          kaIpWk: "glass-1m7fhj7",
          $$css: !0
        }
      };
    }
  });
import { c as P8v } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as dYe, jsxs as VXw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function KXw(t) {
  const e = P8v(18),
    {
      changeStatus: n,
      statuses: i,
      task: r
    } = t;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = D("glass.taskViews.changeStatus", "Change status"), e[0] = s) : s = e[0];
  const o = s,
    a = `${o}: ${r.status.label}`;
  let l;
  e[1] !== r.status ? (l = dYe(Nen, {
    status: r.status
  }), e[1] = r.status, e[2] = l) : l = e[2];
  let c;
  e[3] !== a || e[4] !== l ? (c = dYe(mn.Trigger, {
    children: dYe("button", {
      className: "glass-3nfvp2 glass-h8yej3 glass-5yr21d glass-6s0dn4 glass-l56j7k glass-1717udv glass-1ghz6dp glass-c342km glass-1e1y6u3 glass-jbqb8w glass-qjnua1 glass-10co6l2 glass-1a2a7pz glass-kwgc7t glass-1heor9g glass-1ypdohk",
      "aria-label": a,
      "data-component": "task-status-trigger",
      type: "button",
      children: l
    })
  }), e[3] = a, e[4] = l, e[5] = c) : c = e[5];
  let u;
  if (e[6] !== n || e[7] !== i || e[8] !== r) {
    let p;
    e[10] !== n || e[11] !== r ? (p = f => {
      const g = f.id === r.status.id;
      return dYe(mn.Item, {
        leading: dYe(Nen, {
          status: f
        }),
        onSelect: () => n(r, f),
        radioChecked: g,
        trailing: g ? dYe($t, {
          "aria-hidden": !0,
          name: "check",
          size: "sm"
        }) : void 0,
        children: f.label
      }, f.id);
    }, e[10] = n, e[11] = r, e[12] = p) : p = e[12], u = i.map(p), e[6] = n, e[7] = i, e[8] = r, e[9] = u;
  } else u = e[9];
  let d;
  e[13] !== u ? (d = dYe(mn.Content, {
    "aria-label": o,
    children: u
  }), e[13] = u, e[14] = d) : d = e[14];
  let h;
  return e[15] !== c || e[16] !== d ? (h = dYe("span", {
    className: "glass-jp7ctv",
    "data-no-drag": !0,
    onClick: XXw,
    onPointerDown: YXw,
    children: VXw(mn, {
      children: [c, d]
    })
  }), e[15] = c, e[16] = d, e[17] = h) : h = e[17], h;
}
function YXw(t) {
  return t.stopPropagation();
}
function XXw(t) {
  return t.stopPropagation();
}
function M8v(t) {
  const e = P8v(3),
    {
      editing: n,
      task: i
    } = t;
  let r;
  return e[0] !== n || e[1] !== i ? (r = n === void 0 ? dYe(Nen, {
    status: i.status
  }) : dYe(KXw, {
    changeStatus: n.changeStatus,
    statuses: n.statuses,
    task: i
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
var D8v = L({
  "task-status-menu.react.js"() {
    "use strict";

    E(), Rt(), Lt(), nlc();
  }
});
import { c as CNs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as QXw, useContext as ZXw, useId as JXw, useLayoutEffect as eQw, useRef as tQw, useState as N8v, useSyncExternalStore as nQw } from "./react-runtime/react/esm-index-production.js";
import { jsx as L8v, jsxs as iQw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function O8v(t, e) {
  return `task-status-section:${t}:${e}`;
}
function rQw(t) {
  const e = si(Ut.matchMedia(rlc), "change", t);
  return () => e.dispose();
}
function sQw() {
  return Ut.matchMedia(rlc).matches;
}
function F8v(t) {
  const e = CNs(21),
    {
      axis: n,
      children: i,
      reorderStatus: r,
      statuses: s
    } = t,
    o = JXw(),
    a = nQw(rQw, sQw),
    l = r !== void 0;
  let c;
  e[0] !== n || e[1] !== l || e[2] !== a || e[3] !== o ? (c = {
    scope: o,
    axis: n,
    enabled: l,
    reducedMotion: a
  }, e[0] = n, e[1] = l, e[2] = a, e[3] = o, e[4] = c) : c = e[4];
  const u = c;
  let d;
  if (e[5] !== o || e[6] !== s) {
    let b;
    e[8] !== o ? (b = y => O8v(o, y.id), e[8] = o, e[9] = b) : b = e[9], d = s.map(b), e[5] = o, e[6] = s, e[7] = d;
  } else d = e[7];
  const h = d,
    p = n === "horizontal" ? QAv : ZAv;
  let f;
  e[10] !== r || e[11] !== o ? (f = r === void 0 ? null : L8v(uQw, {
    reorderStatus: r,
    scope: o
  }), e[10] = r, e[11] = o, e[12] = f) : f = e[12];
  let g;
  e[13] !== i || e[14] !== h || e[15] !== p || e[16] !== f ? (g = iQw(oMs, {
    items: h,
    strategy: p,
    children: [f, i]
  }), e[13] = i, e[14] = h, e[15] = p, e[16] = f, e[17] = g) : g = e[17];
  let _;
  return e[18] !== u || e[19] !== g ? (_ = L8v(olc.Provider, {
    value: u,
    children: g
  }), e[18] = u, e[19] = g, e[20] = _) : _ = e[20], _;
}
function oQw() {
  return !1;
}
function B8v(t) {
  const e = CNs(34),
    n = ZXw(olc),
    i = n?.scope ?? "",
    r = n?.axis ?? "vertical";
  let s;
  e[0] !== i || e[1] !== t.id ? (s = O8v(i, t.id), e[0] = i, e[1] = t.id, e[2] = s) : s = e[2];
  const o = s;
  let a;
  e[3] !== i || e[4] !== t ? (a = u8v(new Qac(i, t)), e[3] = i, e[4] = t, e[5] = a) : a = e[5];
  const l = a,
    c = n?.enabled !== !0,
    u = n?.reducedMotion === !0 ? null : void 0;
  let d;
  e[6] !== l || e[7] !== o || e[8] !== c || e[9] !== u ? (d = {
    id: o,
    data: l,
    disabled: c,
    transition: u,
    animateLayoutChanges: oQw
  }, e[6] = l, e[7] = o, e[8] = c, e[9] = u, e[10] = d) : d = e[10];
  const {
      isDragging: h,
      listeners: p,
      node: f,
      setNodeRef: g,
      transform: _,
      transition: b
    } = aMs(d),
    [y, S] = N8v();
  aQw(o, f, h, n?.reducedMotion === !0);
  const k = p?.onPointerDown;
  let w;
  e[11] !== h || e[12] !== y ? (w = N => h && y !== void 0 ? Math.min(y.max, Math.max(y.min, N)) : N, e[11] = h, e[12] = y, e[13] = w) : w = e[13];
  const T = w;
  let I, A, P;
  if (e[14] !== T || e[15] !== r || e[16] !== h || e[17] !== f || e[18] !== k || e[19] !== g || e[20] !== _ || e[21] !== b) {
    const N = _ === null ? null : r === "vertical" ? {
      ..._,
      x: 0,
      y: T(_.y)
    } : {
      ..._,
      x: T(_.x),
      y: 0
    };
    I = g, e[25] !== r || e[26] !== f || e[27] !== k ? (A = k === void 0 ? {} : {
      onPointerDown: O => {
        cQw(O) || (S(lQw(f.current, r)), k(O));
      }
    }, e[25] = r, e[26] = f, e[27] = k, e[28] = A) : A = e[28], P = N === null ? void 0 : {
      transform: gut.Translate.toString(N),
      transition: h ? void 0 : b ?? void 0
    }, e[14] = T, e[15] = r, e[16] = h, e[17] = f, e[18] = k, e[19] = g, e[20] = _, e[21] = b, e[22] = I, e[23] = A, e[24] = P;
  } else I = e[22], A = e[23], P = e[24];
  let M;
  return e[29] !== h || e[30] !== I || e[31] !== A || e[32] !== P ? (M = {
    setNodeRef: I,
    handleListeners: A,
    style: P,
    isDragging: h
  }, e[29] = h, e[30] = I, e[31] = A, e[32] = P, e[33] = M) : M = e[33], M;
}
function aQw(t, e, n, i) {
  const r = CNs(10),
    s = tQw(void 0);
  let o;
  r[0] !== t || r[1] !== e || r[2] !== i ? (o = d => {
    const {
        active: h
      } = d,
      p = e.current;
    if (h.id !== t || p === null || i) return;
    const f = Ut.getComputedStyle(p);
    s.current = {
      rect: p.getBoundingClientRect(),
      look: {
        zIndex: f.zIndex,
        boxShadow: f.boxShadow,
        backgroundColor: f.backgroundColor,
        backgroundImage: f.backgroundImage
      }
    };
  }, r[0] = t, r[1] = e, r[2] = i, r[3] = o) : o = r[3];
  const a = o;
  let l;
  r[4] !== a ? (l = {
    onDragEnd: a,
    onDragCancel: a
  }, r[4] = a, r[5] = l) : l = r[5], TZt(l);
  let c, u;
  r[6] !== n || r[7] !== e ? (c = () => {
    const d = s.current,
      h = e.current;
    if (n || d === void 0 || h === null) return;
    s.current = void 0;
    const p = h.getBoundingClientRect(),
      f = d.rect.left - p.left,
      g = d.rect.top - p.top;
    f === 0 && g === 0 || h.animate([{
      ...d.look,
      transform: `translate3d(${f}px, ${g}px, 0)`
    }, {
      ...d.look,
      transform: "translate3d(0, 0, 0)"
    }], {
      duration: j8v,
      easing: $8v
    });
  }, u = [n, e], r[6] = n, r[7] = e, r[8] = c, r[9] = u) : (c = r[8], u = r[9]), eQw(c, u);
}
function lQw(t, e) {
  const n = [...(t?.parentElement?.children ?? [])].filter(s => Vc(s) && s.dataset.taskStatus !== void 0),
    i = n.at(0),
    r = n.at(-1);
  if (!(t === null || i === void 0 || r === void 0)) return e === "horizontal" ? {
    min: i.offsetLeft - t.offsetLeft,
    max: r.offsetLeft + r.offsetWidth - (t.offsetLeft + t.offsetWidth)
  } : {
    min: i.offsetTop - t.offsetTop,
    max: r.offsetTop + r.offsetHeight - (t.offsetTop + t.offsetHeight)
  };
}
function cQw(t) {
  for (const e of t.nativeEvent.composedPath()) {
    if (e === t.currentTarget) return !1;
    if (Vc(e) && e.matches(U8v)) return !0;
  }
  return !1;
}
function uQw(t) {
  const e = CNs(14),
    {
      reorderStatus: n,
      scope: i
    } = t,
    [r, s] = N8v(!1),
    o = S8v();
  let a;
  e[0] !== i ? (a = p => {
    const f = k5(p);
    return f?.kind === "task-status-section" && f.scope === i ? f : void 0;
  }, e[0] = i, e[1] = a) : a = e[1];
  const l = a;
  let c;
  e[2] !== l ? (c = p => {
    const {
      active: f
    } = p;
    l(f.data.current) !== void 0 && s(!0);
  }, e[2] = l, e[3] = c) : c = e[3];
  let u;
  e[4] !== l || e[5] !== n ? (u = p => {
    const {
        active: f,
        over: g
      } = p,
      _ = l(f.data.current);
    if (_ === void 0) return;
    s(!1);
    const b = l(g?.data.current);
    b !== void 0 && b.status.id !== _.status.id && n({
      status: _.status,
      toStatus: b.status
    });
  }, e[4] = l, e[5] = n, e[6] = u) : u = e[6];
  let d;
  e[7] !== o || e[8] !== l ? (d = p => {
    const {
      active: f
    } = p;
    l(f.data.current) !== void 0 && (s(!1), o());
  }, e[7] = o, e[8] = l, e[9] = d) : d = e[9];
  let h;
  return e[10] !== c || e[11] !== u || e[12] !== d ? (h = {
    onDragStart: c,
    onDragEnd: u,
    onDragCancel: d
  }, e[10] = c, e[11] = u, e[12] = d, e[13] = h) : h = e[13], TZt(h), y8v(r), null;
}
var rlc,
  U8v,
  j8v,
  $8v,
  H8v,
  slc,
  olc,
  W8v = L({
    "task-status-section-dnd.react.js"() {
      "use strict";

      E(), nee(), nen(), GOi(), qn(), Ns(), Xye(), Jac(), rlc = "(prefers-reduced-motion: reduce)", U8v = "[data-no-drag], button, a, input, [role='button']", j8v = 250, $8v = "cubic-bezier(0.25, 1, 0.5, 1)", H8v = {
        lifted: {
          kVAEAm: "glass-1n2onr6",
          kY2c9j: "glass-1vjfegm",
          kGVxlE: "glass-e8b6fs",
          kkrTdU: "glass-i9pz9s",
          $$css: !0
        }
      }, slc = H8v.lifted, olc = QXw(void 0);
    }
  });
function TNs(t, e) {
  return t.filter(n => n.status.id === e.id);
}
function dQw(t) {
  const e = llc.get(t);
  if (e !== void 0) return e;
  const n = new Map();
  for (const i of t) n.has(i.key) || n.set(i.key, i);
  return llc.set(t, n), n;
}
function alc(t, e) {
  return e.parentKey === void 0 ? void 0 : dQw(t).get(e.parentKey);
}
function hQw({
  statusTasks: t,
  tasks: e = t
}) {
  const n = new Set(t.map(o => o.key)),
    i = new Map();
  for (const o of t) if (o.parentKey !== void 0) {
    const a = i.get(o.parentKey);
    a === void 0 ? i.set(o.parentKey, [o]) : a.push(o);
  }
  const r = o => ({
      task: o,
      children: (i.get(o.key) ?? []).map(r)
    }),
    s = new Map();
  return t.filter(o => o.parentKey === void 0 || !n.has(o.parentKey)).flatMap(o => {
    const a = alc(e, o);
    if (a === void 0) return [r(o)];
    const l = s.get(a.key);
    if (l !== void 0) return l.push(r(o)), [];
    const c = [r(o)];
    return s.set(a.key, c), [{
      task: a,
      children: c
    }];
  });
}
function pQw(t) {
  const e = [],
    n = t.map(i => ({
      node: i,
      depth: 0,
      last: !0,
      threads: []
    })).reverse();
  for (;;) {
    const i = n.pop();
    if (i === void 0) return e;
    e.push(i);
    const {
        children: r
      } = i.node,
      s = r.map((o, a) => {
        const l = a === r.length - 1;
        return {
          node: o,
          depth: i.depth + 1,
          last: l,
          threads: l ? i.threads : [...i.threads, i.depth]
        };
      });
    for (const o of s.reverse()) n.push(o);
  }
}
function ENs(t) {
  return t.slice(t.lastIndexOf("-") + 1).length;
}
var llc,
  S5n = L({
    "task-tree.js"() {
      "use strict";

      E(), llc = new WeakMap();
    }
  });
import { c as Len } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as mQw, useContext as fQw, useId as gQw, useState as vQw } from "./react-runtime/react/esm-index-production.js";
import { jsx as Yx, Fragment as xBi, jsxs as fEe } from "./react-runtime/react/esm-jsx-runtime-production.js";
function G8v() {
  const t = fQw(clc);
  if (t === void 0) throw new Error("TaskBoard.Column must be rendered inside a TaskBoard");
  return t;
}
function _Qw(t) {
  const e = Len(13),
    {
      attributes: n,
      cardProps: i,
      cardStyle: r,
      children: s,
      scope: o,
      task: a
    } = t,
    {
      isAwayFromStatus: l,
      isDragging: c,
      listeners: u,
      setNodeRef: d
    } = v8v(o, a);
  let h;
  e[0] !== r || e[1] !== l || e[2] !== c ? (h = Ma(z8v, r, c && Qye.cardGhost, l && Qye.cardCollapsed), e[0] = r, e[1] = l, e[2] = c, e[3] = h) : h = e[3];
  const p = c ? "true" : void 0,
    f = l ? "true" : void 0;
  let g;
  return e[4] !== n || e[5] !== i || e[6] !== s || e[7] !== u || e[8] !== d || e[9] !== h || e[10] !== p || e[11] !== f ? (g = Yx("li", {
    ...n,
    ...i,
    ...u,
    ...h,
    "data-dragging": p,
    "data-drag-collapsed": f,
    ref: d,
    children: s
  }), e[4] = n, e[5] = i, e[6] = s, e[7] = u, e[8] = d, e[9] = h, e[10] = p, e[11] = f, e[12] = g) : g = e[12], g;
}
function bQw(t) {
  const e = Len(27),
    {
      task: n
    } = t,
    {
      dragScope: i,
      editing: r,
      jumpToTask: s,
      slots: o,
      tasks: a
    } = G8v(),
    l = ure();
  let c;
  if (e[0] !== i || e[1] !== r || e[2] !== s || e[3] !== o || e[4] !== n || e[5] !== a || e[6] !== l) {
    const u = o?.(n) ?? ulc,
      d = [Qye.card, l === "dark" && Qye.cardDark],
      h = x8v(u.onOpen);
    let p;
    e[8] !== h || e[9] !== n.id || e[10] !== n.status.id ? (p = {
      ...h,
      "data-component": "task-board-card",
      "data-task-id": n.id,
      "data-task-status": n.status.id,
      role: "button",
      tabIndex: 0
    }, e[8] = h, e[9] = n.id, e[10] = n.status.id, e[11] = p) : p = e[11];
    const f = p;
    let g;
    e[12] !== n.key ? (g = Yx(r8v, {
      taskKey: n.key
    }), e[12] = n.key, e[13] = g) : g = e[13];
    let _;
    e[14] !== n || e[15] !== a ? (_ = alc(a, n), e[14] = n, e[15] = a, e[16] = _) : _ = e[16];
    let b;
    e[17] !== u || e[18] !== r || e[19] !== s || e[20] !== _ || e[21] !== n ? (b = Yx(q8v, {
      editing: r,
      onJumpToTask: s,
      parent: _,
      slots: u,
      task: n
    }), e[17] = u, e[18] = r, e[19] = s, e[20] = _, e[21] = n, e[22] = b) : b = e[22];
    let y;
    e[23] !== u || e[24] !== g || e[25] !== b ? (y = fEe(xBi, {
      children: [g, b, u.popup]
    }), e[23] = u, e[24] = g, e[25] = b, e[26] = y) : y = e[26];
    const S = y;
    c = i === void 0 ? Yx("li", {
      ...u.attributes,
      ...f,
      ...Ma(V8v, d),
      children: S
    }) : Yx(_Qw, {
      attributes: u.attributes,
      cardProps: f,
      cardStyle: d,
      scope: i,
      task: n,
      children: S
    }), e[0] = i, e[1] = r, e[2] = s, e[3] = o, e[4] = n, e[5] = a, e[6] = l, e[7] = c;
  } else c = e[7];
  return c;
}
function yQw(t) {
  const e = Len(6),
    n = ure();
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    0: {
      className: "glass-11wthnw glass-1ja60sm glass-1n2onr6 glass-78zum5 glass-h8yej3 glass-euugli glass-2lah0s glass-dt5ytf glass-11twubx glass-9f619 glass-13ly8rp glass-1yxiud8 glass-1xlntvz glass-yab65l glass-1pkpdue glass-f1vpex glass-mkeg23 glass-1y0btm7 glass-9r1u3d glass-462h5n glass-1hc1fzr glass-ykynfe glass-2f08s0 glass-4wkmsb glass-g3p6pi glass-qh6bsh glass-iqqb04 glass-aavhao glass-1ep8fdt glass-i9pz9s"
    },
    2: {
      className: "glass-11wthnw glass-1ja60sm glass-1n2onr6 glass-78zum5 glass-h8yej3 glass-euugli glass-2lah0s glass-dt5ytf glass-11twubx glass-9f619 glass-13ly8rp glass-1yxiud8 glass-1xlntvz glass-yab65l glass-1pkpdue glass-mkeg23 glass-1y0btm7 glass-462h5n glass-1hc1fzr glass-ykynfe glass-2f08s0 glass-4wkmsb glass-g3p6pi glass-qh6bsh glass-1c7rcb5 glass-16sux1g glass-iqqb04 glass-aavhao glass-1ep8fdt glass-i9pz9s"
    },
    1: {
      className: "glass-11wthnw glass-1ja60sm glass-1n2onr6 glass-78zum5 glass-h8yej3 glass-euugli glass-2lah0s glass-dt5ytf glass-11twubx glass-9f619 glass-13ly8rp glass-1yxiud8 glass-1xlntvz glass-yab65l glass-1pkpdue glass-f1vpex glass-mkeg23 glass-1y0btm7 glass-9r1u3d glass-462h5n glass-1hc1fzr glass-ykynfe glass-2f08s0 glass-4wkmsb glass-g3p6pi glass-qh6bsh glass-iqqb04 glass-1ep8fdt glass-i9pz9s glass-14fn62p"
    },
    3: {
      className: "glass-11wthnw glass-1ja60sm glass-1n2onr6 glass-78zum5 glass-h8yej3 glass-euugli glass-2lah0s glass-dt5ytf glass-11twubx glass-9f619 glass-13ly8rp glass-1yxiud8 glass-1xlntvz glass-yab65l glass-1pkpdue glass-mkeg23 glass-1y0btm7 glass-462h5n glass-1hc1fzr glass-ykynfe glass-2f08s0 glass-4wkmsb glass-g3p6pi glass-qh6bsh glass-1c7rcb5 glass-16sux1g glass-iqqb04 glass-1ep8fdt glass-i9pz9s glass-14fn62p"
    }
  }, e[0] = i) : i = e[0];
  const r = i[(n === "dark") << 1 | (n === "dark") << 0];
  let s;
  e[1] !== t ? (s = Yx(q8v, {
    ...t,
    preview: !0
  }), e[1] = t, e[2] = s) : s = e[2];
  let o;
  return e[3] !== r || e[4] !== s ? (o = Yx("div", {
    ...r,
    "data-component": "task-board-card-preview",
    inert: !0,
    children: s
  }), e[3] = r, e[4] = s, e[5] = o) : o = e[5], o;
}
function q8v(t) {
  const e = Len(33),
    {
      editing: n,
      onJumpToTask: i,
      parent: r,
      preview: s,
      slots: o,
      task: a
    } = t,
    l = s === void 0 ? !1 : s,
    c = a.status.complete;
  let u;
  e[0] !== i || e[1] !== r || e[2] !== o || e[3] !== a.id ? (u = a.id === void 0 && r === void 0 ? null : fEe("span", {
    className: "glass-78zum5 glass-euugli glass-s83m0k glass-6s0dn4 glass-11twubx glass-3dv7jm glass-4b2ntj glass-1wm8ruf glass-1ja60sm glass-k50ysn glass-ss6m8b",
    "data-component": "task-board-card-id",
    children: [a.id === void 0 ? null : o.id === void 0 ? Yx("span", {
      className: "glass-uxw1ft",
      "data-component": "task-id",
      children: a.id
    }) : o.id(Qye.cardIdText), o.progress?.(Qye.cardProgress), r === void 0 ? null : fEe(xBi, {
      children: [Yx($t, {
        "aria-hidden": !0,
        color: "tertiary",
        name: "chevron-right",
        size: "sm"
      }), Yx("button", {
        className: "glass-euugli glass-s83m0k glass-b3r6kr glass-lyipyv glass-uxw1ft glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-ng3xce glass-jbqb8w glass-1heor9g glass-xs50az glass-jb2p0i glass-1qlqyl8 glass-15bjb6t glass-o1l8bm glass-1yc453h glass-1ypdohk",
        "aria-label": D("glass.taskViews.board.goToParent", 'Go to "{0}"', r.title),
        "data-component": "task-board-card-parent",
        "data-composer-find-exclude": "",
        onClick: T => {
          T.stopPropagation(), i(r.key);
        },
        title: r.title,
        type: "button",
        children: r.title
      })]
    })]
  }), e[0] = i, e[1] = r, e[2] = o, e[3] = a.id, e[4] = u) : u = e[4];
  let d;
  e[5] !== l || e[6] !== o ? (d = o.owner === void 0 ? l ? null : o.action?.(Qye.cardAction) : fEe("span", {
    className: "glass-rvj5dj glass-kh2ocl glass-2lah0s glass-8x9d4c glass-6s0dn4 glass-4xo5sw",
    children: [Yx("span", {
      ...{
        0: {
          className: "glass-175mniq glass-3nfvp2 glass-6s0dn4"
        },
        1: {
          className: "glass-175mniq glass-3nfvp2 glass-6s0dn4 glass-1hc1fzr glass-iwixc5"
        }
      }[(!l && o.action !== void 0) << 0],
      "data-component": "task-board-card-owner",
      children: o.owner
    }), l ? null : o.action?.([Qye.cardAction, Qye.cardEndCell])]
  }), e[5] = l, e[6] = o, e[7] = d) : d = e[7];
  let h;
  e[8] !== u || e[9] !== d ? (h = fEe("div", {
    className: "glass-78zum5 glass-h8yej3 glass-euugli glass-1b6ohxb glass-6s0dn4 glass-1qughib glass-ehausa",
    children: [u, d]
  }), e[8] = u, e[9] = d, e[10] = h) : h = e[10];
  let p;
  e[11] !== n || e[12] !== a ? (p = Yx("span", {
    className: "glass-3nfvp2 glass-q08q9o glass-1b6ohxb glass-2lah0s glass-6s0dn4 glass-l56j7k",
    children: Yx(M8v, {
      editing: n,
      task: a
    })
  }), e[11] = n, e[12] = a, e[13] = p) : p = e[13];
  let f;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    0: {
      className: "glass-k50ysn glass-1wd3ewq glass-j0a0fe"
    },
    1: {
      className: "glass-j0a0fe glass-o1l8bm glass-4b2ntj"
    }
  }, e[14] = f) : f = e[14];
  const g = f[!!c << 0];
  let _;
  e[15] !== c || e[16] !== a.title ? (_ = c ? Yx("span", {
    ...Ma(kNs.quaternary),
    children: a.title
  }) : a.title, e[15] = c, e[16] = a.title, e[17] = _) : _ = e[17];
  let b;
  e[18] !== g || e[19] !== _ ? (b = Yx("span", {
    ...g,
    "data-component": "task-board-card-title",
    children: _
  }), e[18] = g, e[19] = _, e[20] = b) : b = e[20];
  let y;
  e[21] !== o ? (y = o.chips === void 0 ? null : Yx("span", {
    className: "glass-78zum5 glass-1a02dak glass-11twubx",
    children: o.chips(void 0)
  }), e[21] = o, e[22] = y) : y = e[22];
  let S;
  e[23] !== o.badge || e[24] !== y || e[25] !== b ? (S = fEe("div", {
    className: "glass-78zum5 glass-euugli glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-dt5ytf glass-ehausa",
    children: [b, y, o.badge]
  }), e[23] = o.badge, e[24] = y, e[25] = b, e[26] = S) : S = e[26];
  let k;
  e[27] !== S || e[28] !== p ? (k = fEe("div", {
    className: "glass-78zum5 glass-h8yej3 glass-euugli glass-1cy8zhl glass-ehausa",
    children: [p, S]
  }), e[27] = S, e[28] = p, e[29] = k) : k = e[29];
  let w;
  return e[30] !== k || e[31] !== h ? (w = fEe(xBi, {
    children: [h, k]
  }), e[30] = k, e[31] = h, e[32] = w) : w = e[32], w;
}
function SQw(t) {
  const e = Len(13),
    {
      children: n,
      columnStyle: i,
      scope: r,
      sectionRef: s,
      sectionStyle: o,
      status: a
    } = t,
    {
      isDropTarget: l,
      setNodeRef: c
    } = _8v(r, a);
  let u;
  e[0] !== s || e[1] !== c ? (u = g => {
    c(g), s(g);
  }, e[0] = s, e[1] = c, e[2] = u) : u = e[2];
  const d = u;
  let h;
  e[3] !== i ? (h = Ma(K8v, i, Zac), e[3] = i, e[4] = h) : h = e[4];
  const p = l ? "true" : void 0;
  let f;
  return e[5] !== n || e[6] !== d || e[7] !== o || e[8] !== a.id || e[9] !== a.label || e[10] !== h || e[11] !== p ? (f = Yx("section", {
    ...h,
    "aria-label": a.label,
    "data-component": "task-board-column",
    "data-drop-target": p,
    "data-task-status": a.id,
    ref: d,
    style: o,
    children: n
  }), e[5] = n, e[6] = d, e[7] = o, e[8] = a.id, e[9] = a.label, e[10] = h, e[11] = p, e[12] = f) : f = e[12], f;
}
function kQw(t) {
  const e = Len(34),
    {
      collapsed: n,
      onToggleCollapsed: i,
      status: r,
      tasks: s
    } = t,
    o = n === void 0 ? !1 : n,
    {
      dragScope: a,
      editing: l
    } = G8v(),
    c = ure(),
    {
      handleListeners: u,
      isDragging: d,
      setNodeRef: h,
      style: p
    } = B8v(r),
    f = i !== void 0 && o,
    g = c === "dark" && Qye.columnDark,
    _ = f && Qye.columnFolded,
    b = d && slc,
    y = d && c !== "dark" && Qye.columnLifted;
  let S;
  if (e[0] !== a || e[1] !== l?.changeIcon || e[2] !== f || e[3] !== i || e[4] !== u || e[5] !== p || e[6] !== h || e[7] !== r || e[8] !== s || e[9] !== g || e[10] !== _ || e[11] !== b || e[12] !== y) {
    const k = [Qye.column, g, _, b, y];
    let w;
    e[14] !== r.label ? (w = Yx("span", {
      className: "glass-k50ysn glass-1wd3ewq",
      children: r.label
    }), e[14] = r.label, e[15] = w) : w = e[15];
    let T;
    e[16] !== s.length ? (T = Yx("span", {
      className: "glass-4b2ntj glass-ss6m8b",
      children: s.length
    }), e[16] = s.length, e[17] = T) : T = e[17];
    let I;
    e[18] !== w || e[19] !== T ? (I = fEe(xBi, {
      children: [w, T]
    }), e[18] = w, e[19] = T, e[20] = I) : I = e[20];
    const A = I;
    let P;
    e[21] !== l?.changeIcon || e[22] !== f || e[23] !== A || e[24] !== i || e[25] !== u || e[26] !== r ? (P = i === void 0 ? fEe("header", {
      className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-ehausa glass-13ly8rp glass-10cfkro glass-1xlntvz glass-193t4r6",
      ...u,
      "data-component": "task-board-column-header",
      children: [Yx("span", {
        className: "glass-3nfvp2 glass-q08q9o glass-1b6ohxb glass-2lah0s glass-6s0dn4 glass-l56j7k",
        children: Yx(A8v, {
          changeIcon: l?.changeIcon,
          status: r,
          children: Yx(Nen, {
            status: r
          })
        })
      }), A]
    }) : fEe("button", {
      className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-ehausa glass-13ly8rp glass-10cfkro glass-1xlntvz glass-193t4r6 glass-h8yej3 glass-c342km glass-1pkpdue glass-jbqb8w glass-1heor9g glass-jb2p0i glass-1qlqyl8 glass-15bjb6t glass-1yc453h glass-uxw1ft glass-1ypdohk",
      ...u,
      "aria-expanded": !f,
      "data-component": "task-board-column-header",
      onClick: i,
      type: "button",
      children: [Yx("span", {
        className: "glass-3nfvp2 glass-2lah0s glass-f5od04 glass-4b2ntj",
        children: Yx($t, {
          "aria-hidden": !0,
          name: f ? "chevron-right-small" : "chevron-down-small",
          size: "base"
        })
      }), Yx("span", {
        className: "glass-3nfvp2 glass-q08q9o glass-1b6ohxb glass-2lah0s glass-6s0dn4 glass-l56j7k",
        children: Yx(Nen, {
          status: r
        })
      }), A]
    }), e[21] = l?.changeIcon, e[22] = f, e[23] = A, e[24] = i, e[25] = u, e[26] = r, e[27] = P) : P = e[27];
    let M;
    e[28] !== f || e[29] !== s ? (M = f ? null : Yx("ul", {
      className: "glass-78zum5 glass-2lwn1j glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-dt5ytf glass-ehausa glass-e8uvvx glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-493x5y glass-1yxiud8 glass-1xlntvz glass-yab65l glass-1odjw0f",
      role: "list",
      children: s.length === 0 ? Yx("li", {
        className: "glass-13ly8rp glass-1yxiud8 glass-1xlntvz glass-yab65l glass-4b2ntj glass-1wm8ruf glass-1ja60sm",
        children: D("glass.taskViews.board.empty", "No tasks")
      }) : s.map(wQw)
    }), e[28] = f, e[29] = s, e[30] = M) : M = e[30];
    let N;
    e[31] !== P || e[32] !== M ? (N = fEe(xBi, {
      children: [P, M]
    }), e[31] = P, e[32] = M, e[33] = N) : N = e[33];
    const O = N;
    S = a === void 0 ? Yx("section", {
      ...Ma(k),
      "aria-label": r.label,
      "data-component": "task-board-column",
      "data-task-status": r.id,
      ref: h,
      style: p,
      children: O
    }) : Yx(SQw, {
      columnStyle: k,
      scope: a,
      sectionRef: h,
      sectionStyle: p,
      status: r,
      children: O
    }), e[0] = a, e[1] = l?.changeIcon, e[2] = f, e[3] = i, e[4] = u, e[5] = p, e[6] = h, e[7] = r, e[8] = s, e[9] = g, e[10] = _, e[11] = b, e[12] = y, e[13] = S;
  } else S = e[13];
  return S;
}
function wQw(t) {
  return Yx(bQw, {
    task: t
  }, t.key);
}
function CQw() {}
function TQw(t) {
  const e = Len(30),
    {
      attributes: n,
      children: i,
      editing: r,
      onJumpToTask: s,
      order: o,
      slots: a,
      tasks: l
    } = t,
    [c, u] = vQw(),
    d = i8v(),
    h = s === void 0 ? c : d;
  let p;
  e[0] !== s ? (p = s ?? (N => u(O => ({
    taskKey: N,
    count: (O?.count ?? 0) + 1
  }))), e[0] = s, e[1] = p) : p = e[1];
  const f = p,
    g = gQw(),
    _ = r === void 0 ? void 0 : g;
  let b;
  e[2] !== r || e[3] !== a || e[4] !== l ? (b = N => Yx(yQw, {
    editing: r,
    onJumpToTask: CQw,
    parent: alc(l, N),
    slots: a?.(N) ?? ulc,
    task: N
  }), e[2] = r, e[3] = a, e[4] = l, e[5] = b) : b = e[5];
  const y = b;
  let S;
  e[6] !== r || e[7] !== y || e[8] !== g ? (S = r === void 0 ? null : Yx(b8v, {
    changeStatus: r.changeStatus,
    renderPreview: y,
    scope: g
  }), e[6] = r, e[7] = y, e[8] = g, e[9] = S) : S = e[9];
  let k;
  e[10] !== _ || e[11] !== r || e[12] !== f || e[13] !== a || e[14] !== l ? (k = {
    dragScope: _,
    editing: r,
    jumpToTask: f,
    slots: a,
    tasks: l
  }, e[10] = _, e[11] = r, e[12] = f, e[13] = a, e[14] = l, e[15] = k) : k = e[15];
  const w = o === void 0 ? void 0 : r?.reorderStatus,
    T = o ?? Y8v;
  let I;
  e[16] !== i || e[17] !== w || e[18] !== T ? (I = Yx(F8v, {
    axis: "horizontal",
    reorderStatus: w,
    statuses: T,
    children: i
  }), e[16] = i, e[17] = w, e[18] = T, e[19] = I) : I = e[19];
  let A;
  e[20] !== k || e[21] !== I ? (A = Yx("div", {
    className: "glass-78zum5 glass-1qjc9v5 glass-ehausa glass-5yr21d",
    children: Yx(clc.Provider, {
      value: k,
      children: I
    })
  }), e[20] = k, e[21] = I, e[22] = A) : A = e[22];
  let P;
  e[23] !== n || e[24] !== A ? (P = Yx("div", {
    className: "glass-78zum5 glass-h8yej3 glass-euugli glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-2lwn1j glass-9f619 glass-exx8yu glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-w2csxc glass-10wlt62 glass-11wthnw glass-1ja60sm",
    ...n,
    "data-component": "task-board",
    children: A
  }), e[23] = n, e[24] = A, e[25] = P) : P = e[25];
  let M;
  return e[26] !== h || e[27] !== S || e[28] !== P ? (M = fEe(Nac, {
    value: h,
    children: [S, P]
  }), e[26] = h, e[27] = S, e[28] = P, e[29] = M) : M = e[29], M;
}
var z8v,
  V8v,
  K8v,
  Qye,
  clc,
  ulc,
  Y8v,
  ABi,
  X8v = L({
    "task-board.react.js"() {
      "use strict";

      E(), Rt(), nf(), Lt(), X$(), Jac(), tlc(), _Ns(), nlc(), R8v(), D8v(), W8v(), S5n(), z8v = {
        "glass--default-marker": "glass--default-marker",
        $$css: !0
      }, V8v = {
        "glass--default-marker": "glass--default-marker",
        $$css: !0
      }, K8v = {
        "glass--default-marker": "glass--default-marker",
        $$css: !0
      }, Qye = {
        column: {
          k1xSpc: "glass-78zum5",
          kzqmXN: "glass-dzyupr",
          kmuXW: "glass-2lah0s",
          kXwgrk: "glass-dt5ytf",
          kaIpWk: "glass-1pkpdue",
          kWkggS: "glass-1ciwos8",
          kGVxlE: "glass-p55sny",
          $$css: !0
        },
        columnDark: {
          kWkggS: "glass-1ys0zz1",
          $$css: !0
        },
        columnLifted: {
          kWkggS: "glass-1krxdfg",
          kKwaWg: "glass-iqqb04",
          $$css: !0
        },
        columnFolded: {
          kzqmXN: "glass-14atkfc",
          kSGwAc: "glass-qcrz7y",
          $$css: !0
        },
        card: {
          kVAEAm: "glass-1n2onr6",
          k1xSpc: "glass-78zum5",
          kzqmXN: "glass-h8yej3",
          k7Eaqz: "glass-euugli",
          kmuXW: "glass-2lah0s",
          kXwgrk: "glass-dt5ytf",
          kOIVth: "glass-11twubx",
          kB7OPa: "glass-9f619",
          kLKAdn: "glass-13ly8rp",
          kpe85a: "glass-1yxiud8",
          kGO01o: "glass-1xlntvz",
          kE3dHu: "glass-yab65l",
          kaIpWk: "glass-1pkpdue",
          kWkggS: "glass-f1vpex",
          "--project-chip-fill": "glass-1rny437 glass-1hxoxb6",
          kKwaWg: "glass-18o3ruo glass-ivph10",
          kkrTdU: "glass-1ypdohk",
          kGVxlE: "glass-oncvq8",
          kMzoRj: "glass-mkeg23",
          ksu8eU: "glass-1y0btm7",
          kVAM5u: "glass-9r1u3d",
          kZKoxP: "glass-462h5n",
          kSiTet: "glass-1hc1fzr glass-ykynfe",
          k1ekBW: "glass-2f08s0 glass-4wkmsb",
          kIyJzY: "glass-g3p6pi",
          kAMwcw: "glass-qh6bsh",
          $$css: !0
        },
        cardGhost: {
          kSiTet: "glass-ti2d7y",
          $$css: !0
        },
        cardCollapsed: {
          kZKoxP: "glass-qtp20y",
          kLKAdn: "glass-exx8yu",
          kGO01o: "glass-18d9i69",
          kEafiO: "glass-972fbf",
          kt9PQ7: "glass-1qhh985",
          k1K539: "glass-1vajfil",
          kVQacm: "glass-b3r6kr",
          kSiTet: "glass-g01cxk",
          $$css: !0
        },
        cardDark: {
          kWkggS: "glass-1c7rcb5",
          "--project-chip-fill": "glass-11e1t3c glass-yln5xz",
          kVAM5u: "glass-16sux1g",
          $$css: !0
        },
        cardAction: {
          kSGwAc: "glass-kh2ocl",
          koQZXg: "glass-8x9d4c",
          kSiTet: "glass-g01cxk glass-1l97zwl",
          k96MEf: "glass-zn21m0",
          kLBHJ3: "glass-1ym40hr",
          k5Ofw7: "glass-195nrcq",
          k75S9Q: "glass-1cqq7vx",
          $$css: !0
        },
        cardEndCell: {
          kJuA4N: "glass-175mniq",
          $$css: !0
        },
        cardIdText: {
          khDVqt: "glass-uxw1ft",
          $$css: !0
        },
        cardProgress: {
          k1xSpc: "glass-78zum5",
          kmuXW: "glass-2lah0s",
          $$css: !0
        }
      }, clc = mQw(void 0), ulc = {}, Y8v = [], ABi = Object.assign(TQw, {
        Column: kQw
      });
    }
  });
import { c as k5n } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as Q8v, useContext as Z8v, useId as J8v, useRef as EQw, useState as RBi, createElement as IQw } from "./react-runtime/react/esm-index-production.js";
import { jsx as SI, jsxs as Cdt, Fragment as eUv } from "./react-runtime/react/esm-jsx-runtime-production.js";