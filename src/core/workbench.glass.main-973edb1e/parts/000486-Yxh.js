function Yxh(t, e) {
  const {
      open: n,
      onOpenChange: i,
      elements: r,
      floatingId: s
    } = t,
    {
      listRef: o,
      activeIndex: a,
      onNavigate: l = () => {},
      enabled: c = !0,
      selectedIndex: u = null,
      allowEscape: d = !1,
      loop: h = !1,
      nested: p = !1,
      rtl: f = !1,
      virtual: g = !1,
      focusItemOnOpen: _ = "auto",
      focusItemOnHover: b = !0,
      openOnArrowKeyDown: y = !0,
      disabledIndices: S = void 0,
      orientation: k = "vertical",
      parentOrientation: w,
      cols: T = 1,
      scrollItemIntoView: I = !0,
      virtualItemRef: A,
      itemSizes: P,
      dense: M = !1
    } = e;
  process.env.NODE_ENV !== "production" && (d && (h || Dua("`useListNavigation` looping must be enabled to allow escaping."), g || Dua("`useListNavigation` must be virtual to allow escaping.")), k === "vertical" && T > 1 && Dua("In grid list navigation mode (`cols` > 1), the `orientation` should", 'be either "horizontal" or "both".'));
  const N = zLr(r.floating),
    O = UZ(N),
    U = _We(),
    j = qit();
  K3(() => {
    t.dataRef.current.orientation = k;
  }, [t, k]);
  const $ = jW(() => {
      l(z.current === -1 ? null : z.current);
    }),
    H = Aua(r.domReference),
    W = cu.useRef(_),
    z = cu.useRef(u ?? -1),
    K = cu.useRef(null),
    G = cu.useRef(!0),
    Y = cu.useRef($),
    Q = cu.useRef(!!r.floating),
    X = cu.useRef(n),
    ee = cu.useRef(!1),
    te = cu.useRef(!1),
    ie = UZ(S),
    re = UZ(n),
    se = UZ(I),
    oe = UZ(u),
    [le, ce] = cu.useState(),
    [ae, de] = cu.useState(),
    ue = jW(() => {
      function ye(Re) {
        if (g) {
          var Me;
          (Me = Re.id) != null && Me.endsWith("-fui-option") && (Re.id = s + "-" + Math.random().toString(16).slice(2, 10)), ce(Re.id), j?.events.emit("virtualfocus", Re), A && (A.current = Re);
        } else _jt(Re, {
          sync: ee.current,
          preventScroll: !0
        });
      }
      const Te = o.current[z.current],
        Ce = te.current;
      Te && ye(Te), (ee.current ? Re => Re() : requestAnimationFrame)(() => {
        const Re = o.current[z.current] || Te;
        if (!Re) return;
        Te || ye(Re);
        const Me = se.current;
        Me && me && (Ce || !G.current) && (Re.scrollIntoView == null || Re.scrollIntoView(typeof Me == "boolean" ? {
          block: "nearest",
          inline: "nearest"
        } : Me));
      });
    });
  K3(() => {
    c && (n && r.floating ? W.current && u != null && (te.current = !0, z.current = u, $()) : Q.current && (z.current = -1, Y.current()));
  }, [c, n, r.floating, u, $]), K3(() => {
    if (c && n && r.floating) if (a == null) {
      if (ee.current = !1, oe.current != null) return;
      if (Q.current && (z.current = -1, ue()), (!X.current || !Q.current) && W.current && (K.current != null || W.current === !0 && K.current == null)) {
        let ye = 0;
        const Te = () => {
          o.current[0] == null ? (ye < 2 && (ye ? requestAnimationFrame : queueMicrotask)(Te), ye++) : (z.current = K.current == null || Gua(K.current, k, f) || p ? Rua(o, ie.current) : kxh(o, ie.current), K.current = null, $());
        };
        Te();
      }
    } else bpi(o, a) || (z.current = a, ue(), te.current = !1);
  }, [c, n, r.floating, a, oe, p, o, k, f, $, ue, ie]), K3(() => {
    var ye;
    if (!c || r.floating || !j || g || !Q.current) return;
    const Te = j.nodesRef.current,
      Ce = (ye = Te.find(Me => Me.id === U)) == null || (ye = ye.context) == null ? void 0 : ye.elements.floating,
      De = tkt($oe(r.floating)),
      Re = Te.some(Me => Me.context && Ahe(Me.context.elements.floating, De));
    Ce && !Re && G.current && Ce.focus({
      preventScroll: !0
    });
  }, [c, r.floating, j, U, g]), K3(() => {
    if (!c || !j || !g || U) return;
    function ye(Te) {
      de(Te.id), A && (A.current = Te);
    }
    return j.events.on("virtualfocus", ye), () => {
      j.events.off("virtualfocus", ye);
    };
  }, [c, j, g, U, A]), K3(() => {
    Y.current = $, X.current = n, Q.current = !!r.floating;
  }), K3(() => {
    n || (K.current = null, W.current = _);
  }, [n, _]);
  const pe = a != null,
    me = cu.useMemo(() => {
      function ye(Ce) {
        if (!re.current) return;
        const De = o.current.indexOf(Ce);
        De !== -1 && z.current !== De && (z.current = De, $());
      }
      return {
        onFocus(Ce) {
          let {
            currentTarget: De
          } = Ce;
          ee.current = !0, ye(De);
        },
        onClick: Ce => {
          let {
            currentTarget: De
          } = Ce;
          return De.focus({
            preventScroll: !0
          });
        },
        onMouseMove(Ce) {
          let {
            currentTarget: De
          } = Ce;
          ee.current = !0, te.current = !1, b && ye(De);
        },
        onPointerLeave(Ce) {
          let {
            pointerType: De
          } = Ce;
          if (!(!G.current || De === "touch") && (ee.current = !0, !!b && (z.current = -1, $(), !g))) {
            var Re;
            (Re = O.current) == null || Re.focus({
              preventScroll: !0
            });
          }
        }
      };
    }, [re, O, b, o, $, g]),
    fe = cu.useCallback(() => {
      var ye;
      return w ?? (j == null || (ye = j.nodesRef.current.find(Te => Te.id === U)) == null || (ye = ye.context) == null || (ye = ye.dataRef) == null ? void 0 : ye.current.orientation);
    }, [U, j, w]),
    be = jW(ye => {
      if (G.current = !1, ee.current = !0, ye.which === 229 || !re.current && ye.currentTarget === O.current) return;
      if (p && Kxh(ye.key, k, f, T)) {
        tOr(ye.key, fe()) || vne(ye), i(!1, ye.nativeEvent, "list-navigation"), MC(r.domReference) && (g ? j?.events.emit("virtualfocus", r.domReference) : r.domReference.focus());
        return;
      }
      const Te = z.current,
        Ce = Rua(o, S),
        De = kxh(o, S);
      if (H || (ye.key === "Home" && (vne(ye), z.current = Ce, $()), ye.key === "End" && (vne(ye), z.current = De, $())), T > 1) {
        const Re = P || Array.from({
            length: o.current.length
          }, () => ({
            width: 1,
            height: 1
          })),
          Me = Ux1(Re, T, M),
          Fe = Me.findIndex(Le => Le != null && !KLr(o, Le, S)),
          we = Me.reduce((Le, qe, Ue) => qe != null && !KLr(o, qe, S) ? Ue : Le, -1),
          $e = Me[Bx1({
            current: Me.map(Le => Le != null ? o.current[Le] : null)
          }, {
            event: ye,
            orientation: k,
            loop: h,
            rtl: f,
            cols: T,
            disabledIndices: $x1([...((typeof S != "function" ? S : null) || o.current.map((Le, qe) => KLr(o, qe, S) ? qe : void 0)), void 0], Me),
            minIndex: Fe,
            maxIndex: we,
            prevIndex: jx1(z.current > De ? Ce : z.current, Re, Me, T, ye.key === z1n ? "bl" : ye.key === (f ? bjt : yjt) ? "tr" : "tl"),
            stopEvent: !0
          })];
        if ($e != null && (z.current = $e, $()), k === "both") return;
      }
      if (tOr(ye.key, k)) {
        if (vne(ye), n && !g && tkt(ye.currentTarget.ownerDocument) === ye.currentTarget) {
          z.current = Gua(ye.key, k, f) ? Ce : De, $();
          return;
        }
        Gua(ye.key, k, f) ? h ? z.current = Te >= De ? d && Te !== o.current.length ? -1 : Ce : Hoe(o, {
          startingIndex: Te,
          disabledIndices: S
        }) : z.current = Math.min(De, Hoe(o, {
          startingIndex: Te,
          disabledIndices: S
        })) : h ? z.current = Te <= Ce ? d && Te !== -1 ? o.current.length : De : Hoe(o, {
          startingIndex: Te,
          decrement: !0,
          disabledIndices: S
        }) : z.current = Math.max(Ce, Hoe(o, {
          startingIndex: Te,
          decrement: !0,
          disabledIndices: S
        })), bpi(o, z.current) && (z.current = -1), $();
      }
    }),
    ge = cu.useMemo(() => g && n && pe && {
      "aria-activedescendant": ae || le
    }, [g, n, pe, ae, le]),
    _e = cu.useMemo(() => ({
      "aria-orientation": k === "both" ? void 0 : k,
      ...(H ? {} : ge),
      onKeyDown: be,
      onPointerMove() {
        G.current = !0;
      }
    }), [ge, be, k, H]),
    Ee = cu.useMemo(() => {
      function ye(Ce) {
        _ === "auto" && yxh(Ce.nativeEvent) && (W.current = !0);
      }
      function Te(Ce) {
        W.current = _, _ === "auto" && Sxh(Ce.nativeEvent) && (W.current = !0);
      }
      return {
        ...ge,
        onKeyDown(Ce) {
          G.current = !1;
          const De = Ce.key.startsWith("Arrow"),
            Re = ["Home", "End"].includes(Ce.key),
            Me = De || Re,
            Fe = Vxh(Ce.key, k, f),
            we = Kxh(Ce.key, k, f, T),
            $e = Vxh(Ce.key, fe(), f),
            Le = tOr(Ce.key, k),
            qe = (p ? $e : Le) || Ce.key === "Enter" || Ce.key.trim() === "";
          if (g && n) {
            const Je = j?.nodesRef.current.find(rt => rt.parentId == null),
              it = j && Je ? Ox1(j.nodesRef.current, Je.id) : null;
            if (Me && it && A) {
              const rt = new KeyboardEvent("keydown", {
                key: Ce.key,
                bubbles: !0
              });
              if (Fe || we) {
                var Ue, Pe;
                const Ke = ((Ue = it.context) == null ? void 0 : Ue.elements.domReference) === Ce.currentTarget,
                  nt = we && !Ke ? (Pe = it.context) == null ? void 0 : Pe.elements.domReference : Fe ? o.current.find(ze => ze?.id === le) : null;
                nt && (vne(Ce), nt.dispatchEvent(rt), de(void 0));
              }
              if ((Le || Re) && it.context && it.context.open && it.parentId && Ce.currentTarget !== it.context.elements.domReference) {
                var Oe;
                vne(Ce), (Oe = it.context.elements.domReference) == null || Oe.dispatchEvent(rt);
                return;
              }
            }
            return be(Ce);
          }
          if (!(!n && !y && De)) {
            if (qe) {
              const Je = tOr(Ce.key, fe());
              K.current = p && Je ? null : Ce.key;
            }
            if (p) {
              $e && (vne(Ce), n ? (z.current = Rua(o, ie.current), $()) : i(!0, Ce.nativeEvent, "list-navigation"));
              return;
            }
            Le && (u != null && (z.current = u), vne(Ce), !n && y ? i(!0, Ce.nativeEvent, "list-navigation") : be(Ce), n && $());
          }
        },
        onFocus() {
          n && !g && (z.current = -1, $());
        },
        onPointerDown: Te,
        onPointerEnter: Te,
        onMouseDown: ye,
        onClick: ye
      };
    }, [le, ge, T, be, ie, _, o, p, $, i, n, y, k, fe, f, u, j, g, A]);
  return cu.useMemo(() => c ? {
    reference: Ee,
    floating: _e,
    item: me
  } : {}, [c, Ee, _e, me]);
}
function qua(t, e) {
  var n, i;
  e === void 0 && (e = {});
  const {
      open: r,
      elements: s,
      floatingId: o
    } = t,
    {
      enabled: a = !0,
      role: l = "dialog"
    } = e,
    c = wpi(),
    u = ((n = s.domReference) == null ? void 0 : n.id) || c,
    d = cu.useMemo(() => {
      var y;
      return ((y = zLr(s.floating)) == null ? void 0 : y.id) || o;
    }, [s.floating, o]),
    h = (i = gAh.get(l)) != null ? i : l,
    f = _We() != null,
    g = cu.useMemo(() => h === "tooltip" || l === "label" ? {
      ["aria-" + (l === "label" ? "labelledby" : "describedby")]: r ? d : void 0
    } : {
      "aria-expanded": r ? "true" : "false",
      "aria-haspopup": h === "alertdialog" ? "dialog" : h,
      "aria-controls": r ? d : void 0,
      ...(h === "listbox" && {
        role: "combobox"
      }),
      ...(h === "menu" && {
        id: u
      }),
      ...(h === "menu" && f && {
        role: "menuitem"
      }),
      ...(l === "select" && {
        "aria-autocomplete": "none"
      }),
      ...(l === "combobox" && {
        "aria-autocomplete": "list"
      })
    }, [h, d, f, r, u, l]),
    _ = cu.useMemo(() => {
      const y = {
        id: d,
        ...(h && {
          role: h
        })
      };
      return h === "tooltip" || l === "label" ? y : {
        ...y,
        ...(h === "menu" && {
          "aria-labelledby": u
        })
      };
    }, [h, d, u, l]),
    b = cu.useCallback(y => {
      let {
        active: S,
        selected: k
      } = y;
      const w = {
        role: "option",
        ...(S && {
          id: d + "-fui-option"
        })
      };
      switch (l) {
        case "select":
        case "combobox":
          return {
            ...w,
            "aria-selected": k
          };
      }
      return {};
    }, [d, l]);
  return cu.useMemo(() => a ? {
    reference: g,
    floating: _,
    item: b
  } : {}, [a, g, _, b]);
}
function q1n(t, e) {
  return typeof t == "function" ? t(e) : t;
}
function nA1(t, e) {
  const [n, i] = cu.useState(t);
  return t && !n && i(!0), cu.useEffect(() => {
    if (!t && n) {
      const r = setTimeout(() => i(!1), e);
      return () => clearTimeout(r);
    }
  }, [t, n, e]), n;
}
function Xxh(t, e) {
  e === void 0 && (e = {});
  const {
      open: n,
      elements: {
        floating: i
      }
    } = t,
    {
      duration: r = 250
    } = e,
    o = (typeof r == "number" ? r : r.close) || 0,
    [a, l] = cu.useState("unmounted"),
    c = nA1(n, o);
  return !c && a === "close" && l("unmounted"), K3(() => {
    if (i) {
      if (n) {
        l("initial");
        const u = requestAnimationFrame(() => {
          Lxh.flushSync(() => {
            l("open");
          });
        });
        return () => {
          cancelAnimationFrame(u);
        };
      }
      l("close");
    }
  }, [n, i]), {
    isMounted: c,
    status: a
  };
}
function Qxh(t, e) {
  e === void 0 && (e = {});
  const {
      initial: n = {
        opacity: 0
      },
      open: i,
      close: r,
      common: s,
      duration: o = 250
    } = e,
    a = t.placement,
    l = a.split("-")[0],
    c = cu.useMemo(() => ({
      side: l,
      placement: a
    }), [l, a]),
    u = typeof o == "number",
    d = (u ? o : o.open) || 0,
    h = (u ? o : o.close) || 0,
    [p, f] = cu.useState(() => ({
      ...q1n(s, c),
      ...q1n(n, c)
    })),
    {
      isMounted: g,
      status: _
    } = Xxh(t, {
      duration: o
    }),
    b = UZ(n),
    y = UZ(i),
    S = UZ(r),
    k = UZ(s);
  return K3(() => {
    const w = q1n(b.current, c),
      T = q1n(S.current, c),
      I = q1n(k.current, c),
      A = q1n(y.current, c) || Object.keys(w).reduce((P, M) => (P[M] = "", P), {});
    if (_ === "initial" && f(P => ({
      transitionProperty: P.transitionProperty,
      ...I,
      ...w
    })), _ === "open" && f({
      transitionProperty: Object.keys(A).map(lda).join(","),
      transitionDuration: d + "ms",
      ...I,
      ...A
    }), _ === "close") {
      const P = T || w;
      f({
        transitionProperty: Object.keys(P).map(lda).join(","),
        transitionDuration: h + "ms",
        ...I,
        ...P
      });
    }
  }, [h, S, b, y, k, d, _, c]), {
    isMounted: g,
    styles: p
  };
}
function Zxh(t, e) {
  var n;
  const {
      open: i,
      dataRef: r
    } = t,
    {
      listRef: s,
      activeIndex: o,
      onMatch: a,
      onTypingChange: l,
      enabled: c = !0,
      findMatch: u = null,
      resetMs: d = 750,
      ignoreKeys: h = [],
      selectedIndex: p = null
    } = e,
    f = cu.useRef(-1),
    g = cu.useRef(""),
    _ = cu.useRef((n = p ?? o) != null ? n : -1),
    b = cu.useRef(null),
    y = jW(a),
    S = jW(l),
    k = UZ(u),
    w = UZ(h);
  K3(() => {
    i && (Woe(f), b.current = null, g.current = "");
  }, [i]), K3(() => {
    if (i && g.current === "") {
      var M;
      _.current = (M = p ?? o) != null ? M : -1;
    }
  }, [i, p, o]);
  const T = jW(M => {
      M ? r.current.typing || (r.current.typing = M, S(M)) : r.current.typing && (r.current.typing = M, S(M));
    }),
    I = jW(M => {
      function N(H, W, z) {
        const K = k.current ? k.current(W, z) : W.find(G => G?.toLocaleLowerCase().indexOf(z.toLocaleLowerCase()) === 0);
        return K ? H.indexOf(K) : -1;
      }
      const O = s.current;
      if (g.current.length > 0 && g.current[0] !== " " && (N(O, O, g.current) === -1 ? T(!1) : M.key === " " && vne(M)), O == null || w.current.includes(M.key) || M.key.length !== 1 || M.ctrlKey || M.metaKey || M.altKey) return;
      i && M.key !== " " && (vne(M), T(!0)), O.every(H => {
        var W, z;
        return H ? ((W = H[0]) == null ? void 0 : W.toLocaleLowerCase()) !== ((z = H[1]) == null ? void 0 : z.toLocaleLowerCase()) : !0;
      }) && g.current === M.key && (g.current = "", _.current = b.current), g.current += M.key, Woe(f), f.current = window.setTimeout(() => {
        g.current = "", _.current = b.current, T(!1);
      }, d);
      const j = _.current,
        $ = N(O, [...O.slice((j || 0) + 1), ...O.slice(0, (j || 0) + 1)], g.current);
      $ !== -1 ? (y($), b.current = $) : M.key !== " " && (g.current = "", T(!1));
    }),
    A = cu.useMemo(() => ({
      onKeyDown: I
    }), [I]),
    P = cu.useMemo(() => ({
      onKeyDown: I,
      onKeyUp(M) {
        M.key === " " && T(!1);
      }
    }), [I, T]);
  return cu.useMemo(() => c ? {
    reference: A,
    floating: P
  } : {}, [c, A, P]);
}
function Jxh(t, e, n) {
  return n === void 0 && (n = !0), t.filter(r => {
    var s;
    return r.parentId === e && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap(r => [r, ...Jxh(t, r.id, n)]);
}
function eAh(t, e) {
  const [n, i] = t;
  let r = !1;
  const s = e.length;
  for (let o = 0, a = s - 1; o < s; a = o++) {
    const [l, c] = e[o] || [0, 0],
      [u, d] = e[a] || [0, 0];
    c >= i != d >= i && n <= (u - l) * (i - c) / (d - c) + l && (r = !r);
  }
  return r;
}
function iA1(t, e) {
  return t[0] >= e.x && t[0] <= e.x + e.width && t[1] >= e.y && t[1] <= e.y + e.height;
}
function tAh(t) {
  t === void 0 && (t = {});
  const {
      buffer: e = .5,
      blockPointerEvents: n = !1,
      requireIntent: i = !0
    } = t,
    r = {
      current: -1
    };
  let s = !1,
    o = null,
    a = null,
    l = typeof performance < "u" ? performance.now() : 0;
  function c(d, h) {
    const p = performance.now(),
      f = p - l;
    if (o === null || a === null || f === 0) return o = d, a = h, l = p, null;
    const g = d - o,
      _ = h - a,
      y = Math.sqrt(g * g + _ * _) / f;
    return o = d, a = h, l = p, y;
  }
  const u = d => {
    let {
      x: h,
      y: p,
      placement: f,
      elements: g,
      onClose: _,
      nodeId: b,
      tree: y
    } = d;
    return function (k) {
      function w() {
        Woe(r), _();
      }
      if (Woe(r), !g.domReference || !g.floating || f == null || h == null || p == null) return;
      const {
          clientX: T,
          clientY: I
        } = k,
        A = [T, I],
        P = Vx1(k),
        M = k.type === "mouseleave",
        N = Bua(g.floating, P),
        O = Bua(g.domReference, P),
        U = g.domReference.getBoundingClientRect(),
        j = g.floating.getBoundingClientRect(),
        $ = f.split("-")[0],
        H = h > j.right - j.width / 2,
        W = p > j.bottom - j.height / 2,
        z = iA1(A, U),
        K = j.width > U.width,
        G = j.height > U.height,
        Y = (K ? U : j).left,
        Q = (K ? U : j).right,
        X = (G ? U : j).top,
        ee = (G ? U : j).bottom;
      if (N && (s = !0, !M)) return;
      if (O && (s = !1), O && !M) {
        s = !0;
        return;
      }
      if (M && Vb(k.relatedTarget) && Bua(g.floating, k.relatedTarget) || y && Jxh(y.nodesRef.current, b).length) return;
      if ($ === "top" && p >= U.bottom - 1 || $ === "bottom" && p <= U.top + 1 || $ === "left" && h >= U.right - 1 || $ === "right" && h <= U.left + 1) return w();
      let te = [];
      switch ($) {
        case "top":
          te = [[Y, U.top + 1], [Y, j.bottom - 1], [Q, j.bottom - 1], [Q, U.top + 1]];
          break;
        case "bottom":
          te = [[Y, j.top + 1], [Y, U.bottom - 1], [Q, U.bottom - 1], [Q, j.top + 1]];
          break;
        case "left":
          te = [[j.right - 1, ee], [j.right - 1, X], [U.left + 1, X], [U.left + 1, ee]];
          break;
        case "right":
          te = [[U.right - 1, ee], [U.right - 1, X], [j.left + 1, X], [j.left + 1, ee]];
          break;
      }
      function ie(re) {
        let [se, oe] = re;
        switch ($) {
          case "top":
            {
              const le = [K ? se + e / 2 : H ? se + e * 4 : se - e * 4, oe + e + 1],
                ce = [K ? se - e / 2 : H ? se + e * 4 : se - e * 4, oe + e + 1],
                ae = [[j.left, H || K ? j.bottom - e : j.top], [j.right, H ? K ? j.bottom - e : j.top : j.bottom - e]];
              return [le, ce, ...ae];
            }
          case "bottom":
            {
              const le = [K ? se + e / 2 : H ? se + e * 4 : se - e * 4, oe - e],
                ce = [K ? se - e / 2 : H ? se + e * 4 : se - e * 4, oe - e],
                ae = [[j.left, H || K ? j.top + e : j.bottom], [j.right, H ? K ? j.top + e : j.bottom : j.top + e]];
              return [le, ce, ...ae];
            }
          case "left":
            {
              const le = [se + e + 1, G ? oe + e / 2 : W ? oe + e * 4 : oe - e * 4],
                ce = [se + e + 1, G ? oe - e / 2 : W ? oe + e * 4 : oe - e * 4];
              return [...[[W || G ? j.right - e : j.left, j.top], [W ? G ? j.right - e : j.left : j.right - e, j.bottom]], le, ce];
            }
          case "right":
            {
              const le = [se - e, G ? oe + e / 2 : W ? oe + e * 4 : oe - e * 4],
                ce = [se - e, G ? oe - e / 2 : W ? oe + e * 4 : oe - e * 4],
                ae = [[W || G ? j.left + e : j.right, j.top], [W ? G ? j.left + e : j.right : j.left + e, j.bottom]];
              return [le, ce, ...ae];
            }
        }
      }
      if (!eAh([T, I], te)) {
        if (s && !z) return w();
        if (!M && i) {
          const re = c(k.clientX, k.clientY);
          if (re !== null && re < .1) return w();
        }
        eAh([T, I], ie([h, p])) ? !s && i && (r.current = window.setTimeout(w, 40)) : w();
      }
    };
  };
  return u.__options = {
    blockPointerEvents: n
  }, u;
}
var zua,
  nAh,
  Vua,
  Kua,
  bjt,
  yjt,
  nOr,
  z1n,
  iAh,
  rAh,
  rA1,
  sAh,
  Yua,
  oAh,
  Xua,
  aAh,
  wpi,
  Cpi,
  Qua,
  Zua,
  _We,
  qit,
  Jua,
  eda,
  Sjt,
  Tpi,
  Epi,
  iOr,
  lAh,
  tda,
  cAh,
  Ipi,
  xpi,
  nda,
  ida,
  rda,
  uAh,
  zit,
  dAh,
  Api,
  sda,
  oda,
  hAh,
  pAh,
  mAh,
  ada,
  fAh,
  gAh,
  lda,
  W6 = L({
    "floating-ui.react.js"() {
      E(), Dxh(), tC(), fxh(), k1n(), zua = cu.createContext({
        register: () => {},
        unregister: () => {},
        map: new Map(),
        elementsRef: {
          current: []
        }
      }), nAh = "data-floating-ui-focusable", Vua = "active", Kua = "selected", bjt = "ArrowLeft", yjt = "ArrowRight", nOr = "ArrowUp", z1n = "ArrowDown", iAh = [bjt, yjt], rAh = [nOr, z1n], rA1 = [...iAh, ...rAh], sAh = {
        ...cu
      }, Yua = !1, oAh = 0, Xua = () => "floating-ui-" + Math.random().toString(36).slice(2, 6) + oAh++, aAh = sAh.useId, wpi = aAh || qx1, process.env.NODE_ENV !== "production" && (Cpi = new Set()), Qua = cu.createContext(null), Zua = cu.createContext(null), _We = () => {
        var t;
        return ((t = cu.useContext(Qua)) == null ? void 0 : t.id) || null;
      }, qit = () => cu.useContext(Zua), Jua = G1n("safe-polygon"), eda = 0, Sjt = {
        inert: new WeakMap(),
        "aria-hidden": new WeakMap(),
        none: new WeakMap()
      }, Tpi = new WeakSet(), Epi = {}, iOr = 0, lAh = () => typeof HTMLElement < "u" && "inert" in HTMLElement.prototype, tda = t => t && (t.host || tda(t.parentNode)), cAh = (t, e) => e.map(n => {
        if (t.contains(n)) return n;
        const i = tda(n);
        return t.contains(i) ? i : null;
      }).filter(n => n != null), Ipi = {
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
      }, xpi = cu.forwardRef(function (e, n) {
        const [i, r] = cu.useState();
        K3(() => {
          Dx1() && r("button");
        }, []);
        const s = {
          ref: n,
          tabIndex: 0,
          role: i,
          "aria-hidden": i ? void 0 : !0,
          [G1n("focus-guard")]: "",
          style: Ipi
        };
        return ZRe("span", {
          ...e,
          ...s
        });
      }), nda = cu.createContext(null), ida = G1n("portal"), rda = () => cu.useContext(nda), uAh = 20, zit = [], dAh = cu.forwardRef(function (e, n) {
        return ZRe("button", {
          ...e,
          type: "button",
          ref: n,
          tabIndex: -1,
          style: Ipi
        });
      }), Api = 0, sda = "--floating-ui-scrollbar-width", oda = () => {}, hAh = cu.forwardRef(function (e, n) {
        const {
          lockScroll: i = !1,
          ...r
        } = e;
        return K3(() => {
          if (i) return Api++, Api === 1 && (oda = Jx1()), () => {
            Api--, Api === 0 && oda();
          };
        }, [i]), ZRe("div", {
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
      }), pAh = {
        pointerdown: "onPointerDown",
        mousedown: "onMouseDown",
        click: "onClick"
      }, mAh = {
        pointerdown: "onPointerDownCapture",
        mousedown: "onMouseDownCapture",
        click: "onClickCapture"
      }, ada = t => {
        var e, n;
        return {
          escapeKey: typeof t == "boolean" ? t : (e = t?.escapeKey) != null ? e : !1,
          outsidePress: typeof t == "boolean" ? t : (n = t?.outsidePress) != null ? n : !0
        };
      }, fAh = "Escape", gAh = new Map([["select", "listbox"], ["combobox", "listbox"], ["label", !1]]), lda = t => t.replace(/[A-Z]+(?![a-z])|[A-Z]/g, (e, n) => (n ? "-" : "") + e.toLowerCase());
    }
  });
function gM(t, e, n = {}) {
  return yr({
    rootClass: t,
    stylexStyles: e,
    className: n.className,
    style: n.style
  });
}
function rOr({
  className: t,
  hasDropIndicator: e = !1,
  size: n,
  style: i,
  hasAttachment: r = !1,
  surfaceStyle: s
}) {
  return s = [nx1(e), s], gM(gda, [tx1(n, r), s], {
    className: t,
    style: i
  });
}
function vAh(t) {
  return gM(lOr, ix1(), {
    style: t
  });
}
function sOr(t = !1, e) {
  return gM(vda, [ux1(t), e], {
    className: t ? "ui-menu__list--virtualized" : void 0
  });
}
function oOr(t) {
  return gM(_da, [rx1(), t]);
}
function sA1() {
  return gM(bAh, sx1());
}
function cda(t, e = !1, n) {
  return gM(yAh, [ox1(e), n], {
    style: t
  });
}
function oA1() {
  return gM(wAh, ax1());
}
function uda() {
  return gM(SAh, lx1());
}
function dda() {
  return gM(kAh, cx1());
}
function Rpi(t = {}, e) {
  return gM(yda, [{
    "ui--default-marker": "ui--default-marker",
    $$css: !0
  }, vua(t), e], {
    className: t.className
  });
}
function aA1(t = {}, e) {
  return gM(OAh, [vua(t), t.disabled && px1(), e], {
    className: t.className
  });
}
function lA1(t = {}) {
  return gM(NAh, vua(t), {
    className: t.className
  });
}
function cA1(t = {}, e) {
  return gM(Sda, [mx1(t), e]);
}
function uA1(t) {
  return gM(kda, [fx1(), t]);
}
function dA1(t = {}, e) {
  return gM(wda, [gx1(t), e]);
}
function hda() {
  return gM(CAh, _x1());
}
function aOr() {
  return gM(Cda, bx1());
}
function pda() {
  return gM(TAh, yx1());
}
function hA1(t) {
  return gM(EAh, Sx1(t));
}
function pA1(t) {
  return gM(IAh, kx1(t));
}
function mA1({
  inline: t,
  wrap: e
}) {
  return gM(xAh, wx1({
    inline: t,
    wrap: e
  }));
}
function fA1(t, e) {
  return gM(AAh, [Cx1(), e], {
    className: t
  });
}
function gA1(t) {
  return gM(RAh, [Tx1(), t]);
}
function mda(t, e) {
  return gM(PAh, [Ex1(t), e]);
}
function _Ah() {
  return gM(MAh, Ix1());
}
function vA1() {
  return gM(DAh, xx1());
}
function fda() {
  return gM(LAh, vx1());
}
function _A1(t, e) {
  return gM(BAh, [Ax1(t), e]);
}
function bA1() {
  return gM(UAh, Rx1());
}
function yA1() {
  return gM($Ah, dx1());
}
function SA1() {
  return gM(HAh, hx1());
}
var gda,
  lOr,
  vda,
  _da,
  bAh,
  yAh,
  bda,
  SAh,
  kAh,
  wAh,
  yda,
  Sda,
  kda,
  wda,
  CAh,
  Cda,
  TAh,
  EAh,
  IAh,
  xAh,
  AAh,
  RAh,
  PAh,
  MAh,
  DAh,
  NAh,
  LAh,
  OAh,
  FAh,
  BAh,
  UAh,
  jAh,
  $Ah,
  HAh,
  WAh,
  _ne = L({
    "menu-styles.js"() {
      "use strict";

      E(), fjt(), Zu(), gda = "ui-menu", lOr = "ui-menu__backdrop", vda = "ui-menu__list", _da = "ui-menu__content", bAh = "ui-menu__drop-indicator-slot", yAh = "ui-menu__layout", bda = "ui-menu__body-scroll", SAh = "ui-menu__header", kAh = "ui-menu__footer", wAh = "ui-menu__attachment", yda = "ui-menu__row", Sda = "ui-menu__item-left", kda = "ui-menu__item-content", wda = "ui-menu__item-right", CAh = "ui-menu__item-wrapper", Cda = "ui-menu__item-title", TAh = "ui-menu__item-description", EAh = "ui-menu__text-wrapper", IAh = "ui-menu__title", xAh = "ui-menu__subtitle", AAh = "ui-menu__search-row", RAh = "ui-menu__section", PAh = "ui-menu__section-title", MAh = "ui-menu__section-text-action", DAh = "ui-menu__virtualized-section-divider", NAh = "ui-menu__submenu-trigger", LAh = "ui-menu__submenu-right-section", OAh = "ui-menu__toggle-row", FAh = "ui-menu__tooltip", BAh = "ui-menu__empty", UAh = "ui-menu__loading", jAh = "ui-menu__loading-spinner", $Ah = "ui-menu__virtualized-row", HAh = "ui-menu__virtualized-scroller", WAh = gM(jAh, Px1()).className;
    }
  });
import * as GAh from "./react-runtime/react/esm-index-production.js";
function Ppi(t) {
  const e = GAh.useContext(cOr);
  if (e === void 0 && !t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: PreviewCardRootContext is missing. PreviewCard parts must be placed within <PreviewCard.Root>." : N1(50));
  return e;
}
var cOr,
  Mpi = L({
    "PreviewCardContext.js"() {
      E(), Mk(), cOr = GAh.createContext(void 0), process.env.NODE_ENV !== "production" && (cOr.displayName = "PreviewCardRootContext");
    }
  }),
  Dpi,
  uOr = L({
    "NullStore.js"() {
      E(), Ait(), Dpi = class extends ZHe {
        setState(t) {}
        update(t) {}
        set(t, e) {}
        notifyAll() {}
      };
    }
  }),
  qAh,
  Tda,
  zAh = L({
    "constants.js"() {
      E(), qAh = 600, Tda = 300;
    }
  });
import * as kA1 from "./react-runtime/react/esm-index-production.js";
function wA1() {
  const t = new n5e();
  return new Dpi(Object.freeze(VAh(void 0, t)), Object.freeze(KAh(t)), Eda);
}
function VAh(t, e, n, i = !1) {
  return {
    ...whi(e, n, i),
    instantType: void 0,
    adaptiveOrigin: void 0,
    closeDelay: Tda,
    ...t
  };
}
function KAh(t) {
  return {
    popupRef: kA1.createRef(),
    onOpenChange: void 0,
    onOpenChangeComplete: void 0,
    triggerElements: t,
    inlineRectCoordsRef: {
      current: void 0
    }
  };
}
var YAh,
  XAh,
  QAh,
  Eda,
  ZAh,
  JAh = L({
    "PreviewCardStore.js"() {
      E(), uOr(), zAh(), Chi(), Ait(), w1n(), Xj(), Kb(), bla(), YAh = Object.defineProperty, XAh = (t, e, n) => e in t ? YAh(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, QAh = (t, e, n) => XAh(t, typeof e != "symbol" ? e + "" : e, n), Eda = {
        ...T1n,
        instantType: t => t.instantType,
        adaptiveOrigin: t => t.adaptiveOrigin,
        closeDelay: t => t.closeDelay
      }, ZAh = class extends ZHe {
        constructor(t, e, n) {
          const i = new n5e();
          super(VAh(t, i, e, n), KAh(i), Eda), QAh(this, "setOpen", (r, s) => {
            const {
              inlineRectCoordsRef: o
            } = this.context;
            kTh(this, r, s, {
              onBeforeDispatch() {
                const a = s.event;
                r && s.reason === C4 && s.trigger && "clientX" in a && "clientY" in a && o.current?.element !== s.trigger && lTh(o, s.trigger, a.clientX, a.clientY);
              }
            });
          });
        }
      };
    }
  });
import * as CA1 from "./react-runtime/react/esm-index-production.js";
import { jsxs as TA1, jsx as Npi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function eRh(t) {
  const {
      open: e,
      defaultOpen: n = !1,
      onOpenChange: i,
      onOpenChangeComplete: r,
      actionsRef: s,
      handle: o,
      triggerId: a,
      defaultTriggerId: l = null,
      children: c
    } = t,
    u = VNr((b, y) => new ZAh({
      open: n,
      openProp: e,
      activeTriggerId: l,
      triggerIdProp: a
    }, b, y));
  u.useControlledProp("openProp", e), u.useControlledProp("triggerIdProp", a), u.useContextCallback("onOpenChange", i), u.useContextCallback("onOpenChangeComplete", r);
  const d = u.useState("open"),
    h = u.useState("activeTriggerId"),
    p = u.useState("mounted"),
    f = u.useState("payload");
  bhi(u, {
    closeOnActiveTriggerUnmount: !0
  });
  const {
    forceUnmount: g
  } = yhi(d, u, () => {
    u.context.inlineRectCoordsRef.current = void 0;
  });
  Ru(() => {
    d && h == null && u.set("payload", void 0);
  }, [u, h, d]), CA1.useImperativeHandle(s, () => ({
    unmount: g,
    close: () => u.setOpen(!1, fp(Rit))
  }), [g, u]);
  const _ = d || p;
  return TA1(cOr.Provider, {
    value: u,
    children: [o && Npi(vhi, {
      handle: o,
      store: u
    }), _ && Npi(EA1, {
      store: u
    }), typeof c == "function" ? c({
      payload: f
    }) : c]
  });
}
function EA1({
  store: t
}) {
  const e = t.useState("floatingRootContext"),
    n = QUt(e);
  return Shi(t, {
    activeTriggerProps: n.reference,
    inactiveTriggerProps: n.trigger,
    popupProps: n.floating
  }), null;
}
var dOr,
  tRh = L({
    "PreviewCardRoot.js"() {
      E(), t5e(), Kv(), Mpi(), WS(), JAh(), Xj(), Kb(), ZUt(), whe(), dOr = p1n(function (e) {
        return Ppi(!0) ? Npi(eRh, {
          ...e
        }) : Npi(ola, {
          children: Npi(eRh, {
            ...e
          })
        });
      }), process.env.NODE_ENV !== "production" && (dOr.displayName = "PreviewCardRoot");
    }
  });
import * as nRh from "./react-runtime/react/esm-index-production.js";
function IA1() {
  const t = nRh.useContext(hOr);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <PreviewCard.Portal> is missing." : N1(48));
  return t;
}
var hOr,
  iRh = L({
    "PreviewCardPortalContext.js"() {
      E(), Mk(), hOr = nRh.createContext(void 0), process.env.NODE_ENV !== "production" && (hOr.displayName = "PreviewCardPortalContext");
    }
  });
import * as rRh from "./react-runtime/react/esm-index-production.js";
import * as xA1 from "./react-runtime/react-dom/esm-index-production.js";
import { jsxs as AA1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
var pOr,
  sRh = L({
    "FloatingPortalLite.js"() {
      E(), KUt(), pOr = rRh.forwardRef(function (e, n) {
        const {
            children: i,
            container: r,
            className: s,
            render: o,
            style: a,
            ...l
          } = e,
          {
            node: c,
            subtree: u
          } = mCh({
            container: r,
            ref: n,
            componentProps: e,
            elementProps: l
          });
        return !u && !c ? null : AA1(rRh.Fragment, {
          children: [u, c && xA1.createPortal(i, c)]
        });
      }), process.env.NODE_ENV !== "production" && (pOr.displayName = "FloatingPortalLite");
    }
  });
import * as RA1 from "./react-runtime/react/esm-index-production.js";
import { jsx as oRh } from "./react-runtime/react/esm-jsx-runtime-production.js";
var mOr,
  aRh = L({
    "PreviewCardPortal.js"() {
      E(), Mpi(), iRh(), sRh(), mOr = RA1.forwardRef(function (e, n) {
        const {
          keepMounted: i = !1,
          ...r
        } = e;
        return Ppi().useState("mounted") || i ? oRh(hOr.Provider, {
          value: i,
          children: oRh(pOr, {
            ref: n,
            ...r
          })
        }) : null;
      }), process.env.NODE_ENV !== "production" && (mOr.displayName = "PreviewCardPortal");
    }
  });
import * as PA1 from "./react-runtime/react/esm-index-production.js";