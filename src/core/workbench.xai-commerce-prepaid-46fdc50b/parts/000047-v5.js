function v5(e, t, r) {
  switch (e) {
    case "top":
    case "bottom":
      return r ? t ? H0 : j0 : t ? j0 : H0;
    case "left":
    case "right":
      return t ? S5 : C5;
    default:
      return [];
  }
}
function b5(e, t, r, o) {
  const n = Wn(e);
  let i = v5(Io(e), r === "start", o);
  return n && (i = i.map(c => c + "-" + n), t && (i = i.concat(i.map(Zd)))), i;
}
function Zm(e) {
  const t = Io(e);
  return y5[t] + e.slice(t.length);
}
function w5(e) {
  var t, r, o, n;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (r = e.right) != null ? r : 0,
    bottom: (o = e.bottom) != null ? o : 0,
    left: (n = e.left) != null ? n : 0
  };
}
function U0(e) {
  return typeof e != "number" ? w5(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function Zc(e) {
  const {
    x: t,
    y: r,
    width: o,
    height: n
  } = e;
  return {
    width: o,
    height: n,
    top: r,
    left: t,
    right: t + o,
    bottom: r + n,
    x: t,
    y: r
  };
}
var Vi,
  $n,
  Qm,
  ei,
  Yn,
  y5,
  j0,
  H0,
  S5,
  C5,
  Bi = N({
    "floating-ui.utils.mjs"() {
      Vi = Math.min, $n = Math.max, Qm = Math.round, ei = Math.floor, Yn = a(e => ({
        x: e,
        y: e
      }), "createCoords"), y5 = {
        left: "right",
        right: "left",
        bottom: "top",
        top: "bottom"
      }, a(B0, "clamp"), a(Ca, "evaluate"), a(Io, "getSide"), a(Wn, "getAlignment"), a(Yd, "getOppositeAxis"), a(Xd, "getAxisLength"), a(To, "getSideAxis"), a(qd, "getAlignmentAxis"), a(x5, "getAlignmentSides"), a(g5, "getExpandedPlacements"), a(Zd, "getOppositeAlignmentPlacement"), j0 = ["left", "right"], H0 = ["right", "left"], S5 = ["top", "bottom"], C5 = ["bottom", "top"], a(v5, "getSideList"), a(b5, "getOppositeAxisPlacements"), a(Zm, "getOppositePlacement"), a(w5, "expandPaddingObject"), a(U0, "getPaddingObject"), a(Zc, "rectToClientRect");
    }
  });
function Jm(e, t, r) {
  return Math.floor(e / t) !== r;
}
function Qc(e, t) {
  return t < 0 || t >= e.length;
}
function Qd(e, t) {
  return qr(e.current, {
    disabledIndices: t
  });
}
function z0(e, t) {
  return qr(e.current, {
    decrement: !0,
    startingIndex: e.current.length,
    disabledIndices: t
  });
}
function qr(e, {
  startingIndex: t = -1,
  decrement: r = !1,
  disabledIndices: o,
  amount: n = 1
} = {}) {
  let i = t;
  do i += r ? -n : n; while (i >= 0 && i <= e.length - 1 && el(e, i, o));
  return i;
}
function E5(e, {
  event: t,
  orientation: r,
  loopFocus: o,
  onLoop: n,
  rtl: i,
  cols: c,
  disabledIndices: s,
  minIndex: m,
  maxIndex: l,
  prevIndex: u,
  stopEvent: d = !1
}) {
  let p = u,
    h;
  if (t.key === zd ? h = "up" : t.key === Hm && (h = "down"), h) {
    const f = [],
      g = [];
    let x = !1,
      v = 0;
    {
      let T = null,
        k = -1;
      e.forEach((A, M) => {
        if (A == null) return;
        v += 1;
        const R = A.closest('[role="row"]');
        R && (x = !0), (R !== T || k === -1) && (T = R, k += 1, f[k] = []), f[k].push(M), g[M] = k;
      });
    }
    let w = !1,
      y = 0;
    if (x) for (const T of f) {
      const k = T.length;
      k > y && (y = k), k !== c && (w = !0);
    }
    const b = w && v < e.length,
      C = y || c,
      I = a(T => {
        if (!w || u === -1) return;
        const k = g[u];
        if (k == null) return;
        const A = f[k].indexOf(u),
          M = T === "up" ? -1 : 1;
        for (let R = k + M, _ = 0; _ < f.length; _ += 1, R += M) {
          if (R < 0 || R >= f.length) {
            if (!o || b) return;
            if (R = R < 0 ? f.length - 1 : 0, n) {
              const G = Math.min(A, f[R].length - 1),
                j = f[R][G] ?? f[R][0],
                L = n(t, u, j);
              R = g[L] ?? R;
            }
          }
          const B = f[R];
          for (let G = Math.min(A, B.length - 1); G >= 0; G -= 1) {
            const j = B[G];
            if (!el(e, j, s)) return j;
          }
        }
      }, "navigateVertically"),
      E = a(T => {
        if (!b || u === -1) return;
        const k = u % C,
          A = T === "up" ? -C : C,
          M = l - l % C,
          R = ei(l / C) + 1;
        for (let _ = u - k + A, B = 0; B < R; B += 1, _ += A) {
          if (_ < 0 || _ > l) {
            if (!o) return;
            _ = _ < 0 ? M : 0;
          }
          const G = Math.min(_ + C - 1, l);
          for (let j = Math.min(_ + k, G); j >= _; j -= 1) if (!el(e, j, s)) return j;
        }
      }, "navigateVerticallyWithInferredRows");
    d && Jt(t);
    const S = I(h) ?? E(h);
    if (S !== void 0) p = S;else if (u === -1) p = h === "up" ? l : m;else if (p = qr(e, {
      startingIndex: u,
      amount: C,
      decrement: h === "up",
      disabledIndices: s
    }), o) {
      if (h === "up" && (u - C < m || p < 0)) {
        const T = u % C,
          k = l % C,
          A = l - (k - T);
        k === T ? p = l : p = k > T ? A : A - C, n && (p = n(t, u, p));
      }
      h === "down" && u + C > l && (p = qr(e, {
        startingIndex: u % C - C,
        amount: C,
        disabledIndices: s
      }), n && (p = n(t, u, p)));
    }
    Qc(e, p) && (p = u);
  }
  if (r === "both") {
    const f = ei(u / c);
    t.key === (i ? Qa : Ja) && (d && Jt(t), u % c !== c - 1 ? (p = qr(e, {
      startingIndex: u,
      disabledIndices: s
    }), o && Jm(p, c, f) && (p = qr(e, {
      startingIndex: u - u % c - 1,
      disabledIndices: s
    }), n && (p = n(t, u, p)))) : o && (p = qr(e, {
      startingIndex: u - u % c - 1,
      disabledIndices: s
    }), n && (p = n(t, u, p))), Jm(p, c, f) && (p = u)), t.key === (i ? Ja : Qa) && (d && Jt(t), u % c !== 0 ? (p = qr(e, {
      startingIndex: u,
      decrement: !0,
      disabledIndices: s
    }), o && Jm(p, c, f) && (p = qr(e, {
      startingIndex: u + (c - u % c),
      decrement: !0,
      disabledIndices: s
    }), n && (p = n(t, u, p)))) : o && (p = qr(e, {
      startingIndex: u + (c - u % c),
      decrement: !0,
      disabledIndices: s
    }), n && (p = n(t, u, p))), Jm(p, c, f) && (p = u));
    const g = ei(l / c) === f;
    Qc(e, p) && (o && g ? (p = t.key === (i ? Ja : Qa) ? l : qr(e, {
      startingIndex: u - u % c - 1,
      disabledIndices: s
    }), n && (p = n(t, u, p))) : p = u);
  }
  return p;
}
function el(e, t, r) {
  if (typeof r == "function" ? r(t) : r?.includes(t) ?? !1) return !0;
  const n = e[t];
  return n ? !tl(n) || n.matches(":disabled") ? !0 : !r && (n.hasAttribute("disabled") || n.getAttribute("aria-disabled") === "true") : !1;
}
function k5(e) {
  return e.visibility === "hidden" || e.visibility === "collapse";
}
function tl(e, t = e ? co(e) : null) {
  return !e || !e.isConnected || !t || k5(t) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility() : t.display !== "none" && t.display !== "contents";
}
var Jc = N({
  "composite.mjs"() {
    Bi(), dr(), Za(), Gd(), a(Jm, "isDifferentGridRow"), a(Qc, "isIndexOutOfListBounds"), a(Qd, "getMinListIndex"), a(z0, "getMaxListIndex"), a(qr, "findNonDisabledListIndex"), a(E5, "getGridNavigatedIndex"), a(el, "isListIndexDisabled"), a(k5, "isHiddenByStyles"), a(tl, "isElementVisible");
  }
});
function I5(e) {
  const t = e.assignedSlot;
  if (t) return t;
  if (e.parentElement) return e.parentElement;
  const r = e.getRootNode();
  return Mi(r) ? r.host : null;
}
function Jd(e) {
  for (const t of Array.from(e.children)) if (Rr(t) === "summary") return t;
  return null;
}
function T5(e, t) {
  const r = Jd(t);
  return !!r && (e === r || tt(r, e));
}
function G0(e) {
  const t = e ? Rr(e) : "";
  return e != null && e.matches(N5) && (t !== "summary" || e.parentElement != null && Rr(e.parentElement) === "details" && Jd(e.parentElement) === e) && (t !== "details" || Jd(e) == null) && (t !== "input" || e.type !== "hidden");
}
function K0(e) {
  if (!G0(e) || !e.isConnected || e.matches(":disabled")) return !1;
  for (let t = e; t; t = I5(t)) {
    const r = t !== e,
      o = Rr(t) === "slot";
    if (t.hasAttribute("inert") || r && Rr(t) === "details" && !t.open && !T5(e, t) || t.hasAttribute("hidden") || !o && !R5(t, r)) return !1;
  }
  return !0;
}
function R5(e, t) {
  const r = co(e);
  return t ? r.display !== "none" : tl(e, r);
}
function W0(e) {
  const t = e.tabIndex;
  if (t < 0) {
    const r = Rr(e);
    if (r === "details" || r === "audio" || r === "video" || Ht(e) && e.isContentEditable) return 0;
  }
  return t;
}
function ep(e) {
  if (Rr(e) !== "input") return null;
  const t = e;
  return t.type === "radio" && t.name !== "" ? t : null;
}
function A5(e, t) {
  const r = ep(e);
  if (!r) return !0;
  const o = t.find(n => {
    const i = ep(n);
    return i?.name === r.name && i.form === r.form && i.checked;
  });
  return o ? o === r : t.find(n => {
    const i = ep(n);
    return i?.name === r.name && i.form === r.form;
  }) === r;
}
function $0(e) {
  if (Ht(e) && Rr(e) === "slot") {
    const t = e.assignedElements({
      flatten: !0
    });
    if (t.length > 0) return t;
  }
  return Ht(e) && e.shadowRoot ? Array.from(e.shadowRoot.children) : Array.from(e.children);
}
function Y0(e, t) {
  $0(e).forEach(r => {
    G0(r) && t.push(r), Y0(r, t);
  });
}
function X0(e, t, r) {
  $0(e).forEach(o => {
    Ht(o) && o.matches(t) && r.push(o), X0(o, t, r);
  });
}
function tp(e) {
  return K0(e) && W0(e) >= 0;
}
function q0(e) {
  const t = [];
  return Y0(e, t), t.filter(K0);
}
function rl(e) {
  const t = q0(e);
  return t.filter(r => W0(r) >= 0 && A5(r, t));
}
function Z0(e, t) {
  const r = rl(e),
    o = r.length;
  if (o === 0) return;
  const n = ko(Dt(e)),
    i = r.indexOf(n),
    c = i === -1 ? t === 1 ? 0 : o - 1 : i + t;
  return r[c];
}
function Q0(e) {
  return Z0(Dt(e).body, 1) || e;
}
function J0(e) {
  return Z0(Dt(e).body, -1) || e;
}
function es(e, t) {
  const r = t || e.currentTarget,
    o = e.relatedTarget;
  return !o || !tt(r, o);
}
function P5(e) {
  rl(e).forEach(r => {
    r.dataset.tabindex = r.getAttribute("tabindex") || "", r.setAttribute("tabindex", "-1");
  });
}
function ev(e) {
  const t = [];
  X0(e, "[data-tabindex]", t), t.forEach(r => {
    const o = r.dataset.tabindex;
    delete r.dataset.tabindex, o ? r.setAttribute("tabindex", o) : r.removeAttribute("tabindex");
  });
}
var N5,
  tv = N({
    "tabbable.mjs"() {
      dr(), so(), ya(), Jc(), N5 = 'a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]', a(I5, "getParentElement"), a(Jd, "getDetailsSummary"), a(T5, "isWithinOpenDetailsSummary"), a(G0, "isFocusableCandidate"), a(K0, "isFocusableElement"), a(R5, "isVisibleInTabbableTree"), a(W0, "getTabIndex"), a(ep, "getNamedRadioInput"), a(A5, "isTabbableRadio"), a($0, "getComposedChildren"), a(Y0, "appendCandidates"), a(X0, "appendMatchingElements"), a(tp, "isTabbable"), a(q0, "focusable"), a(rl, "tabbable"), a(Z0, "getTabbableIn"), a(Q0, "getNextTabbable"), a(J0, "getPreviousTabbable"), a(es, "isOutsideEvent"), a(P5, "disableFocusInside"), a(ev, "enableFocusInside");
    }
  });
function ts(e, t, r = !0) {
  return e.filter(n => n.parentId === t).flatMap(n => [...(!r || n.context?.open ? [n] : []), ...ts(e, n.id, r)]);
}
function rv(e, t) {
  let r = [],
    o = e.find(n => n.id === t)?.parentId;
  for (; o;) {
    const n = e.find(i => i.id === o);
    o = n?.parentId, n && (r = r.concat(n));
  }
  return r;
}
var ov = N({
  "nodes.mjs"() {
    a(ts, "getNodeChildren"), a(rv, "getNodeAncestors");
  }
});
function ol(e) {
  return `data-base-ui-${e}`;
}
var nv = N({
  "createAttribute.mjs"() {
    a(ol, "createAttribute");
  }
});
function nl(e, t = {}) {
  const {
    preventScroll: r = !1,
    sync: o = !1,
    shouldFocus: n
  } = t;
  cancelAnimationFrame(al);
  function i() {
    n && !n() || e?.focus({
      preventScroll: r
    });
  }
  if (a(i, "exec"), o) return i(), At;
  const c = requestAnimationFrame(i);
  return al = c, () => {
    al === c && (cancelAnimationFrame(c), al = 0);
  };
}
var al,
  M5 = N({
    "enqueueFocus.mjs"() {
      yr(), al = 0, a(nl, "enqueueFocus");
    }
  });
function _5(e) {
  return op[e];
}
function av(e) {
  return e ? Mi(e) ? e.host : av(e.parentNode) : null;
}
function O5(e, t, r, o, {
  mark: n = !0
}) {
  let i = null;
  o ? i = "inert" : r && (i = "aria-hidden");
  let c = null,
    s = null;
  const m = sv(t, e),
    l = n ? lv(t, mv(m), new Set(m)) : [],
    u = [],
    d = [];
  if (i) {
    const p = rp[i],
      h = _5(i);
    s = h, c = p;
    const f = sv(t, Array.from(t.querySelectorAll("[aria-live]"))),
      g = m.concat(f);
    lv(t, mv(g), new Set(g)).forEach(v => {
      const w = v.getAttribute(i),
        y = w !== null && w !== "false",
        b = (p.get(v) || 0) + 1;
      p.set(v, b), u.push(v), b === 1 && y && h.add(v), y || v.setAttribute(i, i === "inert" ? "" : "true");
    });
  }
  return n && l.forEach(p => {
    const h = (rs.get(p) || 0) + 1;
    rs.set(p, h), d.push(p), h === 1 && p.setAttribute(cv, "");
  }), np += 1, () => {
    c && u.forEach(p => {
      const f = (c.get(p) || 0) - 1;
      c.set(p, f), f || (!s?.has(p) && i && p.removeAttribute(i), s?.delete(p));
    }), n && d.forEach(p => {
      const h = (rs.get(p) || 0) - 1;
      rs.set(p, h), h || p.removeAttribute(cv);
    }), np -= 1, np || (rp.inert = new WeakMap(), rp["aria-hidden"] = new WeakMap(), op.inert = new WeakSet(), op["aria-hidden"] = new WeakSet(), rs = new WeakMap());
  };
}
function iv(e, t = {}) {
  const {
      ariaHidden: r = !1,
      inert: o = !1,
      mark: n = !0
    } = t,
    i = Dt(e[0]).body;
  return O5(e, i, r, o, {
    mark: n
  });
}
var rp,
  cv,
  op,
  rs,
  np,
  sv,
  mv,
  lv,
  rZ = N({
    "markOthers.mjs"() {
      dr(), so(), rp = {
        inert: new WeakMap(),
        "aria-hidden": new WeakMap()
      }, cv = "data-base-ui-inert", op = {
        inert: new WeakSet(),
        "aria-hidden": new WeakSet()
      }, rs = new WeakMap(), np = 0, a(_5, "getUncontrolledElementsSet"), a(av, "unwrapHost"), sv = a((e, t) => t.map(r => {
        if (e.contains(r)) return r;
        const o = av(r);
        return e.contains(o) ? o : null;
      }).filter(r => r != null), "correctElements"), mv = a(e => {
        const t = new Set();
        return e.forEach(r => {
          let o = r;
          for (; o && !t.has(o);) t.add(o), o = o.parentNode;
        }), t;
      }, "buildKeepSet"), lv = a((e, t, r) => {
        const o = [],
          n = a(i => {
            !i || r.has(i) || Array.from(i.children).forEach(c => {
              Rr(c) !== "script" && (t.has(c) ? n(c) : o.push(c));
            });
          }, "walk");
        return n(e), o;
      }, "collectOutsideElements"), a(O5, "applyAttributeToOthers"), a(iv, "markOthers");
    }
  }),
  D5,
  uv,
  L5,
  F5,
  oZ,
  nZ,
  dv,
  V5,
  os = N({
    "constants.mjs"() {
      D5 = {
        style: {
          transition: "none"
        }
      }, uv = "data-base-ui-click-trigger", L5 = "data-base-ui-swipe-ignore", F5 = "data-swipe-ignore", oZ = `[${L5}]`, nZ = `[${F5}]`, dv = {
        fallbackAxisSide: "none"
      }, V5 = {
        clipPath: "inset(50%)",
        position: "fixed",
        top: 0,
        left: 0
      };
    }
  });
function B5(e = {}) {
  const {
      ref: t,
      container: r,
      componentProps: o = Wt,
      elementProps: n
    } = e,
    i = Bm(),
    s = fv()?.portalNode,
    [m, l] = Wr.useState(null),
    [u, d] = Wr.useState(null),
    p = Fe(x => {
      x !== null && d(x);
    }),
    h = Wr.useRef(null);
  Oe(() => {
    if (r === null) {
      h.current && (h.current = null, d(null), l(null));
      return;
    }
    const x = (r && (Pd(r) ? r : r.current)) ?? s ?? document.body;
    if (x == null) {
      h.current && (h.current = null, d(null), l(null));
      return;
    }
    h.current !== x && (h.current = x, d(null), l(x));
  }, [r, s]);
  const f = et("div", o, {
      ref: [t, p],
      props: [{
        id: i,
        [U5]: ""
      }, n]
    }),
    g = m && f ? lk.createPortal(f, m) : null;
  return {
    node: u,
    nodeId: Wr.isValidElement(f) ? f.props.id : void 0,
    subtree: g
  };
}
var pv,
  fv,
  U5,
  ap,
  j5 = N({
    "FloatingPortal.mjs"() {
      "use client";

      dr(), Gm(), F0(), Fd(), bt(), $t(), yr(), h5(), tv(), Xt(), Yt(), nv(), ot(), os(), pv = Wr.createContext(null), fv = a(() => Wr.useContext(pv), "usePortalContext"), U5 = ol("portal"), a(B5, "useFloatingPortalNode"), ap = Wr.forwardRef(a(function (t, r) {
        const {
            render: o,
            className: n,
            style: i,
            children: c,
            container: s,
            portalOwnerRole: m,
            ...l
          } = t,
          {
            node: u,
            nodeId: d,
            subtree: p
          } = B5({
            container: s,
            ref: r,
            componentProps: t,
            elementProps: l
          }),
          h = Wr.useRef(null),
          f = Wr.useRef(null),
          g = Wr.useRef(null),
          x = Wr.useRef(null),
          [v, w] = Wr.useState(null),
          y = Wr.useRef(!1),
          b = v?.modal,
          C = v?.open,
          I = !!v && !v.modal && v.open && !!u;
        Wr.useEffect(() => {
          if (!u || b) return;
          function S(T) {
            u && T.relatedTarget && es(T) && (T.type === "focusin" ? y.current && (ev(u), y.current = !1) : (P5(u), y.current = !0));
          }
          return a(S, "onFocus"), Di(Vt(u, "focusin", S, !0), Vt(u, "focusout", S, !0));
        }, [u, b]), Oe(() => {
          !u || C !== !0 || !y.current || (ev(u), y.current = !1);
        }, [C, u]);
        const E = Wr.useMemo(() => ({
          beforeOutsideRef: h,
          afterOutsideRef: f,
          beforeInsideRef: g,
          afterInsideRef: x,
          portalNode: u,
          setFocusManagerState: w
        }), [u]);
        return uk(Wr.Fragment, {
          children: [p, uk(pv.Provider, {
            value: E,
            children: [I && u && px(qm, {
              "data-type": "outside",
              ref: h,
              onFocus: a(S => {
                if (es(S, u)) g.current?.focus();else {
                  const T = v ? v.domReference : null;
                  J0(T)?.focus();
                }
              }, "onFocus")
            }), I && u && px("span", {
              role: m,
              "aria-owns": d,
              style: V5
            }), u && lk.createPortal(c, u), I && u && px(qm, {
              "data-type": "outside",
              ref: f,
              onFocus: a(S => {
                if (es(S, u)) x.current?.focus();else {
                  const T = v ? v.domReference : null;
                  Q0(T)?.focus(), v?.closeOnFocusOut && v?.onOpenChange(!1, We(Ee.focusOut, S.nativeEvent));
                }
              }, "onFocus")
            })]
          })]
        });
      }, "FloatingPortal"));
    }
  });
function H5() {
  const e = new Map();
  return {
    emit(t, r) {
      e.get(t)?.forEach(o => o(r));
    },
    on(t, r) {
      e.has(t) || e.set(t, new Set()), e.get(t).add(r);
    },
    off(t, r) {
      e.get(t)?.delete(r);
    }
  };
}
var aZ = N({
    "createEventEmitter.mjs"() {
      a(H5, "createEventEmitter");
    }
  }),
  z5,
  G5,
  ip,
  il,
  ns = N({
    "FloatingTree.mjs"() {
      "use client";

      z5 = Nu.createContext(null), G5 = Nu.createContext(null), ip = a(() => Nu.useContext(z5)?.id || null, "useFloatingParentNodeId"), il = a(e => {
        const t = Nu.useContext(G5);
        return e ?? t;
      }, "useFloatingTree");
    }
  });
function Xn(e) {
  return e == null ? e : "current" in e ? e.current : e;
}
var K5 = N({
  "resolveRef.mjs"() {
    a(Xn, "resolveRef");
  }
});
function W5(e, t) {
  const r = Gt(Fr(e));
  return e instanceof r.KeyboardEvent ? "keyboard" : e instanceof r.FocusEvent ? t || "keyboard" : "pointerType" in e ? e.pointerType || "keyboard" : "touches" in e ? "touch" : e instanceof r.MouseEvent ? t || (e.detail === 0 ? "keyboard" : "mouse") : "";
}
function cp() {
  Ea = Ea.filter(e => e.deref()?.isConnected);
}
function hv(e) {
  cp(), e && Rr(e) !== "body" && (Ea.push(new WeakRef(e)), Ea.length > vv && (Ea = Ea.slice(-vv)));
}
function xv() {
  return cp(), Ea[Ea.length - 1]?.deref();
}
function $5(e) {
  return e ? tp(e) ? e : rl(e)[0] || e : null;
}
function gv(e) {
  if (e.hasAttribute("tabindex") && !e.hasAttribute("data-tabindex") || !e.getAttribute("role")?.includes("dialog")) return;
  const r = q0(e).filter(n => {
      const i = n.getAttribute("data-tabindex") || "";
      return tp(n) || n.hasAttribute("data-tabindex") && !i.startsWith("-");
    }),
    o = e.getAttribute("tabindex");
  r.length === 0 ? o !== "0" && (e.setAttribute("tabindex", "0"), e.setAttribute("data-tabindex", "0")) : (o !== "-1" || e.hasAttribute("data-tabindex") && e.getAttribute("data-tabindex") !== "-1") && (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
}
function sp(e) {
  const {
      context: t,
      children: r,
      disabled: o = !1,
      initialFocus: n = !0,
      returnFocus: i = !0,
      restoreFocus: c = !1,
      modal: s = !0,
      closeOnFocusOut: m = !0,
      openInteractionType: l = "",
      nextFocusableElement: u,
      previousFocusableElement: d,
      beforeContentFocusGuardRef: p,
      externalTree: h,
      getInsideElements: f
    } = e,
    g = "rootStore" in t ? t.rootStore : t,
    x = g.useState("open"),
    v = g.useState("domReferenceElement"),
    w = g.useState("floatingElement"),
    {
      events: y,
      dataRef: b
    } = g.context,
    C = Fe(() => b.current.floatingContext?.nodeId),
    I = n === !1,
    E = $d(v) && I,
    S = Vr(n),
    T = Vr(i),
    k = Vr(l),
    A = Vr(x),
    M = il(h),
    R = fv(),
    _ = yo.useRef(!1),
    B = yo.useRef(!1),
    G = yo.useRef(!1),
    j = yo.useRef(null),
    L = yo.useRef(""),
    K = yo.useRef(""),
    V = yo.useRef(null),
    W = yo.useRef(null),
    ee = xa(V, p, R?.beforeInsideRef),
    Z = xa(W, R?.afterInsideRef),
    z = Eo(),
    ne = Eo(),
    pe = Li(),
    me = R != null,
    X = zm(w),
    Le = Fe((Q = X) => Q ? rl(Q) : []),
    we = Fe(() => f?.().filter(Q => Q != null) ?? []);
  yo.useEffect(() => {
    if (o || !s) return;
    function Q(Te) {
      Te.key === "Tab" && tt(X, ko(Dt(X))) && Le().length === 0 && !E && Jt(Te);
    }
    a(Q, "onKeyDown");
    const he = Dt(X);
    return Vt(he, "keydown", Q);
  }, [o, X, s, E, Le]), yo.useEffect(() => {
    if (o || !x) return;
    const Q = Dt(X);
    function he() {
      G.current = !1;
    }
    a(he, "clearPointerDownOutside");
    function Te(ge) {
      const le = Fr(ge),
        re = we(),
        oe = tt(w, le) || tt(v, le) || tt(R?.portalNode, le) || re.some(be => be === le || tt(be, le));
      G.current = !oe, K.current = ge.pointerType || "keyboard", le?.closest(`[${uv}]`) && (B.current = !0, ne.start(0, () => {
        B.current = !1;
      }));
    }
    a(Te, "onPointerDown");
    function Ce() {
      K.current = "keyboard";
    }
    return a(Ce, "onKeyDown"), Di(Vt(Q, "pointerdown", Te, !0), Vt(Q, "pointerup", he, !0), Vt(Q, "pointercancel", he, !0), Vt(Q, "keydown", Ce, !0), he);
  }, [o, w, v, X, x, R, ne, we]), yo.useEffect(() => {
    if (o || !m) return;
    const Q = Dt(X);
    function he() {
      B.current = !0, ne.start(0, () => {
        B.current = !1;
      });
    }
    a(he, "handlePointerDown");
    function Te(re) {
      const oe = Fr(re);
      tp(oe) && (j.current = oe);
    }
    a(Te, "handleFocusIn");
    function Ce(re) {
      const oe = re.relatedTarget,
        be = re.currentTarget,
        Re = Fr(re);
      s && oe == null && Re != null && tt(w, Re) && hv(Re), queueMicrotask(() => {
        const Se = C(),
          ue = g.context.triggerElements,
          Y = we(),
          ce = oe?.hasAttribute(ol("focus-guard")) && [V.current, W.current, R?.beforeInsideRef.current, R?.afterInsideRef.current, R?.beforeOutsideRef.current, R?.afterOutsideRef.current, Xn(d), Xn(u)].includes(oe),
          J = !(tt(v, oe) || tt(w, oe) || tt(oe, w) || tt(R?.portalNode, oe) || Y.some($ => $ === oe || tt($, oe)) || ue.hasMatchingElement($ => tt($, oe)) || ce || M && (ts(M.nodesRef.current, Se).find($ => tt($.context?.elements.floating, oe) || tt($.context?.elements.domReference, oe)) || rv(M.nodesRef.current, Se).find($ => [$.context?.elements.floating, zm($.context?.elements.floating)].includes(oe) || $.context?.elements.domReference === oe)));
        if (be === v && X && gv(X), c && be !== v && !tl(Re) && ko(Q) === Q.body) {
          if (Ht(X) && (X.focus(), c === "popup")) {
            pe.request(() => {
              X.focus();
            });
            return;
          }
          const $ = Le(),
            fe = j.current,
            P = (fe && $.includes(fe) ? fe : null) || $[$.length - 1] || X;
          Ht(P) && P.focus();
        }
        if (b.current.insideReactTree) {
          b.current.insideReactTree = !1;
          return;
        }
        (E || !s) && oe && J && !B.current && (E || oe !== xv()) && (_.current = !0, g.setOpen(!1, We(Ee.focusOut, re)));
      });
    }
    a(Ce, "handleFocusOutside");
    function ge() {
      G.current || (b.current.insideReactTree = !0, z.start(0, () => {
        b.current.insideReactTree = !1;
      }));
    }
    a(ge, "markInsideReactTree");
    const le = Ht(v) ? v : null;
    if (!(!w && !le)) return Di(le && Vt(le, "focusout", Ce), le && Vt(le, "pointerdown", he), w && Vt(w, "focusin", Te), w && Vt(w, "focusout", Ce), w && R && Vt(w, "focusout", ge, !0));
  }, [o, v, w, X, s, M, R, g, m, c, Le, E, C, b, z, ne, pe, u, d, we]), yo.useEffect(() => {
    if (o || !w || !x) return;
    const Q = Array.from(R?.portalNode?.querySelectorAll(`[${ol("portal")}]`) || []),
      Te = (M ? rv(M.nodesRef.current, C()) : []).find(be => $d(be.context?.elements.domReference || null))?.context?.elements.domReference,
      ge = [...[w, ...Q, V.current, W.current, R?.beforeOutsideRef.current, R?.afterOutsideRef.current, ...we()], Te, Xn(d), Xn(u), E ? v : null].filter(be => be != null),
      le = iv(ge, {
        ariaHidden: s || E,
        mark: !1
      }),
      re = [w, ...Q].filter(be => be != null),
      oe = iv(re);
    return () => {
      oe(), le();
    };
  }, [x, o, v, w, s, R, E, M, C, u, d, we]), Oe(() => {
    if (!x || o || !Ht(X)) return;
    L.current = "", K.current = "";
    const Q = Dt(X),
      he = ko(Q);
    queueMicrotask(() => {
      const Te = S.current,
        Ce = typeof Te == "function" ? Te(k.current || "") : Te;
      if (Ce === void 0 || Ce === !1 || tt(X, he)) return;
      let le = null;
      const re = a(() => (le == null && (le = Le(X)), le[0] || X), "getDefaultFocusElement");
      let oe;
      Ce === !0 || Ce === null ? oe = re() : oe = Xn(Ce), oe = oe || re();
      const be = tt(X, ko(Q));
      nl(oe, {
        preventScroll: oe === X,
        shouldFocus() {
          if (!A.current) return !1;
          if (be) return !0;
          const Re = ko(Q);
          return !(Re !== oe && tt(X, Re));
        }
      });
    });
  }, [o, x, X, Le, S, k, A]), Oe(() => {
    if (o || !X) return;
    const Q = Dt(X),
      he = ko(Q),
      Te = k.current == null;
    hv(he);
    function Ce(le) {
      if (le.open || (L.current = W5(le.nativeEvent, K.current)), le.reason === Ee.triggerHover && le.nativeEvent.type === "mouseleave" && (_.current = !0), le.reason === Ee.outsidePress) if (le.nested) _.current = !1;else if (jm(le.nativeEvent) || Ud(le.nativeEvent)) _.current = !1;else {
        let re = !1;
        Dt(X).createElement("div").focus({
          get preventScroll() {
            return re = !0, !1;
          }
        }), re ? _.current = !1 : _.current = !0;
      }
    }
    a(Ce, "onOpenChangeLocal"), y.on("openchange", Ce);
    function ge(le) {
      const re = T.current;
      let oe = typeof re == "function" ? re(le) : re;
      if (oe === void 0 || oe === !1) return null;
      oe === null && (oe = !0);
      const be = v?.isConnected ? v : null,
        Re = he?.isConnected && Rr(he) !== "body" ? he : null;
      let Se = Te ? Re || be : be || Re;
      return Se || (Se = xv() || null), typeof oe == "boolean" ? Se : Xn(oe) || Se || null;
    }
    return a(ge, "getReturnElement"), () => {
      y.off("openchange", Ce);
      const le = ko(Q),
        re = we(),
        oe = tt(w, le) || re.some(ue => ue === le || tt(ue, le)) || M && ts(M.nodesRef.current, C(), !1).some(ue => tt(ue.context?.elements.floating, le)),
        be = T.current,
        Re = L.current,
        Se = ge(Re);
      queueMicrotask(() => {
        const ue = $5(Se),
          Y = typeof be != "boolean";
        if (be && !_.current && Ht(ue) && (!(!Y && ue !== le && le !== Q.body) || oe)) {
          const ce = {
            preventScroll: !0
          };
          Re === "keyboard" && (ce.focusVisible = !0), ue.focus(ce);
        }
        _.current = !1;
      });
    };
  }, [o, w, X, T, k, y, M, v, C, we]), Oe(() => {
    if (!Sr.engine.webkit || x || !w) return;
    const Q = ko(Dt(w));
    !Ht(Q) || !Wd(Q) || tt(w, Q) && Q.blur();
  }, [x, w]), Oe(() => {
    if (!(o || !R)) return R.setFocusManagerState({
      modal: s,
      closeOnFocusOut: m,
      open: x,
      onOpenChange: g.setOpen,
      domReference: v
    }), () => {
      R.setFocusManagerState(null);
    };
  }, [o, R, s, x, g, m, v]), Oe(() => {
    if (!(o || !X)) return gv(X), () => {
      queueMicrotask(cp);
    };
  }, [o, X]);
  const Pe = !o && (s ? !E : !0) && (me || s);
  return kK(yo.Fragment, {
    children: [Pe && dk(qm, {
      "data-type": "inside",
      ref: ee,
      onFocus: a(Q => {
        if (s) {
          const he = Le();
          nl(he[he.length - 1]);
        } else R?.portalNode && (_.current = !1, es(Q, R.portalNode) ? Q0(v)?.focus() : Xn(d ?? R.beforeOutsideRef)?.focus());
      }, "onFocus")
    }), r, Pe && dk(qm, {
      "data-type": "inside",
      ref: Z,
      onFocus: a(Q => {
        s ? nl(Le()[0]) : R?.portalNode && (m && (_.current = !0), es(Q, R.portalNode) ? J0(v)?.focus() : Xn(u ?? R.afterOutsideRef)?.focus());
      }, "onFocus")
    })]
  });
}
var vv,
  Ea,
  iZ = N({
    "FloatingFocusManager.mjs"() {
      "use client";

      dr(), Gm(), F0(), Gc(), qc(), $t(), bt(), wa(), hn(), Fi(), so(), h5(), ya(), Za(), tv(), ov(), Jc(), Xt(), Yt(), nv(), M5(), rZ(), j5(), ns(), os(), K5(), a(W5, "getEventType"), vv = 20, Ea = [], a(cp, "clearDisconnectedPreviouslyFocusedElements"), a(hv, "addPreviouslyFocusedElement"), a(xv, "getPreviouslyFocusedElement"), a($5, "getFirstTabbableElement"), a(gv, "handleTabIndex"), a(sp, "FloatingFocusManager");
    }
  });
function cl(e, t = {}) {
  const {
      enabled: r = !0,
      event: o = "click",
      toggle: n = !0,
      ignoreMouse: i = !1,
      stickIfOpen: c = !0,
      touchOpenDelay: s = 0,
      reason: m = Ee.triggerPress
    } = t,
    l = "rootStore" in e ? e.rootStore : e,
    u = l.context.dataRef,
    d = fx.useRef(void 0),
    p = Li(),
    h = Eo(),
    f = fx.useMemo(() => {
      function g(v, w, y, b) {
        const C = We(m, w, y);
        v && b === "touch" && s > 0 ? h.start(s, () => {
          l.setOpen(!0, C);
        }) : l.setOpen(v, C);
      }
      a(g, "setOpenWithTouchDelay");
      function x(v, w, y) {
        const b = u.current.openEvent,
          C = l.select("domReferenceElement") !== w;
        return v && C || !v || !n ? !0 : b && c ? !y(b.type) : !1;
      }
      return a(x, "getNextOpen"), {
        onPointerDown(v) {
          d.current = jd(v.pointerType, !0) && Ud(v.nativeEvent) ? "virtual" : v.pointerType;
        },
        onMouseDown(v) {
          const w = d.current,
            y = v.nativeEvent,
            b = l.select("open");
          if (v.button !== 0 || o === "click" || jd(w, !0) && i) return;
          const C = x(b, v.currentTarget, S => S === "click" || S === "mousedown"),
            I = Fr(y);
          if (Wd(I)) {
            g(C, y, I, w);
            return;
          }
          const E = v.currentTarget;
          p.request(() => {
            g(C, y, E, w);
          });
        },
        onClick(v) {
          if (o === "mousedown-only") return;
          const w = d.current;
          if (o === "mousedown" && w) {
            d.current = void 0;
            return;
          }
          if (jd(w, !0) && i) return;
          const y = l.select("open"),
            b = x(y, v.currentTarget, C => C === "click" || C === "mousedown" || C === "keydown" || C === "keyup");
          g(b, v.nativeEvent, v.currentTarget, w);
        },
        onKeyDown() {
          d.current = void 0;
        }
      };
    }, [u, o, i, m, l, c, n, p, h, s]);
  return fx.useMemo(() => r ? {
    reference: f
  } : Wt, [r, f]);
}
var cZ = N({
  "useClick.mjs"() {
    "use client";

    Fi(), wa(), yr(), ya(), Za(), Xt(), Yt(), a(cl, "useClick");
  }
});
function Y5() {
  return !1;
}
function X5(e) {
  return {
    escapeKey: typeof e == "boolean" ? e : e?.escapeKey ?? !1,
    outsidePress: typeof e == "boolean" ? e : e?.outsidePress ?? !0
  };
}