var wIe,
  ntr,
  yc = Te({
    "useStableCallback.mjs"() {
      "use client";

      zY(), b1(), wIe = MS.useInsertionEffect, ntr = wIe && wIe !== MS.useLayoutEffect ? wIe : r => r(), i(Hr, "useStableCallback"), i(etr, "createStableCallback"), i(ttr, "assertNotCalled");
    }
  });
function wc(r) {
  return r?.ownerDocument || document;
}
var Gp = Te({
  "owner.mjs"() {
    ou(), i(wc, "ownerDocument");
  }
});
function YTt(r, e, a) {
  return jS(r, _B(e, a));
}
function FT(r, e) {
  return typeof r == "function" ? r(e) : r;
}
function Q_(r) {
  return r.split("-")[0];
}
function PS(r) {
  return r.split("-")[1];
}
function _Ie(r) {
  return r === "x" ? "y" : "x";
}
function vIe(r) {
  return r === "y" ? "height" : "width";
}
function r3(r) {
  const e = r[0];
  return e === "t" || e === "b" ? "y" : "x";
}
function kIe(r) {
  return _Ie(r3(r));
}
function rtr(r, e, a) {
  a === void 0 && (a = !1);
  const s = PS(r),
    l = kIe(r),
    u = vIe(l);
  let p = l === "x" ? s === (a ? "end" : "start") ? "right" : "left" : s === "start" ? "bottom" : "top";
  return e.reference[u] > e.floating[u] && (p = Fme(p)), [p, Fme(p)];
}
function itr(r) {
  const e = Fme(r);
  return [xIe(r), e, xIe(e)];
}
function xIe(r) {
  return r.includes("start") ? r.replace("start", "end") : r.replace("end", "start");
}
function atr(r, e, a) {
  switch (r) {
    case "top":
    case "bottom":
      return a ? e ? e$t : QTt : e ? QTt : e$t;
    case "left":
    case "right":
      return e ? ltr : utr;
    default:
      return [];
  }
}
function otr(r, e, a, s) {
  const l = PS(r);
  let u = atr(Q_(r), a === "start", s);
  return l && (u = u.map(p => p + "-" + l), e && (u = u.concat(u.map(xIe)))), u;
}
function Fme(r) {
  const e = Q_(r);
  return ctr[e] + r.slice(e.length);
}
function str(r) {
  var e, a, s, l;
  return {
    top: (e = r.top) != null ? e : 0,
    right: (a = r.right) != null ? a : 0,
    bottom: (s = r.bottom) != null ? s : 0,
    left: (l = r.left) != null ? l : 0
  };
}
function JTt(r) {
  return typeof r != "number" ? str(r) : {
    top: r,
    right: r,
    bottom: r,
    left: r
  };
}
function BY(r) {
  const {
    x: e,
    y: a,
    width: s,
    height: l
  } = r;
  return {
    width: s,
    height: l,
    top: a,
    left: e,
    right: e + s,
    bottom: a + l,
    x: e,
    y: a
  };
}
var _B,
  jS,
  vB,
  LS,
  DS,
  ctr,
  QTt,
  e$t,
  ltr,
  utr,
  FS = Te({
    "floating-ui.utils.mjs"() {
      _B = Math.min, jS = Math.max, vB = Math.round, LS = Math.floor, DS = i(r => ({
        x: r,
        y: r
      }), "createCoords"), ctr = {
        left: "right",
        right: "left",
        bottom: "top",
        top: "bottom"
      }, i(YTt, "clamp"), i(FT, "evaluate"), i(Q_, "getSide"), i(PS, "getAlignment"), i(_Ie, "getOppositeAxis"), i(vIe, "getAxisLength"), i(r3, "getSideAxis"), i(kIe, "getAlignmentAxis"), i(rtr, "getAlignmentSides"), i(itr, "getExpandedPlacements"), i(xIe, "getOppositeAlignmentPlacement"), QTt = ["left", "right"], e$t = ["right", "left"], ltr = ["top", "bottom"], utr = ["bottom", "top"], i(atr, "getSideList"), i(otr, "getOppositeAxisPlacements"), i(Fme, "getOppositePlacement"), i(str, "expandPaddingObject"), i(JTt, "getPaddingObject"), i(BY, "rectToClientRect");
    }
  });
function dtr(r, e = "mui") {
  const [a, s] = dVn.useState(r),
    l = r || a;
  return dVn.useEffect(() => {
    a == null && (t$t += 1, s(`${e}-${t$t}`));
  }, [a, e]), l;
}
function aP(r, e) {
  if (n$t !== void 0) {
    const a = n$t();
    return r ?? (e ? `${e}-${a}` : a);
  }
  return dtr(r, e);
}
var t$t,
  n$t,
  qY = Te({
    "useId.mjs"() {
      "use client";

      zY(), t$t = 0, i(dtr, "useGlobalId"), n$t = MS.useId, i(aP, "useId");
    }
  });
function CIe(r) {
  return ptr >= r;
}
var ptr,
  r$t = Te({
    "reactVersion.mjs"() {
      ptr = parseInt(rmi.version, 10), i(CIe, "isReactVersionAtLeast");
    }
  });
