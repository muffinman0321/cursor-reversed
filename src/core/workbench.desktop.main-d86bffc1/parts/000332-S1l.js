function S1l(e, t) {
  const {
      open: n,
      onOpenChange: i,
      elements: r,
      floatingId: s
    } = e,
    {
      listRef: o,
      activeIndex: a,
      onNavigate: c = () => {},
      enabled: l = !0,
      selectedIndex: u = null,
      allowEscape: h = !1,
      loop: p = !1,
      nested: g = !1,
      rtl: f = !1,
      virtual: v = !1,
      focusItemOnOpen: b = "auto",
      focusItemOnHover: y = !0,
      openOnArrowKeyDown: w = !0,
      disabledIndices: E = void 0,
      orientation: x = "vertical",
      parentOrientation: A,
      cols: M = 1,
      scrollItemIntoView: D = !0,
      virtualItemRef: L,
      itemSizes: O,
      dense: F = !1
    } = t;
  process.env.NODE_ENV !== "production" && (h && (p || uws("`useListNavigation` looping must be enabled to allow escaping."), v || uws("`useListNavigation` must be virtual to allow escaping.")), x === "vertical" && M > 1 && uws("In grid list navigation mode (`cols` > 1), the `orientation` should", 'be either "horizontal" or "both".'));
  const H = yMi(r.floating),
    B = gG(H),
    G = DDe(),
    j = h4e();
  ER(() => {
    e.dataRef.current.orientation = x;
  }, [e, x]);
  const q = H6(() => {
      c(Z.current === -1 ? null : Z.current);
    }),
    z = ows(r.domReference),
    Y = tl.useRef(b),
    Z = tl.useRef(u ?? -1),
    X = tl.useRef(null),
    K = tl.useRef(!0),
    Q = tl.useRef(q),
    te = tl.useRef(!!r.floating),
    ee = tl.useRef(n),
    ne = tl.useRef(!1),
    oe = tl.useRef(!1),
    ce = gG(E),
    le = gG(n),
    ue = gG(D),
    de = gG(u),
    [pe, fe] = tl.useState(),
    [me, Ce] = tl.useState(),
    ye = H6(() => {
      function Ge(et) {
        if (v) {
          var Qe;
          (Qe = et.id) != null && Qe.endsWith("-fui-option") && (et.id = s + "-" + Math.random().toString(16).slice(2, 10)), fe(et.id), j?.events.emit("virtualfocus", et), L && (L.current = et);
        } else nbt(et, {
          sync: ne.current,
          preventScroll: !0
        });
      }
      const Xe = o.current[Z.current],
        Be = oe.current;
      Xe && Ge(Xe), (ne.current ? et => et() : requestAnimationFrame)(() => {
        const et = o.current[Z.current] || Xe;
        if (!et) return;
        Xe || Ge(et);
        const Qe = ue.current;
        Qe && Re && (Be || !K.current) && (et.scrollIntoView == null || et.scrollIntoView(typeof Qe == "boolean" ? {
          block: "nearest",
          inline: "nearest"
        } : Qe));
      });
    });
  ER(() => {
    l && (n && r.floating ? Y.current && u != null && (oe.current = !0, Z.current = u, q()) : te.current && (Z.current = -1, Q.current()));
  }, [l, n, r.floating, u, q]), ER(() => {
    if (l && n && r.floating) if (a == null) {
      if (ne.current = !1, de.current != null) return;
      if (te.current && (Z.current = -1, ye()), (!ee.current || !te.current) && Y.current && (X.current != null || Y.current === !0 && X.current == null)) {
        let Ge = 0;
        const Xe = () => {
          o.current[0] == null ? (Ge < 2 && (Ge ? requestAnimationFrame : queueMicrotask)(Xe), Ge++) : (Z.current = X.current == null || Sws(X.current, x, f) || g ? aws(o, ce.current) : K0l(o, ce.current), X.current = null, q());
        };
        Xe();
      }
    } else O1n(o, a) || (Z.current = a, ye(), oe.current = !1);
  }, [l, n, r.floating, a, de, g, o, x, f, q, ye, ce]), ER(() => {
    var Ge;
    if (!l || r.floating || !j || v || !te.current) return;
    const Xe = j.nodesRef.current,
      Be = (Ge = Xe.find(Qe => Qe.id === G)) == null || (Ge = Ge.context) == null ? void 0 : Ge.elements.floating,
      dt = WZe(sX(r.floating)),
      et = Xe.some(Qe => Qe.context && Hee(Qe.context.elements.floating, dt));
    Be && !et && K.current && Be.focus({
      preventScroll: !0
    });
  }, [l, r.floating, j, G, v]), ER(() => {
    if (!l || !j || !v || G) return;
    function Ge(Xe) {
      Ce(Xe.id), L && (L.current = Xe);
    }
    return j.events.on("virtualfocus", Ge), () => {
      j.events.off("virtualfocus", Ge);
    };
  }, [l, j, v, G, L]), ER(() => {
    Q.current = q, ee.current = n, te.current = !!r.floating;
  }), ER(() => {
    n || (X.current = null, Y.current = b);
  }, [n, b]);
  const ke = a != null,
    Re = tl.useMemo(() => {
      function Ge(Be) {
        if (!le.current) return;
        const dt = o.current.indexOf(Be);
        dt !== -1 && Z.current !== dt && (Z.current = dt, q());
      }
      return {
        onFocus(Be) {
          let {
            currentTarget: dt
          } = Be;
          ne.current = !0, Ge(dt);
        },
        onClick: Be => {
          let {
            currentTarget: dt
          } = Be;
          return dt.focus({
            preventScroll: !0
          });
        },
        onMouseMove(Be) {
          let {
            currentTarget: dt
          } = Be;
          ne.current = !0, oe.current = !1, y && Ge(dt);
        },
        onPointerLeave(Be) {
          let {
            pointerType: dt
          } = Be;
          if (!(!K.current || dt === "touch") && (ne.current = !0, !!y && (Z.current = -1, q(), !v))) {
            var et;
            (et = B.current) == null || et.focus({
              preventScroll: !0
            });
          }
        }
      };
    }, [le, B, y, o, q, v]),
    Ne = tl.useCallback(() => {
      var Ge;
      return A ?? (j == null || (Ge = j.nodesRef.current.find(Xe => Xe.id === G)) == null || (Ge = Ge.context) == null || (Ge = Ge.dataRef) == null ? void 0 : Ge.current.orientation);
    }, [G, j, A]),
    Ke = H6(Ge => {
      if (K.current = !1, ne.current = !0, Ge.which === 229 || !le.current && Ge.currentTarget === B.current) return;
      if (g && y1l(Ge.key, x, f, M)) {
        RMi(Ge.key, Ne()) || rq(Ge), i(!1, Ge.nativeEvent, "list-navigation"), Uk(r.domReference) && (v ? j?.events.emit("virtualfocus", r.domReference) : r.domReference.focus());
        return;
      }
      const Xe = Z.current,
        Be = aws(o, E),
        dt = K0l(o, E);
      if (z || (Ge.key === "Home" && (rq(Ge), Z.current = Be, q()), Ge.key === "End" && (rq(Ge), Z.current = dt, q())), M > 1) {
        const et = O || Array.from({
            length: o.current.length
          }, () => ({
            width: 1,
            height: 1
          })),
          Qe = fdf(et, M, F),
          lt = Qe.findIndex(Ue => Ue != null && !kMi(o, Ue, E)),
          xe = Qe.reduce((Ue, mt, at) => mt != null && !kMi(o, mt, E) ? at : Ue, -1),
          rt = Qe[gdf({
            current: Qe.map(Ue => Ue != null ? o.current[Ue] : null)
          }, {
            event: Ge,
            orientation: x,
            loop: p,
            rtl: f,
            cols: M,
            disabledIndices: _df([...((typeof E != "function" ? E : null) || o.current.map((Ue, mt) => kMi(o, mt, E) ? mt : void 0)), void 0], Qe),
            minIndex: lt,
            maxIndex: xe,
            prevIndex: vdf(Z.current > dt ? Be : Z.current, et, Qe, M, Ge.key === D4t ? "bl" : Ge.key === (f ? ibt : rbt) ? "tr" : "tl"),
            stopEvent: !0
          })];
        if (rt != null && (Z.current = rt, q()), x === "both") return;
      }
      if (RMi(Ge.key, x)) {
        if (rq(Ge), n && !v && WZe(Ge.currentTarget.ownerDocument) === Ge.currentTarget) {
          Z.current = Sws(Ge.key, x, f) ? Be : dt, q();
          return;
        }
        Sws(Ge.key, x, f) ? p ? Z.current = Xe >= dt ? h && Xe !== o.current.length ? -1 : Be : oX(o, {
          startingIndex: Xe,
          disabledIndices: E
        }) : Z.current = Math.min(dt, oX(o, {
          startingIndex: Xe,
          disabledIndices: E
        })) : p ? Z.current = Xe <= Be ? h && Xe !== -1 ? o.current.length : dt : oX(o, {
          startingIndex: Xe,
          decrement: !0,
          disabledIndices: E
        }) : Z.current = Math.max(Be, oX(o, {
          startingIndex: Xe,
          decrement: !0,
          disabledIndices: E
        })), O1n(o, Z.current) && (Z.current = -1), q();
      }
    }),
    qe = tl.useMemo(() => v && n && ke && {
      "aria-activedescendant": me || pe
    }, [v, n, ke, me, pe]),
    je = tl.useMemo(() => ({
      "aria-orientation": x === "both" ? void 0 : x,
      ...(z ? {} : qe),
      onKeyDown: Ke,
      onPointerMove() {
        K.current = !0;
      }
    }), [qe, Ke, x, z]),
    it = tl.useMemo(() => {
      function Ge(Be) {
        b === "auto" && q0l(Be.nativeEvent) && (Y.current = !0);
      }
      function Xe(Be) {
        Y.current = b, b === "auto" && z0l(Be.nativeEvent) && (Y.current = !0);
      }
      return {
        ...qe,
        onKeyDown(Be) {
          K.current = !1;
          const dt = Be.key.startsWith("Arrow"),
            et = ["Home", "End"].includes(Be.key),
            Qe = dt || et,
            lt = b1l(Be.key, x, f),
            xe = y1l(Be.key, x, f, M),
            rt = b1l(Be.key, Ne(), f),
            Ue = RMi(Be.key, x),
            mt = (g ? rt : Ue) || Be.key === "Enter" || Be.key.trim() === "";
          if (v && n) {
            const Ot = j?.nodesRef.current.find(Wt => Wt.parentId == null),
              Tt = j && Ot ? pdf(j.nodesRef.current, Ot.id) : null;
            if (Qe && Tt && L) {
              const Wt = new KeyboardEvent("keydown", {
                key: Be.key,
                bubbles: !0
              });
              if (lt || xe) {
                var at, Je;
                const Ht = ((at = Tt.context) == null ? void 0 : at.elements.domReference) === Be.currentTarget,
                  Pt = xe && !Ht ? (Je = Tt.context) == null ? void 0 : Je.elements.domReference : lt ? o.current.find(Kt => Kt?.id === pe) : null;
                Pt && (rq(Be), Pt.dispatchEvent(Wt), Ce(void 0));
              }
              if ((Ue || et) && Tt.context && Tt.context.open && Tt.parentId && Be.currentTarget !== Tt.context.elements.domReference) {
                var ht;
                rq(Be), (ht = Tt.context.elements.domReference) == null || ht.dispatchEvent(Wt);
                return;
              }
            }
            return Ke(Be);
          }
          if (!(!n && !w && dt)) {
            if (mt) {
              const Ot = RMi(Be.key, Ne());
              X.current = g && Ot ? null : Be.key;
            }
            if (g) {
              rt && (rq(Be), n ? (Z.current = aws(o, ce.current), q()) : i(!0, Be.nativeEvent, "list-navigation"));
              return;
            }
            Ue && (u != null && (Z.current = u), rq(Be), !n && w ? i(!0, Be.nativeEvent, "list-navigation") : Ke(Be), n && q());
          }
        },
        onFocus() {
          n && !v && (Z.current = -1, q());
        },
        onPointerDown: Xe,
        onPointerEnter: Xe,
        onMouseDown: Ge,
        onClick: Ge
      };
    }, [pe, qe, M, Ke, ce, b, o, g, q, i, n, w, x, Ne, f, u, j, v, L]);
  return tl.useMemo(() => l ? {
    reference: it,
    floating: je,
    item: Re
  } : {}, [l, it, je, Re]);
}
function kws(e, t) {
  var n, i;
  t === void 0 && (t = {});
  const {
      open: r,
      elements: s,
      floatingId: o
    } = e,
    {
      enabled: a = !0,
      role: c = "dialog"
    } = t,
    l = U1n(),
    u = ((n = s.domReference) == null ? void 0 : n.id) || l,
    h = tl.useMemo(() => {
      var w;
      return ((w = yMi(s.floating)) == null ? void 0 : w.id) || o;
    }, [s.floating, o]),
    p = (i = W1l.get(c)) != null ? i : c,
    f = DDe() != null,
    v = tl.useMemo(() => p === "tooltip" || c === "label" ? {
      ["aria-" + (c === "label" ? "labelledby" : "describedby")]: r ? h : void 0
    } : {
      "aria-expanded": r ? "true" : "false",
      "aria-haspopup": p === "alertdialog" ? "dialog" : p,
      "aria-controls": r ? h : void 0,
      ...(p === "listbox" && {
        role: "combobox"
      }),
      ...(p === "menu" && {
        id: u
      }),
      ...(p === "menu" && f && {
        role: "menuitem"
      }),
      ...(c === "select" && {
        "aria-autocomplete": "none"
      }),
      ...(c === "combobox" && {
        "aria-autocomplete": "list"
      })
    }, [p, h, f, r, u, c]),
    b = tl.useMemo(() => {
      const w = {
        id: h,
        ...(p && {
          role: p
        })
      };
      return p === "tooltip" || c === "label" ? w : {
        ...w,
        ...(p === "menu" && {
          "aria-labelledby": u
        })
      };
    }, [p, h, u, c]),
    y = tl.useCallback(w => {
      let {
        active: E,
        selected: x
      } = w;
      const A = {
        role: "option",
        ...(E && {
          id: h + "-fui-option"
        })
      };
      switch (c) {
        case "select":
        case "combobox":
          return {
            ...A,
            "aria-selected": x
          };
      }
      return {};
    }, [h, c]);
  return tl.useMemo(() => a ? {
    reference: v,
    floating: b,
    item: y
  } : {}, [a, v, b, y]);
}
function M4t(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Pdf(e, t) {
  const [n, i] = tl.useState(e);
  return e && !n && i(!0), tl.useEffect(() => {
    if (!e && n) {
      const r = setTimeout(() => i(!1), t);
      return () => clearTimeout(r);
    }
  }, [e, n, t]), n;
}
function k1l(e, t) {
  t === void 0 && (t = {});
  const {
      open: n,
      elements: {
        floating: i
      }
    } = e,
    {
      duration: r = 250
    } = t,
    o = (typeof r == "number" ? r : r.close) || 0,
    [a, c] = tl.useState("unmounted"),
    l = Pdf(n, o);
  return !l && a === "close" && c("unmounted"), ER(() => {
    if (i) {
      if (n) {
        c("initial");
        const u = requestAnimationFrame(() => {
          a1l.flushSync(() => {
            c("open");
          });
        });
        return () => {
          cancelAnimationFrame(u);
        };
      }
      c("close");
    }
  }, [n, i]), {
    isMounted: l,
    status: a
  };
}
function w1l(e, t) {
  t === void 0 && (t = {});
  const {
      initial: n = {
        opacity: 0
      },
      open: i,
      close: r,
      common: s,
      duration: o = 250
    } = t,
    a = e.placement,
    c = a.split("-")[0],
    l = tl.useMemo(() => ({
      side: c,
      placement: a
    }), [c, a]),
    u = typeof o == "number",
    h = (u ? o : o.open) || 0,
    p = (u ? o : o.close) || 0,
    [g, f] = tl.useState(() => ({
      ...M4t(s, l),
      ...M4t(n, l)
    })),
    {
      isMounted: v,
      status: b
    } = k1l(e, {
      duration: o
    }),
    y = gG(n),
    w = gG(i),
    E = gG(r),
    x = gG(s);
  return ER(() => {
    const A = M4t(y.current, l),
      M = M4t(E.current, l),
      D = M4t(x.current, l),
      L = M4t(w.current, l) || Object.keys(A).reduce((O, F) => (O[F] = "", O), {});
    if (b === "initial" && f(O => ({
      transitionProperty: O.transitionProperty,
      ...D,
      ...A
    })), b === "open" && f({
      transitionProperty: Object.keys(L).map(Uws).join(","),
      transitionDuration: h + "ms",
      ...D,
      ...L
    }), b === "close") {
      const O = M || A;
      f({
        transitionProperty: Object.keys(O).map(Uws).join(","),
        transitionDuration: p + "ms",
        ...D,
        ...O
      });
    }
  }, [p, E, y, w, x, h, b, l]), {
    isMounted: v,
    styles: g
  };
}
function C1l(e, t) {
  var n;
  const {
      open: i,
      dataRef: r
    } = e,
    {
      listRef: s,
      activeIndex: o,
      onMatch: a,
      onTypingChange: c,
      enabled: l = !0,
      findMatch: u = null,
      resetMs: h = 750,
      ignoreKeys: p = [],
      selectedIndex: g = null
    } = t,
    f = tl.useRef(-1),
    v = tl.useRef(""),
    b = tl.useRef((n = g ?? o) != null ? n : -1),
    y = tl.useRef(null),
    w = H6(a),
    E = H6(c),
    x = gG(u),
    A = gG(p);
  ER(() => {
    i && (aX(f), y.current = null, v.current = "");
  }, [i]), ER(() => {
    if (i && v.current === "") {
      var F;
      b.current = (F = g ?? o) != null ? F : -1;
    }
  }, [i, g, o]);
  const M = H6(F => {
      F ? r.current.typing || (r.current.typing = F, E(F)) : r.current.typing && (r.current.typing = F, E(F));
    }),
    D = H6(F => {
      function H(z, Y, Z) {
        const X = x.current ? x.current(Y, Z) : Y.find(K => K?.toLocaleLowerCase().indexOf(Z.toLocaleLowerCase()) === 0);
        return X ? z.indexOf(X) : -1;
      }
      const B = s.current;
      if (v.current.length > 0 && v.current[0] !== " " && (H(B, B, v.current) === -1 ? M(!1) : F.key === " " && rq(F)), B == null || A.current.includes(F.key) || F.key.length !== 1 || F.ctrlKey || F.metaKey || F.altKey) return;
      i && F.key !== " " && (rq(F), M(!0)), B.every(z => {
        var Y, Z;
        return z ? ((Y = z[0]) == null ? void 0 : Y.toLocaleLowerCase()) !== ((Z = z[1]) == null ? void 0 : Z.toLocaleLowerCase()) : !0;
      }) && v.current === F.key && (v.current = "", b.current = y.current), v.current += F.key, aX(f), f.current = window.setTimeout(() => {
        v.current = "", b.current = y.current, M(!1);
      }, h);
      const j = b.current,
        q = H(B, [...B.slice((j || 0) + 1), ...B.slice(0, (j || 0) + 1)], v.current);
      q !== -1 ? (w(q), y.current = q) : F.key !== " " && (v.current = "", M(!1));
    }),
    L = tl.useMemo(() => ({
      onKeyDown: D
    }), [D]),
    O = tl.useMemo(() => ({
      onKeyDown: D,
      onKeyUp(F) {
        F.key === " " && M(!1);
      }
    }), [D, M]);
  return tl.useMemo(() => l ? {
    reference: L,
    floating: O
  } : {}, [l, L, O]);
}
function T1l(e, t, n) {
  return n === void 0 && (n = !0), e.filter(r => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap(r => [r, ...T1l(e, r.id, n)]);
}
function E1l(e, t) {
  const [n, i] = e;
  let r = !1;
  const s = t.length;
  for (let o = 0, a = s - 1; o < s; a = o++) {
    const [c, l] = t[o] || [0, 0],
      [u, h] = t[a] || [0, 0];
    l >= i != h >= i && n <= (u - c) * (i - l) / (h - l) + c && (r = !r);
  }
  return r;
}
function Ldf(e, t) {
  return e[0] >= t.x && e[0] <= t.x + t.width && e[1] >= t.y && e[1] <= t.y + t.height;
}
function I1l(e) {
  e === void 0 && (e = {});
  const {
      buffer: t = .5,
      blockPointerEvents: n = !1,
      requireIntent: i = !0
    } = e,
    r = {
      current: -1
    };
  let s = !1,
    o = null,
    a = null,
    c = typeof performance < "u" ? performance.now() : 0;
  function l(h, p) {
    const g = performance.now(),
      f = g - c;
    if (o === null || a === null || f === 0) return o = h, a = p, c = g, null;
    const v = h - o,
      b = p - a,
      w = Math.sqrt(v * v + b * b) / f;
    return o = h, a = p, c = g, w;
  }
  const u = h => {
    let {
      x: p,
      y: g,
      placement: f,
      elements: v,
      onClose: b,
      nodeId: y,
      tree: w
    } = h;
    return function (x) {
      function A() {
        aX(r), b();
      }
      if (aX(r), !v.domReference || !v.floating || f == null || p == null || g == null) return;
      const {
          clientX: M,
          clientY: D
        } = x,
        L = [M, D],
        O = Cdf(x),
        F = x.type === "mouseleave",
        H = gws(v.floating, O),
        B = gws(v.domReference, O),
        G = v.domReference.getBoundingClientRect(),
        j = v.floating.getBoundingClientRect(),
        q = f.split("-")[0],
        z = p > j.right - j.width / 2,
        Y = g > j.bottom - j.height / 2,
        Z = Ldf(L, G),
        X = j.width > G.width,
        K = j.height > G.height,
        Q = (X ? G : j).left,
        te = (X ? G : j).right,
        ee = (K ? G : j).top,
        ne = (K ? G : j).bottom;
      if (H && (s = !0, !F)) return;
      if (B && (s = !1), B && !F) {
        s = !0;
        return;
      }
      if (F && R_(x.relatedTarget) && gws(v.floating, x.relatedTarget) || w && T1l(w.nodesRef.current, y).length) return;
      if (q === "top" && g >= G.bottom - 1 || q === "bottom" && g <= G.top + 1 || q === "left" && p >= G.right - 1 || q === "right" && p <= G.left + 1) return A();
      let oe = [];
      switch (q) {
        case "top":
          oe = [[Q, G.top + 1], [Q, j.bottom - 1], [te, j.bottom - 1], [te, G.top + 1]];
          break;
        case "bottom":
          oe = [[Q, j.top + 1], [Q, G.bottom - 1], [te, G.bottom - 1], [te, j.top + 1]];
          break;
        case "left":
          oe = [[j.right - 1, ne], [j.right - 1, ee], [G.left + 1, ee], [G.left + 1, ne]];
          break;
        case "right":
          oe = [[G.right - 1, ne], [G.right - 1, ee], [j.left + 1, ee], [j.left + 1, ne]];
          break;
      }
      function ce(le) {
        let [ue, de] = le;
        switch (q) {
          case "top":
            {
              const pe = [X ? ue + t / 2 : z ? ue + t * 4 : ue - t * 4, de + t + 1],
                fe = [X ? ue - t / 2 : z ? ue + t * 4 : ue - t * 4, de + t + 1],
                me = [[j.left, z || X ? j.bottom - t : j.top], [j.right, z ? X ? j.bottom - t : j.top : j.bottom - t]];
              return [pe, fe, ...me];
            }
          case "bottom":
            {
              const pe = [X ? ue + t / 2 : z ? ue + t * 4 : ue - t * 4, de - t],
                fe = [X ? ue - t / 2 : z ? ue + t * 4 : ue - t * 4, de - t],
                me = [[j.left, z || X ? j.top + t : j.bottom], [j.right, z ? X ? j.top + t : j.bottom : j.top + t]];
              return [pe, fe, ...me];
            }
          case "left":
            {
              const pe = [ue + t + 1, K ? de + t / 2 : Y ? de + t * 4 : de - t * 4],
                fe = [ue + t + 1, K ? de - t / 2 : Y ? de + t * 4 : de - t * 4];
              return [...[[Y || K ? j.right - t : j.left, j.top], [Y ? K ? j.right - t : j.left : j.right - t, j.bottom]], pe, fe];
            }
          case "right":
            {
              const pe = [ue - t, K ? de + t / 2 : Y ? de + t * 4 : de - t * 4],
                fe = [ue - t, K ? de - t / 2 : Y ? de + t * 4 : de - t * 4],
                me = [[Y || K ? j.left + t : j.right, j.top], [Y ? K ? j.left + t : j.right : j.left + t, j.bottom]];
              return [pe, fe, ...me];
            }
        }
      }
      if (!E1l([M, D], oe)) {
        if (s && !Z) return A();
        if (!F && i) {
          const le = l(x.clientX, x.clientY);
          if (le !== null && le < .1) return A();
        }
        E1l([M, D], ce([p, g])) ? !s && i && (r.current = window.setTimeout(A, 40)) : A();
      }
    };
  };
  return u.__options = {
    blockPointerEvents: n
  }, u;
}
var wws,
  x1l,
  Cws,
  Tws,
  ibt,
  rbt,
  MMi,
  D4t,
  A1l,
  R1l,
  Ndf,
  M1l,
  Ews,
  D1l,
  Iws,
  P1l,
  U1n,
  $1n,
  xws,
  Aws,
  DDe,
  h4e,
  Rws,
  Mws,
  sbt,
  H1n,
  W1n,
  DMi,
  L1l,
  Dws,
  N1l,
  G1n,
  j1n,
  Pws,
  Lws,
  Nws,
  O1l,
  p4e,
  F1l,
  V1n,
  Ows,
  Fws,
  B1l,
  U1l,
  $1l,
  Bws,
  H1l,
  W1l,
  Uws,
  G5 = W({
    "floating-ui.react.js"() {
      I(), s1l(), Uw(), H0l(), O0n(), wws = tl.createContext({
        register: () => {},
        unregister: () => {},
        map: new Map(),
        elementsRef: {
          current: []
        }
      }), x1l = "data-floating-ui-focusable", Cws = "active", Tws = "selected", ibt = "ArrowLeft", rbt = "ArrowRight", MMi = "ArrowUp", D4t = "ArrowDown", A1l = [ibt, rbt], R1l = [MMi, D4t], Ndf = [...A1l, ...R1l], M1l = {
        ...tl
      }, Ews = !1, D1l = 0, Iws = () => "floating-ui-" + Math.random().toString(36).slice(2, 6) + D1l++, P1l = M1l.useId, U1n = P1l || kdf, process.env.NODE_ENV !== "production" && ($1n = new Set()), xws = tl.createContext(null), Aws = tl.createContext(null), DDe = () => {
        var e;
        return ((e = tl.useContext(xws)) == null ? void 0 : e.id) || null;
      }, h4e = () => tl.useContext(Aws), Rws = R4t("safe-polygon"), Mws = 0, sbt = {
        inert: new WeakMap(),
        "aria-hidden": new WeakMap(),
        none: new WeakMap()
      }, H1n = new WeakSet(), W1n = {}, DMi = 0, L1l = () => typeof HTMLElement < "u" && "inert" in HTMLElement.prototype, Dws = e => e && (e.host || Dws(e.parentNode)), N1l = (e, t) => t.map(n => {
        if (e.contains(n)) return n;
        const i = Dws(n);
        return e.contains(i) ? i : null;
      }).filter(n => n != null), G1n = {
        border: 0,
        clip: "rect(0 0 0 0)",
        height: "1px",
        margin: "-1px",
        overflow: "hidden",
        padding: 0,
        position: "fixed",
        whiteSpace: "nowrap",
        width: "1px",
        top: 0,
        left: 0
      }, j1n = tl.forwardRef(function (t, n) {
        const [i, r] = tl.useState();
        ER(() => {
          udf() && r("button");
        }, []);
        const s = {
          ref: n,
          tabIndex: 0,
          role: i,
          "aria-hidden": i ? void 0 : !0,
          [R4t("focus-guard")]: "",
          style: G1n
        };
        return m_e("span", {
          ...t,
          ...s
        });
      }), Pws = tl.createContext(null), Lws = R4t("portal"), Nws = () => tl.useContext(Pws), O1l = 20, p4e = [], F1l = tl.forwardRef(function (t, n) {
        return m_e("button", {
          ...t,
          type: "button",
          ref: n,
          tabIndex: -1,
          style: G1n
        });
      }), V1n = 0, Ows = "--floating-ui-scrollbar-width", Fws = () => {}, B1l = tl.forwardRef(function (t, n) {
        const {
          lockScroll: i = !1,
          ...r
        } = t;
        return ER(() => {
          if (i) return V1n++, V1n === 1 && (Fws = Rdf()), () => {
            V1n--, V1n === 0 && Fws();
          };
        }, [i]), m_e("div", {
          ref: n,
          ...r,
          style: {
            position: "fixed",
            overflow: "auto",
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            ...r.style
          }
        });
      }), U1l = {
        pointerdown: "onPointerDown",
        mousedown: "onMouseDown",
        click: "onClick"
      }, $1l = {
        pointerdown: "onPointerDownCapture",
        mousedown: "onMouseDownCapture",
        click: "onClickCapture"
      }, Bws = e => {
        var t, n;
        return {
          escapeKey: typeof e == "boolean" ? e : (t = e?.escapeKey) != null ? t : !1,
          outsidePress: typeof e == "boolean" ? e : (n = e?.outsidePress) != null ? n : !0
        };
      }, H1l = "Escape", W1l = new Map([["select", "listbox"], ["combobox", "listbox"], ["label", !1]]), Uws = e => e.replace(/[A-Z]+(?![a-z])|[A-Z]/g, (t, n) => (n ? "-" : "") + t.toLowerCase());
    }
  });
function Cx(e, t, n = {}) {
  return qr({
    rootClass: e,
    stylexStyles: t,
    className: n.className,
    style: n.style
  });
}
function $ws({
  className: e,
  hasDropIndicator: t = !1,
  size: n,
  style: i,
  hasAttachment: r = !1,
  surfaceStyle: s
}) {
  return s = [Puf(t), s], Cx(q1l, [Duf(n, r), s], {
    className: e,
    style: i
  });
}
function G1l(e) {
  return Cx(LMi, Luf(), {
    style: e
  });
}
function Hws(e = !1, t) {
  return Cx(z1l, [Huf(e), t], {
    className: e ? "ui-menu__list--virtualized" : void 0
  });
}
function Wws(e) {
  return Cx(K1l, [Nuf(), e]);
}
function Odf() {
  return Cx(Y1l, Ouf());
}
function Gws(e, t = !1, n) {
  return Cx(X1l, [Fuf(t), n], {
    style: e
  });
}
function Fdf() {
  return Cx(J1l, Buf());
}
function jws() {
  return Cx(Z1l, Uuf());
}
function Vws() {
  return Cx(Q1l, $uf());
}
function PMi(e = {}, t) {
  return Cx(eTl, [{
    "ui--default-marker": "ui--default-marker",
    $$css: !0
  }, Kks(e), t], {
    className: e.className
  });
}
function Bdf(e = {}, t) {
  return Cx(vTl, [Kks(e), e.disabled && juf(), t], {
    className: e.className
  });
}
function Udf(e = {}) {
  return Cx(gTl, Kks(e), {
    className: e.className
  });
}
function $df(e = {}, t) {
  return Cx(tTl, [Vuf(e), t]);
}
function Hdf(e) {
  return Cx(nTl, [quf(), e]);
}
function Wdf(e = {}, t) {
  return Cx(iTl, [zuf(e), t]);
}
function qws() {
  return Cx(rTl, Yuf());
}
function zws() {
  return Cx(sTl, Xuf());
}
function Kws() {
  return Cx(oTl, Zuf());
}
function Gdf(e) {
  return Cx(aTl, Quf(e));
}
function jdf(e) {
  return Cx(cTl, Juf(e));
}
function Vdf({
  inline: e,
  wrap: t
}) {
  return Cx(lTl, edf({
    inline: e,
    wrap: t
  }));
}
function qdf(e, t) {
  return Cx(uTl, [tdf(), t], {
    className: e
  });
}
function zdf(e) {
  return Cx(dTl, [ndf(), e]);
}
function j1l(e, t) {
  return Cx(hTl, [idf(e), t]);
}
function Kdf() {
  return Cx(pTl, rdf());
}
function Ydf() {
  return Cx(mTl, sdf());
}
function V1l() {
  return Cx(fTl, Kuf());
}
function Xdf(e, t) {
  return Cx(bTl, [odf(e), t]);
}
function Zdf() {
  return Cx(yTl, adf());
}
function Qdf() {
  return Cx(kTl, Wuf());
}
function Jdf() {
  return Cx(wTl, Guf());
}
var q1l,
  LMi,
  z1l,
  K1l,
  Y1l,
  X1l,
  Yws,
  Z1l,
  Q1l,
  J1l,
  eTl,
  tTl,
  nTl,
  iTl,
  rTl,
  sTl,
  oTl,
  aTl,
  cTl,
  lTl,
  uTl,
  dTl,
  hTl,
  pTl,
  mTl,
  gTl,
  fTl,
  vTl,
  _Tl,
  bTl,
  yTl,
  STl,
  kTl,
  wTl,
  CTl,
  cX = W({
    "menu-styles.js"() {
      "use strict";

      I(), J_t(), yh(), q1l = "ui-menu", LMi = "ui-menu__backdrop", z1l = "ui-menu__list", K1l = "ui-menu__content", Y1l = "ui-menu__drop-indicator-slot", X1l = "ui-menu__layout", Yws = "ui-menu__body-scroll", Z1l = "ui-menu__header", Q1l = "ui-menu__footer", J1l = "ui-menu__attachment", eTl = "ui-menu__row", tTl = "ui-menu__item-left", nTl = "ui-menu__item-content", iTl = "ui-menu__item-right", rTl = "ui-menu__item-wrapper", sTl = "ui-menu__item-title", oTl = "ui-menu__item-description", aTl = "ui-menu__text-wrapper", cTl = "ui-menu__title", lTl = "ui-menu__subtitle", uTl = "ui-menu__search-row", dTl = "ui-menu__section", hTl = "ui-menu__section-title", pTl = "ui-menu__section-text-action", mTl = "ui-menu__virtualized-section-divider", gTl = "ui-menu__submenu-trigger", fTl = "ui-menu__submenu-right-section", vTl = "ui-menu__toggle-row", _Tl = "ui-menu__tooltip", bTl = "ui-menu__empty", yTl = "ui-menu__loading", STl = "ui-menu__loading-spinner", kTl = "ui-menu__virtualized-row", wTl = "ui-menu__virtualized-scroller", CTl = Cx(STl, cdf()).className;
    }
  });
import * as TTl from "./react-runtime/react/esm-index-production.js";
function q1n(e) {
  const t = TTl.useContext(NMi);
  if (t === void 0 && !e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: PreviewCardRootContext is missing. PreviewCard parts must be placed within <PreviewCard.Root>." : G_(50));
  return t;
}
var NMi,
  z1n = W({
    "PreviewCardContext.js"() {
      I(), Ey(), NMi = TTl.createContext(void 0), process.env.NODE_ENV !== "production" && (NMi.displayName = "PreviewCardRootContext");
    }
  }),
  K1n,
  OMi = W({
    "NullStore.js"() {
      I(), Q6e(), K1n = class extends kDe {
        setState(e) {}
        update(e) {}
        set(e, t) {}
        notifyAll() {}
      };
    }
  }),
  ETl,
  Xws,
  ITl = W({
    "constants.js"() {
      I(), ETl = 600, Xws = 300;
    }
  });
import * as ehf from "./react-runtime/react/esm-index-production.js";
function thf() {
  const e = new L0e();
  return new K1n(Object.freeze(xTl(void 0, e)), Object.freeze(ATl(e)), Zws);
}
function xTl(e, t, n, i = !1) {
  return {
    ...z0n(t, n, i),
    instantType: void 0,
    adaptiveOrigin: void 0,
    closeDelay: Xws,
    ...e
  };
}
function ATl(e) {
  return {
    popupRef: ehf.createRef(),
    onOpenChange: void 0,
    onOpenChangeComplete: void 0,
    triggerElements: e,
    inlineRectCoordsRef: {
      current: void 0
    }
  };
}
var RTl,
  MTl,
  DTl,
  Zws,
  PTl,
  LTl = W({
    "PreviewCardStore.js"() {
      I(), OMi(), ITl(), K0n(), Q6e(), d4t(), W5(), i_(), aSs(), RTl = Object.defineProperty, MTl = (e, t, n) => t in e ? RTl(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, DTl = (e, t, n) => MTl(e, typeof t != "symbol" ? t + "" : t, n), Zws = {
        ...p4t,
        instantType: e => e.instantType,
        adaptiveOrigin: e => e.adaptiveOrigin,
        closeDelay: e => e.closeDelay
      }, PTl = class extends kDe {
        constructor(e, t, n) {
          const i = new L0e();
          super(xTl(e, i, t, n), ATl(i), Zws), DTl(this, "setOpen", (r, s) => {
            const {
              inlineRectCoordsRef: o
            } = this.context;
            Nkl(this, r, s, {
              onBeforeDispatch() {
                const a = s.event;
                r && s.reason === w2 && s.trigger && "clientX" in a && "clientY" in a && o.current?.element !== s.trigger && Skl(o, s.trigger, a.clientX, a.clientY);
              }
            });
          });
        }
      };
    }
  });
import * as nhf from "./react-runtime/react/esm-index-production.js";
import { jsxs as ihf, jsx as Y1n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function NTl(e) {
  const {
      open: t,
      defaultOpen: n = !1,
      onOpenChange: i,
      onOpenChangeComplete: r,
      actionsRef: s,
      handle: o,
      triggerId: a,
      defaultTriggerId: c = null,
      children: l
    } = e,
    u = hRi((y, w) => new PTl({
      open: n,
      openProp: t,
      activeTriggerId: c,
      triggerIdProp: a
    }, y, w));
  u.useControlledProp("openProp", t), u.useControlledProp("triggerIdProp", a), u.useContextCallback("onOpenChange", i), u.useContextCallback("onOpenChangeComplete", r);
  const h = u.useState("open"),
    p = u.useState("activeTriggerId"),
    g = u.useState("mounted"),
    f = u.useState("payload");
  G0n(u, {
    closeOnActiveTriggerUnmount: !0
  });
  const {
    forceUnmount: v
  } = j0n(h, u, () => {
    u.context.inlineRectCoordsRef.current = void 0;
  });
  Bl(() => {
    h && p == null && u.set("payload", void 0);
  }, [u, p, h]), nhf.useImperativeHandle(s, () => ({
    unmount: v,
    close: () => u.setOpen(!1, ih(e4e))
  }), [v, u]);
  const b = h || g;
  return ihf(NMi.Provider, {
    value: u,
    children: [o && Y1n(H0n, {
      handle: o,
      store: u
    }), b && Y1n(rhf, {
      store: u
    }), typeof l == "function" ? l({
      payload: f
    }) : l]
  });
}
function rhf({
  store: e
}) {
  const t = e.useState("floatingRootContext"),
    n = N_t(t);
  return V0n(e, {
    activeTriggerProps: n.reference,
    inactiveTriggerProps: n.trigger,
    popupProps: n.floating
  }), null;
}
var FMi,
  OTl = W({
    "PreviewCardRoot.js"() {
      I(), P0e(), of(), z1n(), Zy(), LTl(), W5(), i_(), O_t(), Oee(), FMi = t4t(function (t) {
        return q1n(!0) ? Y1n(NTl, {
          ...t
        }) : Y1n(Kys, {
          children: Y1n(NTl, {
            ...t
          })
        });
      }), process.env.NODE_ENV !== "production" && (FMi.displayName = "PreviewCardRoot");
    }
  });
import * as FTl from "./react-runtime/react/esm-index-production.js";
function shf() {
  const e = FTl.useContext(BMi);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <PreviewCard.Portal> is missing." : G_(48));
  return e;
}
var BMi,
  BTl = W({
    "PreviewCardPortalContext.js"() {
      I(), Ey(), BMi = FTl.createContext(void 0), process.env.NODE_ENV !== "production" && (BMi.displayName = "PreviewCardPortalContext");
    }
  });
import * as UTl from "./react-runtime/react/esm-index-production.js";
import * as ohf from "./react-runtime/react-dom/esm-index-production.js";
import { jsxs as ahf } from "./react-runtime/react/esm-jsx-runtime-production.js";
var UMi,
  $Tl = W({
    "FloatingPortalLite.js"() {
      I(), D_t(), UMi = UTl.forwardRef(function (t, n) {
        const {
            children: i,
            container: r,
            className: s,
            render: o,
            style: a,
            ...c
          } = t,
          {
            node: l,
            subtree: u
          } = ISl({
            container: r,
            ref: n,
            componentProps: t,
            elementProps: c
          });
        return !u && !l ? null : ahf(UTl.Fragment, {
          children: [u, l && ohf.createPortal(i, l)]
        });
      }), process.env.NODE_ENV !== "production" && (UMi.displayName = "FloatingPortalLite");
    }
  });
import * as chf from "./react-runtime/react/esm-index-production.js";
import { jsx as HTl } from "./react-runtime/react/esm-jsx-runtime-production.js";
var $Mi,
  WTl = W({
    "PreviewCardPortal.js"() {
      I(), z1n(), BTl(), $Tl(), $Mi = chf.forwardRef(function (t, n) {
        const {
          keepMounted: i = !1,
          ...r
        } = t;
        return q1n().useState("mounted") || i ? HTl(BMi.Provider, {
          value: i,
          children: HTl(UMi, {
            ref: n,
            ...r
          })
        }) : null;
      }), process.env.NODE_ENV !== "production" && ($Mi.displayName = "PreviewCardPortal");
    }
  });
import * as lhf from "./react-runtime/react/esm-index-production.js";