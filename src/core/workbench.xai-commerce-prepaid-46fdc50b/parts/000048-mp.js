function mp(e, t = {}) {
  const {
      enabled: r = !0,
      escapeKey: o = !0,
      outsidePress: n = !0,
      outsidePressEvent: i = "sloppy",
      referencePress: c = Y5,
      bubbles: s,
      externalTree: m
    } = t,
    l = "rootStore" in e ? e.rootStore : e,
    u = l.useState("open"),
    d = l.useState("floatingElement"),
    {
      dataRef: p,
      events: h
    } = l.context,
    f = il(m),
    g = Fe(typeof n == "function" ? n : () => !1),
    x = typeof n == "function" ? g : n,
    v = x !== !1,
    w = Fe(() => i),
    {
      escapeKey: y,
      outsidePress: b
    } = X5(s),
    C = Lo.useRef(!1),
    I = Lo.useRef(!1),
    E = Lo.useRef(!1),
    S = Lo.useRef(!1),
    T = Lo.useRef(!1),
    k = Lo.useRef(""),
    A = Lo.useRef(null),
    M = Eo(),
    R = Eo(),
    _ = Fe(() => {
      R.clear(), p.current.insideReactTree = !1;
    }),
    B = Fe(z => {
      const ne = p.current.floatingContext?.nodeId;
      return (f ? ts(f.nodesRef.current, ne) : []).some(me => me.context?.open && !me.context.dataRef.current[z]);
    }),
    G = Fe(z => Kd(z, l.select("floatingElement")) || Kd(z, l.select("domReferenceElement"))),
    j = Fe(z => {
      c() && l.setOpen(!1, We(Ee.triggerPress, z.nativeEvent));
    }),
    L = Fe(z => {
      if (!u || !r || !o || z.key !== "Escape" || T.current || !y && B("__escapeKeyBubbles")) return;
      const ne = m5(z) ? z.nativeEvent : z,
        pe = We(Ee.escapeKey, ne);
      l.setOpen(!1, pe), pe.isCanceled || z.preventDefault(), !y && !pe.isPropagationAllowed && z.stopPropagation();
    }),
    K = Fe(() => {
      p.current.insideReactTree = !0, R.start(0, _);
    }),
    V = Fe(z => {
      if (!u || !r || z.button !== 0) return;
      const ne = Fr(z.nativeEvent);
      tt(l.select("floatingElement"), ne) && (C.current || (C.current = !0, I.current = !1));
    }),
    W = Fe(z => {
      !u || !r || (z.defaultPrevented || z.nativeEvent.defaultPrevented) && C.current && (I.current = !0);
    });
  Lo.useEffect(() => {
    function z(ne) {
      ne.open || (S.current = !1);
    }
    return a(z, "handleOpenChange"), h.on("openchange", z), () => {
      h.off("openchange", z);
    };
  }, [h]), Lo.useEffect(() => {
    if (!u || !r) return u || (S.current = !1), _;
    p.current.__escapeKeyBubbles = y, p.current.__outsidePressBubbles = b;
    const z = new Xc(),
      ne = new Xc(),
      pe = Dt(d);
    function me() {
      z.clear(), T.current = !0;
    }
    a(me, "handleCompositionStart");
    function X() {
      z.start(Sr.engine.webkit ? 5 : 0, () => {
        T.current = !1;
      });
    }
    a(X, "handleCompositionEnd");
    function Le() {
      E.current = !0, ne.start(0, () => {
        E.current = !1;
      });
    }
    a(Le, "suppressImmediateOutsideClickAfterPreventedStart");
    function we() {
      C.current = !1, I.current = !1;
    }
    a(we, "resetPressStartState");
    function Pe() {
      const J = k.current,
        $ = J === "pen" || !J ? "mouse" : J,
        fe = w(),
        P = typeof fe == "function" ? fe() : fe;
      return typeof P == "string" ? P : P[$];
    }
    a(Pe, "getOutsidePressEvent");
    function Q(J) {
      const $ = Pe();
      return $ === "intentional" && J.type !== "click" || $ === "sloppy" && J.type === "click";
    }
    a(Q, "shouldIgnoreEvent");
    function he(J) {
      const $ = p.current.floatingContext?.nodeId,
        fe = f && ts(f.nodesRef.current, $).some(P => Kd(J, P.context?.elements.floating));
      return G(J) || fe;
    }
    a(he, "isEventWithinFloatingTree");
    function Te(J) {
      if (Q(J)) {
        J.type !== "click" && !G(J) && (ne.clear(), E.current = !1), _();
        return;
      }
      if (p.current.insideReactTree) {
        _();
        return;
      }
      const $ = Fr(J),
        fe = `[${ol("inert")}]`,
        P = tr($) ? $.getRootNode() : null,
        O = Array.from((Mi(P) ? P : Dt(l.select("floatingElement"))).querySelectorAll(fe)),
        H = l.context.triggerElements;
      if ($ && (H.hasElement($) || H.hasMatchingElement(F => tt(F, $)))) return;
      let te = tr($) ? $ : null;
      for (; te && !va(te);) {
        const F = ba(te);
        if (va(F) || !tr(F)) break;
        te = F;
      }
      if (!(O.length && tr($) && !u5($) && !tt($, l.select("floatingElement")) && O.every(F => !tt(te, F)))) {
        if (Ht($) && !("touches" in J)) {
          const F = va($),
            ae = co($),
            ke = /auto|scroll/,
            Ge = F || ke.test(ae.overflowX),
            Ue = F || ke.test(ae.overflowY),
            Ne = Ge && $.clientWidth > 0 && $.scrollWidth > $.clientWidth,
            wt = Ue && $.clientHeight > 0 && $.scrollHeight > $.clientHeight,
            Je = ae.direction === "rtl",
            $e = wt && (Je ? J.offsetX <= $.offsetWidth - $.clientWidth : J.offsetX > $.clientWidth),
            De = Ne && J.offsetY > $.clientHeight;
          if ($e || De) return;
        }
        if (!he(J)) {
          if (Pe() === "intentional") {
            if (J.detail !== 0 && !jm(J) && !S.current) return;
            if (E.current) {
              ne.clear(), E.current = !1;
              return;
            }
          }
          typeof x == "function" && !x(J) || B("__outsidePressBubbles") || (l.setOpen(!1, We(Ee.outsidePress, J)), _());
        }
      }
    }
    a(Te, "closeOnPressOutside");
    function Ce(J) {
      Pe() !== "sloppy" || J.pointerType === "touch" || !l.select("open") || !r || G(J) || Te(J);
    }
    a(Ce, "handlePointerDown");
    function ge(J) {
      if (Pe() !== "sloppy" || !l.select("open") || !r || G(J)) return;
      const $ = J.touches[0];
      $ && (A.current = {
        startTime: Date.now(),
        startX: $.clientX,
        startY: $.clientY,
        dismissOnTouchEnd: !1,
        dismissOnMouseDown: !0
      }, M.start(1e3, () => {
        A.current && (A.current.dismissOnTouchEnd = !1, A.current.dismissOnMouseDown = !1);
      }));
    }
    a(ge, "handleTouchStart");
    function le(J, $) {
      const fe = Fr(J);
      if (!fe) return;
      const P = Vt(fe, J.type, () => {
        $(J), P();
      });
    }
    a(le, "addTargetEventListenerOnce");
    function re(J) {
      k.current = "touch", le(J, ge);
    }
    a(re, "handleTouchStartCapture");
    function oe(J) {
      M.clear(), J.type === "pointerdown" && (J.button === 0 && (S.current = !0), k.current = J.pointerType), !(J.type === "mousedown" && A.current && !A.current.dismissOnMouseDown) && le(J, $ => {
        $.type === "pointerdown" ? Ce($) : Te($);
      });
    }
    a(oe, "closeOnPressOutsideCapture");
    function be(J) {
      if (J.type === "pointercancel" && (S.current = !1), !C.current) return;
      const $ = I.current;
      if (we(), Pe() === "intentional") {
        if (J.type === "pointercancel") {
          $ && Le();
          return;
        }
        if (!he(J)) {
          if ($) {
            Le();
            return;
          }
          typeof x == "function" && !x(J) || (ne.clear(), E.current = !0, _());
        }
      }
    }
    a(be, "handlePressEndCapture");
    function Re(J) {
      if (Pe() !== "sloppy" || !A.current || G(J)) return;
      const $ = J.touches[0];
      if (!$) return;
      const fe = Math.abs($.clientX - A.current.startX),
        P = Math.abs($.clientY - A.current.startY),
        O = Math.sqrt(fe * fe + P * P);
      O > 5 && (A.current.dismissOnTouchEnd = !0), O > 10 && (Te(J), M.clear(), A.current = null);
    }
    a(Re, "handleTouchMove");
    function Se(J) {
      le(J, Re);
    }
    a(Se, "handleTouchMoveCapture");
    function ue(J) {
      Pe() !== "sloppy" || !A.current || G(J) || (A.current.dismissOnTouchEnd && Te(J), M.clear(), A.current = null);
    }
    a(ue, "handleTouchEnd");
    function Y(J) {
      le(J, ue);
    }
    a(Y, "handleTouchEndCapture");
    const ce = Di(o && Di(Vt(pe, "keydown", L), Vt(pe, "compositionstart", me), Vt(pe, "compositionend", X)), v && Di(Vt(pe, "click", oe, !0), Vt(pe, "pointerdown", oe, !0), Vt(pe, "pointerup", be, !0), Vt(pe, "pointercancel", be, !0), Vt(pe, "mousedown", oe, !0), Vt(pe, "mouseup", be, !0), Vt(pe, "touchstart", re, {
      capture: !0,
      passive: !0
    }), Vt(pe, "touchmove", Se, {
      capture: !0,
      passive: !0
    }), Vt(pe, "touchend", Y, {
      capture: !0,
      passive: !0
    })));
    return () => {
      ce(), z.clear(), ne.clear(), we(), E.current = !1, _();
    };
  }, [p, d, o, v, x, u, r, y, b, L, _, w, B, G, f, l, M]);
  const ee = Lo.useMemo(() => ({
      onKeyDown: L,
      onPointerDown: j,
      onClick: j
    }), [L, j]),
    Z = Lo.useMemo(() => ({
      onKeyDown: L,
      onPointerDown: W,
      onMouseDown: W,
      onClickCapture: K,
      onMouseDownCapture(z) {
        K(), V(z);
      },
      onPointerDownCapture(z) {
        K(), V(z);
      },
      onMouseUpCapture: K,
      onTouchEndCapture: K,
      onTouchMoveCapture: K
    }), [L, K, V, W]);
  return Lo.useMemo(() => r ? {
    reference: ee,
    floating: Z,
    trigger: ee
  } : {}, [r, ee, Z]);
}
var sZ = N({
  "useDismiss.mjs"() {
    "use client";

    Gm(), F0(), so(), $t(), wa(), dr(), hn(), ns(), Xt(), Yt(), nv(), ya(), Za(), ov(), a(Y5, "alwaysFalse"), a(X5, "normalizeProp"), a(mp, "useDismiss");
  }
});
function bv(e, t, r) {
  let {
    reference: o,
    floating: n
  } = e;
  const i = To(t),
    c = qd(t),
    s = Xd(c),
    m = Io(t),
    l = i === "y",
    u = o.x + o.width / 2 - n.width / 2,
    d = o.y + o.height / 2 - n.height / 2,
    p = o[s] / 2 - n[s] / 2;
  let h;
  switch (m) {
    case "top":
      h = {
        x: u,
        y: o.y - n.height
      };
      break;
    case "bottom":
      h = {
        x: u,
        y: o.y + o.height
      };
      break;
    case "right":
      h = {
        x: o.x + o.width,
        y: d
      };
      break;
    case "left":
      h = {
        x: o.x - n.width,
        y: d
      };
      break;
    default:
      h = {
        x: o.x,
        y: o.y
      };
  }
  const f = Wn(t);
  return f && (h[c] += p * (f === "end" ? 1 : -1) * (r && l ? -1 : 1)), h;
}
async function q5(e, t) {
  var r;
  t === void 0 && (t = {});
  const {
      x: o,
      y: n,
      platform: i,
      rects: c,
      elements: s,
      strategy: m
    } = e,
    {
      boundary: l = "clippingAncestors",
      rootBoundary: u = "viewport",
      elementContext: d = "floating",
      altBoundary: p = !1,
      padding: h = 0
    } = Ca(t, e),
    f = U0(h),
    x = s[p ? d === "floating" ? "reference" : "floating" : d],
    v = Zc(await i.getClippingRect({
      element: (r = await (i.isElement == null ? void 0 : i.isElement(x))) == null || r ? x : x.contextElement || (await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(s.floating))),
      boundary: l,
      rootBoundary: u,
      strategy: m
    })),
    w = d === "floating" ? {
      x: o,
      y: n,
      width: c.floating.width,
      height: c.floating.height
    } : c.reference,
    y = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(s.floating)),
    b = (await (i.isElement == null ? void 0 : i.isElement(y))) && (await (i.getScale == null ? void 0 : i.getScale(y))) || {
      x: 1,
      y: 1
    },
    C = Zc(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
      elements: s,
      rect: w,
      offsetParent: y,
      strategy: m
    }) : w);
  return {
    top: (v.top - C.top + f.top) / b.y,
    bottom: (C.bottom - v.bottom + f.bottom) / b.y,
    left: (v.left - C.left + f.left) / b.x,
    right: (C.right - v.right + f.right) / b.x
  };
}
async function Z5(e, t) {
  const {
      placement: r,
      platform: o,
      elements: n
    } = e,
    i = await (o.isRTL == null ? void 0 : o.isRTL(n.floating)),
    c = Io(r),
    s = Wn(r),
    m = To(r) === "y",
    l = wv.has(c) ? -1 : 1,
    u = i && m ? -1 : 1,
    d = Ca(t, e);
  let {
    mainAxis: p,
    crossAxis: h,
    alignmentAxis: f
  } = typeof d == "number" ? {
    mainAxis: d,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: d.mainAxis || 0,
    crossAxis: d.crossAxis || 0,
    alignmentAxis: d.alignmentAxis
  };
  return s && typeof f == "number" && (h = s === "end" ? f * -1 : f), m ? {
    x: h * u,
    y: p * l
  } : {
    x: p * l,
    y: h * u
  };
}
var Q5,
  J5,
  eM,
  wv,
  tM,
  rM,
  oM,
  nM,
  mZ = N({
    "floating-ui.core.mjs"() {
      Bi(), Bi(), a(bv, "computeCoordsFromPlacement"), a(q5, "detectOverflow"), Q5 = 50, J5 = a(async (e, t, r) => {
        const {
            placement: o = "bottom",
            strategy: n = "absolute",
            middleware: i = [],
            platform: c
          } = r,
          s = c.detectOverflow ? c : {
            ...c,
            detectOverflow: q5
          },
          m = await (c.isRTL == null ? void 0 : c.isRTL(t));
        let l = await c.getElementRects({
            reference: e,
            floating: t,
            strategy: n
          }),
          {
            x: u,
            y: d
          } = bv(l, o, m),
          p = o,
          h = 0;
        const f = {};
        for (let g = 0; g < i.length; g++) {
          const x = i[g];
          if (!x) continue;
          const {
              name: v,
              fn: w
            } = x,
            {
              x: y,
              y: b,
              data: C,
              reset: I
            } = await w({
              x: u,
              y: d,
              initialPlacement: o,
              placement: p,
              strategy: n,
              middlewareData: f,
              rects: l,
              platform: s,
              elements: {
                reference: e,
                floating: t
              }
            });
          u = y ?? u, d = b ?? d, f[v] = {
            ...f[v],
            ...C
          }, I && h < Q5 && (h++, typeof I == "object" && (I.placement && (p = I.placement), I.rects && (l = I.rects === !0 ? await c.getElementRects({
            reference: e,
            floating: t,
            strategy: n
          }) : I.rects), {
            x: u,
            y: d
          } = bv(l, p, m)), g = -1);
        }
        return {
          x: u,
          y: d,
          placement: p,
          strategy: n,
          middlewareData: f
        };
      }, "computePosition"), eM = a(function (e) {
        return e === void 0 && (e = {}), {
          name: "flip",
          options: e,
          async fn(t) {
            var r, o;
            const {
                placement: n,
                middlewareData: i,
                rects: c,
                initialPlacement: s,
                platform: m,
                elements: l
              } = t,
              {
                mainAxis: u = !0,
                crossAxis: d = !0,
                fallbackPlacements: p,
                fallbackStrategy: h = "bestFit",
                fallbackAxisSideDirection: f = "none",
                flipAlignment: g = !0,
                ...x
              } = Ca(e, t);
            if ((r = i.arrow) != null && r.alignmentOffset) return {};
            const v = Io(n),
              w = To(s),
              y = Io(s) === s,
              b = await (m.isRTL == null ? void 0 : m.isRTL(l.floating)),
              C = p || (y || !g ? [Zm(s)] : g5(s)),
              I = f !== "none";
            !p && I && C.push(...b5(s, g, f, b));
            const E = [s, ...C],
              S = await m.detectOverflow(t, x),
              T = [];
            let k = ((o = i.flip) == null ? void 0 : o.overflows) || [];
            if (u && T.push(S[v]), d) {
              const _ = x5(n, c, b);
              T.push(S[_[0]], S[_[1]]);
            }
            if (k = [...k, {
              placement: n,
              overflows: T
            }], !T.every(_ => _ <= 0)) {
              var A, M;
              const _ = (((A = i.flip) == null ? void 0 : A.index) || 0) + 1,
                B = E[_];
              if (B && (!(d === "alignment" ? w !== To(B) : !1) || k.every(L => To(L.placement) === w ? L.overflows[0] > 0 : !0))) return {
                data: {
                  index: _,
                  overflows: k
                },
                reset: {
                  placement: B
                }
              };
              let G = (M = k.filter(j => j.overflows[0] <= 0).sort((j, L) => j.overflows[1] - L.overflows[1])[0]) == null ? void 0 : M.placement;
              if (!G) switch (h) {
                case "bestFit":
                  {
                    var R;
                    const j = (R = k.filter(L => {
                      if (I) {
                        const K = To(L.placement);
                        return K === w || K === "y";
                      }
                      return !0;
                    }).map(L => [L.placement, L.overflows.filter(K => K > 0).reduce((K, V) => K + V, 0)]).sort((L, K) => L[1] - K[1])[0]) == null ? void 0 : R[0];
                    j && (G = j);
                    break;
                  }
                case "initialPlacement":
                  G = s;
                  break;
              }
              if (n !== G) return {
                reset: {
                  placement: G
                }
              };
            }
            return {};
          }
        };
      }, "flip"), wv = new Set(["left", "top"]), a(Z5, "convertValueToCoords"), tM = a(function (e) {
        return e === void 0 && (e = 0), {
          name: "offset",
          options: e,
          async fn(t) {
            var r, o;
            const {
                x: n,
                y: i,
                placement: c,
                middlewareData: s
              } = t,
              m = await Z5(t, e);
            return c === ((r = s.offset) == null ? void 0 : r.placement) && (o = s.arrow) != null && o.alignmentOffset ? {} : {
              x: n + m.x,
              y: i + m.y,
              data: {
                ...m,
                placement: c
              }
            };
          }
        };
      }, "offset"), rM = a(function (e) {
        return e === void 0 && (e = {}), {
          name: "shift",
          options: e,
          async fn(t) {
            const {
                x: r,
                y: o,
                placement: n,
                platform: i
              } = t,
              {
                mainAxis: c = !0,
                crossAxis: s = !1,
                limiter: m = {
                  fn: a(w => {
                    let {
                      x: y,
                      y: b
                    } = w;
                    return {
                      x: y,
                      y: b
                    };
                  }, "fn")
                },
                ...l
              } = Ca(e, t),
              u = {
                x: r,
                y: o
              },
              d = await i.detectOverflow(t, l),
              p = To(n),
              h = Yd(p);
            let f = u[h],
              g = u[p];
            const x = a((w, y) => B0(y + d[w === "y" ? "top" : "left"], y, y - d[w === "y" ? "bottom" : "right"]), "clampCoord");
            c && (f = x(h, f)), s && (g = x(p, g));
            const v = m.fn({
              ...t,
              [h]: f,
              [p]: g
            });
            return {
              ...v,
              data: {
                x: v.x - r,
                y: v.y - o,
                enabled: {
                  [h]: c,
                  [p]: s
                }
              }
            };
          }
        };
      }, "shift"), oM = a(function (e) {
        return e === void 0 && (e = {}), {
          options: e,
          fn(t) {
            var r, o;
            const {
                x: n,
                y: i,
                placement: c,
                rects: s,
                middlewareData: m
              } = t,
              {
                offset: l = 0,
                mainAxis: u = !0,
                crossAxis: d = !0
              } = Ca(e, t),
              p = {
                x: n,
                y: i
              },
              h = To(c),
              f = Yd(h);
            let g = p[f],
              x = p[h];
            const v = Ca(l, t),
              w = typeof v == "number" ? {
                mainAxis: v,
                crossAxis: 0
              } : {
                mainAxis: (r = v.mainAxis) != null ? r : 0,
                crossAxis: (o = v.crossAxis) != null ? o : 0
              };
            if (u) {
              const C = f === "y" ? "height" : "width",
                I = s.reference[f] - s.floating[C] + w.mainAxis,
                E = s.reference[f] + s.reference[C] - w.mainAxis;
              g < I ? g = I : g > E && (g = E);
            }
            if (d) {
              var y, b;
              const C = f === "y" ? "width" : "height",
                I = wv.has(Io(c)),
                E = s.reference[h] - s.floating[C] + (I && ((y = m.offset) == null ? void 0 : y[h]) || 0) + (I ? 0 : w.crossAxis),
                S = s.reference[h] + s.reference[C] + (I ? 0 : ((b = m.offset) == null ? void 0 : b[h]) || 0) - (I ? w.crossAxis : 0);
              x < E ? x = E : x > S && (x = S);
            }
            return {
              [f]: g,
              [h]: x
            };
          }
        };
      }, "limitShift"), nM = a(function (e) {
        return e === void 0 && (e = {}), {
          name: "size",
          options: e,
          async fn(t) {
            const {
                placement: r,
                rects: o,
                platform: n,
                elements: i
              } = t,
              {
                apply: c = a(() => {}, "apply"),
                ...s
              } = Ca(e, t),
              m = await n.detectOverflow(t, s),
              l = Io(r),
              u = Wn(r),
              d = To(r) === "y",
              {
                width: p,
                height: h
              } = o.floating;
            let f, g;
            l === "top" || l === "bottom" ? (f = l, g = u === ((await (n.isRTL == null ? void 0 : n.isRTL(i.floating))) ? "start" : "end") ? "left" : "right") : (g = l, f = u === "end" ? "top" : "bottom");
            const x = h - m.top - m.bottom,
              v = p - m.left - m.right,
              w = Vi(h - m[f], x),
              y = Vi(p - m[g], v),
              b = t.middlewareData.shift,
              C = !b;
            let I = w,
              E = y;
            b != null && b.enabled.x && (E = v), b != null && b.enabled.y && (I = x), C && !u && (d ? E = p - 2 * $n(m.left, m.right) : I = h - 2 * $n(m.top, m.bottom)), await c({
              ...t,
              availableWidth: E,
              availableHeight: I
            });
            const S = await n.getDimensions(i.floating);
            return p !== S.width || h !== S.height ? {
              reset: {
                rects: !0
              }
            } : {};
          }
        };
      }, "size");
    }
  });