function i$t(r) {
  if (!imi.isValidElement(r)) return null;
  const e = r,
    a = e.props;
  return (CIe(19) ? a?.ref : e.ref) ?? null;
}
var mxi = Te({
  "getReactElementRef.mjs"() {
    r$t(), i(i$t, "getReactElementRef");
  }
});
function a$t(r, e) {
  return i(function (...s) {
    {
      const l = s.join(" "),
        u = e ? `${e}: ${l}` : l,
        p = `${r}:${u}`;
      o$t.has(p) || (o$t.add(p), r === "warn" ? console.warn(u) : console.error(u));
    }
  }, "logOnce");
}
var o$t,
  mtr = Te({
    "createLogOnce.mjs"() {
      o$t = new Set(), i(a$t, "createLogOnce");
    }
  }),
  s$t,
  ftr = Te({
    "warn.mjs"() {
      mtr(), s$t = a$t("warn", "Base UI");
    }
  });
function htr(r, e) {
  const a = {};
  for (const s in r) {
    const l = r[s];
    if (e?.hasOwnProperty(s)) {
      const u = e[s](l);
      u != null && Object.assign(a, u);
      continue;
    }
    l === !0 ? a[`data-${s.toLowerCase()}`] = "" : l && (a[`data-${s.toLowerCase()}`] = l.toString());
  }
  return a;
}
var fxi = Te({
  "getStateAttributesProps.mjs"() {
    i(htr, "getStateAttributesProps");
  }
});
function gtr(r, e) {
  return typeof r == "function" ? r(e) : r;
}
var hxi = Te({
  "resolveClassName.mjs"() {
    i(gtr, "resolveClassName");
  }
});
function btr(r, e) {
  return typeof r == "function" ? r(e) : r;
}
var gxi = Te({
  "resolveStyle.mjs"() {
    i(btr, "resolveStyle");
  }
});
function Ui(r, e, a = {}) {
  let s = e.render;
  a.enabled !== !1 && (s = _tr(s));
  const l = ytr(e, a, s);
  if (a.enabled === !1) return null;
  const u = a.state ?? yl;
  return vtr(r, s, l, u);
}
function ytr(r, e, a) {
  const {
      className: s,
      style: l
    } = r,
    {
      state: u = yl,
      ref: p,
      props: m,
      stateAttributesMapping: b,
      enabled: g = !0
    } = e,
    _ = g ? gtr(s, u) : void 0,
    k = g ? btr(l, u) : void 0,
    x = g ? htr(u, b) : yl,
    C = g && m ? wtr(m) : void 0,
    E = g ? fIe(x, C) ?? {} : yl;
  return typeof document < "u" && (g ? Array.isArray(p) ? E.ref = Yer([E.ref, i$t(a), ...p]) : E.ref = J_(E.ref, i$t(a), p) : J_(null, null)), g ? (_ !== void 0 && (E.className = GTt(E.className, _)), k !== void 0 && (E.style = fIe(E.style, k)), E) : yl;
}
function wtr(r) {
  return Array.isArray(r) ? oer(r) : Xh(void 0, r);
}
function _tr(r) {
  if (r?.$$typeof !== Ctr) return r;
  const e = _pe.Children.toArray(r)[0];
  return _pe.isValidElement(e) ? e : r;
}
function vtr(r, e, a, s) {
  if (e) {
    if (typeof e == "function") return ktr(e), e(a, s);
    const l = Xh(a, e.props);
    if (l.ref = a.ref, !_pe.isValidElement(e)) throw new Error(["Base UI: The `render` prop was provided an invalid React element as `React.isValidElement(render)` is `false`.", "A valid React element must be provided to the `render` prop because it is cloned with props to replace the default element.", "https://base-ui.com/r/invalid-render-prop"].join(`
`));
    return _pe.cloneElement(e, l);
  }
  if (r && typeof r == "string") return xtr(r, a);
  throw new Error("Base UI: Render element or function are not defined.");
}
function ktr(r) {
  const e = r.name;
  e.length !== 0 && Str.test(e) && Etr.test(e) && s$t(`The \`render\` prop received a function named \`${e}\` that starts with an uppercase letter.`, "This usually means a React component was passed directly as `render={Component}`.", "Base UI calls `render` as a plain function, which can break the Rules of Hooks during reconciliation.", "If this is an intentional render callback, rename it to start with a lowercase letter.", "Use `render={<Component />}` or `render={(props) => <Component {...props} />}` instead.", "https://base-ui.com/r/invalid-render-prop");
}
function xtr(r, e) {
  return r === "button" ? pVn("button", {
    type: "button",
    ...e,
    key: e.key
  }) : r === "img" ? pVn("img", {
    alt: "",
    ...e,
    key: e.key
  }) : _pe.createElement(r, e);
}
var Ctr,
  Str,
  Etr,
  Gi = Te({
    "useRenderElement.mjs"() {
      _C(), mxi(), aer(), ftr(), Ol(), fxi(), hxi(), gxi(), X_(), i(Ui, "useRenderElement"), i(ytr, "useRenderElementProps"), i(wtr, "resolveRenderFunctionProps"), Ctr = Symbol.for("react.lazy"), Str = /^[A-Z][A-Za-z0-9$]*$/, Etr = /[a-z]/, i(_tr, "unwrapLazyRenderProp"), i(vtr, "evaluateRenderProp"), i(ktr, "warnIfRenderPropLooksLikeComponent"), i(xtr, "renderTag");
    }
  });
