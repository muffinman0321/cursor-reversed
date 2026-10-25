async function xT1(t, e) {
  const {
      placement: n,
      platform: i,
      elements: r
    } = t,
    s = await (i.isRTL == null ? void 0 : i.isRTL(r.floating)),
    o = Ooe(n),
    a = khe(n),
    l = j0e(n) === "y",
    c = ula.has(o) ? -1 : 1,
    u = s && l ? -1 : 1,
    d = HRe(e, t);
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
var PCh,
  MCh,
  DCh,
  NCh,
  LCh,
  OCh,
  FCh,
  ula,
  BCh,
  UCh,
  jCh,
  $Ch,
  AT1 = L({
    "floating-ui.core.js"() {
      E(), WSt(), PCh = 50, MCh = async (t, e, n) => {
        const {
            placement: i = "bottom",
            strategy: r = "absolute",
            middleware: s = [],
            platform: o
          } = n,
          a = o.detectOverflow ? o : {
            ...o,
            detectOverflow: TT1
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
          } = ICh(c, i, l),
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
          }, T && p < PCh && (p++, typeof T == "object" && (T.placement && (h = T.placement), T.rects && (c = T.rects === !0 ? await o.getElementRects({
            reference: t,
            floating: e,
            strategy: r
          }) : T.rects), {
            x: u,
            y: d
          } = ICh(c, h, l)), g = -1);
        }
        return {
          x: u,
          y: d,
          placement: h,
          strategy: r,
          middlewareData: f
        };
      }, DCh = t => ({
        name: "arrow",
        options: t,
        async fn(e) {
          const {
              x: n,
              y: i,
              placement: r,
              rects: s,
              platform: o,
              elements: a,
              middlewareData: l
            } = e,
            {
              element: c,
              padding: u = 0
            } = HRe(t, e) || {};
          if (c == null) return {};
          const d = uNr(u),
            h = {
              x: n,
              y: i
            },
            p = aNr(r),
            f = oNr(p),
            g = await o.getDimensions(c),
            _ = p === "y",
            b = _ ? "top" : "left",
            y = _ ? "bottom" : "right",
            S = _ ? "clientHeight" : "clientWidth",
            k = s.reference[f] + s.reference[p] - h[p] - s.floating[f],
            w = h[p] - s.reference[p],
            T = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(c));
          let I = T ? T[S] : 0;
          (!I || !(await (o.isElement == null ? void 0 : o.isElement(T)))) && (I = a.floating[S] || s.floating[f]);
          const A = k / 2 - w / 2,
            P = I / 2 - g[f] / 2 - 1,
            M = WRe(d[b], P),
            N = WRe(d[y], P),
            O = I - g[f] - N,
            U = I / 2 - g[f] / 2 + A,
            j = Caa(M, U, O),
            $ = !l.arrow && khe(r) != null && U !== j && s.reference[f] / 2 - (U < M ? M : N) - g[f] / 2 < 0,
            H = $ ? U < M ? U - M : U - O : 0;
          return {
            [p]: h[p] + H,
            data: {
              [p]: j,
              centerOffset: U - j - H,
              ...($ && {
                alignmentOffset: H
              })
            },
            reset: $
          };
        }
      }), NCh = function (t) {
        return t === void 0 && (t = {}), {
          name: "autoPlacement",
          options: t,
          async fn(e) {
            var n, i, r;
            const {
                rects: s,
                middlewareData: o,
                placement: a,
                platform: l,
                elements: c
              } = e,
              {
                crossAxis: u = !1,
                alignment: d,
                allowedPlacements: h = xaa,
                autoAlignment: p = !0,
                ...f
              } = HRe(t, e),
              g = d !== void 0 || h === xaa ? ET1(d || null, p, h) : h,
              _ = ((n = o.autoPlacement) == null ? void 0 : n.index) || 0,
              b = g[_];
            if (b == null) return {};
            if (a !== b) return {
              reset: {
                placement: g[0]
              }
            };
            const y = await l.detectOverflow(e, f),
              S = pwh(b, s, await (l.isRTL == null ? void 0 : l.isRTL(c.floating))),
              k = [y[Ooe(b)], y[S[0]], y[S[1]]],
              w = [...(((i = o.autoPlacement) == null ? void 0 : i.overflows) || []), {
                placement: b,
                overflows: k
              }],
              T = g[_ + 1];
            if (T) return {
              data: {
                index: _ + 1,
                overflows: w
              },
              reset: {
                placement: T
              }
            };
            const I = w.map(M => {
                const N = khe(M.placement);
                return [M.placement, N && u ? M.overflows.slice(0, 2).reduce((O, U) => O + U, 0) : M.overflows[0], M.overflows];
              }).sort((M, N) => M[1] - N[1]),
              P = ((r = I.filter(M => M[2].slice(0, khe(M[0]) ? 2 : 3).every(N => N <= 0))[0]) == null ? void 0 : r[0]) || I[0][0];
            return P !== a ? {
              data: {
                index: _ + 1,
                overflows: w
              },
              reset: {
                placement: P
              }
            } : {};
          }
        };
      }, LCh = function (t) {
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
              } = HRe(t, e);
            if ((n = s.arrow) != null && n.alignmentOffset) return {};
            const b = Ooe(r),
              y = j0e(a),
              S = Ooe(a) === a,
              k = await (l.isRTL == null ? void 0 : l.isRTL(c.floating)),
              w = h || (S || !g ? [cNr(a)] : xC1(a)),
              T = f !== "none";
            !h && T && w.push(...RC1(a, g, f, k));
            const I = [a, ...w],
              A = await l.detectOverflow(e, _),
              P = [];
            let M = ((i = s.flip) == null ? void 0 : i.overflows) || [];
            if (u && P.push(A[b]), d) {
              const j = pwh(r, o, k);
              P.push(A[j[0]], A[j[1]]);
            }
            if (M = [...M, {
              placement: r,
              overflows: P
            }], !P.every(j => j <= 0)) {
              var N, O;
              const j = (((N = s.flip) == null ? void 0 : N.index) || 0) + 1,
                $ = I[j];
              if ($ && (!(d === "alignment" ? y !== j0e($) : !1) || M.every(z => j0e(z.placement) === y ? z.overflows[0] > 0 : !0))) return {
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
                        const K = j0e(z.placement);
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
      }, OCh = function (t) {
        return t === void 0 && (t = {}), {
          name: "hide",
          options: t,
          async fn(e) {
            const {
                rects: n,
                platform: i
              } = e,
              {
                strategy: r = "referenceHidden",
                ...s
              } = HRe(t, e);
            switch (r) {
              case "referenceHidden":
                {
                  const o = await i.detectOverflow(e, {
                      ...s,
                      elementContext: "reference"
                    }),
                    a = xCh(o, n.reference);
                  return {
                    data: {
                      referenceHiddenOffsets: a,
                      referenceHidden: ACh(a)
                    }
                  };
                }
              case "escaped":
                {
                  const o = await i.detectOverflow(e, {
                      ...s,
                      altBoundary: !0
                    }),
                    a = xCh(o, n.floating);
                  return {
                    data: {
                      escapedOffsets: a,
                      escaped: ACh(a)
                    }
                  };
                }
              default:
                return {};
            }
          }
        };
      }, FCh = function (t) {
        return t === void 0 && (t = {}), {
          name: "inline",
          options: t,
          async fn(e) {
            const {
                placement: n,
                elements: i,
                rects: r,
                platform: s,
                strategy: o
              } = e,
              {
                padding: a = 2,
                x: l,
                y: c
              } = HRe(t, e),
              u = Array.from((await (s.getClientRects == null ? void 0 : s.getClientRects(i.reference))) || []);
            if (!u.length) return {};
            const d = IT1(u),
              h = xit(RCh(u)),
              p = uNr(a);
            function f() {
              if (d.length === 2 && (d[0].left > d[1].right || d[1].left > d[0].right) && l != null && c != null) return d.find(_ => l > _.left - p.left && l < _.right + p.right && c > _.top - p.top && c < _.bottom + p.bottom) || h;
              if (d.length >= 2) {
                if (j0e(n) === "y") {
                  const T = d[0],
                    I = d[d.length - 1],
                    A = Ooe(n) === "top",
                    P = T.top,
                    M = I.bottom,
                    N = A ? T.left : I.left,
                    O = A ? T.right : I.right;
                  return xit({
                    x: N,
                    y: P,
                    width: O - N,
                    height: M - P
                  });
                }
                const _ = Ooe(n) === "left",
                  b = $0e(...d.map(T => T.right)),
                  y = WRe(...d.map(T => T.left)),
                  S = d.filter(T => _ ? T.left === y : T.right === b),
                  k = S[0].top,
                  w = S[S.length - 1].bottom;
                return xit({
                  x: y,
                  y: k,
                  width: b - y,
                  height: w - k
                });
              }
              return h;
            }
            const g = await s.getElementRects({
              reference: {
                getBoundingClientRect: f
              },
              floating: i.floating,
              strategy: o
            });
            return r.reference.x !== g.reference.x || r.reference.y !== g.reference.y || r.reference.width !== g.reference.width || r.reference.height !== g.reference.height ? {
              reset: {
                rects: g
              }
            } : {};
          }
        };
      }, ula = new Set(["left", "top"]), BCh = function (t) {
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
              l = await xT1(e, t);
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
      }, UCh = function (t) {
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
              } = HRe(t, e),
              u = {
                x: n,
                y: i
              },
              d = await s.detectOverflow(e, c),
              h = j0e(r),
              p = Taa(h);
            let f = u[p],
              g = u[h];
            const _ = (y, S) => Caa(S + d[y === "y" ? "top" : "left"], S, S - d[y === "y" ? "bottom" : "right"]);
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
      }, jCh = function (t) {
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
              } = HRe(t, e),
              h = {
                x: r,
                y: s
              },
              p = j0e(o),
              f = Taa(p);
            let g = h[f],
              _ = h[p];
            const b = HRe(c, e),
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
                T = ula.has(Ooe(o)),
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
      }, $Ch = function (t) {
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
              } = HRe(t, e),
              l = await r.detectOverflow(e, a),
              c = Ooe(n),
              u = khe(n),
              d = j0e(n) === "y",
              {
                width: h,
                height: p
              } = i.floating;
            let f, g;
            c === "top" || c === "bottom" ? (f = c, g = u === ((await (r.isRTL == null ? void 0 : r.isRTL(s.floating))) ? "start" : "end") ? "left" : "right") : (g = c, f = u === "end" ? "top" : "bottom");
            const _ = p - l.top - l.bottom,
              b = h - l.left - l.right,
              y = WRe(p - l[f], _),
              S = WRe(h - l[g], b),
              k = e.middlewareData.shift,
              w = !k;
            let T = y,
              I = S;
            k != null && k.enabled.x && (I = b), k != null && k.enabled.y && (T = _), w && !u && (d ? I = h - 2 * $0e(l.left, l.right) : T = p - 2 * $0e(l.top, l.bottom)), await o({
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
function HCh(t) {
  const e = Roe(t);
  let n = parseFloat(e.width) || 0,
    i = parseFloat(e.height) || 0;
  const r = MC(t),
    s = r ? t.offsetWidth : n,
    o = r ? t.offsetHeight : i,
    a = $Ut(n) !== s || $Ut(i) !== o;
  return a && (n = s, i = o), {
    width: n,
    height: i,
    $: a
  };
}
function dla(t) {
  return Vb(t) ? t : t.contextElement;
}
function y1n(t) {
  const e = dla(t);
  if (!MC(e)) return XHe(1);
  const n = e.getBoundingClientRect(),
    {
      width: i,
      height: r,
      $: s
    } = HCh(e);
  let o = (s ? $Ut(n.width) : n.width) / i,
    a = (s ? $Ut(n.height) : n.height) / r;
  return (!o || !Number.isFinite(o)) && (o = 1), (!a || !Number.isFinite(a)) && (a = 1), {
    x: o,
    y: a
  };
}
function WCh(t) {
  const e = _P(t);
  return !LMr() || !e.visualViewport ? YCh : {
    x: e.visualViewport.offsetLeft,
    y: e.visualViewport.offsetTop
  };
}
function RT1(t, e, n) {
  return e === void 0 && (e = !1), !!n && e && n === _P(t);
}
function JUt(t, e, n, i) {
  e === void 0 && (e = !1), n === void 0 && (n = !1);
  const r = t.getBoundingClientRect(),
    s = dla(t);
  let o = XHe(1);
  e && (i ? Vb(i) && (o = y1n(i)) : o = y1n(t));
  const a = RT1(s, n, i) ? WCh(s) : XHe(0);
  let l = (r.left + a.x) / o.x,
    c = (r.top + a.y) / o.y,
    u = r.width / o.x,
    d = r.height / o.y;
  if (s && i) {
    const h = _P(s),
      p = Vb(i) ? _P(i) : i;
    let f = h,
      g = bia(f);
    for (; g && p !== f;) {
      const _ = y1n(g),
        b = g.getBoundingClientRect(),
        y = Roe(g),
        S = b.left + (g.clientLeft + parseFloat(y.paddingLeft)) * _.x,
        k = b.top + (g.clientTop + parseFloat(y.paddingTop)) * _.y;
      l *= _.x, c *= _.y, u *= _.x, d *= _.y, l += S, c += k, f = _P(g), g = bia(f);
    }
  }
  return xit({
    width: u,
    height: d,
    x: l,
    y: c
  });
}
function NNr(t, e) {
  const n = OMr(t).scrollLeft;
  return e ? e.left + n : JUt(uit(t)).left + n;
}
function GCh(t, e) {
  const n = t.getBoundingClientRect(),
    i = n.left + e.scrollLeft - NNr(t, n),
    r = n.top + e.scrollTop;
  return {
    x: i,
    y: r
  };
}
function PT1(t) {
  let {
    elements: e,
    rect: n,
    offsetParent: i,
    strategy: r
  } = t;
  const s = r === "fixed",
    o = uit(i),
    a = e ? NMr(e.floating) : !1;
  if (i === o || a && s) return n;
  let l = {
      scrollLeft: 0,
      scrollTop: 0
    },
    c = XHe(1);
  const u = XHe(0),
    d = MC(i);
  if ((d || !s) && ((HY(i) !== "body" || Bui(o)) && (l = OMr(i)), d)) {
    const p = JUt(i);
    c = y1n(i), u.x = p.x + i.clientLeft, u.y = p.y + i.clientTop;
  }
  const h = o && !d && !s ? GCh(o, l) : XHe(0);
  return {
    width: n.width * c.x,
    height: n.height * c.y,
    x: n.x * c.x - l.scrollLeft * c.x + u.x + h.x,
    y: n.y * c.y - l.scrollTop * c.y + u.y + h.y
  };
}
function MT1(t) {
  return t.getClientRects ? Array.from(t.getClientRects()) : [];
}
function DT1(t) {
  const e = OMr(t),
    n = t.ownerDocument.body,
    i = $0e(t.scrollWidth, t.clientWidth, n.scrollWidth, n.clientWidth),
    r = $0e(t.scrollHeight, t.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -e.scrollLeft + NNr(t);
  const o = -e.scrollTop;
  return Roe(n).direction === "rtl" && (s += $0e(t.clientWidth, n.clientWidth) - i), {
    width: i,
    height: r,
    x: s,
    y: o
  };
}
function NT1(t, e, n) {
  n === void 0 && (n = "viewport");
  const i = n === "layoutViewport",
    r = _P(t),
    s = uit(t),
    o = r.visualViewport;
  let a = s.clientWidth,
    l = s.clientHeight,
    c = 0,
    u = 0;
  if (o) {
    const h = !LMr() || e === "fixed";
    i ? h || (c = -o.offsetLeft, u = -o.offsetTop) : (a = o.width, l = o.height, h && (c = o.offsetLeft, u = o.offsetTop));
  }
  if (NNr(s) <= 0) {
    const h = s.ownerDocument,
      p = h.body,
      f = getComputedStyle(p),
      g = h.compatMode === "CSS1Compat" && parseFloat(f.marginLeft) + parseFloat(f.marginRight) || 0,
      _ = Math.abs(s.clientWidth - p.clientWidth - g),
      b = getComputedStyle(s).scrollbarGutter === "stable both-edges" ? _ / 2 : _;
    b <= XCh && (a -= b);
  }
  return {
    width: a,
    height: l,
    x: c,
    y: u
  };
}
function LT1(t, e) {
  const n = JUt(t, !0, e === "fixed"),
    i = n.top + t.clientTop,
    r = n.left + t.clientLeft,
    s = y1n(t),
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
function qCh(t, e, n) {
  let i;
  if (e === "viewport" || e === "layoutViewport") i = NT1(t, n, e);else if (e === "document") i = DT1(uit(t));else if (Vb(e)) i = LT1(e, n);else {
    const r = WCh(t);
    i = {
      x: e.x - r.x,
      y: e.y - r.y,
      width: e.width,
      height: e.height
    };
  }
  return xit(i);
}
function OT1(t, e) {
  const n = e.get(t);
  if (n) return n;
  let i = $He(t, [], !1).filter(a => Vb(a) && HY(a) !== "body"),
    r = null;
  const s = Roe(t).position === "fixed";
  let o = s ? PRe(t) : t;
  for (; Vb(o) && !D0e(o);) {
    const a = Roe(o),
      l = _ia(o),
      c = r ? r.position : s ? "fixed" : "";
    !l && (c === "fixed" || c === "absolute" && a.position === "static") ? i = i.filter(d => d !== o) : r = a, o = PRe(o);
  }
  return e.set(t, i), i;
}
function FT1(t) {
  let {
    element: e,
    boundary: n,
    rootBoundary: i,
    strategy: r
  } = t;
  const o = [...(n === "clippingAncestors" ? NMr(e) ? [] : OT1(e, this._c) : [].concat(n)), i],
    a = qCh(e, o[0], r);
  let l = a.top,
    c = a.right,
    u = a.bottom,
    d = a.left;
  for (let h = 1; h < o.length; h++) {
    const p = qCh(e, o[h], r);
    l = $0e(p.top, l), c = WRe(p.right, c), u = WRe(p.bottom, u), d = $0e(p.left, d);
  }
  return {
    width: c - d,
    height: u - l,
    x: d,
    y: l
  };
}
function BT1(t) {
  const {
    width: e,
    height: n
  } = HCh(t);
  return {
    width: e,
    height: n
  };
}
function UT1(t, e, n) {
  const i = MC(e),
    r = uit(e),
    s = n === "fixed",
    o = JUt(t, !0, s, e);
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const l = XHe(0);
  if ((i || !s) && ((HY(e) !== "body" || Bui(r)) && (a = OMr(e)), i)) {
    const h = JUt(e, !0, s, e);
    l.x = h.x + e.clientLeft, l.y = h.y + e.clientTop;
  }
  !i && r && (l.x = NNr(r));
  const c = r && !i && !s ? GCh(r, a) : XHe(0),
    u = o.left + a.scrollLeft - l.x - c.x,
    d = o.top + a.scrollTop - l.y - c.y;
  return {
    x: u,
    y: d,
    width: o.width,
    height: o.height
  };
}
function hla(t) {
  return Roe(t).position === "static";
}
function zCh(t, e) {
  if (!MC(t) || Roe(t).position === "fixed") return null;
  if (e) return e(t);
  let n = t.offsetParent;
  return uit(t) === n && (n = n.ownerDocument.body), n;
}
function VCh(t, e) {
  const n = _P(t);
  if (NMr(t)) return n;
  if (!MC(t)) {
    let r = PRe(t);
    for (; r && !D0e(r);) {
      if (Vb(r) && !hla(r)) return r;
      r = PRe(r);
    }
    return n;
  }
  let i = zCh(t, e);
  for (; i && ky1(i) && hla(i);) i = zCh(i, e);
  return i && D0e(i) && hla(i) && !_ia(i) ? n : i || wy1(t) || n;
}
function jT1(t) {
  return Roe(t).direction === "rtl";
}
function KCh(t, e) {
  return t.x === e.x && t.y === e.y && t.width === e.width && t.height === e.height;
}
function $T1(t, e, n) {
  let i = null,
    r;
  const s = uit(t);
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
    const b = YHe(f),
      y = YHe(s.clientWidth - (p + g)),
      S = YHe(s.clientHeight - (f + _)),
      k = YHe(p),
      T = {
        rootMargin: -b + "px " + -y + "px " + -S + "px " + -k + "px",
        threshold: $0e(0, WRe(1, d)) || 1
      };
    let I = !0;
    function A(P) {
      const M = P[0].intersectionRatio;
      if (!KCh(h, t.getBoundingClientRect())) return a();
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
  const l = _P(t),
    c = () => a(n);
  return l.addEventListener("resize", c), a(!0), () => {
    l.removeEventListener("resize", c), o();
  };
}
function S1n(t, e, n, i) {
  i === void 0 && (i = {});
  const {
      ancestorScroll: r = !0,
      ancestorResize: s = !0,
      elementResize: o = typeof ResizeObserver == "function",
      layoutShift: a = typeof IntersectionObserver == "function",
      animationFrame: l = !1
    } = i,
    c = dla(t),
    u = r || s ? [...(c ? $He(c) : []), ...(e ? $He(e) : [])] : [];
  u.forEach(b => {
    r && b.addEventListener("scroll", n), s && b.addEventListener("resize", n);
  });
  const d = c && a ? $T1(c, n, s) : null;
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
    g = l ? JUt(t) : null;
  l && _();
  function _() {
    const b = JUt(t);
    g && !KCh(g, b) && n(), g = b, f = requestAnimationFrame(_);
  }
  return n(), () => {
    var b;
    u.forEach(y => {
      r && y.removeEventListener("scroll", n), s && y.removeEventListener("resize", n);
    }), d?.(), (b = p) == null || b.disconnect(), p = null, l && cancelAnimationFrame(f);
  };
}
var YCh,
  XCh,
  QCh,
  pla,
  LNr,
  mla,
  ONr,
  FNr,
  BNr,
  fla,
  gla,
  vla,
  ZCh,
  UNr,
  Oit = L({
    "floating-ui.dom.js"() {
      E(), AT1(), WSt(), tC(), YCh = XHe(0), XCh = 25, QCh = async function (t) {
        const e = this.getOffsetParent || VCh,
          n = this.getDimensions,
          i = await n(t.floating);
        return {
          reference: UT1(t.reference, await e(t.floating), t.strategy),
          floating: {
            x: 0,
            y: 0,
            width: i.width,
            height: i.height
          }
        };
      }, pla = {
        convertOffsetParentRelativeRectToViewportRelativeRect: PT1,
        getDocumentElement: uit,
        getClippingRect: FT1,
        getOffsetParent: VCh,
        getElementRects: QCh,
        getClientRects: MT1,
        getDimensions: BT1,
        getScale: y1n,
        isElement: Vb,
        isRTL: jT1
      }, LNr = BCh, mla = NCh, ONr = UCh, FNr = LCh, BNr = $Ch, fla = OCh, gla = DCh, vla = FCh, ZCh = jCh, UNr = (t, e, n) => {
        const i = new Map(),
          r = n ?? {},
          s = {
            ...pla,
            ...r.platform,
            _c: i
          };
        return MCh(t, e, {
          ...r,
          platform: s
        });
      };
    }
  });
import * as Boe from "./react-runtime/react/esm-index-production.js";
import { useLayoutEffect as HT1 } from "./react-runtime/react/esm-index-production.js";
import * as WT1 from "./react-runtime/react-dom/esm-index-production.js";
function jNr(t, e) {
  if (t === e) return !0;
  if (typeof t != typeof e) return !1;
  if (typeof t == "function" && t.toString() === e.toString()) return !0;
  let n, i, r;
  if (t && e && typeof t == "object") {
    if (Array.isArray(t)) {
      if (n = t.length, n !== e.length) return !1;
      for (i = n; i-- !== 0;) if (!jNr(t[i], e[i])) return !1;
      return !0;
    }
    if (r = Object.keys(t), n = r.length, n !== Object.keys(e).length) return !1;
    for (i = n; i-- !== 0;) if (!{}.hasOwnProperty.call(e, r[i])) return !1;
    for (i = n; i-- !== 0;) {
      const s = r[i];
      if (!(s === "_owner" && t.$$typeof) && !jNr(t[s], e[s])) return !1;
    }
    return !0;
  }
  return t !== t && e !== e;
}
function JCh(t) {
  return typeof window > "u" ? 1 : (t.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function eTh(t, e) {
  const n = JCh(t);
  return Math.round(e * n) / n;
}
function _la(t) {
  const e = Boe.useRef(t);
  return chi(() => {
    e.current = t;
  }), e;
}
function tTh(t) {
  t === void 0 && (t = {});
  const {
      placement: e = "bottom",
      strategy: n = "absolute",
      middleware: i = [],
      platform: r,
      elements: {
        reference: s,
        floating: o
      } = {},
      transform: a = !0,
      whileElementsMounted: l,
      open: c
    } = t,
    [u, d] = Boe.useState({
      x: 0,
      y: 0,
      strategy: n,
      placement: e,
      middlewareData: {},
      isPositioned: !1
    }),
    [h, p] = Boe.useState(i);
  jNr(h, i) || p(i);
  const [f, g] = Boe.useState(null),
    [_, b] = Boe.useState(null),
    y = Boe.useCallback(z => {
      z !== T.current && (T.current = z, g(z));
    }, []),
    S = Boe.useCallback(z => {
      z !== I.current && (I.current = z, b(z));
    }, []),
    k = s || f,
    w = o || _,
    T = Boe.useRef(null),
    I = Boe.useRef(null),
    A = Boe.useRef(u),
    P = l != null,
    M = _la(l),
    N = _la(r),
    O = _la(c),
    U = Boe.useCallback(() => {
      if (!T.current || !I.current) return;
      const z = {
        placement: e,
        strategy: n,
        middleware: h
      };
      N.current && (z.platform = N.current), UNr(T.current, I.current, z).then(K => {
        const G = {
          ...K,
          isPositioned: O.current !== !1
        };
        j.current && !jNr(A.current, G) && (A.current = G, WT1.flushSync(() => {
          d(G);
        }));
      });
    }, [h, e, n, N, O]);
  chi(() => {
    c === !1 && A.current.isPositioned && (A.current.isPositioned = !1, d(z => ({
      ...z,
      isPositioned: !1
    })));
  }, [c]);
  const j = Boe.useRef(!1);
  chi(() => (j.current = !0, () => {
    j.current = !1;
  }), []), chi(() => {
    if (k && (T.current = k), w && (I.current = w), k && w) {
      if (M.current) return M.current(k, w, U);
      U();
    }
  }, [k, w, U, M, P]);
  const $ = Boe.useMemo(() => ({
      reference: T,
      floating: I,
      setReference: y,
      setFloating: S
    }), [y, S]),
    H = Boe.useMemo(() => ({
      reference: k,
      floating: w
    }), [k, w]),
    W = Boe.useMemo(() => {
      const z = {
        position: n,
        left: 0,
        top: 0
      };
      if (!H.floating) return z;
      const K = eTh(H.floating, u.x),
        G = eTh(H.floating, u.y);
      return a ? {
        ...z,
        transform: "translate(" + K + "px, " + G + "px)",
        ...(JCh(H.floating) >= 1.5 && {
          willChange: "transform"
        })
      } : {
        position: n,
        left: K,
        top: G
      };
    }, [n, a, H.floating, u.x, u.y]);
  return Boe.useMemo(() => ({
    ...u,
    update: U,
    refs: $,
    elements: H,
    floatingStyles: W
  }), [u, U, $, H, W]);
}
var nTh,
  iTh,
  chi,
  uhi,
  dhi,
  rTh,
  hhi,
  $Nr,
  k1n = L({
    "floating-ui.react-dom.js"() {
      E(), Oit(), nTh = typeof document < "u", iTh = function () {}, chi = nTh ? HT1 : iTh, uhi = (t, e) => {
        const n = LNr(t);
        return {
          name: n.name,
          fn: n.fn,
          options: [t, e]
        };
      }, dhi = (t, e) => {
        const n = ONr(t);
        return {
          name: n.name,
          fn: n.fn,
          options: [t, e]
        };
      }, rTh = (t, e) => ({
        fn: ZCh(t).fn,
        options: [t, e]
      }), hhi = (t, e) => {
        const n = FNr(t);
        return {
          name: n.name,
          fn: n.fn,
          options: [t, e]
        };
      }, $Nr = (t, e) => {
        const n = BNr(t);
        return {
          name: n.name,
          fn: n.fn,
          options: [t, e]
        };
      };
    }
  });
function HNr(t, e, n, i) {
  return {
    left: t,
    top: e,
    right: n,
    bottom: i,
    x: t,
    y: e,
    width: n - t,
    height: i - e
  };
}
function GT1(t) {
  return {
    left: t.left,
    top: t.top,
    right: t.right,
    bottom: t.bottom,
    width: t.width,
    height: t.height
  };
}
function sTh(t) {
  const e = [];
  let n,
    i = Number.POSITIVE_INFINITY,
    r = Number.POSITIVE_INFINITY,
    s = Number.NEGATIVE_INFINITY,
    o = Number.NEGATIVE_INFINITY;
  for (const a of Array.from(t).sort((l, c) => l.top - c.top)) {
    if (i = Math.min(i, a.left), r = Math.min(r, a.top), s = Math.max(s, a.right), o = Math.max(o, a.bottom), !n || a.top - n.top > n.height / 2) e.push(GT1(a));else {
      const l = e[e.length - 1];
      l.left = Math.min(l.left, a.left), l.right = Math.max(l.right, a.right), l.bottom = Math.max(l.bottom, a.bottom), l.width = l.right - l.left, l.height = l.bottom - l.top;
    }
    n = a;
  }
  return {
    lines: e,
    fallback: HNr(i, r, s, o)
  };
}
function oTh(t, e, n) {
  return t.findIndex(i => e > i.left - 2 && e < i.right + 2 && n > i.top - 2 && n < i.bottom + 2);
}
function aTh(t) {
  return HNr(t.left, t.top, t.right, t.bottom);
}
function qT1(t, e, n) {
  const {
    lines: i
  } = sTh(t.getClientRects());
  if (i.length < 2) return;
  const r = oTh(i, e, n);
  return {
    x: e,
    y: n,
    lineIndex: r === -1 ? void 0 : r,
    element: t
  };
}