function yv(e) {
  const t = co(e);
  let r = parseFloat(t.width) || 0,
    o = parseFloat(t.height) || 0;
  const n = Ht(e),
    i = n ? e.offsetWidth : r,
    c = n ? e.offsetHeight : o,
    s = Qm(r) !== i || Qm(o) !== c;
  return s && (r = i, o = c), {
    width: r,
    height: o,
    $: s
  };
}
function lp(e) {
  return tr(e) ? e : e.contextElement;
}
function Ui(e) {
  const t = lp(e);
  if (!Ht(t)) return Yn(1);
  const r = t.getBoundingClientRect(),
    {
      width: o,
      height: n,
      $: i
    } = yv(t);
  let c = (i ? Qm(r.width) : r.width) / o,
    s = (i ? Qm(r.height) : r.height) / n;
  return (!c || !Number.isFinite(c)) && (c = 1), (!s || !Number.isFinite(s)) && (s = 1), {
    x: c,
    y: s
  };
}
function Sv(e) {
  const t = Gt(e);
  return !Md() || !t.visualViewport ? gM : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function aM(e, t, r) {
  return t === void 0 && (t = !1), !!r && t && r === Gt(e);
}
function ti(e, t, r, o) {
  t === void 0 && (t = !1), r === void 0 && (r = !1);
  const n = e.getBoundingClientRect(),
    i = lp(e);
  let c = Yn(1);
  t && (o ? tr(o) && (c = Ui(o)) : c = Ui(e));
  const s = aM(i, r, o) ? Sv(i) : Yn(0);
  let m = (n.left + s.x) / c.x,
    l = (n.top + s.y) / c.y,
    u = n.width / c.x,
    d = n.height / c.y;
  if (i && o) {
    const p = Gt(i),
      h = tr(o) ? Gt(o) : o;
    let f = p,
      g = _d(f);
    for (; g && h !== f;) {
      const x = Ui(g),
        v = g.getBoundingClientRect(),
        w = co(g),
        y = v.left + (g.clientLeft + parseFloat(w.paddingLeft)) * x.x,
        b = v.top + (g.clientTop + parseFloat(w.paddingTop)) * x.y;
      m *= x.x, l *= x.y, u *= x.x, d *= x.y, m += y, l += b, f = Gt(g), g = _d(f);
    }
  }
  return Zc({
    width: u,
    height: d,
    x: m,
    y: l
  });
}
function sl(e, t) {
  const r = Fm(e).scrollLeft;
  return t ? t.left + r : ti(Gn(e)).left + r;
}
function Cv(e, t) {
  const r = e.getBoundingClientRect(),
    o = r.left + t.scrollLeft - sl(e, r),
    n = r.top + t.scrollTop;
  return {
    x: o,
    y: n
  };
}
function iM(e) {
  let {
    elements: t,
    rect: r,
    offsetParent: o,
    strategy: n
  } = e;
  const i = n === "fixed",
    c = Gn(o),
    s = t ? Lm(t.floating) : !1;
  if (o === c || s && i) return r;
  let m = {
      scrollLeft: 0,
      scrollTop: 0
    },
    l = Yn(1);
  const u = Yn(0),
    d = Ht(o);
  if ((d || !i) && ((Rr(o) !== "body" || $c(c)) && (m = Fm(o)), d)) {
    const h = ti(o);
    l = Ui(o), u.x = h.x + o.clientLeft, u.y = h.y + o.clientTop;
  }
  const p = c && !d && !i ? Cv(c, m) : Yn(0);
  return {
    width: r.width * l.x,
    height: r.height * l.y,
    x: r.x * l.x - m.scrollLeft * l.x + u.x + p.x,
    y: r.y * l.y - m.scrollTop * l.y + u.y + p.y
  };
}
function cM(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function sM(e) {
  const t = Fm(e),
    r = e.ownerDocument.body,
    o = $n(e.scrollWidth, e.clientWidth, r.scrollWidth, r.clientWidth),
    n = $n(e.scrollHeight, e.clientHeight, r.scrollHeight, r.clientHeight);
  let i = -t.scrollLeft + sl(e);
  const c = -t.scrollTop;
  return co(r).direction === "rtl" && (i += $n(e.clientWidth, r.clientWidth) - o), {
    width: o,
    height: n,
    x: i,
    y: c
  };
}
function mM(e, t, r) {
  r === void 0 && (r = "viewport");
  const o = r === "layoutViewport",
    n = Gt(e),
    i = Gn(e),
    c = n.visualViewport;
  let s = i.clientWidth,
    m = i.clientHeight,
    l = 0,
    u = 0;
  if (c) {
    const p = !Md() || t === "fixed";
    o ? p || (l = -c.offsetLeft, u = -c.offsetTop) : (s = c.width, m = c.height, p && (l = c.offsetLeft, u = c.offsetTop));
  }
  if (sl(i) <= 0) {
    const p = i.ownerDocument,
      h = p.body,
      f = getComputedStyle(h),
      g = p.compatMode === "CSS1Compat" && parseFloat(f.marginLeft) + parseFloat(f.marginRight) || 0,
      x = Math.abs(i.clientWidth - h.clientWidth - g),
      v = getComputedStyle(i).scrollbarGutter === "stable both-edges" ? x / 2 : x;
    v <= vM && (s -= v);
  }
  return {
    width: s,
    height: m,
    x: l,
    y: u
  };
}
function lM(e, t) {
  const r = ti(e, !0, t === "fixed"),
    o = r.top + e.clientTop,
    n = r.left + e.clientLeft,
    i = Ui(e),
    c = e.clientWidth * i.x,
    s = e.clientHeight * i.y,
    m = n * i.x,
    l = o * i.y;
  return {
    width: c,
    height: s,
    x: m,
    y: l
  };
}
function Ev(e, t, r) {
  let o;
  if (t === "viewport" || t === "layoutViewport") o = mM(e, r, t);else if (t === "document") o = sM(Gn(e));else if (tr(t)) o = lM(t, r);else {
    const n = Sv(e);
    o = {
      x: t.x - n.x,
      y: t.y - n.y,
      width: t.width,
      height: t.height
    };
  }
  return Zc(o);
}
function uM(e, t) {
  const r = t.get(e);
  if (r) return r;
  let o = _i(e, [], !1).filter(s => tr(s) && Rr(s) !== "body"),
    n = null;
  const i = co(e).position === "fixed";
  let c = i ? ba(e) : e;
  for (; tr(c) && !va(c);) {
    const s = co(c),
      m = Nd(c),
      l = n ? n.position : i ? "fixed" : "";
    !m && (l === "fixed" || l === "absolute" && s.position === "static") ? o = o.filter(d => d !== c) : n = s, c = ba(c);
  }
  return t.set(e, o), o;
}
function dM(e) {
  let {
    element: t,
    boundary: r,
    rootBoundary: o,
    strategy: n
  } = e;
  const c = [...(r === "clippingAncestors" ? Lm(t) ? [] : uM(t, this._c) : [].concat(r)), o],
    s = Ev(t, c[0], n);
  let m = s.top,
    l = s.right,
    u = s.bottom,
    d = s.left;
  for (let p = 1; p < c.length; p++) {
    const h = Ev(t, c[p], n);
    m = $n(h.top, m), l = Vi(h.right, l), u = Vi(h.bottom, u), d = $n(h.left, d);
  }
  return {
    width: l - d,
    height: u - m,
    x: d,
    y: m
  };
}
function pM(e) {
  const {
    width: t,
    height: r
  } = yv(e);
  return {
    width: t,
    height: r
  };
}
function fM(e, t, r) {
  const o = Ht(t),
    n = Gn(t),
    i = r === "fixed",
    c = ti(e, !0, i, t);
  let s = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const m = Yn(0);
  if ((o || !i) && ((Rr(t) !== "body" || $c(n)) && (s = Fm(t)), o)) {
    const p = ti(t, !0, i, t);
    m.x = p.x + t.clientLeft, m.y = p.y + t.clientTop;
  }
  !o && n && (m.x = sl(n));
  const l = n && !o && !i ? Cv(n, s) : Yn(0),
    u = c.left + s.scrollLeft - m.x - l.x,
    d = c.top + s.scrollTop - m.y - l.y;
  return {
    x: u,
    y: d,
    width: c.width,
    height: c.height
  };
}
function up(e) {
  return co(e).position === "static";
}
function kv(e, t) {
  if (!Ht(e) || co(e).position === "fixed") return null;
  if (t) return t(e);
  let r = e.offsetParent;
  return Gn(e) === r && (r = r.ownerDocument.body), r;
}
function Iv(e, t) {
  const r = Gt(e);
  if (Lm(e)) return r;
  if (!Ht(e)) {
    let n = ba(e);
    for (; n && !va(n);) {
      if (tr(n) && !up(n)) return n;
      n = ba(n);
    }
    return r;
  }
  let o = kv(e, t);
  for (; o && YP(o) && up(o);) o = kv(o, t);
  return o && va(o) && up(o) && !Nd(o) ? r : o || XP(e) || r;
}
function hM(e) {
  return co(e).direction === "rtl";
}
function Tv(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function xM(e, t, r) {
  let o = null,
    n;
  const i = Gn(e);
  function c() {
    var u;
    clearTimeout(n), (u = o) == null || u.disconnect(), o = null;
  }
  a(c, "cleanup");
  function s(u, d) {
    u === void 0 && (u = !1), d === void 0 && (d = 1), c();
    const p = e.getBoundingClientRect(),
      {
        left: h,
        top: f,
        width: g,
        height: x
      } = p;
    if (u || t(), !g || !x) return;
    const v = ei(f),
      w = ei(i.clientWidth - (h + g)),
      y = ei(i.clientHeight - (f + x)),
      b = ei(h),
      I = {
        rootMargin: -v + "px " + -w + "px " + -y + "px " + -b + "px",
        threshold: $n(0, Vi(1, d)) || 1
      };
    let E = !0;
    function S(T) {
      const k = T[0].intersectionRatio;
      if (!Tv(p, e.getBoundingClientRect())) return s();
      if (k !== d) {
        if (!E) return s();
        k ? s(!1, k) : n = setTimeout(() => {
          s(!1, 1e-7);
        }, 1e3);
      }
      E = !1;
    }
    a(S, "handleObserve");
    try {
      o = new IntersectionObserver(S, {
        ...I,
        root: i.ownerDocument
      });
    } catch {
      o = new IntersectionObserver(S, I);
    }
    o.observe(e);
  }
  a(s, "refresh");
  const m = Gt(e),
    l = a(() => s(r), "handleResize");
  return m.addEventListener("resize", l), s(!0), () => {
    m.removeEventListener("resize", l), c();
  };
}
function Rv(e, t, r, o) {
  o === void 0 && (o = {});
  const {
      ancestorScroll: n = !0,
      ancestorResize: i = !0,
      elementResize: c = typeof ResizeObserver == "function",
      layoutShift: s = typeof IntersectionObserver == "function",
      animationFrame: m = !1
    } = o,
    l = lp(e),
    u = n || i ? [...(l ? _i(l) : []), ...(t ? _i(t) : [])] : [];
  u.forEach(v => {
    n && v.addEventListener("scroll", r), i && v.addEventListener("resize", r);
  });
  const d = l && s ? xM(l, r, i) : null;
  let p = -1,
    h = null;
  c && (h = new ResizeObserver(v => {
    let [w] = v;
    w && w.target === l && h && t && (h.unobserve(t), cancelAnimationFrame(p), p = requestAnimationFrame(() => {
      var y;
      (y = h) == null || y.observe(t);
    })), r();
  }), l && !m && h.observe(l), t && h.observe(t));
  let f,
    g = m ? ti(e) : null;
  m && x();
  function x() {
    const v = ti(e);
    g && !Tv(g, v) && r(), g = v, f = requestAnimationFrame(x);
  }
  return a(x, "frameLoop"), r(), () => {
    var v;
    u.forEach(w => {
      n && w.removeEventListener("scroll", r), i && w.removeEventListener("resize", r);
    }), d?.(), (v = h) == null || v.disconnect(), h = null, m && cancelAnimationFrame(f);
  };
}
var gM,
  vM,
  bM,
  Av,
  wM,
  yM,
  SM,
  CM,
  EM,
  kM,
  IM = N({
    "floating-ui.dom.mjs"() {
      mZ(), Bi(), dr(), dr(), a(yv, "getCssDimensions"), a(lp, "unwrapElement"), a(Ui, "getScale"), gM = Yn(0), a(Sv, "getVisualOffsets"), a(aM, "shouldAddVisualOffsets"), a(ti, "getBoundingClientRect"), a(sl, "getWindowScrollBarX"), a(Cv, "getHTMLOffset"), a(iM, "convertOffsetParentRelativeRectToViewportRelativeRect"), a(cM, "getClientRects"), a(sM, "getDocumentRect"), vM = 25, a(mM, "getViewportRect"), a(lM, "getInnerBoundingClientRect"), a(Ev, "getClientRectFromClippingAncestor"), a(uM, "getClippingElementAncestors"), a(dM, "getClippingRect"), a(pM, "getDimensions"), a(fM, "getRectRelativeToOffsetParent"), a(up, "isStaticPositioned"), a(kv, "getTrueOffsetParent"), a(Iv, "getOffsetParent"), bM = a(async function (e) {
        const t = this.getOffsetParent || Iv,
          r = this.getDimensions,
          o = await r(e.floating);
        return {
          reference: fM(e.reference, await t(e.floating), e.strategy),
          floating: {
            x: 0,
            y: 0,
            width: o.width,
            height: o.height
          }
        };
      }, "getElementRects"), a(hM, "isRTL"), Av = {
        convertOffsetParentRelativeRectToViewportRelativeRect: iM,
        getDocumentElement: Gn,
        getClippingRect: dM,
        getOffsetParent: Iv,
        getElementRects: bM,
        getClientRects: cM,
        getDimensions: pM,
        getScale: Ui,
        isElement: tr,
        isRTL: hM
      }, a(Tv, "rectsAreEqual"), a(xM, "observeMove"), a(Rv, "autoUpdate"), wM = tM, yM = rM, SM = eM, CM = nM, EM = oM, kM = a((e, t, r) => {
        const o = new Map(),
          n = r ?? {},
          i = {
            ...Av,
            ...n.platform,
            _c: o
          };
        return J5(e, t, {
          ...n,
          platform: i
        });
      }, "computePosition");
    }
  });
function ml(e, t) {
  if (e === t) return !0;
  if (typeof e != typeof t) return !1;
  if (typeof e == "function" && e.toString() === t.toString()) return !0;
  let r, o, n;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (r = e.length, r !== t.length) return !1;
      for (o = r; o-- !== 0;) if (!ml(e[o], t[o])) return !1;
      return !0;
    }
    if (n = Object.keys(e), r = n.length, r !== Object.keys(t).length) return !1;
    for (o = r; o-- !== 0;) if (!{}.hasOwnProperty.call(t, n[o])) return !1;
    for (o = r; o-- !== 0;) {
      const i = n[o];
      if (!(i === "_owner" && e.$$typeof) && !ml(e[i], t[i])) return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function Pv(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Nv(e, t) {
  const r = Pv(e);
  return Math.round(t * r) / r;
}
function dp(e) {
  const t = $r.useRef(e);
  return ll(() => {
    t.current = e;
  }), t;
}