function c$t(r, e, a) {
  let {
    reference: s,
    floating: l
  } = r;
  const u = r3(e),
    p = kIe(e),
    m = vIe(p),
    b = Q_(e),
    g = u === "y",
    _ = s.x + s.width / 2 - l.width / 2,
    k = s.y + s.height / 2 - l.height / 2,
    x = s[m] / 2 - l[m] / 2;
  let C;
  switch (b) {
    case "top":
      C = {
        x: _,
        y: s.y - l.height
      };
      break;
    case "bottom":
      C = {
        x: _,
        y: s.y + s.height
      };
      break;
    case "right":
      C = {
        x: s.x + s.width,
        y: k
      };
      break;
    case "left":
      C = {
        x: s.x - l.width,
        y: k
      };
      break;
    default:
      C = {
        x: s.x,
        y: s.y
      };
  }
  const E = PS(e);
  return E && (C[p] += x * (E === "end" ? 1 : -1) * (a && g ? -1 : 1)), C;
}
async function Atr(r, e) {
  var a;
  e === void 0 && (e = {});
  const {
      x: s,
      y: l,
      platform: u,
      rects: p,
      elements: m,
      strategy: b
    } = r,
    {
      boundary: g = "clippingAncestors",
      rootBoundary: _ = "viewport",
      elementContext: k = "floating",
      altBoundary: x = !1,
      padding: C = 0
    } = FT(e, r),
    E = JTt(C),
    $ = m[x ? k === "floating" ? "reference" : "floating" : k],
    I = BY(await u.getClippingRect({
      element: (a = await (u.isElement == null ? void 0 : u.isElement($))) == null || a ? $ : $.contextElement || (await (u.getDocumentElement == null ? void 0 : u.getDocumentElement(m.floating))),
      boundary: g,
      rootBoundary: _,
      strategy: b
    })),
    R = k === "floating" ? {
      x: s,
      y: l,
      width: p.floating.width,
      height: p.floating.height
    } : p.reference,
    M = await (u.getOffsetParent == null ? void 0 : u.getOffsetParent(m.floating)),
    P = (await (u.isElement == null ? void 0 : u.isElement(M))) && (await (u.getScale == null ? void 0 : u.getScale(M))) || {
      x: 1,
      y: 1
    },
    j = BY(u.convertOffsetParentRelativeRectToViewportRelativeRect ? await u.convertOffsetParentRelativeRectToViewportRelativeRect({
      elements: m,
      rect: R,
      offsetParent: M,
      strategy: b
    }) : R);
  return {
    top: (I.top - j.top + E.top) / P.y,
    bottom: (j.bottom - I.bottom + E.bottom) / P.y,
    left: (I.left - j.left + E.left) / P.x,
    right: (j.right - I.right + E.right) / P.x
  };
}
async function Ttr(r, e) {
  const {
      placement: a,
      platform: s,
      elements: l
    } = r,
    u = await (s.isRTL == null ? void 0 : s.isRTL(l.floating)),
    p = Q_(a),
    m = PS(a),
    b = r3(a) === "y",
    g = l$t.has(p) ? -1 : 1,
    _ = u && b ? -1 : 1,
    k = FT(e, r);
  let {
    mainAxis: x,
    crossAxis: C,
    alignmentAxis: E
  } = typeof k == "number" ? {
    mainAxis: k,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: k.mainAxis || 0,
    crossAxis: k.crossAxis || 0,
    alignmentAxis: k.alignmentAxis
  };
  return m && typeof E == "number" && (C = m === "end" ? E * -1 : E), b ? {
    x: C * _,
    y: x * g
  } : {
    x: x * g,
    y: C * _
  };
}
var $tr,
  Itr,
  Ntr,
  l$t,
  Rtr,
  Mtr,
  Ptr,
  jtr,
  bxi = Te({
    "floating-ui.core.mjs"() {
      FS(), FS(), i(c$t, "computeCoordsFromPlacement"), i(Atr, "detectOverflow"), $tr = 50, Itr = i(async (r, e, a) => {
        const {
            placement: s = "bottom",
            strategy: l = "absolute",
            middleware: u = [],
            platform: p
          } = a,
          m = p.detectOverflow ? p : {
            ...p,
            detectOverflow: Atr
          },
          b = await (p.isRTL == null ? void 0 : p.isRTL(e));
        let g = await p.getElementRects({
            reference: r,
            floating: e,
            strategy: l
          }),
          {
            x: _,
            y: k
          } = c$t(g, s, b),
          x = s,
          C = 0;
        const E = {};
        for (let A = 0; A < u.length; A++) {
          const $ = u[A];
          if (!$) continue;
          const {
              name: I,
              fn: R
            } = $,
            {
              x: M,
              y: P,
              data: j,
              reset: L
            } = await R({
              x: _,
              y: k,
              initialPlacement: s,
              placement: x,
              strategy: l,
              middlewareData: E,
              rects: g,
              platform: m,
              elements: {
                reference: r,
                floating: e
              }
            });
          _ = M ?? _, k = P ?? k, E[I] = {
            ...E[I],
            ...j
          }, L && C < $tr && (C++, typeof L == "object" && (L.placement && (x = L.placement), L.rects && (g = L.rects === !0 ? await p.getElementRects({
            reference: r,
            floating: e,
            strategy: l
          }) : L.rects), {
            x: _,
            y: k
          } = c$t(g, x, b)), A = -1);
        }
        return {
          x: _,
          y: k,
          placement: x,
          strategy: l,
          middlewareData: E
        };
      }, "computePosition"), Ntr = i(function (r) {
        return r === void 0 && (r = {}), {
          name: "flip",
          options: r,
          async fn(e) {
            var a, s;
            const {
                placement: l,
                middlewareData: u,
                rects: p,
                initialPlacement: m,
                platform: b,
                elements: g
              } = e,
              {
                mainAxis: _ = !0,
                crossAxis: k = !0,
                fallbackPlacements: x,
                fallbackStrategy: C = "bestFit",
                fallbackAxisSideDirection: E = "none",
                flipAlignment: A = !0,
                ...$
              } = FT(r, e);
            if ((a = u.arrow) != null && a.alignmentOffset) return {};
            const I = Q_(l),
              R = r3(m),
              M = Q_(m) === m,
              P = await (b.isRTL == null ? void 0 : b.isRTL(g.floating)),
              j = x || (M || !A ? [Fme(m)] : itr(m)),
              L = E !== "none";
            !x && L && j.push(...otr(m, A, E, P));
            const z = [m, ...j],
              B = await b.detectOverflow(e, $),
              F = [];
            let q = ((s = u.flip) == null ? void 0 : s.overflows) || [];
            if (_ && F.push(B[I]), k) {
              const K = rtr(l, p, P);
              F.push(B[K[0]], B[K[1]]);
            }
            if (q = [...q, {
              placement: l,
              overflows: F
            }], !F.every(K => K <= 0)) {
              var H, Z;
              const K = (((H = u.flip) == null ? void 0 : H.index) || 0) + 1,
                X = z[K];
              if (X && (!(k === "alignment" ? R !== r3(X) : !1) || q.every(ne => r3(ne.placement) === R ? ne.overflows[0] > 0 : !0))) return {
                data: {
                  index: K,
                  overflows: q
                },
                reset: {
                  placement: X
                }
              };
              let J = (Z = q.filter(te => te.overflows[0] <= 0).sort((te, ne) => te.overflows[1] - ne.overflows[1])[0]) == null ? void 0 : Z.placement;
              if (!J) switch (C) {
                case "bestFit":
                  {
                    var V;
                    const te = (V = q.filter(ne => {
                      if (L) {
                        const ie = r3(ne.placement);
                        return ie === R || ie === "y";
                      }
                      return !0;
                    }).map(ne => [ne.placement, ne.overflows.filter(ie => ie > 0).reduce((ie, W) => ie + W, 0)]).sort((ne, ie) => ne[1] - ie[1])[0]) == null ? void 0 : V[0];
                    te && (J = te);
                    break;
                  }
                case "initialPlacement":
                  J = m;
                  break;
              }
              if (l !== J) return {
                reset: {
                  placement: J
                }
              };
            }
            return {};
          }
        };
      }, "flip"), l$t = new Set(["left", "top"]), i(Ttr, "convertValueToCoords"), Rtr = i(function (r) {
        return r === void 0 && (r = 0), {
          name: "offset",
          options: r,
          async fn(e) {
            var a, s;
            const {
                x: l,
                y: u,
                placement: p,
                middlewareData: m
              } = e,
              b = await Ttr(e, r);
            return p === ((a = m.offset) == null ? void 0 : a.placement) && (s = m.arrow) != null && s.alignmentOffset ? {} : {
              x: l + b.x,
              y: u + b.y,
              data: {
                ...b,
                placement: p
              }
            };
          }
        };
      }, "offset"), Mtr = i(function (r) {
        return r === void 0 && (r = {}), {
          name: "shift",
          options: r,
          async fn(e) {
            const {
                x: a,
                y: s,
                placement: l,
                platform: u
              } = e,
              {
                mainAxis: p = !0,
                crossAxis: m = !1,
                limiter: b = {
                  fn: i(R => {
                    let {
                      x: M,
                      y: P
                    } = R;
                    return {
                      x: M,
                      y: P
                    };
                  }, "fn")
                },
                ...g
              } = FT(r, e),
              _ = {
                x: a,
                y: s
              },
              k = await u.detectOverflow(e, g),
              x = r3(l),
              C = _Ie(x);
            let E = _[C],
              A = _[x];
            const $ = i((R, M) => YTt(M + k[R === "y" ? "top" : "left"], M, M - k[R === "y" ? "bottom" : "right"]), "clampCoord");
            p && (E = $(C, E)), m && (A = $(x, A));
            const I = b.fn({
              ...e,
              [C]: E,
              [x]: A
            });
            return {
              ...I,
              data: {
                x: I.x - a,
                y: I.y - s,
                enabled: {
                  [C]: p,
                  [x]: m
                }
              }
            };
          }
        };
      }, "shift"), Ptr = i(function (r) {
        return r === void 0 && (r = {}), {
          options: r,
          fn(e) {
            var a, s;
            const {
                x: l,
                y: u,
                placement: p,
                rects: m,
                middlewareData: b
              } = e,
              {
                offset: g = 0,
                mainAxis: _ = !0,
                crossAxis: k = !0
              } = FT(r, e),
              x = {
                x: l,
                y: u
              },
              C = r3(p),
              E = _Ie(C);
            let A = x[E],
              $ = x[C];
            const I = FT(g, e),
              R = typeof I == "number" ? {
                mainAxis: I,
                crossAxis: 0
              } : {
                mainAxis: (a = I.mainAxis) != null ? a : 0,
                crossAxis: (s = I.crossAxis) != null ? s : 0
              };
            if (_) {
              const j = E === "y" ? "height" : "width",
                L = m.reference[E] - m.floating[j] + R.mainAxis,
                z = m.reference[E] + m.reference[j] - R.mainAxis;
              A < L ? A = L : A > z && (A = z);
            }
            if (k) {
              var M, P;
              const j = E === "y" ? "width" : "height",
                L = l$t.has(Q_(p)),
                z = m.reference[C] - m.floating[j] + (L && ((M = b.offset) == null ? void 0 : M[C]) || 0) + (L ? 0 : R.crossAxis),
                B = m.reference[C] + m.reference[j] + (L ? 0 : ((P = b.offset) == null ? void 0 : P[C]) || 0) - (L ? R.crossAxis : 0);
              $ < z ? $ = z : $ > B && ($ = B);
            }
            return {
              [E]: A,
              [C]: $
            };
          }
        };
      }, "limitShift"), jtr = i(function (r) {
        return r === void 0 && (r = {}), {
          name: "size",
          options: r,
          async fn(e) {
            const {
                placement: a,
                rects: s,
                platform: l,
                elements: u
              } = e,
              {
                apply: p = i(() => {}, "apply"),
                ...m
              } = FT(r, e),
              b = await l.detectOverflow(e, m),
              g = Q_(a),
              _ = PS(a),
              k = r3(a) === "y",
              {
                width: x,
                height: C
              } = s.floating;
            let E, A;
            g === "top" || g === "bottom" ? (E = g, A = _ === ((await (l.isRTL == null ? void 0 : l.isRTL(u.floating))) ? "start" : "end") ? "left" : "right") : (A = g, E = _ === "end" ? "top" : "bottom");
            const $ = C - b.top - b.bottom,
              I = x - b.left - b.right,
              R = _B(C - b[E], $),
              M = _B(x - b[A], I),
              P = e.middlewareData.shift,
              j = !P;
            let L = R,
              z = M;
            P != null && P.enabled.x && (z = I), P != null && P.enabled.y && (L = $), j && !_ && (k ? z = x - 2 * jS(b.left, b.right) : L = C - 2 * jS(b.top, b.bottom)), await p({
              ...e,
              availableWidth: z,
              availableHeight: L
            });
            const B = await l.getDimensions(u.floating);
            return x !== B.width || C !== B.height ? {
              reset: {
                rects: !0
              }
            } : {};
          }
        };
      }, "size");
    }
  });
