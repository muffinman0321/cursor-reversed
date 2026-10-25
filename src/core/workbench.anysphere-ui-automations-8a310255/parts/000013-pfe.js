function pfe(r) {
  r === void 0 && (r = {});
  const {
      nodeId: e
    } = r,
    a = Wrr({
      ...r,
      elements: {
        reference: null,
        floating: null,
        ...r.elements
      }
    }),
    s = r.rootContext || a,
    l = s.elements,
    [u, p] = wr.useState(null),
    [m, b] = wr.useState(null),
    _ = l?.domReference || u,
    k = wr.useRef(null),
    x = WT();
  vd(() => {
    _ && (k.current = _);
  }, [_]);
  const C = _$t({
      ...r,
      elements: {
        ...l,
        ...(m && {
          reference: m
        })
      }
    }),
    E = wr.useCallback(M => {
      const P = Bo(M) ? {
        getBoundingClientRect: i(() => M.getBoundingClientRect(), "getBoundingClientRect"),
        getClientRects: i(() => M.getClientRects(), "getClientRects"),
        contextElement: M
      } : M;
      b(P), C.refs.setReference(P);
    }, [C.refs]),
    A = wr.useCallback(M => {
      (Bo(M) || M === null) && (k.current = M, p(M)), (Bo(C.refs.reference.current) || C.refs.reference.current === null || M !== null && !Bo(M)) && C.refs.setReference(M);
    }, [C.refs]),
    $ = wr.useMemo(() => ({
      ...C.refs,
      setReference: A,
      setPositionReference: E,
      domReference: k
    }), [C.refs, A, E]),
    I = wr.useMemo(() => ({
      ...C.elements,
      domReference: _
    }), [C.elements, _]),
    R = wr.useMemo(() => ({
      ...C,
      ...s,
      refs: $,
      elements: I,
      nodeId: e
    }), [C, $, I, e, s]);
  return vd(() => {
    s.dataRef.current.floatingContext = R;
    const M = x?.nodesRef.current.find(P => P.id === e);
    M && (M.context = R);
  }), wr.useMemo(() => ({
    ...C,
    context: R,
    refs: $,
    elements: I
  }), [C, $, I, R]);
}
function uNe(r, e, a) {
  const s = new Map(),
    l = a === "item";
  let u = r;
  if (l && r) {
    const {
      [TIt]: p,
      [$It]: m,
      ...b
    } = r;
    u = b;
  }
  return {
    ...(a === "floating" && {
      tabIndex: -1,
      [Zrr]: ""
    }),
    ...u,
    ...e.map(p => {
      const m = p ? p[a] : null;
      return typeof m == "function" ? r ? m(r) : null : m;
    }).concat(r).reduce((p, m) => (m && Object.entries(m).forEach(b => {
      let [g, _] = b;
      if (!(l && [TIt, $It].includes(g))) if (g.indexOf("on") === 0) {
        if (s.has(g) || s.set(g, []), typeof _ == "function") {
          var k;
          (k = s.get(g)) == null || k.push(_), p[g] = function () {
            for (var x, C = arguments.length, E = new Array(C), A = 0; A < C; A++) E[A] = arguments[A];
            return (x = s.get(g)) == null ? void 0 : x.map($ => $(...E)).find($ => $ !== void 0);
          };
        }
      } else p[g] = _;
    }), p), {})
  };
}
function dNe(r) {
  r === void 0 && (r = []);
  const e = r.map(m => m?.reference),
    a = r.map(m => m?.floating),
    s = r.map(m => m?.item),
    l = wr.useCallback(m => uNe(m, r, "reference"), e),
    u = wr.useCallback(m => uNe(m, r, "floating"), a),
    p = wr.useCallback(m => uNe(m, r, "item"), s);
  return wr.useMemo(() => ({
    getReferenceProps: l,
    getFloatingProps: u,
    getItemProps: p
  }), [l, u, p]);
}
function mfe(r, e, a) {
  switch (r) {
    case "vertical":
      return e;
    case "horizontal":
      return a;
    default:
      return e || a;
  }
}
function ffe(r, e) {
  return mfe(e, r === fNe || r === XY, r === AB || r === TB);
}
function pNe(r, e, a) {
  return mfe(e, r === XY, a ? r === AB : r === TB) || r === "Enter" || r === " " || r === "";
}
function yIt(r, e, a) {
  return mfe(e, a ? r === AB : r === TB, r === XY);
}
function wIt(r, e, a, s) {
  const l = a ? r === TB : r === AB,
    u = r === fNe;
  return e === "both" || e === "horizontal" && s && s > 1 ? r === sir : mfe(e, l, u);
}
function _It(r, e) {
  const {
      open: a,
      onOpenChange: s,
      elements: l,
      floatingId: u
    } = r,
    {
      listRef: p,
      activeIndex: m,
      onNavigate: b = i(() => {}, "unstable_onNavigate"),
      enabled: g = !0,
      selectedIndex: _ = null,
      allowEscape: k = !1,
      loop: x = !1,
      nested: C = !1,
      rtl: E = !1,
      virtual: A = !1,
      focusItemOnOpen: $ = "auto",
      focusItemOnHover: I = !0,
      openOnArrowKeyDown: R = !0,
      disabledIndices: M = void 0,
      orientation: P = "vertical",
      parentOrientation: j,
      cols: L = 1,
      scrollItemIntoView: z = !0,
      virtualItemRef: B,
      itemSizes: F,
      dense: q = !1
    } = e;
  k && (x || tNe("`useListNavigation` looping must be enabled to allow escaping."), A || tNe("`useListNavigation` must be virtual to allow escaping.")), P === "vertical" && L > 1 && tNe("In grid list navigation mode (`cols` > 1), the `orientation` should", 'be either "horizontal" or "both".');
  const H = ofe(l.floating),
    Z = Ib(H),
    V = GT(),
    K = WT();
  vd(() => {
    r.dataRef.current.orientation = P;
  }, [r, P]);
  const X = mh(() => {
      b(ne.current === -1 ? null : ne.current);
    }),
    J = XIe(l.domReference),
    te = wr.useRef($),
    ne = wr.useRef(_ ?? -1),
    ie = wr.useRef(null),
    W = wr.useRef(!0),
    oe = wr.useRef(X),
    le = wr.useRef(!!l.floating),
    Q = wr.useRef(a),
    ce = wr.useRef(!1),
    de = wr.useRef(!1),
    pe = Ib(M),
    ye = Ib(a),
    ue = Ib(z),
    ge = Ib(_),
    [we, Ce] = wr.useState(),
    [Ae, Se] = wr.useState(),
    je = mh(() => {
      function De(Me) {
        if (A) {
          var We;
          (We = Me.id) != null && We.endsWith("-fui-option") && (Me.id = u + "-" + Math.random().toString(16).slice(2, 10)), Ce(Me.id), K?.events.emit("virtualfocus", Me), B && (B.current = Me);
        } else lP(Me, {
          sync: ce.current,
          preventScroll: !0
        });
      }
      i(De, "runFocus");
      const Ze = p.current[ne.current],
        Ge = de.current;
      Ze && De(Ze), (ce.current ? Me => Me() : requestAnimationFrame)(() => {
        const Me = p.current[ne.current] || Ze;
        if (!Me) return;
        Ze || De(Me);
        const We = ue.current;
        We && Ue && (Ge || !W.current) && (Me.scrollIntoView == null || Me.scrollIntoView(typeof We == "boolean" ? {
          block: "nearest",
          inline: "nearest"
        } : We));
      });
    });
  vd(() => {
    g && (a && l.floating ? te.current && _ != null && (de.current = !0, ne.current = _, X()) : le.current && (ne.current = -1, oe.current()));
  }, [g, a, l.floating, _, X]), vd(() => {
    if (g && a && l.floating) if (m == null) {
      if (ce.current = !1, ge.current != null) return;
      if (le.current && (ne.current = -1, je()), (!Q.current || !le.current) && te.current && (ie.current != null || te.current === !0 && ie.current == null)) {
        let De = 0;
        const Ze = i(() => {
          p.current[0] == null ? (De < 2 && (De ? requestAnimationFrame : queueMicrotask)(Ze), De++) : (ne.current = ie.current == null || pNe(ie.current, P, E) || C ? YIe(p, pe.current) : iIt(p, pe.current), ie.current = null, X());
        }, "waitForListPopulated");
        Ze();
      }
    } else HY(p, m) || (ne.current = m, je(), de.current = !1);
  }, [g, a, l.floating, m, ge, C, p, P, E, X, je, pe]), vd(() => {
    var De;
    if (!g || l.floating || !K || A || !le.current) return;
    const Ze = K.nodesRef.current,
      Ge = (De = Ze.find(We => We.id === V)) == null || (De = De.context) == null ? void 0 : De.elements.floating,
      at = qT(k0(l.floating)),
      Me = Ze.some(We => We.context && Oy(We.context.elements.floating, at));
    Ge && !Me && W.current && Ge.focus({
      preventScroll: !0
    });
  }, [g, l.floating, K, V, A]), vd(() => {
    if (!g || !K || !A || V) return;
    function De(Ze) {
      Se(Ze.id), B && (B.current = Ze);
    }
    return i(De, "handleVirtualFocus"), K.events.on("virtualfocus", De), () => {
      K.events.off("virtualfocus", De);
    };
  }, [g, K, A, V, B]), vd(() => {
    oe.current = X, Q.current = a, le.current = !!l.floating;
  }), vd(() => {
    a || (ie.current = null, te.current = $);
  }, [a, $]);
  const He = m != null,
    Ue = wr.useMemo(() => {
      function De(Ge) {
        if (!ye.current) return;
        const at = p.current.indexOf(Ge);
        at !== -1 && ne.current !== at && (ne.current = at, X());
      }
      return i(De, "syncCurrentTarget"), {
        onFocus(Ge) {
          let {
            currentTarget: at
          } = Ge;
          ce.current = !0, De(at);
        },
        onClick: i(Ge => {
          let {
            currentTarget: at
          } = Ge;
          return at.focus({
            preventScroll: !0
          });
        }, "onClick"),
        onMouseMove(Ge) {
          let {
            currentTarget: at
          } = Ge;
          ce.current = !0, de.current = !1, I && De(at);
        },
        onPointerLeave(Ge) {
          let {
            pointerType: at
          } = Ge;
          if (!(!W.current || at === "touch") && (ce.current = !0, !!I && (ne.current = -1, X(), !A))) {
            var Me;
            (Me = Z.current) == null || Me.focus({
              preventScroll: !0
            });
          }
        }
      };
    }, [ye, Z, I, p, X, A]),
    et = wr.useCallback(() => {
      var De;
      return j ?? (K == null || (De = K.nodesRef.current.find(Ze => Ze.id === V)) == null || (De = De.context) == null || (De = De.dataRef) == null ? void 0 : De.current.orientation);
    }, [V, K, j]),
    ut = mh(De => {
      if (W.current = !1, ce.current = !0, De.which === 229 || !ye.current && De.currentTarget === Z.current) return;
      if (C && wIt(De.key, P, E, L)) {
        ffe(De.key, et()) || y1(De), s(!1, De.nativeEvent, "list-navigation"), bc(l.domReference) && (A ? K?.events.emit("virtualfocus", l.domReference) : l.domReference.focus());
        return;
      }
      const Ze = ne.current,
        Ge = YIe(p, M),
        at = iIt(p, M);
      if (J || (De.key === "Home" && (y1(De), ne.current = Ge, X()), De.key === "End" && (y1(De), ne.current = at, X())), L > 1) {
        const Me = F || Array.from({
            length: p.current.length
          }, () => ({
            width: 1,
            height: 1
          })),
          We = _rr(Me, L, q),
          re = We.findIndex(lt => lt != null && !cfe(p, lt, M)),
          Je = We.reduce((lt, Fe, ze) => Fe != null && !cfe(p, Fe, M) ? ze : lt, -1),
          rt = We[wrr({
            current: We.map(lt => lt != null ? p.current[lt] : null)
          }, {
            event: De,
            orientation: P,
            loop: x,
            rtl: E,
            cols: L,
            disabledIndices: krr([...((typeof M != "function" ? M : null) || p.current.map((lt, Fe) => cfe(p, Fe, M) ? Fe : void 0)), void 0], We),
            minIndex: re,
            maxIndex: Je,
            prevIndex: vrr(ne.current > at ? Ge : ne.current, Me, We, L, De.key === XY ? "bl" : De.key === (E ? AB : TB) ? "tr" : "tl"),
            stopEvent: !0
          })];
        if (rt != null && (ne.current = rt, X()), P === "both") return;
      }
      if (ffe(De.key, P)) {
        if (y1(De), a && !A && qT(De.currentTarget.ownerDocument) === De.currentTarget) {
          ne.current = pNe(De.key, P, E) ? Ge : at, X();
          return;
        }
        pNe(De.key, P, E) ? x ? ne.current = Ze >= at ? k && Ze !== p.current.length ? -1 : Ge : x0(p, {
          startingIndex: Ze,
          disabledIndices: M
        }) : ne.current = Math.min(at, x0(p, {
          startingIndex: Ze,
          disabledIndices: M
        })) : x ? ne.current = Ze <= Ge ? k && Ze !== -1 ? p.current.length : at : x0(p, {
          startingIndex: Ze,
          decrement: !0,
          disabledIndices: M
        }) : ne.current = Math.max(Ge, x0(p, {
          startingIndex: Ze,
          decrement: !0,
          disabledIndices: M
        })), HY(p, ne.current) && (ne.current = -1), X();
      }
    }),
    nt = wr.useMemo(() => A && a && He && {
      "aria-activedescendant": Ae || we
    }, [A, a, He, Ae, we]),
    Ve = wr.useMemo(() => ({
      "aria-orientation": P === "both" ? void 0 : P,
      ...(J ? {} : nt),
      onKeyDown: ut,
      onPointerMove() {
        W.current = !0;
      }
    }), [nt, ut, P, J]),
    Ie = wr.useMemo(() => {
      function De(Ge) {
        $ === "auto" && nIt(Ge.nativeEvent) && (te.current = !0);
      }
      i(De, "checkVirtualMouse");
      function Ze(Ge) {
        te.current = $, $ === "auto" && rIt(Ge.nativeEvent) && (te.current = !0);
      }
      return i(Ze, "checkVirtualPointer"), {
        ...nt,
        onKeyDown(Ge) {
          W.current = !1;
          const at = Ge.key.startsWith("Arrow"),
            Me = ["Home", "End"].includes(Ge.key),
            We = at || Me,
            re = yIt(Ge.key, P, E),
            Je = wIt(Ge.key, P, E, L),
            rt = yIt(Ge.key, et(), E),
            lt = ffe(Ge.key, P),
            Fe = (C ? rt : lt) || Ge.key === "Enter" || Ge.key.trim() === "";
          if (A && a) {
            const Rt = K?.nodesRef.current.find(wt => wt.parentId == null),
              ht = K && Rt ? brr(K.nodesRef.current, Rt.id) : null;
            if (We && ht && B) {
              const wt = new KeyboardEvent("keydown", {
                key: Ge.key,
                bubbles: !0
              });
              if (re || Je) {
                var ze, Re;
                const dn = ((ze = ht.context) == null ? void 0 : ze.elements.domReference) === Ge.currentTarget,
                  Vt = Je && !dn ? (Re = ht.context) == null ? void 0 : Re.elements.domReference : re ? p.current.find(bn => bn?.id === we) : null;
                Vt && (y1(Ge), Vt.dispatchEvent(wt), Se(void 0));
              }
              if ((lt || Me) && ht.context && ht.context.open && ht.parentId && Ge.currentTarget !== ht.context.elements.domReference) {
                var vt;
                y1(Ge), (vt = ht.context.elements.domReference) == null || vt.dispatchEvent(wt);
                return;
              }
            }
            return ut(Ge);
          }
          if (!(!a && !R && at)) {
            if (Fe) {
              const Rt = ffe(Ge.key, et());
              ie.current = C && Rt ? null : Ge.key;
            }
            if (C) {
              rt && (y1(Ge), a ? (ne.current = YIe(p, pe.current), X()) : s(!0, Ge.nativeEvent, "list-navigation"));
              return;
            }
            lt && (_ != null && (ne.current = _), y1(Ge), !a && R ? s(!0, Ge.nativeEvent, "list-navigation") : ut(Ge), a && X());
          }
        },
        onFocus() {
          a && !A && (ne.current = -1, X());
        },
        onPointerDown: Ze,
        onPointerEnter: Ze,
        onMouseDown: De,
        onClick: De
      };
    }, [we, nt, L, ut, pe, $, p, C, X, s, a, R, P, et, E, _, K, A, B]);
  return wr.useMemo(() => g ? {
    reference: Ie,
    floating: Ve,
    item: Ue
  } : {}, [g, Ie, Ve, Ue]);
}
function mNe(r, e) {
  var a, s;
  e === void 0 && (e = {});
  const {
      open: l,
      elements: u,
      floatingId: p
    } = r,
    {
      enabled: m = !0,
      role: b = "dialog"
    } = e,
    g = hfe(),
    _ = ((a = u.domReference) == null ? void 0 : a.id) || g,
    k = wr.useMemo(() => {
      var R;
      return ((R = ofe(u.floating)) == null ? void 0 : R.id) || p;
    }, [u.floating, p]),
    x = (s = cir.get(b)) != null ? s : b,
    E = GT() != null,
    A = wr.useMemo(() => x === "tooltip" || b === "label" ? {
      ["aria-" + (b === "label" ? "labelledby" : "describedby")]: l ? k : void 0
    } : {
      "aria-expanded": l ? "true" : "false",
      "aria-haspopup": x === "alertdialog" ? "dialog" : x,
      "aria-controls": l ? k : void 0,
      ...(x === "listbox" && {
        role: "combobox"
      }),
      ...(x === "menu" && {
        id: _
      }),
      ...(x === "menu" && E && {
        role: "menuitem"
      }),
      ...(b === "select" && {
        "aria-autocomplete": "none"
      }),
      ...(b === "combobox" && {
        "aria-autocomplete": "list"
      })
    }, [x, k, E, l, _, b]),
    $ = wr.useMemo(() => {
      const R = {
        id: k,
        ...(x && {
          role: x
        })
      };
      return x === "tooltip" || b === "label" ? R : {
        ...R,
        ...(x === "menu" && {
          "aria-labelledby": _
        })
      };
    }, [x, k, _, b]),
    I = wr.useCallback(R => {
      let {
        active: M,
        selected: P
      } = R;
      const j = {
        role: "option",
        ...(M && {
          id: k + "-fui-option"
        })
      };
      switch (b) {
        case "select":
        case "combobox":
          return {
            ...j,
            "aria-selected": P
          };
      }
      return {};
    }, [k, b]);
  return wr.useMemo(() => m ? {
    reference: A,
    floating: $,
    item: I
  } : {}, [m, A, $, I]);
}
function EB(r, e) {
  return typeof r == "function" ? r(e) : r;
}
function Hrr(r, e) {
  const [a, s] = wr.useState(r);
  return r && !a && s(!0), wr.useEffect(() => {
    if (!r && a) {
      const l = setTimeout(() => s(!1), e);
      return () => clearTimeout(l);
    }
  }, [r, a, e]), a;
}
function vIt(r, e) {
  e === void 0 && (e = {});
  const {
      open: a,
      elements: {
        floating: s
      }
    } = r,
    {
      duration: l = 250
    } = e,
    p = (typeof l == "number" ? l : l.close) || 0,
    [m, b] = wr.useState("unmounted"),
    g = Hrr(a, p);
  return !g && m === "close" && b("unmounted"), vd(() => {
    if (s) {
      if (a) {
        b("initial");
        const _ = requestAnimationFrame(() => {
          bVn.flushSync(() => {
            b("open");
          });
        });
        return () => {
          cancelAnimationFrame(_);
        };
      }
      b("close");
    }
  }, [a, s]), {
    isMounted: g,
    status: m
  };
}
function kIt(r, e) {
  e === void 0 && (e = {});
  const {
      initial: a = {
        opacity: 0
      },
      open: s,
      close: l,
      common: u,
      duration: p = 250
    } = e,
    m = r.placement,
    b = m.split("-")[0],
    g = wr.useMemo(() => ({
      side: b,
      placement: m
    }), [b, m]),
    _ = typeof p == "number",
    k = (_ ? p : p.open) || 0,
    x = (_ ? p : p.close) || 0,
    [C, E] = wr.useState(() => ({
      ...EB(u, g),
      ...EB(a, g)
    })),
    {
      isMounted: A,
      status: $
    } = vIt(r, {
      duration: p
    }),
    I = Ib(a),
    R = Ib(s),
    M = Ib(l),
    P = Ib(u);
  return vd(() => {
    const j = EB(I.current, g),
      L = EB(M.current, g),
      z = EB(P.current, g),
      B = EB(R.current, g) || Object.keys(j).reduce((F, q) => (F[q] = "", F), {});
    if ($ === "initial" && E(F => ({
      transitionProperty: F.transitionProperty,
      ...z,
      ...j
    })), $ === "open" && E({
      transitionProperty: Object.keys(B).map(UIt).join(","),
      transitionDuration: k + "ms",
      ...z,
      ...B
    }), $ === "close") {
      const F = L || j;
      E({
        transitionProperty: Object.keys(F).map(UIt).join(","),
        transitionDuration: x + "ms",
        ...z,
        ...F
      });
    }
  }, [x, M, I, R, P, k, $, g]), {
    isMounted: A,
    styles: C
  };
}
function xIt(r, e) {
  var a;
  const {
      open: s,
      dataRef: l
    } = r,
    {
      listRef: u,
      activeIndex: p,
      onMatch: m,
      onTypingChange: b,
      enabled: g = !0,
      findMatch: _ = null,
      resetMs: k = 750,
      ignoreKeys: x = [],
      selectedIndex: C = null
    } = e,
    E = wr.useRef(-1),
    A = wr.useRef(""),
    $ = wr.useRef((a = C ?? p) != null ? a : -1),
    I = wr.useRef(null),
    R = mh(m),
    M = mh(b),
    P = Ib(_),
    j = Ib(x);
  vd(() => {
    s && (C0(E), I.current = null, A.current = "");
  }, [s]), vd(() => {
    if (s && A.current === "") {
      var q;
      $.current = (q = C ?? p) != null ? q : -1;
    }
  }, [s, C, p]);
  const L = mh(q => {
      q ? l.current.typing || (l.current.typing = q, M(q)) : l.current.typing && (l.current.typing = q, M(q));
    }),
    z = mh(q => {
      function H(J, te, ne) {
        const ie = P.current ? P.current(te, ne) : te.find(W => W?.toLocaleLowerCase().indexOf(ne.toLocaleLowerCase()) === 0);
        return ie ? J.indexOf(ie) : -1;
      }
      i(H, "getMatchingIndex");
      const Z = u.current;
      if (A.current.length > 0 && A.current[0] !== " " && (H(Z, Z, A.current) === -1 ? L(!1) : q.key === " " && y1(q)), Z == null || j.current.includes(q.key) || q.key.length !== 1 || q.ctrlKey || q.metaKey || q.altKey) return;
      s && q.key !== " " && (y1(q), L(!0)), Z.every(J => {
        var te, ne;
        return J ? ((te = J[0]) == null ? void 0 : te.toLocaleLowerCase()) !== ((ne = J[1]) == null ? void 0 : ne.toLocaleLowerCase()) : !0;
      }) && A.current === q.key && (A.current = "", $.current = I.current), A.current += q.key, C0(E), E.current = window.setTimeout(() => {
        A.current = "", $.current = I.current, L(!1);
      }, k);
      const K = $.current,
        X = H(Z, [...Z.slice((K || 0) + 1), ...Z.slice(0, (K || 0) + 1)], A.current);
      X !== -1 ? (R(X), I.current = X) : q.key !== " " && (A.current = "", L(!1));
    }),
    B = wr.useMemo(() => ({
      onKeyDown: z
    }), [z]),
    F = wr.useMemo(() => ({
      onKeyDown: z,
      onKeyUp(q) {
        q.key === " " && L(!1);
      }
    }), [z, L]);
  return wr.useMemo(() => g ? {
    reference: B,
    floating: F
  } : {}, [g, B, F]);
}
function CIt(r, e, a) {
  return a === void 0 && (a = !0), r.filter(l => {
    var u;
    return l.parentId === e && (!a || ((u = l.context) == null ? void 0 : u.open));
  }).flatMap(l => [l, ...CIt(r, l.id, a)]);
}
function SIt(r, e) {
  const [a, s] = r;
  let l = !1;
  const u = e.length;
  for (let p = 0, m = u - 1; p < u; m = p++) {
    const [b, g] = e[p] || [0, 0],
      [_, k] = e[m] || [0, 0];
    g >= s != k >= s && a <= (_ - b) * (s - g) / (k - g) + b && (l = !l);
  }
  return l;
}
function Vrr(r, e) {
  return r[0] >= e.x && r[0] <= e.x + e.width && r[1] >= e.y && r[1] <= e.y + e.height;
}
function EIt(r) {
  r === void 0 && (r = {});
  const {
      buffer: e = .5,
      blockPointerEvents: a = !1,
      requireIntent: s = !0
    } = r,
    l = {
      current: -1
    };
  let u = !1,
    p = null,
    m = null,
    b = typeof performance < "u" ? performance.now() : 0;
  function g(k, x) {
    const C = performance.now(),
      E = C - b;
    if (p === null || m === null || E === 0) return p = k, m = x, b = C, null;
    const A = k - p,
      $ = x - m,
      R = Math.sqrt(A * A + $ * $) / E;
    return p = k, m = x, b = C, R;
  }
  i(g, "getCursorSpeed");
  const _ = i(k => {
    let {
      x,
      y: C,
      placement: E,
      elements: A,
      onClose: $,
      nodeId: I,
      tree: R
    } = k;
    return i(function (P) {
      function j() {
        C0(l), $();
      }
      if (i(j, "close"), C0(l), !A.domReference || !A.floating || E == null || x == null || C == null) return;
      const {
          clientX: L,
          clientY: z
        } = P,
        B = [L, z],
        F = Drr(P),
        q = P.type === "mouseleave",
        H = oNe(A.floating, F),
        Z = oNe(A.domReference, F),
        V = A.domReference.getBoundingClientRect(),
        K = A.floating.getBoundingClientRect(),
        X = E.split("-")[0],
        J = x > K.right - K.width / 2,
        te = C > K.bottom - K.height / 2,
        ne = Vrr(B, V),
        ie = K.width > V.width,
        W = K.height > V.height,
        oe = (ie ? V : K).left,
        le = (ie ? V : K).right,
        Q = (W ? V : K).top,
        ce = (W ? V : K).bottom;
      if (H && (u = !0, !q)) return;
      if (Z && (u = !1), Z && !q) {
        u = !0;
        return;
      }
      if (q && Bo(P.relatedTarget) && oNe(A.floating, P.relatedTarget) || R && CIt(R.nodesRef.current, I).length) return;
      if (X === "top" && C >= V.bottom - 1 || X === "bottom" && C <= V.top + 1 || X === "left" && x >= V.right - 1 || X === "right" && x <= V.left + 1) return j();
      let de = [];
      switch (X) {
        case "top":
          de = [[oe, V.top + 1], [oe, K.bottom - 1], [le, K.bottom - 1], [le, V.top + 1]];
          break;
        case "bottom":
          de = [[oe, K.top + 1], [oe, V.bottom - 1], [le, V.bottom - 1], [le, K.top + 1]];
          break;
        case "left":
          de = [[K.right - 1, ce], [K.right - 1, Q], [V.left + 1, Q], [V.left + 1, ce]];
          break;
        case "right":
          de = [[V.right - 1, ce], [V.right - 1, Q], [K.left + 1, Q], [K.left + 1, ce]];
          break;
      }
      function pe(ye) {
        let [ue, ge] = ye;
        switch (X) {
          case "top":
            {
              const we = [ie ? ue + e / 2 : J ? ue + e * 4 : ue - e * 4, ge + e + 1],
                Ce = [ie ? ue - e / 2 : J ? ue + e * 4 : ue - e * 4, ge + e + 1],
                Ae = [[K.left, J || ie ? K.bottom - e : K.top], [K.right, J ? ie ? K.bottom - e : K.top : K.bottom - e]];
              return [we, Ce, ...Ae];
            }
          case "bottom":
            {
              const we = [ie ? ue + e / 2 : J ? ue + e * 4 : ue - e * 4, ge - e],
                Ce = [ie ? ue - e / 2 : J ? ue + e * 4 : ue - e * 4, ge - e],
                Ae = [[K.left, J || ie ? K.top + e : K.bottom], [K.right, J ? ie ? K.top + e : K.bottom : K.top + e]];
              return [we, Ce, ...Ae];
            }
          case "left":
            {
              const we = [ue + e + 1, W ? ge + e / 2 : te ? ge + e * 4 : ge - e * 4],
                Ce = [ue + e + 1, W ? ge - e / 2 : te ? ge + e * 4 : ge - e * 4];
              return [...[[te || W ? K.right - e : K.left, K.top], [te ? W ? K.right - e : K.left : K.right - e, K.bottom]], we, Ce];
            }
          case "right":
            {
              const we = [ue - e, W ? ge + e / 2 : te ? ge + e * 4 : ge - e * 4],
                Ce = [ue - e, W ? ge - e / 2 : te ? ge + e * 4 : ge - e * 4],
                Ae = [[te || W ? K.left + e : K.right, K.top], [te ? W ? K.left + e : K.right : K.left + e, K.bottom]];
              return [we, Ce, ...Ae];
            }
        }
      }
      if (i(pe, "getPolygon"), !SIt([L, z], de)) {
        if (u && !ne) return j();
        if (!q && s) {
          const ye = g(P.clientX, P.clientY);
          if (ye !== null && ye < .1) return j();
        }
        SIt([L, z], pe([x, C])) ? !u && s && (l.current = window.setTimeout(j, 40)) : j();
      }
    }, "onMouseMove");
  }, "fn");
  return _.__options = {
    blockPointerEvents: a
  }, _;
}
var AIt,
  Zrr,
  TIt,
  $It,
  AB,
  TB,
  fNe,
  XY,
  Krr,
  Xrr,
  Nxi,
  Yrr,
  IIt,
  Jrr,
  NIt,
  Qrr,
  hfe,
  gfe,
  RIt,
  MIt,
  GT,
  WT,
  PIt,
  jIt,
  $B,
  bfe,
  yfe,
  hNe,
  eir,
  LIt,
  tir,
  wfe,
  _fe,
  DIt,
  FIt,
  OIt,
  nir,
  HT,
  rir,
  vfe,
  zIt,
  BIt,
  iir,
  air,
  oir,
  qIt,
  sir,
  cir,
  UIt,
  w1 = Te({
    "floating-ui.react.mjs"() {
      Rrr(), ou(), mrr(), RIe(), RIe(), i(ev, "useMergeRefs"), i(Mrr, "sortByDocumentPosition"), AIt = wr.createContext({
        register: i(() => {}, "register"),
        unregister: i(() => {}, "unregister"),
        map: new Map(),
        elementsRef: {
          current: []
        }
      }), i(cIt, "FloatingList"), i(ufe, "useListItem"), Zrr = "data-floating-ui-focusable", TIt = "active", $It = "selected", AB = "ArrowLeft", TB = "ArrowRight", fNe = "ArrowUp", XY = "ArrowDown", Krr = [AB, TB], Xrr = [fNe, XY], Nxi = [...Krr, ...Xrr], Yrr = {
        ...wr
      }, IIt = !1, Jrr = 0, NIt = i(() => "floating-ui-" + Math.random().toString(36).slice(2, 6) + Jrr++, "genId"), i(Prr, "useFloatingId"), Qrr = Yrr.useId, hfe = Qrr || Prr, gfe = new Set(), i(tNe, "warn"), i(jrr, "error"), i(lIt, "createEventEmitter"), RIt = wr.createContext(null), MIt = wr.createContext(null), GT = i(() => {
        var r;
        return ((r = wr.useContext(RIt)) == null ? void 0 : r.id) || null;
      }, "useFloatingParentNodeId"), WT = i(() => wr.useContext(MIt), "useFloatingTree"), i(nNe, "useFloatingNodeId"), i(rNe, "FloatingNode"), i(Lrr, "FloatingTree"), i(SB, "createAttribute"), i(C0, "clearTimeoutIfSet"), PIt = SB("safe-polygon"), i(iNe, "getDelay"), i(aNe, "getRestMs"), i(uIt, "useHover"), jIt = 0, i(lP, "enqueueFocus"), i(oNe, "contains"), i(Drr, "getTarget"), i(Frr, "getDocument"), $B = {
        inert: new WeakMap(),
        "aria-hidden": new WeakMap(),
        none: new WeakMap()
      }, i(dIt, "getCounterMap"), bfe = new WeakSet(), yfe = {}, hNe = 0, eir = i(() => typeof HTMLElement < "u" && "inert" in HTMLElement.prototype, "supportsInert"), LIt = i(r => r && (r.host || LIt(r.parentNode)), "unwrapHost"), tir = i((r, e) => e.map(a => {
        if (r.contains(a)) return a;
        const s = LIt(a);
        return r.contains(s) ? s : null;
      }).filter(a => a != null), "correctElements"), i(Orr, "applyAttributeToOthers"), i(pIt, "markOthers"), wfe = {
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
      }, _fe = wr.forwardRef(i(function (e, a) {
        const [s, l] = wr.useState();
        vd(() => {
          frr() && l("button");
        }, []);
        const u = {
          ref: a,
          tabIndex: 0,
          role: s,
          "aria-hidden": s ? void 0 : !0,
          [SB("focus-guard")]: "",
          style: wfe
        };
        return C4("span", {
          ...e,
          ...u
        });
      }, "FocusGuard")), DIt = wr.createContext(null), FIt = SB("portal"), i(zrr, "useFloatingPortalNode"), i(KY, "FloatingPortal"), OIt = i(() => wr.useContext(DIt), "usePortalContext"), i(mIt, "useLiteMergeRefs"), nir = 20, HT = [], i(sNe, "clearDisconnectedPreviouslyFocusedElements"), i(Brr, "addPreviouslyFocusedElement"), i(fIt, "getPreviouslyFocusedElement"), i(qrr, "getFirstTabbableElement"), i(hIt, "handleTabIndex"), rir = wr.forwardRef(i(function (e, a) {
        return C4("button", {
          ...e,
          type: "button",
          ref: a,
          tabIndex: -1,
          style: wfe
        });
      }, "VisuallyHiddenDismiss")), i(dfe, "FloatingFocusManager"), vfe = 0, zIt = "--floating-ui-scrollbar-width", i(Urr, "enableScrollLock"), BIt = i(() => {}, "cleanup"), iir = wr.forwardRef(i(function (e, a) {
        const {
          lockScroll: s = !1,
          ...l
        } = e;
        return vd(() => {
          if (s) return vfe++, vfe === 1 && (BIt = Urr()), () => {
            vfe--, vfe === 0 && BIt();
          };
        }, [s]), C4("div", {
          ref: a,
          ...l,
          style: {
            position: "fixed",
            overflow: "auto",
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            ...l.style
          }
        });
      }, "FloatingOverlay")), i(gIt, "isButtonTarget"), i(Grr, "isAnchorTarget"), i(bIt, "isSpaceIgnored"), i(cNe, "useClick"), air = {
        pointerdown: "onPointerDown",
        mousedown: "onMouseDown",
        click: "onClick"
      }, oir = {
        pointerdown: "onPointerDownCapture",
        mousedown: "onMouseDownCapture",
        click: "onClickCapture"
      }, qIt = i(r => {
        var e, a;
        return {
          escapeKey: typeof r == "boolean" ? r : (e = r?.escapeKey) != null ? e : !1,
          outsidePress: typeof r == "boolean" ? r : (a = r?.outsidePress) != null ? a : !0
        };
      }, "normalizeProp"), i(lNe, "useDismiss"), i(Wrr, "useFloatingRootContext"), i(pfe, "useFloating"), i(uNe, "mergeProps"), i(dNe, "useInteractions"), sir = "Escape", i(mfe, "doSwitch"), i(ffe, "isMainOrientationKey"), i(pNe, "isMainOrientationToEndKey"), i(yIt, "isCrossOrientationOpenKey"), i(wIt, "isCrossOrientationCloseKey"), i(_It, "useListNavigation"), cir = new Map([["select", "listbox"], ["combobox", "listbox"], ["label", !1]]), i(mNe, "useRole"), UIt = i(r => r.replace(/[A-Z]+(?![a-z])|[A-Z]/g, (e, a) => (a ? "-" : "") + e.toLowerCase()), "camelCaseToKebabCase"), i(EB, "execWithArgsOrReturn"), i(Hrr, "useDelayUnmount"), i(vIt, "useTransitionStatus"), i(kIt, "useTransitionStyles"), i(xIt, "useTypeahead"), i(CIt, "getNodeChildren"), i(SIt, "isPointInPolygon"), i(Vrr, "isInside"), i(EIt, "safePolygon");
    }
  });
