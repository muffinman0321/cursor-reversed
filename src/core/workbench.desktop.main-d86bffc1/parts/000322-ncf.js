async function ncf(e, t) {
  const {
      placement: n,
      platform: i,
      elements: r
    } = e,
    s = await (i.isRTL == null ? void 0 : i.isRTL(r.floating)),
    o = tX(n),
    a = Lee(n),
    c = Que(n) === "y",
    l = Qys.has(o) ? -1 : 1,
    u = s && c ? -1 : 1,
    h = e_e(t, e);
  let {
    mainAxis: p,
    crossAxis: g,
    alignmentAxis: f
  } = typeof h == "number" ? {
    mainAxis: h,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: h.mainAxis || 0,
    crossAxis: h.crossAxis || 0,
    alignmentAxis: h.alignmentAxis
  };
  return a && typeof f == "number" && (g = a === "end" ? f * -1 : f), c ? {
    x: g * u,
    y: p * l
  } : {
    x: p * l,
    y: g * u
  };
}
var jSl,
  VSl,
  qSl,
  zSl,
  KSl,
  YSl,
  XSl,
  Qys,
  ZSl,
  QSl,
  JSl,
  ekl,
  icf = W({
    "floating-ui.core.js"() {
      I(), TZe(), jSl = 50, VSl = async (e, t, n) => {
        const {
            placement: i = "bottom",
            strategy: r = "absolute",
            middleware: s = [],
            platform: o
          } = n,
          a = o.detectOverflow ? o : {
            ...o,
            detectOverflow: Jaf
          },
          c = await (o.isRTL == null ? void 0 : o.isRTL(t));
        let l = await o.getElementRects({
            reference: e,
            floating: t,
            strategy: r
          }),
          {
            x: u,
            y: h
          } = $Sl(l, i, c),
          p = i,
          g = 0;
        const f = {};
        for (let v = 0; v < s.length; v++) {
          const b = s[v];
          if (!b) continue;
          const {
              name: y,
              fn: w
            } = b,
            {
              x: E,
              y: x,
              data: A,
              reset: M
            } = await w({
              x: u,
              y: h,
              initialPlacement: i,
              placement: p,
              strategy: r,
              middlewareData: f,
              rects: l,
              platform: a,
              elements: {
                reference: e,
                floating: t
              }
            });
          u = E ?? u, h = x ?? h, f[y] = {
            ...f[y],
            ...A
          }, M && g < jSl && (g++, typeof M == "object" && (M.placement && (p = M.placement), M.rects && (l = M.rects === !0 ? await o.getElementRects({
            reference: e,
            floating: t,
            strategy: r
          }) : M.rects), {
            x: u,
            y: h
          } = $Sl(l, p, c)), v = -1);
        }
        return {
          x: u,
          y: h,
          placement: p,
          strategy: r,
          middlewareData: f
        };
      }, qSl = e => ({
        name: "arrow",
        options: e,
        async fn(t) {
          const {
              x: n,
              y: i,
              placement: r,
              rects: s,
              platform: o,
              elements: a,
              middlewareData: c
            } = t,
            {
              element: l,
              padding: u = 0
            } = e_e(e, t) || {};
          if (l == null) return {};
          const h = EAi(u),
            p = {
              x: n,
              y: i
            },
            g = wAi(r),
            f = kAi(g),
            v = await o.getDimensions(l),
            b = g === "y",
            y = b ? "top" : "left",
            w = b ? "bottom" : "right",
            E = b ? "clientHeight" : "clientWidth",
            x = s.reference[f] + s.reference[g] - p[g] - s.floating[f],
            A = p[g] - s.reference[g],
            M = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l));
          let D = M ? M[E] : 0;
          (!D || !(await (o.isElement == null ? void 0 : o.isElement(M)))) && (D = a.floating[E] || s.floating[f]);
          const L = x / 2 - A / 2,
            O = D / 2 - v[f] / 2 - 1,
            F = t_e(h[y], O),
            H = t_e(h[w], O),
            B = D - v[f] - H,
            G = D / 2 - v[f] / 2 + L,
            j = mys(F, G, B),
            q = !c.arrow && Lee(r) != null && G !== j && s.reference[f] / 2 - (G < F ? F : H) - v[f] / 2 < 0,
            z = q ? G < F ? G - F : G - B : 0;
          return {
            [g]: p[g] + z,
            data: {
              [g]: j,
              centerOffset: G - j - z,
              ...(q && {
                alignmentOffset: z
              })
            },
            reset: q
          };
        }
      }), zSl = function (e) {
        return e === void 0 && (e = {}), {
          name: "autoPlacement",
          options: e,
          async fn(t) {
            var n, i, r;
            const {
                rects: s,
                middlewareData: o,
                placement: a,
                platform: c,
                elements: l
              } = t,
              {
                crossAxis: u = !1,
                alignment: h,
                allowedPlacements: p = _ys,
                autoAlignment: g = !0,
                ...f
              } = e_e(e, t),
              v = h !== void 0 || p === _ys ? ecf(h || null, g, p) : p,
              b = ((n = o.autoPlacement) == null ? void 0 : n.index) || 0,
              y = v[b];
            if (y == null) return {};
            if (a !== y) return {
              reset: {
                placement: v[0]
              }
            };
            const w = await c.detectOverflow(t, f),
              E = Eyl(y, s, await (c.isRTL == null ? void 0 : c.isRTL(l.floating))),
              x = [w[tX(y)], w[E[0]], w[E[1]]],
              A = [...(((i = o.autoPlacement) == null ? void 0 : i.overflows) || []), {
                placement: y,
                overflows: x
              }],
              M = v[b + 1];
            if (M) return {
              data: {
                index: b + 1,
                overflows: A
              },
              reset: {
                placement: M
              }
            };
            const D = A.map(F => {
                const H = Lee(F.placement);
                return [F.placement, H && u ? F.overflows.slice(0, 2).reduce((B, G) => B + G, 0) : F.overflows[0], F.overflows];
              }).sort((F, H) => F[1] - H[1]),
              O = ((r = D.filter(F => F[2].slice(0, Lee(F[0]) ? 2 : 3).every(H => H <= 0))[0]) == null ? void 0 : r[0]) || D[0][0];
            return O !== a ? {
              data: {
                index: b + 1,
                overflows: A
              },
              reset: {
                placement: O
              }
            } : {};
          }
        };
      }, KSl = function (e) {
        return e === void 0 && (e = {}), {
          name: "flip",
          options: e,
          async fn(t) {
            var n, i;
            const {
                placement: r,
                middlewareData: s,
                rects: o,
                initialPlacement: a,
                platform: c,
                elements: l
              } = t,
              {
                mainAxis: u = !0,
                crossAxis: h = !0,
                fallbackPlacements: p,
                fallbackStrategy: g = "bestFit",
                fallbackAxisSideDirection: f = "none",
                flipAlignment: v = !0,
                ...b
              } = e_e(e, t);
            if ((n = s.arrow) != null && n.alignmentOffset) return {};
            const y = tX(r),
              w = Que(a),
              E = tX(a) === a,
              x = await (c.isRTL == null ? void 0 : c.isRTL(l.floating)),
              A = p || (E || !v ? [TAi(a)] : naf(a)),
              M = f !== "none";
            !p && M && A.push(...raf(a, v, f, x));
            const D = [a, ...A],
              L = await c.detectOverflow(t, b),
              O = [];
            let F = ((i = s.flip) == null ? void 0 : i.overflows) || [];
            if (u && O.push(L[y]), h) {
              const j = Eyl(r, o, x);
              O.push(L[j[0]], L[j[1]]);
            }
            if (F = [...F, {
              placement: r,
              overflows: O
            }], !O.every(j => j <= 0)) {
              var H, B;
              const j = (((H = s.flip) == null ? void 0 : H.index) || 0) + 1,
                q = D[j];
              if (q && (!(h === "alignment" ? w !== Que(q) : !1) || F.every(Z => Que(Z.placement) === w ? Z.overflows[0] > 0 : !0))) return {
                data: {
                  index: j,
                  overflows: F
                },
                reset: {
                  placement: q
                }
              };
              let z = (B = F.filter(Y => Y.overflows[0] <= 0).sort((Y, Z) => Y.overflows[1] - Z.overflows[1])[0]) == null ? void 0 : B.placement;
              if (!z) switch (g) {
                case "bestFit":
                  {
                    var G;
                    const Y = (G = F.filter(Z => {
                      if (M) {
                        const X = Que(Z.placement);
                        return X === w || X === "y";
                      }
                      return !0;
                    }).map(Z => [Z.placement, Z.overflows.filter(X => X > 0).reduce((X, K) => X + K, 0)]).sort((Z, X) => Z[1] - X[1])[0]) == null ? void 0 : G[0];
                    Y && (z = Y);
                    break;
                  }
                case "initialPlacement":
                  z = a;
                  break;
              }
              if (r !== z) return {
                reset: {
                  placement: z
                }
              };
            }
            return {};
          }
        };
      }, YSl = function (e) {
        return e === void 0 && (e = {}), {
          name: "hide",
          options: e,
          async fn(t) {
            const {
                rects: n,
                platform: i
              } = t,
              {
                strategy: r = "referenceHidden",
                ...s
              } = e_e(e, t);
            switch (r) {
              case "referenceHidden":
                {
                  const o = await i.detectOverflow(t, {
                      ...s,
                      elementContext: "reference"
                    }),
                    a = HSl(o, n.reference);
                  return {
                    data: {
                      referenceHiddenOffsets: a,
                      referenceHidden: WSl(a)
                    }
                  };
                }
              case "escaped":
                {
                  const o = await i.detectOverflow(t, {
                      ...s,
                      altBoundary: !0
                    }),
                    a = HSl(o, n.floating);
                  return {
                    data: {
                      escapedOffsets: a,
                      escaped: WSl(a)
                    }
                  };
                }
              default:
                return {};
            }
          }
        };
      }, XSl = function (e) {
        return e === void 0 && (e = {}), {
          name: "inline",
          options: e,
          async fn(t) {
            const {
                placement: n,
                elements: i,
                rects: r,
                platform: s,
                strategy: o
              } = t,
              {
                padding: a = 2,
                x: c,
                y: l
              } = e_e(e, t),
              u = Array.from((await (s.getClientRects == null ? void 0 : s.getClientRects(i.reference))) || []);
            if (!u.length) return {};
            const h = tcf(u),
              p = Z6e(GSl(u)),
              g = EAi(a);
            function f() {
              if (h.length === 2 && (h[0].left > h[1].right || h[1].left > h[0].right) && c != null && l != null) return h.find(b => c > b.left - g.left && c < b.right + g.right && l > b.top - g.top && l < b.bottom + g.bottom) || p;
              if (h.length >= 2) {
                if (Que(n) === "y") {
                  const M = h[0],
                    D = h[h.length - 1],
                    L = tX(n) === "top",
                    O = M.top,
                    F = D.bottom,
                    H = L ? M.left : D.left,
                    B = L ? M.right : D.right;
                  return Z6e({
                    x: H,
                    y: O,
                    width: B - H,
                    height: F - O
                  });
                }
                const b = tX(n) === "left",
                  y = Jue(...h.map(M => M.right)),
                  w = t_e(...h.map(M => M.left)),
                  E = h.filter(M => b ? M.left === w : M.right === y),
                  x = E[0].top,
                  A = E[E.length - 1].bottom;
                return Z6e({
                  x: w,
                  y: x,
                  width: y - w,
                  height: A - x
                });
              }
              return p;
            }
            const v = await s.getElementRects({
              reference: {
                getBoundingClientRect: f
              },
              floating: i.floating,
              strategy: o
            });
            return r.reference.x !== v.reference.x || r.reference.y !== v.reference.y || r.reference.width !== v.reference.width || r.reference.height !== v.reference.height ? {
              reset: {
                rects: v
              }
            } : {};
          }
        };
      }, Qys = new Set(["left", "top"]), ZSl = function (e) {
        return e === void 0 && (e = 0), {
          name: "offset",
          options: e,
          async fn(t) {
            var n, i;
            const {
                x: r,
                y: s,
                placement: o,
                middlewareData: a
              } = t,
              c = await ncf(t, e);
            return o === ((n = a.offset) == null ? void 0 : n.placement) && (i = a.arrow) != null && i.alignmentOffset ? {} : {
              x: r + c.x,
              y: s + c.y,
              data: {
                ...c,
                placement: o
              }
            };
          }
        };
      }, QSl = function (e) {
        return e === void 0 && (e = {}), {
          name: "shift",
          options: e,
          async fn(t) {
            const {
                x: n,
                y: i,
                placement: r,
                platform: s
              } = t,
              {
                mainAxis: o = !0,
                crossAxis: a = !1,
                limiter: c = {
                  fn: w => {
                    let {
                      x: E,
                      y: x
                    } = w;
                    return {
                      x: E,
                      y: x
                    };
                  }
                },
                ...l
              } = e_e(e, t),
              u = {
                x: n,
                y: i
              },
              h = await s.detectOverflow(t, l),
              p = Que(r),
              g = gys(p);
            let f = u[g],
              v = u[p];
            const b = (w, E) => mys(E + h[w === "y" ? "top" : "left"], E, E - h[w === "y" ? "bottom" : "right"]);
            o && (f = b(g, f)), a && (v = b(p, v));
            const y = c.fn({
              ...t,
              [g]: f,
              [p]: v
            });
            return {
              ...y,
              data: {
                x: y.x - n,
                y: y.y - i,
                enabled: {
                  [g]: o,
                  [p]: a
                }
              }
            };
          }
        };
      }, JSl = function (e) {
        return e === void 0 && (e = {}), {
          options: e,
          fn(t) {
            var n, i;
            const {
                x: r,
                y: s,
                placement: o,
                rects: a,
                middlewareData: c
              } = t,
              {
                offset: l = 0,
                mainAxis: u = !0,
                crossAxis: h = !0
              } = e_e(e, t),
              p = {
                x: r,
                y: s
              },
              g = Que(o),
              f = gys(g);
            let v = p[f],
              b = p[g];
            const y = e_e(l, t),
              w = typeof y == "number" ? {
                mainAxis: y,
                crossAxis: 0
              } : {
                mainAxis: (n = y.mainAxis) != null ? n : 0,
                crossAxis: (i = y.crossAxis) != null ? i : 0
              };
            if (u) {
              const A = f === "y" ? "height" : "width",
                M = a.reference[f] - a.floating[A] + w.mainAxis,
                D = a.reference[f] + a.reference[A] - w.mainAxis;
              v < M ? v = M : v > D && (v = D);
            }
            if (h) {
              var E, x;
              const A = f === "y" ? "width" : "height",
                M = Qys.has(tX(o)),
                D = a.reference[g] - a.floating[A] + (M && ((E = c.offset) == null ? void 0 : E[g]) || 0) + (M ? 0 : w.crossAxis),
                L = a.reference[g] + a.reference[A] + (M ? 0 : ((x = c.offset) == null ? void 0 : x[g]) || 0) - (M ? w.crossAxis : 0);
              b < D ? b = D : b > L && (b = L);
            }
            return {
              [f]: v,
              [g]: b
            };
          }
        };
      }, ekl = function (e) {
        return e === void 0 && (e = {}), {
          name: "size",
          options: e,
          async fn(t) {
            const {
                placement: n,
                rects: i,
                platform: r,
                elements: s
              } = t,
              {
                apply: o = () => {},
                ...a
              } = e_e(e, t),
              c = await r.detectOverflow(t, a),
              l = tX(n),
              u = Lee(n),
              h = Que(n) === "y",
              {
                width: p,
                height: g
              } = i.floating;
            let f, v;
            l === "top" || l === "bottom" ? (f = l, v = u === ((await (r.isRTL == null ? void 0 : r.isRTL(s.floating))) ? "start" : "end") ? "left" : "right") : (v = l, f = u === "end" ? "top" : "bottom");
            const b = g - c.top - c.bottom,
              y = p - c.left - c.right,
              w = t_e(g - c[f], b),
              E = t_e(p - c[v], y),
              x = t.middlewareData.shift,
              A = !x;
            let M = w,
              D = E;
            x != null && x.enabled.x && (D = y), x != null && x.enabled.y && (M = b), A && !u && (h ? D = p - 2 * Jue(c.left, c.right) : M = g - 2 * Jue(c.top, c.bottom)), await o({
              ...t,
              availableWidth: D,
              availableHeight: M
            });
            const L = await r.getDimensions(s.floating);
            return p !== L.width || g !== L.height ? {
              reset: {
                rects: !0
              }
            } : {};
          }
        };
      };
    }
  });