function u$t(r) {
  const e = _0(r);
  let a = parseFloat(e.width) || 0,
    s = parseFloat(e.height) || 0;
  const l = bc(r),
    u = l ? r.offsetWidth : a,
    p = l ? r.offsetHeight : s,
    m = vB(a) !== u || vB(s) !== p;
  return m && (a = u, s = p), {
    width: a,
    height: s,
    $: m
  };
}
function SIe(r) {
  return Bo(r) ? r : r.contextElement;
}
function kB(r) {
  const e = SIe(r);
  if (!bc(e)) return DS(1);
  const a = e.getBoundingClientRect(),
    {
      width: s,
      height: l,
      $: u
    } = u$t(e);
  let p = (u ? vB(a.width) : a.width) / s,
    m = (u ? vB(a.height) : a.height) / l;
  return (!p || !Number.isFinite(p)) && (p = 1), (!m || !Number.isFinite(m)) && (m = 1), {
    x: p,
    y: m
  };
}
function d$t(r) {
  const e = nd(r);
  return !Lme() || !e.visualViewport ? Ztr : {
    x: e.visualViewport.offsetLeft,
    y: e.visualViewport.offsetTop
  };
}
function Ltr(r, e, a) {
  return e === void 0 && (e = !1), !!a && e && a === nd(r);
}
function oP(r, e, a, s) {
  e === void 0 && (e = !1), a === void 0 && (a = !1);
  const l = r.getBoundingClientRect(),
    u = SIe(r);
  let p = DS(1);
  e && (s ? Bo(s) && (p = kB(s)) : p = kB(r));
  const m = Ltr(u, a, s) ? d$t(u) : DS(0);
  let b = (l.left + m.x) / p.x,
    g = (l.top + m.y) / p.y,
    _ = l.width / p.x,
    k = l.height / p.y;
  if (u && s) {
    const x = nd(u),
      C = Bo(s) ? nd(s) : s;
    let E = x,
      A = yIe(E);
    for (; A && C !== E;) {
      const $ = kB(A),
        I = A.getBoundingClientRect(),
        R = _0(A),
        M = I.left + (A.clientLeft + parseFloat(R.paddingLeft)) * $.x,
        P = I.top + (A.clientTop + parseFloat(R.paddingTop)) * $.y;
      b *= $.x, g *= $.y, _ *= $.x, k *= $.y, b += M, g += P, E = nd(A), A = yIe(E);
    }
  }
  return BY({
    width: _,
    height: k,
    x: b,
    y: g
  });
}
function Ome(r, e) {
  const a = Dme(r).scrollLeft;
  return e ? e.left + a : oP(NS(r)).left + a;
}
function p$t(r, e) {
  const a = r.getBoundingClientRect(),
    s = a.left + e.scrollLeft - Ome(r, a),
    l = a.top + e.scrollTop;
  return {
    x: s,
    y: l
  };
}
function Dtr(r) {
  let {
    elements: e,
    rect: a,
    offsetParent: s,
    strategy: l
  } = r;
  const u = l === "fixed",
    p = NS(s),
    m = e ? jme(e.floating) : !1;
  if (s === p || m && u) return a;
  let b = {
      scrollLeft: 0,
      scrollTop: 0
    },
    g = DS(1);
  const _ = DS(0),
    k = bc(s);
  if ((k || !u) && ((Mg(s) !== "body" || OY(p)) && (b = Dme(s)), k)) {
    const C = oP(s);
    g = kB(s), _.x = C.x + s.clientLeft, _.y = C.y + s.clientTop;
  }
  const x = p && !k && !u ? p$t(p, b) : DS(0);
  return {
    width: a.width * g.x,
    height: a.height * g.y,
    x: a.x * g.x - b.scrollLeft * g.x + _.x + x.x,
    y: a.y * g.y - b.scrollTop * g.y + _.y + x.y
  };
}
function Ftr(r) {
  return r.getClientRects ? Array.from(r.getClientRects()) : [];
}
function Otr(r) {
  const e = Dme(r),
    a = r.ownerDocument.body,
    s = jS(r.scrollWidth, r.clientWidth, a.scrollWidth, a.clientWidth),
    l = jS(r.scrollHeight, r.clientHeight, a.scrollHeight, a.clientHeight);
  let u = -e.scrollLeft + Ome(r);
  const p = -e.scrollTop;
  return _0(a).direction === "rtl" && (u += jS(r.clientWidth, a.clientWidth) - s), {
    width: s,
    height: l,
    x: u,
    y: p
  };
}
function ztr(r, e, a) {
  a === void 0 && (a = "viewport");
  const s = a === "layoutViewport",
    l = nd(r),
    u = NS(r),
    p = l.visualViewport;
  let m = u.clientWidth,
    b = u.clientHeight,
    g = 0,
    _ = 0;
  if (p) {
    const x = !Lme() || e === "fixed";
    s ? x || (g = -p.offsetLeft, _ = -p.offsetTop) : (m = p.width, b = p.height, x && (g = p.offsetLeft, _ = p.offsetTop));
  }
  if (Ome(u) <= 0) {
    const x = u.ownerDocument,
      C = x.body,
      E = getComputedStyle(C),
      A = x.compatMode === "CSS1Compat" && parseFloat(E.marginLeft) + parseFloat(E.marginRight) || 0,
      $ = Math.abs(u.clientWidth - C.clientWidth - A),
      I = getComputedStyle(u).scrollbarGutter === "stable both-edges" ? $ / 2 : $;
    I <= Ktr && (m -= I);
  }
  return {
    width: m,
    height: b,
    x: g,
    y: _
  };
}
function Btr(r, e) {
  const a = oP(r, !0, e === "fixed"),
    s = a.top + r.clientTop,
    l = a.left + r.clientLeft,
    u = kB(r),
    p = r.clientWidth * u.x,
    m = r.clientHeight * u.y,
    b = l * u.x,
    g = s * u.y;
  return {
    width: p,
    height: m,
    x: b,
    y: g
  };
}
function m$t(r, e, a) {
  let s;
  if (e === "viewport" || e === "layoutViewport") s = ztr(r, a, e);else if (e === "document") s = Otr(NS(r));else if (Bo(e)) s = Btr(e, a);else {
    const l = d$t(r);
    s = {
      x: e.x - l.x,
      y: e.y - l.y,
      width: e.width,
      height: e.height
    };
  }
  return BY(s);
}
function qtr(r, e) {
  const a = e.get(r);
  if (a) return a;
  let s = RS(r, [], !1).filter(m => Bo(m) && Mg(m) !== "body"),
    l = null;
  const u = _0(r).position === "fixed";
  let p = u ? n3(r) : r;
  for (; Bo(p) && !Y_(p);) {
    const m = _0(p),
      b = bIe(p),
      g = l ? l.position : u ? "fixed" : "";
    !b && (g === "fixed" || g === "absolute" && m.position === "static") ? s = s.filter(k => k !== p) : l = m, p = n3(p);
  }
  return e.set(r, s), s;
}
function Utr(r) {
  let {
    element: e,
    boundary: a,
    rootBoundary: s,
    strategy: l
  } = r;
  const p = [...(a === "clippingAncestors" ? jme(e) ? [] : qtr(e, this._c) : [].concat(a)), s],
    m = m$t(e, p[0], l);
  let b = m.top,
    g = m.right,
    _ = m.bottom,
    k = m.left;
  for (let x = 1; x < p.length; x++) {
    const C = m$t(e, p[x], l);
    b = jS(C.top, b), g = _B(C.right, g), _ = _B(C.bottom, _), k = jS(C.left, k);
  }
  return {
    width: g - k,
    height: _ - b,
    x: k,
    y: b
  };
}
function Gtr(r) {
  const {
    width: e,
    height: a
  } = u$t(r);
  return {
    width: e,
    height: a
  };
}
function Wtr(r, e, a) {
  const s = bc(e),
    l = NS(e),
    u = a === "fixed",
    p = oP(r, !0, u, e);
  let m = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const b = DS(0);
  if ((s || !u) && ((Mg(e) !== "body" || OY(l)) && (m = Dme(e)), s)) {
    const x = oP(e, !0, u, e);
    b.x = x.x + e.clientLeft, b.y = x.y + e.clientTop;
  }
  !s && l && (b.x = Ome(l));
  const g = l && !s && !u ? p$t(l, m) : DS(0),
    _ = p.left + m.scrollLeft - b.x - g.x,
    k = p.top + m.scrollTop - b.y - g.y;
  return {
    x: _,
    y: k,
    width: p.width,
    height: p.height
  };
}
function EIe(r) {
  return _0(r).position === "static";
}
function f$t(r, e) {
  if (!bc(r) || _0(r).position === "fixed") return null;
  if (e) return e(r);
  let a = r.offsetParent;
  return NS(r) === a && (a = a.ownerDocument.body), a;
}
function h$t(r, e) {
  const a = nd(r);
  if (jme(r)) return a;
  if (!bc(r)) {
    let l = n3(r);
    for (; l && !Y_(l);) {
      if (Bo(l) && !EIe(l)) return l;
      l = n3(l);
    }
    return a;
  }
  let s = f$t(r, e);
  for (; s && der(s) && EIe(s);) s = f$t(s, e);
  return s && Y_(s) && EIe(s) && !bIe(s) ? a : s || per(r) || a;
}
function Htr(r) {
  return _0(r).direction === "rtl";
}
function g$t(r, e) {
  return r.x === e.x && r.y === e.y && r.width === e.width && r.height === e.height;
}
function Vtr(r, e, a) {
  let s = null,
    l;
  const u = NS(r);
  function p() {
    var _;
    clearTimeout(l), (_ = s) == null || _.disconnect(), s = null;
  }
  i(p, "cleanup");
  function m(_, k) {
    _ === void 0 && (_ = !1), k === void 0 && (k = 1), p();
    const x = r.getBoundingClientRect(),
      {
        left: C,
        top: E,
        width: A,
        height: $
      } = x;
    if (_ || e(), !A || !$) return;
    const I = LS(E),
      R = LS(u.clientWidth - (C + A)),
      M = LS(u.clientHeight - (E + $)),
      P = LS(C),
      L = {
        rootMargin: -I + "px " + -R + "px " + -M + "px " + -P + "px",
        threshold: jS(0, _B(1, k)) || 1
      };
    let z = !0;
    function B(F) {
      const q = F[0].intersectionRatio;
      if (!g$t(x, r.getBoundingClientRect())) return m();
      if (q !== k) {
        if (!z) return m();
        q ? m(!1, q) : l = setTimeout(() => {
          m(!1, 1e-7);
        }, 1e3);
      }
      z = !1;
    }
    i(B, "handleObserve");
    try {
      s = new IntersectionObserver(B, {
        ...L,
        root: u.ownerDocument
      });
    } catch {
      s = new IntersectionObserver(B, L);
    }
    s.observe(r);
  }
  i(m, "refresh");
  const b = nd(r),
    g = i(() => m(a), "handleResize");
  return b.addEventListener("resize", g), m(!0), () => {
    b.removeEventListener("resize", g), p();
  };
}
function zme(r, e, a, s) {
  s === void 0 && (s = {});
  const {
      ancestorScroll: l = !0,
      ancestorResize: u = !0,
      elementResize: p = typeof ResizeObserver == "function",
      layoutShift: m = typeof IntersectionObserver == "function",
      animationFrame: b = !1
    } = s,
    g = SIe(r),
    _ = l || u ? [...(g ? RS(g) : []), ...(e ? RS(e) : [])] : [];
  _.forEach(I => {
    l && I.addEventListener("scroll", a), u && I.addEventListener("resize", a);
  });
  const k = g && m ? Vtr(g, a, u) : null;
  let x = -1,
    C = null;
  p && (C = new ResizeObserver(I => {
    let [R] = I;
    R && R.target === g && C && e && (C.unobserve(e), cancelAnimationFrame(x), x = requestAnimationFrame(() => {
      var M;
      (M = C) == null || M.observe(e);
    })), a();
  }), g && !b && C.observe(g), e && C.observe(e));
  let E,
    A = b ? oP(r) : null;
  b && $();
  function $() {
    const I = oP(r);
    A && !g$t(A, I) && a(), A = I, E = requestAnimationFrame($);
  }
  return i($, "frameLoop"), a(), () => {
    var I;
    _.forEach(R => {
      l && R.removeEventListener("scroll", a), u && R.removeEventListener("resize", a);
    }), k?.(), (I = C) == null || I.disconnect(), C = null, b && cancelAnimationFrame(E);
  };
}
var Ztr,
  Ktr,
  Xtr,
  b$t,
  Ytr,
  Jtr,
  Qtr,
  enr,
  tnr,
  nnr,
  rnr = Te({
    "floating-ui.dom.mjs"() {
      bxi(), FS(), ou(), ou(), i(u$t, "getCssDimensions"), i(SIe, "unwrapElement"), i(kB, "getScale"), Ztr = DS(0), i(d$t, "getVisualOffsets"), i(Ltr, "shouldAddVisualOffsets"), i(oP, "getBoundingClientRect"), i(Ome, "getWindowScrollBarX"), i(p$t, "getHTMLOffset"), i(Dtr, "convertOffsetParentRelativeRectToViewportRelativeRect"), i(Ftr, "getClientRects"), i(Otr, "getDocumentRect"), Ktr = 25, i(ztr, "getViewportRect"), i(Btr, "getInnerBoundingClientRect"), i(m$t, "getClientRectFromClippingAncestor"), i(qtr, "getClippingElementAncestors"), i(Utr, "getClippingRect"), i(Gtr, "getDimensions"), i(Wtr, "getRectRelativeToOffsetParent"), i(EIe, "isStaticPositioned"), i(f$t, "getTrueOffsetParent"), i(h$t, "getOffsetParent"), Xtr = i(async function (r) {
        const e = this.getOffsetParent || h$t,
          a = this.getDimensions,
          s = await a(r.floating);
        return {
          reference: Wtr(r.reference, await e(r.floating), r.strategy),
          floating: {
            x: 0,
            y: 0,
            width: s.width,
            height: s.height
          }
        };
      }, "getElementRects"), i(Htr, "isRTL"), b$t = {
        convertOffsetParentRelativeRectToViewportRelativeRect: Dtr,
        getDocumentElement: NS,
        getClippingRect: Utr,
        getOffsetParent: h$t,
        getElementRects: Xtr,
        getClientRects: Ftr,
        getDimensions: Gtr,
        getScale: kB,
        isElement: Bo,
        isRTL: Htr
      }, i(g$t, "rectsAreEqual"), i(Vtr, "observeMove"), i(zme, "autoUpdate"), Ytr = Rtr, Jtr = Mtr, Qtr = Ntr, enr = jtr, tnr = Ptr, nnr = i((r, e, a) => {
        const s = new Map(),
          l = a ?? {},
          u = {
            ...b$t,
            ...l.platform,
            _c: s
          };
        return Itr(r, e, {
          ...l,
          platform: u
        });
      }, "computePosition");
    }
  });
function Bme(r, e) {
  if (r === e) return !0;
  if (typeof r != typeof e) return !1;
  if (typeof r == "function" && r.toString() === e.toString()) return !0;
  let a, s, l;
  if (r && e && typeof r == "object") {
    if (Array.isArray(r)) {
      if (a = r.length, a !== e.length) return !1;
      for (s = a; s-- !== 0;) if (!Bme(r[s], e[s])) return !1;
      return !0;
    }
    if (l = Object.keys(r), a = l.length, a !== Object.keys(e).length) return !1;
    for (s = a; s-- !== 0;) if (!{}.hasOwnProperty.call(e, l[s])) return !1;
    for (s = a; s-- !== 0;) {
      const u = l[s];
      if (!(u === "_owner" && r.$$typeof) && !Bme(r[u], e[u])) return !1;
    }
    return !0;
  }
  return r !== r && e !== e;
}
function y$t(r) {
  return typeof window > "u" ? 1 : (r.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function w$t(r, e) {
  const a = y$t(r);
  return Math.round(e * a) / a;
}
function AIe(r) {
  const e = Ey.useRef(r);
  return qme(() => {
    e.current = r;
  }), e;
}