function lir(r) {
  return new Set([new URL(r.portalBaseUrl).hostname, new URL(r.portalWwwBaseUrl).hostname]);
}
var uir,
  Rxi = Te({
    "cursor-web-base-urls.js"() {
      "use strict";

      uir = {
        portalBaseUrl: "https://cursor.com",
        portalWwwBaseUrl: "https://www.cursor.com"
      }, i(lir, "cursorWebHostnames");
    }
  });
function GIt(r) {
  return yir.test(r);
}
function kfe(r) {
  return r.startsWith("bc-") && GIt(r.slice(3));
}
function WIt(r) {
  return r === "changes" || r === "desktop";
}
function dir(r) {
  return r.startsWith("/") && r.slice(1).split("/").every(e => e !== "" && e !== "." && e !== "..");
}
function gNe({
  path: r,
  startLine: e,
  endLine: a
}) {
  if (!dir(r)) return "invalid";
  if (e === void 0) return a === void 0 ? {
    path: r
  } : "invalid";
  const s = KIt.test(e) ? Number(e) : NaN,
    l = a === void 0 ? void 0 : KIt.test(a) ? Number(a) : NaN;
  return !Number.isSafeInteger(s) || s < 1 || l !== void 0 && (!Number.isSafeInteger(l) || l < s) ? "invalid" : l === void 0 ? {
    path: r,
    startLine: s
  } : {
    path: r,
    startLine: s,
    endLine: l
  };
}
function pir(r) {
  const e = r.split("&").map(b => {
      const g = b.indexOf("=");
      return g < 0 ? {
        key: b,
        value: void 0
      } : {
        key: b.slice(0, g),
        value: b.slice(g + 1)
      };
    }),
    a = e.filter(({
      key: b
    }) => b === "file"),
    s = e.filter(({
      key: b
    }) => b === "L"),
    [l] = a,
    [u] = s;
  if (l === void 0) return;
  if (a.length > 1 || s.length > 1 || a.length + s.length < e.length || l.value === void 0) return "invalid";
  let p;
  try {
    p = decodeURIComponent(l.value);
  } catch {
    return "invalid";
  }
  if (u === void 0) return gNe({
    path: p
  });
  const m = wir.exec(u.value ?? "");
  return m?.[1] === void 0 ? "invalid" : gNe({
    path: p,
    startLine: m[1],
    endLine: m[2]
  });
}
function mir(r) {
  if (r.get("app") !== "files" || !r.has("path")) return;
  const [e, ...a] = r.getAll("path"),
    [s, ...l] = r.getAll("startLine"),
    [u, ...p] = r.getAll("endLine");
  return e === void 0 || a.length + l.length + p.length > 0 ? "invalid" : gNe({
    path: e,
    startLine: s,
    endLine: u
  });
}
function HIt(r, e) {
  const a = mir(e);
  return a !== void 0 ? a === "invalid" ? {
    kind: "cloud",
    id: r
  } : {
    kind: "cloud",
    id: r,
    file: a
  } : VIt(r, e);
}
function VIt(r, e) {
  const a = e.get("app");
  return a === "code" ? {
    kind: "cloud",
    id: r,
    view: "changes"
  } : a === "desktop" ? {
    kind: "cloud",
    id: r,
    view: "desktop"
  } : {
    kind: "cloud",
    id: r
  };
}
function fir(r) {
  for (const e of ["selectedBcId", "id"]) {
    const a = r.get(e);
    if (a !== null && kfe(a)) return a;
  }
}
function hir(r) {
  try {
    const e = new URL(r.trim(), ZIt);
    if (e.origin !== new URL(ZIt).origin || e.search.length > 0) return;
    const a = e.pathname.split("/").filter(Boolean);
    if (a.length !== 1 && a.length !== 2 || e.pathname !== `/${a.join("/")}`) return;
    const [s, l] = a,
      u = e.hash.startsWith("#") ? e.hash.slice(1) : e.hash;
    if (s === void 0 || l !== void 0 && u.length > 0) return;
    const p = pir(u);
    if (p !== void 0) return {
      id: s,
      file: p
    };
    const m = l || u || void 0;
    return m !== void 0 && !WIt(m) ? void 0 : m === void 0 ? {
      id: s
    } : {
      id: s,
      view: m
    };
  } catch {
    return;
  }
}
function gir(r, e) {
  try {
    const a = r.trim(),
      s = a.startsWith("/agents") ? `${e.portalBaseUrl}${a}` : a,
      l = new URL(s);
    if (l.protocol !== "https:" || !lir(e).has(l.hostname) || l.port.length > 0) return;
    const u = l.pathname.split("/").filter(Boolean);
    if (u.length === 1 && u[0] === "agents") {
      if (l.pathname !== "/agents") return;
      const b = fir(l.searchParams);
      return b === void 0 ? void 0 : HIt(b, l.searchParams);
    }
    if (u.length !== 2 || u[0] !== "agents" || l.pathname !== `/${u.join("/")}`) return;
    const p = u[1];
    if (p === void 0 || !kfe(p)) return;
    const m = l.searchParams.get("child-id");
    return m !== null && kfe(m) ? VIt(m, l.searchParams) : HIt(p, l.searchParams);
  } catch {
    return;
  }
}