function tkl(e) {
  const t = zY(e);
  let n = parseFloat(t.width) || 0,
    i = parseFloat(t.height) || 0;
  const r = Uk(e),
    s = r ? e.offsetWidth : n,
    o = r ? e.offsetHeight : i,
    a = C_t(n) !== s || C_t(i) !== o;
  return a && (n = s, i = o), {
    width: n,
    height: i,
    $: a
  };
}
function Jys(e) {
  return R_(e) ? e : e.contextElement;
}
function u4t(e) {
  const t = Jys(e);
  if (!Uk(t)) return yDe(1);
  const n = t.getBoundingClientRect(),
    {
      width: i,
      height: r,
      $: s
    } = tkl(t);
  let o = (s ? C_t(n.width) : n.width) / i,
    a = (s ? C_t(n.height) : n.height) / r;
  return (!o || !Number.isFinite(o)) && (o = 1), (!a || !Number.isFinite(a)) && (a = 1), {
    x: o,
    y: a
  };
}
function nkl(e) {
  const t = kA(e);
  return !tIi() || !t.visualViewport ? ckl : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function rcf(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === kA(e);
}
function F_t(e, t, n, i) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const r = e.getBoundingClientRect(),
    s = Jys(e);
  let o = yDe(1);
  t && (i ? R_(i) && (o = u4t(i)) : o = u4t(e));
  const a = rcf(s, n, i) ? nkl(s) : yDe(0);
  let c = (r.left + a.x) / o.x,
    l = (r.top + a.y) / o.y,
    u = r.width / o.x,
    h = r.height / o.y;
  if (s && i) {
    const p = kA(s),
      g = R_(i) ? kA(i) : i;
    let f = p,
      v = ufs(f);
    for (; v && g !== f;) {
      const b = u4t(v),
        y = v.getBoundingClientRect(),
        w = zY(v),
        E = y.left + (v.clientLeft + parseFloat(w.paddingLeft)) * b.x,
        x = y.top + (v.clientTop + parseFloat(w.paddingTop)) * b.y;
      c *= b.x, l *= b.y, u *= b.x, h *= b.y, c += E, l += x, f = kA(v), v = ufs(f);
    }
  }
  return Z6e({
    width: u,
    height: h,
    x: c,
    y: l
  });
}
function XAi(e, t) {
  const n = nIi(e).scrollLeft;
  return t ? t.left + n : F_t(P6e(e)).left + n;
}
function ikl(e, t) {
  const n = e.getBoundingClientRect(),
    i = n.left + t.scrollLeft - XAi(e, n),
    r = n.top + t.scrollTop;
  return {
    x: i,
    y: r
  };
}
function scf(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: i,
    strategy: r
  } = e;
  const s = r === "fixed",
    o = P6e(i),
    a = t ? eIi(t.floating) : !1;
  if (i === o || a && s) return n;
  let c = {
      scrollLeft: 0,
      scrollTop: 0
    },
    l = yDe(1);
  const u = yDe(0),
    h = Uk(i);
  if ((h || !s) && ((M$(i) !== "body" || sCn(o)) && (c = nIi(i)), h)) {
    const g = F_t(i);
    l = u4t(i), u.x = g.x + i.clientLeft, u.y = g.y + i.clientTop;
  }
  const p = o && !h && !s ? ikl(o, c) : yDe(0);
  return {
    width: n.width * l.x,
    height: n.height * l.y,
    x: n.x * l.x - c.scrollLeft * l.x + u.x + p.x,
    y: n.y * l.y - c.scrollTop * l.y + u.y + p.y
  };
}
function ocf(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function acf(e) {
  const t = nIi(e),
    n = e.ownerDocument.body,
    i = Jue(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth),
    r = Jue(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -t.scrollLeft + XAi(e);
  const o = -t.scrollTop;
  return zY(n).direction === "rtl" && (s += Jue(e.clientWidth, n.clientWidth) - i), {
    width: i,
    height: r,
    x: s,
    y: o
  };
}
function ccf(e, t, n) {
  n === void 0 && (n = "viewport");
  const i = n === "layoutViewport",
    r = kA(e),
    s = P6e(e),
    o = r.visualViewport;
  let a = s.clientWidth,
    c = s.clientHeight,
    l = 0,
    u = 0;
  if (o) {
    const p = !tIi() || t === "fixed";
    i ? p || (l = -o.offsetLeft, u = -o.offsetTop) : (a = o.width, c = o.height, p && (l = o.offsetLeft, u = o.offsetTop));
  }
  if (XAi(s) <= 0) {
    const p = s.ownerDocument,
      g = p.body,
      f = getComputedStyle(g),
      v = p.compatMode === "CSS1Compat" && parseFloat(f.marginLeft) + parseFloat(f.marginRight) || 0,
      b = Math.abs(s.clientWidth - g.clientWidth - v),
      y = getComputedStyle(s).scrollbarGutter === "stable both-edges" ? b / 2 : b;
    y <= lkl && (a -= y);
  }
  return {
    width: a,
    height: c,
    x: l,
    y: u
  };
}
function lcf(e, t) {
  const n = F_t(e, !0, t === "fixed"),
    i = n.top + e.clientTop,
    r = n.left + e.clientLeft,
    s = u4t(e),
    o = e.clientWidth * s.x,
    a = e.clientHeight * s.y,
    c = r * s.x,
    l = i * s.y;
  return {
    width: o,
    height: a,
    x: c,
    y: l
  };
}
function rkl(e, t, n) {
  let i;
  if (t === "viewport" || t === "layoutViewport") i = ccf(e, n, t);else if (t === "document") i = acf(P6e(e));else if (R_(t)) i = lcf(t, n);else {
    const r = nkl(e);
    i = {
      x: t.x - r.x,
      y: t.y - r.y,
      width: t.width,
      height: t.height
    };
  }
  return Z6e(i);
}
function ucf(e, t) {
  const n = t.get(e);
  if (n) return n;
  let i = dDe(e, [], !1).filter(a => R_(a) && M$(a) !== "body"),
    r = null;
  const s = zY(e).position === "fixed";
  let o = s ? Gve(e) : e;
  for (; R_(o) && !que(o);) {
    const a = zY(o),
      c = lfs(o),
      l = r ? r.position : s ? "fixed" : "";
    !c && (l === "fixed" || l === "absolute" && a.position === "static") ? i = i.filter(h => h !== o) : r = a, o = Gve(o);
  }
  return t.set(e, i), i;
}
function dcf(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: i,
    strategy: r
  } = e;
  const o = [...(n === "clippingAncestors" ? eIi(t) ? [] : ucf(t, this._c) : [].concat(n)), i],
    a = rkl(t, o[0], r);
  let c = a.top,
    l = a.right,
    u = a.bottom,
    h = a.left;
  for (let p = 1; p < o.length; p++) {
    const g = rkl(t, o[p], r);
    c = Jue(g.top, c), l = t_e(g.right, l), u = t_e(g.bottom, u), h = Jue(g.left, h);
  }
  return {
    width: l - h,
    height: u - c,
    x: h,
    y: c
  };
}
function hcf(e) {
  const {
    width: t,
    height: n
  } = tkl(e);
  return {
    width: t,
    height: n
  };
}
function pcf(e, t, n) {
  const i = Uk(t),
    r = P6e(t),
    s = n === "fixed",
    o = F_t(e, !0, s, t);
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const c = yDe(0);
  if ((i || !s) && ((M$(t) !== "body" || sCn(r)) && (a = nIi(t)), i)) {
    const p = F_t(t, !0, s, t);
    c.x = p.x + t.clientLeft, c.y = p.y + t.clientTop;
  }
  !i && r && (c.x = XAi(r));
  const l = r && !i && !s ? ikl(r, a) : yDe(0),
    u = o.left + a.scrollLeft - c.x - l.x,
    h = o.top + a.scrollTop - c.y - l.y;
  return {
    x: u,
    y: h,
    width: o.width,
    height: o.height
  };
}
function eSs(e) {
  return zY(e).position === "static";
}
function skl(e, t) {
  if (!Uk(e) || zY(e).position === "fixed") return null;
  if (t) return t(e);
  let n = e.offsetParent;
  return P6e(e) === n && (n = n.ownerDocument.body), n;
}
function okl(e, t) {
  const n = kA(e);
  if (eIi(e)) return n;
  if (!Uk(e)) {
    let r = Gve(e);
    for (; r && !que(r);) {
      if (R_(r) && !eSs(r)) return r;
      r = Gve(r);
    }
    return n;
  }
  let i = skl(e, t);
  for (; i && Cef(i) && eSs(i);) i = skl(i, t);
  return i && que(i) && eSs(i) && !lfs(i) ? n : i || Tef(e) || n;
}
function mcf(e) {
  return zY(e).direction === "rtl";
}
function akl(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function gcf(e, t, n) {
  let i = null,
    r;
  const s = P6e(e);
  function o() {
    var u;
    clearTimeout(r), (u = i) == null || u.disconnect(), i = null;
  }
  function a(u, h) {
    u === void 0 && (u = !1), h === void 0 && (h = 1), o();
    const p = e.getBoundingClientRect(),
      {
        left: g,
        top: f,
        width: v,
        height: b
      } = p;
    if (u || t(), !v || !b) return;
    const y = bDe(f),
      w = bDe(s.clientWidth - (g + v)),
      E = bDe(s.clientHeight - (f + b)),
      x = bDe(g),
      M = {
        rootMargin: -y + "px " + -w + "px " + -E + "px " + -x + "px",
        threshold: Jue(0, t_e(1, h)) || 1
      };
    let D = !0;
    function L(O) {
      const F = O[0].intersectionRatio;
      if (!akl(p, e.getBoundingClientRect())) return a();
      if (F !== h) {
        if (!D) return a();
        F ? a(!1, F) : r = setTimeout(() => {
          a(!1, 1e-7);
        }, 1e3);
      }
      D = !1;
    }
    try {
      i = new IntersectionObserver(L, {
        ...M,
        root: s.ownerDocument
      });
    } catch {
      i = new IntersectionObserver(L, M);
    }
    i.observe(e);
  }
  const c = kA(e),
    l = () => a(n);
  return c.addEventListener("resize", l), a(!0), () => {
    c.removeEventListener("resize", l), o();
  };
}
function L0n(e, t, n, i) {
  i === void 0 && (i = {});
  const {
      ancestorScroll: r = !0,
      ancestorResize: s = !0,
      elementResize: o = typeof ResizeObserver == "function",
      layoutShift: a = typeof IntersectionObserver == "function",
      animationFrame: c = !1
    } = i,
    l = Jys(e),
    u = r || s ? [...(l ? dDe(l) : []), ...(t ? dDe(t) : [])] : [];
  u.forEach(y => {
    r && y.addEventListener("scroll", n), s && y.addEventListener("resize", n);
  });
  const h = l && a ? gcf(l, n, s) : null;
  let p = -1,
    g = null;
  o && (g = new ResizeObserver(y => {
    let [w] = y;
    w && w.target === l && g && t && (g.unobserve(t), cancelAnimationFrame(p), p = requestAnimationFrame(() => {
      var E;
      (E = g) == null || E.observe(t);
    })), n();
  }), l && !c && g.observe(l), t && g.observe(t));
  let f,
    v = c ? F_t(e) : null;
  c && b();
  function b() {
    const y = F_t(e);
    v && !akl(v, y) && n(), v = y, f = requestAnimationFrame(b);
  }
  return n(), () => {
    var y;
    u.forEach(w => {
      r && w.removeEventListener("scroll", n), s && w.removeEventListener("resize", n);
    }), h?.(), (y = g) == null || y.disconnect(), g = null, c && cancelAnimationFrame(f);
  };
}
var ckl,
  lkl,
  ukl,
  tSs,
  ZAi,
  nSs,
  QAi,
  JAi,
  eRi,
  iSs,
  rSs,
  sSs,
  dkl,
  tRi,
  MZe = W({
    "floating-ui.dom.js"() {
      I(), icf(), TZe(), Uw(), ckl = yDe(0), lkl = 25, ukl = async function (e) {
        const t = this.getOffsetParent || okl,
          n = this.getDimensions,
          i = await n(e.floating);
        return {
          reference: pcf(e.reference, await t(e.floating), e.strategy),
          floating: {
            x: 0,
            y: 0,
            width: i.width,
            height: i.height
          }
        };
      }, tSs = {
        convertOffsetParentRelativeRectToViewportRelativeRect: scf,
        getDocumentElement: P6e,
        getClippingRect: dcf,
        getOffsetParent: okl,
        getElementRects: ukl,
        getClientRects: ocf,
        getDimensions: hcf,
        getScale: u4t,
        isElement: R_,
        isRTL: mcf
      }, ZAi = ZSl, nSs = zSl, QAi = QSl, JAi = KSl, eRi = ekl, iSs = YSl, rSs = qSl, sSs = XSl, dkl = JSl, tRi = (e, t, n) => {
        const i = new Map(),
          r = n ?? {},
          s = {
            ...tSs,
            ...r.platform,
            _c: i
          };
        return VSl(e, t, {
          ...r,
          platform: s
        });
      };
    }
  });
import * as iX from "./react-runtime/react/esm-index-production.js";
import { useLayoutEffect as fcf } from "./react-runtime/react/esm-index-production.js";
import * as vcf from "./react-runtime/react-dom/esm-index-production.js";
function nRi(e, t) {
  if (e === t) return !0;
  if (typeof e != typeof t) return !1;
  if (typeof e == "function" && e.toString() === t.toString()) return !0;
  let n, i, r;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (n = e.length, n !== t.length) return !1;
      for (i = n; i-- !== 0;) if (!nRi(e[i], t[i])) return !1;
      return !0;
    }
    if (r = Object.keys(e), n = r.length, n !== Object.keys(t).length) return !1;
    for (i = n; i-- !== 0;) if (!{}.hasOwnProperty.call(t, r[i])) return !1;
    for (i = n; i-- !== 0;) {
      const s = r[i];
      if (!(s === "_owner" && e.$$typeof) && !nRi(e[s], t[s])) return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function hkl(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function pkl(e, t) {
  const n = hkl(e);
  return Math.round(t * n) / n;
}
function oSs(e) {
  const t = iX.useRef(e);
  return N0n(() => {
    t.current = e;
  }), t;
}
function mkl(e) {
  e === void 0 && (e = {});
  const {
      placement: t = "bottom",
      strategy: n = "absolute",
      middleware: i = [],
      platform: r,
      elements: {
        reference: s,
        floating: o
      } = {},
      transform: a = !0,
      whileElementsMounted: c,
      open: l
    } = e,
    [u, h] = iX.useState({
      x: 0,
      y: 0,
      strategy: n,
      placement: t,
      middlewareData: {},
      isPositioned: !1
    }),
    [p, g] = iX.useState(i);
  nRi(p, i) || g(i);
  const [f, v] = iX.useState(null),
    [b, y] = iX.useState(null),
    w = iX.useCallback(Z => {
      Z !== M.current && (M.current = Z, v(Z));
    }, []),
    E = iX.useCallback(Z => {
      Z !== D.current && (D.current = Z, y(Z));
    }, []),
    x = s || f,
    A = o || b,
    M = iX.useRef(null),
    D = iX.useRef(null),
    L = iX.useRef(u),
    O = c != null,
    F = oSs(c),
    H = oSs(r),
    B = oSs(l),
    G = iX.useCallback(() => {
      if (!M.current || !D.current) return;
      const Z = {
        placement: t,
        strategy: n,
        middleware: p
      };
      H.current && (Z.platform = H.current), tRi(M.current, D.current, Z).then(X => {
        const K = {
          ...X,
          isPositioned: B.current !== !1
        };
        j.current && !nRi(L.current, K) && (L.current = K, vcf.flushSync(() => {
          h(K);
        }));
      });
    }, [p, t, n, H, B]);
  N0n(() => {
    l === !1 && L.current.isPositioned && (L.current.isPositioned = !1, h(Z => ({
      ...Z,
      isPositioned: !1
    })));
  }, [l]);
  const j = iX.useRef(!1);
  N0n(() => (j.current = !0, () => {
    j.current = !1;
  }), []), N0n(() => {
    if (x && (M.current = x), A && (D.current = A), x && A) {
      if (F.current) return F.current(x, A, G);
      G();
    }
  }, [x, A, G, F, O]);
  const q = iX.useMemo(() => ({
      reference: M,
      floating: D,
      setReference: w,
      setFloating: E
    }), [w, E]),
    z = iX.useMemo(() => ({
      reference: x,
      floating: A
    }), [x, A]),
    Y = iX.useMemo(() => {
      const Z = {
        position: n,
        left: 0,
        top: 0
      };
      if (!z.floating) return Z;
      const X = pkl(z.floating, u.x),
        K = pkl(z.floating, u.y);
      return a ? {
        ...Z,
        transform: "translate(" + X + "px, " + K + "px)",
        ...(hkl(z.floating) >= 1.5 && {
          willChange: "transform"
        })
      } : {
        position: n,
        left: X,
        top: K
      };
    }, [n, a, z.floating, u.x, u.y]);
  return iX.useMemo(() => ({
    ...u,
    update: G,
    refs: q,
    elements: z,
    floatingStyles: Y
  }), [u, G, q, z, Y]);
}
var gkl,
  fkl,
  N0n,
  iRi,
  rRi,
  vkl,
  sRi,
  oRi,
  O0n = W({
    "floating-ui.react-dom.js"() {
      I(), MZe(), gkl = typeof document < "u", fkl = function () {}, N0n = gkl ? fcf : fkl, iRi = (e, t) => {
        const n = ZAi(e);
        return {
          name: n.name,
          fn: n.fn,
          options: [e, t]
        };
      }, rRi = (e, t) => {
        const n = QAi(e);
        return {
          name: n.name,
          fn: n.fn,
          options: [e, t]
        };
      }, vkl = (e, t) => ({
        fn: dkl(e).fn,
        options: [e, t]
      }), sRi = (e, t) => {
        const n = JAi(e);
        return {
          name: n.name,
          fn: n.fn,
          options: [e, t]
        };
      }, oRi = (e, t) => {
        const n = eRi(e);
        return {
          name: n.name,
          fn: n.fn,
          options: [e, t]
        };
      };
    }
  });
function aRi(e, t, n, i) {
  return {
    left: e,
    top: t,
    right: n,
    bottom: i,
    x: e,
    y: t,
    width: n - e,
    height: i - t
  };
}
function _cf(e) {
  return {
    left: e.left,
    top: e.top,
    right: e.right,
    bottom: e.bottom,
    width: e.width,
    height: e.height
  };
}
function _kl(e) {
  const t = [];
  let n,
    i = Number.POSITIVE_INFINITY,
    r = Number.POSITIVE_INFINITY,
    s = Number.NEGATIVE_INFINITY,
    o = Number.NEGATIVE_INFINITY;
  for (const a of Array.from(e).sort((c, l) => c.top - l.top)) {
    if (i = Math.min(i, a.left), r = Math.min(r, a.top), s = Math.max(s, a.right), o = Math.max(o, a.bottom), !n || a.top - n.top > n.height / 2) t.push(_cf(a));else {
      const c = t[t.length - 1];
      c.left = Math.min(c.left, a.left), c.right = Math.max(c.right, a.right), c.bottom = Math.max(c.bottom, a.bottom), c.width = c.right - c.left, c.height = c.bottom - c.top;
    }
    n = a;
  }
  return {
    lines: t,
    fallback: aRi(i, r, s, o)
  };
}
function bkl(e, t, n) {
  return e.findIndex(i => t > i.left - 2 && t < i.right + 2 && n > i.top - 2 && n < i.bottom + 2);
}
function ykl(e) {
  return aRi(e.left, e.top, e.right, e.bottom);
}
function bcf(e, t, n) {
  const {
    lines: i
  } = _kl(e.getClientRects());
  if (i.length < 2) return;
  const r = bkl(i, t, n);
  return {
    x: t,
    y: n,
    lineIndex: r === -1 ? void 0 : r,
    element: e
  };
}