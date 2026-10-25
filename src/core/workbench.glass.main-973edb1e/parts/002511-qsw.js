function qsw(t, e = {}) {
  const {
      enabled: n = !0,
      event: i = "click",
      toggle: r = !0,
      ignoreMouse: s = !1,
      stickIfOpen: o = !0,
      touchOpenDelay: a = 0,
      reason: l = PR.triggerPress
    } = e,
    c = "rootStore" in t ? t.rootStore : t,
    u = c.context.dataRef,
    d = eql.useRef(void 0),
    h = b5i(),
    p = XLn(),
    f = eql.useMemo(() => {
      function g(b, y, S, k) {
        const w = QG(l, y, S);
        b && k === "touch" && a > 0 ? p.start(a, () => {
          c.setOpen(!0, w);
        }) : c.setOpen(b, w);
      }
      function _(b, y, S) {
        const k = u.current.openEvent,
          w = c.select("domReferenceElement") !== y;
        return b && w || !b || !r ? !0 : k && o ? !S(k.type) : !1;
      }
      return {
        onPointerDown(b) {
          d.current = ZLn(b.pointerType, !0) && lrv(b.nativeEvent) ? "virtual" : b.pointerType;
        },
        onMouseDown(b) {
          const y = d.current,
            S = b.nativeEvent,
            k = c.select("open");
          if (b.button !== 0 || i === "click" || ZLn(y, !0) && s) return;
          const w = _(k, b.currentTarget, A => A === "click" || A === "mousedown"),
            T = ABe(S);
          if (fGl(T)) {
            g(w, S, T, y);
            return;
          }
          const I = b.currentTarget;
          h.request(() => {
            g(w, S, I, y);
          });
        },
        onClick(b) {
          if (i === "mousedown-only") return;
          const y = d.current;
          if (i === "mousedown" && y) {
            d.current = void 0;
            return;
          }
          if (ZLn(y, !0) && s) return;
          const S = c.select("open"),
            k = _(S, b.currentTarget, w => w === "click" || w === "mousedown" || w === "keydown" || w === "keyup");
          g(k, b.nativeEvent, b.currentTarget, y);
        },
        onKeyDown() {
          d.current = void 0;
        }
      };
    }, [u, i, s, l, c, o, r, h, p, a]);
  return eql.useMemo(() => n ? {
    reference: f
  } : Jie, [n, f]);
}
var zsw = L({
  "useClick.mjs"() {
    "use client";

    E(), Out(), Put(), Nye(), Nut(), JLn(), RBe(), sce();
  }
});
import * as IDe from "./react-runtime/react/esm-index-production.js";
function Vsw() {
  return !1;
}
function Ksw(t) {
  return {
    escapeKey: typeof t == "boolean" ? t : t?.escapeKey ?? !1,
    outsidePress: typeof t == "boolean" ? t : t?.outsidePress ?? !0
  };
}
function Ysw(t, e = {}) {
  const {
      enabled: n = !0,
      escapeKey: i = !0,
      outsidePress: r = !0,
      outsidePressEvent: s = "sloppy",
      referencePress: o = Vsw,
      bubbles: a,
      externalTree: l
    } = e,
    c = "rootStore" in t ? t.rootStore : t,
    u = c.useState("open"),
    d = c.useState("floatingElement"),
    {
      dataRef: h,
      events: p
    } = c.context,
    f = oJt(l),
    g = lx(typeof r == "function" ? r : () => !1),
    _ = typeof r == "function" ? g : r,
    b = _ !== !1,
    y = lx(() => s),
    {
      escapeKey: S,
      outsidePress: k
    } = Ksw(a),
    w = IDe.useRef(!1),
    T = IDe.useRef(!1),
    I = IDe.useRef(!1),
    A = IDe.useRef(!1),
    P = IDe.useRef(!1),
    M = IDe.useRef(""),
    N = IDe.useRef(null),
    O = XLn(),
    U = XLn(),
    j = lx(() => {
      U.clear(), h.current.insideReactTree = !1;
    }),
    $ = lx(ee => {
      const te = h.current.floatingContext?.nodeId;
      return (f ? bRt(f.nodesRef.current, te) : []).some(re => re.context?.open && !re.context.dataRef.current[ee]);
    }),
    H = lx(ee => mGl(ee, c.select("floatingElement")) || mGl(ee, c.select("domReferenceElement"))),
    W = lx(ee => {
      o() && c.setOpen(!1, QG(PR.triggerPress, ee.nativeEvent));
    }),
    z = lx(ee => {
      if (!u || !n || !i || ee.key !== "Escape" || P.current || !S && $("__escapeKeyBubbles")) return;
      const te = krw(ee) ? ee.nativeEvent : ee,
        ie = QG(PR.escapeKey, te);
      c.setOpen(!1, ie), ie.isCanceled || ee.preventDefault(), !S && !ie.isPropagationAllowed && ee.stopPropagation();
    }),
    K = lx(() => {
      h.current.insideReactTree = !0, U.start(0, j);
    }),
    G = lx(ee => {
      if (!u || !n || ee.button !== 0) return;
      const te = ABe(ee.nativeEvent);
      XT(c.select("floatingElement"), te) && (w.current || (w.current = !0, T.current = !1));
    }),
    Y = lx(ee => {
      !u || !n || (ee.defaultPrevented || ee.nativeEvent.defaultPrevented) && w.current && (T.current = !0);
    });
  IDe.useEffect(() => {
    function ee(te) {
      te.open || (A.current = !1);
    }
    return p.on("openchange", ee), () => {
      p.off("openchange", ee);
    };
  }, [p]), IDe.useEffect(() => {
    if (!u || !n) return u || (A.current = !1), j;
    h.current.__escapeKeyBubbles = S, h.current.__outsidePressBubbles = k;
    const ee = new IKe(),
      te = new IKe(),
      ie = f5(d);
    function re() {
      ee.clear(), P.current = !0;
    }
    function se() {
      ee.start(TDe.engine.webkit ? 5 : 0, () => {
        P.current = !1;
      });
    }
    function oe() {
      I.current = !0, te.start(0, () => {
        I.current = !1;
      });
    }
    function le() {
      w.current = !1, T.current = !1;
    }
    function ce() {
      const Re = M.current,
        Me = Re === "pen" || !Re ? "mouse" : Re,
        Fe = y(),
        we = typeof Fe == "function" ? Fe() : Fe;
      return typeof we == "string" ? we : we[Me];
    }
    function ae(Re) {
      const Me = ce();
      return Me === "intentional" && Re.type !== "click" || Me === "sloppy" && Re.type === "click";
    }
    function de(Re) {
      const Me = h.current.floatingContext?.nodeId,
        Fe = f && bRt(f.nodesRef.current, Me).some(we => mGl(Re, we.context?.elements.floating));
      return H(Re) || Fe;
    }
    function ue(Re) {
      if (ae(Re)) {
        Re.type !== "click" && !H(Re) && (te.clear(), I.current = !1), j();
        return;
      }
      if (h.current.insideReactTree) {
        j();
        return;
      }
      const Me = ABe(Re),
        Fe = `[${VIs("inert")}]`,
        we = JD(Me) ? Me.getRootNode() : null,
        $e = Array.from((eOn(we) ? we : f5(c.select("floatingElement"))).querySelectorAll(Fe)),
        Le = c.context.triggerElements;
      if (Me && (Le.hasElement(Me) || Le.hasMatchingElement(Ue => XT(Ue, Me)))) return;
      let qe = JD(Me) ? Me : null;
      for (; qe && !pRt(qe);) {
        const Ue = mRt(qe);
        if (pRt(Ue) || !JD(Ue)) break;
        qe = Ue;
      }
      if (!($e.length && JD(Me) && !Mrw(Me) && !XT(Me, c.select("floatingElement")) && $e.every(Ue => !XT(qe, Ue)))) {
        if (f7(Me) && !("touches" in Re)) {
          const Ue = pRt(Me),
            Pe = Lye(Me),
            Oe = /auto|scroll/,
            Je = Ue || Oe.test(Pe.overflowX),
            it = Ue || Oe.test(Pe.overflowY),
            rt = Je && Me.clientWidth > 0 && Me.scrollWidth > Me.clientWidth,
            Ke = it && Me.clientHeight > 0 && Me.scrollHeight > Me.clientHeight,
            nt = Pe.direction === "rtl",
            ze = Ke && (nt ? Re.offsetX <= Me.offsetWidth - Me.clientWidth : Re.offsetX > Me.clientWidth),
            ct = rt && Re.offsetY > Me.clientHeight;
          if (ze || ct) return;
        }
        if (!de(Re)) {
          if (ce() === "intentional") {
            if (Re.detail !== 0 && !arv(Re) && !A.current) return;
            if (I.current) {
              te.clear(), I.current = !1;
              return;
            }
          }
          typeof _ == "function" && !_(Re) || $("__outsidePressBubbles") || (c.setOpen(!1, QG(PR.outsidePress, Re)), j());
        }
      }
    }
    function pe(Re) {
      ce() !== "sloppy" || Re.pointerType === "touch" || !c.select("open") || !n || H(Re) || ue(Re);
    }
    function me(Re) {
      if (ce() !== "sloppy" || !c.select("open") || !n || H(Re)) return;
      const Me = Re.touches[0];
      Me && (N.current = {
        startTime: Date.now(),
        startX: Me.clientX,
        startY: Me.clientY,
        dismissOnTouchEnd: !1,
        dismissOnMouseDown: !0
      }, O.start(1e3, () => {
        N.current && (N.current.dismissOnTouchEnd = !1, N.current.dismissOnMouseDown = !1);
      }));
    }
    function fe(Re, Me) {
      const Fe = ABe(Re);
      if (!Fe) return;
      const we = MR(Fe, Re.type, () => {
        Me(Re), we();
      });
    }
    function be(Re) {
      M.current = "touch", fe(Re, me);
    }
    function ge(Re) {
      O.clear(), Re.type === "pointerdown" && (Re.button === 0 && (A.current = !0), M.current = Re.pointerType), !(Re.type === "mousedown" && N.current && !N.current.dismissOnMouseDown) && fe(Re, Me => {
        Me.type === "pointerdown" ? pe(Me) : ue(Me);
      });
    }
    function _e(Re) {
      if (Re.type === "pointercancel" && (A.current = !1), !w.current) return;
      const Me = T.current;
      if (le(), ce() === "intentional") {
        if (Re.type === "pointercancel") {
          Me && oe();
          return;
        }
        if (!de(Re)) {
          if (Me) {
            oe();
            return;
          }
          typeof _ == "function" && !_(Re) || (te.clear(), I.current = !0, j());
        }
      }
    }
    function Ee(Re) {
      if (ce() !== "sloppy" || !N.current || H(Re)) return;
      const Me = Re.touches[0];
      if (!Me) return;
      const Fe = Math.abs(Me.clientX - N.current.startX),
        we = Math.abs(Me.clientY - N.current.startY),
        $e = Math.sqrt(Fe * Fe + we * we);
      $e > 5 && (N.current.dismissOnTouchEnd = !0), $e > 10 && (ue(Re), O.clear(), N.current = null);
    }
    function ye(Re) {
      fe(Re, Ee);
    }
    function Te(Re) {
      ce() !== "sloppy" || !N.current || H(Re) || (N.current.dismissOnTouchEnd && ue(Re), O.clear(), N.current = null);
    }
    function Ce(Re) {
      fe(Re, Te);
    }
    const De = Lut(i && Lut(MR(ie, "keydown", z), MR(ie, "compositionstart", re), MR(ie, "compositionend", se)), b && Lut(MR(ie, "click", ge, !0), MR(ie, "pointerdown", ge, !0), MR(ie, "pointerup", _e, !0), MR(ie, "pointercancel", _e, !0), MR(ie, "mousedown", ge, !0), MR(ie, "mouseup", _e, !0), MR(ie, "touchstart", be, {
      capture: !0,
      passive: !0
    }), MR(ie, "touchmove", ye, {
      capture: !0,
      passive: !0
    }), MR(ie, "touchend", Ce, {
      capture: !0,
      passive: !0
    })));
    return () => {
      De(), ee.clear(), te.clear(), le(), I.current = !1, j();
    };
  }, [h, d, i, b, _, u, n, S, k, z, j, y, $, H, f, c, O]);
  const Q = IDe.useMemo(() => ({
      onKeyDown: z,
      onPointerDown: W,
      onClick: W
    }), [z, W]),
    X = IDe.useMemo(() => ({
      onKeyDown: z,
      onPointerDown: Y,
      onMouseDown: Y,
      onClickCapture: K,
      onMouseDownCapture(ee) {
        K(), G(ee);
      },
      onPointerDownCapture(ee) {
        K(), G(ee);
      },
      onMouseUpCapture: K,
      onTouchEndCapture: K,
      onTouchMoveCapture: K
    }), [z, K, G, Y]);
  return IDe.useMemo(() => n ? {
    reference: Q,
    floating: X,
    trigger: Q
  } : {}, [n, Q, X]);
}
var Xsw = L({
  "useDismiss.mjs"() {
    "use client";

    E(), iJt(), _5i(), QTe(), oce(), Put(), bU(), nJt(), aJt(), RBe(), sce(), NGl(), Nut(), JLn(), C5i();
  }
});
function Iov(t, e, n) {
  let {
    reference: i,
    floating: r
  } = t;
  const s = EDe(e),
    o = CGl(e),
    a = wGl(o),
    l = ZTe(e),
    c = s === "y",
    u = i.x + i.width / 2 - r.width / 2,
    d = i.y + i.height / 2 - r.height / 2,
    h = i[a] / 2 - r[a] / 2;
  let p;
  switch (l) {
    case "top":
      p = {
        x: u,
        y: i.y - r.height
      };
      break;
    case "bottom":
      p = {
        x: u,
        y: i.y + i.height
      };
      break;
    case "right":
      p = {
        x: i.x + i.width,
        y: d
      };
      break;
    case "left":
      p = {
        x: i.x - r.width,
        y: d
      };
      break;
    default:
      p = {
        x: i.x,
        y: i.y
      };
  }
  const f = Fut(e);
  return f && (p[o] += h * (f === "end" ? 1 : -1) * (n && c ? -1 : 1)), p;
}
async function Qsw(t, e) {
  var n;
  e === void 0 && (e = {});
  const {
      x: i,
      y: r,
      platform: s,
      rects: o,
      elements: a,
      strategy: l
    } = t,
    {
      boundary: c = "clippingAncestors",
      rootBoundary: u = "viewport",
      elementContext: d = "floating",
      altBoundary: h = !1,
      padding: p = 0
    } = vRt(e, t),
    f = Csv(p),
    _ = a[h ? d === "floating" ? "reference" : "floating" : d],
    b = zIs(await s.getClippingRect({
      element: (n = await (s.isElement == null ? void 0 : s.isElement(_))) == null || n ? _ : _.contextElement || (await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(a.floating))),
      boundary: c,
      rootBoundary: u,
      strategy: l
    })),
    y = d === "floating" ? {
      x: i,
      y: r,
      width: o.floating.width,
      height: o.floating.height
    } : o.reference,
    S = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(a.floating)),
    k = (await (s.isElement == null ? void 0 : s.isElement(S))) && (await (s.getScale == null ? void 0 : s.getScale(S))) || {
      x: 1,
      y: 1
    },
    w = zIs(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
      elements: a,
      rect: y,
      offsetParent: S,
      strategy: l
    }) : y);
  return {
    top: (b.top - w.top + f.top) / k.y,
    bottom: (w.bottom - b.bottom + f.bottom) / k.y,
    left: (b.left - w.left + f.left) / k.x,
    right: (w.right - b.right + f.right) / k.x
  };
}
async function Zsw(t, e) {
  const {
      placement: n,
      platform: i,
      elements: r
    } = t,
    s = await (i.isRTL == null ? void 0 : i.isRTL(r.floating)),
    o = ZTe(n),
    a = Fut(n),
    l = EDe(n) === "y",
    c = tql.has(o) ? -1 : 1,
    u = s && l ? -1 : 1,
    d = vRt(e, t);
  let {
    mainAxis: h,
    crossAxis: p,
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
  return a && typeof f == "number" && (p = a === "end" ? f * -1 : f), l ? {
    x: p * u,
    y: h * c
  } : {
    x: h * c,
    y: p * u
  };
}
var xov,
  Aov,
  Rov,
  tql,
  Pov,
  Mov,
  Dov,
  Nov,
  Jsw = L({
    "floating-ui.core.mjs"() {
      E(), _Rt(), _Rt(), xov = 50, Aov = async (t, e, n) => {
        const {
            placement: i = "bottom",
            strategy: r = "absolute",
            middleware: s = [],
            platform: o
          } = n,
          a = o.detectOverflow ? o : {
            ...o,
            detectOverflow: Qsw
          },
          l = await (o.isRTL == null ? void 0 : o.isRTL(e));
        let c = await o.getElementRects({
            reference: t,
            floating: e,
            strategy: r
          }),
          {
            x: u,
            y: d
          } = Iov(c, i, l),
          h = i,
          p = 0;
        const f = {};
        for (let g = 0; g < s.length; g++) {
          const _ = s[g];
          if (!_) continue;
          const {
              name: b,
              fn: y
            } = _,
            {
              x: S,
              y: k,
              data: w,
              reset: T
            } = await y({
              x: u,
              y: d,
              initialPlacement: i,
              placement: h,
              strategy: r,
              middlewareData: f,
              rects: c,
              platform: a,
              elements: {
                reference: t,
                floating: e
              }
            });
          u = S ?? u, d = k ?? d, f[b] = {
            ...f[b],
            ...w
          }, T && p < xov && (p++, typeof T == "object" && (T.placement && (h = T.placement), T.rects && (c = T.rects === !0 ? await o.getElementRects({
            reference: t,
            floating: e,
            strategy: r
          }) : T.rects), {
            x: u,
            y: d
          } = Iov(c, h, l)), g = -1);
        }
        return {
          x: u,
          y: d,
          placement: h,
          strategy: r,
          middlewareData: f
        };
      }, Rov = function (t) {
        return t === void 0 && (t = {}), {
          name: "flip",
          options: t,
          async fn(e) {
            var n, i;
            const {
                placement: r,
                middlewareData: s,
                rects: o,
                initialPlacement: a,
                platform: l,
                elements: c
              } = e,
              {
                mainAxis: u = !0,
                crossAxis: d = !0,
                fallbackPlacements: h,
                fallbackStrategy: p = "bestFit",
                fallbackAxisSideDirection: f = "none",
                flipAlignment: g = !0,
                ..._
              } = vRt(t, e);
            if ((n = s.arrow) != null && n.alignmentOffset) return {};
            const b = ZTe(r),
              y = EDe(a),
              S = ZTe(a) === a,
              k = await (l.isRTL == null ? void 0 : l.isRTL(c.floating)),
              w = h || (S || !g ? [qIs(a)] : Krw(a)),
              T = f !== "none";
            !h && T && w.push(...Xrw(a, g, f, k));
            const I = [a, ...w],
              A = await l.detectOverflow(e, _),
              P = [];
            let M = ((i = s.flip) == null ? void 0 : i.overflows) || [];
            if (u && P.push(A[b]), d) {
              const j = Vrw(r, o, k);
              P.push(A[j[0]], A[j[1]]);
            }
            if (M = [...M, {
              placement: r,
              overflows: P
            }], !P.every(j => j <= 0)) {
              var N, O;
              const j = (((N = s.flip) == null ? void 0 : N.index) || 0) + 1,
                $ = I[j];
              if ($ && (!(d === "alignment" ? y !== EDe($) : !1) || M.every(z => EDe(z.placement) === y ? z.overflows[0] > 0 : !0))) return {
                data: {
                  index: j,
                  overflows: M
                },
                reset: {
                  placement: $
                }
              };
              let H = (O = M.filter(W => W.overflows[0] <= 0).sort((W, z) => W.overflows[1] - z.overflows[1])[0]) == null ? void 0 : O.placement;
              if (!H) switch (p) {
                case "bestFit":
                  {
                    var U;
                    const W = (U = M.filter(z => {
                      if (T) {
                        const K = EDe(z.placement);
                        return K === y || K === "y";
                      }
                      return !0;
                    }).map(z => [z.placement, z.overflows.filter(K => K > 0).reduce((K, G) => K + G, 0)]).sort((z, K) => z[1] - K[1])[0]) == null ? void 0 : U[0];
                    W && (H = W);
                    break;
                  }
                case "initialPlacement":
                  H = a;
                  break;
              }
              if (r !== H) return {
                reset: {
                  placement: H
                }
              };
            }
            return {};
          }
        };
      }, tql = new Set(["left", "top"]), Pov = function (t) {
        return t === void 0 && (t = 0), {
          name: "offset",
          options: t,
          async fn(e) {
            var n, i;
            const {
                x: r,
                y: s,
                placement: o,
                middlewareData: a
              } = e,
              l = await Zsw(e, t);
            return o === ((n = a.offset) == null ? void 0 : n.placement) && (i = a.arrow) != null && i.alignmentOffset ? {} : {
              x: r + l.x,
              y: s + l.y,
              data: {
                ...l,
                placement: o
              }
            };
          }
        };
      }, Mov = function (t) {
        return t === void 0 && (t = {}), {
          name: "shift",
          options: t,
          async fn(e) {
            const {
                x: n,
                y: i,
                placement: r,
                platform: s
              } = e,
              {
                mainAxis: o = !0,
                crossAxis: a = !1,
                limiter: l = {
                  fn: y => {
                    let {
                      x: S,
                      y: k
                    } = y;
                    return {
                      x: S,
                      y: k
                    };
                  }
                },
                ...c
              } = vRt(t, e),
              u = {
                x: n,
                y: i
              },
              d = await s.detectOverflow(e, c),
              h = EDe(r),
              p = kGl(h);
            let f = u[p],
              g = u[h];
            const _ = (y, S) => wsv(S + d[y === "y" ? "top" : "left"], S, S - d[y === "y" ? "bottom" : "right"]);
            o && (f = _(p, f)), a && (g = _(h, g));
            const b = l.fn({
              ...e,
              [p]: f,
              [h]: g
            });
            return {
              ...b,
              data: {
                x: b.x - n,
                y: b.y - i,
                enabled: {
                  [p]: o,
                  [h]: a
                }
              }
            };
          }
        };
      }, Dov = function (t) {
        return t === void 0 && (t = {}), {
          options: t,
          fn(e) {
            var n, i;
            const {
                x: r,
                y: s,
                placement: o,
                rects: a,
                middlewareData: l
              } = e,
              {
                offset: c = 0,
                mainAxis: u = !0,
                crossAxis: d = !0
              } = vRt(t, e),
              h = {
                x: r,
                y: s
              },
              p = EDe(o),
              f = kGl(p);
            let g = h[f],
              _ = h[p];
            const b = vRt(c, e),
              y = typeof b == "number" ? {
                mainAxis: b,
                crossAxis: 0
              } : {
                mainAxis: (n = b.mainAxis) != null ? n : 0,
                crossAxis: (i = b.crossAxis) != null ? i : 0
              };
            if (u) {
              const w = f === "y" ? "height" : "width",
                T = a.reference[f] - a.floating[w] + y.mainAxis,
                I = a.reference[f] + a.reference[w] - y.mainAxis;
              g < T ? g = T : g > I && (g = I);
            }
            if (d) {
              var S, k;
              const w = f === "y" ? "width" : "height",
                T = tql.has(ZTe(o)),
                I = a.reference[p] - a.floating[w] + (T && ((S = l.offset) == null ? void 0 : S[p]) || 0) + (T ? 0 : y.crossAxis),
                A = a.reference[p] + a.reference[w] + (T ? 0 : ((k = l.offset) == null ? void 0 : k[p]) || 0) - (T ? y.crossAxis : 0);
              _ < I ? _ = I : _ > A && (_ = A);
            }
            return {
              [f]: g,
              [p]: _
            };
          }
        };
      }, Nov = function (t) {
        return t === void 0 && (t = {}), {
          name: "size",
          options: t,
          async fn(e) {
            const {
                placement: n,
                rects: i,
                platform: r,
                elements: s
              } = e,
              {
                apply: o = () => {},
                ...a
              } = vRt(t, e),
              l = await r.detectOverflow(e, a),
              c = ZTe(n),
              u = Fut(n),
              d = EDe(n) === "y",
              {
                width: h,
                height: p
              } = i.floating;
            let f, g;
            c === "top" || c === "bottom" ? (f = c, g = u === ((await (r.isRTL == null ? void 0 : r.isRTL(s.floating))) ? "start" : "end") ? "left" : "right") : (g = c, f = u === "end" ? "top" : "bottom");
            const _ = p - l.top - l.bottom,
              b = h - l.left - l.right,
              y = rJt(p - l[f], _),
              S = rJt(h - l[g], b),
              k = e.middlewareData.shift,
              w = !k;
            let T = y,
              I = S;
            k != null && k.enabled.x && (I = b), k != null && k.enabled.y && (T = _), w && !u && (d ? I = h - 2 * AKe(l.left, l.right) : T = p - 2 * AKe(l.top, l.bottom)), await o({
              ...e,
              availableWidth: I,
              availableHeight: T
            });
            const A = await r.getDimensions(s.floating);
            return h !== A.width || p !== A.height ? {
              reset: {
                rects: !0
              }
            } : {};
          }
        };
      };
    }
  });
function Lov(t) {
  const e = Lye(t);
  let n = parseFloat(e.width) || 0,
    i = parseFloat(e.height) || 0;
  const r = f7(t),
    s = r ? t.offsetWidth : n,
    o = r ? t.offsetHeight : i,
    a = sJt(n) !== s || sJt(i) !== o;
  return a && (n = s, i = o), {
    width: n,
    height: i,
    $: a
  };
}
function nql(t) {
  return JD(t) ? t : t.contextElement;
}
function oOn(t) {
  const e = nql(t);
  if (!f7(e)) return RKe(1);
  const n = e.getBoundingClientRect(),
    {
      width: i,
      height: r,
      $: s
    } = Lov(e);
  let o = (s ? sJt(n.width) : n.width) / i,
    a = (s ? sJt(n.height) : n.height) / r;
  return (!o || !Number.isFinite(o)) && (o = 1), (!a || !Number.isFinite(a)) && (a = 1), {
    x: o,
    y: a
  };
}
function Oov(t) {
  const e = XG(t);
  return !oGl() || !e.visualViewport ? Wov : {
    x: e.visualViewport.offsetLeft,
    y: e.visualViewport.offsetTop
  };
}
function eow(t, e, n) {
  return e === void 0 && (e = !1), !!n && e && n === XG(t);
}
function lJt(t, e, n, i) {
  e === void 0 && (e = !1), n === void 0 && (n = !1);
  const r = t.getBoundingClientRect(),
    s = nql(t);
  let o = RKe(1);
  e && (i ? JD(i) && (o = oOn(i)) : o = oOn(t));
  const a = eow(s, n, i) ? Oov(s) : RKe(0);
  let l = (r.left + a.x) / o.x,
    c = (r.top + a.y) / o.y,
    u = r.width / o.x,
    d = r.height / o.y;
  if (s && i) {
    const h = XG(s),
      p = JD(i) ? XG(i) : i;
    let f = h,
      g = aGl(f);
    for (; g && p !== f;) {
      const _ = oOn(g),
        b = g.getBoundingClientRect(),
        y = Lye(g),
        S = b.left + (g.clientLeft + parseFloat(y.paddingLeft)) * _.x,
        k = b.top + (g.clientTop + parseFloat(y.paddingTop)) * _.y;
      l *= _.x, c *= _.y, u *= _.x, d *= _.y, l += S, c += k, f = XG(g), g = aGl(f);
    }
  }
  return zIs({
    width: u,
    height: d,
    x: l,
    y: c
  });
}
function sxs(t, e) {
  const n = UIs(t).scrollLeft;
  return e ? e.left + n : lJt(Mut(t)).left + n;
}
function Fov(t, e) {
  const n = t.getBoundingClientRect(),
    i = n.left + e.scrollLeft - sxs(t, n),
    r = n.top + e.scrollTop;
  return {
    x: i,
    y: r
  };
}
function tow(t) {
  let {
    elements: e,
    rect: n,
    offsetParent: i,
    strategy: r
  } = t;
  const s = r === "fixed",
    o = Mut(i),
    a = e ? BIs(e.floating) : !1;
  if (i === o || a && s) return n;
  let l = {
      scrollLeft: 0,
      scrollTop: 0
    },
    c = RKe(1);
  const u = RKe(0),
    d = f7(i);
  if ((d || !s) && ((ere(i) !== "body" || g5i(o)) && (l = UIs(i)), d)) {
    const p = lJt(i);
    c = oOn(i), u.x = p.x + i.clientLeft, u.y = p.y + i.clientTop;
  }
  const h = o && !d && !s ? Fov(o, l) : RKe(0);
  return {
    width: n.width * c.x,
    height: n.height * c.y,
    x: n.x * c.x - l.scrollLeft * c.x + u.x + h.x,
    y: n.y * c.y - l.scrollTop * c.y + u.y + h.y
  };
}
function now(t) {
  return t.getClientRects ? Array.from(t.getClientRects()) : [];
}
function iow(t) {
  const e = UIs(t),
    n = t.ownerDocument.body,
    i = AKe(t.scrollWidth, t.clientWidth, n.scrollWidth, n.clientWidth),
    r = AKe(t.scrollHeight, t.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -e.scrollLeft + sxs(t);
  const o = -e.scrollTop;
  return Lye(n).direction === "rtl" && (s += AKe(t.clientWidth, n.clientWidth) - i), {
    width: i,
    height: r,
    x: s,
    y: o
  };
}
function row(t, e, n) {
  n === void 0 && (n = "viewport");
  const i = n === "layoutViewport",
    r = XG(t),
    s = Mut(t),
    o = r.visualViewport;
  let a = s.clientWidth,
    l = s.clientHeight,
    c = 0,
    u = 0;
  if (o) {
    const h = !oGl() || e === "fixed";
    i ? h || (c = -o.offsetLeft, u = -o.offsetTop) : (a = o.width, l = o.height, h && (c = o.offsetLeft, u = o.offsetTop));
  }
  if (sxs(s) <= 0) {
    const h = s.ownerDocument,
      p = h.body,
      f = getComputedStyle(p),
      g = h.compatMode === "CSS1Compat" && parseFloat(f.marginLeft) + parseFloat(f.marginRight) || 0,
      _ = Math.abs(s.clientWidth - p.clientWidth - g),
      b = getComputedStyle(s).scrollbarGutter === "stable both-edges" ? _ / 2 : _;
    b <= Gov && (a -= b);
  }
  return {
    width: a,
    height: l,
    x: c,
    y: u
  };
}
function sow(t, e) {
  const n = lJt(t, !0, e === "fixed"),
    i = n.top + t.clientTop,
    r = n.left + t.clientLeft,
    s = oOn(t),
    o = t.clientWidth * s.x,
    a = t.clientHeight * s.y,
    l = r * s.x,
    c = i * s.y;
  return {
    width: o,
    height: a,
    x: l,
    y: c
  };
}
function Bov(t, e, n) {
  let i;
  if (e === "viewport" || e === "layoutViewport") i = row(t, n, e);else if (e === "document") i = iow(Mut(t));else if (JD(e)) i = sow(e, n);else {
    const r = Oov(t);
    i = {
      x: e.x - r.x,
      y: e.y - r.y,
      width: e.width,
      height: e.height
    };
  }
  return zIs(i);
}
function oow(t, e) {
  const n = e.get(t);
  if (n) return n;
  let i = v5i(t, [], !1).filter(a => JD(a) && ere(a) !== "body"),
    r = null;
  const s = Lye(t).position === "fixed";
  let o = s ? mRt(t) : t;
  for (; JD(o) && !pRt(o);) {
    const a = Lye(o),
      l = sGl(o),
      c = r ? r.position : s ? "fixed" : "";
    !l && (c === "fixed" || c === "absolute" && a.position === "static") ? i = i.filter(d => d !== o) : r = a, o = mRt(o);
  }
  return e.set(t, i), i;
}
function aow(t) {
  let {
    element: e,
    boundary: n,
    rootBoundary: i,
    strategy: r
  } = t;
  const o = [...(n === "clippingAncestors" ? BIs(e) ? [] : oow(e, this._c) : [].concat(n)), i],
    a = Bov(e, o[0], r);
  let l = a.top,
    c = a.right,
    u = a.bottom,
    d = a.left;
  for (let h = 1; h < o.length; h++) {
    const p = Bov(e, o[h], r);
    l = AKe(p.top, l), c = rJt(p.right, c), u = rJt(p.bottom, u), d = AKe(p.left, d);
  }
  return {
    width: c - d,
    height: u - l,
    x: d,
    y: l
  };
}
function low(t) {
  const {
    width: e,
    height: n
  } = Lov(t);
  return {
    width: e,
    height: n
  };
}
function cow(t, e, n) {
  const i = f7(e),
    r = Mut(e),
    s = n === "fixed",
    o = lJt(t, !0, s, e);
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const l = RKe(0);
  if ((i || !s) && ((ere(e) !== "body" || g5i(r)) && (a = UIs(e)), i)) {
    const h = lJt(e, !0, s, e);
    l.x = h.x + e.clientLeft, l.y = h.y + e.clientTop;
  }
  !i && r && (l.x = sxs(r));
  const c = r && !i && !s ? Fov(r, a) : RKe(0),
    u = o.left + a.scrollLeft - l.x - c.x,
    d = o.top + a.scrollTop - l.y - c.y;
  return {
    x: u,
    y: d,
    width: o.width,
    height: o.height
  };
}
function iql(t) {
  return Lye(t).position === "static";
}
function Uov(t, e) {
  if (!f7(t) || Lye(t).position === "fixed") return null;
  if (e) return e(t);
  let n = t.offsetParent;
  return Mut(t) === n && (n = n.ownerDocument.body), n;
}
function jov(t, e) {
  const n = XG(t);
  if (BIs(t)) return n;
  if (!f7(t)) {
    let r = mRt(t);
    for (; r && !pRt(r);) {
      if (JD(r) && !iql(r)) return r;
      r = mRt(r);
    }
    return n;
  }
  let i = Uov(t, e);
  for (; i && Crw(i) && iql(i);) i = Uov(i, e);
  return i && pRt(i) && iql(i) && !sGl(i) ? n : i || Trw(t) || n;
}
function uow(t) {
  return Lye(t).direction === "rtl";
}
function $ov(t, e) {
  return t.x === e.x && t.y === e.y && t.width === e.width && t.height === e.height;
}
function dow(t, e, n) {
  let i = null,
    r;
  const s = Mut(t);
  function o() {
    var u;
    clearTimeout(r), (u = i) == null || u.disconnect(), i = null;
  }
  function a(u, d) {
    u === void 0 && (u = !1), d === void 0 && (d = 1), o();
    const h = t.getBoundingClientRect(),
      {
        left: p,
        top: f,
        width: g,
        height: _
      } = h;
    if (u || e(), !g || !_) return;
    const b = k5i(f),
      y = k5i(s.clientWidth - (p + g)),
      S = k5i(s.clientHeight - (f + _)),
      k = k5i(p),
      T = {
        rootMargin: -b + "px " + -y + "px " + -S + "px " + -k + "px",
        threshold: AKe(0, rJt(1, d)) || 1
      };
    let I = !0;
    function A(P) {
      const M = P[0].intersectionRatio;
      if (!$ov(h, t.getBoundingClientRect())) return a();
      if (M !== d) {
        if (!I) return a();
        M ? a(!1, M) : r = setTimeout(() => {
          a(!1, 1e-7);
        }, 1e3);
      }
      I = !1;
    }
    try {
      i = new IntersectionObserver(A, {
        ...T,
        root: s.ownerDocument
      });
    } catch {
      i = new IntersectionObserver(A, T);
    }
    i.observe(t);
  }
  const l = XG(t),
    c = () => a(n);
  return l.addEventListener("resize", c), a(!0), () => {
    l.removeEventListener("resize", c), o();
  };
}
function Hov(t, e, n, i) {
  i === void 0 && (i = {});
  const {
      ancestorScroll: r = !0,
      ancestorResize: s = !0,
      elementResize: o = typeof ResizeObserver == "function",
      layoutShift: a = typeof IntersectionObserver == "function",
      animationFrame: l = !1
    } = i,
    c = nql(t),
    u = r || s ? [...(c ? v5i(c) : []), ...(e ? v5i(e) : [])] : [];
  u.forEach(b => {
    r && b.addEventListener("scroll", n), s && b.addEventListener("resize", n);
  });
  const d = c && a ? dow(c, n, s) : null;
  let h = -1,
    p = null;
  o && (p = new ResizeObserver(b => {
    let [y] = b;
    y && y.target === c && p && e && (p.unobserve(e), cancelAnimationFrame(h), h = requestAnimationFrame(() => {
      var S;
      (S = p) == null || S.observe(e);
    })), n();
  }), c && !l && p.observe(c), e && p.observe(e));
  let f,
    g = l ? lJt(t) : null;
  l && _();
  function _() {
    const b = lJt(t);
    g && !$ov(g, b) && n(), g = b, f = requestAnimationFrame(_);
  }
  return n(), () => {
    var b;
    u.forEach(y => {
      r && y.removeEventListener("scroll", n), s && y.removeEventListener("resize", n);
    }), d?.(), (b = p) == null || b.disconnect(), p = null, l && cancelAnimationFrame(f);
  };
}
var Wov,
  Gov,
  qov,
  zov,
  Vov,
  Kov,
  Yov,
  Xov,
  Qov,
  Zov,
  Jov = L({
    "floating-ui.dom.mjs"() {
      E(), Jsw(), _Rt(), bU(), bU(), Wov = RKe(0), Gov = 25, qov = async function (t) {
        const e = this.getOffsetParent || jov,
          n = this.getDimensions,
          i = await n(t.floating);
        return {
          reference: cow(t.reference, await e(t.floating), t.strategy),
          floating: {
            x: 0,
            y: 0,
            width: i.width,
            height: i.height
          }
        };
      }, zov = {
        convertOffsetParentRelativeRectToViewportRelativeRect: tow,
        getDocumentElement: Mut,
        getClippingRect: aow,
        getOffsetParent: jov,
        getElementRects: qov,
        getClientRects: now,
        getDimensions: low,
        getScale: oOn,
        isElement: JD,
        isRTL: uow
      }, Vov = Pov, Kov = Mov, Yov = Rov, Xov = Nov, Qov = Dov, Zov = (t, e, n) => {
        const i = new Map(),
          r = n ?? {},
          s = {
            ...zov,
            ...r.platform,
            _c: i
          };
        return Aov(t, e, {
          ...r,
          platform: s
        });
      };
    }
  });
import * as lce from "./react-runtime/react/esm-index-production.js";
import { useLayoutEffect as how } from "./react-runtime/react/esm-index-production.js";
import * as pow from "./react-runtime/react-dom/esm-index-production.js";
function oxs(t, e) {
  if (t === e) return !0;
  if (typeof t != typeof e) return !1;
  if (typeof t == "function" && t.toString() === e.toString()) return !0;
  let n, i, r;
  if (t && e && typeof t == "object") {
    if (Array.isArray(t)) {
      if (n = t.length, n !== e.length) return !1;
      for (i = n; i-- !== 0;) if (!oxs(t[i], e[i])) return !1;
      return !0;
    }
    if (r = Object.keys(t), n = r.length, n !== Object.keys(e).length) return !1;
    for (i = n; i-- !== 0;) if (!{}.hasOwnProperty.call(e, r[i])) return !1;
    for (i = n; i-- !== 0;) {
      const s = r[i];
      if (!(s === "_owner" && t.$$typeof) && !oxs(t[s], e[s])) return !1;
    }
    return !0;
  }
  return t !== t && e !== e;
}